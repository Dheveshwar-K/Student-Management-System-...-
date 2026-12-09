import express from "express"
import { getStudents, addStudent, getStudent, updateStudent,deleteStudent, registerStudent, loginStudent } from "../controller/studentController.js"
import validateSchema from "../middleware/validateSchema.js"
import upload from "../middleware/upload.js"
import { getProfile } from "../controller/studentController.js"
import authMiddleware from "../middleware/authMiddleWare.js"
import roleMiddleWare from "../middleware/roleMiddleWare.js" 
const router =express.Router()
// //  router.get("/",getStudents)
// //  router.post("/",upload.single("file"),authMiddleware,roleMiddleWare ,validateSchema, addStudent) 
// // admin and student can access list ... 
// router.post("/register", registerStudent)
// router.post("/login", loginStudent) 
// router.get("/profile", authMiddleware, getProfile)
// // router.post("/",authMiddleware,roleMiddleWare,validateSchema, addStudent)
// router.post("/",authMiddleware,roleMiddleWare("admin"), addStudent)
// router.get("/",authMiddleware,roleMiddleWare("admin","student"),getStudents);  
// router.put("/:id",authMiddleware,roleMiddleWare("admin"),updateStudent); 
// router.delete("/:id",authMiddleware,roleMiddleWare("admin"),deleteStudent); 
// router.get("/:id",getStudent)
// //  router.put("/:id", validateSchema, updateStudent) 
// //  router.delete("/:id",deleteStudent)
 
//  router.post("/upload", upload.single("file"), (req, res) => {
//     if(!req.file){
//         return res.status(400).json({ error: "No file uploaded." })
//     }else{
//         res.status(200).json({ message: "File uploaded successfully.", file: req.file })
//     }
//  }) 

router.post("/",addStudent); 
router.get("/",getStudents); 
router.put("/:id",updateStudent); 
router.delete("/:id",deleteStudent); 
router.get("/:id",getStudent);  

 export default router 


