# M0reDr1nk.github.io

个人站点，用来做总结、分享和记录。线上地址：[https://m0redr1nk.github.io](https://m0redr1nk.github.io)

站点基于 [Frosti](https://github.com/EveSunMaple/Frosti)（Astro）搭建。

## 本地预览

需要 Node.js 22 或更高版本，以及 pnpm 11。

```bash
pnpm install
pnpm run search:index
pnpm run dev
```

浏览器打开提示的本地地址即可。`search:index` 会先做一次生产构建并生成 Pagefind 搜索索引，方便本地搜索可用。

生产构建与预览：

```bash
pnpm build
pnpm preview
```

`pnpm build` 会执行类型检查、Astro 构建，并生成 Pagefind 搜索索引。

## 如何新增文章

文章放在 `src/content/blog/`。三个栏目对应三个分类：

| 栏目 | 分类 | 模板 |
| --- | --- | --- |
| 总结 | `总结` | `src/content/blog/project-retrospective.md` |
| 分享 | `分享` | `src/content/blog/workflow-template.md` |
| 记录 | `记录` | `src/content/blog/debug-log.md` |

新增一篇时：

1. 复制对应栏目的模板，改成新文件名，例如 `2026-q1-review.md`。
2. 修改文首 `title`、`description`、`pubDate`、`categories`、`tags` 和正文。
3. 保存后本地预览即可。分类页会按 `categories` 自动归档，不必再改导航配置。

文首示例：

```yaml
---
title: 2026 一季度回顾
description: 这一季做成了什么，偏差在哪里
pubDate: 2026-03-31
categories:
  - 总结
tags:
  - 复盘
  - 季度回顾
---
```

把 `draft: true` 写进文首，文章就不会出现在列表里。

## 首次开启 GitHub Pages

仓库只需设置一次：

1. 打开 GitHub 仓库 **Settings → Pages**
2. 在 **Build and deployment** 中，将 **Source** 设为 **GitHub Actions**

之后每次推送到 `main`，或在 Actions 里手动运行 `Deploy Astro site to Pages`，都会自动构建并发布。

## 内容使用

站点内容采用 CC BY-NC-SA 4.0。转载请注明出处与原文链接。
