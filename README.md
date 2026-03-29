# Papelaria Papiro

## Objetivo

Sistema web de gerenciamento de uma papelaria. Permite cadastrar usuários, fazer login, gerenciar produtos em estoque e registrar vendas. Cada usuário autenticado pode visualizar seu histórico de compras na área "Minha Conta".

---

## Tecnologias

| Camada      | Tecnologia                          |
|-------------|-------------------------------------|
| Front-end   | HTML, CSS, JavaScript (Vanilla)     |
| Back-end    | Node.js, Express                    |
| Banco       | PostgreSQL                          |
| ORM         | Sequelize                           |
| Autenticação| JWT (jsonwebtoken) + bcryptjs        |

---

## Estrutura do Projeto

```
PapelariadoPapiro/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js       # Conexão com o PostgreSQL via Sequelize
│   │   ├── controllers/
│   │   │   └── produtoController.js
│   │   ├── middleware/
│   │   │   └── auth.js           # Validação do token JWT
│   │   ├── models/
│   │   │   ├── Produto.js
│   │   │   ├── Usuario.js
│   │   │   └── Venda.js
│   │   └── routes/
│   │       ├── auth.js           # Rotas de cadastro e login
│   │       ├── produtos.js       # CRUD de produtos
│   │       └── vendas.js         # Registro e histórico de vendas
│   ├── .env
│   ├── index.js                  # Entrada do servidor
│   └── package.json
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── icon/                     # Ícones/favicon
│   ├── js/
│   │   ├── app.js                # Configurações globais (API, token, nav)
│   │   ├── auth.js               # Login e cadastro
│   │   ├── produto.js            # CRUD de produtos
│   │   ├── usuario.js            # Minha conta / histórico de compras
│   │   └── vendas.js             # Registro e listagem de vendas
│   ├── index.html                # Login / Cadastro
│   ├── produtos.html
│   ├── vendas.html
│   └── minha-conta.html
│
└── README.md
```

---

## Como rodar

### Pré-requisitos

- Node.js instalado
- PostgreSQL instalado e rodando
- Banco de dados criado com o nome `papelaria_papiro`

```sql
CREATE DATABASE papelaria_papiro;
```

### Backend

```bash
cd backend
npm install
npm run dev
```

O servidor sobe em `http://localhost:3001`.

O Sequelize cria as tabelas automaticamente na primeira execução (`sequelize.sync()`).

### Variáveis de ambiente (`backend/.env`)

```
PORT=3001
DB_HOST=localhost
DB_NAME=papelaria_papiro
DB_USER=postgres
DB_PASS=sua_senha
JWT_SECRET=papelaria_papiro_secret_key
```

### Frontend

Abra os arquivos HTML diretamente no navegador ou use uma extensão como **Live Server** no VS Code.

---

## Rotas da API

Base URL: `http://localhost:3001/api`

### Autenticação — `/api/auth`

| Método | Rota              | Descrição                        | Auth |
|--------|-------------------|----------------------------------|------|
| POST   | `/auth/cadastro`  | Cria um novo usuário             | Não  |
| POST   | `/auth/login`     | Autentica e retorna token JWT    | Não  |

**POST /auth/cadastro** — body:
```json
{ "nome": "Jennifer", "email": "jen@email.com", "senha": "123456" }
```

**POST /auth/login** — body:
```json
{ "email": "jen@email.com", "senha": "123456" }
```
Retorna:
```json
{ "token": "...", "nome": "Jennifer" }
```

---

### Produtos — `/api/produtos`

| Método | Rota              | Descrição                  | Auth |
|--------|-------------------|----------------------------|------|
| GET    | `/produtos`       | Lista todos os produtos    | Não  |
| GET    | `/produtos/:id`   | Busca um produto pelo id   | Não  |
| POST   | `/produtos`       | Cadastra um produto        | Não  |
| PUT    | `/produtos/:id`   | Atualiza um produto        | Não  |
| DELETE | `/produtos/:id`   | Remove um produto          | Não  |

**POST / PUT** — body:
```json
{ "nome": "Caneta Azul", "categoria": "caneta", "preco": 2.50, "estoque": 100 }
```

---

### Vendas — `/api/vendas`

| Método | Rota              | Descrição                                      | Auth |
|--------|-------------------|------------------------------------------------|------|
| GET    | `/vendas`         | Lista todas as vendas (com dados do produto)   | Não  |
| GET    | `/vendas/minhas`  | Lista vendas do usuário logado                 | Sim  |
| POST   | `/vendas`         | Registra uma venda e desconta o estoque        | Sim  |
| DELETE | `/vendas/:id`     | Cancela uma venda e devolve o estoque          | Sim  |

**POST /vendas** — body:
```json
{ "produtoId": 1, "quantidade": 2, "cliente": "Maria" }
```

> Rotas marcadas com **Sim** exigem o header: `Authorization: Bearer <token>`

---

## Conexão com o banco de dados

A conexão é feita em `backend/src/config/database.js` usando o Sequelize com o dialect `postgres`. As credenciais são lidas do arquivo `.env`.

```js
const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  dialect: 'postgres',
});
```

O `index.js` chama `sequelize.sync()` na inicialização, criando as tabelas automaticamente se não existirem.

### Tabelas geradas

**Usuarios**
| Campo     | Tipo    | Descrição                        |
|-----------|---------|----------------------------------|
| id        | INTEGER | Chave primária (auto increment)  |
| nome      | STRING  | Nome completo                    |
| email     | STRING  | Email único                      |
| senha     | STRING  | Senha criptografada com bcrypt   |

**Produtos**
| Campo     | Tipo    | Descrição                        |
|-----------|---------|----------------------------------|
| id        | INTEGER | Chave primária (auto increment)  |
| nome      | STRING  | Nome do produto                  |
| categoria | STRING  | Categoria (ex: caneta, caderno)  |
| preco     | FLOAT   | Preço unitário                   |
| estoque   | INTEGER | Quantidade disponível            |

**Vendas**
| Campo      | Tipo    | Descrição                              |
|------------|---------|----------------------------------------|
| id         | INTEGER | Chave primária (auto increment)        |
| cliente    | STRING  | Nome do cliente                        |
| produtoId  | INTEGER | Chave estrangeira → Produtos           |
| usuarioId  | INTEGER | Chave estrangeira → Usuarios           |
| quantidade | INTEGER | Quantidade vendida                     |
| total      | FLOAT   | Valor total (preço × quantidade)       |

---

## Como o front-end se conecta à API

Todos os arquivos JS do frontend compartilham a variável `API` definida em `js/app.js`:

```js
const API = 'http://localhost:3001/api';
```

As requisições são feitas com `fetch`. Rotas protegidas enviam o token JWT salvo no `localStorage`:

```js
function authHeader() {
  return { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` };
}
```

| Página            | Script JS       | Rotas consumidas                          |
|-------------------|-----------------|-------------------------------------------|
| index.html        | auth.js         | POST /auth/login, POST /auth/cadastro     |
| produtos.html     | produto.js      | GET/POST/PUT/DELETE /produtos             |
| vendas.html       | vendas.js       | GET/POST/DELETE /vendas + GET /produtos   |
| minha-conta.html  | usuario.js      | GET /vendas/minhas                        |

---

## Autora

Jennifer Quintanilha — 2026
