// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db=cloud.database()
// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()

  await db.collection("personalInfo").where({
    _openid:wxContext.OPENID
  }).update({
    data:{
      name: event.name,
      age: parseInt(event.age),
      sex: event.sex,
      location: event.location,
      signature: event.signature
    }
  })
  return {
    event
  }
}