import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/data/products';

export function FeaturedCategories() {
  return (
    <section className="section-padding bg-white">
      <div className="container-pisarte">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-pisarte-red text-sm font-medium tracking-wider uppercase">
            Explora
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-pisarte-black mt-2">
            Categorías Destacadas
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Encuentra el calzado perfecto para cada ocasión en nuestras categorías seleccionadas
          </p>
        </motion.div>
        
        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <Link to={`/${category.slug}`} className="block aspect-[4/5] md:aspect-auto md:h-full">
                {/* Image */}
                <div className="absolute inset-0">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-pisarte-black/80 via-pisarte-black/20 to-transparent" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                    {category.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-pisarte-gold font-medium text-sm group-hover:gap-3 transition-all">
                    Ver más
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
          
          {/* Additional Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group relative overflow-hidden rounded-2xl"
          >
            <Link to="/novedades" className="block aspect-[4/5]">
              <div className="absolute inset-0 bg-pisarte-red">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&q=80')] bg-cover bg-center opacity-30" />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <span className="text-white/80 text-sm font-medium tracking-wider uppercase mb-2">
                  Nuevos
                </span>
                <h3 className="text-2xl font-display font-bold text-white mb-4">
                  Novedades
                </h3>
                <span className="inline-flex items-center gap-2 text-white font-medium text-sm group-hover:gap-3 transition-all">
                  Explorar
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="group relative overflow-hidden rounded-2xl"
          >
            <Link to="/descuentos" className="block aspect-[4/5]">
              <div className="absolute inset-0 bg-pisarte-black">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80')] bg-cover bg-center opacity-30" />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <span className="text-pisarte-gold text-sm font-medium tracking-wider uppercase mb-2">
                  Hasta 50% OFF
                </span>
                <h3 className="text-2xl font-display font-bold text-white mb-4">
                  Outlet
                </h3>
                <span className="inline-flex items-center gap-2 text-white font-medium text-sm group-hover:gap-3 transition-all">
                  Ver ofertas
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
