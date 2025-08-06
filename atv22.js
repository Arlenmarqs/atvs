let kgMor = parseFloat(prompt("Digite a quantidade de morangos (Kg):"));
let kgMac = parseFloat(prompt("Digite a quantidade de maçãs (Kg):"));

let precoMor;
let precoMac;


if (kgMor <= 5) {
    precoMor = 2.50;
} else {
    precoMor = 2.20;
}


if (kgMac <= 5) {
    precoMac = 1.80;
} else {
    precoMac = 1.50;
}


let valorMor = kgMor * precoMor;
let valorMac = kgMac * precoMac;


let totalKg = kgMor + kgMac;
let totalValor = valorMor + valorMac;


if (totalKg > 8 || totalValor > 25) {
    totalValor = totalValor * 0.9;
}


alert(`NOTA FISCAL :
 Morangos: ${kgMor} Kg x R$ ${precoMor.toFixed(2)} = R$ ${valorMor.toFixed(2)}
 Maçãs: ${kgMac} Kg x R$ ${precoMac.toFixed(2)} = R$ ${valorMac.toFixed(2)}
Total de Kg: ${totalKg} Kg
Valor final a pagar: R$ ${totalValor.toFixed(2)}`);
