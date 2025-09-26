import { create } from 'zustand';

export type ProductType = {
  id: number;
  name: string;
  price: number;
};

type IcartStore = {
  cart: ProductType[];
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  addToCart: (product: ProductType) => void;
  removeFromCart: (id: number) => void;
};

export const useCartStore = create<IcartStore>((set) => ({
  cart: [],
  isCartOpen: false,
  setIsCartOpen: (isOpen: boolean) => set({ isCartOpen: isOpen }),
  addToCart: (product: ProductType) =>
    set((state) => ({ cart: [...state.cart, product] })),
  removeFromCart: (id: number) =>
    set((state) => ({ cart: state.cart.filter((item) => item.id !== id) })),
}));
