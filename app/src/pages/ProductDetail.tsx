import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  Share2,
  Truck,
  RotateCcw,
  Shield,
  Star,
  Check,
  Minus,
  Plus,
  ChevronRight,
  ShoppingBag,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { CartDrawer } from '@/components/CartDrawer';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { ScrollToTop } from '@/components/ScrollToTop';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/data/products';
import { useCartStore, useWishlistStore } from '@/store';
import { cn, formatPrice } from '@/lib/utils';

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'details' | 'shipping'>('description');
  const [addedToCart, setAddedToCart] = useState(false);
  
  const { addToCart } = useCartStore();
  const { isInWishlist, toggleWishlist } = useWishlistStore();
  
  const product = products.find(p => p.slug === slug);
  const inWishlist = product ? isInWishlist(product.id) : false;
  
  // Related products
  const relatedProducts = products
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);
  
  useEffect(() => {
    if (product) {
      setSelectedImage(0);
      setSelectedSize('');
      setSelectedColor(product.colors[0]?.name || '');
      setQuantity(1);
      window.scrollTo(0, 0);
    }
  }, [product]);
  
  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container-pisarte py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
          <p className="text-gray-500 mb-6">El producto que buscas no existe o ha sido eliminado.</p>
          <Link to="/" className="btn-pisarte-primary">
            Volver al inicio
          </Link>
        </div>
        <Footer />
      </div>
    );
  }
  
  const availableSizes = product.sizes.filter(s => s.stock > 0);
  const canAddToCart = selectedSize && selectedColor;
  
  const handleAddToCart = () => {
    if (!canAddToCart) return;
    addToCart(product, quantity, selectedSize, selectedColor);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };
  
  const handleBuyNow = () => {
    if (!canAddToCart) return;
    addToCart(product, quantity, selectedSize, selectedColor);
    navigate('/checkout');
  };
  
  const breadcrumbs = [
    { label: 'Inicio', href: '/' },
    { label: product.gender === 'hombre' ? 'Hombre' : product.gender === 'mujer' ? 'Mujer' : 'Accesorios', href: `/${product.gender}` },
    { label: product.category, href: `/${product.gender}/${product.category}` },
    { label: product.name, href: '#' },
  ];
  
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <CartDrawer />
      
      <main className="pt-24 pb-16">
        {/* Breadcrumbs */}
        <div className="container-pisarte mb-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.href} className="flex items-center gap-2">
                {index > 0 && <ChevronRight className="w-4 h-4" />}
                {index === breadcrumbs.length - 1 ? (
                  <span className="text-pisarte-black font-medium">{crumb.label}</span>
                ) : (
                  <Link to={crumb.href} className="hover:text-pisarte-red transition-colors">
                    {crumb.label}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        </div>
        
        {/* Product */}
        <div className="container-pisarte">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={cn(
                        'w-20 h-20 rounded-lg overflow-hidden border-2 transition-all',
                        selectedImage === index
                          ? 'border-pisarte-red'
                          : 'border-transparent hover:border-gray-200'
                      )}
                    >
                      <img
                        src={image}
                        alt={`${product.name} - ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
            
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Brand & Name */}
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">
                  {product.brand}
                </p>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-pisarte-black">
                  {product.name}
                </h1>
              </div>
              
              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'w-5 h-5',
                        i < Math.floor(product.rating)
                          ? 'text-pisarte-gold fill-pisarte-gold'
                          : 'text-gray-300'
                      )}
                    />
                  ))}
                </div>
                <span className="text-gray-500">
                  {product.rating} ({product.reviewCount} reseñas)
                </span>
              </div>
              
              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-pisarte-black">
                  {formatPrice(product.price)}
                </span>
                {product.comparePrice && (
                  <>
                    <span className="text-2xl text-gray-400 line-through">
                      {formatPrice(product.comparePrice)}
                    </span>
                    <span className="bg-pisarte-red text-white px-3 py-1 rounded-full text-sm font-medium">
                      -{product.discount}%
                    </span>
                  </>
                )}
              </div>
              
              {/* Short Description */}
              <p className="text-gray-600">{product.shortDescription}</p>
              
              {/* Color Selection */}
              <div>
                <label className="block font-medium mb-3">
                  Color: <span className="text-gray-500">{selectedColor}</span>
                </label>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color.name)}
                      className={cn(
                        'w-12 h-12 rounded-full border-2 transition-all',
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
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="font-medium">
                    Talla: <span className="text-gray-500">{selectedSize}</span>
                  </label>
                  <button className="text-sm text-pisarte-red hover:underline">
                    Guía de tallas
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {availableSizes.map((size) => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size.value)}
                      className={cn(
                        'w-14 h-14 rounded-lg border-2 font-medium transition-all',
                        selectedSize === size.value
                          ? 'border-pisarte-red bg-pisarte-red text-white'
                          : 'border-gray-200 hover:border-pisarte-red hover:text-pisarte-red'
                      )}
                    >
                      {size.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Quantity */}
              <div>
                <label className="block font-medium mb-3">Cantidad</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center hover:border-pisarte-red transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="w-16 text-center text-xl font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center hover:border-pisarte-red transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={!canAddToCart}
                  className={cn(
                    'flex-1 py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all',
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
                      Añadido al carrito
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      Añadir al Carrito
                    </>
                  )}
                </button>
                
                <button
                  onClick={handleBuyNow}
                  disabled={!canAddToCart}
                  className={cn(
                    'flex-1 py-4 rounded-xl font-medium border-2 transition-all',
                    canAddToCart
                      ? 'border-pisarte-black text-pisarte-black hover:bg-pisarte-black hover:text-white'
                      : 'border-gray-200 text-gray-400 cursor-not-allowed'
                  )}
                >
                  Comprar Ahora
                </button>
              </div>
              
              {/* Wishlist & Share */}
              <div className="flex gap-3">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={cn(
                    'flex-1 py-3 rounded-xl border flex items-center justify-center gap-2 transition-all',
                    inWishlist
                      ? 'border-pisarte-red bg-pisarte-red text-white'
                      : 'border-gray-200 text-gray-600 hover:border-pisarte-red hover:text-pisarte-red'
                  )}
                >
                  <Heart className={cn('w-5 h-5', inWishlist && 'fill-current')} />
                  {inWishlist ? 'En tu lista de deseos' : 'Añadir a deseos'}
                </button>
                <button className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 flex items-center justify-center gap-2 hover:border-pisarte-red hover:text-pisarte-red transition-all">
                  <Share2 className="w-5 h-5" />
                  Compartir
                </button>
              </div>
              
              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
                <div className="text-center">
                  <Truck className="w-6 h-6 mx-auto mb-2 text-pisarte-red" />
                  <p className="text-xs text-gray-500">Envío gratis +$999</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-6 h-6 mx-auto mb-2 text-pisarte-red" />
                  <p className="text-xs text-gray-500">Devolución 30 días</p>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 mx-auto mb-2 text-pisarte-red" />
                  <p className="text-xs text-gray-500">Garantía oficial</p>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Tabs */}
          <div className="mt-16">
            <div className="flex gap-8 border-b border-gray-200">
              {[
                { key: 'description', label: 'Descripción' },
                { key: 'details', label: 'Detalles' },
                { key: 'shipping', label: 'Envío' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as typeof activeTab)}
                  className={cn(
                    'pb-4 text-sm font-medium transition-colors relative',
                    activeTab === tab.key
                      ? 'text-pisarte-red'
                      : 'text-gray-500 hover:text-pisarte-black'
                  )}
                >
                  {tab.label}
                  {activeTab === tab.key && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-pisarte-red"
                    />
                  )}
                </button>
              ))}
            </div>
            
            <div className="py-8">
              {activeTab === 'description' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="prose max-w-none"
                >
                  <p className="text-gray-600 leading-relaxed">{product.description}</p>
                </motion.div>
              )}
              
              {activeTab === 'details' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid md:grid-cols-2 gap-6"
                >
                  <div>
                    <h4 className="font-medium mb-4">Especificaciones</h4>
                    <dl className="space-y-3">
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <dt className="text-gray-500">SKU</dt>
                        <dd className="font-medium">{product.sku}</dd>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <dt className="text-gray-500">Material</dt>
                        <dd className="font-medium">{product.material}</dd>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <dt className="text-gray-500">Peso</dt>
                        <dd className="font-medium">{product.weight} kg</dd>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <dt className="text-gray-500">Marca</dt>
                        <dd className="font-medium">{product.brand}</dd>
                      </div>
                    </dl>
                  </div>
                </motion.div>
              )}
              
              {activeTab === 'shipping' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-medium mb-4">Opciones de Envío</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <Truck className="w-5 h-5 text-pisarte-red flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium">Envío Estándar</p>
                          <p className="text-sm text-gray-500">3-5 días hábiles · Gratis en compras +$999</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <Truck className="w-5 h-5 text-pisarte-gold flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium">Envío Express</p>
                          <p className="text-sm text-gray-500">1-2 días hábiles · $199</p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
          
          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-display font-bold mb-8">Productos Relacionados</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}
