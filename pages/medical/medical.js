// pages/medical/medical.js
const DB = wx.cloud.database().collection("search")
let name = ""
Page({

  /**
   * 页面的初始数据
   */
  data: {
    url:"",
    newname: "",
    arr: [],
    skil: [],
    meth: [],
    titles:[]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    console.log(options)
    name = options.val
    console.log(name)
    this.setData({
      newname: options.val
    })
    wx.setNavigationBarTitle({
      title: options.val
    })
    var that = this;
    DB.where({
      name: name
    }).get({
      success(res) {

        that.setData({
          arr: res.data,
          skil: res.data[0].skil.split("|"),
          meth: res.data[0].method.split("|"),
          titles: res.data[0].title.split("|"),
          url: res.data[0].url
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