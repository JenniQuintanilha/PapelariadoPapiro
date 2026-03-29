const router = require('express').Router();
const Venda = require('../models/Venda');
const Produto = require('../models/Produto');
const autenticar = require('../middleware/auth');

// GET /api/vendas/minhas — compras do usuário logado (deve vir ANTES de /:id)
router.get('/minhas', autenticar, async (req, res) => {
  try {
    const vendas = await Venda.findAll({
      where: { usuarioId: req.usuario.id },
      include: Produto,
      order: [['createdAt', 'DESC']],
    });
    res.json(vendas);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar compras.' });
  }
});

// GET /api/vendas — listar todas (admin)
router.get('/', async (req, res) => {
  try {
    const vendas = await Venda.findAll({ include: Produto });
    res.json(vendas);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar vendas.' });
  }
});

// POST /api/vendas — registrar venda e baixar estoque
router.post('/', autenticar, async (req, res) => {
  const { produtoId, quantidade, cliente } = req.body;
  try {
    const produto = await Produto.findByPk(produtoId);
    if (!produto) return res.status(404).json({ erro: 'Produto não encontrado.' });
    if (produto.estoque < quantidade) return res.status(400).json({ erro: 'Estoque insuficiente.' });

    const total = produto.preco * quantidade;
    await produto.update({ estoque: produto.estoque - quantidade });
    const venda = await Venda.create({ produtoId, quantidade, total, cliente, usuarioId: req.usuario.id });
    res.status(201).json({ mensagem: 'Venda registrada!', venda });
  } catch (err) {
    res.status(400).json({ erro: 'Erro ao registrar venda.' });
  }
});

// DELETE /api/vendas/:id — cancelar venda e devolver estoque
router.delete('/:id', autenticar, async (req, res) => {
  try {
    const venda = await Venda.findByPk(req.params.id);
    if (!venda) return res.status(404).json({ erro: 'Venda não encontrada.' });

    const produto = await Produto.findByPk(venda.produtoId);
    if (produto) await produto.update({ estoque: produto.estoque + venda.quantidade });
    await venda.destroy();
    res.json({ mensagem: 'Venda cancelada e estoque devolvido.' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao cancelar venda.' });
  }
});

module.exports = router;
