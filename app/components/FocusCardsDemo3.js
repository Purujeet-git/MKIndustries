import React from 'react'
import { additionalHardware } from '../constants2/product1';
import { FocusCards } from './ui/focus-cards';

const FocusCardsDemo3 = () => {
    const products = additionalHardware;
  return (
     <FocusCards cards={products} />
  )
}

export default FocusCardsDemo3;