const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rotas de exemplo
app.get('/', (req, res) => {
  res.send('SaaS de Mecânica de Carros - API');
});

// Conectar ao banco de dados e iniciar o servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});