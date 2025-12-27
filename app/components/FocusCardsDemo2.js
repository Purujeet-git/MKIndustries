import React from 'react'
import { getlastRange } from '../constants/product'
import { automobile } from '../constants2/product1';
import { FocusCards } from './ui/focus-cards';

const FocusCardsDemo2 = () => {
    const products = automobile;
  return (
     <FocusCards cards={products} />
  )
}

export default FocusCardsDemo2