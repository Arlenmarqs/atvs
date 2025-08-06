let angulo1 = parseFloat(prompt("Digite o valor do ângulo 1 (em graus):"));
let angulo2 = parseFloat(prompt("Digite o valor do ângulo 2 (em graus):"));
let angulo3 = parseFloat(prompt("Digite o valor do ângulo 3 (em graus):"));


function isTrianguloValido(a, b, c) {
    return (a + b + c === 180) && a > 0 && b > 0 && c > 0;
}

if (!isTrianguloValido(angulo1, angulo2, angulo3)) {
    alert("Triângulo inválido.");
} else {
    if (angulo1 === 90 || angulo2 === 90 || angulo3 === 90) {
        alert("Triângulo Retângulo");
    } else if (angulo1 > 90 || angulo2 > 90 || angulo3 > 90) {
        alert("Triângulo Obtusângulo");
    } else {
        alert("Triângulo Acutângulo");
    }
}
