
let tipoCarne = prompt("Digite o tipo de carne (File Duplo, Alcatra ou Picanha):".toLocaleLowerCase());

let quantidade = parseFloat(prompt("Digite a quantidade de carne (Kg):"));

let pagamentoCartao = prompt("Pagamento com Cartão ? (sim/não):".toLocaleLowerCase());

let precoKg;
let Carne;

if (tipoCarne === "file duplo") {
    Carne = "Filé Duplo";
    precoKg = (quantidade <= 5) ? 4.90 : 5.80;
} else if (tipoCarne === "alcatra") {
    Carne = "Alcatra";
    precoKg = (quantidade <= 5) ? 5.90 : 6.80;
} else if (tipoCarne === "picanha") {
    Carne = "Picanha";
    precoKg = (quantidade <= 5) ? 6.90 : 7.80;
} else {
    alert("Tipo de carne inválido.");
    throw new Error("Tipo de carne inválido.");
}

let totalSemDesconto = precoKg * quantidade;

let desconto = 0;
if (pagamentoCartao === "sim") {
    desconto = totalSemDesconto * 0.05;
}

let valorFinal = totalSemDesconto - desconto;


alert(
  `NOTA FISCAL\n` +
  `Tipo de carne: ${Carne}\n` +
  `Quantidade: ${quantidade.toFixed(2)} Kg\n` +
  `Preço por Kg: R$ ${precoKg.toFixed(2)}\n` +
  `Total: R$ ${totalSemDesconto.toFixed(2)}\n` +
  `Tipo de pagamento: ${pagamentoCartao === "sim" ? "Cartão" : "Outro"}\n` +
  `Desconto: R$ ${desconto.toFixed(2)}\n` +
  `Valor a pagar: R$ ${valorFinal.toFixed(2)}`
);
