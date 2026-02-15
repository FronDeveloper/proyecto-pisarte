import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Check, Gift, Sparkles } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Ingresa tu correo electrónico');
      return;
    }
    
    if (!agreed) {
      setError('Debes aceptar los términos y condiciones');
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 500);
  };
  
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-pisarte-black">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-pisarte-red rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pisarte-gold rounded-full blur-[150px]" />
        </div>
      </div>
      
      {/* Content */}
      <div className="relative container-pisarte">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 bg-pisarte-gold/20 rounded-2xl mb-6">
              <Gift className="w-8 h-8 text-pisarte-gold" />
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
              Únete al Club <span className="text-pisarte-gold">PISARTE</span>
            </h2>
            
            <p className="text-gray-300 text-lg mb-8">
              Suscríbete y obtén <span className="text-pisarte-gold font-semibold">10% de descuento</span> en tu primera compra,
              además de acceso exclusivo a lanzamientos y promociones especiales.
            </p>
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      placeholder="Tu correo electrónico"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-pisarte-gold focus:outline-none transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-4 bg-pisarte-gold text-white font-medium rounded-xl hover:bg-pisarte-gold-dark transition-colors flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    Suscribirme
                  </button>
                </div>
                
                {/* Checkbox */}
                <label className="flex items-center justify-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-400 text-pisarte-gold focus:ring-pisarte-gold"
                  />
                  <span className="text-sm text-gray-400">
                    Acepto los{' '}
                    <a href="/terminos" className="text-pisarte-gold hover:underline">
                      términos y condiciones
                    </a>{' '}
                    y la{' '}
                    <a href="/privacidad" className="text-pisarte-gold hover:underline">
                      política de privacidad
                    </a>
                  </span>
                </label>
                
                {error && (
                  <p className="text-pisarte-red text-sm">{error}</p>
                )}
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto"
              >
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">¡Bienvenido al Club!</h3>
                <p className="text-gray-300 mb-4">
                  Revisa tu correo para obtener tu código de descuento del 10%
                </p>
                <div className="bg-pisarte-gold/20 rounded-lg p-4">
                  <p className="text-pisarte-gold font-mono text-xl font-bold tracking-wider">
                    PISARTE10
                  </p>
                </div>
              </motion.div>
            )}
            
            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-pisarte-gold" />
                Sin spam
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-pisarte-gold" />
                Cancela cuando quieras
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-pisarte-gold" />
                Ofertas exclusivas
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
