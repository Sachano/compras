const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas de ejemplo
app.get('/', (req, res) => {
  res.json({ message: 'SACHA SEX SHOP API is running!' });
});

// Ruta para obtener productos (placeholder)
app.get('/api/productos', (req, res) => {
  res.json({
    productos: [
      {
        id: 1,
        nombre: 'Producto Ejemplo 1',
        descripcion: 'Descripción del producto ejemplo 1',
        precio: 29.99,
        categoria: 'ArticulosAdultos',
        stock: 100
      },
      {
        id: 2,
        nombre: 'Producto Ejemplo 2',
        descripcion: 'Descripción del producto ejemplo 2',
        precio: 39.99,
        categoria: 'Lenceria',
        stock: 50
      }
    ]
  });
});

// Ruta para crear un pedido (placeholder)
app.post('/api/pedidos', (req, res) => {
  const pedido = req.body;
  // Aquí iría la lógica para crear un pedido en la base de datos
  res.status(201).json({ 
    message: 'Pedido creado exitosamente', 
    pedidoId: Math.floor(Math.random() * 1000) 
  });
});

// Ruta para obtener el blog (placeholder)
app.get('/api/blog', (req, res) => {
  res.json({
    articulos: [
      {
        id: 1,
        titulo: 'Higiene y Materiales Hipoalergénicos',
        resumen: 'Aprende sobre la importancia de los materiales seguros en tus productos íntimos.',
        fecha: '2026-05-01'
      },
      {
        id: 2,
        titulo: 'Consejos para el Bienestar Sexual',
        resumen: 'Información profesional sobre salud y autocuidado.',
        fecha: '2026-05-02'
      }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});