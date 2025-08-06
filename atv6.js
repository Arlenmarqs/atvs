let altura = 1.80;
let sexo = "feminino";

if (isNaN(altura) || altura <= 0) {
  console.log("Altura inválida.");
} else if (sexo !== "masculino" && sexo !== "feminino") {
  console.log("Sexo inválido. Digite feminino ou masculino.");
} else {
  let pesoIdeal;

  if (sexo === "feminino") {
    pesoIdeal = (62.1 * altura) - 44.7;
  } else {
    pesoIdeal = (72.7 * altura) - 58;
  }

  console.log(`Peso ideal: ${pesoIdeal.toFixed(2)} kg`);
}
