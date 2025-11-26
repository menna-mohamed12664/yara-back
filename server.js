//const mongoose=require('mongoose')
//mongoose.connect("mongodb://127.0.0.1:27017/dbusers")

//const Users = mongoose.model('Users' ,{name : String})

//const user =new Users({name:"yara"})

//user.save()
//.then(res=>console.log(`All Done ${res}`))
//.catch(err=>console.log(err))
/////////////////////////////////////////////////

//const bcryptjs=require("bcryptjs")

//const passwordHashing=async()=>{
  //  const password="asd123456"
    //const passwordHashing=await bcryptjs.hash(password,8)

    //const compare=await bcryptjs.compare("asd123456" ,passwordHashing)
     //console.log(compare)
    //console.log(password)
    //console.log(passwordHashing)
//}
 //passwordHashing()


// const jwt=require("jsonwebtoken")

//const myToken=()=>{
  //     const token=jwt.sign({_id:"12345678"} ,"yara7i" , {expiresIn:"1h"})
  //console.log(token)
 // const tokenVerfiy=jwt.verify(token,"yara7i")
 //  console.log(tokenVerfiy)
//}

// myToken()







/////////////////////////////////////
const express =require('express')

const app =express()

const port=process.env.PORT || 3000

require("./db/mongoose")
require("dotenv").config()
app.use(express.json())
const userRouter = require("./routes/user")
const taskRouter = require("./routes/task")


app.use(userRouter)
app.use(taskRouter)
app.listen(port,()=>console.log(`listen on port ${port}` ))














 