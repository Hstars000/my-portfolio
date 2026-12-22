# HSTARS的作品集

HSTARS（胡新晨）的平面设计与三维设计作品集网站，用于求职、接单与项目展示。项目包含首页、平面设计作品页、三维设计作品页、通用作品灯箱、虚拟 IP 形象、SEO 与响应式布局。

技术栈：Vite、React、Tailwind CSS、Framer Motion、lucide-react、React Router。

## 页面与路由

| 路由 | 内容 |
| --- | --- |
| `/` | 自我介绍、虚拟 IP、分类入口、6 件精选作品 |
| `/graphic` | 平面设计：电商部分与线下展品部分 |
| `/3d` | 三维设计：产品建模、产品渲染、场景渲染 |
| `/#contact` | 跳转到首页页脚联系区域 |
| `*` | 404 页面 |

所有作品图片均使用本地素材路径，不引用外链图片。字体 Inter 通过 Google Fonts 引入，其余中文使用系统黑体字体栈。

## 本地运行

项目使用 pnpm 管理依赖并提交 `pnpm-lock.yaml`：

```bash
pnpm install
pnpm dev
```

开发与预览服务默认监听 `0.0.0.0`，同一局域网内的手机可以通过电脑的局域网 IP 访问。站点挂载路径为 `/Hstars`，例如 `http://192.168.31.214:4173/Hstars/`。

常用检查命令：

```bash
pnpm lint
pnpm build
pnpm preview
```

如果本机已安装 npm，也可以直接运行 `npm run dev`、`npm run lint`、`npm run build` 和 `npm run preview`；项目脚本定义在 `package.json` 中。

## 目录结构

```text
.
├─ public/assets/                 # 本地作品与 IP 素材
│  ├─ ip/                         # 虚拟 IP 默认、悬停与互动完成帧
│  ├─ graphic/ecommerce/          # 电商作品图片
│  ├─ graphic/offline/            # 线下展品图片
│  └─ 3d/
│     ├─ product/                 # 产品建模图片
│     └─ render/                  # 产品渲染与场景渲染图片
├─ src/
│  ├─ components/                 # 布局、WorkCard、Lightbox、IpMascot 等通用组件
│  ├─ data/
│  │  ├─ categories.js            # 分类、展示名称与建议比例
│  │  ├─ site.js                  # 站点、联系方式与社交链接
│  │  └─ works.js                 # 全部作品数据
│  ├─ hooks/usePageMeta.js        # 页面 title 与 meta 同步
│  ├─ pages/                      # Home、Graphic、ThreeD、NotFoundPage
│  ├─ styles/index.css            # 全局设计令牌与基础样式
│  ├─ App.jsx
│  └─ main.jsx
├─ tailwind.config.js
└─ vercel.json                    # Vercel SPA 路由回退
```

## 修改首页自我介绍与联系方式

首页文案集中在 `src/pages/Home.jsx` 顶部的 `introCopy`：

- `eyebrow`：Hero 顶部引导语。
- `title`：主标题。
- `identity`：我是谁。
- `focus`：做什么。
- `strengths`：擅长方向。
- `abilities`：三条关键能力标签。

邮箱、品牌名称与社交链接集中在 `src/data/site.js`：

- 当前联系邮箱为 `hxcexo@foxmail.com`，可在此处修改。
- 把社交链接写入对应 `socials[].href`；留空时页面显示“待补充”。

## 如何新增作品

全部作品集中在 `src/data/works.js` 的 `works` 数组，新增作品时在数组末尾追加一个对象，字段必须保持统一：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 全站唯一标识 |
| `title` | string | 作品标题，同时用于图片 alt |
| `category` | `'graphic' \| '3d'` | 所属一级分类 |
| `subCategory` | string | 末级分类标识，见下表 |
| `cover` | string | 封面路径，使用 `/assets/...` |
| `images` | string[] | 灯箱图片数组，第一张建议与 `cover` 相同 |
| `tags` | string[] | 作品标签 |
| `description` | string | 作品描述 |
| `year` | number | 作品年份 |
| `featured` | boolean | 是否进入首页精选候选 |

示例：

```js
{
  id: 'g-ecommerce-main-03',
  title: '「项目名称」产品主图',
  category: 'graphic',
  subCategory: 'ecommerce-main',
  cover: '/assets/graphic/ecommerce/main-image-project.jpg',
  images: [
    '/assets/graphic/ecommerce/main-image-project.jpg',
    '/assets/graphic/ecommerce/main-image-project-detail.jpg',
  ],
  tags: ['电商主图', '产品摄影'],
  description: '用一两句话说明项目目标、视觉策略与成果。',
  year: 2026,
  featured: true,
}
```

可用 `subCategory`：

| category | subCategory | 页面分组 |
| --- | --- | --- |
| `graphic` | `ecommerce-main` | 主图 |
| `graphic` | `ecommerce-detail` | 详情页 |
| `graphic` | `ecommerce-retouch` | 产品精修 |
| `graphic` | `ecommerce-banner` | Banner 图 |
| `graphic` | `offline-poster` | 海报 |
| `graphic` | `offline-rollup` | 易拉宝 |
| `graphic` | `offline-trifold` | 三折页 |
| `graphic` | `offline-dm` | DM 商单 |
| `graphic` | `offline-packaging` | 包装 |
| `3d` | `3d-product-model` | 产品建模 |
| `3d` | `3d-product-render` | 产品渲染 |
| `3d` | `3d-scene-render` | 场景渲染 |

