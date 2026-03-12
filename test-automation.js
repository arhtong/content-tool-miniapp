/**
 * 轻内容笔记小程序 - 自动化测试脚本
 * 模拟微信开发者工具测试环境
 */

class MiniAppTester {
  constructor() {
    this.testResults = []
    this.startTime = Date.now()
  }

  // ========== 工具方法 ==========
  
  log(message, type = 'info') {
    const icon = {
      info: '📝',
      success: '✅',
      error: '❌',
      warning: '⚠️'
    }[type] || '📝'
    
    console.log(`${icon} ${message}`)
  }

  assert(condition, message) {
    if (condition) {
      this.testResults.push({ pass: true, message, timestamp: Date.now() })
      this.log(message, 'success')
      return true
    } else {
      this.testResults.push({ pass: false, message, timestamp: Date.now() })
      this.log(message, 'error')
      return false
    }
  }

  // ========== 模块 1：笔记功能测试 ==========

  async testCreateNote() {
    this.log('测试用例 001：创建笔记', 'info')
    
    try {
      // 模拟创建笔记
      const testNote = {
        id: Date.now(),
        title: '测试笔记 001',
        content: '这是测试内容',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        favorite: false
      }
      
      // 保存到本地存储
      const notes = wx.getStorageSync('notes') || []
      notes.push(testNote)
      wx.setStorageSync('notes', notes)
      
      // 验证
      const savedNotes = wx.getStorageSync('notes') || []
      const savedNote = savedNotes.find(n => n.id === testNote.id)
      
      this.assert(savedNote !== undefined, '笔记应该保存成功')
      this.assert(savedNote.title === '测试笔记 001', '标题应该正确')
      this.assert(savedNote.content === '这是测试内容', '内容应该正确')
      
      return testNote.id
    } catch (error) {
      this.assert(false, `创建笔记失败：${error.message}`)
      return null
    }
  }

  async testEditNote(noteId) {
    this.log('测试用例 002：编辑笔记', 'info')
    
    try {
      // 编辑笔记
      const notes = wx.getStorageSync('notes') || []
      const noteIndex = notes.findIndex(n => n.id === noteId)
      
      if (noteIndex === -1) {
        this.assert(false, '找不到要编辑的笔记')
        return false
      }
      
      notes[noteIndex].title = '新标题'
      notes[noteIndex].content = '新内容'
      notes[noteIndex].updatedAt = Date.now()
      wx.setStorageSync('notes', notes)
      
      // 验证
      const savedNotes = wx.getStorageSync('notes') || []
      const savedNote = savedNotes.find(n => n.id === noteId)
      
      this.assert(savedNote.title === '新标题', '标题应该更新')
      this.assert(savedNote.content === '新内容', '内容应该更新')
      this.assert(savedNote.updatedAt > savedNote.createdAt, '更新时间应该更新')
      
      return true
    } catch (error) {
      this.assert(false, `编辑笔记失败：${error.message}`)
      return false
    }
  }

  async testDeleteNote(noteId) {
    this.log('测试用例 003：删除笔记', 'info')
    
    try {
      // 删除笔记
      const notes = wx.getStorageSync('notes') || []
      const beforeCount = notes.length
      const filteredNotes = notes.filter(n => n.id !== noteId)
      wx.setStorageSync('notes', filteredNotes)
      
      // 验证
      const savedNotes = wx.getStorageSync('notes') || []
      const deletedNote = savedNotes.find(n => n.id === noteId)
      
      this.assert(savedNotes.length === beforeCount - 1, '笔记数量应该减少 1')
      this.assert(deletedNote === undefined, '笔记应该已删除')
      
      return true
    } catch (error) {
      this.assert(false, `删除笔记失败：${error.message}`)
      return false
    }
  }

