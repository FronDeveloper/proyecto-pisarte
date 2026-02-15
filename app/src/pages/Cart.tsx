import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  Truck,
  Heart,
  ChevronLeft,
  Check,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { CartDrawer } from '@/components/CartDrawer';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { ScrollToTop } from '@/components/ScrollToTop';
import { useCartStore, useWishlistStore } from '@/store';
import { coupons } from '@/data/products';
import { cn, formatPrice } from '@/lib/utils';

export function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, applyCoupon, removeCoupon } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState(false);
  
  const remainingForFreeShipping = Math.max(0, 999 - cart.subtotal);
  
  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponSuccess(false);
    
    const coupon = coupons.find(c => c.code.toLowerCase() === couponCode.toLowerCase());
    
    if (!coupon) {
      setCouponError('Código de cupón inválido');
      return;
    }
    
    if (coupon.minPurchase && cart.subtotal < coupon.minPurchase) {
      setCouponError(`Mínimo de compra: ${formatPrice(coupon.minPurchase)}`);
      return;
    }
    
    applyCoupon(coupon);
    setCouponSuccess(true);
    setCouponCode('');
  };
  
  const handleSaveForLater = (item: typeof cart.items[0]) => {
    toggleWishlist(item.product.id);
  };
  
  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <CartDrawer />
        
        <main className="pt-24 pb-16">
          <div className="container-pisarte">
            <div className="max-w-md mx-auto text-center py-20">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-12 h-12 text-gray-400" />
              </div>
              <h1 className="text-2xl font-bold mb-3">Tu carrito está vacío</h1>
              <p className="text-gray-500 mb-8">
                Parece que aún no has añadido nada a tu carrito. Explora nuestros productos y encuentra algo que te guste.
              </p>
              <Link to="/hombre" className="btn-pisarte-primary">
                Explorar Productos
              </Link>
            </div>
          </div>
        </main>
        
        <Footer />
        <WhatsAppButton />
        <ScrollToTop />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <CartDrawer />
      
      <main className="pt-24 pb-16">
        <div className="container-pisarte">
          <h1 className="text-3xl font-display font-bold mb-8">Tu Carrito</h1>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Free Shipping Progress */}
              {remainingForFreeShipping > 0 ? (
                <div className="bg-pisarte-gold/10 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Truck className="w-5 h-5 text-pisarte-gold" />
                    <p className="text-sm">
                      Te faltan <span className="font-semibold text-pisarte-gold">{formatPrice(remainingForFreeShipping)}</span> para envío gratis
                    </p>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-pisarte-gold transition-all"
                      style={{ width: `${Math.min(100, (cart.subtotal / 999) * 100)}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="bg-green-50 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-green-700">¡Felicidades!</p>
                    <p className="text-sm text-green-600">Tienes envío gratis en tu orden</p>
                  </div>
                </div>
              )}
              
              {/* Items */}
              <div className="space-y-4">
                {cart.items.map((item, index) => (
                  <motion.div
                    key={`${item.product.id}-${item.size}-${item.color}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white border border-gray-100 rounded-xl p-4 md:p-6"
                  >
                    <div className="flex gap-4 md:gap-6">
                      {/* Image */}
                      <Link
                        to={`/producto/${item.product.slug}`}
                        className="w-24 h-24 md:w-32 md:h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      
                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <Link
                              to={`/producto/${item.product.slug}`}
                              className="font-medium hover:text-pisarte-red transition-colors line-clamp-2"
                            >
                              {item.product.name}
                            </Link>
                            <p className="text-sm text-gray-500 mt-1">
                              {item.product.brand}
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                            className="p-2 text-gray-400 hover:text-pisarte-red transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                        
                        <p className="text-sm text-gray-500 mb-3">
                          Talla: {item.size} / Color: {item.color}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          {/* Quantity */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(
                                item.product.id,
                                item.size,
                                item.color,
                                item.quantity - 1
                              )}
                              className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:border-pisarte-red transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-10 text-center font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(
                                item.product.id,
                                item.size,
                                item.color,
                                item.quantity + 1
                              )}
                              className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:border-pisarte-red transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          
                          {/* Price */}
                          <div className="text-right">
                            <p className="font-semibold text-lg">
                              {formatPrice(item.product.price * item.quantity)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-sm text-gray-500">
                                {formatPrice(item.product.price)} c/u
                              </p>
                            )}
                          </div>
                        </div>
                        
                        {/* Actions */}
                        <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100">
                          <button
                            onClick={() => handleSaveForLater(item)}
                            className={cn(
                              'flex items-center gap-2 text-sm',
                              isInWishlist(item.product.id)
                                ? 'text-pisarte-red'
                                : 'text-gray-500 hover:text-pisarte-red'
                            )}
                          >
                            <Heart className={cn('w-4 h-4', isInWishlist(item.product.id) && 'fill-current')} />
                            {isInWishlist(item.product.id) ? 'En tu lista de deseos' : 'Guardar para después'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Continue Shopping */}
              <Link
                to="/hombre"
                className="inline-flex items-center gap-2 text-pisarte-red font-medium hover:gap-3 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
                Seguir comprando
              </Link>
            </div>
            
            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-xl p-6 sticky top-24">
                <h2 className="text-xl font-semibold mb-6">Resumen de Orden</h2>
                
                {/* Coupon */}
                {!cart.coupon ? (
                  <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">
                      ¿Tienes un cupón?
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Código de descuento"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:border-pisarte-red focus:outline-none"
                        />
                      </div>
                      <button
                        onClick={handleApplyCoupon}
                        className="px-4 py-2.5 bg-pisarte-black text-white text-sm font-medium rounded-lg hover:bg-pisarte-black-light transition-colors"
                      >
                        Aplicar
                      </button>
                    </div>
                    {couponError && (
                      <p className="text-xs text-pisarte-red mt-2">{couponError}</p>
                    )}
                    {couponSuccess && (
                      <p className="text-xs text-green-600 mt-2">¡Cupón aplicado!</p>
                    )}
                  </div>
                ) : (
                  <div className="mb-6">
                    <div className="flex items-center justify-between bg-green-50 p-3 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-700">
                          {cart.coupon.code}
                        </span>
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-sm text-green-700 hover:underline"
                      >
                        Quitar
                      </button>
                    </div>
                  </div>
                )}
                
                {/* Totals */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span>{formatPrice(cart.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Envío</span>
                    <span className={cn(cart.shipping === 0 && 'text-green-600')}>
                      {cart.shipping === 0 ? 'Gratis' : formatPrice(cart.shipping)}
                    </span>
                  </div>
                  {cart.discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Descuento</span>
                      <span className="text-pisarte-red">-{formatPrice(cart.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-semibold pt-3 border-t border-gray-200">
                    <span>Total</span>
                    <span>{formatPrice(cart.total)}</span>
                  </div>
                </div>
                
                {/* Checkout Button */}
                <button
                  onClick={() => navigate('/checkout')}
                  className="btn-pisarte-primary w-full"
                >
                  Proceder al Pago
                  <ArrowRight className="w-4 h-4" />
                </button>
                
                {/* Security */}
                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Pago seguro con encriptación SSL
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}
