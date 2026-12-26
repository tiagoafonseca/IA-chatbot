import express from "express";
import { getReply } from "./chatbot/getReply.js";
import { validateMessage } from "./validateMessage.js";

const PORT = process.env.PORT ?? 3000;
const app = express();

// express.json() é um middleware: corre antes das rotas e converte o JSON recebido em req.body
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/chat", (req, res) => {
  const { message } = req.body ?? {};
  const error = validateMessage(message);

  if (error) {
    return res.status(400).json({ error });
  }

  res.json({ reply: getReply(message) });
});

app.use((err, req, res, next) => {
  const status = err.status ?? 500;

  if (status >= 500) {
    console.error(err);
    return res.status(status).json({ error: "Erro interno do servidor." });
  }

  res.status(status).json({ error: "Pedido inválido." });
});

app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});
