<template>
	<view class="register-container">
		<!-- Logo -->
		<view class="logo-container">
			<u-image
				src="/static/logo.png"
				width="100px"
				height="100px"
				:radius="10"
				shape="circle"
			></u-image>
		</view>

		<!-- Register Form -->
		<view class="form-container" :class="{ 'form-slide-up': formAnimated }">
			<view class="form-header">
				<u-icon name="plus-circle-fill" size="40" color="#2979ff"></u-icon>
				<text class="form-title">{{ $t('register.title') }}</text>
			</view>
			
			<u-form
				:model="form"
				ref="registerFormRef"
				:rules="rules"
			>
				<u-form-item
					prop="username"
					:label="$t('register.username')"
					:borderBottom="true"
				>
					<template #label>
						<view class="form-item-label">
							<u-icon name="account-fill" size="18" color="#909399"></u-icon>
							<text>{{ $t('register.username') }}</text>
						</view>
					</template>
					<u-input
						v-model="form.username"
						:placeholder="$t('register.usernamePlaceholder')"
						:border="formBorder"
						:clearable="true"
						prefixIcon="account"
					></u-input>
				</u-form-item>

				<u-form-item
					prop="email"
					:label="$t('register.email')"
					:borderBottom="true"
				>
					<template #label>
						<view class="form-item-label">
							<u-icon name="email-fill" size="18" color="#909399"></u-icon>
							<text>{{ $t('register.email') }}</text>
						</view>
					</template>
					<u-input
						v-model="form.email"
						:placeholder="$t('register.emailPlaceholder')"
						:border="formBorder"
						:clearable="true"
						type="text"
						prefixIcon="email"
					></u-input>
				</u-form-item>

				<u-form-item
					prop="password"
					:label="$t('register.password')"
					:borderBottom="true"
				>
					<template #label>
						<view class="form-item-label">
							<u-icon name="lock-fill" size="18" color="#909399"></u-icon>
							<text>{{ $t('register.password') }}</text>
						</view>
					</template>
					<u-input
						v-model="form.password"
						type="password"
						:placeholder="$t('register.passwordPlaceholder')"
						:border="formBorder"
						:clearable="true"
						prefixIcon="lock"
					></u-input>
				</u-form-item>

				<u-form-item
					prop="confirmPassword"
					:label="$t('register.confirmPassword')"
					:borderBottom="true"
				>
					<template #label>
						<view class="form-item-label">
							<u-icon name="lock-fill" size="18" color="#909399"></u-icon>
							<text>{{ $t('register.confirmPassword') }}</text>
						</view>
					</template>
					<u-input
						v-model="form.confirmPassword"
						type="password"
						:placeholder="$t('register.confirmPasswordPlaceholder')"
						:border="formBorder"
						:clearable="true"
						prefixIcon="lock"
					></u-input>
				</u-form-item>
			</u-form>

			<!-- Agreement checkbox -->
			<view class="agreement-wrapper">
				<u-checkbox-group v-model="agreementValue">
					<u-checkbox
						name="agreement"
						:icon-size="14"
						:label="agreementText"
					></u-checkbox>
				</u-checkbox-group>
			</view>

			<!-- Register button -->
			<view class="register-button-wrapper">
				<u-button
					type="primary"
					@click="handleRegister"
					:loading="loading"
					:customStyle="btnStyle"
					:ripple="true"
				>
					<template v-if="!loading">
						<u-icon name="checkmark-circle" size="20" color="#fff" style="margin-right: 8rpx;"></u-icon>
						{{ $t('register.registerBtn') }}
					</template>
				</u-button>
			</view>

			<!-- Back to login -->
			<view class="back-login" @click="handleBackToLogin">
				<u-icon name="arrow-left" size="16" color="#2979ff"></u-icon>
				<u-text
					:text="$t('register.backToLogin')"
					:color="primaryColor"
					size="14"
					:lineHeight="20"
				></u-text>
			</view>
		</view>
	</view>
</template>

<script>
import { registerApi } from '@/api/auth.js'

