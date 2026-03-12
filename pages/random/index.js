// pages/random/index.js
const app = getApp();
const copy = require('../../utils/copy.js');
const share = require('../../utils/share.js');

Page({
  data: {
    currentQuote: {
      id: 0,
      content: '点击"换一句"获取随机名言',
      author: '',
      favorited: false
    },
    favorites: []
  },

  onLoad() {
    wx.showLoading({ title: '加载中...', mask: true });
    this.loadFavorites();
    this.getRandomQuote();
    wx.hideLoading();
  },

  onShow() {
    // 每次显示时重新加载收藏列表
    this.loadFavorites();
  },

  // 获取随机名言（使用 app.getRandomQuote 方法）
  getRandomQuote() {
    try {
      const quote = app.getRandomQuote();
      this.setData({ currentQuote: { ...quote } });
    } catch (e) {
      console.error('获取随机名言失败:', e);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  // 换一句
  changeQuote() {
    this.getRandomQuote();
  },

  // 加载收藏列表
  loadFavorites() {
    try {
      const quotes = app.globalData.randomQuotes;
      const favorites = quotes.filter(q => q.favorited);
      this.setData({ favorites });
    } catch (e) {
      console.error('加载收藏列表失败:', e);
    }
  },

  // 收藏/取消收藏（使用 app.toggleFavorite 方法）
  toggleFavorite() {
    try {
      const quoteId = this.data.currentQuote.id;
      
      // 使用 app.toggleFavorite() 方法
      const result = app.toggleFavorite(quoteId);
      
      this.setData({
        'currentQuote.favorited': result
      });
      
      this.loadFavorites();
      
      wx.showToast({
        title: result ? '已收藏' : '已取消收藏',
        icon: 'success'
      });
    } catch (e) {
      console.error('收藏操作失败:', e);
      wx.showToast({
        title: '操作失败',
        icon: 'none'
      });
    }
  },

  // 复制名言（使用 utils/copy.js）
  copyQuote() {
    try {
      const quote = this.data.currentQuote;
      
      // 使用 copy.copyQuote() 方法
      copy.copyQuote(quote).then(() => {
        console.log('复制成功');
      }).catch(err => {
        console.error('复制失败:', err);
      });
    } catch (e) {
      console.error('复制失败:', e);
    }
  },

  // 分享配置（使用 utils/share.js）
  onShareAppMessage() {
    const quote = this.data.currentQuote;
    if (quote && quote.content) {
      return share.shareRandomQuote(quote);
    }
    return {
      title: '随机名言 - 轻内容工具',
      path: '/pages/random/index'
    };
  },

  // 分享到朋友圈配置
  onShareTimeline() {
    const quote = this.data.currentQuote;
    if (quote && quote.content) {
      return {
        title: `名言分享：${quote.content} ——${quote.author}`,
        query: ''
      };
    }
    return {
      title: '随机名言 - 轻内容工具'
    };
  },

  // 查看收藏
  viewFavorite(e) {
    try {
      const item = e.currentTarget.dataset.item;
      
      wx.showModal({
        title: '收藏的名言',
        content: `"${item.content}"\n—— ${item.author}`,
        confirmText: '取消收藏',
        cancelText: '关闭',
        success: (res) => {
          if (res.confirm) {
            // 使用 app.toggleFavorite() 方法
            app.toggleFavorite(item.id);
            this.loadFavorites();
            
            // 如果当前显示的就是这条名言，更新收藏状态
            if (this.data.currentQuote.id === item.id) {
              this.setData({
                'currentQuote.favorited': false
              });
            }
            
            wx.showToast({
              title: '已取消收藏',
              icon: 'success'
            });
          }
        }
      });
    } catch (e) {
      console.error('查看收藏失败:', e);
    }
  },

  // 复制收藏的名言
  copyFavorite(e) {
    try {
      const item = e.currentTarget.dataset.item;
      copy.copyQuote(item).catch(err => {
        console.error('复制失败:', err);
      });
    } catch (e) {
      console.error('复制失败:', e);
    }
  }
});