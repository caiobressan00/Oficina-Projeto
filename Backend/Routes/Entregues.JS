const express = require("express");
const db = require("../db.JS");
const router = express.Router();

// Listar entregues
router.get("/", (req, res) => {
  db.all("SELECT * FROM entregues", [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json(rows);
  });
});

// Registrar entrega manual (opcional)
router.post("/", (req, res) => {
  const { cliente, carro, dataEntrega } = req.body;
  db.run(
    "INSERT INTO entregues (cliente, carro, dataEntrega) VALUES (?, ?, ?)",
    [cliente, carro, dataEntrega],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Entrega registrada!", id: this.lastID });
    }
  );
});

module.exports = router;
