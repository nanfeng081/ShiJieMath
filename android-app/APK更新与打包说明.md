# 拾阶数学 · 安卓 APK 封装与后续更新说明

## 一、技术方案与目录结构

采用最轻量稳定的 **原生 Android WebView 外壳（官方 Android 34 SDK + JDK，无第三方商业框架与广告依赖）**，直接把单文件离线教材打包到 APK 内部 `assets/index.html` 中运行，**不修改原 HTML 任何教学内容、数学公式、动态图形与 3D 交互**。

| 文件 / 目录 | 说明 |
|---|---|
| `delivery\拾阶数学.apk` | 最终可安装的安卓 APK |
| `delivery\拾阶数学·2027新高考全国Ⅰ卷完整版.html` | 原始离线单文件 HTML（完全保留不动） |
| `android-app\AndroidManifest.xml` | 应用名「拾阶数学」、包名 `com.shijie.mathsteps2027`、零敏感/零联网权限 |
| `android-app\src\...\MainActivity.java` | 全屏无地址栏 WebView、本地学习记录持久化、硬件加速、系统文档选择器导入导出 JSON 进度、返回键优先收起全屏与防误退逻辑 |
| `android-app\res\mipmap-*\ic_launcher.png` | 应用桌面图标（Q 版大肥鱼高清大头照，全五档分辨率） |
| `android-app\shijie.keystore` | **应用签名密钥（务必妥善备份，不要丢失！）** |
| `android-app\build-apk.ps1` | 一键重新打包、签名与校验脚本 |

---

## 二、后续替换 HTML 并重新生成 APK（仅需 1 条命令）

以后只要教学内容有更新（比如重新跑 `node offline.mjs --first` 生成了新版 HTML），可在 PowerShell 里按需执行：

```powershell
# 1. 仅验证无签名编译与资源打包（不需要密钥口令，不产出交付 APK）
powershell -NoProfile -ExecutionPolicy Bypass -File ./android-app/build-apk.ps1 -CheckBuildOnly

# 2. 正式签名打包（需本地已有 shijie.keystore，按提示分别输入两个口令）
powershell -NoProfile -ExecutionPolicy Bypass -File ./android-app/build-apk.ps1 -PromptPasswords
```

脚本支持通过 `-SdkRoot`、项目内 `android-sdk/`、`ANDROID_HOME`、`ANDROID_SDK_ROOT` 或 `LocalAppData\Android\Sdk` 自动探测 Android SDK（需完整 `build-tools` 与平台 API 34+）。如果想指定打包另一份 HTML 文件或自定义密钥路径，可传入 `-HtmlPath`、`-OutApk`、`-Keystore`、`-KeyAlias`：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ./android-app/build-apk.ps1 -PromptPasswords -HtmlPath './delivery/拾阶数学·2027新高考全国Ⅰ卷完整版.html'
```

> **覆盖安装升级提示**：若未来需要覆盖升级手机上的旧版而不丢失学习记录，只需两步：
> 1. **继续使用同一个 `shijie.keystore` 签名文件**（脚本不自动换签，缺少密钥或口令将中止打包）；
> 2. 在 `android-app\AndroidManifest.xml` 里把 `android:versionCode` 数值加 1（如 `202703` → `202704`）、`android:versionName` 改成新版本号（如 `2027.4.0`），再运行上面的打包命令即可。

---

## 三、应用签名文件安全说明

- 本地签名文件默认保存在 `android-app/shijie.keystore`（已在 `.gitignore` 中排除，**不会上传到 GitHub**）。
- 如需覆盖升级已安装版本而不丢失学习记录，请务必妥善备份本地的 `shijie.keystore`。缺少密钥或口令将中止打包。
- `-PromptPasswords` 会先提示输入密钥库口令（storepass），再提示输入别名对应的私钥口令（keypass）。两次均为掩码输入，口令相同时请重复输入。请勿把口令写进命令、脚本或日志。
- 非交互构建可由安全环境注入 `SHIJIE_KEYSTORE_PASS` 和 `SHIJIE_KEY_PASS`。为兼容原有配置，未提供后者时，脚本使用同一个口令。

---

## 四、安卓手机安装步骤

1. 将 `delivery\拾阶数学.apk` 发送到安卓手机（微信发送若自动加 `.1` 后缀，点“用其他应用打开 → 软件包安装程序”，或通过手机自带文件管理找到该文件点击安装）。
2. 首次安装时，系统若提示“允许安装来自此来源的应用”，点击允许一次即可；由于本软件**未申请任何联网、定位、通讯录或存储权限**，安装后可完全离线放心使用。
3. 使用中：在课程页按系统返回键会平滑回到「课程目录」；在首页连续按两次返回键才会退出软件，防止误触退出。