首页会按数组顺序取前 6 条 `featured: true` 的作品。分类展示名称与建议宽高比在 `src/data/categories.js` 中维护。

## 如何替换图片

1. 将真实图片放入 `public/assets/` 对应目录。
2. 打开 `src/data/works.js`，把对应作品的 `cover` 与 `images` 路径改为真实文件。
3. 浏览器访问路径统一以 `/assets/` 开头，例如 `public/assets/3d/render/product-serum.jpg` 对应 `/assets/3d/render/product-serum.jpg`。
4. 如果更换图片扩展名，必须同步修改 `works.js` 中的路径。
5. 图片缺失或加载失败时，页面会自动显示带作品名称与建议宽高比的灰色占位块。

建议素材尺寸：

| 分类 | 目录 | 建议比例 | 建议尺寸 |
| --- | --- | --- | --- |
| 主图 | `public/assets/graphic/ecommerce/` | 1:1 | 1200 × 1200 |
| 详情页 | `public/assets/graphic/ecommerce/` | 3:4 | 750 × 1000 / 单屏切片 |
| 产品精修 | `public/assets/graphic/ecommerce/` | 1:1 | 1200 × 1200 |
| Banner | `public/assets/graphic/ecommerce/` | 4:1 | 1920 × 480；移动端 1080 × 360 |
| 海报 | `public/assets/graphic/offline/` | 2:3 | 1200 × 1800 |
| 易拉宝 | `public/assets/graphic/offline/` | 1:3 | 900 × 2700 |
| 三折页 | `public/assets/graphic/offline/` | 3:2 | 1800 × 1200 |
| DM 商单 | `public/assets/graphic/offline/` | 3:4 | 1200 × 1600 |
| 包装 | `public/assets/graphic/offline/` | 4:3 | 1600 × 1200 |
| 产品建模 | `public/assets/3d/product/` | 16:9 | 1920 × 1080 |
| 产品渲染 | `public/assets/3d/render/` | 1:1 | 1600 × 1600 |
| 场景渲染 | `public/assets/3d/render/` | 16:9 | 1920 × 1080 |

## 如何替换虚拟 IP

虚拟 IP 组件位于 `src/components/IpMascot.jsx`，默认读取三张透明 PNG：

```text
public/assets/ip/
├── mascot.png           # 默认待机帧
├── mascot-hover.png     # 鼠标进入后的悬停反馈帧
└── mascot-complete.png  # 短暂停留或点击后的互动完成帧
```

把三张成品图按上述文件名放入该目录即可，首页 Hero 与页脚会同时替换，无需改代码。鼠标进入时立即显示悬停帧，停留约 650ms 或点击/按键后切换到互动完成帧，鼠标移出后恢复默认帧。默认图不存在或加载失败时，组件自动显示内置的 2.5 头身几何扁平风 SVG。

三张图应使用相同的透明背景与 `1:1` 画幅（当前为 `1024 × 1024`），以保证帧切换时构图稳定。组件支持 `size`、`animated`、`interactive`、`src`、`hoverSrc`、`completeSrc`、`alt` 属性。

## 如何修改主题色

全局强调色定义在 `src/styles/index.css`：

```css
:root {
  --accent: #ff6b35;
}
```

把 `--accent` 改为新的十六进制色值即可。`--accent-strong` 与 `--accent-soft` 会根据 `--accent` 自动派生，虚拟 IP、导航高亮、按钮、标签与灯箱控件会同步换色。

背景、文字、边框和阴影也使用同一文件中的 CSS 变量管理。

## 部署到 Vercel

### 1. 推送代码

将项目提交并推送到 GitHub、GitLab 或 Bitbucket 仓库。

### 2. 导入并配置项目

在 Vercel 控制台选择 **Add New → Project**，导入仓库并确认：

- Framework Preset：`Vite`
- Root Directory：`./`
- Install Command：`pnpm install`
- Build Command：`pnpm run build`（或 `npm run build`）
- Output Directory：`dist`
- Environment Variables：无需配置

### 3. 部署并验收

点击 **Deploy**。部署完成后访问 `/`、`/graphic`、`/3d`，并直接刷新 `/graphic` 与 `/3d` 检查 SPA 回退；`vercel.json` 已配置重写规则。确认无误后可按需在项目设置中绑定自定义域名。

## 发布前仍需补充

- 64 张作品图片：平面设计 46 张、三维设计 18 张，目前目录中只有 `.gitkeep`。
- `src/pages/Home.jsx` 中 `introCopy` 的定位、擅长方向与能力标签可按真实经历继续完善；姓名已设置为胡新晨（HSTARS）。
- `src/data/works.js` 中 24 条示例项目的标题、描述、标签、年份与精选状态。
- `src/data/site.js` 中的 Behance / 站酷 / 小红书链接仍需填写；品牌名称与邮箱已设置。
- 如需要更完整的社交分享卡片，可在拥有正式域名与分享图后补充 `og:url` 和 `og:image`。
