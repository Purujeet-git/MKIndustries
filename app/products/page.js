import React from 'react'
import { NavbarDemo } from '../components/NavbarDemo'
import { FocusCardsDemo } from '../components/FocusCardsDemo'
import dynamic from 'next/dynamic'


const page = () => {
  return (
    <div>
        <NavbarDemo/>
        <div className='p-10 w-full bg-slate-800'>
          <FocusCardsDemo/>
        </div>
    </div>
  )
}

export default page