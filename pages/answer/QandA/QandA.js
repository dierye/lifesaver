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
    questionnum: 10, //总数
    index: 0, //下标
    canAnswer: '下一题', //下一题或者完成答题
    passscore: 80, //80 通过
    rightAnswer: '___',
    answertimes: 0, //答题次数

    net: [],
    passtimes: 0, //通过次数
    topscore: 0,
    isDisabled:false,  //为false时按钮可用，true时按钮禁用
    isNextShow: 'none', //显示和隐藏下一题按钮

    checkimg:"https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/rightanswer.png?sign=191df3f45a5d2ba44652034ea05cf3fc&t=1592142439",
    answercolor:"#9c3"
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
        answercolor:"#9c3",
        checkimg:"https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/rightanswer.png?sign=191df3f45a5d2ba44652034ea05cf3fc&t=1592142439",
        grade: this.data.grade + (100 / this.data.questionnum), //得分+10
      })
    }else{
      this.setData({
        answercolor:"#d81e06",
        checkimg:"https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/wronganswer.png?sign=4b8371136b32e5fb63e502b6fd571aec&t=1592142225"
      })
    }
    this.setData({
      rightAnswer: right_answer,
      isDisabled:true,   //按钮禁用
      isNextShow: 'inline-block'
    })
  },
  toNext() { //点击跳转下一题
    var self = this;
    self.setData({
      rightAnswer: '___',
      isNextShow:'none',
      isDisabled: false,  //按钮可用
    })
    if (this.data.index == this.data.questionnum - 2) {
      this.setData({
        canAnswer: '完成答题'      //下一题提示完成答题，计算分数
      })
    }
    //不是最后一道题，跳转下一题
    if (this.data.index < this.data.questionnum - 1) {
        self.NextQuestion(); 
    }
    //最后一道题
    else if (this.data.index == this.data.questionnum - 1) {
        self.GoEnd(); 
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
    wx.showLoading({
      title:'成绩计算中',
      mask:true
    })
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
      },
      complete: () => {
        wx.hideLoading()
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
    // //查询数据  news对应的是集合的名称   
    // db.collection('QandA').get({
    //   //如果查询成功的话    
    //   success: res => {
    //     //这一步很重要，给ne赋值，没有这一步的话，前台就不会显示值      
    //     //console.log(res);
    //     this.setData({
    //       net: res.data
    //     })
    //   }
    // })
    wx.cloud.callFunction({
      name:'getQuestions',
      success:res=>{
        //console.log(res)
        _this.setData({
          net:res.result.rst.data,
          questionnum:res.result.rst.data.length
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