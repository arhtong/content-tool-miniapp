// pages/quotes/daily.js
const app = getApp();
const copy = require('../../utils/copy.js');
const share = require('../../utils/share.js');

Page({
  data: {
    todayDate: '',
    todayQuote: {
      content: '加载中...',
      author: '',
      category: ''
    },
    historyQuotes: []
  },

  onLoad() {
    wx.showLoading({ title: '加载中...', mask: true });
    this.loadTodayQuote();
    this.loadHistoryQuotes();
    wx.hideLoading();
  },

  // 加载今日句子
  loadTodayQuote() {
    try {
      const today = new Date();
      const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
      
      // 使用 app.getTodayQuote() 方法
      const quote = app.getTodayQuote();
      
      if (!quote) {
        throw new Error('无法获取今日句子');
      }
      
      this.setData({
        todayDate: dateStr,
        todayQuote: quote
      });
    } catch (e) {
      console.error('加载今日句子失败:', e);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  // 加载最近七天的句子
  loadHistoryQuotes() {
    try {
      const quotes = app.globalData.dailyQuotes;
      
      if (!quotes || !Array.isArray(quotes)) {
        console.error('名言数据格式错误');
        return;
      }
      
      const history = [];
      
      for (let i = 1; i <= 6; i++) {
        try {
          const date = new Date();
          date.setDate(date.getDate() - i);
          
          // 使用 UTC+8 时区计算
          const utc8Time = new Date(date.getTime() + (8 * 60 * 60 * 1000));
          const startOfYear = new Date(Date.UTC(utc8Time.getUTCFullYear(), 0, 0));
          const dayOfYear = Math.floor((utc8Time - startOfYear) / 86400000);
          const index = Math.abs(dayOfYear) % quotes.length;
          
          const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
          
          history.push({
            date: dateStr,
            quote: quotes[index]
          });
        } catch (err) {
          console.error('计算历史日期失败:', err);
        }
      }
      
      this.setData({ historyQuotes: history });
    } catch (e) {
      console.error('加载历史句子失败:', e);
    }
  },

  // 分享句子（使用 utils/share.js）
  shareQuote() {
    try {
      const quote = this.data.todayQuote;
      
      if (!quote) {
        wx.showToast({
          title: '没有可分享的内容',
          icon: 'none'
        });
        return;
      }
      
      // 显示分享菜单
      wx.showShareMenu({
        withShareTicket: true,
        menus: ['shareAppMessage', 'shareTimeline']
      });
    } catch (e) {
      console.error('分享失败:', e);
      wx.showToast({
        title: '分享失败',
        icon: 'none'
      });
    }
  },

  // 复制句子（使用 utils/copy.js）
  copyQuote() {
    try {
      const quote = this.data.todayQuote;
      
      if (!quote) {
        wx.showToast({
          title: '没有可复制的内容',
          icon: 'none'
        });
        return;
      }
      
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
    const quote = this.data.todayQuote;
    if (quote && quote.content) {
      return share.shareQuote(quote);
    }
    return {
      title: '每日一句 - 轻内容工具',
      path: '/pages/quotes/daily'
    };
  },

  // 分享到朋友圈配置
  onShareTimeline() {
    const quote = this.data.todayQuote;
    if (quote && quote.content) {
      return {
        title: `每日一句：${quote.content}`,
        query: ''
      };
    }
    return {
      title: '每日一句 - 轻内容工具'
    };
  },

  // 查看历史
  viewHistory(e) {
    try {
      const item = e.currentTarget.dataset.item;
      
      if (!item || !item.quote) {
        wx.showToast({
          title: '数据加载失败',
          icon: 'none'
        });
        return;
      }
      
      wx.showModal({
        title: item.date,
        content: `"${item.quote.content}"\n—— ${item.quote.author}`,
        showCancel: false
      });
    } catch (e) {
      console.error('查看历史失败:', e);
    }
  }
});