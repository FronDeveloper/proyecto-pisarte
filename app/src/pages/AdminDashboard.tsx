import { useState, useEffect } from 'react';
import { Link, useNavigate, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  TrendingUp,
  DollarSign,
  AlertCircle,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAuthStore } from '@/store';
import { cn, formatPrice } from '@/lib/utils';
import { toast } from 'sonner';
import { AdminProductForm } from './AdminProductForm';

// API URL
const API_URL = 'http://localhost:3000/api';

// Tipo Product simplificado para el admin
interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  price: number;
  comparePrice?: number;
  stock: number;
  category: string;
  brand: string;
  images: string[];
  isNew?: boolean;
  isSale?: boolean;
}

// Admin Components
function AdminOverview() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStock: 0,
    totalOrders: 156,
    totalCustomers: 1234,
    todaySales: 24580
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const result = await response.json();
      
      if (result.success) {
        const productsData = result.data;
        setProducts(productsData);
        setStats({
          totalProducts: productsData.length,
          lowStock: productsData.filter((p: AdminProduct) => p.stock < 10).length,
          totalOrders: 156,
          totalCustomers: 1234,
          todaySales: 24580
        });
      }
    } catch (error) {
      console.error('Error cargando dashboard:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const recentOrders = [
    { id: 'PS-001', customer: 'Juan Pérez', total: 2899, status: 'pending', date: '2024-01-15' },
    { id: 'PS-002', customer: 'María García', total: 4599, status: 'processing', date: '2024-01-15' },
    { id: 'PS-003', customer: 'Carlos López', total: 1899, status: 'shipped', date: '2024-01-14' },
    { id: 'PS-004', customer: 'Ana Martínez', total: 5299, status: 'delivered', date: '2024-01-14' },
    { id: 'PS-005', customer: 'Pedro Sánchez', total: 3299, status: 'pending', date: '2024-01-13' },
  ];

  const lowStockProducts = products.filter(p => p.stock < 20).slice(0, 5);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-pisarte-red border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-pisarte-red/10 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-pisarte-red" />
            </div>
            <div className="flex items-center gap-1 text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4" />
              +12%
            </div>
          </div>
          <p className="text-2xl font-bold">${stats.todaySales.toLocaleString()}</p>
          <p className="text-sm text-gray-500">Ventas Hoy</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-pisarte-red/10 rounded-xl flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-pisarte-red" />
            </div>
            <div className="flex items-center gap-1 text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4" />
              +8%
            </div>
          </div>
          <p className="text-2xl font-bold">{stats.totalOrders}</p>
          <p className="text-sm text-gray-500">Pedidos</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-pisarte-red/10 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-pisarte-red" />
            </div>
            <div className="flex items-center gap-1 text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4" />
              +3
            </div>
          </div>
          <p className="text-2xl font-bold">{stats.totalProducts}</p>
          <p className="text-sm text-gray-500">Productos</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-pisarte-red/10 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-pisarte-red" />
            </div>
            <div className="flex items-center gap-1 text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4" />
              +5%
            </div>
          </div>
          <p className="text-2xl font-bold">{stats.totalCustomers}</p>
          <p className="text-sm text-gray-500">Clientes</p>
        </motion.div>
      </div>

      {/* Charts & Tables */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold">Pedidos Recientes</h3>
            <Link to="/admin/pedidos" className="text-sm text-pisarte-red hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Orden</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">{order.id}</td>
                    <td className="px-6 py-4">{order.customer}</td>
                    <td className="px-6 py-4">{formatPrice(order.total)}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        'px-2 py-1 rounded-full text-xs font-medium',
                        order.status === 'pending' && 'bg-yellow-100 text-yellow-700',
                        order.status === 'processing' && 'bg-blue-100 text-blue-700',
                        order.status === 'shipped' && 'bg-purple-100 text-purple-700',
                        order.status === 'delivered' && 'bg-green-100 text-green-700',
                      )}>
                        {order.status === 'pending' && 'Pendiente'}
                        {order.status === 'processing' && 'Procesando'}
                        {order.status === 'shipped' && 'Enviado'}
                        {order.status === 'delivered' && 'Entregado'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-pisarte-red" />
              <h3 className="font-semibold">Stock Bajo ({stats.lowStock})</h3>
            </div>
            <Link to="/admin/productos" className="text-sm text-pisarte-red hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {lowStockProducts.length === 0 ? (
              <p className="p-6 text-gray-500 text-center">No hay productos con stock bajo</p>
            ) : (
              lowStockProducts.map((product) => (
                <div key={product.id} className="p-4 flex items-center gap-4 hover:bg-gray-50">
                  <img
                    src={product.images[0] || 'https://via.placeholder.com/48?text=No+Img'}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{product.name}</p>
                    <p className="text-sm text-gray-500">{product.brand}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      'font-medium',
                      product.stock < 10 ? 'text-pisarte-red' : 'text-yellow-600'
                    )}>
                      {product.stock} unidades
                    </p>
                    <Link
                      to={`/admin/productos/${product.id}`}
                      className="text-sm text-pisarte-red hover:underline"
                    >
                      Reabastecer
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminProducts() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Cargar productos desde la API
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_URL}/products`);
      const result = await response.json();
      
      if (result.success) {
        setProducts(result.data);
      } else {
        toast.error('Error al cargar productos');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error de conexión con el servidor');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = async (productId: string) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;

    try {
      const response = await fetch(`${API_URL}/products/${productId}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      
      if (result.success) {
        toast.success('Producto eliminado correctamente');
        loadProducts(); // Recargar lista
      } else {
        toast.error(result.error || 'Error al eliminar');
      }
    } catch {
      toast.error('Error de conexión');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-pisarte-red border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold">Productos ({products.length})</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-pisarte pl-10"
            />
          </div>
          <Link
            to="/admin/productos/nuevo"
            className="btn-pisarte-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Nuevo Producto
          </Link>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Producto</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">SKU</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Precio</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images[0] || 'https://via.placeholder.com/40?text=No+Img'}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{product.sku}</td>
                  <td className="px-6 py-4">
                    <div>
                      <span className="font-medium">{formatPrice(product.price)}</span>
                      {product.comparePrice && (
                        <span className="text-sm text-gray-400 line-through ml-2">
                          {formatPrice(product.comparePrice)}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      'font-medium',
                      product.stock < 10 ? 'text-pisarte-red' : product.stock < 20 ? 'text-yellow-600' : 'text-green-600'
                    )}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      'px-2 py-1 rounded-full text-xs font-medium',
                      product.isNew && 'bg-green-100 text-green-700',
                      product.isSale && 'bg-pisarte-red/10 text-pisarte-red',
                      !product.isNew && !product.isSale && 'bg-gray-100 text-gray-700'
                    )}>
                      {product.isNew && 'Nuevo'}
                      {product.isSale && 'Oferta'}
                      {!product.isNew && !product.isSale && 'Activo'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/producto/${product.slug}`}
                        className="p-2 text-gray-400 hover:text-pisarte-black transition-colors"
                        title="Ver"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/admin/productos/${product.id}`}
                        className="p-2 text-gray-400 hover:text-pisarte-red transition-colors"
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 text-gray-400 hover:text-pisarte-red transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Mostrando {filteredProducts.length} de {products.length} productos
          </p>
          <div className="flex gap-2">
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Admin Dashboard Component
export function AdminDashboard() {
  const navigate = useNavigate();
  const { logout, isAdmin } = useAuthStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Redirect if not admin
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Acceso Denegado</h1>
          <p className="text-gray-500 mb-6">No tienes permisos para acceder al panel de administración.</p>
          <Link to="/" className="btn-pisarte-primary">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
    { icon: Package, label: 'Productos', href: '/admin/productos' },
    { icon: ShoppingCart, label: 'Pedidos', href: '/admin/pedidos' },
    { icon: Users, label: 'Clientes', href: '/admin/clientes' },
    { icon: BarChart3, label: 'Reportes', href: '/admin/reportes' },
    { icon: Settings, label: 'Configuración', href: '/admin/configuracion' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:sticky top-0 left-0 h-screen w-64 bg-pisarte-black text-white z-50 transition-transform lg:translate-x-0',
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="p-6">
          <Link to="/" className="inline-block mb-8">
            <span className="text-2xl font-display font-bold">
              PIS<span className="text-pisarte-red">ARTE</span>
            </span>
            <span className="block text-xs text-gray-400 mt-1">Panel de Administración</span>
          </Link>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                onClick={() => setIsSidebarOpen(false)}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors w-full"
          >
            <LogOut className="w-5 h-5" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-h-screen">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4">
              <Link to="/" className="text-sm text-gray-500 hover:text-pisarte-red">
                Ver tienda
              </Link>
              <div className="w-10 h-10 bg-pisarte-red rounded-full flex items-center justify-center text-white font-medium">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/productos" element={<AdminProducts />} />
            <Route path="/productos/nuevo" element={<AdminProductForm />} />
            <Route path="/productos/:id" element={<AdminProductForm />} />
            <Route path="/pedidos" element={<div className="text-center py-20 text-gray-500">Pedidos - En desarrollo</div>} />
            <Route path="/clientes" element={<div className="text-center py-20 text-gray-500">Clientes - En desarrollo</div>} />
            <Route path="/reportes" element={<div className="text-center py-20 text-gray-500">Reportes - En desarrollo</div>} />
            <Route path="/configuracion" element={<div className="text-center py-20 text-gray-500">Configuración - En desarrollo</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}