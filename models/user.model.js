const mongoose=require("mongoose")
const user_schema = require("../schemas/user.schemas")
const user_model=mongoose.model("users",user_schema)
module.exports=user_model;