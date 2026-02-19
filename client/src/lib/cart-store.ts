import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@shared/schema';

export type CartItem = {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
};

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (productId: number, color: string, size: string) => void;
  updateQuantity: (productId: number, color: string, size: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setOpen: (open: boolean) => void;
  total: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (newItem) => set((state) => {
        const existingItemIndex = state.items.findIndex(
          item => 
            item.product.id === newItem.product.id && 
            item.selectedColor === newItem.selectedColor && 
            item.selectedSize === newItem.selectedSize
        );

        if (existingItemIndex > -1) {
          const newItems = [...state.items];
          newItems[existingItemIndex].quantity += newItem.quantity;
          return { items: newItems, isOpen: true };
        }

        return { items: [...state.items, newItem], isOpen: true };
      }),

      removeItem: (productId, color, size) => set((state) => ({
        items: state.items.filter(
          item => !(item.product.id === productId && item.selectedColor === color && item.selectedSize === size)
        )
      })),

      updateQuantity: (productId, color, size, quantity) => set((state) => ({
        items: state.items.map(item => {
          if (item.product.id === productId && item.selectedColor === color && item.selectedSize === size) {
            return { ...item, quantity: Math.max(1, quantity) };
          }
          return item;
        })
      })),

      clearCart: () => set({ items: [] }),
      
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      setOpen: (open) => set({ isOpen: open }),
      
      total: () => {
        const state = get();
        return state.items.reduce((total, item) => {
          return total + (Number(item.product.price) * item.quantity);
        }, 0);
      }
    }),
    {
      name: 'veiledhayati-cart',
    }
  )
);
