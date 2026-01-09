import React from 'react'
import { NavbarDemo } from '../components/NavbarDemo'
import FocusCardsDemo2 from '../components/FocusCardsDemo2'

const page = () => {
  return (
    <div className=''>
      <NavbarDemo/>
      <div className='bg-slate-800 p-10'>
      <FocusCardsDemo2/>
      </div>
      </div>
  )
}

export default page