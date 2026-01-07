<template>
	<view class="login-container">
		<!-- Logo with animation -->
		<view class="logo-container" :class="{ 'logo-bounce': logoAnimated }">
			<u-image
				src="/static/logo.png"
				width="120px"
				height="120px"
				:radius="10"
				shape="circle"
			></u-image>
		</view>

		<!-- Login Form -->
		<view class="form-container" :class="{ 'form-slide-up': formAnimated }">
			<view class="form-header">
				<u-icon name="account" size="40" color="#2979ff"></u-icon>
				<text class="form-title">{{ $t('login.loginBtn') }}</text>
			</view>
			
			<u-form
				:model="form"
				ref="loginFormRef"
				:rules="rules"
			>
				<u-form-item
					prop="username"
					:label="$t('login.username')"
					:borderBottom="true"
				>
					<template #label>
						<view class="form-item-label">
							<u-icon name="account-fill" size="18" color="#909399"></u-icon>
							<text
								style="
									width: 40px;
									display: inline-block;
									text-align: justify;
									text-align-last: justify;
									white-space: nowrap;
								"
								>
								{{ $t('login.username') }}
							</text>
						</view>
					</template>
					<u-input
						v-model="form.username"
						:placeholder="$t('login.usernamePlaceholder')"
						:border="formBorder"
						:clearable="true"
						prefixIcon="account"
					></u-input>
				</u-form-item>

				<u-form-item
					prop="password"
					:label="$t('login.password')"
					:borderBottom="true"
				>
					<template #label>
						<view class="form-item-label">
							<u-icon name="lock-fill" size="18" color="#909399"></u-icon>
							<text
								style="
									width: 40px;
									display: inline-block;
									text-align: justify;
									text-align-last: justify;
									white-space: nowrap;
								"
								>
								{{ $t('login.password') }}
							</text>
						</view>
					</template>
					<u-input
						v-model="form.password"
						type="password"
						:placeholder="$t('login.passwordPlaceholder')"
						:border="formBorder"
						:clearable="true"
						prefixIcon="lock"
					></u-input>
				</u-form-item>
			</u-form>

			<!-- Remember me checkbox -->
			<view class="remember-me">
				<u-checkbox-group v-model="rememberValue">
					<u-checkbox
						name="remember"
						:icon-size="14"
						:label="$t('login.rememberMe')"
					></u-checkbox>
				</u-checkbox-group>
			</view>

			<!-- Login button -->
			<view class="login-button-wrapper">
				<u-button
					type="primary"
					@click="handleLogin"
					:loading="loading"
					:customStyle="btnStyle"
					:ripple="true"
				>
					<template v-if="!loading">
						<u-icon name="checkmark-circle" size="20" color="#fff" style="margin-right: 8rpx;"></u-icon>
						{{ $t('login.loginBtn') }}
					</template>
				</u-button>
			</view>

			<!-- Other options -->
			<view class="other-options">
				<view class="option-item" @click="handleForgetPassword">
					<u-icon name="question-circle" size="16" color="#2979ff"></u-icon>
					<u-text
						:text="$t('login.forgetPassword')"
						:color="primaryColor"
						size="14"
						:lineHeight="20"
					></u-text>
				</view>

				<view class="option-item" @click="handleRegister">
					<u-icon name="plus-circle" size="16" color="#2979ff"></u-icon>
					<u-text
						:text="$t('login.register')"
						:color="primaryColor"
						size="14"
						:lineHeight="20"
					></u-text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import { loginApi } from '@/api/auth.js'

