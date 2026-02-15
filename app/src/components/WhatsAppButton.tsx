import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  
  const phoneNumber = '5215512345678';
  const message = 'Hola, estoy interesado en sus productos. ¿Podrían ayudarme?';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  
  const isBusinessHours = () => {
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay();
    // Lunes a Viernes, 9am a 8pm
    return day >= 1 && day <= 5 && hour >= 9 && hour < 20;
  };
  
  const businessOpen = isBusinessHours();
  
  return (
    <>
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 md:right-8 z-40 w-80 bg-white rounded-2xl shadow-pisarte-lg overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#25D366] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">WhatsApp</h4>
                  <div className="flex items-center gap-1.5">
                    <span className={cn(
                      'w-2 h-2 rounded-full',
                      businessOpen ? 'bg-green-300' : 'bg-yellow-300'
                    )} />
                    <span className="text-white/80 text-xs">
                      {businessOpen ? 'En línea' : 'Fuera de horario'}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Content */}
            <div className="p-4">
              {!businessOpen && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4 flex items-start gap-2">
                  <Clock className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-yellow-700">
                    Estamos fuera de horario de atención. Te responderemos en cuanto estemos disponibles.
                  </p>
                </div>
              )}
              
              <p className="text-gray-600 text-sm mb-4">
                ¡Hola! ¿En qué podemos ayudarte hoy? Escríbenos por WhatsApp y te atenderemos lo antes posible.
              </p>
              
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] text-white rounded-xl font-medium hover:bg-[#128C7E] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Iniciar Conversación
              </a>
            </div>
            
            {/* Footer */}
            <div className="bg-gray-50 p-3 text-center">
              <p className="text-xs text-gray-500">
                Horario: Lunes a Viernes, 9:00 - 20:00
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'fixed bottom-6 right-4 md:right-8 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-colors',
          isOpen ? 'bg-gray-600' : 'bg-[#25D366] hover:bg-[#128C7E]'
        )}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-7 h-7 text-white" />
        )}
        
        {/* Notification dot */}
        {!isOpen && businessOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-pisarte-red rounded-full border-2 border-white" />
        )}
      </motion.button>
    </>
  );
}
