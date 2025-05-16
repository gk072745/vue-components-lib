import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './styles/main.scss'
import OMenu from '../../../src/components/OMenu.vue'
import ODropdown from '../../../src/components/ODropdown.vue'
import ThemeWrapper from '../../components/ThemeWrapper.vue'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(ThemeWrapper, null, [
      h(DefaultTheme.Layout)
    ])
  },
  enhanceApp({ app }) {
    app.component('OMenu', OMenu)
    app.component('ODropdown', ODropdown)
  }
}