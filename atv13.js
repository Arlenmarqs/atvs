let nota1 = parseFloat(prompt("Digite a primeira nota:"));
let nota2 = parseFloat(prompt("Digite a segunda nota:"));

let media = (nota1 + nota2) / 2;
let rank;
let situacao;

if (media >= 9.0 && media <= 10.0) {
    rank = "A";
    situacao = "ESCAPOU";
} else if (media >= 7.5 && media < 9.0) {
    rank = "B";
    situacao = "ESCAPOU";
} else if (media >= 6.0 && media < 7.5) {
    rank = "C";
    situacao = "ESCAPOU";
} else if (media >= 4.0 && media < 6.0) {
    rank = "D";
    situacao = "SE LASCOU ";
} else if (media >= 0.0 && media < 4.0) {
    rank = "E";
    situacao = "SE LASCOU ";
}

alert(
    "Nota 1: " + nota1.toFixed(1) + "\n" +
    "Nota 2: " + nota2.toFixed(1) + "\n" +
    "Média: " + media.toFixed(1) + "\n" +
    "Rank: " + rank + "\n" +
    "Situação: " + situacao
);
