import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import JsToLuaConverter from './components/JsToLuaConverter.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('JsToLuaConverter', JsToLuaConverter);
  },
} satisfies Theme;
