// utils/i18n.js
// 国际化工具

import { createI18n } from 'vue-i18n'
import zhLocale from '@/locales/zh.js'
import enLocale from '@/locales/en.js'

// 获取系统语言
function getSystemLanguage() {
	const systemInfo = uni.getSystemInfoSync()
	const systemLang = systemInfo.language
	if (systemLang && systemLang.indexOf('zh') !== -1) {
		return 'zh'
	}
	return 'en'
}

// 初始化国际化
export function initI18n() {
	// 从本地存储获取语言设置，如果没有则使用系统语言
	let locale = uni.getStorageSync('locale') || getSystemLanguage()
	
	// 设置语言到本地存储
	uni.setStorageSync('locale', locale)
	
	const messages = {
		zh: {
			...zhLocale
		},
		en: {
			...enLocale
		}
	}
	
	// 创建i18n实例
	const i18n = createI18n({
		locale: locale,
		fallbackLocale: 'en',
		messages,
		legacy: false, // 使用 Composition API 模式
		globalInjection: true // 全局注入 $t
	})
	
	return i18n
}

// 切换语言
export function setLocale(locale) {
	uni.setStorageSync('locale', locale)
	// 重新加载页面以应用新语言
	setTimeout(() => {
		uni.reLaunch({
			url: '/pages/index/index'
		})
	}, 500)
}