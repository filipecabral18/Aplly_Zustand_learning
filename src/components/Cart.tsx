import { ShoppingCart } from 'lucide-react'
import type { ProductType } from '../App'

type CartProps = {
	cart: ProductType[]
	setIsCartOpen: (open: boolean) => void
}

export default function Cart({ cart, setIsCartOpen }: CartProps) {
	return (
		<button
			onClick={() => setIsCartOpen(true)}
			className='flex items-center gap-2 border rounded-lg px-3 py-1 hover:bg-gray-100 transition'
		>
			<ShoppingCart />
			<span>{cart.length} items</span>
		</button>
	)
}
