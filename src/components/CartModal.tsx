import { Button } from '@/components/ui/button'
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import type { ProductType } from '../App'

type CartModalProps = {
	isOpen: boolean
	onClose: () => void
	cart: ProductType[]
	removeFromCart: (id: number) => void
}

export default function CartModal({
	isOpen,
	onClose,
	cart,
	removeFromCart,
}: CartModalProps) {
	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className='max-w-lg'>
				<DialogHeader>
					<DialogTitle>Meu Carrinho</DialogTitle>
				</DialogHeader>

				{cart.length === 0 ? (
					<p className='text-gray-600'>Seu carrinho está vazio.</p>
				) : (
					<div className='space-y-3'>
						{cart.map((item) => (
							<div
								key={item.id}
								className='flex justify-between items-center bg-gray-50 p-3 rounded-lg'
							>
								<div>
									<p className='font-medium'>{item.name}</p>
									<p className='text-sm text-gray-500'>R$ {item.price}</p>
								</div>
								<Button
									variant='destructive'
									onClick={() => removeFromCart(item.id)}
								>
									Remover
								</Button>
							</div>
						))}
					</div>
				)}
			</DialogContent>
		</Dialog>
	)
}
