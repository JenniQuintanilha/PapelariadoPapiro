require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./src/config/database');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/produtos', require('./src/routes/produtos'));
app.use('/api/vendas',   require('./src/routes/vendas'));
app.use('/api/auth',     require('./src/routes/auth'));

const PORT = process.env.PORT || 3001;
sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
});
