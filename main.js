import App from './App'
import uviewPlus from 'uview-plus'
import 'uview-plus/index.scss'
import { initI18n } from './utils/i18n'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'

// 初始化国际化
const i18n = initI18n()
Vue.use(i18n)

const app = new Vue({
  i18n,
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import { createI18n } from 'vue-i18n'

export function createApp() {
	const app = createSSRApp(App)

	// 初始化国际化
	const i18n = initI18n()
	app.use(i18n)

	app.use(uviewPlus)
	return {
		app
	}
}
// #endif


