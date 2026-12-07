import studentSchema from '@/lib/studentSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form' 

const StudentForm = ({addOn}) => { 
     const {
    register,
    handleSubmit,
    reset,
    formState: { errors }, 
  } =useForm({resolver:zodResolver(studentSchema)}) 

const submit=(data)=>{
    console.log("FORM SUBMITTED:", data); 
    addOn(data); 
    reset(); 
}

  return (
    
    <div className='m-20 h-100 mt-10 p-7 bg-gray-200 rounded-xl border'> 
    <div className=' text-2xl mx-auto font-bold rounded-full mt-10 p-2 border'>
      Registration Form </div>
        <form onSubmit={handleSubmit(submit)}>
           <h1>Name : <input className="bg-yellow-200 rounded-lg m-1 border-black-500" {...register("name")} placeholder="  Enter Name... "/> </h1>
            <h1>Email : <input className="bg-blue-200 rounded-lg m-1 border-2" {...register("email")} placeholder="  Enter Email... "/> 
            <p>{errors.email?.message}</p> </h1> 
            <h1>Age : <input className="bg-green-100 rounded-lg m-1 border" {...register("age")} placeholder="    Enter Age... "/> 
            <p>{errors.age?.message}</p></h1>
            <h1>
              Department : 
            <select className="bg-orange-100 m-1 border rounder-xl"{...register("course")}>
                <option>IT</option>
                <option>CSE</option>
                <option>CSBS</option> 
                <option>ECE</option>
                <option>AIDS</option>
                <option>AIML</option>
                <option>MECH</option>
            </select>
            <p>{errors.course?.message}</p> 
            </h1>
            <button type="submit" className="bg-orange-100 m-1 border rounded-xl hover:scale-105 transition duration-300">Add Student</button> 
        </form>
    </div>
  )
}

export default StudentForm