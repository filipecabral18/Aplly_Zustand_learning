import { ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import type { ProductType } from '@/store/cartStore';

type CartProps = {
  cart: ProductType[];
  setIsCartOpen: (open: boolean) => void;
};

export default function Cart({ cart, setIsCartOpen }: CartProps) {
  return (
    <Button
      onClick={() => setIsCartOpen(true)}
      className="flex items-center gap-2 border rounded-lg px-3 py-1"
    >
      <ShoppingCart />
      <span>{cart.length} items</span>
    </Button>
  );
}
