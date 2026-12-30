# M0reDr1nk.github.io

个人站点，用来做总结、分享和记录。线上地址：[https://m0redr1nk.github.io](https://m0redr1nk.github.io)

## 本地预览

需要 Node.js 22 或更高版本。

```bash
npm ci
npm run dev
```

浏览器打开提示的本地地址即可。生产构建与预览：

```bash
npm run build
npm run preview
```

## 如何新增文章

三个栏目对应三个目录：

| 栏目 | 目录 | 模板 |
| --- | --- | --- |
| 总结 | `summaries/` | `summaries/project-retrospective.md` |
| 分享 | `sharing/` | `sharing/workflow-template.md` |
| 记录 | `notes/` | `notes/debug-log.md` |

新增一篇时：

1. 复制对应栏目的模板，改成新文件名。
2. 修改文首 `title`、`description` 和正文。
3. 在 `.vitepress/config.mts` 里，把新文章加到对应侧边栏 `items`。

例如新增一篇总结：

```ts
{ text: '2026 一季度回顾', link: '/summaries/2026-q1-review' }
```

## 首次开启 GitHub Pages

仓库只需设置一次：

1. 打开 GitHub 仓库 **Settings → Pages**
2. 在 **Build and deployment** 中，将 **Source** 设为 **GitHub Actions**

之后每次推送到 `main`，或在 Actions 里手动运行 `Deploy VitePress site to Pages`，都会自动构建并发布。

## 内容使用

站点内容采用 CC BY-NC-SA 4.0。转载请注明出处与原文链接。
