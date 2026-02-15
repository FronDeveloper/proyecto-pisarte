import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/data/products';

export function Bestsellers() {
  const bestsellers = products
    .filter(p => p.isBestseller)
    .slice(0, 8);
  
  return (
    <section className="section-padding bg-white">
      <div className="container-pisarte">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-pisarte-red text-sm font-medium tracking-wider uppercase mb-2">
              <TrendingUp className="w-4 h-4" />
              Más Vendidos
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-pisarte-black">
              Los Favoritos de Nuestros Clientes
            </h2>
          </div>
          
          <Link
            to="/mas-vendidos"
            className="inline-flex items-center gap-2 text-pisarte-red font-medium hover:gap-3 transition-all"
          >
            Ver todos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
        
        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {bestsellers.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
        
        {/* Urgency Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-pisarte-red/5 border border-pisarte-red/20 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-pisarte-red rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-pisarte-black">¡Productos que vuelan!</h3>
              <p className="text-sm text-gray-600">Estos modelos se agotan rápido. No te quedes sin el tuyo.</p>
            </div>
          </div>
          <Link
            to="/mas-vendidos"
            className="btn-pisarte-primary whitespace-nowrap"
          >
            Comprar Ahora
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
