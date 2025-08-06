let perguntas = [
  "Telefonou para a vítima?",
  "Esteve no local do crime?",
  "Mora perto da vítima?",
  "Devia para a vítima?",
  "Já trabalhou com a vítima?"
];

let respostasSIM = 0;

for (let i = 0; i < perguntas.length; i++) {
  let resposta = prompt(perguntas[i] + " (sim/não)").toLowerCase();

  if (resposta === "sim") {
    respostasSIM++;
  }
}

let situacao;

if (respostasSIM === 2) {
  situacao = "Suspeita";
} else if (respostasSIM >= 3 && respostasSIM <= 4) {
  situacao = "Cúmplice";
} else if (respostasSIM === 5) {
  situacao = "Assassino";
} else {
  situacao = "Inocente";
}

alert("Tu é: " + situacao);
