import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Heart, Star, Check, ArrowRight } from 'lucide-react';
import type { Product } from '@/types';
import { useCartStore, useWishlistStore } from '@/store';
import { cn } from '@/lib/utils';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  
  const { addToCart } = useCartStore();
  const { isInWishlist, toggleWishlist } = useWishlistStore();
  
  if (!product) return null;
  
  const inWishlist = isInWishlist(product.id);
  
  const availableSizes = product.sizes.filter(s => s.stock > 0);
  
  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    
    addToCart(product, quantity, selectedSize, selectedColor);
    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
      onClose();
    }, 1500);
  };
  
  const canAddToCart = selectedSize && selectedColor;
  
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-2xl shadow-pisarte-lg max-w-4xl w-full max-h-[90vh] overflow-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image */}
              <div className="aspect-square bg-gray-100">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Info */}
              <div className="p-6 md:p-8">
                {/* Brand */}
                <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">
                  {product.brand}
                </p>
                
                {/* Name */}
                <h2 className="text-2xl md:text-3xl font-display font-bold text-pisarte-black mb-3">
                  {product.name}
                </h2>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          'w-4 h-4',
                          i < Math.floor(product.rating)
                            ? 'text-pisarte-gold fill-pisarte-gold'
                            : 'text-gray-300'
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    {product.rating} ({product.reviewCount} reseñas)
                  </span>
                </div>
                
                {/* Price */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl font-bold text-pisarte-black">
                    ${product.price.toLocaleString()}
                  </span>
                  {product.comparePrice && (
                    <>
                      <span className="text-xl text-gray-400 line-through">
                        ${product.comparePrice.toLocaleString()}
                      </span>
                      <span className="bg-pisarte-red text-white text-sm px-2 py-1 rounded">
                        -{product.discount}%
                      </span>
                    </>
                  )}
                </div>
                
                {/* Short Description */}
                <p className="text-gray-600 mb-6">
                  {product.shortDescription}
                </p>
                
                {/* Color Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3">
                    Color: <span className="text-gray-500">{selectedColor || 'Seleccionar'}</span>
                  </label>
                  <div className="flex gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => setSelectedColor(color.name)}
                        className={cn(
                          'w-10 h-10 rounded-full border-2 transition-all',
                          selectedColor === color.name
                            ? 'border-pisarte-red scale-110'
                            : 'border-gray-200 hover:border-gray-300'
                        )}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Size Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3">
                    Talla: <span className="text-gray-500">{selectedSize || 'Seleccionar'}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableSizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size.value)}
                        disabled={size.stock === 0}
                        className={cn(
                          'w-12 h-12 rounded-lg border-2 font-medium text-sm transition-all',
                          selectedSize === size.value
                            ? 'border-pisarte-red bg-pisarte-red text-white'
                            : size.stock === 0
                            ? 'border-gray-100 text-gray-300 cursor-not-allowed'
                            : 'border-gray-200 hover:border-pisarte-red hover:text-pisarte-red'
                        )}
                      >
                        {size.label.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Quantity */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3">Cantidad</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:border-pisarte-red transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:border-pisarte-red transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={!canAddToCart || addedToCart}
                    className={cn(
                      'flex-1 py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-all',
                      addedToCart
                        ? 'bg-green-500 text-white'
                        : canAddToCart
                        ? 'bg-pisarte-red text-white hover:bg-pisarte-red-dark'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    )}
                  >
                    {addedToCart ? (
                      <>
                        <Check className="w-5 h-5" />
                        Añadido
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5" />
                        Añadir al Carrito
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={cn(
                      'w-14 rounded-xl flex items-center justify-center transition-all',
                      inWishlist
                        ? 'bg-pisarte-red text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    )}
                  >
                    <Heart className={cn('w-5 h-5', inWishlist && 'fill-current')} />
                  </button>
                </div>
                
                {/* View Full Details */}
                <Link
                  to={`/producto/${product.slug}`}
                  onClick={onClose}
                  className="mt-4 flex items-center justify-center gap-2 text-pisarte-red font-medium hover:underline"
                >
                  Ver detalles completos
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
