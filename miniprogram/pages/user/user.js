Page({
  data: {
    userInfo: null,
    stats: {
      total: 0,
      today: 0
    }
  },

  onLoad() {
    this.loadUserInfo()
    this.loadStats()
  },

  loadUserInfo() {
    const app = getApp()
    this.setData({
      userInfo: app.globalData.userInfo
    })
  },

  loadStats() {
    wx.request({
      url: `${getApp().globalData.apiBase}/stats`,
      success: (res) => {
        if (res.data.success) {
          this.setData({
            stats: res.data.data
          })
        }
      }
    })
  },

  onClearData() {
    wx.showModal({
      title: '提示',
      content: '确定要清除所有数据吗？',
      success: (res) => {
        if (res.confirm) {
          wx.request({
            url: `${getApp().globalData.apiBase}/clear`,
            method: 'POST',
            success: () => {
              wx.showToast({
                title: '数据已清除'
              })
              this.loadStats()
            }
          })
        }
      }
    })
  },

  onAbout() {
    wx.showModal({
      title: '关于',
      content: '这是一个简单的微信小程序示例\n版本: 1.0.0',
      showCancel: false
    })
  }
})