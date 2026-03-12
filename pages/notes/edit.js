// pages/notes/edit.js
const app = getApp();

Page({
  data: {
    id: null,
    title: '',
    content: '',
    isEdit: false
  },

  onLoad(options) {
    // 如果有 id 参数，说明是编辑模式
    if (options.id) {
      this.setData({ 
        id: Number(options.id),
        isEdit: true 
      });
      this.loadNote(options.id);
    }
  },

  // 加载笔记内容（使用 app.getNote 方法）
  loadNote(id) {
    try {
      // 使用 app.getNote() 方法
      const note = app.getNote(Number(id));
      
      if (note) {
        this.setData({
          id: Number(id),
          title: note.title || '',
          content: note.content || ''
        });
      } else {
        wx.showToast({
          title: '笔记不存在',
          icon: 'none'
        });
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      }
    } catch (e) {
      console.error('加载笔记失败:', e);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }
  },

  // 标题输入
  onTitleInput(e) {
    this.setData({ title: e.detail.value });
  },

  // 内容输入
  onContentInput(e) {
    this.setData({ content: e.detail.value });
  },

  // 保存笔记（使用 app.addNote 和 app.updateNote 方法）
  save() {
    const { id, title, content, isEdit } = this.data;

    // 基础验证：内容不能为空
    if (!content || !content.trim()) {
      wx.showToast({
        title: '请输入内容',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({ title: '保存中...', mask: true });

    try {
      let success = false;

      if (isEdit && id) {
        // 编辑模式 - 使用 app.updateNote() 方法
        // app.validateNote 会在 updateNote 内部调用
        success = app.updateNote(id, title, content);
      } else {
        // 新建模式 - 使用 app.addNote() 方法
        // app.validateNote 会在 addNote 内部调用
        const newNote = app.addNote(title, content);
        success = !!newNote;
      }

      wx.hideLoading();

      if (success) {
        wx.showToast({
          title: '保存成功',
          icon: 'success'
        });

        setTimeout(() => {
          wx.navigateBack();
        }, 1000);
      }
      // 如果失败，app 方法内部已经显示了 Toast 提示
    } catch (e) {
      console.error('保存笔记失败:', e);
      wx.hideLoading();
      wx.showToast({
        title: '保存失败',
        icon: 'none'
      });
    }
  },

  // 取消
  cancel() {
    // 检查是否有未保存的内容
    const { title, content } = this.data;
    if (title || content) {
      wx.showModal({
        title: '提示',
        content: '有未保存的内容，确定要离开吗？',
        success: (res) => {
          if (res.confirm) {
            wx.navigateBack();
          }
        }
      });
    } else {
      wx.navigateBack();
    }
  },

  // 分享笔记
  onShareAppMessage() {
    const { title, content } = this.data;
    return {
      title: title || '分享笔记',
      path: `/pages/notes/edit?id=${this.data.id}`,
      imageUrl: '/images/share-card.png'
    };
  }
});