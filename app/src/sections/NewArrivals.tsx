import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/data/products';
import { cn } from '@/lib/utils';

type FilterTab = 'todos' | 'hombre' | 'mujer' | 'accesorios';

export function NewArrivals() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('todos');
  
  const filteredProducts = products.filter(product => {
    if (!product.isNew) return false;
    if (activeFilter === 'todos') return true;
    if (activeFilter === 'accesorios') return product.category === 'accesorios';
    return product.gender === activeFilter;
  }).slice(0, 8);
  
  const filters: { value: FilterTab; label: string }[] = [
    { value: 'todos', label: 'Todo' },
    { value: 'hombre', label: 'Hombre' },
    { value: 'mujer', label: 'Mujer' },
    { value: 'accesorios', label: 'Accesorios' },
  ];
  
  return (
    <section className="section-padding bg-pisarte-gray-50">
      <div className="container-pisarte">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-pisarte-red text-sm font-medium tracking-wider uppercase">
            Recién Llegados
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-pisarte-black mt-2">
            Novedades Esta Semana
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Descubre los últimos lanzamientos y sé el primero en lucir las tendencias más actuales
          </p>
        </motion.div>
        
        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-2 mb-10 flex-wrap"
        >
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={cn(
                'px-6 py-2.5 rounded-full text-sm font-medium transition-all',
                activeFilter === filter.value
                  ? 'bg-pisarte-red text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              )}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>
        
        {/* Products Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No hay novedades en esta categoría</p>
          </div>
        )}
      </div>
    </section>
  );
}
