<template>
	<view class="forget-container">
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

		<!-- Forget Password Form -->
		<view class="form-container" :class="{ 'form-slide-up': formAnimated }">
			<view class="form-header">
				<u-icon name="lock" size="40" color="#2979ff"></u-icon>
				<text class="form-title">{{ $t('forgetPassword.title') }}</text>
			</view>

			<u-form
				:model="form"
				ref="forgetFormRef"
				:rules="rules"
			>
				<u-form-item
					prop="email"
					:label="$t('forgetPassword.email')"
					:borderBottom="true"
				>
					<template #label>
						<view class="form-item-label">
							<u-icon name="email-fill" size="18" color="#909399"></u-icon>
							<text>{{ $t('forgetPassword.email') }}</text>
						</view>
					</template>
					<u-input
						v-model="form.email"
						:placeholder="$t('forgetPassword.emailPlaceholder')"
						:border="formBorder"
						:clearable="true"
						type="text"
						prefixIcon="email"
					></u-input>
				</u-form-item>

				<u-form-item
					prop="code"
					:label="$t('forgetPassword.code')"
					:borderBottom="true"
				>
					<template #label>
						<view class="form-item-label">
							<u-icon name="info-circle" size="18" color="#909399"></u-icon>
							<text>{{ $t('forgetPassword.code') }}</text>
						</view>
					</template>
					<view class="code-row">
						<u-input
							class="code-input"
							v-model="form.code"
							:placeholder="$t('forgetPassword.codePlaceholder')"
							:border="formBorder"
							:clearable="true"
							type="digit"
							maxlength="6"
							prefixIcon="info-circle"
						></u-input>
						<u-button
							class="code-button"
							type="primary"
							@click="handleSendCode"
							:loading="sending"
							:disabled="countdown > 0 || !form.email"
							:ripple="true"
						>
							<template v-if="!sending && countdown === 0">
								<u-icon name="arrow-right" size="16" color="#fff" style="margin-right: 4rpx;"></u-icon>
								{{ codeButtonText }}
							</template>
							<template v-else-if="countdown > 0">
								{{ codeButtonText }}
							</template>
						</u-button>
					</view>
				</u-form-item>

				<u-form-item
					prop="newPassword"
					:label="$t('forgetPassword.newPassword')"
					:borderBottom="true"
				>
					<template #label>
						<view class="form-item-label">
							<u-icon name="lock-fill" size="18" color="#909399"></u-icon>
							<text>{{ $t('forgetPassword.newPassword') }}</text>
						</view>
					</template>
					<u-input
						v-model="form.newPassword"
						type="password"
						:placeholder="$t('forgetPassword.newPasswordPlaceholder')"
						:border="formBorder"
						:clearable="true"
						prefixIcon="lock"
					></u-input>
				</u-form-item>

				<u-form-item
					prop="confirmPassword"
					:label="$t('forgetPassword.confirmPassword')"
					:borderBottom="true"
				>
					<template #label>
						<view class="form-item-label">
							<u-icon name="lock-fill" size="18" color="#909399"></u-icon>
							<text>{{ $t('forgetPassword.confirmPassword') }}</text>
						</view>
					</template>
					<u-input
						v-model="form.confirmPassword"
						type="password"
						:placeholder="$t('forgetPassword.confirmPasswordPlaceholder')"
						:border="formBorder"
						:clearable="true"
						prefixIcon="lock"
					></u-input>
				</u-form-item>
			</u-form>

			<!-- Reset button -->
			<view class="reset-button-wrapper">
				<u-button
					type="primary"
					@click="handleReset"
					:loading="loading"
					:customStyle="btnStyle"
					:ripple="true"
				>
					<template v-if="!loading">
						<u-icon name="checkmark-circle" size="20" color="#fff" style="margin-right: 8rpx;"></u-icon>
						{{ $t('forgetPassword.submitBtn') }}
					</template>
				</u-button>
			</view>

			<!-- Back to login -->
			<view class="back-login" @click="handleBackToLogin">
				<u-icon name="arrow-left" size="16" color="#2979ff"></u-icon>
				<u-text
					:text="$t('forgetPassword.backToLogin')"
					:color="primaryColor"
					size="14"
					:lineHeight="20"
				></u-text>
			</view>
		</view>
	</view>
</template>

<script>
import { sendCodeApi, resetPasswordApi } from '@/api/auth.js'

