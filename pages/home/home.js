// pages/community/community.js
//input.js
Page({
  data: {
    focus: false,
  },
  bindtapBtn: function (e) {

    console.log(e.currentTarget.dataset.text)
    var that = this;
    console.log(e.currentTarget.dataset.text)
    wx.navigateTo({

      url: '../../pages/hurt/hurt?val=' + e.currentTarget.dataset.text
    })
  },
  /*hurtBtn: function (options) {
    wx.navigateTo({
      url: '../hurt/hurt',
    })
  },*/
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