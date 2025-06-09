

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
                { text: 'Overview', link: '/components/menu/' },
                { text: 'API Reference', link: '/components/menu/api' },
                { text: 'Code', link: '/components/menu/code' }
              ]
            },
            {
              text: 'Table',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/table/' },
                { text: 'API Reference', link: '/components/table/api' },
                { text: 'Code', link: '/components/table/code' },
                { text: 'Demo', link: '/components/table/demo' }
              ]
            },
            {
              text: 'ScrollObserver',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/scrollobserver/' },
                { text: 'API Reference', link: '/components/scrollobserver/api' },
                { text: 'Code', link: '/components/scrollobserver/code' }
              ]
            },
            {
              text: 'PopOver',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/popover/' },
                { text: 'API Reference', link: '/components/popover/api' },
                { text: 'Code', link: '/components/popover/code' },
                { text: 'Demo', link: '/components/popover/demo' }
              ]
            },
            {
              text: 'Chip',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/chip/' },
                { text: 'API Reference', link: '/components/chip/api' },
                { text: 'Code', link: '/components/chip/code' },
                { text: 'Demo', link: '/components/chip/demo' }
              ]
            },
            {
              text: 'Toast',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/toast/' },
                { text: 'API Reference', link: '/components/toast/api' },
                { text: 'Code', link: '/components/toast/code' },
                { text: 'Demo', link: '/components/toast/demo' }
              ]
            },
          ]
        },
        {
          text: 'Form Components',
          items: [
            {
              text: 'Input',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/input/' },
                { text: 'API Reference', link: '/components/input/api' },
                { text: 'Code', link: '/components/input/code' },
                { text: 'Demo', link: '/components/input/demo' }
              ]
            },
            {
              text: 'TextArea',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/textarea/' },
                { text: 'API Reference', link: '/components/textarea/api' },
                { text: 'Code', link: '/components/textarea/code' },
                { text: 'Demo', link: '/components/textarea/demo' }
              ]
            },
            {
              text: 'Radio',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/radio/' },
                { text: 'API Reference', link: '/components/radio/api' },
                { text: 'Code', link: '/components/radio/code' },
                { text: 'Demo', link: '/components/radio/demo' }
              ]
            },
            {
              text: 'Checkbox',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/checkbox/' },
                { text: 'API Reference', link: '/components/checkbox/api' },
                { text: 'Code', link: '/components/checkbox/code' },
                { text: 'Demo', link: '/components/checkbox/demo' }
              ]
            },
            {
              text: 'FileInput',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/fileinput/' },
                { text: 'API Reference', link: '/components/fileinput/api' },
                { text: 'Code', link: '/components/fileinput/code' }
              ]
            },
            {
              text: 'DatePicker',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/datepicker/' },
                { text: 'API Reference', link: '/components/datepicker/api' },
                { text: 'Code', link: '/components/datepicker/code' }
              ]
            },
            {
              text: 'Range',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/range/' },
                { text: 'API Reference', link: '/components/range/api' },
                { text: 'Code', link: '/components/range/code' },
                { text: 'Demo', link: '/components/range/demo' }
              ]
            },
            {
              text: 'Switch',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/switch/' },
                { text: 'API Reference', link: '/components/switch/api' },
                { text: 'Code', link: '/components/switch/code' },
                { text: 'Demo', link: '/components/switch/demo' }
              ]
            },
            {
              text: 'Slider',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/slider/' },
                { text: 'API Reference', link: '/components/slider/api' },
                { text: 'Code', link: '/components/slider/code' },
                { text: 'Demo', link: '/components/slider/demo' }
              ]
            },
            {
              text: 'TimePicker',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/timepicker/' },
                { text: 'API Reference', link: '/components/timepicker/api' },
                { text: 'Code', link: '/components/timepicker/code' },
                // { text: 'Demo', link: '/components/timepicker/demo' }
              ]
            },
            {
              text: 'ColorPicker',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/colorpicker/' },
                { text: 'API Reference', link: '/components/colorpicker/api' },
                { text: 'Code', link: '/components/colorpicker/code' },
                { text: 'Demo', link: '/components/colorpicker/demo' }
              ]
            },
          ]
        },
        {
          text: 'UI Components',
          items: [
            {
              text: 'Accordion',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/accordion/' },
                { text: 'API Reference', link: '/components/accordion/api' },
                { text: 'Code', link: '/components/accordion/code' },
                { text: 'Demo', link: '/components/accordion/demo' }
              ]
            },
            {
              text: 'Tabs',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/tabs/' },
                { text: 'API Reference', link: '/components/tabs/api' },
                { text: 'Code', link: '/components/tabs/code' },
                { text: 'Demo', link: '/components/tabs/demo' }
              ]
            },
            {
              text: 'SliderGroup',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/slidergroup/' },
                { text: 'API Reference', link: '/components/slidergroup/api' },
                { text: 'Code', link: '/components/slidergroup/code' },
                { text: 'Demo', link: '/components/slidergroup/demo' }
              ]
            }
          ]
        },
        {
          text: 'Progress Components',
          items: [
            {
              text: 'Loader',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/loader/' },
                { text: 'API Reference', link: '/components/loader/api' },
                { text: 'Code', link: '/components/loader/code' },
                { text: 'Demo', link: '/components/loader/demo' }
              ]
            },
            {
              text: 'LinearProgress',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/linearprogress/' },
                { text: 'API Reference', link: '/components/linearprogress/api' },
                { text: 'Code', link: '/components/linearprogress/code' },
                { text: 'Demo', link: '/components/linearprogress/demo' }
              ]
            },
            {
              text: 'CircularProgress',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/circularprogress/' },
                { text: 'API Reference', link: '/components/circularprogress/api' },
                { text: 'Code', link: '/components/circularprogress/code' },
                { text: 'Demo', link: '/components/circularprogress/demo' }
              ]
            }
          ]
        },
        {
          text: 'Navigation Components',
          items: [
            {
              text: 'HorizontalAppBar',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/horizontalappbar/' },
                { text: 'API Reference', link: '/components/horizontalappbar/api' },
                { text: 'Code', link: '/components/horizontalappbar/code' },
                { text: 'Demo', link: '/components/horizontalappbar/demo' }
              ]
            },
            {
              text: 'VerticalAppBar',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/components/verticalappbar/' },
                { text: 'API Reference', link: '/components/verticalappbar/api' },
                { text: 'Code', link: '/components/verticalappbar/code' },
                { text: 'Demo', link: '/components/verticalappbar/demo' }
              ]
            },
          ]
        },
      ]
    }
  }
}
