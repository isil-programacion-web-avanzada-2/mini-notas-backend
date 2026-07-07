require('dotenv').config();

const express = require('express');
const cors = require('cors');
const conectarDB = require('./config/database');
const noteRoutes = require('./routes/note.routes');

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'http://localhost:5173',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Origen no permitido por CORS'));
  }
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'API Mini Notas funcionando',
    environment: process.env.NODE_ENV || 'development'
  });
});

app.use('/api/notes', noteRoutes);

conectarDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
  });
});