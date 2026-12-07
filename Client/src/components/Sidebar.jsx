import React from 'react'
import {Link} from 'react-router-dom' 
import Login from '../pages/Login' 
const Sidebar = () => {
  return ( 
    <div className="w-50 bg-red-200 rounded-xl p-5 m-2 h-150 flex flex-col "> 
        <h2 className="m-2 font-bold text-3xl rounded-full hover:scale-105 transition duration-300">Menu</h2> 
        <Link to="/" className="p-2 m-3 bg-blue-100 rounded-full hover:scale-105 transition duration-300">DashBoard</Link>  
        <Link to="/login" className="p-2 m-3 bg-blue-100 rounded-full hover:scale-105 transition duration-300">Login</Link> 
        <Link to="/about" className="p-2 m-3 bg-blue-100 rounded-full hover:scale-105 transition duration-300">About</Link> 
        <Link to="/student" className="p-2 m-3 bg-blue-100 rounded-full hover:scale-105 transition duration-300">Students</Link> 
        <Link to="/setting" className="p-2 m-3 bg-blue-100 rounded-full hover:scale-105 transition duration-300">Settings</Link>  
        <Link to="/crash" className="p-2 m-3 bg-blue-100 rounded-full hover:scale-105 transition duration-300">Crash Test</Link> 
        <Link to="/register" className="p-2 m-3 bg-blue-100 rounded-full hover:scale-105 transition duration-300">Register</Link> 
        <Link to="/ask" className="p-2 m-3 bg-blue-100 rounded-full hover:scale-105 transition duration-300">AI ChatBot</Link>
    </div> 
  )
}

export default Sidebar 
