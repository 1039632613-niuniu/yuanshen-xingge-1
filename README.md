# 原神风系角色人格测试（GitHub Pages 静态版）

薄荷青/蒂芙尼蓝治愈风 UI + 腾讯问卷文档中的 **10 题 / 8 档结果 / 总分跳转规则**，适合直接发布到 **GitHub Pages**。

## 包含文件

| 文件 | 说明 |
|------|------|
| `index.html` | 页面结构（开始 / 答题 / 结果 / 生成长图） |
| `style.css` | 治愈幻想风样式（渐变、玻璃卡、进度条、结果卡） |
| `app.js` | 计分、换题、结果区间、长图（html2canvas CDN） |
| `quiz-data.json` | **标题、欢迎语、10 题选项、8 段结果全文**（可只改此文件更新内容） |
| `.nojekyll` | 避免 GitHub Pages 用 Jekyll 处理导致异常（建议保留） |

## 重要说明

- **GitHub Pages 只托管静态文件**，本版本**没有**服务器验证码、**没有**数据库；适合免费分享、引流。若需「一码一用、后台发码」，请使用带后端的部署（如 Vercel + 数据库），与纯 GitHub Pages 不是同一套。
- 修改测评内容：编辑 `quiz-data.json` 后提交到 GitHub，约 1 分钟内站点会更新（视缓存而定）。

## 本地预览（推荐）

不要直接双击 `index.html` 打开（部分浏览器无法加载 `quiz-data.json`）。在同一文件夹执行：

```bash
# Python 3
python -m http.server 8080
```

浏览器打开 `http://localhost:8080` 。

## 发布到 GitHub Pages

### 1）建仓库并上传本文件夹

- 在 GitHub 新建仓库，例如 `yuanshen`（名称随意）。
- 把**本目录下所有文件**（含 `index.html`、`.nojekyll`）push 到仓库**根目录**。

### 2）打开 Pages

仓库 **Settings → Pages**：

- **Source**：`Deploy from a branch`
- **Branch**：`main`（或你用的默认分支），文件夹 **`/ (root)`**
- 保存后等待 1～3 分钟

### 3）访问地址

若仓库名为 `yuanshen`，用户名为 `YOURNAME`，则地址一般为：

`https://YOURNAME.github.io/yuanshen/`

把该链接用于小红书、简介或笔记即可。

## 计分与结果区间（与问卷文档一致）

- 每题 A=1、B=2、C=3、D=4 分，**总分 10–40**。
- 按区间对应 8 个结果：见 `quiz-data.json` 中 `results` 的 `min` / `max`。

## 生成长图

结果页使用 CDN 上的 `html2canvas`；若网络环境无法加载脚本，可改用系统截屏。点击「生成长图」后，**长按下方图片**可尝试保存到相册（因浏览器而异）。

---

基于你提供的《腾讯问卷-原神角色原型测试可直接复制内容》整理，角色与文案为娱乐向自我探索，与任何官方设定无对应关系。
