const DB_news = wx.cloud.database().collection("aid_news")
const DB_knowledge = wx.cloud.database().collection("aid_knowledge")
Page({

  /**
   * 页面的初始数据
   */
  data: {
    mycollection_news:[],
    mycollection_knowledge:[],
  },
  // 跳转到急救知识辟谣的详情页
  toKnowledgeDetail(event) {
    console.log("点击获取的数据", event.currentTarget.dataset.item._id)
    wx.navigateTo({
      url: '../../../pages/aid_knowledge_detail/aid_knowledge_detail?id=' + event.currentTarget.dataset.item._id,
    })
  },
  // 跳转至急救新闻的详情页
  toNewsDetail(event) {
    console.log("点击获取的数据", event.currentTarget.dataset.item._id)
    wx.navigateTo({
      url: '../../../pages/aid_news_detail/aid_news_detail?id=' + event.currentTarget.dataset.item._id,
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    var that = this;
    DB_news.get({
      success: res => {
        console.log(res.data)
        this.setData({
          mycollection_news: res.data,
        })
      }
    })
    DB_knowledge.get({
      success: res => {
        console.log(res.data)
        this.setData({
          mycollection_knowledge: res.data,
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