import { FocusCards } from "../components/ui/focus-cards";
import { getProductsInRange } from "../constants/product";


export function FocusCardsDemo1() {
  const products = getProductsInRange(0);

  return <FocusCards cards={products} />;
}
