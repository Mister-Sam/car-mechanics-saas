const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cliente = sequelize.define('Cliente', {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  telefone: {
    type: DataTypes.STRING,
  },
  endereco: {
    type: DataTypes.STRING,
  },
}, {
  timestamps: true,
});

module.exports = Cliente;
