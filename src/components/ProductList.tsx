import type { ProductType } from '../App'
import Product from './Product'

type ProductListProps = {
	addToCart: (product: ProductType) => void
}

const products: ProductType[] = [
	{ id: 1, name: 'Notebook', price: 3500 },
	{ id: 2, name: 'Mouse Gamer', price: 150 },
	{ id: 3, name: 'Teclado Mecânico', price: 300 },
]

export default function ProductList({ addToCart }: ProductListProps) {
	return (
		<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
			{products.map((p) => (
				<Product key={p.id} product={p} addToCart={addToCart} />
			))}
		</div>
	)
}