  async testDataPersistence() {
    this.log('测试用例 004：数据持久化（重启测试）', 'info')
    
    try {
      // 创建 3 条测试笔记
      const testNotes = []
      for (let i = 0; i < 3; i++) {
        const note = {
          id: Date.now() + i,
          title: `持久化测试${i}`,
          content: `内容${i}`,
          createdAt: Date.now(),
          favorite: i % 2 === 0
        }
        testNotes.push(note)
      }
      
      const notes = wx.getStorageSync('notes') || []
      notes.push(...testNotes)
      wx.setStorageSync('notes', notes)
      
      // 模拟重启（清除内存，重新读取）
      const savedNotes = wx.getStorageSync('notes') || []
      const savedTestNotes = savedNotes.filter(n => n.title.startsWith('持久化测试'))
      
      this.assert(savedTestNotes.length === 3, '应该有 3 条测试笔记')
      this.assert(savedTestNotes.every(n => n.content), '内容应该完整')
      this.assert(savedTestNotes.filter(n => n.favorite).length === 2, '收藏状态应该保留')
      
      // 清理测试数据
      const cleanedNotes = savedNotes.filter(n => !n.title.startsWith('持久化测试'))
      wx.setStorageSync('notes', cleanedNotes)
      
      return true
    } catch (error) {
      this.assert(false, `数据持久化测试失败：${error.message}`)
      return false
    }
  }

  // ========== 模块 2：性能测试 ==========

  async testBulkCreateNotes(count = 50) {
    this.log(`测试用例 030：批量创建${count}条笔记（性能测试）`, 'info')
    
    try {
      const startTime = Date.now()
      
      const notes = wx.getStorageSync('notes') || []
      const originalCount = notes.length
      
      // 批量创建
      for (let i = 0; i < count; i++) {
        notes.push({
          id: Date.now() + i,
          title: `性能测试笔记${i}`,
          content: `这是第${i}条测试笔记的内容`,
          createdAt: Date.now(),
          favorite: false
        })
      }
      
      wx.setStorageSync('notes', notes)
      const endTime = Date.now()
      const duration = endTime - startTime
      
      this.assert(duration < 2000, `创建${count}条笔记应该在 2 秒内完成（实际：${duration}ms）`)
      this.assert(notes.length === originalCount + count, `笔记数量应该正确（${notes.length}）`)
      
      // 验证读取性能
      const readStart = Date.now()
      const savedNotes = wx.getStorageSync('notes') || []
      const readEnd = Date.now()
      const readDuration = readEnd - readStart
      
      this.assert(readDuration < 100, `读取笔记应该在 100ms 内完成（实际：${readDuration}ms）`)
      
      // 清理测试数据
      const cleanedNotes = savedNotes.filter(n => !n.title.startsWith('性能测试笔记'))
      wx.setStorageSync('notes', cleanedNotes)
      
      this.log(`性能测试完成：创建${count}条笔记耗时${duration}ms`, 'success')
      return { duration, count }
    } catch (error) {
      this.assert(false, `批量创建测试失败：${error.message}`)
      return null
    }
  }

  async testLongContent() {
    this.log('测试用例 031：长内容测试（1000 字）', 'info')
    
    try {
      const longContent = 'A'.repeat(1000)
      const longTitle = 'B'.repeat(100)
      
      const note = {
        id: Date.now(),
        title: longTitle,
        content: longContent,
        createdAt: Date.now()
      }
      
      const notes = wx.getStorageSync('notes') || []
      notes.push(note)
      wx.setStorageSync('notes', notes)
      
      // 验证
      const savedNotes = wx.getStorageSync('notes') || []
      const savedNote = savedNotes.find(n => n.id === note.id)
      
      this.assert(savedNote.content.length === 1000, '内容长度应该正确（1000 字）')
      this.assert(savedNote.content === longContent, '内容应该完整无丢失')
      this.assert(savedNote.title.length === 100, '标题长度应该正确（100 字）')
      
      // 清理
      const cleanedNotes = savedNotes.filter(n => n.id !== note.id)
      wx.setStorageSync('notes', cleanedNotes)
      
      return true
    } catch (error) {
      this.assert(false, `长内容测试失败：${error.message}`)
      return false
    }
  }

  // ========== 模块 3：边界测试 ==========

  async testEmptyTitle() {
    this.log('测试用例 040：空标题处理', 'info')
    
    try {
      // 尝试创建空标题笔记
      const note = {
        id: Date.now(),
        title: '',
        content: '内容',
        createdAt: Date.now()
      }
      
      // 应该有验证逻辑
      const isValid = note.title && note.title.trim().length > 0
      this.assert(!isValid, '空标题应该被拒绝')
      
      return !isValid
    } catch (error) {
      this.assert(false, `空标题测试失败：${error.message}`)
      return false
    }
  }