export default {
	name: 'LoginPage',
	data() {
		return {
			form: {
				username: '',
				password: '',
				remember: false
			},
			rememberValue: [], // checkbox-group 的值，数组形式
			logoAnimated: false,
			formAnimated: false,
			rules: {
				username: [
					{
						required: true,
						message: this.$t('login.usernameRequired'),
						trigger: ['blur', 'change']
					},
					{
						min: 3,
						max: 20,
						message: this.$t('login.usernameLength'),
						trigger: ['blur', 'change']
					}
				],
				password: [
					{
						required: true,
						message: this.$t('login.passwordRequired'),
						trigger: ['blur', 'change']
					},
					{
						min: 6,
						message: this.$t('login.passwordLength'),
						trigger: ['blur', 'change']
					}
				]
			},
			loading: false,
			formBorder: 'surround',
			primaryColor: '#2979ff',
			btnStyle: {
				width: '100%',
				height: '88rpx',
				borderRadius: '44rpx'
			}
		}
	},
	onLoad() {
		// 页面加载时的初始化逻辑
	},
	onReady() {
		// 启动动画
		setTimeout(() => {
			this.logoAnimated = true
		}, 100)
		setTimeout(() => {
			this.formAnimated = true
		}, 300)
	},
	watch: {
		// 监听 rememberValue 变化，同步到 form.remember
		rememberValue: {
			handler(newVal) {
				this.form.remember = newVal.includes('remember')
			},
			immediate: true
		}
	},
	methods: {
		// 处理登录
		async handleLogin() {
			// 验证表单
			await this.$refs.loginFormRef.validate().catch(err => {
				console.log('表单验证失败', err)
				return
			})

			this.loading = true

			try {
				const response = await loginApi(this.form)

				// 登录成功处理
				uni.setStorageSync('token', response.data.token)
				if (this.form.remember) {
					uni.setStorageSync('userInfo', response.data.user)
				}

				uni.setStorageSync('isLoggedIn', true)

				uni.showToast({
					title: this.$t('login.loginSuccess'),
					icon: 'success'
				})

				// 跳转到首页
				setTimeout(() => {
					uni.reLaunch({
						url: '/pages/index/index'
					})
				}, 1500)

			} catch (error) {
				console.error('登录失败', error)
				uni.showToast({
					title: error.message || this.$t('login.loginFailed'),
					icon: 'none',
					duration: 2000
				})
			} finally {
				this.loading = false
			}
		},

		// 处理忘记密码
		handleForgetPassword() {
			uni.navigateTo({
				url: '/pages/login/forget-password'
			})
		},

		// 处理注册
		handleRegister() {
			uni.navigateTo({
				url: '/pages/login/register'
			})
		}
	}
}
</script>

<style lang="scss" scoped>
.login-container {
	width: 100%;
	min-height: 100vh;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: flex-start;
	padding: 150rpx 40rpx 40rpx;
	box-sizing: border-box;
	background: linear-gradient(135deg, #72edf2 10%, #5151e5 100%);
}

.logo-container {
	margin-bottom: 60rpx;
	display: flex;
	justify-content: center;
	opacity: 0;
	transform: translateY(-50rpx) scale(0.8);
	transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.logo-container.logo-bounce {
	opacity: 1;
	transform: translateY(0) scale(1);
}

.form-container {
	width: 100%;
	padding: 40rpx;
	background-color: #fff;
	border-radius: 20rpx;
	box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.1);
	opacity: 0;
	transform: translateY(50rpx);
	transition: all 0.6s ease-out;
}

.form-container.form-slide-up {
	opacity: 1;
	transform: translateY(0);
}

.form-header {
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 40rpx;
	gap: 16rpx;
}

.form-title {
	font-size: 36rpx;
	font-weight: 600;
	color: #303133;
}

.form-item-label {
	display: flex;
	align-items: center;
	gap: 8rpx;
}

.remember-me {
	margin-top: 20rpx;
	margin-bottom: 30rpx;
	padding: 0 10rpx;
}

.login-button-wrapper {
	width: 100%;
	margin-top: 20rpx;
	margin-bottom: 20rpx;
}

.other-options {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-top: 30rpx;
	padding-top: 20rpx;
	border-top: 1rpx solid #eee;
}

.option-item {
	display: flex;
	align-items: center;
	gap: 8rpx;
	padding: 10rpx;
	border-radius: 8rpx;
	transition: all 0.3s ease;
}

.option-item:active {
	background-color: rgba(41, 121, 255, 0.1);
	transform: scale(0.95);
}

::v-deep .u-form-item {
	margin-bottom: 30rpx;
}

/* 调整按钮样式 */
.login-button-wrapper ::v-deep .u-button {
	width: 100% !important;
	height: 88rpx !important;
	border-radius: 44rpx !important;
	font-size: 32rpx !important;
}
</style>