const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// CORS
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Crear carpeta uploads si no existe
const fs = require('fs');
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Configurar multer para imágenes
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    cb(null, `${uuidv4()}${path.extname(file.originalname)}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// Servir archivos estáticos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Conexión a MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'pisarte_db',
  waitForConnections: true,
  connectionLimit: 10
});

// Helper para parsear JSON
const safeJsonParse = (str, defaultValue = []) => {
  try {
    return str ? JSON.parse(str) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
};

// GET /api/products
app.get('/api/products', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products ORDER BY createdAt DESC');
    
    const products = rows.map(p => ({
      ...p,
      images: typeof p.images === 'string' ? JSON.parse(p.images) : p.images,
      sizes: typeof p.sizes === 'string' ? JSON.parse(p.sizes) : p.sizes,
      colors: typeof p.colors === 'string' ? JSON.parse(p.colors) : p.colors,
    }));
    
    res.json({
      success: true,
      data: products,
      pagination: { totalItems: products.length, currentPage: 1, totalPages: 1 }
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, error: String(error) });
  }
});

// POST /api/products
app.post('/api/products', upload.array('images', 5), async (req, res) => {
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
        typeof sizes === 'string' ? sizes : JSON.stringify(sizes),
        typeof colors === 'string' ? colors : JSON.stringify(colors),
        material || 'Sintético',
        brand, sku, 1, isNewValue, isSaleValue, stock, JSON.stringify([])
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Producto creado exitosamente',
      data: { id, name, slug, images: imageUrls }
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, error: String(error) });
  }
});

// DELETE /api/products/:id
app.delete('/api/products/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Producto eliminado' });
  } catch (error) {
    res.status(500).json({ success: false, error: String(error) });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Iniciar
app.listen(PORT, () => {
  console.log(`🚀 Servidor en http://localhost:${PORT}`);
});