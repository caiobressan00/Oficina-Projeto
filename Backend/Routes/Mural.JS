const express = require("express");
const db = require("../db.JS");
const router = express.Router();

// Listar todos carros em serviço
router.get("/", (req, res) => {
  db.all("SELECT * FROM carros WHERE status='em_servico'", [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json(rows);
  });
});

// Adicionar carro
router.post("/", (req, res) => {
  const { placa, modelo, dono, servico } = req.body;
  db.run(
    `INSERT INTO carros (placa, modelo, dono, servico) VALUES (?, ?, ?, ?)`,
    [placa, modelo, dono, servico],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Carro adicionado!", id: this.lastID });
    }
  );
});

// Marcar carro como entregue
router.put("/entregar/:id", (req, res) => {
  const id = req.params.id;
  db.get("SELECT * FROM carros WHERE id=?", [id], (err, row) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Carro não encontrado" });

    const dataEntrega = new Date().toLocaleDateString("pt-BR");

    // Salva na tabela de entregues
    db.run(
      "INSERT INTO entregues (cliente, carro, dataEntrega) VALUES (?, ?, ?)",
      [row.dono, row.modelo, dataEntrega]
    );

    // Atualiza status
    db.run(
      "UPDATE carros SET status='entregue' WHERE id=?",
      [id],
      function (err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: "Carro entregue!" });
      }
    );
  });
});

module.exports = router;

