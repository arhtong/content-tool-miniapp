// pages/index/index.js
const app = getApp();

Page({
  data: {
    todayDate: '',
    todayQuote: {
      content: '加载中...',
      author: ''
    }
  },

  onLoad() {
    // 设置今日日期
    const today = new Date();
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    this.setData({ todayDate: dateStr });

    // 获取今日句子
    this.loadTodayQuote();
  },

  onShow() {
    // 每次显示页面时刷新今日句子
    this.loadTodayQuote();
  },

  // 加载今日句子
  loadTodayQuote() {
    const quote = app.getTodayQuote();
    this.setData({ todayQuote: quote });
  },

  // 跳转到笔记
  navigateToNotes() {
    wx.switchTab({
      url: '/pages/notes/list'
    });
  },

  // 跳转到每日一句
  navigateToDaily() {
    wx.switchTab({
      url: '/pages/quotes/daily'
    });
  },

  // 跳转到随机名言
  navigateToRandom() {
    wx.navigateTo({
      url: '/pages/random/index'
    });
  },

  // 分享今日句子
  shareToday() {
    const quote = this.data.todayQuote;
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
    
    wx.showModal({
      title: '分享句子',
      content: `"${quote.content}"\n—— ${quote.author}`,
      showCancel: false,
      confirmText: '复制链接',
      success: (res) => {
        if (res.confirm) {
          wx.setClipboardData({
            data: `${quote.content} —— ${quote.author}`,
            success: () => {
              wx.showToast({
                title: '已复制到剪贴板',
                icon: 'success'
              });
            }
          });
        }
      }
    });
  },

  // 查看更多句子
  viewMore() {
    wx.navigateTo({
      url: '/pages/quotes/daily'
    });
  }
});
