# Snake Web

一个使用纯 `HTML + CSS + JavaScript` 实现的网页版贪吃蛇小游戏。

## 功能

- 开始游戏、重新开始
- 方向键控制移动
- 撞墙/撞到自身判定游戏结束
- 吃到食物自动加分
- 游戏结束提示与最终分数显示

## 如何运行

1. 进入项目目录：

```bash
cd /Users/allen/.openclaw/workspace/snake-web
```

2. 直接用浏览器打开 `index.html` 即可运行。

也可以使用本地静态服务器（可选）：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 操作说明

- 点击“开始游戏”开始
- 使用键盘方向键控制蛇移动
- 点击“重新开始”可随时重置

## 文件结构

- `index.html`：页面结构
- `styles.css`：页面与游戏区域样式
- `script.js`：游戏逻辑
- `README.md`：项目说明
