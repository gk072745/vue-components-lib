

export default {
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "./docs/.vitepress/theme/styles/variables.scss";`
        }
      }
    }
  },
  title: 'Vue Component Library',
  description: 'Copy-paste Vue components',
  themeConfig: {
    nav: [
      { text: 'Setup', link: '/setup/' },
      { text: 'Components', link: '/components/' }
    ],
    sidebar: {
      '/setup/': [
        {
          text: 'Setup',
          items: [
            { text: 'Getting Started', link: '/setup/' },
            { text: 'REM Conversion', link: '/setup/rem-conversion' }
          ]
        }
      ],
      '/components/': [
        {
          text: 'Base Components',
          items: [
            {
              text: 'Menu',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/base/menu/' },
                { text: 'API Reference', link: '/components/base/menu/api' },
                { text: 'Code', link: '/components/base/menu/code' }
              ]
            }
          ]
        },
        {
          text: 'UI Components',
          items: [
            // Future components like dropdown, tooltip, etc.
          ]
        }
      ]
    }
  }
}