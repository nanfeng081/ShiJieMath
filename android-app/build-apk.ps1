param(
  [string]$HtmlPath = (Join-Path (Split-Path $PSScriptRoot -Parent) 'delivery\拾阶数学·2027新高考全国Ⅰ卷完整版.html'),
  [string]$OutApk = (Join-Path (Split-Path $PSScriptRoot -Parent) 'delivery\拾阶数学.apk'),
  [string]$SdkRoot = '',
  [string]$Keystore = (Join-Path $PSScriptRoot 'shijie.keystore'),
  [string]$KeyAlias = 'shijie',
  [switch]$PromptPasswords,
  [switch]$CheckBuildOnly
)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$app = $PSScriptRoot
if (!(Test-Path -LiteralPath $HtmlPath -PathType Leaf)) { throw '未找到离线 HTML，请先运行 node offline.mjs --first' }
if (!$CheckBuildOnly -and (!(Test-Path -LiteralPath $Keystore -PathType Leaf) -or (!$PromptPasswords -and !$env:SHIJIE_KEYSTORE_PASS))) {
  throw '需提供已有密钥，并使用 -PromptPasswords 或提供 SHIJIE_KEYSTORE_PASS。'
}
$build = Join-Path $app ('build\' + [guid]::NewGuid().ToString())
# 自动探测 Android SDK 目录
$sdkCandidates = @($SdkRoot, (Join-Path $root 'android-sdk'), $env:ANDROID_HOME, $env:ANDROID_SDK_ROOT, $(if ($env:LOCALAPPDATA) { Join-Path $env:LOCALAPPDATA 'Android\Sdk' } else { '' })) | Where-Object { $_ -and (Test-Path -LiteralPath $_) }
foreach ($sdk in $sdkCandidates) {
  $bt = Get-ChildItem -LiteralPath (Join-Path $sdk 'build-tools') -Directory -ErrorAction SilentlyContinue |
    Where-Object { $_.Name -match '^\d+\.\d+\.\d+$' } | Sort-Object { [version]$_.Name } -Descending |
    ForEach-Object { $_.FullName } | Where-Object {
      $candidate = $_
      !('aapt2.exe','d8.bat','zipalign.exe','apksigner.bat' | Where-Object { !(Test-Path -LiteralPath (Join-Path $candidate $_)) })
    } | Select-Object -First 1
  $androidJar = Get-ChildItem -LiteralPath (Join-Path $sdk 'platforms') -Directory -ErrorAction SilentlyContinue |
    Where-Object { $_.Name -match '^android-\d+$' -and [int]$_.Name.Substring(8) -ge 34 } |
    Sort-Object { [int]$_.Name.Substring(8) } -Descending |
    ForEach-Object { Join-Path $_.FullName 'android.jar' } | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
  if ($bt -and $androidJar) { break }
}
if (!$bt -or !$androidJar) { throw '需要 Android SDK build-tools 和 API 34+。请设置 ANDROID_HOME 或传入 -SdkRoot。' }
New-Item -ItemType Directory -Path (Join-Path $build 'gen'), (Join-Path $build 'obj'), (Join-Path $build 'dex'), (Join-Path $build 'assets'), (Split-Path $OutApk -Parent) -Force | Out-Null

# 1. 复制离线 HTML 到 assets/index.html
Copy-Item -LiteralPath $HtmlPath -Destination (Join-Path $build 'assets\index.html') -Force

# 2. 编译资源
& (Join-Path $bt 'aapt2.exe') compile --dir (Join-Path $app 'res') -o (Join-Path $build 'res.zip')
if ($LASTEXITCODE -ne 0) { throw 'aapt2 compile 失败' }

# 3. 链接资源与 assets 生成基础包
$baseApk = Join-Path $build 'base.apk'
& (Join-Path $bt 'aapt2.exe') link -I $androidJar --manifest (Join-Path $app 'AndroidManifest.xml') -A (Join-Path $build 'assets') --java (Join-Path $build 'gen') -o $baseApk (Join-Path $build 'res.zip')
if ($LASTEXITCODE -ne 0) { throw 'aapt2 link 失败' }

# 4. 编译 Java 源码（自动扫描 android-app/src 下所有 MainActivity.java）
$javaFiles = @(Get-ChildItem -LiteralPath (Join-Path $app 'src') -Recurse -Filter '*.java' | Select-Object -ExpandProperty FullName) + @(Get-ChildItem -LiteralPath (Join-Path $build 'gen') -Recurse -Filter '*.java' | Select-Object -ExpandProperty FullName)
$ErrorActionPreference = 'Continue'
& javac --release 8 -encoding UTF-8 -cp $androidJar -d (Join-Path $build 'obj') $javaFiles 2>&1 | Out-Host
$ErrorActionPreference = 'Stop'
if ($LASTEXITCODE -ne 0) { throw 'javac 编译失败，请确认已安装 JDK 17+。' }

# 5. 使用 d8 生成 classes.dex
$classFiles = Get-ChildItem -LiteralPath (Join-Path $build 'obj') -Recurse -Filter '*.class' | Select-Object -ExpandProperty FullName
& (Join-Path $bt 'd8.bat') --min-api 24 --lib $androidJar --output (Join-Path $build 'dex') $classFiles
if ($LASTEXITCODE -ne 0) { throw 'd8 转换失败' }

# 6. 使用原生 .NET ZipFile 注入 classes.dex（零 Python 依赖）
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$unalignedApk = Join-Path $build 'unaligned.apk'
Copy-Item -LiteralPath $baseApk -Destination $unalignedApk -Force
$zip = [System.IO.Compression.ZipFile]::Open($unalignedApk, [System.IO.Compression.ZipArchiveMode]::Update)
try {
  [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, (Join-Path $build 'dex\classes.dex'), 'classes.dex', [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
} finally { $zip.Dispose() }

# 7. zipalign 4 字节对齐
$alignedApk = Join-Path $build 'aligned.apk'
& (Join-Path $bt 'zipalign.exe') -p -f 4 $unalignedApk $alignedApk
if ($LASTEXITCODE -ne 0) { throw 'zipalign 失败' }

# Keep unsigned builds outside delivery.
if ($CheckBuildOnly) {
  & (Join-Path $bt 'aapt2.exe') dump badging $alignedApk | Select-Object -First 3
  & (Join-Path $bt 'aapt2.exe') dump permissions $alignedApk
  if ($LASTEXITCODE -ne 0) { throw 'APK 结构校验失败' }
  Write-Output '仅完成编译检查，未签名、未交付 APK。'
  return
}
$requestedOutput = $OutApk
$OutApk = Join-Path $build 'signed.apk'
# 交互模式只在签名进程运行期间设置口令，退出时恢复原环境。
$storeBefore = $env:SHIJIE_KEYSTORE_PASS
$keyBefore = $env:SHIJIE_KEY_PASS
$storeInput = $keyInput = $null
try {
  if ($PromptPasswords) {
    $storeInput = Read-Host '密钥库口令 (storepass)' -AsSecureString
    if (!$storeInput.Length) { throw '未输入密钥库口令，已取消。' }
    $keyInput = Read-Host '别名对应的私钥口令 (keypass)，相同也请再输入一次' -AsSecureString
    if (!$keyInput.Length) { throw '未输入私钥口令，已取消。' }
    $env:SHIJIE_KEYSTORE_PASS = [Net.NetworkCredential]::new('', $storeInput).Password
    $env:SHIJIE_KEY_PASS = [Net.NetworkCredential]::new('', $keyInput).Password
  }
  # 兼容原有单口令的非交互构建。
  $keySource = if ($env:SHIJIE_KEY_PASS) { 'env:SHIJIE_KEY_PASS' } else { 'env:SHIJIE_KEYSTORE_PASS' }
  & (Join-Path $bt 'apksigner.bat') sign --ks $Keystore --ks-key-alias $KeyAlias --ks-pass env:SHIJIE_KEYSTORE_PASS --key-pass $keySource --v4-signing-enabled false --out $OutApk $alignedApk
  if ($LASTEXITCODE -ne 0) { throw '签名失败' }
} finally {
  if ($PromptPasswords) {
    $env:SHIJIE_KEYSTORE_PASS = $storeBefore
    $env:SHIJIE_KEY_PASS = $keyBefore
  }
  if ($storeInput) { $storeInput.Dispose() }
  if ($keyInput) { $keyInput.Dispose() }
}
# 10. Verify APK signature, permissions, badging, and byte-exact HTML payload
& (Join-Path $bt 'apksigner.bat') verify --verbose --print-certs $OutApk | Select-String "Verified using|certificate SHA-256"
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
Copy-Item -LiteralPath $OutApk -Destination $requestedOutput -Force
$OutApk = $requestedOutput
Write-Output "=== APK READY ==="
Write-Output "File: $OutApk"
Write-Output "Size: $([math]::Round((Get-Item $OutApk).Length / 1MB, 2)) MB ($((Get-Item $OutApk).Length) bytes)"
Write-Output "SHA256: $h"
