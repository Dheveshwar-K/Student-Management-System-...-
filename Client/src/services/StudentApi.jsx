import axios from "axios"; 
const API_URL = `https://student-management-system-oekw.onrender.com/api/students`; 

// Get All Students 
export const getStudents=async ()=>{
    const response=await axios.get(API_URL); 
    return response.data; 
} 

// Post - Add Students 
export const addStudent=async(student)=>{ 
    const response=await axios.post(API_URL,student,{withCredentials:true});
    return response.data; 
} 
// Update 
export const updateStudent=async(id,student)=>{
    const response=await axios.put(`${API_URL}/${id}`,student,{withCredentials:true});
    return response.data;
}

// Delete - Delete Student ... 
export const deleteStudent=async(id)=>{
    const response=await axios.delete(`${API_URL}/${id}`); 
    return response.data; 
}; 

export const registerStudent=async (student)=>{
    const response=await axios.post(`${API_URL}/register`, student,{withCredentials:true});
    return  response.data;
}
export const loginStudent=async (student)=>{
    const response=await axios.post(`${API_URL}/login`, student,{
        withCredentials:true 
    });
    return  response.data;
}

//  Get student Profile 
export const getProfile=async()=>{
    const response=await axios.get(`${API_URL}/profile`,
        {withCredentials:true}); 
    return response.data; 
} 
// Logout 
export const logoutStudent = async (student) => {
    const response = await axios.post(`${API_URL}/logout`, student, { withCredentials: true })
    return response.data
}













// export default StudentApi; 