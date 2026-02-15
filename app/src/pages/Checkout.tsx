import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  Check,
  CreditCard,
  MapPin,
  Lock,
  ArrowRight,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { CartDrawer } from '@/components/CartDrawer';
import { Footer } from '@/components/Footer';
import { useCartStore, useAuthStore } from '@/store';
import { cn, formatPrice } from '@/lib/utils';

type CheckoutStep = 'shipping' | 'payment' | 'confirmation';

export function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCartStore();
  const { user } = useAuthStore();
  
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  
  // Form states
  const [shippingInfo, setShippingInfo] = useState({
    email: user?.email || '',
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: user?.phone || '',
  });
  
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });
  
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  
  const shippingCost = shippingMethod === 'express' ? 199 : cart.shipping;
  const finalTotal = cart.subtotal + shippingCost - cart.discount;
  
  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep('payment');
    window.scrollTo(0, 0);
  };
  
  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate order number
    const newOrderNumber = `PS-${Date.now().toString(36).toUpperCase()}`;
    setOrderNumber(newOrderNumber);
    setCurrentStep('confirmation');
    setIsProcessing(false);
    clearCart();
    window.scrollTo(0, 0);
  };
  
  const steps = [
    { key: 'shipping', label: 'Envío', icon: MapPin },
    { key: 'payment', label: 'Pago', icon: CreditCard },
    { key: 'confirmation', label: 'Confirmación', icon: Check },
  ];
  
  if (cart.items.length === 0 && currentStep !== 'confirmation') {
    navigate('/carrito');
    return null;
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CartDrawer />
      
      <main className="pt-24 pb-16">
        <div className="container-pisarte max-w-6xl">
          {/* Back Button */}
          {currentStep !== 'confirmation' && (
            <button
              onClick={() => currentStep === 'payment' ? setCurrentStep('shipping') : navigate('/carrito')}
              className="flex items-center gap-2 text-gray-500 hover:text-pisarte-black mb-6"
            >
              <ChevronLeft className="w-4 h-4" />
              {currentStep === 'shipping' ? 'Volver al carrito' : 'Volver a envío'}
            </button>
          )}
          
          {/* Progress */}
          {currentStep !== 'confirmation' && (
            <div className="mb-8">
              <div className="flex items-center justify-center">
                {steps.slice(0, 2).map((step, index) => (
                  <div key={step.key} className="flex items-center">
                    <div className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-full',
                      currentStep === step.key
                        ? 'bg-pisarte-red text-white'
                        : 'bg-gray-200 text-gray-500'
                    )}>
                      <step.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{step.label}</span>
                    </div>
                    {index < 1 && (
                      <div className="w-12 h-0.5 bg-gray-200 mx-2" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {currentStep === 'shipping' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl p-6 md:p-8"
                >
                  <h2 className="text-2xl font-semibold mb-6">Información de Envío</h2>
                  
                  <form onSubmit={handleShippingSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Correo electrónico</label>
                      <input
                        type="email"
                        required
                        value={shippingInfo.email}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                        className="input-pisarte"
                        placeholder="tu@email.com"
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Nombre</label>
                        <input
                          type="text"
                          required
                          value={shippingInfo.firstName}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                          className="input-pisarte"
                          placeholder="Juan"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Apellido</label>
                        <input
                          type="text"
                          required
                          value={shippingInfo.lastName}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                          className="input-pisarte"
                          placeholder="Pérez"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Dirección</label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.address}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                        className="input-pisarte"
                        placeholder="Calle, número, colonia"
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Ciudad</label>
                        <input
                          type="text"
                          required
                          value={shippingInfo.city}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                          className="input-pisarte"
                          placeholder="Ciudad de México"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Estado</label>
                        <input
                          type="text"
                          required
                          value={shippingInfo.state}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                          className="input-pisarte"
                          placeholder="CDMX"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Código Postal</label>
                        <input
                          type="text"
                          required
                          value={shippingInfo.zipCode}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })}
                          className="input-pisarte"
                          placeholder="01000"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Teléfono</label>
                      <input
                        type="tel"
                        required
                        value={shippingInfo.phone}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                        className="input-pisarte"
                        placeholder="55 1234 5678"
                      />
                    </div>
                    
                    {/* Shipping Method */}
                    <div>
                      <label className="block text-sm font-medium mb-3">Método de envío</label>
                      <div className="space-y-3">
                        <label className={cn(
                          'flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-colors',
                          shippingMethod === 'standard'
                            ? 'border-pisarte-red bg-red-50'
                            : 'border-gray-200 hover:border-gray-300'
                        )}>
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="shipping"
                              checked={shippingMethod === 'standard'}
                              onChange={() => setShippingMethod('standard')}
                              className="w-4 h-4 text-pisarte-red"
                            />
                            <div>
                              <p className="font-medium">Envío Estándar</p>
                              <p className="text-sm text-gray-500">3-5 días hábiles</p>
                            </div>
                          </div>
                          <span className="font-medium">
                            {cart.subtotal >= 999 ? 'Gratis' : formatPrice(150)}
                          </span>
                        </label>
                        
                        <label className={cn(
                          'flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-colors',
                          shippingMethod === 'express'
                            ? 'border-pisarte-red bg-red-50'
                            : 'border-gray-200 hover:border-gray-300'
                        )}>
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="shipping"
                              checked={shippingMethod === 'express'}
                              onChange={() => setShippingMethod('express')}
                              className="w-4 h-4 text-pisarte-red"
                            />
                            <div>
                              <p className="font-medium">Envío Express</p>
                              <p className="text-sm text-gray-500">1-2 días hábiles</p>
                            </div>
                          </div>
                          <span className="font-medium">{formatPrice(199)}</span>
                        </label>
                      </div>
                    </div>
                    
                    <button type="submit" className="btn-pisarte-primary w-full">
                      Continuar al Pago
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </motion.div>
              )}
              
              {currentStep === 'payment' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl p-6 md:p-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Enviar a</p>
                      <p className="font-medium">{shippingInfo.address}, {shippingInfo.city}</p>
                    </div>
                    <button
                      onClick={() => setCurrentStep('shipping')}
                      className="ml-auto text-sm text-pisarte-red hover:underline"
                    >
                      Cambiar
                    </button>
                  </div>
                  
                  <h2 className="text-2xl font-semibold mb-6">Información de Pago</h2>
                  
                  <form onSubmit={handlePaymentSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Número de tarjeta</label>
                      <div className="relative">
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          required
                          maxLength={19}
                          value={paymentInfo.cardNumber}
                          onChange={(e) => setPaymentInfo({ 
                            ...paymentInfo, 
                            cardNumber: e.target.value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ') 
                          })}
                          className="input-pisarte pl-12"
                          placeholder="0000 0000 0000 0000"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Nombre en la tarjeta</label>
                      <input
                        type="text"
                        required
                        value={paymentInfo.cardName}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, cardName: e.target.value })}
                        className="input-pisarte"
                        placeholder="JUAN PÉREZ"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Fecha de expiración</label>
                        <input
                          type="text"
                          required
                          maxLength={5}
                          value={paymentInfo.expiry}
                          onChange={(e) => setPaymentInfo({ 
                            ...paymentInfo, 
                            expiry: e.target.value.replace(/\D/g, '').replace(/(\d{2})(?=\d)/, '$1/') 
                          })}
                          className="input-pisarte"
                          placeholder="MM/AA"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">CVV</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            required
                            maxLength={4}
                            value={paymentInfo.cvv}
                            onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value.replace(/\D/g, '') })}
                            className="input-pisarte pl-12"
                            placeholder="123"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 p-4 bg-gray-50 rounded-xl">
                      <Lock className="w-5 h-5 text-green-600" />
                      <p className="text-sm text-gray-600">
                        Tu información de pago está segura con encriptación SSL
                      </p>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="btn-pisarte-primary w-full disabled:opacity-50"
                    >
                      {isProcessing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Procesando...
                        </>
                      ) : (
                        <>
                          Pagar {formatPrice(finalTotal)}
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
              
              {currentStep === 'confirmation' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl p-8 md:p-12 text-center"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-green-600" />
                  </div>
                  
                  <h2 className="text-3xl font-display font-bold mb-4">
                    ¡Gracias por tu compra!
                  </h2>
                  
                  <p className="text-gray-600 mb-6">
                    Tu orden ha sido confirmada y está siendo procesada.
                  </p>
                  
                  <div className="bg-gray-50 rounded-xl p-6 mb-8">
                    <p className="text-sm text-gray-500 mb-2">Número de orden</p>
                    <p className="text-2xl font-mono font-bold text-pisarte-black">
                      {orderNumber}
                    </p>
                  </div>
                  
                  <p className="text-sm text-gray-500 mb-8">
                    Hemos enviado un correo de confirmación a {shippingInfo.email}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={() => navigate('/cuenta/pedidos')}
                      className="btn-pisarte-primary"
                    >
                      Ver mis pedidos
                    </button>
                    <button
                      onClick={() => navigate('/')}
                      className="btn-pisarte-outline"
                    >
                      Seguir comprando
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
            
            {/* Order Summary */}
            {currentStep !== 'confirmation' && (
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-6 sticky top-24">
                  <h3 className="text-lg font-semibold mb-6">Resumen del Pedido</h3>
                  
                  {/* Items */}
                  <div className="space-y-4 mb-6 max-h-60 overflow-auto">
                    {cart.items.map((item) => (
                      <div key={`${item.product.id}-${item.size}`} className="flex gap-4">
                        <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm line-clamp-1">{item.product.name}</p>
                          <p className="text-xs text-gray-500">
                            {item.size} / {item.color} / Cant: {item.quantity}
                          </p>
                          <p className="text-sm font-medium mt-1">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Totals */}
                  <div className="space-y-2 pt-6 border-t border-gray-100">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Subtotal</span>
                      <span>{formatPrice(cart.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Envío</span>
                      <span className={shippingCost === 0 ? 'text-green-600' : ''}>
                        {shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost)}
                      </span>
                    </div>
                    {cart.discount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Descuento</span>
                        <span className="text-pisarte-red">-{formatPrice(cart.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-lg font-semibold pt-4 border-t border-gray-100">
                      <span>Total</span>
                      <span>{formatPrice(finalTotal)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
