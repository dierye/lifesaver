const DB = wx.cloud.database().collection("aid_knowledge")
let ID = ""
let favoriteStatus = ""

Page({

  /**
   * 页面的初始数据
   */
  data: {
    aid_knowledge: [],
    doubt_desc: [],
    rumor_desc: [],
    suggest: [],
    imgSmooth: "",
    comment: [],
    content: '',
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

    ID = options.id;
    console.log(ID);
    DB.where({
      _id: ID
    }).get()
      .then(res => {
        console.log(res.data)
        favoriteStatus = res.data.favoriteStatus
        this.setData({
          aid_knowledge: res.data,
          doubt_desc: res.data[0].doubt_desc.split("|"),
          rumor_desc: res.data[0].rumor_desc.split("|"),
          suggest: res.data[0].suggest.split("|"),

          imgSmooth: favoriteStatus ? "https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/sujin/aid_knowledge/%E6%94%B6%E8%97%8F%20(3).png?sign=70f5c167437c4abd4b2923810ade31e6&t=1585632026" : "https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/sujin/aid_knowledge/%E5%B7%B2%E6%94%B6%E8%97%8F3.png?sign=3149906acfeb386d4d88ad7f5649186b&t=1585632041",
          comment: res.data.comment,
        })

      })
      .catch(res => {
        console.log("失败", res)
      })

  },
  // 收藏与取消收藏
  clicksmooth() {
    this.setData({

      imgSmooth: favoriteStatus ? "https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/sujin/aid_knowledge/%E6%94%B6%E8%97%8F%20(3).png?sign=70f5c167437c4abd4b2923810ade31e6&t=1585632026" : "https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/sujin/aid_knowledge/%E5%B7%B2%E6%94%B6%E8%97%8F3.png?sign=3149906acfeb386d4d88ad7f5649186b&t=1585632041"
    })
    favoriteStatus = !favoriteStatus
    wx.cloud.callFunction({
      // 云函数名称
      name: "aid_status",
      data: {
        action: "favoriteStatus",
        id: ID,
        favoriteStatus: favoriteStatus
      }
    }).then(res => {
      console.log("添加收藏成功", res)

    })
      .catch(res => {
        console.log("添加收藏失败", res)
      })
  },
  // 得到用户输入的评论内容
  getComment(event) {
    this.setData({
      content: event.detail.value
    })

  },
  // 发表评论
  fabiao() {
    let content = this.data.content
    if (content.length < 1) {
      wx.showToast({
        icon: "none",
        title: "评论不能为空哦",
      })
      return
    }
    let commentItem = {}
    commentItem.name = "唯我"
    commentItem.content = content
    let commentArr = this.data.comment
    commentArr.push(commentItem)
    console.log("添加后的评论数组", commentArr)

    wx.showLoading({
      title: '发表中。。。',
    })
    wx.cloud.callFunction({
      name: "aid_status",
      data: {
        action: "post",
        id: ID,
        comment: commentArr,
        content: ''
      }
    }).then(res => {
      console.log("发表成功", res)
      this.setData({
        comment: comment
      })
      wx.hideLoading()
    }).catch(res => {
      console.log("发表失败", res)
      wx.hideLoading()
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