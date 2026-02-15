import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Upload, X, Plus, Save } from 'lucide-react';
import { products as initialProducts } from '@/data/products';
import { cn, formatPrice, slugify } from '@/lib/utils';
import { toast } from 'sonner';
import type { Product, Size, Color } from '@/types';

// API URL - Ajusta según tu backend
const API_URL = 'http://localhost:3000/api';

// Tipos para el formulario
interface ProductFormData {
  id?: string;
  name: string;
  description: string;
  price: number;
  comparePrice: number;
  stock: number;
  category: string;
  brand: string;
  sku: string;
  isNew: boolean;
  isSale: boolean;
  isActive: boolean;
  slug: string;
}

const CATEGORIES = ['Hombre', 'Mujer', 'Niños', 'Accesorios'];
const BRANDS = ['Nike', 'Adidas', 'Puma', 'Reebok', 'New Balance', 'Vans', 'Converse'];
const AVAILABLE_SIZES = ['22', '22.5', '23', '23.5', '24', '24.5', '25', '25.5', '26', '26.5', '27', '27.5', '28', '29', '30'];
const AVAILABLE_COLORS: { name: string; hex: string }[] = [
  { name: 'Negro', hex: '#000000' },
  { name: 'Blanco', hex: '#FFFFFF' },
  { name: 'Rojo', hex: '#E53E3E' },
  { name: 'Azul', hex: '#3182CE' },
  { name: 'Verde', hex: '#38A169' },
  { name: 'Gris', hex: '#718096' },
  { name: 'Beige', hex: '#D69E2E' },
];

