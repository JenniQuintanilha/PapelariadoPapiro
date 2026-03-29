const Produto = require("../models/Produto");

// POST (criar)
exports.criar = async (req, res) => {
  const produto = await Produto.create(req.body);
  res.json(produto);
};

// GET (listar)
exports.listar = async (req, res) => {
  const produtos = await Produto.findAll();
  res.json(produtos);
};

// PUT (editar)
exports.atualizar = async (req, res) => {
  const { id } = req.params;
  await Produto.update(req.body, { where: { id } });
  res.json({ message: "Produto atualizado" });
};

// DELETE (excluir)
exports.deletar = async (req, res) => {
  const { id } = req.params;
  await Produto.destroy({ where: { id } });
  res.json({ message: "Produto deletado" });
};