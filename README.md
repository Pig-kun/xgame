# 🎨 溢彩画

微信小程序洪水填充颜色益智游戏，灵感来自鸣潮"溢彩画"玩法。

## 游戏规则

- N×M 棋盘，每格有一种颜色（红/黄/蓝/绿）
- 左上角为起点"已染色区域"
- 每步选择一个颜色，已染色区域变为该颜色
- 上下左右相邻的同色格子自动并入染色区域
- 在固定步数内将整盘染成同一颜色即通关
- 共 50 关，难度递增

## 项目结构

```
├── app.js                  # 小程序入口
├── app.json                # 页面注册 & 窗口配置
├── app.wxss                # 全局样式
├── project.config.json     # 项目配置
├── utils/
│   ├── game-logic.js       # 核心算法：洪水填充、棋盘生成、求解验证
│   └── levels.js           # 50 关关卡参数配置
├── pages/
│   ├── index/              # 首页：关卡选择
│   └── game/               # 游戏主界面
└── README.md
```

## 开发 & 运行

1. 下载 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 在微信公众平台注册小程序，获取 AppID
3. 打开项目，将 `project.config.json` 中的 `appid` 替换为你的 AppID
4. 点击"编译"即可预览

## 复活功能配置

### 激励视频广告

1. 在微信公众平台 → 流量主 → 广告位管理 创建激励视频广告位
2. 将 `pages/game/game.js` 中的 `adUnitId` 替换为你的广告位 ID：

```js
const adUnitId = 'adunit-xxxxxxxxxxxxxxxx' // ← 替换此处
```

### 分享复活

分享复活使用 `open-type="share"` 按钮触发，无需额外配置。

## 技术要点

- 每关棋盘由反向生成算法保证在指定步数内有解
- 游戏进度本地存储，通关后解锁下一关
- 适配不同屏幕尺寸，自动计算棋盘格大小
- 颜色重新映射确保每局配色随机

## License

MIT
