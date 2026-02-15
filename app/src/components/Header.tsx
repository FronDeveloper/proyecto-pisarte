import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  User,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  LogOut,
  Settings,
  Package,
} from 'lucide-react';
import { useCartStore, useAuthStore, useWishlistStore, useUIStore } from '@/store';
import { megaMenuData } from '@/data/navigation';
import { cn } from '@/lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const headerRef = useRef<HTMLElement>(null);
  const megaMenuTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  const { cart } = useCartStore();
  const { setCartOpen } = useUIStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const { items: wishlistItems } = useWishlistStore();
  
  const cartItemsCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    setActiveMegaMenu(null);
    setIsSearchOpen(false);
  }, [location]);
  
  const handleMegaMenuEnter = (menu: string) => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
    }
    setActiveMegaMenu(menu);
  };
  
  const handleMegaMenuLeave = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 150);
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/buscar?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };
  
  const handleLogout = () => {
    logout();
    setIsAccountOpen(false);
    navigate('/');
  };
  
  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'header-glass py-3 shadow-sm'
            : 'bg-transparent py-5'
        )}
      >
        <div className="container-pisarte">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 -ml-2"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
            
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <span className={cn(
                'text-2xl md:text-3xl font-display font-bold tracking-tight transition-colors',
                isScrolled ? 'text-pisarte-black' : 'text-pisarte-black'
              )}>
                PIS<span className="text-pisarte-red">ARTE</span>
              </span>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {megaMenuData.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleMegaMenuEnter(item.label)}
                  onMouseLeave={handleMegaMenuLeave}
                >
                  <Link
                    to={item.href}
                    className={cn(
                      'flex items-center gap-1 py-2 text-sm font-medium transition-colors hover:text-pisarte-red',
                      isScrolled ? 'text-pisarte-black' : 'text-pisarte-black',
                      activeMegaMenu === item.label && 'text-pisarte-red'
                    )}
                  >
                    {item.label}
                    {item.megaMenu && (
                      <ChevronDown className={cn(
                        'w-4 h-4 transition-transform',
                        activeMegaMenu === item.label && 'rotate-180'
                      )} />
                    )}
                  </Link>
                </div>
              ))}
            </nav>
            
            {/* Actions */}
            <div className="flex items-center gap-2 md:gap-4">
              {/* Search */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className={cn(
                  'p-2 rounded-full transition-colors hover:bg-gray-100',
                  isScrolled ? 'text-pisarte-black' : 'text-pisarte-black'
                )}
              >
                <Search className="w-5 h-5" />
              </button>
              
              {/* Account */}
              <div className="relative hidden md:block">
                <button
                  onClick={() => setIsAccountOpen(!isAccountOpen)}
                  className={cn(
                    'p-2 rounded-full transition-colors hover:bg-gray-100',
                    isScrolled ? 'text-pisarte-black' : 'text-pisarte-black'
                  )}
                >
                  <User className="w-5 h-5" />
                </button>
                
                <AnimatePresence>
                  {isAccountOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-pisarte-lg border border-gray-100 overflow-hidden"
                    >
                      {isAuthenticated ? (
                        <div className="py-2">
                          <div className="px-4 py-3 border-b border-gray-100">
                            <p className="font-medium text-sm">{user?.firstName} {user?.lastName}</p>
                            <p className="text-xs text-gray-500">{user?.email}</p>
                          </div>
                          <Link
                            to="/cuenta"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50"
                            onClick={() => setIsAccountOpen(false)}
                          >
                            <User className="w-4 h-4" />
                            Mi Cuenta
                          </Link>
                          <Link
                            to="/cuenta/pedidos"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50"
                            onClick={() => setIsAccountOpen(false)}
                          >
                            <Package className="w-4 h-4" />
                            Mis Pedidos
                          </Link>
                          <Link
                            to="/cuenta/deseos"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50"
                            onClick={() => setIsAccountOpen(false)}
                          >
                            <Heart className="w-4 h-4" />
                            Lista de Deseos
                          </Link>
                          <Link
                            to="/cuenta/configuracion"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50"
                            onClick={() => setIsAccountOpen(false)}
                          >
                            <Settings className="w-4 h-4" />
                            Configuración
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-pisarte-red hover:bg-red-50 w-full"
                          >
                            <LogOut className="w-4 h-4" />
                            Cerrar Sesión
                          </button>
                        </div>
                      ) : (
                        <div className="py-2">
                          <Link
                            to="/login"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50"
                            onClick={() => setIsAccountOpen(false)}
                          >
                            <User className="w-4 h-4" />
                            Iniciar Sesión
                          </Link>
                          <Link
                            to="/registro"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50"
                            onClick={() => setIsAccountOpen(false)}
                          >
                            <ArrowRight className="w-4 h-4" />
                            Crear Cuenta
                          </Link>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {/* Wishlist */}
              <Link
                to="/deseos"
                className={cn(
                  'hidden md:flex p-2 rounded-full transition-colors hover:bg-gray-100 relative',
                  isScrolled ? 'text-pisarte-black' : 'text-pisarte-black'
                )}
              >
                <Heart className="w-5 h-5" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-pisarte-red text-white text-xs rounded-full flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>
              
              {/* Cart */}
              <button
                onClick={() => setCartOpen(true)}
                className={cn(
                  'p-2 rounded-full transition-colors hover:bg-gray-100 relative',
                  isScrolled ? 'text-pisarte-black' : 'text-pisarte-black'
                )}
              >
                <ShoppingBag className="w-5 h-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-pisarte-red text-white text-xs rounded-full flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mega Menu */}
        <AnimatePresence>
          {activeMegaMenu && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 bg-white shadow-pisarte-lg border-t border-gray-100"
              onMouseEnter={() => handleMegaMenuEnter(activeMegaMenu)}
              onMouseLeave={handleMegaMenuLeave}
            >
              <div className="container-pisarte py-8">
                {megaMenuData.find(item => item.label === activeMegaMenu)?.megaMenu && (
                  <div className="grid grid-cols-3 gap-8">
                    {megaMenuData
                      .find(item => item.label === activeMegaMenu)
                      ?.megaMenu?.map((column, idx) => (
                        <div key={idx}>
                          <h3 className="font-semibold text-pisarte-black mb-4 text-sm uppercase tracking-wider">
                            {column.title}
                          </h3>
                          <ul className="space-y-3">
                            {column.items.map((item, itemIdx) => (
                              <li key={itemIdx}>
                                <Link
                                  to={item.href}
                                  className="text-gray-600 hover:text-pisarte-red transition-colors text-sm"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                  </div>
                )}
                
                {megaMenuData.find(item => item.label === activeMegaMenu)?.children && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {megaMenuData
                      .find(item => item.label === activeMegaMenu)
                      ?.children?.map((item, idx) => (
                        <Link
                          key={idx}
                          to={item.href}
                          className="p-4 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-medium text-pisarte-black">{item.label}</span>
                          {item.description && (
                            <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                          )}
                        </Link>
                      ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      
      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white"
          >
            <div className="container-pisarte py-6">
              <div className="flex items-center justify-between mb-8">
                <span className="text-xl font-display font-bold">
                  PIS<span className="text-pisarte-red">ARTE</span>
                </span>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar productos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-14 pr-4 py-4 text-xl border-2 border-gray-200 rounded-xl focus:border-pisarte-red focus:outline-none"
                    autoFocus
                  />
                </div>
                
                <div className="mt-8">
                  <p className="text-sm text-gray-500 mb-4">Búsquedas populares</p>
                  <div className="flex flex-wrap gap-2">
                    {['Nike Air Max', 'Tacones', 'Botas Chelsea', 'Adidas Ultraboost', 'Mocasines'].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setSearchQuery(term);
                          navigate(`/buscar?q=${encodeURIComponent(term)}`);
                          setIsSearchOpen(false);
                        }}
                        className="px-4 py-2 bg-gray-100 rounded-full text-sm hover:bg-gray-200 transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
