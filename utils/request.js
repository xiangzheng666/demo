// 网络请求封装
// request.js

const BASE_URL = 'https://your-api-domain.com' // 替换为实际的API域名

/**
 * 统一请求方法
 * @param {Object} options - 请求配置
 * @returns {Promise}
 */
function request(options) {
	return new Promise((resolve, reject) => {
		// 获取本地存储的token
		const token = uni.getStorageSync('token') || ''
		
		uni.request({
			url: BASE_URL + options.url,
			method: options.method || 'GET',
			data: options.data || {},
			header: {
				'Content-Type': 'application/json',
				'Authorization': token ? `Bearer ${token}` : ''
			},
			success: (res) => {
				// 根据后端返回的数据结构处理响应
				if (res.statusCode === 200) {
					if (res.data.code === 200 || res.data.success) {
						resolve(res.data)
					} else {
						// 根据实际后端错误码处理
						uni.showToast({
							title: res.data.message || '请求失败',
							icon: 'none'
						})
						reject(new Error(res.data.message || '请求失败'))
					}
				} else {
					uni.showToast({
						title: '网络请求失败',
						icon: 'none'
					})
					reject(new Error('网络请求失败'))
				}
			},
			fail: (err) => {
				console.error('请求失败:', err)
				uni.showToast({
					title: '网络请求失败',
					icon: 'none'
				})
				reject(err)
			}
		})
	})
}

export default request