// utils/storage.js - 本地存储工具类

const StorageUtil = {
  /**
   * 保存数据
   * @param {string} key - 存储键名
   * @param {any} value - 存储值
   */
  set(key, value) {
    try {
      wx.setStorageSync(key, value);
      return true;
    } catch (e) {
      console.error('Storage set error:', e);
      return false;
    }
  },

  /**
   * 获取数据
   * @param {string} key - 存储键名
   * @param {any} defaultValue - 默认值
   * @returns {any} 存储的值
   */
  get(key, defaultValue = null) {
    try {
      const value = wx.getStorageSync(key);
      return value !== '' ? value : defaultValue;
    } catch (e) {
      console.error('Storage get error:', e);
      return defaultValue;
    }
  },

  /**
   * 删除数据
   * @param {string} key - 存储键名
   */
  remove(key) {
    try {
      wx.removeStorageSync(key);
      return true;
    } catch (e) {
      console.error('Storage remove error:', e);
      return false;
    }
  },

  /**
   * 清空所有数据
   */
  clear() {
    try {
      wx.clearStorageSync();
      return true;
    } catch (e) {
      console.error('Storage clear error:', e);
      return false;
    }
  },

  /**
   * 获取所有存储信息
   * @returns {Object} 存储信息对象
   */
  getInfo() {
    try {
      const info = wx.getStorageInfoSync();
      return {
        keys: info.keys,
        limitSize: info.limitSize,
        currentSize: info.currentSize
      };
    } catch (e) {
      console.error('Storage getInfo error:', e);
      return null;
    }
  }
};

module.exports = StorageUtil;
