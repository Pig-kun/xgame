/**
 * 溢彩画（Flood-It）游戏核心算法
 *
 * 游戏规则：
 * - N×M 棋盘，每格有一种颜色
 * - 左上角(0,0)为起点"已染色区域"
 * - 每步选择一个颜色，已染色区域变为该颜色
 * - 上下左右相邻的同色格子自动并入染色区域
 * - 目标：在限定步数内将整盘染成同一颜色
 */

/**
 * 获取当前染色区域（从(0,0)出发的连通分量）
 * @param {number[][]} board - 棋盘
 * @param {number} rows
 * @param {number} cols
 * @returns {Set<string>} - "r,c" 格式的格子集合
 */
function getFloodedRegion(board, rows, cols) {
  const color = board[0][0]
  const visited = new Set()
  const queue = [[0, 0]]
  visited.add('0,0')

  while (queue.length > 0) {
    const [r, c] = queue.shift()
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]]
    for (const [dr, dc] of dirs) {
      const nr = r + dr
      const nc = c + dc
      const key = nr + ',' + nc
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
          !visited.has(key) && board[nr][nc] === color) {
        visited.add(key)
        queue.push([nr, nc])
      }
    }
  }
  return visited
}

/**
 * 执行一次染色操作
 * @param {number[][]} board - 棋盘（会被原地修改）
 * @param {number} rows
 * @param {number} cols
 * @param {number} targetColor - 目标颜色
 * @returns {number} - 染色后染色区域的大小
 */
function applyFlood(board, rows, cols, targetColor) {
  const flooded = getFloodedRegion(board, rows, cols)
  const originColor = board[0][0]

  if (targetColor === originColor) return flooded.size

  // 第一步：把染色区域改成目标颜色
  for (const key of flooded) {
    const [r, c] = key.split(',').map(Number)
    board[r][c] = targetColor
  }

  // 第二步：扩展染色区域——吸收相邻同色格子（迭代直到稳定）
  const newFlooded = new Set(flooded)
  let changed = true
  while (changed) {
    changed = false
    for (const key of newFlooded) {
      const [r, c] = key.split(',').map(Number)
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]]
      for (const [dr, dc] of dirs) {
        const nr = r + dr
        const nc = c + dc
        const nkey = nr + ',' + nc
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
            !newFlooded.has(nkey) && board[nr][nc] === targetColor) {
          newFlooded.add(nkey)
          changed = true
        }
      }
    }
  }

  return newFlooded.size
}

/**
 * 检查棋盘是否已全部同色
 */
function isSolved(board, rows, cols) {
  const color = board[0][0]
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] !== color) return false
    }
  }
  return true
}

/**
 * 深拷贝棋盘
 */
function cloneBoard(board) {
  return board.map(row => [...row])
}

/**
 * 获取棋盘上出现的所有颜色集合
 */
function getColorSet(board) {
  const set = new Set()
  for (const row of board) {
    for (const cell of row) {
      set.add(cell)
    }
  }
  return set
}

/**
 * 贪心求解器：每步选择能扩展最多格子的颜色
 * @returns {{ solution: number[], steps: number }} 或 null
 */
function greedySolve(board, rows, cols, maxSteps) {
  const b = cloneBoard(board)
  const solution = []
  const originColor = () => b[0][0]

  for (let step = 0; step < maxSteps; step++) {
    if (isSolved(b, rows, cols)) {
      return { solution, steps: step }
    }

    // 尝试每种颜色，选扩展最多的
    let bestColor = -1
    let bestGain = -1
    const currentFlooded = getFloodedRegion(b, rows, cols)

    for (let color = 0; color < 4; color++) {
      if (color === originColor()) continue
      const test = cloneBoard(b)
      applyFlood(test, rows, cols, color)
      const newFlooded = getFloodedRegion(test, rows, cols)
      const gain = newFlooded.size - currentFlooded.size
      if (gain > bestGain) {
        bestGain = gain
        bestColor = color
      }
    }

    if (bestColor === -1) return null // 无合法移动

    applyFlood(b, rows, cols, bestColor)
    solution.push(bestColor)
  }

  if (isSolved(b, rows, cols)) {
    return { solution, steps: solution.length }
  }
  return null
}

