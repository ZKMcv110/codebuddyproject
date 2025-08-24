const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 3000

// 中间件
app.use(cors())
app.use(bodyParser.json())

// 数据文件路径
const dataFile = path.join(__dirname, 'data.json')

// 初始化数据文件
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify([]))
}

// 读取数据
function readData() {
  try {
    const data = fs.readFileSync(dataFile, 'utf8')
    return JSON.parse(data)
  } catch (error) {
    return []
  }
}

// 写入数据
function writeData(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2))
}

// 获取今天日期字符串
function getToday() {
  return new Date().toISOString().split('T')[0]
}

// API路由
// 获取所有数据
app.get('/api/data', (req, res) => {
  const data = readData()
  res.json({
    success: true,
    data: data
  })
})

// 添加新数据
app.post('/api/data', (req, res) => {
  const { content } = req.body
  if (!content) {
    return res.json({
      success: false,
      message: '内容不能为空'
    })
  }

  const data = readData()
  const newItem = {
    id: Date.now(),
    content: content,
    time: new Date().toLocaleString('zh-CN'),
    date: getToday()
  }

  data.unshift(newItem)
  writeData(data)

  res.json({
    success: true,
    data: newItem
  })
})

// 获取统计信息
app.get('/api/stats', (req, res) => {
  const data = readData()
  const today = getToday()
  
  const stats = {
    total: data.length,
    today: data.filter(item => item.date === today).length
  }

  res.json({
    success: true,
    data: stats
  })
})

// 清除所有数据
app.post('/api/clear', (req, res) => {
  writeData([])
  res.json({
    success: true,
    message: '数据已清除'
  })
})

// 启动服务器
app.listen(PORT, () => {
  console.log(`后端服务器运行在 http://localhost:${PORT}`)
  console.log('API接口：')
  console.log(`- GET  /api/data   获取所有数据`)
  console.log(`- POST /api/data   添加新数据`)
  console.log(`- GET  /api/stats  获取统计信息`)
  console.log(`- POST /api/clear  清除所有数据`)
})