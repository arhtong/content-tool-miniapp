/**
 * 分享功能配置
 * 用于各页面分享时使用
 * 
 * 注意：微信小程序的 onShareAppMessage 返回的对象不支持 success/fail 回调
 * 这些回调应该在调用 wx.showShareMenu 或分享按钮的事件中处理
 */

module.exports = {
  /**
   * 每日一句分享配置
   * @param {object} quote - 句子对象 {id, content, author, category}
   * @returns {object} 分享配置对象
   */
  shareQuote(quote) {
    return {
      title: `每日一句：${quote.content}`,
      path: `/pages/quotes/daily?id=${quote.id}`,
      imageUrl: '/images/share-card.png'
    };
  },

  /**
   * 随机名言分享配置
   * @param {object} quote - 名言对象 {id, content, author, favorited}
   * @returns {object} 分享配置对象
   */
  shareRandomQuote(quote) {
    return {
      title: `名言分享：${quote.content}`,
      path: `/pages/random/index?id=${quote.id}`,
      imageUrl: '/images/share-card.png'
    };
  },

  /**
   * 笔记分享配置
   * @param {object} note - 笔记对象 {id, title, content}
   * @returns {object} 分享配置对象
   */
  shareNote(note) {
    return {
      title: `笔记：${note.title}`,
      path: `/pages/notes/edit?id=${note.id}`,
      imageUrl: '/images/share-card.png'
    };
  }
};
