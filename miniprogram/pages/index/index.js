Page({
  data: {
    inputValue: '',
    list: []
  },

  onLoad() {
    this.loadData()
  },

  onInput(e) {
    this.setData({
      inputValue: e.detail.value
    })
  },

  onSubmit() {
    const content = this.data.inputValue.trim()
    if (!content) {
      wx.showToast({
        title: '请输入内容',
        icon: 'none'
      })
      return
    }

    wx.request({
      url: `${getApp().globalData.apiBase}/data`,
      method: 'POST',
      data: {
        content: content
      },
      success: (res) => {
        if (res.data.success) {
          this.setData({
            inputValue: ''
          })
          this.loadData()
          wx.showToast({
            title: '提交成功'
          })
        }
      }
    })
  },

  loadData() {
    wx.request({
      url: `${getApp().globalData.apiBase}/data`,
      success: (res) => {
        if (res.data.success) {
          this.setData({
            list: res.data.data
          })
        }
      }
    })
  }
})