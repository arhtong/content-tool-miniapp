// app.js - 全局应用逻辑

App({
  onLaunch() {
    // 小程序启动时执行
    console.log('轻内容工具启动');
    
    // 初始化本地存储
    this.initStorage();
    
    // 从本地存储加载数据
    this.loadDataFromStorage();
    
    // 加载笔记数据
    this.loadNotesFromStorage();
  },

  globalData: {
    // 句子数据库 - 每日一句
    dailyQuotes: [
      { id: 1, content: '生活就像骑自行车，想保持平衡就得往前走。', author: '爱因斯坦', category: '励志' },
      { id: 2, content: '唯一能阻止你实现梦想的人就是你自己。', author: '迪士尼', category: '励志' },
      { id: 3, content: '成功是从一个失败走到另一个失败，而不失去热情。', author: '丘吉尔', category: '成功' },
      { id: 4, content: '你看到的成功，都是背后无数个日夜的努力。', author: '佚名', category: '励志' },
      { id: 5, content: '不要等待机会，而要创造机会。', author: '萧伯纳', category: '行动' },
      { id: 6, content: '今天很残酷，明天更残酷，后天很美好。', author: '马云', category: '坚持' },
      { id: 7, content: '知识就是力量。', author: '培根', category: '学习' },
      { id: 8, content: '学而不思则罔，思而不学则殆。', author: '孔子', category: '学习' },
      { id: 9, content: '千里之行，始于足下。', author: '老子', category: '行动' },
      { id: 10, content: '天行健，君子以自强不息。', author: '周易', category: '励志' },
      { id: 11, content: '不忘初心，方得始终。', author: '华严经', category: '坚持' },
      { id: 12, content: '人生没有彩排，每一天都是现场直播。', author: '佚名', category: '人生' },
      { id: 13, content: '越努力，越幸运。', author: '佚名', category: '励志' },
      { id: 14, content: '将来的你，一定会感谢现在拼命的自己。', author: '佚名', category: '励志' },
      { id: 15, content: '梦想还是要有的，万一实现了呢？', author: '马云', category: '梦想' }
    ],

    // 随机名言数据库
    randomQuotes: [
      { id: 1, content: '知之为知之，不知为不知，是知也。', author: '孔子', favorited: false },
      { id: 2, content: '三人行，必有我师焉。', author: '孔子', favorited: false },
      { id: 3, content: '己所不欲，勿施于人。', author: '孔子', favorited: false },
      { id: 4, content: '上善若水，水善利万物而不争。', author: '老子', favorited: false },
      { id: 5, content: '千里之堤，溃于蚁穴。', author: '韩非子', favorited: false },
      { id: 6, content: '塞翁失马，焉知非福。', author: '淮南子', favorited: false },
      { id: 7, content: '工欲善其事，必先利其器。', author: '论语', favorited: false },
      { id: 8, content: '学而时习之，不亦说乎。', author: '论语', favorited: false },
      { id: 9, content: '温故而知新，可以为师矣。', author: '论语', favorited: false },
      { id: 10, content: '敏而好学，不耻下问。', author: '论语', favorited: false },
      { id: 11, content: '君子坦荡荡，小人长戚戚。', author: '论语', favorited: false },
      { id: 12, content: '不在其位，不谋其政。', author: '论语', favorited: false },
      { id: 13, content: '道不同，不相为谋。', author: '论语', favorited: false },
      { id: 14, content: '岁寒，然后知松柏之后凋也。', author: '论语', favorited: false },
      { id: 15, content: '人无远虑，必有近忧。', author: '论语', favorited: false },
      { id: 16, content: '小不忍，则乱大谋。', author: '论语', favorited: false },
      { id: 17, content: '道听而途说，德之弃也。', author: '论语', favorited: false },
      { id: 18, content: '见贤思齐焉，见不贤而内自省也。', author: '论语', favorited: false },
      { id: 19, content: '朽木不可雕也，粪土之墙不可杇也。', author: '论语', favorited: false },
      { id: 20, content: '听其言而观其行。', author: '论语', favorited: false }
    ],

    // 笔记数据
    notes: [],

    // 上次访问日期（用于每日一句切换）
    lastVisitDate: null
  },

  // 初始化存储
  initStorage() {
    // 检查是否有上次访问日期
    const lastVisit = wx.getStorageSync('lastVisitDate');
    this.globalData.lastVisitDate = lastVisit || null;
  },

  // 从本地存储加载数据
  loadDataFromStorage() {
    try {
      // 加载随机名言收藏状态
      const savedRandomQuotes = wx.getStorageSync('randomQuotes');
      if (savedRandomQuotes && Array.isArray(savedRandomQuotes)) {
        // 只更新收藏状态，不替换整个数组（保持数据完整性）
        savedRandomQuotes.forEach(savedQuote => {
          const quote = this.globalData.randomQuotes.find(q => q.id === savedQuote.id);
          if (quote) {
            quote.favorited = savedQuote.favorited;
          }
        });
      }

      // 加载上次访问日期
      const lastVisit = wx.getStorageSync('lastVisitDate');
      if (lastVisit) {
        this.globalData.lastVisitDate = lastVisit;
      }

      console.log('数据从本地存储加载成功');
    } catch (e) {
      console.error('加载数据失败:', e);
    }
  },

  // 获取今日句子（使用 UTC+8 时区）
  getTodayQuote() {
    // 获取 UTC+8 时区的日期
    const now = new Date();
    const utc8Time = new Date(now.getTime() + (8 * 60 * 60 * 1000));
    const today = utc8Time.toISOString().split('T')[0]; // 格式：YYYY-MM-DD
    
    // 如果是新的一天，更新 lastVisitDate
    if (this.globalData.lastVisitDate !== today) {
      this.globalData.lastVisitDate = today;
      wx.setStorageSync('lastVisitDate', today);
    }

    // 根据日期计算索引（确保每天显示不同的句子）
    // 使用 UTC+8 时区计算一年中的第几天
    const startOfYear = new Date(Date.UTC(utc8Time.getUTCFullYear(), 0, 0));
    const dayOfYear = Math.floor((utc8Time - startOfYear) / 86400000);
    const index = Math.abs(dayOfYear) % this.globalData.dailyQuotes.length;
    
    return this.globalData.dailyQuotes[index];
  },

  // 获取随机名言
  getRandomQuote() {
    const quotes = this.globalData.randomQuotes;
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  },

  // 收藏/取消收藏名言
  toggleFavorite(quoteId) {
    const quote = this.globalData.randomQuotes.find(q => q.id === quoteId);
    if (quote) {
      quote.favorited = !quote.favorited;
      // 保存到本地存储
      wx.setStorageSync('randomQuotes', this.globalData.randomQuotes);
      return quote.favorited;
    }
    return false;
  },

  // ========== 笔记管理方法 ==========

  // 验证笔记输入
  validateNote(title, content) {
    if (!title || !title.trim()) {
      wx.showToast({
        title: '请输入标题',
        icon: 'none',
        duration: 2000
      });
      return false;
    }

    if (title.length > 100) {
      wx.showToast({
        title: '标题不能超过 100 字',
        icon: 'none',
        duration: 2000
      });
      return false;
    }

    if (content && content.length > 10000) {
      wx.showToast({
        title: '内容不能超过 10000 字',
        icon: 'none',
        duration: 2000
      });
      return false;
    }

    return true;
  },

  // 添加笔记
  addNote(title, content) {
    // 验证输入
    if (!this.validateNote(title, content)) {
      return null;
    }

    const note = {
      id: Date.now(),
      title: title.trim(),
      content: content || '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      favorite: false
    };

    this.globalData.notes.push(note);
    wx.setStorageSync('notes', this.globalData.notes);

    console.log('添加笔记成功:', note.id);
    return note;
  },

  // 获取笔记
  getNote(id) {
    return this.globalData.notes.find(n => n.id === id);
  },

  // 获取所有笔记（支持分页）
  getAllNotes(page = 1, pageSize = 20) {
    const allNotes = this.globalData.notes || [];
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    return {
      notes: allNotes.slice(start, end),
      total: allNotes.length,
      hasMore: end < allNotes.length
    };
  },

  // 更新笔记
  updateNote(id, title, content) {
    const note = this.getNote(id);
    if (!note) {
      wx.showToast({
        title: '笔记不存在',
        icon: 'none',
        duration: 2000
      });
      return false;
    }

    // 验证输入
    if (!this.validateNote(title, content)) {
      return false;
    }

    note.title = title.trim();
    note.content = content || '';
    note.updatedAt = Date.now();

    wx.setStorageSync('notes', this.globalData.notes);

    console.log('更新笔记成功:', id);
    return true;
  },

  // 删除笔记
  deleteNote(id) {
    const index = this.globalData.notes.findIndex(n => n.id === id);
    if (index === -1) {
      wx.showToast({
        title: '笔记不存在',
        icon: 'none',
        duration: 2000
      });
      return false;
    }

    this.globalData.notes.splice(index, 1);
    wx.setStorageSync('notes', this.globalData.notes);

    console.log('删除笔记成功:', id);
    return true;
  },

  // 批量删除笔记
  deleteNotes(ids) {
    const beforeCount = this.globalData.notes.length;
    this.globalData.notes = this.globalData.notes.filter(n => !ids.includes(n.id));
    const afterCount = this.globalData.notes.length;

    wx.setStorageSync('notes', this.globalData.notes);

    console.log(`批量删除完成：删除了${beforeCount - afterCount}条笔记`);
    return beforeCount - afterCount;
  },

  // 切换收藏状态
  toggleNoteFavorite(id) {
    const note = this.getNote(id);
    if (note) {
      note.favorite = !note.favorite;
      wx.setStorageSync('notes', this.globalData.notes);
      return note.favorite;
    }
    return false;
  },

  // 搜索笔记
  searchNotes(keyword) {
    if (!keyword || !keyword.trim()) {
      return this.globalData.notes || [];
    }

    const lowerKeyword = keyword.toLowerCase();
    return this.globalData.notes.filter(note =>
      note.title.toLowerCase().includes(lowerKeyword) ||
      note.content.toLowerCase().includes(lowerKeyword)
    );
  },

  // 加载笔记数据
  loadNotesFromStorage() {
    try {
      const savedNotes = wx.getStorageSync('notes') || [];
      if (Array.isArray(savedNotes) && savedNotes.length > 0) {
        this.globalData.notes = savedNotes;
        console.log(`从本地存储加载${savedNotes.length}条笔记`);
      }
    } catch (e) {
      console.error('加载笔记数据失败:', e);
      this.globalData.notes = [];
    }
  }
});
