const express=require("express")
const connectDB=require("./config/db/db")
const user_model = require("./models/user.model")
const bcrypt=require("bcrypt")
  const app=express()
  app.use(express.json())
// connecters
connectDB()
// API s
app.get("/alluser",async(req,res)=>{
   try{
     const user=await user_model.find()
    res.status(200).json(user)
   }catch(error){
    console.log(error)
   }
})
// post
app.post("/createuser",async(req,res)=>{
    try{
        const{name,age,email,password}=req.body
        if(!name||!age||!email||!password){
           return  res.status(400).json({message:"all filed is reaquied"})
        }
        const isexist=await user_model.findOne({email})
        if(isexist){
           return res.status(409).json({message:"email alrey exist"})
        }
          const hashedPassword = await bcrypt.hash(password, 10);
        const currentuser=await user_model.insertOne({name,age,email,password:hashedPassword})
       console.log(currentuser)
         return   res.status(201).json({messgae:"user is created",currentuser})
        

    }
    catch(error){
        console.log(error)
        res.status(500).json({message:"internal server error"})
    }
})
// put
app.put("/updateuser/:id",async(req,res)=>{
  try{
    const {id}=req.params
    const newuser=req.body
    for(let key  in newuser){
      if(newuser[key]===""){
        return res.status(409).json({message:"all fild is requird"})
      }
      const currentuser=await user_model.findById(id)
      if(!currentuser){
        return res.status(404).json({message:"user not found"})
      }
      const a=await user_model.findByIdAndUpdate(id,newuser)

       return res.status(200).json({message:"user update succsully",a})
      
    }
   

  }catch(error){
  console.log(error)
   res.status(500).json({message:"internal server error"})
  }
})
// patch..
app.patch("/forget_password",async(req,res)=>{
  try{
    const {email,password}=req.body
    if(!email)return res.status(404).json({message:"email is required"})
      const user= await user_model.findOne({email})
    if(!user)return res.status(404).json({message:"email not registr"})
      if(!password)return res.status(400).json({message:" password is requird"})
        const newpassword=password
      const result=await user_model.findByIdAndUpdate(user._id,{password:newpassword},{new:true})
      console.log(result)
      return res.status(200).json({message:"password update",result})
  }
  catch(error){
    console.log(error)
 res.status(500).json({message:"internal server error"})
  }

})


 //  delete
    app.delete("/delete/:id",async(req,res)=>{
      try{
        const {id}=req.params
      const currentuser =await user_model.findById(id)
      if(!currentuser){
        return res.status(404).json({message:"user not found"})
      }
      const result=await user_model.findByIdAndDelete(id)
      res.status(200).json({message:"user deleted"})

 

      }catch(error){
        console.log(error)
         res.status(500).json({message:"internal server error"})
      }
    })

  app.listen(8000,()=>{
    console.log("server is running")
  })