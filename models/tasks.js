const mongoose=require("mongoose")

const Tasks=new mongoose.model("Tasks", {
    title:{
        type:String,
        trim:true,
        required:true
    },
    desc:{
        type:String,
        trim:true,
        required:true
    },
    completed:{
        type:Boolean,
        default:true
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    }
})



module.exports=Tasks