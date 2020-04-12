const DB = wx.cloud.database().collection("aid_game_ElectricShock")
Page({

  /**
   * 页面的初始数据
   */
  data: {
    aid_game_ElectricShock: [],

    helectric_turnoff: true,
    helectric_save: true,
    helectric_tool:true,
    helectric_hand:true,
    helectric_noonlookers:true,
    helectric_onlookers:true,
    helectric_noserious: true,
    helectric_serious: true,
    helectric_nobreathe: true,
  },

  // 关掉电源
  electric_turnoff: function (e) {
    this.setData({
      helectric_turnoff: !this.data.helectric_turnoff,
      helectric_save: true
    })
  },
  // 直接去救人
  electric_save: function (e) {
    this.setData({
      helectric_save: !this.data.helectric_save,
      helectric_turnoff: true,
    })
  },
  // 找工具将触电者拉开
  electric_tool: function (e) {
    this.setData({
      helectric_tool: !this.data.helectric_tool,
      helectric_hand: true,
    })
  },
  // 用手去拉触电者
  electric_hand: function (e) {
    this.setData({
      helectric_hand: !this.data.helectric_hand,
      helectric_tool: true,
    })
  },
  // 不让其他人围观
  electric_noonlookers: function (e) {
    this.setData({
      helectric_noonlookers: !this.data.helectric_noonlookers,
      helectric_onlookers: true,
    })
  },
  // 立刻围观上去查看伤情
  electric_onlookers: function (e) {
    this.setData({
      helectric_onlookers: !this.data.helectric_onlookers,
      helectric_noonlookers: true,
    })
  },
  // 并不是很不严重
  electric_noserious: function (e) {
    this.setData({
      helectric_noserious: !this.data.helectric_noserious,
      helectric_serious: true,
      helectric_nobreathe: true,
    })
  },
  // 较为严重
  electric_serious: function (e) {
    this.setData({
      helectric_serious: !this.data.helectric_serious,
      helectric_noserious: true,
      helectric_nobreathe: true,
    })
  },
  // 没有呼吸
  electric_nobreathe: function (e) {
    this.setData({
      helectric_nobreathe: !this.data.helectric_nobreathe,
      helectric_serious: true,
      helectric_noserious: true,
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    var that = this;
    DB.get({
      success: res => {
        console.log(res.data)
        this.setData({
          aid_game_ElectricShock: res.data
        })
      }
    })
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

  }
})