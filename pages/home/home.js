// pages/community/community.js
//input.js
Page({
  data: {
    focus: false,
  },
  input_search: function (options) {
    wx.navigateTo({
      url: '../search/search',
    })
  },
})