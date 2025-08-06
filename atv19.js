let num1 = parseFloat(prompt("Digite o primeiro número:"));
let num2 = parseFloat(prompt("Digite o segundo número:"));

if (isNaN(num1) || isNaN(num2)) {
    alert("Digite números válidos.");
} else {
    let operacao = prompt("Qual operação deseja realizar? (+, -, *, /)");
    let resultado;

    if (operacao === "+") {
        resultado = num1 + num2;
    } else if (operacao === "-") {
        resultado = num1 - num2;
    } else if (operacao === "*") {
        resultado = num1 * num2;
    } else if (operacao === "/") {
        if (num2 === 0) {
            alert("divisão inválida");
            resultado = null;
        } else {
            resultado = num1 / num2;
        }
    } else {
        alert("Operação inválida.");
        resultado = null;
    }

    if (resultado !== null) {
        
        let parOuImpar;
        if (resultado % 2 === 0) {
            parOuImpar = "par";
        } else {
            parOuImpar = "ímpar";
        }

        
        let posOuNeg;
        if (resultado >= 0) {
            posOuNeg = "positivo";
        } else {
            posOuNeg = "negativo";
        }

        
        let intOuDec;
        if (resultado === Math.floor(resultado)) {
            intOuDec = "inteiro";
        } else {
            intOuDec = "decimal";
        }

        alert("Resultado: " + resultado +
              "\nÉ um número " + parOuImpar +
              ", " + posOuNeg +
              " e " + intOuDec + ".");
    }
}
