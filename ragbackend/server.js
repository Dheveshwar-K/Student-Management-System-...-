import express  from "express"; 
import cors from "cors"; 
import dotenv from "dotenv"; 
import connectDB from "./config/db.js"; 
import documentRoutes from "./routes/documentRoutes.js";
dotenv.config(); 
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import "dotenv/config";

const app=express();  
const frontendurl=process.env.FRONTEND_URL; 
app.use(cors({
    origin:frontendurl,
    credentials:true 
})) 
app.use(express.json()); 

// pdf chatbot API's  

app.use("/api/documents",documentRoutes); 
// app.use("/api/documents",documentRoutes); 
const PORT=process.env.PORT || 5000; 
connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server Running on ${PORT}`); 
    })
}); 

