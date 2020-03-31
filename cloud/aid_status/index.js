// 云函数入口文件
const cloud = require('wx-server-sdk')
cloud.init({
  env:cloud.DYNAMIC_CURRENT_ENV
})

// 云函数入口函数
exports.main = async (event, context) => {
  // 收藏
  if (event.action == 'favoriteStatus'){
    return await cloud.database().collection("aid_knowledge")
    .doc(event.id)
      .update({
        data:{
          favoriteStatus: event.favoriteStatus
        }
      })
      .then(res =>{
        console.log("添加收藏成功",res)
        return res
      })
      .catch(res => {
        console.log("添加收藏失败", res)
        return res
      })
  } else if (event.action == 'likeStatus'){
    return await cloud.database().collection("aid_news").doc(event.id)
      .update({
        data: {
          likeStatus: event.likeStatus
        }
      })
      .then(res => {
        console.log("点击点赞成功", res)
        return res
      })
      .catch(res => {
        console.log("点击点赞失败", res)
        return res
      })
  } else if (event.action == 'post'){
      return await cloud.database().collection("aid_knowledge")
        .doc(event.id)
        .update({
          data: {
            comment: event.comment
          }
        })
        .then(res => {
          console.log("评论成功", res)
          return res
        })
        .catch(res => {
          console.log("评论失败", res)
          return res
        })
  }

}