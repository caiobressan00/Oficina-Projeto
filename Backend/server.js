const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db.JS");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Rotas
const authRoutes = require("./routes/auth");
const muralRoutes = require("./routes/mural");
const entreguesRoutes = require("./routes/entregues");
const estoqueRoutes = require("./routes/estoque");

app.use("/auth", authRoutes);
app.use("/mural", muralRoutes);
app.use("/entregues", entreguesRoutes);
app.use("/estoque", estoqueRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
