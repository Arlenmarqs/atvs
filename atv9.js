let lado1 = parseFloat(prompt("Digite o comprimento do lado 1:"));
let lado2 = parseFloat(prompt("Digite o comprimento do lado 2:"));
let lado3 = parseFloat(prompt("Digite o comprimento do lado 3:"));


function isTrianguloValido(a, b, c) {
    return (a + b > c) && (a + c > b) && (b + c > a);
}

if (!isTrianguloValido(lado1, lado2, lado3)) {
    alert("Triângulo inválido.");
} else {
    if (lado1 === lado2 && lado2 === lado3) {
        alert("Triângulo Equilátero");
    } else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
        alert("Triângulo Isósceles");
    } else {
        alert("Triângulo Escaleno");
    }
}
