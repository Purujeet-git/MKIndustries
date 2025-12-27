import { FocusCards } from "../components/ui/focus-cards";
import { getFirstNProducts } from "../constants/product";
import { furnitureHardWare } from "../constants2/product1";

export function FocusCardsDemo() {
  const products = furnitureHardWare;

  return <FocusCards cards={products} />;
}
