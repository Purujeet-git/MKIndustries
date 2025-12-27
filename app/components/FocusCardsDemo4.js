import React from 'react'
import { fencefitting } from '../constants2/product1';
import { FocusCards } from './ui/focus-cards';

const FocusCardsDemo4 = () => {
    const products = fencefitting;
  return (
     <FocusCards cards={products} />
  )
}

export default FocusCardsDemo4;