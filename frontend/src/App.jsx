import { useState } from "react";

function App() {
  const [messages, setMessages] = useState([
    { id: "inicio", author: "bot", text: "Olá! Em que posso ajudar?" },
  ]);
  const [draft, setDraft] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const text = draft.trim();
    if (text === "") return;

    const userMessage = { id: crypto.randomUUID(), author: "user", text };
    setMessages([...messages, userMessage]);
    setDraft("");
  }

  return (
    <main>
      <h1>Chatbot</h1>

      <ul>
        {messages.map((message) => (
          <li key={message.id}>
            <strong>{message.author === "bot" ? "Bot" : "Tu"}:</strong>{" "}
            {message.text}
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Escreve uma mensagem"
          aria-label="Mensagem"
        />
        <button type="submit">Enviar</button>
      </form>
    </main>
  );
}

export default App;