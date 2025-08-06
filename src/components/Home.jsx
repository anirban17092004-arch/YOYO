import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='flex justify-center items-center flex-col h-[100vh]'>
      <h1 className='my-20 text-8xl text-white font-semibold'>Welcome to my Website</h1>
      <Link to={'/register'}><button className='bg-indigo-900 py-4 px-6 text-white text-4xl rounded-lg cursor-pointer font-semibold'>Sign Up</button></Link>
    </div>
  )
}

export default Home