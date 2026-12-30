import { defineConfig } from 'vitepress'

const ccNotice =
  '内容采用 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans" target="_blank" rel="noreferrer">CC BY-NC-SA 4.0</a> 协议，转载请注明出处与原文链接'

// VitePress serializes these functions into the client bundle, so each one
// must be fully self-contained and cannot call helpers from this module.
function indexTokenize(text: string): string[] {
  const tokens: string[] = []
  const parts = text
    .split(/[\s\n\r\p{P}\p{S}]+/u)
    .flatMap(
      (part) =>
        part.match(
          /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]+|[^\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]+/g
        ) ?? []
    )
    .filter(Boolean)

  for (const part of parts) {
    if (/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(part[0] ?? '')) {
      tokens.push(part)
      for (const ch of part) tokens.push(ch)
      for (let i = 0; i < part.length - 1; i++) tokens.push(part.slice(i, i + 2))
    } else {
      tokens.push(part.toLowerCase())
    }
  }
  return tokens
}

function searchTokenize(text: string): string[] {
  const tokens: string[] = []
  const parts = text
    .split(/[\s\n\r\p{P}\p{S}]+/u)
    .flatMap(
      (part) =>
        part.match(
          /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]+|[^\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]+/g
        ) ?? []
    )
    .filter(Boolean)

  for (const part of parts) {
    if (/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(part[0] ?? '')) {
      if (part.length === 1) {
        tokens.push(part)
      } else {
        for (let i = 0; i < part.length - 1; i++) tokens.push(part.slice(i, i + 2))
      }
    } else {
      tokens.push(part.toLowerCase())
    }
  }
  return tokens
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'M0reDr1nk',
  titleTemplate: ':title · M0reDr1nk',
  description: '总结、分享与记录',
  base: '/',
  lastUpdated: true,
  appearance: true,
  cleanUrls: false,
  srcExclude: ['README.md'],
  ignoreDeadLinks: false,
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#1f2937' }]
  ],
  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    },
    lineNumbers: false,
    codeCopyButtonTitle: '复制代码',
    container: {
      infoLabel: '信息',
      noteLabel: '备注',
      tipLabel: '提示',
      warningLabel: '警告',
      dangerLabel: '危险',
      detailsLabel: '详细信息',
      importantLabel: '重要',
      cautionLabel: '注意'
    }
  },
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'M0reDr1nk',
    nav: [
      { text: '总结', link: '/summaries/', activeMatch: '/summaries/' },
      { text: '分享', link: '/sharing/', activeMatch: '/sharing/' },
      { text: '记录', link: '/notes/', activeMatch: '/notes/' }
    ],
    sidebar: {
      '/summaries/': [
        {
          text: '总结',
          items: [
            { text: '栏目说明', link: '/summaries/' },
            { text: '项目复盘模板', link: '/summaries/project-retrospective' }
          ]
        }
      ],
      '/sharing/': [
        {
          text: '分享',
          items: [
            { text: '栏目说明', link: '/sharing/' },
            { text: '工作流分享模板', link: '/sharing/workflow-template' }
          ]
        }
      ],
      '/notes/': [
        {
          text: '记录',
          items: [
            { text: '栏目说明', link: '/notes/' },
            { text: '调试日志模板', link: '/notes/debug-log' }
          ]
        }
      ]
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short',
        forceLocale: true
      }
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    skipToContentLabel: '跳到正文',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/M0reDr1nk', ariaLabel: 'GitHub' }
    ],
    footer: {
      message: ccNotice,
      copyright: 'Copyright © 2026 M0reDr1nk'
    },
    notFound: {
      title: '页面未找到',
      quote: '这个地址没有对应内容，可能已经移动或尚未发布。',
      linkLabel: '返回首页',
      linkText: '回到首页'
    },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize: indexTokenize
          },
          searchOptions: {
            tokenize: searchTokenize,
            combineWith: 'AND',
            fuzzy: 0.2,
            prefix: true
          }
        },
        translations: {
          button: {
            buttonText: '搜索',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除查询',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关结果',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '上箭头',
              navigateDownKeyAriaLabel: '下箭头',
              closeText: '关闭',
              closeKeyAriaLabel: 'Esc'
            }
          }
        }
      }
    }
  }
})
