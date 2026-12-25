export function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD") // separa a letra do acento: "á" → "a" + "´"
    .replace(/\p{M}/gu, "") // remove os acentos
    .replace(/[^\p{L}\p{N}\s]/gu, " ") // troca pontuação e símbolos por espaços
    .replace(/\s+/g, " ") // junta espaços repetidos
    .trim();
}
