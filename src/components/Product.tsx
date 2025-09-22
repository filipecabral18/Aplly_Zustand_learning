import { Button } from '@/components/ui/button'
import type { ProductType } from '../App'

type ProductProps = {
	product: ProductType
	addToCart: (product: ProductType) => void
}

export default function Product({ product, addToCart }: ProductProps) {
	return (
		<div className='bg-white shadow p-4 rounded-xl flex flex-col justify-between'>
			<h2 className='text-lg font-semibold'>{product.name}</h2>
			<p className='text-gray-600'>R$ {product.price}</p>
			<Button onClick={() => addToCart(product)} className='mt-2'>
				Adicionar ao carrinho
			</Button>
		</div>
	)
}
