import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  SlidersHorizontal, 
  Grid3X3, 
  List, 
  ChevronDown, 
  X,
  Filter,
  Search
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { cn, formatPrice } from '@/lib/utils';
import { products as staticProducts } from '@/data/products';
import { toast } from 'sonner';

// API URL
const API_URL = 'http://localhost:3000/api';

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  comparePrice?: number;
  images: string[];
  category: string;
  subcategory?: string;
  brand: string;
  stock: number;
  isNew?: boolean;
  isSale?: boolean;
  isBestseller?: boolean;
  rating?: number;
  reviewCount?: number;
  sizes?: Array<{ value: string; label: string; stock: number }>;
  colors?: Array<{ name: string; hex: string; images?: string[] }>;
  material?: string;
  gender?: string;
}

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Destacados' },
  { value: 'newest', label: 'Más recientes' },
  { value: 'price-asc', label: 'Precio: menor a mayor' },
  { value: 'price-desc', label: 'Precio: mayor a menor' },
  { value: 'name-asc', label: 'Nombre: A-Z' },
  { value: 'name-desc', label: 'Nombre: Z-A' },
];

export function Catalog() {
  const { category, subcategory } = useParams<{ category?: string; subcategory?: string }>();
  
  // Estados
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  // Filtros
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);

  // Cargar productos desde API
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_URL}/products`);
      const result = await response.json();
      
      if (result.success) {
        // Combinar con productos estáticos si la API viene vacía (fallback)
        const apiProducts = result.data || [];
        const allProducts = apiProducts.length > 0 ? apiProducts : staticProducts;
        setProducts(allProducts);
      } else {
        // Fallback a productos estáticos
        setProducts(staticProducts);
        toast.error('Usando datos locales');
      }
    } catch {
      // Fallback a productos estáticos si hay error de conexión
      setProducts(staticProducts);
      toast.error('Error de conexión - usando datos locales');
    } finally {
      setIsLoading(false);
    }
  };

  // Extraer valores únicos para filtros
  const allSizes = Array.from(new Set(products.flatMap(p => p.sizes?.map(s => s.value) || []))).sort();
  const allColors = Array.from(new Set(products.flatMap(p => p.colors?.map(c => c.hex) || [])));
  const allBrands = Array.from(new Set(products.map(p => p.brand))).sort();
  const allGenders = Array.from(new Set(products.map(p => p.gender).filter(Boolean))) as string[];

  // Filtrar productos
  const filteredProducts = products.filter(product => {
    // Filtro por categoría de URL
    if (category && product.category.toLowerCase() !== category.toLowerCase()) {
      return false;
    }
    
    // Filtro por subcategoría
    if (subcategory && product.subcategory?.toLowerCase() !== subcategory.toLowerCase()) {
      return false;
    }
    
    // Filtro por búsqueda
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        product.name.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }
    
    // Filtro por precio
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }
    
    // Filtro por tallas
    if (selectedSizes.length > 0) {
      const productSizes = product.sizes?.map(s => s.value) || [];
      if (!selectedSizes.some(size => productSizes.includes(size))) {
        return false;
      }
    }
    
    // Filtro por colores
    if (selectedColors.length > 0) {
      const productColors = product.colors?.map(c => c.hex) || [];
      if (!selectedColors.some(color => productColors.includes(color))) {
        return false;
      }
    }
    
    // Filtro por marcas
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
      return false;
    }
    
    // Filtro por género
    if (selectedGenders.length > 0 && !selectedGenders.includes(product.gender || '')) {
      return false;
    }
    
    // Filtro stock
    if (inStockOnly && product.stock <= 0) {
      return false;
    }
    
    // Filtro ofertas
    if (onSaleOnly && !product.isSale) {
      return false;
    }
    
    return true;
  });

  // Ordenar productos
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'name-desc':
        return b.name.localeCompare(a.name);
      case 'newest':
        return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
      case 'featured':
      default:
        // Destacados primero, luego por rating
        if (a.isBestseller && !b.isBestseller) return -1;
        if (!a.isBestseller && b.isBestseller) return 1;
        return (b.rating || 0) - (a.rating || 0);
    }
  });

  // Limpiar filtros
  const clearFilters = () => {
    setSearchQuery('');
    setPriceRange([0, 500000]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedBrands([]);
    setSelectedGenders([]);
    setInStockOnly(false);
    setOnSaleOnly(false);
  };

  const hasActiveFilters = 
    searchQuery ||
    priceRange[0] > 0 || 
    priceRange[1] < 500000 ||
    selectedSizes.length > 0 ||
    selectedColors.length > 0 ||
    selectedBrands.length > 0 ||
    selectedGenders.length > 0 ||
    inStockOnly ||
    onSaleOnly;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-pisarte-red border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500">Cargando productos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb y título */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:text-pisarte-red">Inicio</Link>
            <span>/</span>
            {category ? (
              <>
                <Link to={`/${category}`} className="hover:text-pisarte-red capitalize">
                  {category}
                </Link>
                {subcategory && (
                  <>
                    <span>/</span>
                    <span className="capitalize">{subcategory}</span>
                  </>
                )}
              </>
            ) : (
              <span>Productos</span>
            )}
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Todos los productos'}
              </h1>
              <p className="text-gray-500 mt-1">
                {sortedProducts.length} productos encontrados
              </p>
            </div>

            {/* Búsqueda */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-pisarte-red focus:ring-2 focus:ring-pisarte-red/20 outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar de filtros - Desktop */}
          <aside className={cn(
            "w-72 flex-shrink-0 space-y-6",
            "hidden lg:block"
          )}>
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-lg flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filtros
              </h2>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-pisarte-red hover:underline"
                >
                  Limpiar
                </button>
              )}
            </div>

            {/* Filtro de precio */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold mb-4">Rango de precio</h3>
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={500000}
                step={10000}
                className="mb-4"
              />
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{formatPrice(priceRange[0])}</span>
                <span className="font-medium">{formatPrice(priceRange[1])}</span>
              </div>
            </div>

            {/* Filtro de marcas */}
            {allBrands.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold mb-4">Marcas</h3>
                <div className="space-y-3">
                  {allBrands.map(brand => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer">
                      <Checkbox
                        checked={selectedBrands.includes(brand)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedBrands([...selectedBrands, brand]);
                          } else {
                            setSelectedBrands(selectedBrands.filter(b => b !== brand));
                          }
                        }}
                      />
                      <span className="text-sm">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Filtro de tallas */}
            {allSizes.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold mb-4">Tallas</h3>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map(size => (
                    <button
                      key={size}
                      onClick={() => {
                        if (selectedSizes.includes(size)) {
                          setSelectedSizes(selectedSizes.filter(s => s !== size));
                        } else {
                          setSelectedSizes([...selectedSizes, size]);
                        }
                      }}
                      className={cn(
                        'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                        selectedSizes.includes(size)
                          ? 'bg-pisarte-red text-white'
                          : 'bg-gray-100 hover:bg-gray-200'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Filtro de colores */}
            {allColors.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold mb-4">Colores</h3>
                <div className="flex flex-wrap gap-2">
                  {allColors.map(color => (
                    <button
                      key={color}
                      onClick={() => {
                        if (selectedColors.includes(color)) {
                          setSelectedColors(selectedColors.filter(c => c !== color));
                        } else {
                          setSelectedColors([...selectedColors, color]);
                        }
                      }}
                      className={cn(
                        'w-8 h-8 rounded-full border-2 transition-all',
                        selectedColors.includes(color)
                          ? 'border-pisarte-red scale-110'
                          : 'border-transparent hover:scale-105'
                      )}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Otros filtros */}
            <div className="bg-white rounded-xl p-6 shadow-sm space-y-3">
              <h3 className="font-semibold mb-4">Disponibilidad</h3>
              <label className="flex items-center gap-3 cursor-pointer">
                <Checkbox
                  checked={inStockOnly}
                  onCheckedChange={(checked) => setInStockOnly(checked as boolean)}
                />
                <span className="text-sm">En stock</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <Checkbox
                  checked={onSaleOnly}
                  onCheckedChange={(checked) => setOnSaleOnly(checked as boolean)}
                />
                <span className="text-sm">En oferta</span>
              </label>
            </div>
          </aside>

          {/* Contenido principal */}
          <div className="flex-1">
            {/* Barra de herramientas */}
            <div className="bg-white rounded-xl p-4 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setShowMobileFilters(true)}
                >
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  Filtros
                </Button>
                
                {hasActiveFilters && (
                  <span className="text-sm text-gray-500">
                    {filteredProducts.length} de {products.length} productos
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                {/* Ordenamiento */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="appearance-none px-4 py-2 pr-10 border border-gray-200 rounded-lg bg-white hover:border-gray-300 focus:border-pisarte-red focus:ring-2 focus:ring-pisarte-red/20 outline-none text-sm"
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                {/* Vista */}
                <div className="flex border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={cn(
                      'p-2 transition-colors',
                      viewMode === 'grid' ? 'bg-pisarte-red text-white' : 'hover:bg-gray-50'
                    )}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={cn(
                      'p-2 transition-colors',
                      viewMode === 'list' ? 'bg-pisarte-red text-white' : 'hover:bg-gray-50'
                    )}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Grid de productos */}
            {sortedProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl">
                <p className="text-gray-500 text-lg mb-4">No se encontraron productos</p>
                {hasActiveFilters && (
                  <Button onClick={clearFilters} variant="outline">
                    Limpiar filtros
                  </Button>
                )}
              </div>
            ) : (
              <div className={cn(
                'grid gap-6',
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                  : 'grid-cols-1'
              )}>
                {sortedProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard 
                      product={product}
                      viewMode={viewMode}
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filters drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowMobileFilters(false)}
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="absolute left-0 top-0 bottom-0 w-80 bg-white overflow-y-auto"
          >
            <div className="p-4 border-b flex items-center justify-between">
              <h2 className="font-semibold">Filtros</h2>
              <button onClick={() => setShowMobileFilters(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Mismos filtros que desktop... */}
          </motion.div>
        </div>
      )}
    </div>
  );
}