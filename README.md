# Visual Universe · 项目展示页

一个静态网站，用来在答辩时展示 Visual Universe 的截图与说明。纯 HTML/CSS/JS，没有构建步骤，直接放进 GitHub Pages 就能用。

## 目录

```
visual-universe/
├── index.html              页面（所有文案都在这里，改字直接改它）
├── assets/
│   ├── style.css           样式（暗色、极简）
│   └── script.js           点击图片放大
├── images/                 截图（22 个文件，共约 3.2 MB）
├── standalone/index.html   单文件版：图片全部内嵌，只有一个文件（4.4 MB）
├── build_standalone.py     改了页面后重新生成单文件版
└── .nojekyll               告诉 GitHub Pages 不要走 Jekyll 处理
```

## 本地预览

```bash
cd visual-universe
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

（不能直接双击 `index.html` 吗？其实也可以，只是某些浏览器对本地图片有限制，用上面的起服务更稳。）

## 部署到 GitHub Pages

### 方式 A：有电脑，用网页拖拽（推荐，图片加载最快）

1. GitHub 上新建仓库，例如 `visual-universe`，选 **Public**（Pages 免费版不支持私有仓库）。
2. 打开仓库首页 → **Add file → Upload files**，把 `index.html`、`assets/`、`images/`、`.nojekyll` 一起拖进去 → Commit。
3. 仓库 **Settings → Pages** → Source 选 **Deploy from a branch** → Branch 选 `main`、目录选 `/ (root)` → Save。
4. 等 1–2 分钟，地址是 `https://<你的用户名>.github.io/visual-universe/`。

### 方式 B：只有手机，用单文件版

1. 新建 Public 仓库。
2. 把 `standalone/index.html` 改名为 `index.html`，上传到仓库根目录（网页版上传单个文件很方便）。
3. 同样在 Settings → Pages 里开 `main` / root。
4. 缺点：首页要一次性下载 4.4 MB（图片都在这一个文件里），打开比方式 A 慢；适合临时演示。

### 方式 C：命令行（电脑上有 git）

```bash
git init && git add . && git commit -m "Visual Universe site"
git branch -M main
git remote add origin https://github.com/<用户名>/<仓库名>.git
git push -u origin main
```

## 答辩前检查清单

- [ ] 网页能打开，图片全部显示（手机 4G 下试一次）
- [ ] **本地备份**：把整个文件夹（或单文件版）拷到手机/U 盘，现场断网也能打开
- [ ] 二维码：把这个链接生成二维码放进 PPT，评委可以扫
- [ ] 截图里的时间码如果和任务对不上，答辩前核对一遍（月船那张的时间码是 1999 年）

## 改内容

- 改文字：直接编辑 `index.html`，找到对应的 `<figcaption>`。
- 换图：把新图放进 `images/`，文件名保持一致（或同步改 `index.html` 里的 `src`）。
- 增删模块：复制一段 `<div class="module">…</div>` 改内容即可。
- 改完如果要更新单文件版，跑一次 `python3 build_standalone.py`。

## 已知取舍

- 截图保留了应用界面（菜单栏、侧栏），因为它们本身是「应用效果」的证据；历算那两张底部的手机工具条已裁掉。
- 科学性那张对比图被拆成了左右两张（`21a`/`21b`），这样手机上会上下叠放、各自够大；原拼图在 `reference/originals/`。
- 每张图都可点击放大；手机上会自动变成单列。
- 页面没有用任何外部字体和 CDN，国内打开也快。
