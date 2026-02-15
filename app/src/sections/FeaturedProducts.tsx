import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/data/products';

export function FeaturedProducts() {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const featuredProducts = products
    .filter(p => p.isNew || p.isBestseller)
    .slice(0, 8);
  
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };
  
  return (
    <section className="section-padding bg-pisarte-gray-50">
      <div className="container-pisarte">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-pisarte-red text-sm font-medium tracking-wider uppercase">
              Destacados
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-pisarte-black mt-2">
              Productos Destacados
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:flex gap-2"
          >
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-pisarte-red hover:text-pisarte-red transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-pisarte-red hover:text-pisarte-red transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
        
        {/* Products Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-[280px] md:w-[300px] snap-start"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
        {/* Mobile Navigation */}
        <div className="flex md:hidden justify-center gap-2 mt-6">
          <button
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
