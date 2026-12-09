import express from "express"
import helmet from "helmet"
import errorHandler from "./middleware/errorHandler.js"
import studentRouter from "./route/studentRouter.js"
import cors from "cors";
import cookieParser from "cookie-parser";
import aiRouter from './route/aiRouter.js'; 


const app = express();
//app.use(cors({
   // origin:"http://localhost:5173"
//}))
const allowedOrigins = [
  "http://localhost:5173",
  "https://student-management-system-tawny-nine.vercel.app",
  process.env.CLIENT_URL?.replace(/\/$/, ""),
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (
      !origin ||
      allowedOrigins.includes(origin) ||
      /^https:\/\/student-management-system-[a-z0-9-]+\.vercel\.app$/.test(origin)
    ) {
      callback(null, true);
    } else {
      callback(new Error(`Not allowed by CORS: ${origin}`));
    }
  },
  credentials: true,
}));
//read json data from request body 
app.use(express.json()); 
app.use("/api/ai",aiRouter); 
app.use(express.json())
//read cookies
app.use(cookieParser());
// Adding Security to the App
app.use(helmet())

app.use("/api/students", studentRouter)


//simple API route
app.get("/api/student", (req,res)=>{
    res.json({
        "message":"Student API Routes"
    })
})

app.get("/health",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Backend is running ... "
    })
})
// app.use(cors({
//     origin:process.env.CLIENT_URL,
//     credentials:true
// }))


app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error"))
}) 

app.use(errorHandler)



export default app 
