App({
  onLaunch() {
    console.log('小程序初始化完成')
  },
  globalData: {
    userInfo: null,
    apiBase: 'http://localhost:3000/api'
  }
})