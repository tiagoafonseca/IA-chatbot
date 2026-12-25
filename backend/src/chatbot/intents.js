// A ordem define a prioridade: ganha a primeira intenção que corresponder.
export const intents = [
  { name: "ajuda", patterns: ["ajuda", "o que fazes"] },
  {
    name: "agradecimento",
    patterns: ["obrigado", "obrigada", "agradecido", "agradecida"],
  },
  { name: "despedida", patterns: ["adeus", "tchau", "ate logo"] },
  {
    name: "saudacao",
    patterns: ["ola", "oi", "bom dia", "boa tarde", "boa noite"],
  },
  {
    name: "piada",
    patterns: ["bob o construtor"] 
  }
];
