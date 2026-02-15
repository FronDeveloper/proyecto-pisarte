const mysql = require('mysql2/promise');
require('dotenv').config();

console.log('>>> Iniciando configuración de base de datos...');

let pool;

try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'pisarte_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
  console.log('>>> Pool creado exitosamente');
} catch (error) {
  console.error('>>> ERROR creando pool:', error);
}

const initDB = async () => {
  try {
    if (!pool) {
      console.error('>>> ERROR: No hay pool para inicializar DB');
      return;
    }
    
    const connection = await pool.getConnection();
    console.log('>>> Conexión obtenida');
    
    await connection.query(`
      CREATE TABLE IF NOT EXISTS products (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        description TEXT,
        shortDescription VARCHAR(255),
        price DECIMAL(10,2) NOT NULL,
        comparePrice DECIMAL(10,2),
        images JSON,
        category VARCHAR(100),
        subcategory VARCHAR(100),
        gender ENUM('hombre', 'mujer', 'unisex'),
        sizes JSON,
        colors JSON,
        material VARCHAR(100),
        brand VARCHAR(100),
        sku VARCHAR(100) UNIQUE,
        weight DECIMAL(8,2) DEFAULT 1,
        rating DECIMAL(3,2) DEFAULT 0,
        reviewCount INT DEFAULT 0,
        isNew BOOLEAN DEFAULT false,
        isSale BOOLEAN DEFAULT false,
        isBestseller BOOLEAN DEFAULT false,
        discount INT,
        stock INT DEFAULT 0,
        tags JSON,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    
    console.log('>>> Base de datos inicializada');
    connection.release();
  } catch (error) {
    console.error('>>> ERROR inicializando DB:', error);
  }
};

module.exports = { pool, initDB };