/**
 * 关卡配置数据
 *
 * 每个关卡定义棋盘尺寸、颜色数、步数限制。
 * 实际棋盘在游戏开始时由 generateBoard() 动态生成，
 * 保证在指定步数内有解。
 */

const levels = [
  // === 入门 (3×3) ===
  { id: 1,  rows: 3, cols: 3, colors: 3, steps: 4 },
  { id: 2,  rows: 3, cols: 3, colors: 3, steps: 4 },
  { id: 3,  rows: 3, cols: 3, colors: 3, steps: 3 },
  { id: 4,  rows: 3, cols: 3, colors: 3, steps: 3 },
  { id: 5,  rows: 3, cols: 3, colors: 3, steps: 3 },

  // === 初级 (3×3 收紧步数) ===
  { id: 6,  rows: 3, cols: 3, colors: 3, steps: 2 },
  { id: 7,  rows: 3, cols: 3, colors: 3, steps: 2 },
  { id: 8,  rows: 3, cols: 3, colors: 4, steps: 4 },
  { id: 9,  rows: 3, cols: 3, colors: 4, steps: 4 },
  { id: 10, rows: 3, cols: 3, colors: 4, steps: 3 },

  // === 进阶 (4×4) ===
  { id: 11, rows: 4, cols: 4, colors: 3, steps: 5 },
  { id: 12, rows: 4, cols: 4, colors: 3, steps: 5 },
  { id: 13, rows: 4, cols: 4, colors: 3, steps: 4 },
  { id: 14, rows: 4, cols: 4, colors: 3, steps: 4 },
  { id: 15, rows: 4, cols: 4, colors: 3, steps: 4 },

  // === 进阶 (4×4 收紧) ===
  { id: 16, rows: 4, cols: 4, colors: 3, steps: 3 },
  { id: 17, rows: 4, cols: 4, colors: 3, steps: 3 },
  { id: 18, rows: 4, cols: 4, colors: 4, steps: 5 },
  { id: 19, rows: 4, cols: 4, colors: 4, steps: 5 },
  { id: 20, rows: 4, cols: 4, colors: 4, steps: 4 },

  // === 中级 (4×4 四色) ===
  { id: 21, rows: 4, cols: 4, colors: 4, steps: 4 },
  { id: 22, rows: 4, cols: 4, colors: 4, steps: 4 },
  { id: 23, rows: 4, cols: 4, colors: 4, steps: 3 },
  { id: 24, rows: 4, cols: 4, colors: 4, steps: 3 },
  { id: 25, rows: 4, cols: 4, colors: 4, steps: 3 },

  // === 中级 (5×5) ===
  { id: 26, rows: 5, cols: 5, colors: 4, steps: 6 },
  { id: 27, rows: 5, cols: 5, colors: 4, steps: 6 },
  { id: 28, rows: 5, cols: 5, colors: 4, steps: 5 },
  { id: 29, rows: 5, cols: 5, colors: 4, steps: 5 },
  { id: 30, rows: 5, cols: 5, colors: 4, steps: 5 },

  // === 中级 (5×5 收紧) ===
  { id: 31, rows: 5, cols: 5, colors: 4, steps: 4 },
  { id: 32, rows: 5, cols: 5, colors: 4, steps: 4 },
  { id: 33, rows: 5, cols: 5, colors: 4, steps: 4 },
  { id: 34, rows: 5, cols: 5, colors: 4, steps: 4 },
  { id: 35, rows: 5, cols: 5, colors: 4, steps: 3 },

  // === 高级 (6×6) ===
  { id: 36, rows: 6, cols: 6, colors: 4, steps: 7 },
  { id: 37, rows: 6, cols: 6, colors: 4, steps: 7 },
  { id: 38, rows: 6, cols: 6, colors: 4, steps: 6 },
  { id: 39, rows: 6, cols: 6, colors: 4, steps: 6 },
  { id: 40, rows: 6, cols: 6, colors: 4, steps: 6 },

  // === 高级 (6×6 收紧) ===
  { id: 41, rows: 6, cols: 6, colors: 4, steps: 5 },
  { id: 42, rows: 6, cols: 6, colors: 4, steps: 5 },
  { id: 43, rows: 6, cols: 6, colors: 4, steps: 5 },
  { id: 44, rows: 6, cols: 6, colors: 4, steps: 5 },
  { id: 45, rows: 6, cols: 6, colors: 4, steps: 5 },

  // === 大师 (7×7) ===
  { id: 46, rows: 7, cols: 7, colors: 4, steps: 7 },
  { id: 47, rows: 7, cols: 7, colors: 4, steps: 7 },
  { id: 48, rows: 7, cols: 7, colors: 4, steps: 6 },
  { id: 49, rows: 7, cols: 7, colors: 4, steps: 6 },
  { id: 50, rows: 7, cols: 7, colors: 4, steps: 6 }
]

module.exports = { levels }