export function AdminProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);
  
  const [isLoading, setIsLoading] = useState(false);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    description: '',
    price: 0,
    comparePrice: 0,
    stock: 0,
    category: 'Hombre',
    brand: 'Nike',
    sku: '',
    isNew: false,
    isSale: false,
    isActive: true,
    slug: '',
  });

  // Estados para tallas y colores seleccionados
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  // Cargar producto si estamos editando
  useEffect(() => {
    if (isEditing && id) {
      const product = initialProducts.find(p => p.id === id);
      if (product) {
        // Extraer valores de sizes y colors (que son objetos)
        const sizeValues = product.sizes ? product.sizes.map((s: Size) => s.value) : [];
        const colorHexes = product.colors ? product.colors.map((c: Color) => c.hex) : [];
        
        setFormData({
          id: product.id,
          name: product.name,
          description: product.description || '',
          price: product.price,
          comparePrice: product.comparePrice || 0,
          stock: product.stock,
          category: product.category,
          brand: product.brand,
          sku: product.sku,
          isNew: product.isNew || false,
          isSale: product.isSale || false,
          isActive: true,
          slug: product.slug,
        });
        
        setSelectedSizes(sizeValues);
        setSelectedColors(colorHexes);
        
        // Cargar imágenes existentes como previews
        if (product.images && product.images.length > 0) {
          setImagePreviews(product.images);
        }
      } else {
        toast.error('Producto no encontrado');
        navigate('/admin/productos');
      }
    }
  }, [id, isEditing, navigate]);

  const handleChange = <K extends keyof ProductFormData>(field: K, value: ProductFormData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    // Validar cantidad máxima (5 imágenes)
    if (imageFiles.length + files.length > 5) {
      toast.error('Máximo 5 imágenes permitidas');
      return;
    }
    
    files.forEach(file => {
      // Validar tamaño (5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`La imagen ${file.name} es muy grande (máx 5MB)`);
        return;
      }
      
      // Crear preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
    
    setImageFiles(prev => [...prev, ...files]);
  };

  const removeImage = (index: number) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const toggleColor = (colorHex: string) => {
    setSelectedColors(prev => 
      prev.includes(colorHex)
        ? prev.filter(c => c !== colorHex)
        : [...prev, colorHex]
    );
  };

  const generateSKU = () => {
    const prefix = formData.brand.substring(0, 3).toUpperCase();
    const category = formData.category.substring(0, 3).toUpperCase();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}-${category}-${random}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validaciones
      if (!formData.name || formData.price <= 0 || !formData.sku) {
        toast.error('Por favor completa los campos requeridos correctamente');
        setIsLoading(false);
        return;
      }

      if (imageFiles.length === 0 && imagePreviews.length === 0) {
        toast.error('Agrega al menos una imagen del producto');
        setIsLoading(false);
        return;
      }

      // Crear FormData para enviar al backend
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('price', formData.price.toString());
      formDataToSend.append('comparePrice', formData.comparePrice.toString());
      formDataToSend.append('category', formData.category);
      formDataToSend.append('brand', formData.brand);
      formDataToSend.append('sku', formData.sku);
      formDataToSend.append('stock', formData.stock.toString());
      formDataToSend.append('sizes', JSON.stringify(selectedSizes));
      formDataToSend.append('colors', JSON.stringify(selectedColors));
      formDataToSend.append('isNew', formData.isNew.toString());
      formDataToSend.append('isSale', formData.isSale.toString());
      formDataToSend.append('material', 'Sintético');

      // Agregar archivos de imágenes
      imageFiles.forEach(file => {
        formDataToSend.append('images', file);
      });

      // Enviar al backend
      const url = isEditing 
        ? `${API_URL}/products/${id}`
        : `${API_URL}/products`;
      
      const method = isEditing ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        body: formDataToSend,
        // No incluir Content-Type, el navegador lo establece automáticamente con el boundary correcto
      });

      const result = await response.json();

      if (result.success) {
        toast.success(isEditing ? 'Producto actualizado correctamente' : 'Producto creado exitosamente');
        window.location.reload();
        navigate('/admin/productos');
      } else {
        toast.error(result.error || 'Error al guardar el producto');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error de conexión con el servidor. Verifica que el backend esté corriendo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto"
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate('/admin/productos')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-semibold">
            {isEditing ? 'Editar Producto' : 'Nuevo Producto'}
          </h1>
          <p className="text-gray-500 text-sm">
            {isEditing ? 'Actualiza la información del producto' : 'Completa los datos para crear un nuevo producto'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Columna principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Información básica */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold mb-4 text-lg">Información Básica</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nombre del producto *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-pisarte-red focus:ring-2 focus:ring-pisarte-red/20 outline-none transition-all"
                    placeholder="Ej: Tennis Urban Pro"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Descripción</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-pisarte-red focus:ring-2 focus:ring-pisarte-red/20 outline-none transition-all h-32 resize-none"
                    placeholder="Describe el producto..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Categoría *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => handleChange('category', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-pisarte-red focus:ring-2 focus:ring-pisarte-red/20 outline-none transition-all bg-white"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Marca *</label>
                    <select
                      value={formData.brand}
                      onChange={(e) => handleChange('brand', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-pisarte-red focus:ring-2 focus:ring-pisarte-red/20 outline-none transition-all bg-white"
                    >
                      {BRANDS.map(brand => (
                        <option key={brand} value={brand}>{brand}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">SKU *</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.sku}
                      onChange={(e) => handleChange('sku', e.target.value)}
                      className="flex-1 px-4 py-3 rounded-lg border border-gray-200 focus:border-pisarte-red focus:ring-2 focus:ring-pisarte-red/20 outline-none transition-all"
                      placeholder="Ej: NIK-HOM-0001"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => handleChange('sku', generateSKU())}
                      className="px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors"
                    >
                      Generar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Precios */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold mb-4 text-lg">Precios</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Precio de venta *</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                    <input
                      type="number"
                      value={formData.price || ''}
                      onChange={(e) => handleChange('price', parseFloat(e.target.value) || 0)}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-pisarte-red focus:ring-2 focus:ring-pisarte-red/20 outline-none transition-all"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Precio comparación (opcional)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                    <input
                      type="number"
                      value={formData.comparePrice || ''}
                      onChange={(e) => handleChange('comparePrice', parseFloat(e.target.value) || 0)}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-pisarte-red focus:ring-2 focus:ring-pisarte-red/20 outline-none transition-all"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Precio tachado para mostrar descuento</p>
                </div>
              </div>
            </div>

            {/* Imágenes - NUEVO: Carga local de archivos */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold mb-4 text-lg">Imágenes del Producto</h2>
              
              {/* Input de archivos oculto */}
              <input
                type="file"
                id="image-input"
                multiple
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileSelect}
                className="hidden"
              />
              
              {/* Botón para agregar imágenes */}
              <label
                htmlFor="image-input"
                className="w-full py-3 border-2 border-dashed border-gray-200 rounded-lg hover:border-pisarte-red hover:text-pisarte-red transition-colors flex items-center justify-center gap-2 text-sm text-gray-600 font-medium cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                Seleccionar imágenes de tu computadora
              </label>
              
              {/* Previews de imágenes */}
              {imagePreviews.length > 0 && (
                <div className="grid grid-cols-4 gap-3 mt-4">
                  {imagePreviews.map((preview, idx) => (
                    <div key={idx} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 border border-gray-200 group">
                      <img 
                        src={preview} 
                        alt={`Preview ${idx + 1}`} 
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              
              <p className="text-xs text-gray-500 mt-2">
                Formatos: JPG, PNG, WebP. Máximo 5MB por imagen. Máximo 5 imágenes.
              </p>
            </div>

            {/* Variantes */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold mb-4 text-lg">Variantes</h2>
              
              {/* Tallas */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Tallas disponibles</label>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_SIZES.map(size => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      className={cn(
                        'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                        selectedSizes.includes(size)
                          ? 'bg-pisarte-red text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colores */}
              <div>
                <label className="block text-sm font-medium mb-3">Colores disponibles</label>
                <div className="flex flex-wrap gap-3">
                  {AVAILABLE_COLORS.map(color => (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() => toggleColor(color.hex)}
                      className={cn(
                        'w-10 h-10 rounded-full border-2 transition-all shadow-sm',
                        selectedColors.includes(color.hex)
                          ? 'border-pisarte-red scale-110 ring-2 ring-pisarte-red/30'
                          : 'border-gray-200 hover:border-gray-300'
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColors.includes(color.hex) && (
                        <span className={cn(
                          'flex items-center justify-center h-full text-sm font-bold',
                          color.hex === '#FFFFFF' || color.hex === '#D69E2E' ? 'text-gray-800' : 'text-white'
                        )}>
                          ✓
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Columna lateral */}
          <div className="space-y-6">
            {/* Estado */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold mb-4 text-lg">Estado</h2>
              <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => handleChange('isActive', e.target.checked)}
                    className="w-5 h-5 rounded border-gray-300 text-pisarte-red focus:ring-pisarte-red"
                  />
                  <span className="text-sm group-hover:text-pisarte-red transition-colors">Producto activo</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formData.isNew}
                    onChange={(e) => handleChange('isNew', e.target.checked)}
                    className="w-5 h-5 rounded border-gray-300 text-pisarte-red focus:ring-pisarte-red"
                  />
                  <span className="text-sm group-hover:text-pisarte-red transition-colors">Marcar como nuevo</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formData.isSale}
                    onChange={(e) => handleChange('isSale', e.target.checked)}
                    className="w-5 h-5 rounded border-gray-300 text-pisarte-red focus:ring-pisarte-red"
                  />
                  <span className="text-sm group-hover:text-pisarte-red transition-colors">En oferta</span>
                </label>
              </div>
            </div>

            {/* Inventario */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold mb-4 text-lg">Inventario</h2>
              <div>
                <label className="block text-sm font-medium mb-2">Stock disponible *</label>
                <input
                  type="number"
                  value={formData.stock || ''}
                  onChange={(e) => handleChange('stock', parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-pisarte-red focus:ring-2 focus:ring-pisarte-red/20 outline-none transition-all"
                  placeholder="0"
                  min="0"
                  required
                />
                <p className="text-xs mt-2">
                  {formData.stock < 10 ? (
                    <span className="text-pisarte-red font-medium">⚠️ Stock bajo</span>
                  ) : (
                    <span className="text-gray-500">Unidades disponibles para venta</span>
                  )}
                </p>
              </div>
            </div>

            {/* Resumen */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold mb-4 text-lg">Resumen</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-500">Precio:</span>
                  <span className="font-semibold text-lg">{formatPrice(formData.price)}</span>
                </div>
                {formData.comparePrice > 0 && (
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-500">Precio original:</span>
                    <span className="line-through text-gray-400">{formatPrice(formData.comparePrice)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-500">Stock:</span>
                  <span className={cn(
                    'font-medium',
                    formData.stock < 10 ? 'text-pisarte-red' : 'text-green-600'
                  )}>
                    {formData.stock} unidades
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-500">Tallas:</span>
                  <span className="font-medium">{selectedSizes.length} seleccionadas</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-500">Colores:</span>
                  <span className="font-medium">{selectedColors.length} seleccionados</span>
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col gap-3 sticky top-6">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-pisarte-red text-white rounded-xl font-semibold hover:bg-pisarte-red/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-pisarte-red/30"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    {isEditing ? 'Guardar Cambios' : 'Crear Producto'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/productos')}
                className="w-full py-4 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-sm font-semibold text-gray-700"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      </form>
    </motion.div>
  );
}