import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'

const Homepage = () => {
  return (
    <div className='h-screen flex flex-col bg-gradient-to-b from-[#00C9FF] to-[#92FE9D]'>
       <Navbar />
       <HeroSection />
    </div>
  )
}

export default Homepage