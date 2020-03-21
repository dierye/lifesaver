// pages/answer/QandA/QandA.js
var app = getApp();
//引用数据库   
const db = wx.cloud.database();

Page({

  /**
   * 页面的初始数据
   */
  data: {

    grade: 0, //成绩
    questionnum: 20, //总数
    index: 0, //下标
    canAnswer: '', //是否可以答题
    passscore: 60, //60 通过
    rightAnswer: '___',
    answertimes: 0, //答题次数

    net: [],
    passtimes: 0, //通过次数
    topscore: 0,
  },
  //选项点击操作
  Select: function(e) {
    //获取点击元素的id
    var select = e.currentTarget.id;
    select = select.toString();
    //获取点击问题的正确答案
    var right_answer = this.data.net[this.data.index].right_answer;
    right_answer = right_answer.toString();

    //答案正确
    if (right_answer.indexOf(select) != -1) {
      this.setData({
        grade: this.data.grade + 5, //得分+5
      })

    }
    this.setData({
      rightAnswer: right_answer,
    })
    var self = this;
    //不是最后一道题，跳转下一题
    if (this.data.index < this.data.questionnum - 1) {
      setTimeout(function() {
        self.setData({
          rightAnswer: '___',
        })
        self.NextQuestion(); //要延时执行的代码
      }, 1000) //延迟时间 这里是1秒

    }
    //最后一道题
    else if (this.data.index == this.data.questionnum - 1) {
      this.setData({
        canAnswer: 'true' //禁止答题
      })
      setTimeout(function() {
        self.setData({
          rightAnswer: '___',
        })
        self.GoEnd(); //要延时执行的代码
      }, 1000) //延迟时间 这里是1秒

    }
  },
  //跳转下一道题
  NextQuestion: function() {
    //不是最后一道题
    if (this.data.index < this.data.questionnum - 1) {
      this.setData({
        index: this.data.index + 1,
      })
    }
    //最后一道题
    if (this.data.index == this.data.questionnum - 1) {
      this.setData({
        index: this.data.index,
      })
    }
  },
  //跳转结束页面
  GoEnd: function() {
    var url = '';
    app.globalData.grade = this.data.grade;
    if (this.data.grade > this.data.topscore) {
      this.data.topscore = this.data.grade;
    }

    if (this.data.grade >= this.data.passscore) {
      this.data.passtimes++;
      url = '../success/success';
    } else {
      url = '../end/end';
    }
    app.globalData.passtimes = this.data.passtimes;
    wx.cloud.callFunction({
      name: "updateUserInfo",
      data: {
        topscore: this.data.topscore,
        passtimes: this.data.passtimes,
        answertimes: this.data.answertimes + 1,
      },
      success: res => {
        console.log("更新完成");
      },
      fail: err => {
        // handle error
        wx.showModal({
          title: '网络错误',
          showCancel: false,
          content: '抱歉，您的成绩将无法保存(＞人＜；',
          success(res) {
            if (res.confirm) {
              console.log('用户点击确定')
            } else if (res.cancel) {
              console.log('用户点击取消')
            }
          }
        })
        console.log(err);
      }

    })
    wx.redirectTo({
      url: url,
    });
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    var _this = this;
    this.setData({
      grade: 0,
    })
    //查询数据  news对应的是集合的名称   
    db.collection('QandA').get({
      //如果查询成功的话    
      success: res => {
        //这一步很重要，给ne赋值，没有这一步的话，前台就不会显示值      
        this.setData({
          net: res.data
        })
      }
    })
    db.collection('userInfo').get({
      success: res => {
        this.setData({
          passtimes: res.data[0].passtimes, //获取当前用户的通过次数、最高成绩和总答题次数
          topscore: res.data[0].topscore,
          answertimes: res.data[0].answertimes,
        });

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