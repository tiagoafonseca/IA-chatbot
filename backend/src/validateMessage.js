const MAX_LENGTH = 500;

export function validateMessage(message) {
  if (typeof message !== "string") return "O campo 'message' tem de ser texto.";
  if (message.trim() === "") return "A mensagem está vazia.";
  if (message.length > MAX_LENGTH) {
    return `A mensagem não pode ter mais de ${MAX_LENGTH} caracteres.`;
  }
  return null;
}