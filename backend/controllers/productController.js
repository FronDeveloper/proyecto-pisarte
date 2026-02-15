const { pool } = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Obtener todos los productos
const getProducts = async (req, res) => {
  try {
    console.log('>>> getProducts iniciado');
    
    if (!pool) {
      console.error('>>> ERROR: pool no está definido');
      return res.status(500).json({ 
        success: false, 
        error: 'Database pool not initialized' 
      });
    }

    console.log('>>> Ejecutando query...');
    const [products] = await pool.query('SELECT * FROM products ORDER BY createdAt DESC');
    console.log('>>> Query ejecutada, productos:', products.length);
    
    // Parsear JSON fields
    const parsedProducts = products.map(p => ({
      ...p,
      images: safeJsonParse(p.images, []),
      sizes: safeJsonParse(p.sizes, []),
      colors: safeJsonParse(p.colors, []),
      tags: safeJsonParse(p.tags, [])
    }));
    
    res.json({
      success: true,
      data: parsedProducts,
      pagination: {
        totalItems: products.length,
        currentPage: 1,
        totalPages: 1
      }
    });
    
  } catch (error) {
    console.error('>>> ERROR en getProducts:', error);
    console.error('>>> Tipo de error:', typeof error);
    console.error('>>> Error string:', String(error));
    console.error('>>> Error stack:', error?.stack);
    
    res.status(500).json({ 
      success: false, 
      error: String(error),
      type: typeof error
    });
  }
};

// Helper para parsear JSON seguro
function safeJsonParse(str, defaultValue) {
  try {
    return str ? JSON.parse(str) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
}

// Resto de funciones igual...
const getProductById = async (req, res) => {
  try {
    const [products] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    
    if (products.length === 0) {
      return res.status(404).json({ success: false, error: 'Producto no encontrado' });
    }
    
    const product = products[0];
    product.images = safeJsonParse(product.images, []);
    product.sizes = safeJsonParse(product.sizes, []);
    product.colors = safeJsonParse(product.colors, []);
    product.tags = safeJsonParse(product.tags, []);
    
    res.json({ success: true, data: product });
  } catch (error) {
    console.error('Error getProductById:', error);
    res.status(500).json({ success: false, error: String(error) });
  }
};

const createProduct = async (req, res) => {
  try {
    const {
      name, description, price, comparePrice, category,
      brand, sku, stock, sizes, colors, isNew, isSale, material
    } = req.body;

    const imageUrls = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];
    
    const id = uuidv4();
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    
    const isNewValue = isNew === 'true' || isNew === true ? 1 : 0;
    const isSaleValue = isSale === 'true' || isSale === true ? 1 : 0;
    
    await pool.query(
      `INSERT INTO products (
        id, name, slug, description, price, comparePrice,
        images, category, subcategory, gender, sizes, colors, material,
        brand, sku, weight, isNew, isSale, stock, tags
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, name, slug, description, price, comparePrice,
        JSON.stringify(imageUrls), category, category, 'unisex',
        JSON.stringify(sizes), JSON.stringify(colors), material || 'Sintético',
        brand, sku, 1, isNewValue, isSaleValue, stock, JSON.stringify([])
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Producto creado exitosamente',
      data: { id, name, slug, images: imageUrls }
    });
  } catch (error) {
    console.error('Error createProduct:', error);
    res.status(500).json({ success: false, error: String(error) });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => `/uploads/${file.filename}`);
      const [current] = await pool.query('SELECT images FROM products WHERE id = ?', [id]);
      const currentImages = safeJsonParse(current[0]?.images, []);
      updates.images = JSON.stringify([...currentImages, ...newImages]);
    }
    
    if (updates.sizes) updates.sizes = JSON.stringify(updates.sizes);
    if (updates.colors) updates.colors = JSON.stringify(updates.colors);
    
    const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(updates), id];
    
    await pool.query(`UPDATE products SET ${fields} WHERE id = ?`, values);
    
    res.json({ success: true, message: 'Producto actualizado' });
  } catch (error) {
    console.error('Error updateProduct:', error);
    res.status(500).json({ success: false, error: String(error) });
  }
};

const deleteProduct = async (req, res) => {
  try {
    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Producto eliminado' });
  } catch (error) {
    console.error('Error deleteProduct:', error);
    res.status(500).json({ success: false, error: String(error) });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};