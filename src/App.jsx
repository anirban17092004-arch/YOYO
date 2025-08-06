import React from "react"
import Login from './Login';
import Landing from './components/Landing'
import Home from './components/Home'
import Register from './Register';
import {BrowserRouter, Routes, Route} from "react-router-dom";
 

function App() {

  return (
    <div className="bg-gradient-to-tl from-cyan-400 to-violet-500 min-h-screen">
      <BrowserRouter >
        <Routes>
          <Route path="/register" element ={<Register/>} />
          <Route path="/login" element ={<Login/>} />
          <Route path="/" element ={<Home/>} />
          <Route path="/landing" element ={<Landing/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App