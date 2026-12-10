const mongoose=require("mongoose")
 const connectDB=async()=>{
  try{
      await mongoose.connect("mongodb://localhost:27017/Zomatto")
    console.log(" mongodb conneted")
  }catch(error){
    console.log("mongodb not conneted")
  }
 }
 module.exports=connectDB