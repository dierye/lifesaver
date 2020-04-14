// pages/community/community.js
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },
  answerBtn:function(){
    wx.navigateTo({
      url: '../answer/index/index',
    })
  },
  toKnowledge(){
    wx.navigateTo({
      url: '../aid_knowledge/aid_knowledge',
    })
  },
  toNews(){
    wx.navigateTo({
      url: '../aid_news/aid_news',
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  },
// 跳转到急救知识辟谣界面
  aidKnowledge: function (options) {
  wx.navigateTo({
    url: '../aid_knowledge/aid_knowledge',
  })
},
// 跳转到急救新闻播报界面
  aidNews: function (options) {
    wx.navigateTo({
      url: '../aid_news/aid_news',
    })
  },
  // 跳转到急救模拟游戏界面
  aidGame: function (options) {
    wx.navigateTo({
      url: '../aid_game/aid_game',
    })
  },
})