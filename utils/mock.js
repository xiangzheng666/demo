// utils/mock.js
// Mock API for testing

export function mockLogin(username, password) {
	return new Promise((resolve, reject) => {
		// 模拟网络延迟
		setTimeout(() => {
			// 简单验证
			if (username === 'admin' && password === '123456') {
				resolve({
					code: 200,
					data: {
						token: 'mock_token_' + Date.now(),
						user: {
							id: 1,
							username: 'admin',
							nickname: '管理员',
							email: 'admin@example.com',
							avatar: '/static/logo.png'
						}
					},
					message: '登录成功'
				})
			} else {
				reject({
					code: 401,
					message: '用户名或密码错误'
				})
			}
		}, 1000)
	})
}

export function mockRegister(data) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			// 简单验证
			if (data.username && data.password && data.email) {
				if (data.username === 'admin') {
					reject({
						code: 400,
						message: '用户名已存在'
					})
				} else {
					resolve({
						code: 200,
						data: {
							user: {
								id: Date.now(),
								username: data.username,
								nickname: data.username,
								email: data.email
							}
						},
						message: '注册成功'
					})
				}
			} else {
				reject({
					code: 400,
					message: '请填写完整信息'
				})
			}
		}, 1000)
	})
}

export function mockSendCode(email) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (email && email.includes('@')) {
				resolve({
					code: 200,
					data: {
						code: '123456' // 实际应该是随机生成
					},
					message: '验证码已发送'
				})
			} else {
				reject({
					code: 400,
					message: '邮箱格式不正确'
				})
			}
		}, 1000)
	})
}

export function mockResetPassword(email, code, newPassword) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (code === '123456') {
				resolve({
					code: 200,
					data: {},
					message: '密码重置成功'
				})
			} else {
				reject({
					code: 400,
					message: '验证码错误'
				})
			}
		}, 1000)
	})
}