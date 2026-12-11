import mongoose from "mongoose"; 

// // Connect to test database 
// export const connectTestDB=async()=>{
//     await mongoose.connect(
//         "mongodb://127.0.0.1:27017/Testing"
//     ) 
//     console.log("Test Database Connected ... "); 
// } 

// Clear Data 
export const clearTestDB=async()=>{
    await mongoose.connection.dropDatabase(); 
} 
// Disconnect after testing 
export const closeTestDB=async()=>{
    await mongoose.disconnect(); 
    console.log("Test database disconnected ... "); 
} 

// Connect to MongoDB test database 

export const connectTestDB=async()=>{
    const mongoURL=process.env.MONGO_URL; 
    if(!mongoURL){
        throw new Error("MONGO_URL is Missing"); 
    } 
    await mongoose.connect(mongoURL,{
        serverSelectionTimeoutMS:10000
    }) 
    console.log("Test DataBase Connected ... "); 
}