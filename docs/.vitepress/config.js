export default {
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "./docs/.vitepress/theme/styles/variables.scss" as *;`,
        },
      },
    },
  },
  title: "Govind's Vue Component Library",
  description: "Govind's copy-paste Vue 3 components",
  themeConfig: {
    nav: [
      { text: "Setup", link: "/setup/" },
      { text: "Components", link: "/components/" },
      { text: "Guides", link: "/guides/" },
      { text: "Tools", link: "/tools/" },
    ],
    sidebar: {
      "/setup/": [
        {
          text: "Setup",
          items: [
            { text: "Overview", link: "/setup/" },
            { text: "Getting Started", link: "/setup/getting-started" },
            { text: "Project Structure", link: "/setup/project-structure" },
            {
              text: "Using the Component Library",
              link: "/setup/using-component-library",
            },
          ],
        },
      ],
      "/guides/": [
        {
          text: "Component Guides",
          items: [
            {
              text: "Building Forms",
              link: "/guides/building-forms",
            },
          ],
        },
        {
          text: "Composable Guides",
          items: [
            {
              text: "useToast & useSnackbar",
              link: "/guides/using-toast-and-snackbar",
            },
            {
              text: "usePopup",
              link: "/guides/using-popup-composable",
            },
            {
              text: "useSpotlightOverlay",
              link: "/guides/using-spotlight-overlay",
            },
            {
              text: "useRemToPixel",
              link: "/guides/using-rem-to-pixel",
            },
            {
              text: "useVueCommonUtilities",
              link: "/guides/using-vue-common-utilities",
            },
            {
              text: "useCommonUtilities",
              link: "/guides/using-common-utilities",
            },
            {
              text: "useRemIndicator",
              link: "/guides/using-rem-indicator",
            },
          ],
        },
        {
          text: "Deployment & Workflows",
          items: [
            {
              text: "Uploading Assets to CDN and Deployment Flow",
              link: "/guides/uploading-assets-to-cdn-and-deployment-flow",
            },
          ],
        },
      ],
      "/components/": [
        {
          text: "Base Components",
          items: [
            {
              text: "Chip",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/chip/api" },
                { text: "Code", link: "/components/chip/code" },
                { text: "Demo", link: "/components/chip/demo" },
                { text: "Overview", link: "/components/chip/" },
              ],
            },
            {
              text: "Menu",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/menu/api" },
                { text: "Code", link: "/components/menu/code" },
                { text: "Demo", link: "/components/menu/demo" },
                { text: "Overview", link: "/components/menu/" },
              ],
            },
            {
              text: "PopOver",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/popOver/api" },
                { text: "Code", link: "/components/popOver/code" },
                { text: "Demo", link: "/components/popOver/demo" },
                { text: "Overview", link: "/components/popOver/" },
              ],
            },
            {
              text: "ScrollObserver",
              collapsed: true,
              items: [
                {
                  text: "API Reference",
                  link: "/components/scrollobserver/api",
                },
                { text: "Code", link: "/components/scrollobserver/code" },
                { text: "Overview", link: "/components/scrollobserver/" },
              ],
            },
            {
              text: "Table",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/table/api" },
                { text: "Code", link: "/components/table/code" },
                { text: "Demo", link: "/components/table/demo" },
                { text: "Overview", link: "/components/table/" },
              ],
            },
            {
              text: "Toast",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/toast/api" },
                { text: "Code", link: "/components/toast/code" },
                { text: "Demo", link: "/components/toast/demo" },
                { text: "Overview", link: "/components/toast/" },
              ],
            },
            {
              text: "Tooltip",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/tooltip/api" },
                { text: "Code", link: "/components/tooltip/code" },
                { text: "Demo", link: "/components/tooltip/demo" },
                { text: "Overview", link: "/components/tooltip/" },
              ],
            },
            {
              text: "VirtualTree",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/virtualTree/api" },
                { text: "Code", link: "/components/virtualTree/code" },
                { text: "Demo", link: "/components/virtualTree/demo" },
                { text: "Overview", link: "/components/virtualTree/" },
              ],
            },
            {
              text: "Cropper",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/basicCropper/api" },
                { text: "Code", link: "/components/basicCropper/code" },
                { text: "Demo", link: "/components/basicCropper/demo" },
                { text: "Overview", link: "/components/basicCropper/" },
              ],
            },
            {
              text: "Draggable",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/basicDraggable/api" },
                { text: "Code", link: "/components/basicDraggable/code" },
                { text: "Demo", link: "/components/basicDraggable/demo" },
                { text: "Overview", link: "/components/basicDraggable/" },
              ],
            },
            // 💡 Add your component here in sorted order
          ],
        },
        {
          text: "Form Components",
          items: [
            {
              text: "Autocomplete",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/autocomplete/api" },
                { text: "Code", link: "/components/autocomplete/code" },
                { text: "Demo", link: "/components/autocomplete/demo" },
                { text: "Overview", link: "/components/autocomplete/" },
              ],
            },
            {
              text: "Checkbox",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/checkbox/api" },
                { text: "Code", link: "/components/checkbox/code" },
                { text: "Demo", link: "/components/checkbox/demo" },
                { text: "Overview", link: "/components/checkbox/" },
              ],
            },
            {
              text: "ComboBox",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/combobox/api" },
                { text: "Code", link: "/components/combobox/code" },
                { text: "Demo", link: "/components/combobox/demo" },
                { text: "Overview", link: "/components/combobox/" },
              ],
            },
            {
              text: "ColorPicker",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/colorpicker/api" },
                { text: "Code", link: "/components/colorpicker/code" },
                { text: "Demo", link: "/components/colorpicker/demo" },
                { text: "Overview", link: "/components/colorpicker/" },
              ],
            },
            {
              text: "DatePicker",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/datepicker/api" },
                { text: "Code", link: "/components/datepicker/code" },
                { text: "Demo", link: "/components/datepicker/demo" },
                { text: "Overview", link: "/components/datepicker/" },
              ],
            },
            {
              text: "Dropdown",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/dropdown/api" },
                { text: "Code", link: "/components/dropdown/code" },
                { text: "Demo", link: "/components/dropdown/demo" },
                { text: "Overview", link: "/components/dropdown/" },
              ],
            },
            {
              text: "FileInput",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/fileinput/api" },
                { text: "Code", link: "/components/fileinput/code" },
                { text: "Demo", link: "/components/fileinput/demo" },
                { text: "Overview", link: "/components/fileinput/" },
              ],
            },
            {
              text: "Input",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/input/api" },
                { text: "Code", link: "/components/input/code" },
                { text: "Demo", link: "/components/input/demo" },
                { text: "Overview", link: "/components/input/" },
              ],
            },
            {
              text: "Range",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/range/api" },
                { text: "Code", link: "/components/range/code" },
                { text: "Demo", link: "/components/range/demo" },
                { text: "Overview", link: "/components/range/" },
              ],
            },
            {
              text: "Radio",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/radio/api" },
                { text: "Code", link: "/components/radio/code" },
                { text: "Demo", link: "/components/radio/demo" },
                { text: "Overview", link: "/components/radio/" },
              ],
            },
            {
              text: "Slider",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/slider/api" },
                { text: "Code", link: "/components/slider/code" },
                { text: "Demo", link: "/components/slider/demo" },
                { text: "Overview", link: "/components/slider/" },
              ],
            },
            {
              text: "Switch",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/switch/api" },
                { text: "Code", link: "/components/switch/code" },
                { text: "Demo", link: "/components/switch/demo" },
                { text: "Overview", link: "/components/switch/" },
              ],
            },
            {
              text: "TextArea",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/textarea/api" },
                { text: "Code", link: "/components/textarea/code" },
                { text: "Demo", link: "/components/textarea/demo" },
                { text: "Overview", link: "/components/textarea/" },
              ],
            },
            {
              text: "TimePicker",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/timepicker/api" },
                { text: "Code", link: "/components/timepicker/code" },
                { text: "Demo", link: "/components/timepicker/demo" },
                { text: "Overview", link: "/components/timepicker/" },
              ],
            },
            // 💡 Add your component here in sorted order
          ],
        },
        {
          text: "UI Components",
          items: [
            {
              text: "Accordion",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/accordion/api" },
                { text: "Code", link: "/components/accordion/code" },
                { text: "Demo", link: "/components/accordion/demo" },
                { text: "Overview", link: "/components/accordion/" },
              ],
            },
            {
              text: "BreadCrumb",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/breadcrumb/api" },
                { text: "Code", link: "/components/breadcrumb/code" },
                { text: "Demo", link: "/components/breadcrumb/demo" },
                { text: "Overview", link: "/components/breadcrumb/" },
              ],
            },
            {
              text: "Pagination",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/pagination/api" },
                { text: "Code", link: "/components/pagination/code" },
                { text: "Demo", link: "/components/pagination/demo" },
                { text: "Overview", link: "/components/pagination/" },
              ],
            },
            {
              text: "SliderGroup",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/sliderGroup/api" },
                { text: "Code", link: "/components/sliderGroup/code" },
                { text: "Demo", link: "/components/sliderGroup/demo" },
                { text: "Overview", link: "/components/sliderGroup/" },
              ],
            },
            {
              text: "Snackbar",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/snackbar/api" },
                { text: "Code", link: "/components/snackbar/code" },
                { text: "Demo", link: "/components/snackbar/demo" },
                { text: "Overview", link: "/components/snackbar/" },
              ],
            },
            {
              text: "Tabs",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/tabs/api" },
                { text: "Code", link: "/components/tabs/code" },
                { text: "Demo", link: "/components/tabs/demo" },
                { text: "Overview", link: "/components/tabs/" },
              ],
            },
            // 💡 Add your component here in sorted order
          ],
        },
        {
          text: "Progress Components",
          items: [
            {
              text: "CircularProgress",
              collapsed: true,
              items: [
                {
                  text: "API Reference",
                  link: "/components/circularprogress/api",
                },
                { text: "Code", link: "/components/circularprogress/code" },
                { text: "Demo", link: "/components/circularprogress/demo" },
                { text: "Overview", link: "/components/circularprogress/" },
              ],
            },
            {
              text: "LinearProgress",
              collapsed: true,
              items: [
                {
                  text: "API Reference",
                  link: "/components/linearprogress/api",
                },
                { text: "Code", link: "/components/linearprogress/code" },
                { text: "Demo", link: "/components/linearprogress/demo" },
                { text: "Overview", link: "/components/linearprogress/" },
              ],
            },
            {
              text: "Loader",
              collapsed: true,
              items: [
                { text: "API Reference", link: "/components/loader/api" },
                { text: "Code", link: "/components/loader/code" },
                { text: "Demo", link: "/components/loader/demo" },
                { text: "Overview", link: "/components/loader/" },
              ],
            },
            // 💡 Add your component here in sorted order
          ],
        },
        {
          text: "Navigation Components",
          items: [
            {
              text: "HorizontalAppBar",
              collapsed: true,
              items: [
                {
                  text: "API Reference",
                  link: "/components/horizontalAppBar/api",
                },
                { text: "Code", link: "/components/horizontalAppBar/code" },
                { text: "Demo", link: "/components/horizontalAppBar/demo" },
                { text: "Overview", link: "/components/horizontalAppBar/" },
              ],
            },
            {
              text: "VerticalAppBar",
              collapsed: true,
              items: [
                {
                  text: "API Reference",
                  link: "/components/verticalAppBar/api",
                },
                { text: "Code", link: "/components/verticalAppBar/code" },
                { text: "Demo", link: "/components/verticalAppBar/demo" },
                { text: "Overview", link: "/components/verticalAppBar/" },
              ],
            },
            // 💡 Add your component here in sorted order
          ],
        },
        {
          text: "Onboarding/Tour Components",
          items: [
            {
              text: "Spotlight Overlay",
              collapsed: true,
              items: [
                {
                  text: "API Reference",
                  link: "/components/spotlightOverlay/api",
                },
                { text: "Code", link: "/components/spotlightOverlay/code" },
                { text: "Demo", link: "/components/spotlightOverlay/demo" },
                { text: "Overview", link: "/components/spotlightOverlay/" },
              ],
            },
            // 💡 Add your component here in sorted order
          ],
        },
        {
          text: "Chat Agent Components",
          items: [
            {
              text: "Chat Shell",
              collapsed: true,
              items: [
                { text: "Overview", link: "/components/chatAgentComponents/" },
                {
                  text: "API Reference",
                  link: "/components/chatAgentComponents/api",
                },
                { text: "Code", link: "/components/chatAgentComponents/code" },
                { text: "Demo", link: "/components/chatAgentComponents/demo" },
              ],
            },
            // 💡 Add your component here in sorted order
          ],
        },
        {
          text: "Data Visualization Components",
          items: [
            {
              text: "GanttChart",
              collapsed: true,
              items: [
                { text: "Overview", link: "/components/ganttChart/" },
                { text: "API Reference", link: "/components/ganttChart/api" },
                { text: "Code", link: "/components/ganttChart/code" },
                { text: "Demo", link: "/components/ganttChart/demo" },
              ],
            },
            // 💡 Add your component here in sorted order
          ],
        },
        {
          text: "Composables",
          items: [
            {
              text: "Common Utilities",
              link: "/components/composable/commonUtilities",
            },
            {
              text: "Popup Composable",
              link: "/components/composable/popup",
            },
            {
              text: "Rem To Pixel",
              link: "/components/composable/remToPixel",
            },
            {
              text: "Snackbar Composable",
              link: "/components/composable/snackbar",
            },
            {
              text: "Spotlight Overlay Composable",
              link: "/components/composable/spotlightOverlay",
            },
            {
              text: "Toast Composable",
              link: "/components/composable/toast",
            },
            // 💡 Add your component here in sorted order
          ],
        },
      ],
      "/tools/": [
        {
          text: "Tools",
          items: [
            { text: "Color Name Finder", link: "/tools/color-name-finder/" },
          ],
        },
      ],
    },
  },
};
