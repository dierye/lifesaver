// pages/hurt/hurt.js
const DB = wx.cloud.database().collection("search")
let type = ""
Page({
  /**
   * 页面的初始数据
   */
  data: {
    arr:[]
  },
  bindtapFunc: function (e) {

    console.log(e.currentTarget.dataset.text)
    var that = this;
    if(type=='P'||type=='H'){
      wx.navigateTo({
        url: '../../pages/search_detail/search_detail?val=' + e.currentTarget.dataset.text
      })
    }
    if (type == 'M') {
      wx.navigateTo({
        url: '../../pages/medical/medical?val=' + e.currentTarget.dataset.text
      })
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    var that = this;
    console.log(options)
    type = options.val
    console.log(type)
    if(type=='H'){
      wx.setNavigationBarTitle({
        title: "内外伤"
      })
    }
    if (type == 'P') {
      wx.setNavigationBarTitle({
        title: "中毒"
      })
    }
    if (type == 'M') {
      wx.setNavigationBarTitle({
        title: "医疗"
      })
    }
    DB.where({
      type: type
    }).get({
  
      success(res) {
        console.log(res.data)
        that.setData({
          arr: res.data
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