const router = require('express').Router();
const Produto = require('../models/Produto');

// GET /api/produtos — listar todos
router.get('/', async (req, res) => {
  try {
    const produtos = await Produto.findAll();
    res.json(produtos);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar produtos.' });
  }
});

// GET /api/produtos/:id — buscar um
router.get('/:id', async (req, res) => {
  try {
    const produto = await Produto.findByPk(req.params.id);
    if (!produto) return res.status(404).json({ erro: 'Produto não encontrado.' });
    res.json(produto);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar produto.' });
  }
});

// POST /api/produtos — cadastrar
router.post('/', async (req, res) => {
  try {
    const produto = await Produto.create(req.body);
    res.status(201).json(produto);
  } catch (err) {
    res.status(400).json({ erro: 'Dados inválidos.' });
  }
});

// PUT /api/produtos/:id — atualizar
router.put('/:id', async (req, res) => {
  try {
    const [atualizado] = await Produto.update(req.body, { where: { id: req.params.id } });
    if (!atualizado) return res.status(404).json({ erro: 'Produto não encontrado.' });
    res.json({ mensagem: 'Produto atualizado com sucesso!' });
  } catch (err) {
    res.status(400).json({ erro: 'Dados inválidos.' });
  }
});

// DELETE /api/produtos/:id — remover
router.delete('/:id', async (req, res) => {
  try {
    const removido = await Produto.destroy({ where: { id: req.params.id } });
    if (!removido) return res.status(404).json({ erro: 'Produto não encontrado.' });
    res.json({ mensagem: 'Produto removido com sucesso!' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao remover produto.' });
  }
});

module.exports = router;
