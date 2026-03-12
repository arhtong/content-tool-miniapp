/**
 * utils/util.js - 公共工具方法
 */

/**
 * 复制文本到剪贴板
 * @param {string} text - 要复制的文本
 * @param {function} successCallback - 成功回调
 * @param {function} failCallback - 失败回调
 */
function copyToClipboard(text, successCallback, failCallback) {
  if (!text || typeof text !== 'string') {
    wx.showToast({
      title: '复制内容为空',
      icon: 'none'
    });
    return;
  }

  wx.setClipboardData({
    data: text,
    success: function() {
      wx.showToast({
        title: '已复制',
        icon: 'success'
      });
      if (successCallback && typeof successCallback === 'function') {
        successCallback();
      }
    },
    fail: function(err) {
      console.error('复制失败:', err);
      wx.showToast({
        title: '复制失败',
        icon: 'none'
      });
      if (failCallback && typeof failCallback === 'function') {
        failCallback(err);
      }
    }
  });
}

/**
 * 格式化名言文本
 * @param {object} quote - 名言对象 { content, author }
 * @returns {string} 格式化后的文本
 */
function formatQuoteText(quote) {
  if (!quote) return '';
  return quote.content + ' —— ' + (quote.author || '佚名');
}

/**
 * 转义 HTML 特殊字符
 * @param {string} text - 原始文本
 * @returns {string} 转义后的文本
 */
function escapeHtml(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * 显示加载提示
 * @param {string} title - 提示文字
 */
function showLoading(title) {
  title = title || '加载中...';
  wx.showLoading({
    title: title,
    mask: true
  });
}

/**
 * 隐藏加载提示
 */
function hideLoading() {
  wx.hideLoading();
}

/**
 * 安全地从本地存储读取数据
 * @param {string} key - 存储键名
 * @param {any} defaultValue - 默认值
 * @returns {any} 读取的数据或默认值
 */
function safeGetStorage(key, defaultValue) {
  defaultValue = defaultValue || null;
  try {
    var value = wx.getStorageSync(key);
    return value !== null && value !== undefined && value !== '' ? value : defaultValue;
  } catch (e) {
    console.error('读取存储失败 [' + key + ']:', e);
    return defaultValue;
  }
}

/**
 * 安全地保存数据到本地存储
 * @param {string} key - 存储键名
 * @param {any} value - 要保存的数据
 * @returns {boolean} 是否成功
 */
function safeSetStorage(key, value) {
  try {
    wx.setStorageSync(key, value);
    return true;
  } catch (e) {
    console.error('保存存储失败 [' + key + ']:', e);
    return false;
  }
}

/**
 * 格式化时间（相对时间）
 * @param {string|Date} time - 时间
 * @returns {string} 格式化后的时间文本
 */
function formatRelativeTime(time) {
  try {
    var date = typeof time === 'string' ? new Date(time) : time;
    var now = new Date();
    var diff = now - date;

    // 1 分钟内
    if (diff < 60000) {
      return '刚刚';
    }
    // 1 小时内
    if (diff < 3600000) {
      return Math.floor(diff / 60000) + '分钟前';
    }
    // 24 小时内
    if (diff < 86400000) {
      return Math.floor(diff / 3600000) + '小时前';
    }
    // 7 天内
    if (diff < 604800000) {
      return Math.floor(diff / 86400000) + '天前';
    }
    // 超过 7 天显示具体日期
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    var hour = String(date.getHours()).padStart(2, '0');
    var minute = String(date.getMinutes()).padStart(2, '0');

    if (year === now.getFullYear()) {
      return month + '-' + day + ' ' + hour + ':' + minute;
    }
    return year + '-' + month + '-' + day;
  } catch (e) {
    console.error('时间格式化失败:', e);
    return '未知时间';
  }
}

// 导出模块
module.exports = {
  copyToClipboard: copyToClipboard,
  formatQuoteText: formatQuoteText,
  escapeHtml: escapeHtml,
  showLoading: showLoading,
  hideLoading: hideLoading,
  safeGetStorage: safeGetStorage,
  safeSetStorage: safeSetStorage,
  formatRelativeTime: formatRelativeTime
};