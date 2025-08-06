let numero = parseFloat(prompt("Digite um número:"));

if (isNaN(numero)) {
    alert("Por favor, digite um número válido.");
} else {
    if (numero === Math.floor(numero)) {
        alert(numero + " é um número inteiro.");
    } else {
        alert(numero + " é um número decimal.");
    }
}
