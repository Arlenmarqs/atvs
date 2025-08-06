let valorHora = parseFloat(prompt("Digite o valor da sua hora (R$):"));
let horasTrabalhadas = parseFloat(prompt("Digite a quantidade de horas trabalhadas no mês:"));

let salariobruto = valorHora * horasTrabalhadas;

let IR;
if (salariobruto <= 900) {
    IR = 0;
} else if (salariobruto <= 1500) {
    IR = 5;
} else if (salariobruto <= 2500) {
    IR = 10;
} else {
    IR = 20;
}

let descontoIR = salariobruto * (IR / 100);
let descontoINSS = salariobruto * 0.10;
let descontosindicato = salariobruto * 0.03;
let fgts = salariobruto * 0.11;

let totalDescontos = descontoIR + descontoINSS + descontosindicato;
let salarioLiquido = salariobruto - totalDescontos;


alert(
    "Salário Bruto: (" + valorHora + " * " + horasTrabalhadas + ") : R$ " + salariobruto.toFixed(2) + "\n" +
    " IR (" + IR + "%)                     : R$ " + descontoIR.toFixed(2) + "\n" +
    " INSS (10%)                  : R$ " + descontoINSS.toFixed(2) + "\n" +
    " Sindicato (3%)             : R$ " + descontosindicato.toFixed(2) + "\n" +
    "FGTS (11%)                     : R$ " + fgts.toFixed(2) + "\n" +
    "Total de descontos             : R$ " + totalDescontos.toFixed(2) + "\n" +
    "Salário Líquido                : R$ " + salarioLiquido.toFixed(2)
);
