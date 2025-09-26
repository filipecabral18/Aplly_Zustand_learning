import Cart from './Cart';
import { useCartStore } from '../store/cartStore';

export default function Header() {
  const { cart, setIsCartOpen } = useCartStore();
  return (
    <header className="flex justify-between items-center bg-white shadow p-4 mb-6 rounded-xl">
      <h1 className="text-2xl font-bold">Loja React</h1>
      <Cart cart={cart} setIsCartOpen={setIsCartOpen} />
    </header>
  );
}
