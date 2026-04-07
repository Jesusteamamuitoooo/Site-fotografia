const path = require("path");
const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const port = process.env.PORT || 3000;
const dbPath = path.join(__dirname, "database.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Erro ao abrir o banco de dados:", err);
    process.exit(1);
  }
});

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

db.run(
  `CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    profissao TEXT NOT NULL,
    objetivo TEXT NOT NULL,
    tempo TEXT NOT NULL,
    data DATETIME DEFAULT CURRENT_TIMESTAMP
  )`,
  (err) => {
    if (err) {
      console.error("Erro ao criar a tabela leads:", err);
      return;
    }

    db.all(`PRAGMA table_info(leads)`, (err, rows) => {
      if (err) {
        console.error("Erro ao verificar colunas da tabela leads:", err);
        return;
      }

      const columnNames = rows.map((row) => row.name);
      if (!columnNames.includes("tempo")) {
        db.run(
          `ALTER TABLE leads ADD COLUMN tempo TEXT NOT NULL DEFAULT 'Não informado'`,
          (alterErr) => {
            if (alterErr) {
              console.error("Erro ao adicionar coluna tempo:", alterErr);
            } else {
              console.log("Coluna 'tempo' adicionada à tabela leads.");
            }
          }
        );
      }
    });
  }
);

app.post("/lead", (req, res) => {
  const { nome, profissao, objetivo, tempo } = req.body;

  if (!nome || !profissao || !objetivo || !tempo) {
    return res.status(400).json({ error: "Todos os campos são obrigatórios." });
  }

  const sql = "INSERT INTO leads (nome, profissao, objetivo, tempo) VALUES (?, ?, ?, ?)";
  db.run(sql, [nome, profissao, objetivo, tempo], function (err) {
    if (err) {
      console.error("Erro ao salvar lead:", err);
      return res.status(500).json({ error: "Erro interno ao processar o orçamento." });
    }
    res.status(201).json({ ok: true, id: this.lastID });
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Rodando em http://localhost:${port}`);
});
