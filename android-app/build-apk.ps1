param(
  [string]$HtmlPath = (Join-Path (Split-Path $PSScriptRoot -Parent) 'delivery\拾阶数学·2027安徽完整版.html'),
  [string]$OutApk = (Join-Path (Split-Path $PSScriptRoot -Parent) 'delivery\拾阶数学.apk'),
  [string]$KeystorePass = $(if ($env:SHIJIE_KEYSTORE_PASS) { $env:SHIJIE_KEYSTORE_PASS } else { 'changeit' })
)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$sdk = Join-Path $root 'android-sdk'
$bt = Join-Path $sdk 'build-tools\34.0.0'
$androidJar = Join-Path $sdk 'platforms\android-34\android.jar'
$app = Join-Path $root 'android-app'
$build = Join-Path $app 'build'
$keystore = Join-Path $app 'shijie.keystore'

if (-not (Test-Path -LiteralPath $HtmlPath)) { throw "HTML not found: $HtmlPath" }
if (Test-Path $build) { Remove-Item -LiteralPath $build -Recurse -Force }
New-Item -ItemType Directory -Path (Join-Path $build 'gen'), (Join-Path $build 'obj'), (Join-Path $build 'dex'), (Join-Path $app 'assets') -Force | Out-Null

# 1. Stage offline single-file HTML into assets/index.html (zero edits to HTML)
Copy-Item -LiteralPath $HtmlPath -Destination (Join-Path $app 'assets\index.html') -Force

# 2. Compile resources with aapt2
& (Join-Path $bt 'aapt2.exe') compile --dir (Join-Path $app 'res') -o (Join-Path $build 'res.zip')
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }

# 3. Link resources + AndroidManifest + assets into base.apk
$baseApk = Join-Path $build 'base.apk'
& (Join-Path $bt 'aapt2.exe') link `
  -I $androidJar `
  --manifest (Join-Path $app 'AndroidManifest.xml') `
  -A (Join-Path $app 'assets') `
  --java (Join-Path $build 'gen') `
  -o $baseApk `
  (Join-Path $build 'res.zip')
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

# 4. Compile Java sources
$javaFiles = @(
  (Join-Path $app 'src\com\shijie\mathsteps2027\MainActivity.java')
) + (Get-ChildItem -LiteralPath (Join-Path $build 'gen') -Recurse -Filter '*.java' | Select-Object -ExpandProperty FullName)

$ErrorActionPreference = 'Continue'
& javac --release 8 -encoding UTF-8 -cp $androidJar -d (Join-Path $build 'obj') $javaFiles 2>&1 | Out-Host
$ErrorActionPreference = 'Stop'
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

# 5. Dex classes with d8
$classFiles = Get-ChildItem -LiteralPath (Join-Path $build 'obj') -Recurse -Filter '*.class' | Select-Object -ExpandProperty FullName
& (Join-Path $bt 'd8.bat') --min-api 24 --lib $androidJar --output (Join-Path $build 'dex') $classFiles
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

# 6. Inject classes.dex into APK cleanly using Python zipfile
$py = 'F:\AI\Chatgpt\ComfyUI\ComfyUI_windows_portable\python_embeded\python.exe'
$inject = @"
import zipfile, shutil
shutil.copyfile(r'$baseApk', r'$build\unaligned.apk')
with zipfile.ZipFile(r'$build\unaligned.apk', 'a', compression=zipfile.ZIP_DEFLATED) as zf:
    zf.write(r'$build\dex\classes.dex', 'classes.dex')
print('Injected classes.dex cleanly')
"@
$inject | & $py -X utf8 -
if ($LASTEXITCODE -ne 0) { throw "dex inject failed" }

# 7. Zipalign
$alignedApk = Join-Path $build 'aligned.apk'
& (Join-Path $bt 'zipalign.exe') -p -f 4 (Join-Path $build 'unaligned.apk') $alignedApk
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

# 8. Create release keystore if missing (stable signing key for future updates)
$javaHome = (cmd /c "java -XshowSettings:properties -version 2>&1" | Select-String 'java\.home =' | ForEach-Object { ($_ -split '=')[1].Trim() })
$keytool = Join-Path $javaHome 'bin\keytool.exe'
if (-not (Test-Path $keystore)) {
  cmd /c "`"$keytool`" -genkeypair -keystore `"$keystore`" -storetype PKCS12 -alias shijie -keyalg RSA -keysize 2048 -validity 10000 -storepass `"$KeystorePass`" -keypass `"$KeystorePass`" -dname `"CN=ShiJieMath, OU=Edu, O=ShiJie, L=Hefei, ST=Anhui, C=CN`" 2>&1"
  if ($LASTEXITCODE -ne 0) { throw "keytool failed" }
}

# 9. Sign APK with apksigner (v2 + v3)
& (Join-Path $bt 'apksigner.bat') sign --ks $keystore --ks-key-alias shijie --ks-pass "pass:$KeystorePass" --key-pass "pass:$KeystorePass" --out $OutApk $alignedApk
if ($LASTEXITCODE -ne 0) { throw "apksigner sign failed" }

# Also mirror to 拾阶数学·2027安徽完整版.apk so both filenames stay synced
$mirrorApk = Join-Path $root 'delivery\拾阶数学·2027安徽完整版.apk'
if ($OutApk -ne $mirrorApk) { Copy-Item -LiteralPath $OutApk -Destination $mirrorApk -Force }

# 10. Verify APK signature, permissions, badging, and byte-exact HTML payload
& (Join-Path $bt 'apksigner.bat') verify --verbose $OutApk
if ($LASTEXITCODE -ne 0) { throw "apksigner verify failed" }
Write-Output "=== APK PERMISSIONS ==="
& (Join-Path $bt 'aapt2.exe') dump permissions $OutApk
Write-Output "=== APK BADGING ==="
& (Join-Path $bt 'aapt2.exe') dump badging $OutApk | Select-Object -First 14

Add-Type -AssemblyName System.IO.Compression.FileSystem
$zipObj = [System.IO.Compression.ZipFile]::OpenRead($OutApk)
try {
  $entry = $zipObj.GetEntry('assets/index.html')
  if (-not $entry) { throw 'assets/index.html missing from APK' }
  $sha = [System.Security.Cryptography.SHA256]::Create()
  $s = $entry.Open()
  $hApk = ([System.BitConverter]::ToString($sha.ComputeHash($s))).Replace('-','')
  $s.Dispose()
  $entryCount = $zipObj.Entries.Count
} finally { $zipObj.Dispose() }
$hSrc = (Get-FileHash -LiteralPath $HtmlPath -Algorithm SHA256).Hash
if ($hSrc -ne $hApk) { throw "HTML hash mismatch: src=$hSrc apk=$hApk" }
Write-Output "HTML byte-exact match inside APK: True ($($entry.Length) bytes, $entryCount APK entries)"

$h = (Get-FileHash -LiteralPath $OutApk -Algorithm SHA256).Hash
Write-Output "=== APK READY ==="
Write-Output "File: $OutApk"
Write-Output "Size: $([math]::Round((Get-Item $OutApk).Length / 1MB, 2)) MB ($((Get-Item $OutApk).Length) bytes)"
Write-Output "SHA256: $h"
