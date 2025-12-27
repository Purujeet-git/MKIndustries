import React from 'react'
import { NavbarDemo } from '../components/NavbarDemo'
import { FocusCardsDemo1 } from '../components/FocusCardsDemo1'

const page = () => {
  return (
    <div>
      <NavbarDemo/>
      <div className='flex items-center justify-center h-[80vh]'>
      <p className='text-5xl'> No Products Found in this category</p>
      </div>
    </div>
  )
}

export default page