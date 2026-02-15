import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, CartItem, Cart, User, FilterState, Coupon } from '@/types';

// Cart Store
interface CartStore {
  cart: Cart;
  addToCart: (product: Product, quantity: number, size: string, color: string) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (coupon: Coupon) => void;
  removeCoupon: () => void;
  calculateTotals: () => void;
}

const initialCart: Cart = {
  items: [],
  subtotal: 0,
  shipping: 0,
  discount: 0,
  total: 0,
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: initialCart,
      
      addToCart: (product, quantity, size, color) => {
        const { cart } = get();
        const existingItemIndex = cart.items.findIndex(
          item => item.product.id === product.id && item.size === size && item.color === color
        );
        
        let newItems: CartItem[];
        if (existingItemIndex >= 0) {
          newItems = cart.items.map((item, index) =>
            index === existingItemIndex
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          newItems = [...cart.items, { product, quantity, size, color }];
        }
        
        const subtotal = newItems.reduce((sum, item) => 
          sum + item.product.price * item.quantity, 0
        );
        
        const shipping = subtotal >= 999 ? 0 : 150;
        const discount = cart.coupon 
          ? cart.coupon.type === 'percentage' 
            ? subtotal * (cart.coupon.value / 100)
            : cart.coupon.type === 'fixed'
            ? cart.coupon.value
            : 0
          : 0;
        
        set({
          cart: {
            ...cart,
            items: newItems,
            subtotal,
            shipping,
            discount,
            total: subtotal + shipping - discount,
          },
        });
      },
      
      removeFromCart: (productId, size, color) => {
        const { cart } = get();
        const newItems = cart.items.filter(
          item => !(item.product.id === productId && item.size === size && item.color === color)
        );
        
        const subtotal = newItems.reduce((sum, item) => 
          sum + item.product.price * item.quantity, 0
        );
        
        const shipping = subtotal >= 999 ? 0 : 150;
        const discount = cart.coupon 
          ? cart.coupon.type === 'percentage' 
            ? subtotal * (cart.coupon.value / 100)
            : cart.coupon.type === 'fixed'
            ? cart.coupon.value
            : 0
          : 0;
        
        set({
          cart: {
            ...cart,
            items: newItems,
            subtotal,
            shipping,
            discount,
            total: subtotal + shipping - discount,
          },
        });
      },
      
      updateQuantity: (productId, size, color, quantity) => {
        const { cart } = get();
        const newItems = cart.items.map(item =>
          item.product.id === productId && item.size === size && item.color === color
            ? { ...item, quantity }
            : item
        ).filter(item => item.quantity > 0);
        
        const subtotal = newItems.reduce((sum, item) => 
          sum + item.product.price * item.quantity, 0
        );
        
        const shipping = subtotal >= 999 ? 0 : 150;
        const discount = cart.coupon 
          ? cart.coupon.type === 'percentage' 
            ? subtotal * (cart.coupon.value / 100)
            : cart.coupon.type === 'fixed'
            ? cart.coupon.value
            : 0
          : 0;
        
        set({
          cart: {
            ...cart,
            items: newItems,
            subtotal,
            shipping,
            discount,
            total: subtotal + shipping - discount,
          },
        });
      },
      
      clearCart: () => set({ cart: initialCart }),
      
      applyCoupon: (coupon) => {
        const { cart } = get();
        const discount = coupon.type === 'percentage' 
          ? cart.subtotal * (coupon.value / 100)
          : coupon.type === 'fixed'
          ? coupon.value
          : 0;
        
        set({
          cart: {
            ...cart,
            coupon,
            discount,
            total: cart.subtotal + cart.shipping - discount,
          },
        });
      },
      
      removeCoupon: () => {
        const { cart } = get();
        set({
          cart: {
            ...cart,
            coupon: undefined,
            discount: 0,
            total: cart.subtotal + cart.shipping,
          },
        });
      },
      
      calculateTotals: () => {
        const { cart } = get();
        const subtotal = cart.items.reduce((sum, item) => 
          sum + item.product.price * item.quantity, 0
        );
        const shipping = subtotal >= 999 ? 0 : 150;
        const discount = cart.coupon 
          ? cart.coupon.type === 'percentage' 
            ? subtotal * (cart.coupon.value / 100)
            : cart.coupon.type === 'fixed'
            ? cart.coupon.value
            : 0
          : 0;
        
        set({
          cart: {
            ...cart,
            subtotal,
            shipping,
            discount,
            total: subtotal + shipping - discount,
          },
        });
      },
    }),
    {
      name: 'pisarte-cart',
    }
  )
);

