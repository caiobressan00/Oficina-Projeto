const express = require("express");
const db = require("../db.JS");
const router = express.Router();

// Listar estoque
router.get("/", (req, res) => {
  db.all("SELECT * FROM estoque", [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json(rows);
  });
});

// Adicionar item
router.post("/", (req, res) => {
  const { item, quantidade } = req.body;
  db.run(
    "INSERT INTO estoque (item, quantidade) VALUES (?, ?)",
    [item, quantidade],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Item adicionado!", id: this.lastID });
    }
  );
});

// Atualizar quantidade
router.put("/:id", (req, res) => {
  const { quantidade } = req.body;
  const id = req.params.id;
  db.run(
    "UPDATE estoque SET quantidade=? WHERE id=?",
    [quantidade, id],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Quantidade atualizada!" });
    }
  );
});

module.exports = router;
