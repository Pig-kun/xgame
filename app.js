App({
  globalData: {
    // 关卡进度：已通关的最高关卡编号（0 表示未开始）
    maxLevelReached: 0
  },

  onLaunch() {
    const stored = wx.getStorageSync('maxLevelReached')
    if (stored) {
      this.globalData.maxLevelReached = stored
    }
  }
})
