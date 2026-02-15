// Product Types
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  comparePrice?: number;
  images: string[];
  category: string;
  subcategory: string;
  gender: 'hombre' | 'mujer' | 'unisex';
  sizes: Size[];
  colors: Color[];
  material: string;
  brand: string;
  sku: string;
  weight: number;
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isSale: boolean;
  isBestseller: boolean;
  discount?: number;
  stock: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Size {
  id: string;
  value: string;
  label: string;
  stock: number;
}

export interface Color {
  id: string;
  name: string;
  hex: string;
  images?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  coupon?: Coupon;
}

export interface Coupon {
  code: string;
  type: 'percentage' | 'fixed' | 'shipping';
  value: number;
  minPurchase?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  gender?: 'hombre' | 'mujer' | 'unisex';
  subcategories: Subcategory[];
  order: number;
}

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  products: string[];
  isActive: boolean;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: 'customer' | 'admin';
  addresses: Address[];
  wishlist: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  items: OrderItem[];
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shipping: number;
  discount: number;
  tax: number;
  total: number;
  status: OrderStatus;
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
  price: number;
}

export type OrderStatus = 
  | 'pending' 
  | 'processing' 
  | 'shipped' 
  | 'delivered' 
  | 'cancelled' 
  | 'refunded';

export interface PaymentMethod {
  type: 'card' | 'paypal' | 'mercadopago';
  last4?: string;
  brand?: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
  isVerified: boolean;
  createdAt: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  mobileImage?: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  isActive: boolean;
  order: number;
}

export interface FilterState {
  categories: string[];
  sizes: string[];
  colors: string[];
  priceRange: [number, number];
  gender: string[];
  sortBy: SortOption;
}

export type SortOption = 
  | 'relevance' 
  | 'price-low' 
  | 'price-high' 
  | 'newest' 
  | 'bestselling' 
  | 'rating';

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
  megaMenu?: MegaMenuColumn[];
}

export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
}

export interface MegaMenuColumn {
  title: string;
  items: NavSubItem[];
}

export interface TrustBadge {
  icon: string;
  title: string;
  description: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  link: string;
  likes: number;
  comments: number;
}
