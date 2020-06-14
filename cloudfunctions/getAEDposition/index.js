// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  setTimeout(function(){
    console.log("执行AED位置搜索...")
  },3000)
  return {
    position:"",
    count:0
  }
}