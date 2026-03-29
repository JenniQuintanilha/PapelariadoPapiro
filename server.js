require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

// importa models para o sync criar todas as tabelas
require('./models/Usuario');
require('./models/Produto');
require('./models/Venda');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth',     require('./routes/auth'));
app.use('/api/produtos', require('./routes/produtos'));
app.use('/api/vendas',   require('./routes/vendas'));

// Sincroniza com o banco e sobe o servidor
sequelize.sync({ alter: true })
  .then(() => {
    console.log('✅ Banco de dados sincronizado!');
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Servidor rodando em http://localhost:${process.env.PORT}`)
    );
  })
  .catch(err => console.error('❌ Erro ao conectar no banco:', err.message));