import React from 'react'
import StudentCard  from '../components/StudentCard' 
import {Button} from '../components/ui/button' 
import StudentDeatils from '@/components/StudentDeatils' 
import StudentForm from '@/components/StudentForm' 
import { useState,useEffect } from 'react' 
import { io } from "socket.io-client"; 
import { addStudent } from "../services/StudentApi";
const DashBoard = () => { 

  // const[students, setStudents]=useState([]); 

  
  // const addStudent=(student)=>{
  //   setStudents([...students,student]) 
  // } 
  // useEffect(()=>{ 
  //   document.title="Student count "+students.length 
  // },[students]) 
  
  // return (
  //   <div className='rounded-lg bg-purple-100 m-4 p-4 flex border'> 
  //     <h1 className="text-3xl font-bold text-center flex">DashBoard</h1> 
  //   <> 
  //   <StudentForm addOn={addStudent}/> 
  //   <p>Students count:{students.length}</p> 
  //   {students.map((s,index)=>(
  //   <StudentDeatils key={index} {...s}/> 
  // ))} 
  //   </>

  //   </div>
    
    // <div  className="grid grid-cols-3 shadow">
    //   <h2 className="mb-5 text-2xl font-bold">
    //     DashBoard 
    //   </h2> 
      
    //   <div className="flex-1 bg-gray-100 p-6 ">
    //   <StudentCard 
    //   Name="Dev" 
    //   roll="10" 
    //   /> 
    //   </div>
    //   <div className="flex-1 bg-gray-100 p-6">
    //   <StudentCard 
    //   Name="Pranish" 
    //   roll="301" 
    //   /> 
    //   <div>
    //   <Button>Add Student</Button>
    //   </div>
    //   </div>
    // </div>
//   )
// }


useEffect(()=>{ 
  <StudentForm addOn={addStudent}/> 
  // connect to backend 
   const socket = io("http://localhost:5000",{withCredentials:true});
  // Successful Connection 
  socket.on("connect",()=>{
    console.log("Connected to Server ... ",socket.id); 
    
  })
  
  // Check Connection error 
  socket.on("connect_error",(error)=>{
    console.log("Connection Error ... ",error.message); 
  }) 
// Cleanup when component closes  
  return ()=>{
    socket.off("connect"); 
    socket.off("connect_error"); 
    socket.disconnect();
  } 
},[]);  

  return(
    <div>
      <h1>Student</h1>
    </div>
  );

}
export default DashBoard ;
