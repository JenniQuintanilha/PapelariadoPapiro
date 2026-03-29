# LOG DO PROJETO — Papelaria Papiro

Data da revisão: 2026  
Revisado por: Amazon Q (análise completa do código)

---

## PROBLEMAS CRÍTICOS (Alta Severidade)

### 1. Token JWT armazenado no localStorage — `frontend/js/auth.js` (linha 44)
- **Problema:** O token JWT é salvo em `localStorage`, que pode ser acessado por qualquer script malicioso na página (ataque XSS).
- **Recomendação:** Usar cookies `httpOnly` para armazenar tokens sensíveis.

### 2. CORS aberto para todas as origens — `backend/index.js` (linha 7)
- **Problema:** `app.use(cors())` sem configuração permite requisições de qualquer domínio.
- **Recomendação:** Restringir para a origem do frontend:
  ```js
  app.use(cors({ origin: 'http://localhost:5500' }));
  ```

### 3. Rota `/auth/usuarios` sem autenticação — `backend/src/routes/auth.js` (linha 18)
- **Problema:** A rota GET `/api/auth/usuarios` expõe nome e email de todos os usuários sem exigir token.
- **Recomendação:** Adicionar o middleware `autenticar` na rota ou removê-la (foi criada apenas para testes).

### 4. Proteção CSRF ausente nas rotas — `backend/src/routes/` (produtos, vendas, auth)
- **Problema:** As rotas POST, PUT e DELETE não possuem proteção contra ataques CSRF.
- **Recomendação:** Como o projeto usa JWT via header `Authorization`, o risco é reduzido, mas considerar adicionar o pacote `csurf` para maior segurança.

---

## PROBLEMAS MÉDIOS

### 5. `confirm()` usado no frontend — `frontend/js/produto.js` (linha 60) e `frontend/js/vendas.js` (linha 34)
- **Problema:** O uso de `confirm()` nativo do browser é desencorajado em produção por questões de usabilidade.
- **Recomendação:** Substituir por um modal de confirmação customizado.

### 6. `app.js` duplicado e não utilizado — `backend/src/app.js`
- **Problema:** Existe um `app.js` dentro de `src/` que configura o servidor de forma diferente do `index.js` principal, causando confusão. Ele aponta para `produtoRoutes` que não existe.
- **Recomendação:** Remover o arquivo `backend/src/app.js`.

### 7. `produtoController.js` duplicado e não utilizado — `backend/src/controllers/produtoController.js`
- **Problema:** O controller existe mas não é usado pelas rotas (as rotas têm a lógica diretamente). Além disso, a função `listar` está declarada duas vezes no mesmo arquivo.
- **Recomendação:** Remover o arquivo ou refatorar as rotas para usá-lo.

---

## PROBLEMAS MENORES / BOAS PRÁTICAS

### 8. Falta de tratamento de erros nas rotas GET — `backend/src/routes/produtos.js` e `vendas.js`
- **Problema:** As rotas GET não têm `try/catch`, então erros de banco derrubam o servidor.
- **Recomendação:** Envolver todas as rotas em `try/catch`.

### 9. Porta hardcoded no `backend/src/app.js`
- **Problema:** `app.listen(3000, ...)` ignora a variável `PORT` do `.env`.
- **Recomendação:** Já corrigido no `index.js` principal. Remover o `app.js` resolve isso.

---

## CORREÇÕES JÁ APLICADAS (histórico)

| Data | Correção |
|------|----------|
| 2026 | Favicon corrigido: caminho `icons/` → `icon/` em todas as páginas |
| 2026 | Rotas registradas no `index.js` (estavam comentadas) |
| 2026 | `js/produtos.js` → `js/produto.js` corrigido em `produtos.html` e `vendas.html` |
| 2026 | `jsonwebtoken` e `bcryptjs` instalados (estavam faltando no `node_modules`) |
| 2026 | Footer fixado no rodapé com `flexbox` no CSS |
| 2026 | Nome atualizado para "Papelaria Papiro" em todas as páginas |
| 2026 | `frontend/` movido para fora de `backend/` |
| 2026 | `package.json` movido para `backend/` |
| 2026 | Scripts `start` e `dev` adicionados ao `package.json` |

---

## RESUMO

| Severidade | Quantidade |
|------------|------------|
| Alta       | 4          |
| Média      | 3          |
| Baixa      | 2          |
| **Total**  | **9**      |
