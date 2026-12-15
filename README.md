# 王国娟 · 个人网站

一个纯静态的个人网站，可爱插画风 + 浅色马卡龙配色，包含四个页面：**关于我、照片墙、随笔、作品**。不需要服务器和数据库，任何静态托管平台（如 GitHub Pages）打开就能跑。

---

## 一、项目说明

- **项目名**：assignment2
- **作者**：王国娟（西北大学 · 新媒体专业）
- **技术栈**：HTML + CSS + JavaScript（原生，无框架、无构建工具）
- **形态**：纯静态站，无后端、无数据库、无需登录

---

## 二、目录结构

```
assignment2/
├── index.html        # 四个页面的全部结构（关于我 / 照片墙 / 随笔 / 作品）
├── styles.css        # 全部样式，配色用 CSS 变量统一管理，可一处改全站换色
├── app.js            # 页面切换逻辑（顶部导航点击 + 地址栏 hash 定位）
├── assets/
│   ├── cat.jpg           # 照片墙：我家的小猫
│   └── photography.jpg   # 照片墙：举起相机的那一刻
└── README.md         # 本文件（项目说明 + 部署步骤）
```

---

## 三、每个文件的作用

| 文件 | 作用 | 改它能做什么 |
|------|------|--------------|
| `index.html` | 页面的骨架和文字内容 | 改名字、自我介绍、随笔、作品文字；增删照片 |
| `styles.css` | 所有视觉样式 | 改配色（顶部 `:root` 里几个色值）、字号、圆角、间距 |
| `app.js` | 导航切换的交互 | 加新页面、改默认首页、调整切换动画 |
| `assets/` | 图片资源 | 放新照片，再到 `index.html` 里加一行引用 |

### 想改配色？改 `styles.css` 最顶部这一段即可：

```css
:root {
  --pink: #ff8fb2;    /* 主色：粉 */
  --mint: #6fd6c3;    /* 薄荷绿 */
  --lav:  #b9a8ff;    /* 淡紫 */
  --bg:   #fffaf7;    /* 底色 */
}
```

### 想换照片？两步：

1. 把新照片放进 `assets/` 文件夹；
2. 在 `index.html` 的「照片墙」区域，照猫画虎加一段：
   ```html
   <figure class="photo-card">
     <img src="assets/你的文件名.jpg" alt="描述">
     <figcaption>配一句说明</figcaption>
   </figure>
   ```

---

## 四、本地预览（不用部署，先看效果）

在 `assignment2` 文件夹里打开终端，运行下面任意一条：

```bash
# 方式一：Python（推荐，Windows/macOS/Linux 通用）
python -m http.server 8000

# 方式二：如果你装了 Node
npx serve .
```

然后在浏览器打开 `http://localhost:8000` 即可看到网站。

> 注意：直接用鼠标双击 `index.html` 也能看，但推荐用上面的方式，行为和真实部署最接近。

---

## 五、部署到 GitHub 仓库 assignment2

### 第 1 步：在 GitHub 上建仓库

1. 登录你的 GitHub 账号（wang0542）；
2. 点右上角 `+` → **New repository**；
3. 仓库名填：`assignment2`；
4. 选 **Public**（公开）；
5. **不要**勾选 “Add a README”（因为本地已经有一个了，避免冲突）；
6. 点 **Create repository**。

### 第 2 步：把本地代码推上去

在 `assignment2` 文件夹打开终端，依次运行：

```bash
git init
git add .
git commit -m "个人网站 assignment2 初版"
git branch -M main
git remote add origin https://github.com/wang0542/assignment2.git
git push -u origin main
```

> 推送到自己的私有/公开仓库时，Git 会弹出登录窗口或要求输入凭据，按提示授权即可。

### 第 3 步（可选）：开启 GitHub Pages 让网站上线

1. 打开仓库页面 → **Settings** → 左侧 **Pages**；
2. **Branch** 选 `main`，目录选 `/ (root)`，点 **Save**；
3. 等 1～2 分钟，页面会显示一个网址，形如：
   `https://wang0542.github.io/assignment2/`

那个网址就是你的网站线上地址，任何人打开都能看到。

---

## 六、常见问题

- **图片显示不出来？** 检查 `index.html` 里 `src` 的路径是否和 `assets/` 里的文件名完全一致（注意大小写）。
- **改完没生效？** 强制刷新浏览器（`Ctrl + F5`）。
- **GitHub Pages 打开是 404？** 确认 `index.html` 在仓库根目录，且 Pages 的 Branch 选对了。
