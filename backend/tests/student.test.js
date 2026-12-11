// import dns from "node:dns";
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

// import request from "supertest"; 
// import app from "../app.js";  
// import connectDB from "../config/db.js"; 
// import mongoose from "mongoose";
// import dotenv from "dotenv"; 
// dotenv.config(); 

// // import {connectTestDB,clearTestDB,closeTestDB} from "./setup.js"; 

// // beforeAll(async()=>{
// //     await connectTestDB(); 
// // })
// // beforeEach(async()=>{
// //     await clearTestDB(); 
// // }) 
// // afterAll(async()=>{
// //     await closeTestDB();
// // }) 

// // Runs before all tests 
// beforeAll(async()=>{
//     await connectDB(); 
// },30000); 

// // Runs after all tests 
// afterAll(async()=>{
//     await mongoose.disconnect(); 
// }); 


// // import mongoose from "mongoose";
// // import dotenv from "dotenv";

// // dotenv.config();



// describe("Student API Testing",()=>{
//     // test case 1 
//     test("GET students",async ()=>{
//         const response=await request(app)
//         .get("/api/students"); 
//         expect(response.statusCode).toBe(200); 
//     }) 

//     // test case 2 
//     test("POST student",async()=>{
//         const newStudent={
//             name:"ViswaMahesh",
//             email:`viswamahesh_${Date.now()}@gmail.com`,
//             department:"CSE",
//             age:22,
//             password:"password123",
//             imageUrl:"https://example.com/image.jpg",
//             imagePublicId:"image123"
//         }
//         const response=await request(app)
//         .post("/api/students")
//         .send(newStudent);
        
//         expect(response.statusCode).toBe(201); 
//         expect(response.body.message).toBe("Student created successfully"); 
//     })
//     // test case 3 
//     test("PUT student",async()=>{
//         const newStudent={
//             name:"Prabhu",
//             email:`prabhu_${Date.now()}@gmail.com`,
//             department:"CSE",
//             age:22,
//             password:"password123",
//             imageUrl:"https://example.com/image.jpg",
//             imagePublicId:"image123"
//         }
//         const response=await request(app)
//         .post("/api/students")
//         .send(newStudent);
//         let studentId=response.body.student._id; 
//         const updatedStudent={
//             name:"nam",
//             email:`nam_${Date.now()}@gmail.com`,
//             department:"ECE",
//             age:22,
//             password:"password123",
//             imageUrl:"https://example.com/image.jpg",
//             imagePublicId:"image123"
//         } 
//         const updateResponse=await request(app)
//         .put(`/api/students/${studentId}`)
//         .send(updatedStudent);
//         expect(updateResponse.statusCode).toBe(200);
      
//     })
//     // test case 4
//     test("DELETE student", async () => {
//         const newStudent = {
//             name: "Thiano",
//             email:`thiano_${Date.now()}@gmail.com`,
//             department: "CSE",
//             age: 22,
//             password: "password123",
//             imageUrl: "https://example.com/image.jpg",
//             imagePublicId: "image123"
//         };

//         // 1. Create a student first to get its _id
//         const createResponse = await request(app)
//             .post("/api/students")
//             .send(newStudent);

//         const studentId = createResponse.body.student._id;

//         // 2. Send DELETE request for that student
//         const deleteResponse = await request(app)
//             .delete(`/api/students/${studentId}`); 

//         expect(deleteResponse.statusCode).toBe(200);
//         expect(deleteResponse.body.message).toBe("Deleted successfully");

//         // 3. (Optional) Verify the student no longer exists in the DB
//         const getResponse = await request(app)
//             .get(`/api/students/${studentId}`);

//         expect(getResponse.statusCode).toBe(404);
//     });

// })




















// // // Runs before all tests 
// // beforeAll(async()=>{
// //     await connectDB(); 
// // },15000); 

// // // Runs after all tests 
// // afterAll(async()=>{
// //     await mongoose.disconnect(); 
// // }); 



// // describe("Student API Testing",()=>{
// //     // Test 1: Public API 
// //     test("GET /api/student should return success",async()=>{
// //         const response=await request(app).get("/api/student"); 

// //         expect(response.status).toBe(200); 
// //         expect(response.body.message).toBe("Student API Routes"); 
// //     })
// //     // Test 2: api route for studentroutes 
// //     test("GET /api/students should return 401",async()=>{
// //         const response= await request(app).get("/api/students"); 
// //         expect(response.status).toBe(401); 
// //     })
// // }) 


// // 401 status authorization ... 

// // // Create an agent to maintain login cookies ... 
// // const agent=request.agent(app); 
// // let studentId; 
 
// // // Unique email for every test run 

// // const testStudent={
// //     name:"Test Student",
// //     email:`test@gmail.com`, 
// //     department:"Computer Science",
// //     age:22, 
// //     password:"test123456", 
// //     imageUrl:"imageUrl",
// //     imagePublicId:"imagePublicId"
// // }; 


// // beforeAll(async ()=>{
// //     await connectDB(); 
// //     const login=await agent
// //     .post("/api/students/login")
// //     .set("Content-Type","application/json; charset=utf-8") 
// //     .send({
// //         email:process.env.TEST_EMAIL, 
// //         password:process.env.TEST_PASSWORD
// //     }) 
// //     console.log("Login status:",login.status); 
// //     console.log("Login response:",login.body); 
// //     expect(login.status).toBe(200); 
// // },30000); 

// // // Close DB after all tests 
// // afterAll(async ()=>{
// //     await mongoose.disconnect(); 
// // },10000); 
// // describe("Student CRUD Testing",()=>{
// //     test("POST-Add student",async()=>{
// //         const response=await agent 
// //         .post("/api/students") 
// //         .send(testStudent); 
// //     expect(response.status).toBe(201); 
// //     expect(response.body.message).toBe("Student created successfully"); 
// //     })
// // }) 




import request from "supertest";
import app from "../app.js";
import {
  connectTestDB,
  clearTestDB,
  closeTestDB
} from "./setup.js";

beforeAll(async () => {await connectTestDB();});
beforeEach(async () => {await clearTestDB();});
afterAll(async () => {await closeTestDB();});

describe("Student API Testing", () => {
//test case 1
  test("GET students", async () => {

    const response = await request(app)
      .get("/api/students");

    expect(response.statusCode).toBe(200);
});
//test case 2
test("POST student", async () => {
    const newStudent = {
      name: "pratho",
      email: "pratho@gmail.com",
      department: "CSE",
      age: 22,
      password: "password123",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "image123"
    };
    const response = await request(app)
    .post("/api/students")
    .send(newStudent);

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Student created successfully");
  })

  //test case 3
  
test("put student", async () => {
    const newStudent = {
      name: "pratho",
      email: "pratho@gmail.com",
      department: "CSE",
      age: 22,
      password: "password123",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "image123"
    };

    const response = await request(app)
    .post("/api/students")
    .send(newStudent);

    let studentId=response.body.student._id;

        const updatedStudent = {
      name: "sri",
      email: "sri@gmail.com",
      department: "CSBS",
      age: 32,
      password: "password",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "image123"
        }

        //update student
        const respons=await request(app)
        .put(`/api/students/${studentId}`)
        .send(updatedStudent)

    expect(respons.statusCode).toBe(200);
    
  })

});
