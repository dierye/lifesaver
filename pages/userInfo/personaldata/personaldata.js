// pages/userInfo/personaldata/personaldata.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    nickName: '',
    sex: 'male',
    age: 20,
    agecolor: 'black',
    signature: '',
    items: [{
        name: 'male',
        value: '男',
        checked: ''
      },
      {
        name: 'female',
        value: '女',
        checked: ''
      },
      {
        name: 'secret',
        value: '保密',
        checked: 'true'
      }
    ],
    citysIndex: [0, 0, 0], //给一个初始值索引，因为有三列，所以3个0
    region: ['省', '市', '区'],
  },
  bindRegionChange: function(e) {
    //console.log('picker发送选择改变，携带值为', e.detail.value)
    this.setData({
      region: e.detail.value
    })
  },
  //输入年龄后进行简单的检查
  checkAge: function(e) {
    console.log(e)
    if (e.detail.value < 1 || e.detail.value > 100) {
      this.setData({
        agecolor: 'red'
      })
    } else {
      this.setData({
        agecolor: 'black'
      })
    }
  },
  //查询个人信息，若数据库中不存在则新增
  getInfo: function() {
    wx.cloud.callFunction({
      name:"getPersonalInfo",
      success:res=>{
        //console.log(res)
        this.setData({
          nickName:res.result.name,
          age: res.result.age,
          sex: res.result.sex,
          signature: res.result.signature,
          region: res.result.location
        })
        this.setSex();
      }
    })
  },
  //用户修改个人信息更新到数据库
  setPersonalInfo(e) {
    //console.log(e)
    var values=e.detail.value;
    wx.cloud.callFunction({
      name:"updatePersonalInfo",
      data:{
        name:values.name,
        age:values.age,
        sex:this.data.sex,
        location:values.location,
        signature:values.signature
      },
      success:res=>{
        //console.log(res)
        wx.showToast({
          title: '信息已更新',
          icon:'none',
          duration:2000
        })
      }
    })
  },
  //更改性别触发事件
  radioChange(e){
    //console.log(e)
    for(let i=0;i<3;i++){
      if(this.data.items[i].name==e.detail.value){
        this.setData({
          sex:this.data.items[i].name
        })
        //console.log(this.data)
        break;
      }
    }
  },
  //根据this.data.sex设置页面显示的性别
  setSex(){
    var items = this.data.items;
    var sex = this.data.sex;
    for (var i = 0; i < items.length; i++) {
      var check = "items[" + i + "].checked";
      if (sex == items[i].name) {
        this.setData({
          [check]: 'true'
        })
      } else {
        this.setData({
          [check]: ''
        })
      }
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    this.getInfo();
    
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