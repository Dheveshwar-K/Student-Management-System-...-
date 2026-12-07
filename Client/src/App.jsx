import React from 'react' 
import Navbar from './components/Navbar' 
import Sidebar from './components/Sidebar' 
import Footer from './components/Footer' 
import DashBoard from './pages/DashBoard'
import Login from './pages/Login'
import UserInput from './components/UserInput' 
import Students from './components/Students' 
import About from './components/About'
import Settings from './components/Settings' 
import {Routes, Route} from 'react-router-dom' 
import Crash from './pages/Crash' 
import Register from './pages/Register'
import GeminiChat from './components/GeminiChat'

const App = () => {
  return (
    <div className="bg-purple-100">
      <Navbar/> 
      
      <div className="flex bg-purple-100 border">  
        <Sidebar/> 
        <Routes>
          <Route path="/" element={<DashBoard/>}/> 
          <Route path="/about" element={<About/>}/> 
          <Route path="/login" element={<Login/>}/> 
          <Route path="/register" element={<Register/>}/>
          <Route path="/student" element={<Students/>}/> 
          <Route path="/setting" element={<Settings/>}/>  
          <Route path="/crash" element={<Crash/>}/>  
          <Route path="/ask" element={<GeminiChat/>}/>
        </Routes> 
        </div>
        {/* <Counter/> 
        <Login/>  */}
        <Footer/> 
        
        <UserInput/>
    </div>
  )
}

export default App 
