import CartModal from './components/CartModal';
import Header from './components/Header';
import ProductList from './components/ProductList';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <Header />
      <ProductList />
      <CartModal />
    </div>
  );
}
