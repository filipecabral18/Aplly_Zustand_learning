import { useState } from 'react'
import CartModal from './components/CartModal'
import Header from './components/Header'
import ProductList from './components/ProductList'

export type ProductType = {
	id: number
	name: string
	price: number
}

export default function App() {
	const [cart, setCart] = useState<ProductType[]>([])
	const [isCartOpen, setIsCartOpen] = useState(false)

	const addToCart = (product: ProductType) => {
		setCart((prev) => [...prev, product])
	}

	const removeFromCart = (id: number) => {
		setCart((prev) => prev.filter((item) => item.id !== id))
	}

	return (
		<div className='min-h-screen bg-gray-100 p-4'>
			<Header cart={cart} setIsCartOpen={setIsCartOpen} />
			<ProductList addToCart={addToCart} />

			<CartModal
				isOpen={isCartOpen}
				onClose={() => setIsCartOpen(false)}
				cart={cart}
				removeFromCart={removeFromCart}
			/>
		</div>
	)
}
