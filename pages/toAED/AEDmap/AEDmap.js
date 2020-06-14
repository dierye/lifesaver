// pages/index/AEDmap/AEDmap.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    longitude: 113.324520,
    latitude: 23.099994,
    markers: [{
      id: 0,
      iconPath: "https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/indexicons/position.png?sign=f6e6d638ebfa954191116b657d3ce286&t=1583677226",
      latitude: 23.099994,
      longitude: 113.324520,
      width: 50,
      height: 50,
      modalHidden:true
    }]
  },
  toSearch(){
    var that = this;
    this.setData({
      modalHidden: false
    })
    setTimeout(
      function(){
        console.log("等待3秒，优化搜索体验")
        wx.cloud.callFunction({
          name: "getAEDposition",
          success: res => {
            //console.log(res)
            if (res.result.count == 0) {
              wx.showModal({
                title: '搜索失败',
                content: '非常抱歉，暂没有当前城市的AED信息数据！',
                showCancel: false,
              })
              that.setData({
                modalHidden: true
              })
            }
          }
        })
      }
    ,3000)
   
  },
  toPosition(){
    var mapCtx= wx.createMapContext('mymap', this)
    mapCtx.moveToLocation();
  },
  myLocation:function(that){
    wx.getLocation({
      type: "gcj02",
      success: function (res) {
        var latitude = res.latitude;
        var longitude = res.longitude;
        //console.log(res.latitude);
        that.setData({
          latitude: res.latitude,
          longitude: res.longitude,
          markers: [{
            latitude: res.latitude,
            longitude: res.longitude
          }]
        })
      }
    })
  },
  refreshMap(){
    this.onLoad();
  },
  toUse(){
    wx.navigateTo({
      url: '../AEDuse/AEDuse',
    })
  },
  toReport(){
    wx.navigateTo({
      url: '../newAED/newAED',
    })
  },
  modalCandel(){
    this.setData({
      modalHidden: true
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    var that = this;
    that.setData({
      modalHidden:true
    })
    wx.getLocation({
      type: "gcj02",
      success: function (res) {
        that.setData({
          latitude: res.latitude,
          longitude: res.longitude,
          markers: [{
            latitude: res.latitude,
            longitude: res.longitude
          }]
        })
      }
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function() {
    
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function() {

  }
})