import { motion } from 'framer-motion';
import { Truck, RotateCcw, Shield, Headphones } from 'lucide-react';

const trustBadges = [
  {
    icon: Truck,
    title: 'Envío Gratis',
    description: 'En compras mayores a $999',
  },
  {
    icon: RotateCcw,
    title: 'Devoluciones Gratis',
    description: '30 días para devolver',
  },
  {
    icon: Shield,
    title: 'Pagos Seguros',
    description: '100% protegido',
  },
  {
    icon: Headphones,
    title: 'Atención 24/7',
    description: 'Soporte siempre disponible',
  },
];

export function TrustBadges() {
  return (
    <section className="py-8 bg-pisarte-gray-50 border-y border-gray-100">
      <div className="container-pisarte">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {trustBadges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                <badge.icon className="w-5 h-5 text-pisarte-red" />
              </div>
              <div>
                <h3 className="font-semibold text-sm md:text-base text-pisarte-black">
                  {badge.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-500">
                  {badge.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
