const jwt =require("jsonwebtoken")
const Users=require("../models/users")



const auth=async(req,res,next) =>{
    try{
         const token=req.header('Authorization').replace('Bearer ' , '')
         console.log(token)


         const decode=jwt.verify(token , process.env.SECRET_KEY)
         console.log(decode)

         const user=await Users.findOne({_id:decode._id ,"tokens.token" : token})
         if(!user) throw new Error()

         req.user=user
         req.token=token
         next()
    }catch(error){
    res.status(401).send({error : "رجاء تسجيل الدخول اولا"})
    }
}
module.exports=auth