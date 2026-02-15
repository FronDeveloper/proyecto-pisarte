import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export function PromoBanner() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1600&q=80"
          alt="Nueva Colección"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pisarte-black/90 via-pisarte-black/70 to-transparent" />
      </div>
      
      {/* Content */}
      <div className="relative container-pisarte">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-pisarte-gold/20 text-pisarte-gold px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Edición Limitada
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Nueva Colección<br />
              <span className="text-pisarte-gold">Primavera 2024</span>
            </h2>
            
            <p className="text-lg text-gray-300 mb-8">
              Descubre los diseños más exclusivos de la temporada. Calzado premium 
              elaborado con los mejores materiales para quienes buscan lo extraordinario.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link
                to="/coleccion/primavera-2024"
                className="btn-pisarte-primary bg-pisarte-gold hover:bg-pisarte-gold-dark"
              >
                Descubrir Colección
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/lookbook"
                className="btn-pisarte-outline border-white text-white hover:bg-white hover:text-pisarte-black"
              >
                Ver Lookbook
              </Link>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20">
              <div>
                <p className="text-3xl font-bold text-white">50+</p>
                <p className="text-sm text-gray-400">Nuevos Modelos</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">24h</p>
                <p className="text-sm text-gray-400">Envío Express</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">100%</p>
                <p className="text-sm text-gray-400">Garantía</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
