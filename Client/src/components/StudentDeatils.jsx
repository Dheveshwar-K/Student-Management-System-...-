import React from 'react'

const StudentDeatils = ({name,email,age,course}) => {
  return (
    <div  p-3 w-48 bg-yellow-100 rounded-full p-5 m-2 h-100 flex flex-col>
        <h3>{name}</h3> 
        <p>{email}</p> 
        <p>age : {age}</p> 
        <p>course  :{course}</p>
    </div>
  )
}

export default StudentDeatils 