export default {
	name: 'RegisterPage',
	data() {
		return {
			form: {
				username: '',
				email: '',
				password: '',
				confirmPassword: ''
			},
			agreementValue: [],
			formAnimated: false,
			rules: {
				username: [
					{
						required: true,
						message: this.$t('register.usernameRequired'),
						trigger: ['blur', 'change']
					},
					{
						min: 3,
						max: 20,
						message: this.$t('register.usernameLength'),
						trigger: ['blur', 'change']
					}
				],
				email: [
					{
						required: true,
						message: this.$t('register.emailRequired'),
						trigger: ['blur', 'change']
					},
					{
						pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
						message: this.$t('register.emailInvalid'),
						trigger: ['blur', 'change']
					}
				],
				password: [
					{
						required: true,
						message: this.$t('register.passwordRequired'),
						trigger: ['blur', 'change']
					},
					{
						min: 6,
						message: this.$t('register.passwordLength'),
						trigger: ['blur', 'change']
					}
				],
				confirmPassword: [
					{
						required: true,
						message: this.$t('register.confirmPasswordRequired'),
						trigger: ['blur', 'change']
					},
					{
						validator: (rule, value, callback) => {
							if (value !== this.form.password) {
								callback(new Error(this.$t('register.passwordNotMatch')))
							} else {
								callback()
							}
						},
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
	computed: {
		agreementText() {
			return `${this.$t('register.agreement')}${this.$t('register.agreementLink')}`
		}
	},
	watch: {
		agreementValue: {
			handler(newVal) {
				// 处理协议同意状态
			},
			immediate: true
		}
	},
	onReady() {
		setTimeout(() => {
			this.formAnimated = true
		}, 100)
	},
	methods: {
		// 处理注册
		async handleRegister() {
			// 检查协议是否同意
			if (!this.agreementValue.includes('agreement')) {
				uni.showToast({
					title: this.$t('register.agreementRequired'),
					icon: 'none'
				})
				return
			}

			// 验证表单
			await this.$refs.registerFormRef.validate().catch(err => {
				console.log('表单验证失败', err)
				return
			})

			this.loading = true

			try {
				const response = await registerApi({
					username: this.form.username,
					email: this.form.email,
					password: this.form.password
				})

				uni.showToast({
					title: this.$t('register.registerSuccess'),
					icon: 'success'
				})

				// 注册成功后跳转到登录页
				setTimeout(() => {
					uni.navigateBack()
				}, 1500)

			} catch (error) {
				console.error('注册失败', error)
				uni.showToast({
					title: error.message || this.$t('register.registerFailed'),
					icon: 'none',
					duration: 2000
				})
			} finally {
				this.loading = false
			}
		},

		// 返回登录页
		handleBackToLogin() {
			uni.navigateBack()
		}
	}
}
</script>

<style lang="scss" scoped>
.register-container {
	width: 100%;
	min-height: 100vh;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: flex-start;
	padding: 100rpx 40rpx 40rpx;
	box-sizing: border-box;
	background: linear-gradient(135deg, #72edf2 10%, #5151e5 100%);
}

.logo-container {
	margin-bottom: 40rpx;
	display: flex;
	justify-content: center;
}

.form-container {
	width: 100%;
	padding: 40rpx;
	background-color: #fff;
	border-radius: 20rpx;
	box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.1);
}

.form-container {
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
	font-size: 40rpx;
	font-weight: bold;
	color: #303133;
}

.form-item-label {
	display: flex;
	align-items: center;
	gap: 8rpx;
}

.agreement-wrapper {
	margin-top: 20rpx;
	margin-bottom: 30rpx;
	padding: 0 10rpx;
}

.register-button-wrapper {
	width: 100%;
	margin-top: 20rpx;
	margin-bottom: 20rpx;
}

.back-login {
	display: flex;
	justify-content: center;
	align-items: center;
	margin-top: 20rpx;
	gap: 8rpx;
	padding: 10rpx;
	border-radius: 8rpx;
	transition: all 0.3s ease;
}

.back-login:active {
	background-color: rgba(41, 121, 255, 0.1);
	transform: scale(0.95);
}

::v-deep .u-form-item {
	margin-bottom: 30rpx;
}

.register-button-wrapper ::v-deep .u-button {
	width: 100% !important;
	height: 88rpx !important;
	border-radius: 44rpx !important;
	font-size: 32rpx !important;
}
</style>

