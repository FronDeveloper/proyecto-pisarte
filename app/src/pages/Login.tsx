import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/store';

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // CORREGIDO: Login con credenciales de demo
    if (email === 'demo@pisarte.com' && password === 'demo123') {
      login({
        id: '1',
        email: 'demo@pisarte.com',
        firstName: 'Juan',
        lastName: 'Pérez',
        phone: '55 1234 5678',
        role: 'customer',
        addresses: [],
        wishlist: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      navigate(from);
    } else if (email === 'admin@pisarte.com' && password === 'admin123') {
      login({
        id: '2',
        email: 'admin@pisarte.com',
        firstName: 'Admin',
        lastName: 'Pisarte',
        phone: '',
        role: 'admin',
        addresses: [],
        wishlist: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      navigate('/admin');
    } else {
      setError('Credenciales inválidas. Intenta con demo@pisarte.com / demo123 o admin@pisarte.com / admin123');
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <span className="text-4xl font-display font-bold">
              PIS<span className="text-pisarte-red">ARTE</span>
            </span>
          </Link>
          <p className="text-gray-500 mt-2">Inicia sesión para continuar</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-pisarte p-8">
          <h1 className="text-2xl font-semibold mb-6">Bienvenido de vuelta</h1>

          {error && (
            <div className="bg-red-50 border border-red-200 text-pisarte-red px-4 py-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">Correo electrónico</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-pisarte pl-12"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-pisarte pl-12 pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-pisarte-red" />
                <span className="text-sm text-gray-600">Recordarme</span>
              </label>
              <Link to="/recuperar-password" className="text-sm text-pisarte-red hover:underline">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-pisarte-primary w-full disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Iniciar Sesión
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              ¿No tienes cuenta?{' '}
              <Link to="/registro" className="text-pisarte-red font-medium hover:underline">
                Crear cuenta
              </Link>
            </p>
          </div>

          {/* Demo credentials */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg text-sm space-y-2">
            <p className="font-medium text-gray-700 mb-2">Credenciales de demo:</p>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Cliente:</span>
              <code className="bg-white px-2 py-1 rounded text-xs">demo@pisarte.com / demo123</code>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Admin:</span>
              <code className="bg-white px-2 py-1 rounded text-xs">admin@pisarte.com / admin123</code>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}