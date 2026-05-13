const { levels } = require('../../utils/levels')

Page({
  data: {
    levels: [],
    maxReached: 0
  },

  onLoad() {
    this.loadProgress()
  },

  onShow() {
    this.loadProgress()
  },

  loadProgress() {
    const app = getApp()
    const maxReached = app.globalData.maxReached || 0
    const list = levels.map(lv => ({
      ...lv,
      unlocked: lv.id <= maxReached + 1,
      completed: lv.id <= maxReached
    }))
    this.setData({ levels: list, maxReached })
  },

  onTapLevel(e) {
    const id = e.currentTarget.dataset.id
    const level = this.data.levels.find(l => l.id === id)
    if (!level || !level.unlocked) {
      wx.showToast({ title: '请先通关上一关', icon: 'none' })
      return
    }
    wx.navigateTo({ url: '/pages/game/game?id=' + id })
  }
})
