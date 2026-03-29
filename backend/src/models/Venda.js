const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Produto = require('./Produto');

const Venda = sequelize.define('Venda', {
  quantidade: { type: DataTypes.INTEGER, allowNull: false },
  total:      { type: DataTypes.FLOAT,   allowNull: false },
  cliente:    { type: DataTypes.STRING,  allowNull: false },
  usuarioId:  { type: DataTypes.INTEGER, allowNull: true },
});

Venda.belongsTo(Produto, { foreignKey: 'produtoId' });

module.exports = Venda;