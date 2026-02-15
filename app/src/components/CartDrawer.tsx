import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Truck, Tag, ArrowRight, Trash2 } from 'lucide-react';
import { useCartStore, useUIStore } from '@/store';
import { cn } from '@/lib/utils';
import { coupons } from '@/data/products';

export function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, applyCoupon, removeCoupon } = useCartStore();
  const { isCartOpen, setCartOpen } = useUIStore();
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState(false);
  
  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponSuccess(false);
    
    const coupon = coupons.find(c => c.code.toLowerCase() === couponCode.toLowerCase());
    
    if (!coupon) {
      setCouponError('Código de cupón inválido');
      return;
    }
    
    if (coupon.minPurchase && cart.subtotal < coupon.minPurchase) {
      setCouponError(`Mínimo de compra: $${coupon.minPurchase}`);
      return;
    }
    
    applyCoupon(coupon);
    setCouponSuccess(true);
    setCouponCode('');
  };
  
  const remainingForFreeShipping = Math.max(0, 999 - cart.subtotal);
  
  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/50 z-50"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-pisarte-lg flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                <h2 className="font-semibold">Tu Carrito</h2>
                <span className="bg-pisarte-red text-white text-xs px-2 py-0.5 rounded-full">
                  {cart.items.length}
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Content */}
            {cart.items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Tu carrito está vacío</h3>
                <p className="text-gray-500 mb-6">Explora nuestros productos y encuentra algo que te guste</p>
                <Link
                  to="/hombre"
                  onClick={() => setCartOpen(false)}
                  className="btn-pisarte-primary"
                >
                  Ver Productos
                </Link>
              </div>
            ) : (
              <>
                {/* Free Shipping Banner */}
                {remainingForFreeShipping > 0 ? (
                  <div className="bg-pisarte-gold/10 p-3 flex items-center gap-3">
                    <Truck className="w-5 h-5 text-pisarte-gold" />
                    <p className="text-sm">
                      Te faltan <span className="font-semibold text-pisarte-gold">${remainingForFreeShipping}</span> para envío gratis
                    </p>
                  </div>
                ) : (
                  <div className="bg-green-50 p-3 flex items-center gap-3">
                    <Truck className="w-5 h-5 text-green-600" />
                    <p className="text-sm text-green-700 font-medium">
                      ¡Felicidades! Tienes envío gratis
                    </p>
                  </div>
                )}
                
                {/* Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {cart.items.map((item, index) => (
                    <motion.div
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex gap-4 p-3 bg-gray-50 rounded-lg"
                    >
                      <Link
                        to={`/producto/${item.product.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="w-20 h-20 flex-shrink-0 bg-white rounded-md overflow-hidden"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/producto/${item.product.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="font-medium text-sm line-clamp-2 hover:text-pisarte-red transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-gray-500 mt-1">
                          Talla: {item.size} / Color: {item.color}
                        </p>
                        
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(
                                item.product.id,
                                item.size,
                                item.color,
                                item.quantity - 1
                              )}
                              className="w-7 h-7 flex items-center justify-center bg-white rounded border border-gray-200 hover:border-pisarte-red transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(
                                item.product.id,
                                item.size,
                                item.color,
                                item.quantity + 1
                              )}
                              className="w-7 h-7 flex items-center justify-center bg-white rounded border border-gray-200 hover:border-pisarte-red transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-sm">
                              ${(item.product.price * item.quantity).toLocaleString()}
                            </span>
                            <button
                              onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                              className="p-1 text-gray-400 hover:text-pisarte-red transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                {/* Coupon */}
                {!cart.coupon ? (
                  <div className="p-4 border-t border-gray-100">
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
                  <div className="p-4 border-t border-gray-100">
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
                
                {/* Summary */}
                <div className="p-4 border-t border-gray-100 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span>${cart.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Envío</span>
                    <span className={cn(cart.shipping === 0 && 'text-green-600')}>
                      {cart.shipping === 0 ? 'Gratis' : `$${cart.shipping}`}
                    </span>
                  </div>
                  {cart.discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Descuento</span>
                      <span className="text-pisarte-red">-${cart.discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-100">
                    <span>Total</span>
                    <span>${cart.total.toLocaleString()}</span>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="p-4 border-t border-gray-100 space-y-3">
                  <Link
                    to="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="btn-pisarte-primary w-full"
                  >
                    Proceder al Pago
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="btn-pisarte-outline w-full"
                  >
                    Seguir Comprando
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
