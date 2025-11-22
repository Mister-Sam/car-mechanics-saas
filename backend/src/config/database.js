const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: 'postgres',
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

sequelize.authenticate()
  .then(() => console.log('Conectado ao banco de dados!'))
  .catch((err) => console.error('Erro de conexão:', err));

module.exports = sequelize;