export default {
	name: 'ForgetPasswordPage',
	data() {
		return {
			form: {
				email: '',
				code: '',
				newPassword: '',
				confirmPassword: ''
			},
			rules: {
				email: [
					{
						required: true,
						message: this.$t('forgetPassword.emailRequired'),
						trigger: ['blur', 'change']
					},
					{
						pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
						message: this.$t('forgetPassword.emailInvalid'),
						trigger: ['blur', 'change']
					}
				],
				code: [
					{
						required: true,
						message: this.$t('forgetPassword.codeRequired'),
						trigger: ['blur', 'change']
					}
				],
				newPassword: [
					{
						required: true,
						message: this.$t('forgetPassword.newPasswordRequired'),
						trigger: ['blur', 'change']
					},
					{
						min: 6,
						message: this.$t('forgetPassword.newPasswordLength'),
						trigger: ['blur', 'change']
					}
				],
				confirmPassword: [
					{
						required: true,
						message: this.$t('forgetPassword.confirmPasswordRequired'),
						trigger: ['blur', 'change']
					},
					{
						validator: (rule, value, callback) => {
							if (value !== this.form.newPassword) {
								callback(new Error(this.$t('forgetPassword.passwordNotMatch')))
							} else {
								callback()
							}
						},
						trigger: ['blur', 'change']
					}
				]
			},
			loading: false,
			sending: false,
			countdown: 0,
			timer: null,
			formAnimated: false,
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
		codeButtonText() {
			if (this.countdown > 0) {
				return `${this.countdown}s`
			}
			return this.$t('forgetPassword.sendCode')
		}
	},
	methods: {
		// 发送验证码
		async handleSendCode() {
			// 先校验邮箱
			try {
				await this.$refs.forgetFormRef.validateField('email')
			} catch (err) {
				uni.showToast({
					title: this.$t('forgetPassword.emailRequired'),
					icon: 'none'
				})
				return
			}

			if (!this.form.email || !this.form.email.includes('@')) {
				uni.showToast({
					title: this.$t('forgetPassword.emailInvalid'),
					icon: 'none'
				})
				return
			}

			this.sending = true
			try {
				await sendCodeApi(this.form.email)
				uni.showToast({
					title: '验证码已发送',
					icon: 'success'
				})
				this.startCountdown()
			} catch (error) {
				uni.showToast({
					title: error.message || '发送失败，请重试',
					icon: 'none',
					duration: 2000
				})
			} finally {
				this.sending = false
			}
		},
		startCountdown() {
			this.countdown = 60
			if (this.timer) clearInterval(this.timer)
			this.timer = setInterval(() => {
				if (this.countdown > 0) {
					this.countdown--
				} else {
					clearInterval(this.timer)
					this.timer = null
				}
			}, 1000)
		},
		// 重置密码
		async handleReset() {
			// 验证表单
			await this.$refs.forgetFormRef.validate().catch(err => {
				console.log('表单验证失败', err)
				return
			})

			this.loading = true

			try {
				await resetPasswordApi({
					email: this.form.email,
					code: this.form.code,
					newPassword: this.form.newPassword
				})

				uni.showToast({
					title: this.$t('forgetPassword.resetSuccess'),
					icon: 'success'
				})

				// 成功后返回登录页
				setTimeout(() => {
					uni.navigateBack()
				}, 1500)
			} catch (error) {
				uni.showToast({
					title: error.message || this.$t('forgetPassword.resetFailed'),
					icon: 'none',
					duration: 2000
				})
			} finally {
				this.loading = false
			}
		},
		// 返回登录
		handleBackToLogin() {
			uni.navigateBack()
		}
	},
	onReady() {
		setTimeout(() => {
			this.formAnimated = true
		}, 100)
	},
	beforeUnmount() {
		if (this.timer) {
			clearInterval(this.timer)
		}
	}
}
</script>

<style lang="scss" scoped>
.forget-container {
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

.code-row {
	display: flex;
	align-items: center;
	gap: 20rpx;
	width: 100%;
}

.code-input {
	flex: 1;
	min-width: 0;
}

.code-button {
	flex: 0 0 200rpx;
	min-width: 200rpx;
	white-space: nowrap;
}

.reset-button-wrapper {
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

.reset-button-wrapper ::v-deep .u-button {
	width: 100% !important;
	height: 88rpx !important;
	border-radius: 44rpx !important;
	font-size: 32rpx !important;
}
</style>

