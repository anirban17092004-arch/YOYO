import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const[name,setName]=useState('');
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const navigate = useNavigate();


    const handleSubmit=(e)=>{
        e.preventDefault()
        axios.post('http://localhost:3001/register',{name,email,password})
        .then(result => {console.log(result)
            if(result.data === "Already registerd"){
              alert("E-mail already registered! Please Login to proceed.");
                navigate('/login');
            }
            else{
               alert("Registered successfully! Please Login to proceed.")
               navigate('/login');
            }


        })
        .catch(err => console.log(err))
    }


  return (
   <div className='h-[100vh] flex items-center justify-center'>
        <div className='flex justify-center items-center flex-col bg-indigo-900 h-auto w-auto p-10 rounded-md shadow-md'>
            <h1 className='text-2xl font-semibold p-3 text-center text-cyan-200'>Register</h1>
            <form onSubmit={handleSubmit} className='flex justify-center items-center flex-col'>
                <input onChange={(e)=>setName(e.target.value)} className='rounded p-2 m-2 border-2 border-gray-700 h-full w-full focus:outline-none bg-white' type='text' placeholder='Type Name'/>
                <input onChange={(e)=>setPassword(e.target.value)} className='rounded p-2 m-2 border-2 border-gray-700 h-full w-full focus:outline-none bg-white' type='password' placeholder='Type Passward'/>
                <input  onChange={(e)=>setEmail(e.target.value)} className='rounded p-2 m-2 border-2 border-gray-700 h-full w-full focus:outline-none bg-white' type='email' placeholder='Type Your Email'/>
                <button className='mt-2 cursor-pointer bg-slate-900 p-2 rounded-md text-white h-full w-full hover:bg-slate-800'>Submit</button>
                <p className='pt-2 pb-2 text-center text-sm text-cyan-200 font-medium'>already have an account ?  <Link to={'/login'}><span className='text-yellow-500'>SIGN IN</span></Link></p>
            </form>
        </div>
    </div>
  )
}

export default Register
