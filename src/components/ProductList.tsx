import Product from './Product';
import { useCartStore, type ProductType } from '@/store/cartStore';

const products: ProductType[] = [
  { id: 1, name: 'Notebook', price: 3500 },
  { id: 2, name: 'Mouse Gamer', price: 150 },
  { id: 3, name: 'Teclado Mecânico', price: 300 },
];

export default function ProductList() {
  const { addToCart } = useCartStore();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {products.map((p) => (
        <Product key={p.id} product={p} addToCart={addToCart} />
      ))}
    </div>
  );
}
