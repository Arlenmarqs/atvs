let salario = parseFloat(prompt("Digite o salário do colaborador:"));

let aumento;
let valorAumento;
let novoSalario;

if (salario <= 280) {
    aumento = 20;
} else if (salario > 280 && salario <= 700) {
    aumento = 15;
} else if (salario > 700 && salario < 1500) {
    aumentomento = 10;
} else {
    aumento = 5;
}

valorAumento = salario * (percentualAumento / 100);
novoSalario = salario + valorAumento;

alert(
    "Salário antes do reajuste: R$ " + salario.toFixed(2) + "\n" +
    "Percentual de aumento aplicado: " + percentualAumento + "%\n" +
    "Valor do aumento: R$ " + valorAumento.toFixed(2) + "\n" +
    "Novo salário após o aumento: R$ " + novoSalario.toFixed(2)
);
