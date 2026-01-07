<template>
	<view class="home-container">
		<view class="header" :class="{ 'header-animated': headerAnimated }">
			<view class="title-wrapper">
				<u-icon name="home" size="48" color="#fff"></u-icon>
				<text class="title">{{ $t('home.title') }}</text>
			</view>
			<view class="welcome">
				<u-icon name="heart" size="20" color="#fff"></u-icon>
				<text>{{ $t('home.welcome') }}{{ displayName ? '，' + displayName : '' }}</text>
			</view>
		</view>

		<view class="card" :class="{ 'card-animated': cardAnimated }">
			<view class="card-header">
				<u-icon name="account-circle" size="32" color="#2979ff"></u-icon>
				<text class="card-title">{{ $t('home.userInfo') }}</text>
			</view>
			<view v-if="userInfo" class="user-info">
				<view class="row" v-for="(item, index) in userInfoList" :key="index" :style="{ animationDelay: index * 0.1 + 's' }">
					<view class="row-icon">
						<u-icon :name="item.icon" size="18" :color="item.color"></u-icon>
					</view>
					<text class="label">{{ item.label }}：</text>
					<text class="value">{{ item.value }}</text>
				</view>
			</view>
			<view v-else class="empty">
				<u-icon name="info-circle" size="40" color="#c0c4cc"></u-icon>
				<text>{{ $t('home.noData') }}</text>
			</view>
		</view>

		<view class="actions" :class="{ 'actions-animated': actionsAnimated }">
			<u-button
				v-if="isLoggedIn"
				type="error"
				@click="handleLogout"
				:customStyle="btnStyle"
				:ripple="true"
			>
				<u-icon name="close-circle" size="20" color="#fff" style="margin-right: 8rpx;"></u-icon>
				{{ $t('home.logout') }}
			</u-button>
			<u-button
				v-else
				type="primary"
				@click="goLogin"
				:customStyle="btnStyle"
				:ripple="true"
			>
				<u-icon name="arrow-right-circle" size="20" color="#fff" style="margin-right: 8rpx;"></u-icon>
				{{ $t('login.loginBtn') }}
			</u-button>
		</view>
	</view>
</template>

<script>
export default {
	name: 'HomePage',
	data() {
		return {
			userInfo: null,
			isLoggedIn: false,
			headerAnimated: false,
			cardAnimated: false,
			actionsAnimated: false,
			btnStyle: {
				width: '100%',
				height: '88rpx',
				borderRadius: '44rpx'
			}
		}
	},
	computed: {
		displayName() {
			return this.userInfo?.nickname || this.userInfo?.username || ''
		},
		userInfoList() {
			if (!this.userInfo) return []
			return [
				{
					icon: 'account-fill',
					color: '#2979ff',
					label: this.$t('home.username'),
					value: this.userInfo.username || '-'
				},
				{
					icon: 'star-fill',
					color: '#f9ae3d',
					label: this.$t('home.nickname'),
					value: this.userInfo.nickname || '-'
				},
				{
					icon: 'email-fill',
					color: '#5ac725',
					label: this.$t('home.email'),
					value: this.userInfo.email || '-'
				}
			]
		}
	},
	onReady() {
		setTimeout(() => {
			this.headerAnimated = true
		}, 100)
		setTimeout(() => {
			this.cardAnimated = true
		}, 300)
		setTimeout(() => {
			this.actionsAnimated = true
		}, 500)
	},
	onShow() {
		this.loadUser()
	},
	methods: {
		loadUser() {
			const token = uni.getStorageSync('token')
			const user = uni.getStorageSync('userInfo')
			this.isLoggedIn = !!token
			this.userInfo = user || null
		},
		handleLogout() {
			uni.showModal({
				title: this.$t('home.logout'),
				content: this.$t('home.logoutConfirm'),
				success: (res) => {
					if (res.confirm) {
						uni.removeStorageSync('token')
						uni.removeStorageSync('userInfo')
						uni.removeStorageSync('isLoggedIn')
						this.isLoggedIn = false
						this.userInfo = null
						uni.reLaunch({
							url: '/pages/login/login'
						})
					}
				}
			})
		},
		goLogin() {
			uni.reLaunch({
				url: '/pages/login/login'
			})
		}
	}
}
</script>

<style lang="scss" scoped>
.home-container {
	min-height: 100vh;
	padding: 60rpx 40rpx 40rpx;
	background: linear-gradient(135deg, #72edf2 10%, #5151e5 100%);
	box-sizing: border-box;
}

.header {
	color: #fff;
	margin-bottom: 40rpx;
	opacity: 0;
	transform: translateY(-30rpx);
	transition: all 0.6s ease-out;
}

.header.header-animated {
	opacity: 1;
	transform: translateY(0);
}

.title-wrapper {
	display: flex;
	align-items: center;
	gap: 16rpx;
}

.title {
	font-size: 48rpx;
	font-weight: 700;
}

.welcome {
	margin-top: 10rpx;
	font-size: 32rpx;
	opacity: 0.9;
	display: flex;
	align-items: center;
	gap: 8rpx;
}

.card {
	background: #fff;
	border-radius: 20rpx;
	padding: 30rpx;
	box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.08);
	margin-bottom: 30rpx;
	opacity: 0;
	transform: translateY(30rpx);
	transition: all 0.6s ease-out;
}

.card.card-animated {
	opacity: 1;
	transform: translateY(0);
}

.card-header {
	display: flex;
	align-items: center;
	gap: 12rpx;
	margin-bottom: 20rpx;
}

.card-title {
	font-size: 36rpx;
	font-weight: 600;
	color: #303133;
}

.user-info .row {
	display: flex;
	align-items: center;
	margin-bottom: 20rpx;
	padding: 12rpx;
	border-radius: 12rpx;
	background: #f8f9fa;
	opacity: 0;
	animation: slideInLeft 0.5s ease-out forwards;
}

@keyframes slideInLeft {
	from {
		opacity: 0;
		transform: translateX(-30rpx);
	}
	to {
		opacity: 1;
		transform: translateX(0);
	}
}

.row-icon {
	margin-right: 12rpx;
}

.label {
	color: #909399;
	width: 160rpx;
	flex-shrink: 0;
}

.value {
	color: #303133;
}

.empty {
	color: #909399;
	text-align: center;
	padding: 40rpx 0;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 16rpx;
}

.actions {
	margin-top: 20rpx;
	opacity: 0;
	transform: translateY(30rpx);
	transition: all 0.6s ease-out;
}

.actions.actions-animated {
	opacity: 1;
	transform: translateY(0);
}

.actions ::v-deep .u-button {
	width: 100% !important;
	height: 88rpx !important;
	border-radius: 44rpx !important;
	font-size: 32rpx !important;
}
</style>

