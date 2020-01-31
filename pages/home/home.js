// pages/community/community.js
//input.js
Page({
  data: {
    focus: false,
  },
  hurtBtn: function (options) {
    wx.navigateTo({
      url: '../hurt/hurt',
    })
  },
  input_search: function (options) {
    wx.navigateTo({
      url: '../search/search',
    })
  },
  sosBtn: function (options) {
    wx.navigateTo({
      url: '../sos/sos',
    })
  }
})