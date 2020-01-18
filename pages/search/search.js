// pages/search/search.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    inputShowed: false,
    key:[],
    array:[{
      message:'中毒',
    },{
        message: '头疼'
    },{
      message: '急救'
  },{
    message: 'EDA'
}
    ],
    newsList:[]
  },
  //输入框值改变，就会触发
  handleInput(e){
    console.log(e);
    const{value}=e.detail;
    if (!value.trim()) {//用户没有输入 全部显示
      this.setData({
       newsList: []
      })
      return;
     }
    if(value)
      this.search(value);
  },
search(key){
  if (key == '') {//用户没有输入 全部显示
    that.setData({
     newsList: []
    })
    return;
   }
  var that = this;
  var arr = [];//临时数组 用于存放匹配到的数据
  console.log(this.data.array);
    for (let i in this.data.array) {
     
     if (this.data.array[i].message.indexOf(key) >= 0) {//查找
   
      arr.push(this.data.array[i])
     }
    }
    console.log(arr);
    if (arr.length == 0) {
     that.setData({
      newsList:[
        {message:'没有找到'}
      ]
     })
    } else {
     that.setData({
      newsList: arr//在页面显示找到的数据
     })
    }
},
// wxSerchFocus: function (e) {
//   this.search(e.detail.value);
//  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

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