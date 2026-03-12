/**
 * 复制工具函数
 * 带错误处理的复制功能
 */

module.exports = {
  /**
   * 复制文本到剪贴板
   * @param {string} text - 要复制的文本
   * @param {object} options - 配置选项
   * @param {function} options.success - 成功回调
   * @param {function} options.fail - 失败回调
   * @param {boolean} options.showToast - 是否显示提示（默认 true）
   */
  copyText(text, options = {}) {
    const {
      success,
      fail,
      showToast = true
    } = options;

    return new Promise((resolve, reject) => {
      if (!text) {
        const error = new Error('复制内容不能为空');
        if (showToast) {
          wx.showToast({
            title: '复制内容不能为空',
            icon: 'none',
            duration: 2000
          });
        }
        reject(error);
        return;
      }

      wx.setClipboardData({
        data: text,
        success: (res) => {
          console.log('复制成功:', text.substring(0, 20) + '...');
          
          if (showToast) {
            wx.showToast({
              title: '复制成功',
              icon: 'success',
              duration: 1500
            });
          }
          
          if (success) success(res);
          resolve(res);
        },
        fail: (err) => {
          console.error('复制失败:', err);
          
          if (showToast) {
            wx.showToast({
              title: '复制失败，请重试',
              icon: 'none',
              duration: 2000
            });
          }
          
          if (fail) fail(err);
          reject(err);
        }
      });
    });
  },

  /**
   * 复制句子（带作者信息）
   * @param {object} quote - 句子对象 {content, author}
   */
  copyQuote(quote) {
    const text = `${quote.content} ——${quote.author || ''}`;
    return this.copyText(text);
  },

  /**
   * 复制笔记
   * @param {object} note - 笔记对象 {title, content}
   */
  copyNote(note) {
    const text = `${note.title}\n\n${note.content}`;
    return this.copyText(text);
  }
};
