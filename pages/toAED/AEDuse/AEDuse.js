// pages/index/AEDuse/AEDuse.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    attentions:[
      "1、有AED则优先使用。",
      "2、AED瞬间可产生达到200J的能量，在给病人施救过程中，按下通电按钮后立即远离患者，并告诫身边人不得接触患者。",
      "3、若患者溺水，应先擦干胸部的水后再使用AED，水会降低AED的功效。",
      "4、有药贴的患者应将药贴撕去并擦干净局部皮肤。"
    ],
    steps: [{
        name: '步骤一',
      detail: '打开AED按下电源按AED。自动语音提示操作取出电极片',
        url: 'https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/indexicons/step1.png?sign=a711f75b8544ca448b131c6aa7d02016&t=1583691123'
      },
      {
        name: '步骤二',
        detail: '按照示意图，贴牢电极片，将电极片插头插入电源插口。AED 自动分析心律，请大家离开不要接触患者。正在充电时，请不要接触患者。两个离开很重要',
        url: 'https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/indexicons/step2.png?sign=659dec1c270371a36cc3e6506f49a95a&t=1583691168'
      },
      {
        name: '步骤三',
        detail: '语音提示“建议电击“时，按下闪烁的除颤键，除颤完成',
        url: 'https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/indexicons/step3.png?sign=f891de6bcddb360034aa4e70879bd54f&t=1583691180'
      },
      {
        name: '步骤四',
        detail: '根据AED的语音节奏30:2的比例继续心肺复苏',
        url: 'https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/indexicons/step4.png?sign=c79db0be6c6a880746546ffe3465de6e&t=1583691193'
      },
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {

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