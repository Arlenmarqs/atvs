let numero = parseInt(prompt("Digite um número inteiro menor que 1000:"));

if (numero < 0 || numero >= 1000 || isNaN(numero)) {
    alert("Por favor, digite um número válido entre 0 e 999.");
} else {
    let centenas = Math.floor(numero / 100);
    let dezenas = Math.floor((numero % 100) / 10);
    let unidades = numero % 10;

    let resposta = [];

    if (centenas > 0) {
        resposta.push(centenas + " " + (centenas === 1 ? "centena" : "centenas"));
    }
    if (dezenas > 0) {
        resposta.push(dezenas + " " + (dezenas === 1 ? "dezena" : "dezenas"));
    }
    if (unidades > 0 || numero === 0) {
        resposta.push(unidades + " " + (unidades === 1 ? "unidade" : "unidades"));
    }

    let frase = resposta.join(', ');
    
    
    if (resposta.length > 1) {
        let ultimaVirgula = frase.lastIndexOf(',');
        frase = frase.slice(0, ultimaVirgula) + " e" + frase.slice(ultimaVirgula + 1);
    }

    alert(numero + " = " + frase);
}
