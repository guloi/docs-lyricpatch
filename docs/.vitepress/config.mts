import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#5e7d17' }]
  ],
  title: "LyricPatch 文档",
  description: "LyricPatch 使用说明、JSON 格式与配置项参考",
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '使用说明', link: '/lyricpatch' },
      { text: 'JSON 格式', link: '/json' },
      { text: '配置项', link: '/config' },
      { text: '动画与高亮', link: '/animations' },
      { text: '主站', link: 'https://xposed-lyricpatch.kusilk.de5.net/', target: '_self' }
    ],

    sidebar: [
      {
        text: '文档',
        items: [
          { text: '使用说明', link: '/lyricpatch' },
          { text: 'JSON 格式', link: '/json' },
          { text: '配置项参考', link: '/config' },
          { text: '动画与高亮', link: '/animations' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/guloi/xposed-lyricPatch' }
    ],

    sidebarMenuLabel: '菜单',
    outlineTitle: '本页目录',
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    langMenuLabel: '切换语言',
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    notFound: {
      code: '404',
      title: '页面不存在',
      quote: '这个地址没有对应的页面，可能链接过期了。',
      linkLabel: '返回首页',
      linkText: '返回首页'
    },

    footer: {
      message: 'LyricPatch · 使用说明、配置参考与动画文档',
      copyright: 'LSPosed 模块 · DerpFest v17'
    }
  }
})
