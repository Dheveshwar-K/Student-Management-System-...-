import express  from "express"; 
import cors from "cors"; 
import dotenv from "dotenv"; 
import connectDB from "./config/db.js"; 


dotenv.config(); 
const app=express(); 
app.use(cors({
    origin:"http://localhost:5173" ,
    credentials:true
})) 
app.use(express.json()); 

// pdf chatbot API's 
// app.use("/api/documents",documentRoutes); 
const PORT=process.env.PORT || 5000; 
connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server Running on ${PORT}`); 
    })
}); 

