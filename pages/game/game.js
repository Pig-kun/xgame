const { levels } = require('../../utils/levels')
const { generateBoard, applyFlood, isSolved, getFloodedRegion } = require('../../utils/game-logic')

// 颜色映射：数字 → HEX
const COLOR_MAP = ['#e74c3c', '#f1c40f', '#3498db', '#2ecc71']
const COLOR_NAMES = ['红', '黄', '蓝', '绿']

Page({
  data: {
    levelId: 0,
    rows: 0,
    cols: 0,
    colors: 0,
    maxSteps: 0,
    remainingSteps: 0,
    board: [],
    boardFlat: [],
    colorMap: COLOR_MAP,
    colorNames: COLOR_NAMES,
    availableColors: [],
    cellSize: 80,
    solved: false,
    failed: false,
    floodedCount: 0,
    totalCells: 0
  },

  onLoad(options) {
    const id = parseInt(options.id) || 1
    const level = levels.find(l => l.id === id)
    if (!level) {
      wx.showToast({ title: '关卡不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 1000)
      return
    }
    this.level = level
    this.initLevel(level)
  },

  initLevel(level) {
    const { rows, cols, colors, steps } = level
    const totalCells = rows * cols

    // 动态计算格大小（适配屏幕）
    const screenWidth = wx.getSystemInfoSync().windowWidth
    const padding = 40 // rpx → px 粗略换算
    const available = screenWidth - 64 // 32px padding each side
    const cellSize = Math.floor(available / Math.max(cols, rows))

    // 生成可解棋盘
    const { board } = generateBoard(rows, cols, colors, steps)
    const flooded = getFloodedRegion(board, rows, cols)
    const availableColors = Array.from({ length: colors }, (_, i) => i)

    this.setData({
      levelId: level.id,
      rows, cols, colors,
      maxSteps: steps,
      remainingSteps: steps,
      board,
      boardFlat: this.flattenBoard(board),
      availableColors,
      cellSize,
      solved: false,
      failed: false,
      floodedCount: flooded.size,
      totalCells
    })
  },

  flattenBoard(board) {
    return board.reduce((flat, row, r) => {
      return flat.concat(row.map((color, c) => ({ r, c, color })))
    }, [])
  },

  refreshBoard() {
    const { board, rows, cols } = this.data
    const flooded = getFloodedRegion(board, rows, cols)
    this.setData({
      boardFlat: this.flattenBoard(board),
      floodedCount: flooded.size
    })
  },

  onTapColor(e) {
    if (this.data.solved || this.data.failed) return

    const color = e.currentTarget.dataset.color
    const { board, rows, cols, remainingSteps, totalCells } = this.data

    // 选择相同颜色无效
    if (color === board[0][0]) {
      wx.showToast({ title: '已是该颜色', icon: 'none', duration: 800 })
      return
    }

    // 执行染色
    applyFlood(board, rows, cols, color)
    const newSteps = remainingSteps - 1
    const solved = isSolved(board, rows, cols)
    const failed = !solved && newSteps <= 0

    this.setData({
      remainingSteps: newSteps,
      solved,
      failed
    })
    this.refreshBoard()

    if (solved) {
      this.onWin()
    } else if (failed) {
      // 延迟弹出失败弹窗
      setTimeout(() => this.setData({ failed: true }), 400)
    }
  },

  onWin() {
    const app = getApp()
    const { levelId } = this.data
    if (levelId > app.globalData.maxReached) {
      app.globalData.maxReached = levelId
      wx.setStorageSync('maxReached', levelId)
    }
  },

  onNextLevel() {
    const nextId = this.data.levelId + 1
    const nextLevel = levels.find(l => l.id === nextId)
    if (nextLevel) {
      this.initLevel(nextLevel)
    } else {
      wx.showToast({ title: '恭喜全部通关！🎉', icon: 'none', duration: 2000 })
      setTimeout(() => wx.navigateBack(), 2000)
    }
  },

  onRetry() {
    this.initLevel(this.level)
  },

  onBackHome() {
    wx.navigateBack()
  },

  /* ---------- 复活机制（Step 5 完善） ---------- */
  onReviveAd() {
    // TODO: Step 5 — 接入激励视频广告
    this.doRevive(2)
  },

  onReviveShare() {
    // TODO: Step 5 — 接入分享复活
    this.doRevive(2)
  },

  doRevive(extraSteps) {
    this.setData({
      remainingSteps: this.data.remainingSteps + extraSteps,
      failed: false
    })
    wx.showToast({ title: '+' + extraSteps + ' 步！继续加油', icon: 'none' })
  }
})
