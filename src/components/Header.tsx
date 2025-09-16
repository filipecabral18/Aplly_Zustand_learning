import type { ProductType } from '../App'
import Cart from './Cart'

type HeaderProps = {
	cart: ProductType[]
	setIsCartOpen: (open: boolean) => void
}

export default function Header({ cart, setIsCartOpen }: HeaderProps) {
	return (
		<header className='flex justify-between items-center bg-white shadow p-4 mb-6 rounded-xl'>
			<h1 className='text-2xl font-bold'>Loja React</h1>
			<Cart cart={cart} setIsCartOpen={setIsCartOpen} />
		</header>
	)
}