// Auth Store
interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isAdmin: false,
      
      login: (user) => set({
        user,
        isAuthenticated: true,
        isAdmin: user.role === 'admin',
      }),
      
      logout: () => set({
        user: null,
        isAuthenticated: false,
        isAdmin: false,
      }),
      
      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } as User : null,
      })),
    }),
    {
      name: 'pisarte-auth',
    }
  )
);

// Filter Store
interface FilterStore {
  filters: FilterState;
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  toggleFilter: (key: 'categories' | 'sizes' | 'colors' | 'gender', value: string) => void;
}

const initialFilters: FilterState = {
  categories: [],
  sizes: [],
  colors: [],
  priceRange: [0, 10000],
  gender: [],
  sortBy: 'relevance',
};

export const useFilterStore = create<FilterStore>()((set) => ({
  filters: initialFilters,
  
  setFilter: (key, value) => set((state) => ({
    filters: { ...state.filters, [key]: value },
  })),
  
  resetFilters: () => set({ filters: initialFilters }),
  
  toggleFilter: (key, value) => set((state) => {
    const currentValues = state.filters[key];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    return {
      filters: { ...state.filters, [key]: newValues },
    };
  }),
}));

// Wishlist Store
interface WishlistStore {
  items: string[];
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addToWishlist: (productId) => set((state) => ({
        items: [...state.items, productId],
      })),
      
      removeFromWishlist: (productId) => set((state) => ({
        items: state.items.filter(id => id !== productId),
      })),
      
      isInWishlist: (productId) => {
        const { items } = get();
        return items.includes(productId);
      },
      
      toggleWishlist: (productId) => {
        const { items, addToWishlist, removeFromWishlist } = get();
        if (items.includes(productId)) {
          removeFromWishlist(productId);
        } else {
          addToWishlist(productId);
        }
      },
    }),
    {
      name: 'pisarte-wishlist',
    }
  )
);

// UI Store
interface UIStore {
  isSearchOpen: boolean;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isMobileMenuOpen: boolean;
  isQuickViewOpen: boolean;
  quickViewProduct: Product | null;
  activeMegaMenu: string | null;
  setSearchOpen: (isOpen: boolean) => void;
  setCartOpen: (isOpen: boolean) => void;
  setWishlistOpen: (isOpen: boolean) => void;
  setMobileMenuOpen: (isOpen: boolean) => void;
  setQuickViewOpen: (isOpen: boolean, product?: Product | null) => void;
  setActiveMegaMenu: (menu: string | null) => void;
}

export const useUIStore = create<UIStore>()((set) => ({
  isSearchOpen: false,
  isCartOpen: false,
  isWishlistOpen: false,
  isMobileMenuOpen: false,
  isQuickViewOpen: false,
  quickViewProduct: null,
  activeMegaMenu: null,
  
  setSearchOpen: (isOpen) => set({ isSearchOpen: isOpen }),
  setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
  setWishlistOpen: (isOpen) => set({ isWishlistOpen: isOpen }),
  setMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
  setQuickViewOpen: (isOpen, product = null) => set({ 
    isQuickViewOpen: isOpen, 
    quickViewProduct: product 
  }),
  setActiveMegaMenu: (menu) => set({ activeMegaMenu: menu }),
}));
