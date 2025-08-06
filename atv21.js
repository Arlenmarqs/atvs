let litros = parseFloat(prompt("Digite a quantidade de litros vendidos:"));
let tipo = prompt("Digite o tipo de combustível (A para álcool, G para gasolina):").toUpperCase();

let oLitro;
let descPorLitro;

if (tipo === "A") {
    oLitro = 1.90;
    if (litros <= 20) {
        descPorLitro = 0.03;
    } else {
        descPorLitro = 0.05;
    }
} else if (tipo === "G") {
    oLitro = 2.50;
    if (litros <= 20) {
        descPorLitro = 0.04;
    } else {
        descPorLitro = 0.06;
    }
} else {
    alert("Tipo de combustível inválido!");
    desPorLitro = null;
}

if (descPorLitro !== null) {
    let valorSemDesconto = litros * oLitro;
    let valorDesconto = valorSemDesconto * descPorLitro;
    let valorAPagar = valorSemDesconto - valorDesconto;

    alert(`Tipo: ${tipo === "A" ? "Álcool" : "Gasolina"}\n` +
          `Litros vendidos: ${litros.toFixed(2)}\n` +
          `Preço por litro: R$ ${oLitro.toFixed(2)}\n` +
          `Desconto total: R$ ${valorDesconto.toFixed(2)}\n` +
          `Valor a pagar: R$ ${valorAPagar.toFixed(2)}`);
}
