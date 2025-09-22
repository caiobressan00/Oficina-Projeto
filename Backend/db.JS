const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./mecanica.db");

// Criar tabelas
db.serialize(() => {
  // Usuários
  db.run(`CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    email TEXT UNIQUE,
    senha TEXT,
    isAdmin INTEGER DEFAULT 0
  )`);

  // Carros em serviço
  db.run(`CREATE TABLE IF NOT EXISTS carros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    placa TEXT,
    modelo TEXT,
    dono TEXT,
    servico TEXT,
    status TEXT DEFAULT 'em_servico'
  )`);

  // Entregues
  db.run(`CREATE TABLE IF NOT EXISTS entregues (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente TEXT,
    carro TEXT,
    dataEntrega TEXT
  )`);

  // Estoque
  db.run(`CREATE TABLE IF NOT EXISTS estoque (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    item TEXT,
    quantidade INTEGER
  )`);
});

module.exports = db;
