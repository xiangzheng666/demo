// API接口文件 - auth.js
// 统一管理认证相关的API接口

import request from '@/utils/request.js'
import { mockLogin, mockRegister } from '@/utils/mock.js'

/**
 * 登录接口
 * @param {Object} data - 登录参数
 * @param {string} data.username - 用户名
 * @param {string} data.password - 密码
 * @param {boolean} data.remember - 记住我
 * @returns {Promise}
 */
export function loginApi(data) {
	// 在开发环境中可以使用mock数据
	if (process.env.NODE_ENV === 'development' || true) { // 暂时使用mock
		return mockLogin(data.username, data.password)
	} else {
		return request({
			url: '/auth/login',
			method: 'POST',
			data
		})
	}
}

/**
 * 注册接口
 * @param {Object} data - 注册参数
 * @returns {Promise}
 */
export function registerApi(data) {
	// 开发环境使用 mock
	if (process.env.NODE_ENV === 'development' || true) {
		return mockRegister(data)
	} else {
		return request({
			url: '/auth/register',
			method: 'POST',
			data
		})
	}
}

/**
 * 获取用户信息接口
 * @returns {Promise}
 */
export function getUserInfoApi() {
	return request({
		url: '/auth/userinfo',
		method: 'GET'
	})
}

/**
 * 退出登录接口
 * @returns {Promise}
 */
export function logoutApi() {
	return request({
		url: '/auth/logout',
		method: 'POST'
	})
}

/**
 * 刷新token接口
 * @returns {Promise}
 */
export function refreshTokenApi() {
	return request({
		url: '/auth/refresh',
		method: 'POST'
	})
}

/**
 * 发送验证码接口（忘记密码）
 * @param {string} email - 邮箱地址
 * @returns {Promise}
 */
export function sendCodeApi(email) {
	// 开发环境使用 mock
	if (process.env.NODE_ENV === 'development' || true) {
		const { mockSendCode } = require('@/utils/mock.js')
		return mockSendCode(email)
	} else {
		return request({
			url: '/auth/send-code',
			method: 'POST',
			data: { email }
		})
	}
}

/**
 * 重置密码接口
 * @param {Object} data - 重置密码参数
 * @param {string} data.email - 邮箱
 * @param {string} data.code - 验证码
 * @param {string} data.newPassword - 新密码
 * @returns {Promise}
 */
export function resetPasswordApi(data) {
	// 开发环境使用 mock
	if (process.env.NODE_ENV === 'development' || true) {
		const { mockResetPassword } = require('@/utils/mock.js')
		return mockResetPassword(data.email, data.code, data.newPassword)
	} else {
		return request({
			url: '/auth/reset-password',
			method: 'POST',
			data
		})
	}
}