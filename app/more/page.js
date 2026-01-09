import React from 'react'
import { NavbarDemo } from '../components/NavbarDemo'
import FocusCardsDemo3 from '../components/FocusCardsDemo3'

const page = () => {
  return (
    <div>
        <NavbarDemo/>
        <div className='bg-slate-800 p-10'>
        <FocusCardsDemo3/>
        </div>
    </div>
  )
}

export default page