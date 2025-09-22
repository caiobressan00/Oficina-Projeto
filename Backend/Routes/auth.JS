const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db.JS");
const router = express.Router();

// Registrar usuário
router.post("/register", (req, res) => {
  const { nome, email, senha } = req.body;
  const hash = bcrypt.hashSync(senha, 10);

  db.run(`INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)`,
    [nome, email, hash],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Usuário registrado!", id: this.lastID });
    });
});

// Login
router.post("/login", (req, res) => {
  const { email, senha } = req.body;

  db.get(`SELECT * FROM usuarios WHERE email = ?`, [email], (err, row) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Usuário não encontrado" });

    if (bcrypt.compareSync(senha, row.senha)) {
      res.json({ message: "Login bem-sucedido", user: row });
    } else {
      res.status(401).json({ error: "Senha incorreta" });
    }
  });
});

module.exports = router;
