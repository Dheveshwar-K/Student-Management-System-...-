import mongoose from "mongoose" 


const documentSchema=new mongoose.Schema({
    userId:{
        type:String,
        required:true,
        index:true
    }, 
    fileName: {
        type:String,
        required:true,
        index:true
    },
},
    {timeStamps:true},); 
export default mongoose.model("Document",documentSchema); 
