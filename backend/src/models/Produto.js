const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Produto = sequelize.define('Produto', {
  nome:      { type: DataTypes.STRING,  allowNull: false },
  categoria: { type: DataTypes.STRING,  allowNull: false },
  preco:     { type: DataTypes.FLOAT,   allowNull: false },
  estoque:   { type: DataTypes.INTEGER, defaultValue: 0 },
});

module.exports = Produto;