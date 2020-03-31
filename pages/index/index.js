//index.js
//获取应用实例
const app = getApp()

Page({
  data: {
    arrows:'https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/rightnext.png?sign=829d883fc08918e8043cba17facf2f9f&t=1583598025',
    menuitems: [
      { text: '个人资料', url: '../userInfo/personaldata/personaldata', icon: 'https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/person.png?sign=4a0c868cada00990981b30f137bad44a&t=1583598002', tips: '' },
      { text: 'AED地图', url: '../toAED/AEDmap/AEDmap', icon: 'https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/AEDmap.png?sign=fa5765ec5cd7325d1057b8e622862da5&t=1583598162', tips: ''  },
      { text: '我的收藏', url: '../userInfo/mycollection/mycollection', icon: 'https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/like.png?sign=dc0d5596cfa47d7c38ec992e1e70d95f&t=1583597967', tips: ''  },
      { text: '答题记录', url: '../userInfo/answerrecord/answerrecord', icon: 'https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/answerScore.png?sign=0536a5ef405d84ffc15daf6e9ad7576f&t=1583598177', tips: ''  },
      { text: '身体指数分析', url: '../analyse/analyse', icon: 'https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/analyze.png?sign=6880f781865d96bd21521b09c57306b8&t=1583598190', tips: ''  },
      { text: '关于小程序', url: '../aboutus/aboutus', icon: 'https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/daquan/icons/about.png?sign=8af6bb39050d1357adee2bcc21fdb107&t=1583689321', tips: '' }
    ]
  },
  //事件处理函数
  bindViewTap: function() {
    wx.navigateTo({
      url: '../logs/logs'
    })
  },
  onLoad: function () {
   
  },
  

})