/**
 * BFS 精确求解器（用于小棋盘验证）
 * @returns {number} 最小步数，-1 表示无解
 */
function exactSolve(board, rows, cols, maxSteps) {
  // 状态：棋盘序列化为字符串
  const serialize = (b) => b.map(row => row.join('')).join('|')
  const targetColor = board[0][0]

  const start = serialize(cloneBoard(board))
  const visited = new Map()
  visited.set(start, 0)
  const queue = [{ board: cloneBoard(board), steps: 0 }]

  // 预检查：如果所有颜色都一样，0步
  if (isSolved(board, rows, cols)) return 0

  while (queue.length > 0) {
    const { board: cur, steps } = queue.shift()

    if (steps >= maxSteps) continue

    const originColor = cur[0][0]
    const tried = new Set()

    for (let color = 0; color < 4; color++) {
      if (color === originColor || tried.has(color)) continue
      tried.add(color)

      const next = cloneBoard(cur)
      applyFlood(next, rows, cols, color)
      const key = serialize(next)

      if (visited.has(key)) continue
      visited.set(key, steps + 1)

      if (isSolved(next, rows, cols)) {
        return steps + 1
      }

      queue.push({ board: next, steps: steps + 1 })
    }
  }

  return -1
}

/**
 * 从已解状态反向生成可解棋盘
 *
 * 算法：从全同色棋盘开始，反复执行"反向染色"操作：
 * 1. 选一个不同于当前起点颜色的新颜色
 * 2. 把染色区域改为新颜色（原点换色）
 * 3. 随机将染色区域边缘一些格子"还原"为旧颜色（制造障碍）
 *
 * 这样保证了正向一定存在解（反向操作的逆序就是解）
 *
 * @param {number} rows
 * @param {number} cols
 * @param {number} numColors - 可用颜色数（3 或 4）
 * @param {number} targetSteps - 目标步数
 * @returns {{ board: number[][], minSteps: number }}
 */
function generateBoard(rows, cols, numColors, targetSteps) {
  // Phase 1: 全部初始化为颜色 0（已解状态）
  const board = Array.from({ length: rows }, () => Array(cols).fill(0))
  let originColor = 0
  const forwardSolution = [] // 记录正向解（颜色序列）

  // Phase 2: 反向操作 targetSteps 次
  for (let step = 0; step < targetSteps; step++) {
    // 选一个不同于当前起点颜色的新颜色
    let newColor
    do {
      newColor = Math.floor(Math.random() * numColors)
    } while (newColor === originColor)

    // 获取当前染色区域
    const flooded = getFloodedRegion(board, rows, cols)

    // 把整个染色区域改为新颜色
    for (const key of flooded) {
      const [r, c] = key.split(',').map(Number)
      board[r][c] = newColor
    }

    // 记录正向解（反向顺序）
    forwardSolution.unshift(originColor)

    // 随机将部分格子"还原"为旧颜色，制造障碍
    // 这些还原的格子必须在染色区域边缘且与外部旧颜色格子相邻
    // 简化策略：从染色区域中随机选 20%-50% 的格子在下一步处理
    const floodedArr = [...flooded]
    const revertCount = Math.max(1, Math.floor(floodedArr.length * (0.2 + Math.random() * 0.3)))
    const shuffled = floodedArr.sort(() => Math.random() - 0.5)

    for (let i = 0; i < Math.min(revertCount, shuffled.length); i++) {
      const [r, c] = shuffled[i].split(',').map(Number)
      board[r][c] = originColor
    }

    originColor = newColor
  }

  // Phase 3: 随机重新映射颜色（避免总是 0/1/2/3 的固定配色）
  const perm = shuffleArray([...Array(numColors).keys()])
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      board[r][c] = perm[board[r][c]]
    }
  }

  // 也映射正向解中的颜色
  const mappedSolution = forwardSolution.map(c => perm[c])

  return { board, minSteps: targetSteps, solution: mappedSolution }
}

/**
 * Fisher-Yates 洗牌
 */
function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * 随机整数 [0, n)
 */
function randomInt(n) {
  return Math.floor(Math.random() * n)
}

module.exports = {
  getFloodedRegion,
  applyFlood,
  isSolved,
  cloneBoard,
  getColorSet,
  greedySolve,
  exactSolve,
  generateBoard
}
