import multer from "multer"; 

// Store PDF temporarily in memory 
const storage = multer.memoryStorage(); 

// Acceot only PDF files 
const upload = multer({
    storage,
    limits:{
        fileSize:5*1024*1024
    },
    
})