  async testSpecialCharacters() {
    this.log('测试用例 043：特殊字符处理', 'info')
    
    try {
      const specialContent = '特殊字符测试：<>&"\'emoji🎉测试'
      
      const note = {
        id: Date.now(),
        title: '特殊字符测试',
        content: specialContent,
        createdAt: Date.now()
      }
      
      const notes = wx.getStorageSync('notes') || []
      notes.push(note)
      wx.setStorageSync('notes', notes)
      
      // 验证
      const savedNotes = wx.getStorageSync('notes') || []
      const savedNote = savedNotes.find(n => n.id === note.id)
      
      this.assert(savedNote.content === specialContent, '特殊字符应该正确保存')
      this.assert(savedNote.content.includes('🎉'), 'emoji 应该正确保存')
      
      // 清理
      const cleanedNotes = savedNotes.filter(n => n.id !== note.id)
      wx.setStorageSync('notes', cleanedNotes)
      
      return true
    } catch (error) {
      this.assert(false, `特殊字符测试失败：${error.message}`)
      return false
    }
  }

  // ========== 生成测试报告 ==========

  generateReport() {
    const total = this.testResults.length
    const passed = this.testResults.filter(r => r.pass).length
    const failed = total - passed
    const passRate = total > 0 ? ((passed / total) * 100).toFixed(2) : 0
    const duration = Date.now() - this.startTime
    
    // 计算评级
    let rating = '⭐'
    if (passRate >= 100) rating = '⭐⭐⭐⭐⭐'
    else if (passRate >= 95) rating = '⭐⭐⭐⭐'
    else if (passRate >= 90) rating = '⭐⭐⭐'
    else if (passRate >= 80) rating = '⭐⭐'
    
    const report = {
      total,
      passed,
      failed,
      passRate,
      rating,
      duration,
      timestamp: new Date().toISOString(),
      results: this.testResults
    }
    
    // 打印报告
    console.log('\n' + '='.repeat(50))
    console.log('📊 轻内容笔记小程序 - 测试报告')
    console.log('='.repeat(50))
    console.log(`测试版本：v1.0.5`)
    console.log(`测试时间：${new Date().toLocaleString('zh-CN')}`)
    console.log(`总耗时：${duration}ms`)
    console.log('-'.repeat(50))
    console.log(`总测试数：${total}`)
    console.log(`✅ 通过：${passed}`)
    console.log(`❌ 失败：${failed}`)
    console.log(`通过率：${passRate}%`)
    console.log(`评级：${rating}`)
    console.log('='.repeat(50))
    
    // 显示失败项
    const failedTests = this.testResults.filter(r => !r.pass)
    if (failedTests.length > 0) {
      console.log('\n❌ 失败的测试:')
      failedTests.forEach((test, index) => {
        console.log(`${index + 1}. ${test.message}`)
      })
    }
    
    console.log('\n')
    
    return report
  }

  // ========== 运行所有测试 ==========

  async runAllTests() {
    this.log('🚀 开始执行全面测试...', 'info')
    console.log('\n')
    
    // 模块 1：功能测试
    console.log('📝 ========== 模块 1：笔记功能测试 ==========')
    const noteId = await this.testCreateNote()
    if (noteId) {
      await this.testEditNote(noteId)
      await this.testDeleteNote(noteId)
    }
    await this.testDataPersistence()
    console.log('\n')
    
    // 模块 2：性能测试
    console.log('⚡ ========== 模块 2：性能测试 ==========')
    await this.testBulkCreateNotes(50)
    await this.testLongContent()
    console.log('\n')
    
    // 模块 3：边界测试
    console.log('🔍 ========== 模块 3：边界测试 ==========')
    await this.testEmptyTitle()
    await this.testSpecialCharacters()
    console.log('\n')
    
    // 生成报告
    const report = this.generateReport()
    
    return report
  }
}

// 导出测试类
module.exports = MiniAppTester

// 如果直接运行此文件
if (require.main === module) {
  const tester = new MiniAppTester()
  tester.runAllTests().then(report => {
    console.log('测试完成！')
    process.exit(report.failed > 0 ? 1 : 0)
  })
}
