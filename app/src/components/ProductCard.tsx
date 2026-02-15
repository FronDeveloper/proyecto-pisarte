import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import type { Product } from '@/types';
import { useCartStore, useWishlistStore, useUIStore } from '@/store';
import { cn } from '@/lib/utils';
import { QuickViewModal } from './QuickViewModal';

interface ProductCardProps {
  product: Product;
  showBadge?: boolean;
  className?: string;
}

export function ProductCard({ product, showBadge = true, className }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const { addToCart } = useCartStore();
  const { isInWishlist, toggleWishlist } = useWishlistStore();
  const { setQuickViewOpen } = useUIStore();
  
  const inWishlist = isInWishlist(product.id);
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes.find(s => s.stock > 0)?.value || product.sizes[0]?.value;
    const defaultColor = product.colors[0]?.name;
    if (defaultSize && defaultColor) {
      addToCart(product, 1, defaultSize, defaultColor);
    }
  };
  
  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewOpen(true, product);
  };
  
  const getBadge = () => {
    if (product.isNew && showBadge) return { text: 'Nuevo', class: 'badge-new' };
    if (product.isSale && showBadge) return { text: `-${product.discount}%`, class: 'badge-sale' };
    if (product.isBestseller && showBadge) return { text: 'Bestseller', class: 'badge-bestseller' };
    return null;
  };
  
  const badge = getBadge();
  
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={cn('group', className)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Link to={`/producto/${product.slug}`} className="block">
          {/* Image Container */}
          <div className="relative aspect-[4/5] bg-gray-100 rounded-xl overflow-hidden mb-4">
            {/* Main Image */}
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className={cn(
                'w-full h-full object-cover transition-transform duration-500',
                isHovered && 'scale-105'
              )}
              loading="lazy"
            />
            
            {/* Badge */}
            {badge && (
              <span className={cn('absolute top-3 left-3', badge.class)}>
                {badge.text}
              </span>
            )}
            
            {/* Wishlist Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleWishlist(product.id);
              }}
              className={cn(
                'absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300',
                inWishlist
                  ? 'bg-pisarte-red text-white'
                  : 'bg-white/90 text-gray-600 hover:bg-white hover:text-pisarte-red'
              )}
            >
              <Heart className={cn('w-4 h-4', inWishlist && 'fill-current')} />
            </button>
            
            {/* Quick Actions */}
            <div
              className={cn(
                'absolute bottom-0 left-0 right-0 p-3 flex gap-2 transition-all duration-300',
                isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
              )}
            >
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-pisarte-red text-white py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2 hover:bg-pisarte-red-dark transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Añadir
              </button>
              <button
                onClick={handleQuickView}
                className="w-10 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
            
            {/* Color Swatches */}
            {product.colors.length > 1 && (
              <div className="absolute bottom-3 left-3 flex gap-1.5">
                {product.colors.slice(0, 4).map((color, idx) => (
                  <button
                    key={color.id}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedImage(idx);
                    }}
                    className={cn(
                      'w-5 h-5 rounded-full border-2 transition-all',
                      selectedImage === idx ? 'border-pisarte-red scale-110' : 'border-white'
                    )}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            )}
          </div>
          
          {/* Info */}
          <div className="space-y-1">
            {/* Brand */}
            <p className="text-xs text-gray-500 uppercase tracking-wider">
              {product.brand}
            </p>
            
            {/* Name */}
            <h3 className="font-medium text-pisarte-black line-clamp-2 group-hover:text-pisarte-red transition-colors">
              {product.name}
            </h3>
            
            {/* Rating */}
            <div className="flex items-center gap-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-3.5 h-3.5',
                      i < Math.floor(product.rating)
                        ? 'text-pisarte-gold fill-pisarte-gold'
                        : 'text-gray-300'
                    )}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500">({product.reviewCount})</span>
            </div>
            
            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-pisarte-black">
                ${product.price.toLocaleString()}
              </span>
              {product.comparePrice && (
                <span className="text-sm text-gray-400 line-through">
                  ${product.comparePrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </Link>
      </motion.div>
      
      <QuickViewModal
        product={product}
        isOpen={showQuickView}
        onClose={() => setShowQuickView(false)}
      />
    </>
  );
}
