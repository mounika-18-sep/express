const mongoose=require("mongoose")
const user_schema=new mongoose.Schema({
    name:String,
    age:Number,
    email:String,
    password:String
})
module.exports=user_schema