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
      modalHidden: true
    }]
  },
  toSearch() {
    var that = this;
    this.onLoad();
    this.setData({
      modalHidden: false
    })
    //that.setMarkers(null);
    setTimeout(
      function () {
        console.log("等待3秒，优化搜索体验")
        wx.cloud.callFunction({
          name: "getAEDposition",
          data:{
            latitude: that.data.latitude,
            longitude: that.data.longitude,
          },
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
            }else{
              that.setMarkers(res.result.infos)
              that.setData({
                modalHidden: true
              })
            }
          }
        })
      }, 3000)

  },
  toPosition() {
    var mapCtx = wx.createMapContext('mymap', this)
    mapCtx.moveToLocation();
  },
  myLocation: function (that) {
    wx.getLocation({
      type: "gcj02",
      success: function (res) {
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
  refreshMap() {
    this.onLoad();
  },
  toUse() {
    wx.navigateTo({
      url: '../AEDuse/AEDuse',
      success:()=>{
        wx.setNavigationBarTitle({
          title: 'AED使用教程',
        })
      }
    })
  },
  toReport() {
    wx.navigateTo({
      url: '../newAED/newAED',
      success:()=>{
        wx.setNavigationBarTitle({
          title: '公共AED',
        })
      }
    })
  },
  modalCandel() {
    this.setData({
      modalHidden: true
    })
  },
  setMarkers: function (infos) {
    var self = this;
    console.log(infos);
    if (infos == null) {
      self.setData({
        markers: [{
          latitude: self.data.latitude,
          longitude: self.data.longitude,
          callout: {
            content: "你的位置",
            bgColor: "#fff",
            padding: "5px",
            borderRadius: "2px",
            borderWidth: "1px",
            borderColor: "#07c160",
          },
          iconPath: "https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/mapicon/locate_green.png?sign=0cb53c40831d196c17035f1b27f7f571&t=1592154041"
        }]
      })
    }else{
      infos.forEach(info => {
        self.data.markers.push(info);
      });
      self.setData({
        markers:self.data.markers
      })
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    var that = this;
    that.setData({
        modalHidden: true
      }),
      wx.getLocation({
        type: "gcj02",
        success: function (res) {
          that.setData({
            latitude: res.latitude,
            longitude: res.longitude
          })
          that.setMarkers(null);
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