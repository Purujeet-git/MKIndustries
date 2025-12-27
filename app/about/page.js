import React from 'react'
import { NavbarDemo } from '../components/NavbarDemo'
import { StickyScrollRevealDemo } from '../components/StickyScrollRevealDemo'

const page = () => {
  return (
    <>
        <NavbarDemo/>
        <div className='bg-black h-[89vh] items-center flex overflow-hidden'>
        <StickyScrollRevealDemo/>
        </div>
        
    </>
    
  )
}

export default page