// pages/answer/index/index.js
var app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },
  StartButton: function(){
    wx.redirectTo({
      url: '../QandA/QandA'
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    const db=wx.cloud.database();
      //查询表userInfo
    db.collection('userInfo').get({
      success:res=>{
        if(res.data.length==0){
          //如果数据库中没有该用户的资料，则添加
          db.collection('userInfo').add({
            data:{
              //这里插入数据时会自动加上用户的openid
                 passtimes : 0,
                 topscore : 0,
                 answertimes:0,
            } ,
            fail:err=>{
              console.log(err);
            }
          })
          .then(res=>{
            console.log(res);
          })
          .catch(console.error)
        }
      },
      fail:err=>{
        console.log(err);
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