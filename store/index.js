// store/index.js
// 简单的状态管理，如果项目复杂可以考虑使用完整的vuex

export default {
	namespaced: true,
	state: {
		token: uni.getStorageSync('token') || '',
		userInfo: uni.getStorageSync('userInfo') || null,
		isLoggedIn: false
	},
	mutations: {
		SET_TOKEN(state, token) {
			state.token = token
			uni.setStorageSync('token', token)
		},
		SET_USER_INFO(state, userInfo) {
			state.userInfo = userInfo
			uni.setStorageSync('userInfo', userInfo)
		},
		SET_IS_LOGGED_IN(state, status) {
			state.isLoggedIn = status
		},
		CLEAR_AUTH(state) {
			state.token = ''
			state.userInfo = null
			state.isLoggedIn = false
			uni.removeStorageSync('token')
			uni.removeStorageSync('userInfo')
		}
	},
	actions: {
		async login({ commit }, authData) {
			commit('SET_TOKEN', authData.token)
			commit('SET_USER_INFO', authData.user)
			commit('SET_IS_LOGGED_IN', true)
		},
		async logout({ commit }) {
			commit('CLEAR_AUTH')
		}
	},
	getters: {
		isLoggedIn: state => state.isLoggedIn,
		userInfo: state => state.userInfo,
		token: state => state.token
	}
}