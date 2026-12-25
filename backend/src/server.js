import express from "express";
import { getReply } from "./chatbot/getReply.js";

const PORT = process.env.PORT ?? 3000;
const app = express();

// express.json() é um middleware: corre antes das rotas e converte o JSON recebido em req.body
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/chat", (req, res) => {
  const { message } = req.body;
  res.json({ reply: getReply(message) });
});

app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});
