const DB = wx.cloud.database().collection("aid_news")
let likeStatus = ""
let ID = ""
let content = ""
let pinglun = []
Page({
  data: {
    news_detail:[],
    news_detail_content:[],
    imgLike: "",
  },


//   //收藏文章
//   collect() {
//     return this.updatePostData('collect');
//   },
// // 处理收藏操作
//   updatePostData(category) {
//     var itemData = this.data.news_detail_id,
//       postData = itemData.data,
//       allPostData = this.getAllPostData();
//     switch (category) {
//       case 'collect':
//         //处理收藏
//         if (!postData.collectionStatus) {
//           //如果当前状态是未收藏
//           postData.collectionNum++;
//           postData.collectionStatus = true;
//         } else {
//           //如果当前状态是已收藏
//           postData.collectionNum--;
//           postData.collectionStatus = false;
//         }
//         break;
//       default: break;
//     }
//     //更新缓存数据库  
//     allPostData[itemData.index] = postData;
//     this.execSetStorageSync(allPostData);
//     return postData;
//   },

// //收藏动作
//   onfavoriteTap:function(e){
//     //更新本地的点赞、评论信息、收藏、阅读量
//     //dbpost对象已在onLoad函数中被保存到了this变量中，无需再次实例化
//     var newData = this.collect();
//     //从新绑定数据，注意，不要将整个newData全部作为setData的参数，应当有选择的更新部分数据
//     this.setData(
//       {
//         'news_detail.likeStatus': newData.favoriteStatus,
//         'news_detail.likeNum': newData.favoriteNum
//       }
//     ) 

//   },

  /**
  * 生命周期函数--监听页面加载
  */
  onLoad: function (options) {
    const _this = this;
    let ID = options.news_detail_id;
    console.log(ID);
    // 连接aid_news
    DB.where({
      id: ID
    }).get({
      success: res => {   
        this.setData({
          news_detail: res.data,
          news_detail_content: res.data[0].news_content.split("|"),
          imgLike: likeStatus ? "https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/sujin/aid_knowledge/%E6%94%B6%E8%97%8F%20(3).png?sign=70f5c167437c4abd4b2923810ade31e6&t=1585632026" : "https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/sujin/aid_knowledge/%E5%B7%B2%E6%94%B6%E8%97%8F3.png?sign=3149906acfeb386d4d88ad7f5649186b&t=1585632041",
        })
        if(res.data.pinglun){
          pinglun = res.data.pinglun
          console.log("pinglun=",pinglun)
        }
      }
    })

  },
  // 收藏与取消收藏
  clicklike() {
    this.setData({
      imgLike: likeStatus ? "https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/sujin/aid_knowledge/%E6%94%B6%E8%97%8F%20(3).png?sign=70f5c167437c4abd4b2923810ade31e6&t=1585632026" : "https://6d61-main-wc2xz-1259126940.tcb.qcloud.la/sujin/aid_knowledge/%E5%B7%B2%E6%94%B6%E8%97%8F3.png?sign=3149906acfeb386d4d88ad7f5649186b&t=1585632041"
    })
    likeStatus = !likeStatus
    wx.cloud.callFunction({
      // 云函数名称
      name: "aid_status",
      data: {
        action: "likeStatus",
        id: ID,
        likeStatus: likeStatus
      }
    }).then(res => {
      console.log("添加点赞成功", res)
    })
      .catch(res => {
        console.log("添加点赞失败", res)
      })
  },
  // 获取用户评论内容
  getContent(event){
    content = event.detail.value
    console.log("获取输入的值", content)
  },
  // 发表评论
  fabiao(){
    if(content.length < 4){
      wx.showToast({
        icon:"none",
        title: '评论太短了',
      })
      return
    }
    let pinglunItem = {}
    pinglunItem.name = "唯我"
    pinglunItem.content = content
    pinglun.push(pinglunItem)
    console.log("添加后的数组",pinglun)
  }
})
