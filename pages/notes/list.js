// pages/notes/list.js
const app = getApp();
const util = require('../../utils/util.js');

Page({
  data: {
    notes: [],
    currentPage: 1,
    pageSize: 20,
    hasMore: true,
    isLoading: false
  },

  // 时间格式化缓存
  _timeCache: {},

  onShow() {
    // 每次显示页面时重新加载数据
    this.resetAndLoad();
  },

  // 重置并加载数据
  resetAndLoad() {
    this.setData({
      notes: [],
      currentPage: 1,
      hasMore: true
    });
    this.loadNotes();
  },

  // 加载笔记列表（使用 app.getAllNotes 实现分页）
  loadNotes() {
    if (this.data.isLoading) return;
    
    this.setData({ isLoading: true });
    wx.showLoading({ title: '加载中...', mask: true });

    try {
      // 使用 app.getAllNotes() 方法
      const result = app.getAllNotes(this.data.currentPage, this.data.pageSize);
      
      if (!result || !result.notes) {
        console.error('获取笔记数据失败');
        wx.hideLoading();
        this.setData({ isLoading: false });
        return;
      }

      // 格式化时间显示（使用缓存）
      const formattedNotes = result.notes.map(note => ({
        ...note,
        formattedTime: this.formatTimeWithCache(note.updatedAt || note.createdAt)
      }));

      // 按更新时间倒序排列
      formattedNotes.sort((a, b) => (b.updatedAt || b.createdAt) - (a.updatedAt || a.createdAt));

      this.setData({
        notes: [...this.data.notes, ...formattedNotes],
        currentPage: this.data.currentPage + 1,
        hasMore: result.hasMore,
        isLoading: false
      });

      wx.hideLoading();
    } catch (e) {
      console.error('加载笔记失败:', e);
      this.setData({ isLoading: false });
      wx.hideLoading();
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  // 滚动到底部加载更多
  onReachBottom() {
    if (this.data.hasMore && !this.data.isLoading) {
      this.loadNotes();
    }
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.resetAndLoad();
    wx.stopPullDownRefresh();
  },

  // 格式化时间（带缓存）
  formatTimeWithCache(timestamp) {
    if (!timestamp) return '未知时间';
    
    const cacheKey = String(timestamp);
    
    // 检查缓存
    if (this._timeCache[cacheKey]) {
      return this._timeCache[cacheKey];
    }
    
    // 时间戳转换
    const date = new Date(timestamp);
    const formatted = util.formatRelativeTime(date.toISOString());
    
    // 缓存结果（限制缓存大小）
    const cacheKeys = Object.keys(this._timeCache);
    if (cacheKeys.length > 100) {
      // 清理一半的缓存
      const keysToDelete = cacheKeys.slice(0, 50);
      keysToDelete.forEach(key => delete this._timeCache[key]);
    }
    
    this._timeCache[cacheKey] = formatted;
    return formatted;
  },

  // 创建新笔记
  createNote() {
    wx.navigateTo({
      url: '/pages/notes/edit'
    });
  },

  // 编辑笔记
  editNote(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/notes/edit?id=${id}`
    });
  },

  // 删除笔记（使用 app.deleteNote 方法）
  deleteNote(e) {
    try {
      const id = Number(e.currentTarget.dataset.id);
      
      // 验证 ID
      if (!id || isNaN(id)) {
        wx.showToast({
          title: '删除失败',
          icon: 'none'
        });
        return;
      }
      
      wx.showModal({
        title: '确认删除',
        content: '确定要删除这条笔记吗？删除后无法恢复。',
        confirmText: '删除',
        confirmColor: '#ff4d4f',
        success: (res) => {
          if (res.confirm) {
            // 使用 app.deleteNote() 方法
            const success = app.deleteNote(id);
            
            if (success) {
              wx.showToast({
                title: '已删除',
                icon: 'success'
              });
              // 重新加载列表
              this.resetAndLoad();
            } else {
              wx.showToast({
                title: '删除失败',
                icon: 'none'
              });
            }
          }
        },
        fail: (err) => {
          console.error('显示确认框失败:', err);
        }
      });
    } catch (e) {
      console.error('删除操作失败:', e);
      wx.showToast({
        title: '删除失败',
        icon: 'none'
      });
    }
  },

  // 搜索笔记
  onSearch(e) {
    const keyword = e.detail.value;
    if (!keyword || !keyword.trim()) {
      this.resetAndLoad();
      return;
    }

    const results = app.searchNotes(keyword);
    const formattedNotes = results.map(note => ({
      ...note,
      formattedTime: this.formatTimeWithCache(note.updatedAt || note.createdAt)
    }));

    this.setData({
      notes: formattedNotes,
      hasMore: false
    });
  }
});