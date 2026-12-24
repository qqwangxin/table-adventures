# 餐桌探险队 · Table Adventures

一款为 2 到 5 岁孩子和家长设计的 3D 餐桌游戏。选一位朋友，和孩子分享今天的饭菜。用餐结束后，和朋友击个掌，看看今天学会了什么。第一天滑雪，第二天游泳，每天解锁一页故事。

A 3D game for families with children aged 2–5. Choose a friend, share a meal, then high-five to unlock a new page in your storybook.

<p align="center">
  <img src="images/guide.jpg" width="23%" alt="选择朋友 Elara">
  <img src="images/meal.jpg" width="23%" alt="和布梨一起吃饭">
  <img src="images/ski.jpg" width="23%" alt="布梨学滑雪">
  <img src="images/swim.jpg" width="23%" alt="皮皮学游泳">
</p>

## 下载 · Downloads

[所有版本和附件 · GitHub Releases](https://github.com/qqwangxin/table-adventures/releases)

| 4.0 | 适合谁 |
| --- | --- |
| [Android 完整版 APK](https://github.com/qqwangxin/table-adventures/releases/download/v4.0/Yaya-Breakfast-v4.0.apk) | ARM64 安卓设备，内置普通话和英语离线语音，约 82 MiB |
| [Android 轻量版 APK](https://github.com/qqwangxin/table-adventures/releases/download/v4.0/Yaya-Breakfast-v4.0-lite.apk) | 约 1.3 MiB，使用设备语音 |
| [Android 备用 ZIP](https://github.com/qqwangxin/table-adventures/releases/download/v4.0/Yaya-Breakfast-v4.0.zip) | 无法直接下载 APK 时，解压后安装 |
| [iOS / iPadOS Xcode 工程](https://github.com/qqwangxin/table-adventures/releases/download/v4.0/Yaya-iOS-4.0.zip) | 需要 Mac、Xcode 和 Apple 签名，解压后先看 README.md。iOS 17 及以上 |
| [Web 版 ZIP](https://github.com/qqwangxin/table-adventures/releases/download/v4.0/Table-Adventures-Web-v4.0.zip) | 含常规网页和 iPhone 专用网页，可自行托管 |
| [SHA-256 校验文件](https://github.com/qqwangxin/table-adventures/releases/download/v4.0/SHA256SUMS.txt) | 用于校验下载文件 |

## 家庭使用

1. 首次启动时，可填写昵称，选择年龄、界面语言、语音和字幕。十种语言的实际朗读效果取决于设备上的可用语音。
2. 选择朋友和今天的食物。可以预览奖励。由家长操作屏幕，等孩子咽下食物再互动。尊重饥饱信号，不要求清空餐盘。
3. 饭后击掌，一天解锁一页。换朋友时保留故事书。旧版没有记录由谁解锁的故事，会归到迁移时选中的朋友名下。
4. 主场景点设置进入「家长空间」。升级、卸载或清理浏览器数据前，先到「成长备份」导出新的 JSON。换设备可从首次启动页恢复。请把含昵称、年龄和进度的文件留在家庭私有目录。

无需账号即可体验。本仓库未配置 Web 版 Google 登录。iOS 支持通过「文件」手动备份。Android 的 Google Drive 同步取决于 OAuth 配置和账号访问权限。请勿将家庭存档、照片、密钥或签名文件提交到本仓库。

## 运行网页版 · Run locally

从仓库根目录启动静态服务器，无需安装前端依赖。使用 Web 版 ZIP 时，在解压后含有 docs 的目录执行同一命令。

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

- 常规版 <http://127.0.0.1:8080/>
- iPhone 适配版 <http://127.0.0.1:8080/iphone/>

浏览器需要支持 WebGL。远程部署请通过 HTTPS 提供 [docs](docs/) 目录，保持目录结构不变。iPhone 版支持添加到主屏幕。网页版的餐桌定格摆放与原生版的空间追踪能力不同。

## 检查 · Tests

使用 Node.js 22 或更新版本运行。账号测试使用模拟服务，不需要真实登录。

```sh
node tests/state.cjs
node tests/accounts.cjs
node tests/films.cjs
```

## 素材与依赖

参阅 [Three.js 许可](docs/vendor/three-LICENSE.txt) 和 [声音与依赖说明](docs/vendor/NOTICES.txt)。分发或修改时，请保留适用的第三方许可与署名。
