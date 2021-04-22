Page({

  headBtn: function (e) {
    console.log(e.currentTarget.dataset.text)
    wx.navigateTo({
      url: '../head/head?val=' + e.currentTarget.dataset.text,
    })
  },
  shoulderBtn: function (e) {
    console.log(e.currentTarget.dataset.text)
    wx.navigateTo({
      url: '../head/head?val=' + e.currentTarget.dataset.text,
    })
  },
  upArmBtn: function (e) {
    console.log(e.currentTarget.dataset.text)
    wx.navigateTo({
      url: '../head/head?val=' + e.currentTarget.dataset.text,
    })
  },
  bellyBtn: function (e) {
    console.log(e.currentTarget.dataset.text)
    wx.navigateTo({
      url: '../head/head?val=' + e.currentTarget.dataset.text,
    })
  },
  footBtn: function (e) {
    console.log(e.currentTarget.dataset.text)
    wx.navigateTo({
      url: '../head/head?val=' + e.currentTarget.dataset.text,
    })
  }

})