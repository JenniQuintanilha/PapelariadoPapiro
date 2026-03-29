const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Usuario = require("../models/Usuario");
const autenticar = require("../middleware/auth");

// POST /api/auth/cadastro
router.post("/cadastro", async (req, res) => {
  try {
    const { nome, email, senha } = req.body;
    const hash = await bcrypt.hash(senha, 10);
    const usuario = await Usuario.create({ nome, email, senha: hash });
    res
      .status(201)
      .json({ mensagem: "Usuário cadastrado com sucesso!", id: usuario.id });
  } catch (err) {
    res.status(400).json({ erro: "Email já cadastrado ou dados inválidos." });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body;
    if (!email || !senha)
      return res.status(400).json({ erro: "Email e senha são obrigatórios." });
    if (typeof email !== "string" || typeof senha !== "string")
      return res.status(400).json({ erro: "Email e senha devem ser strings." });
    const usuario = await Usuario.findOne({ where: { email } });
    if (!usuario || !(await bcrypt.compare(senha, usuario.senha)))
      return res.status(401).json({ erro: "Email ou senha inválidos." });

    const token = jwt.sign(
      { id: usuario.id, nome: usuario.nome },
      process.env.JWT_SECRET,
      { expiresIn: "8h" },
    );
    res.json({ token, nome: usuario.nome });
  } catch (err) {
    res.status(500).json({ erro: "Erro no servidor." });
  }
});

// GET /api/auth/usuarios — apenas admins autenticados
router.get("/usuarios", autenticar, async (req, res) => {
  const usuarios = await Usuario.findAll({
    attributes: ["id", "nome", "email"],
  });
  res.json(usuarios);
});

module.exports = router;
