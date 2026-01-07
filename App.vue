<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/* 先引入uview-plus主题变量（必须在样式之前） */
	@import 'uview-plus/theme.scss';
	
	/* 再引入uview-plus基础样式 */
	@import 'uview-plus/index.scss';
	
	/*每个页面公共css */
</style>
