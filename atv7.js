
let lados = parseInt(prompt("Digite o número de lados:"));
let tamanho;

if (lados < 3) {
    alert("NÃO É UM POLÍGONO.");
} else if (lados > 5) {
    alert("POLÍGONO NÃO IDENTIFICADO.");
} else {
    tamanho = parseFloat(prompt("Digite o tamanho do lado (em cm):"));

    if (isNaN(tamanho) || tamanho <= 0) {
        alert("Valor de tamanho inválido.");
    } else {
        function areaTrianguloEquilatero(lado) {
            return (Math.pow(lado, 2) * Math.sqrt(3)) / 4;
        }

        if (lados === 3) {
            let area = areaTrianguloEquilatero(tamanho);
            alert("TRIÂNGULO : " + area.toFixed(2) + " cm²");
        } else if (lados === 4) {
            let area = Math.pow(tamanho, 2);
            alert("QUADRADO : " + area.toFixed(2) + " cm²");
        } else if (lados === 5) {
            alert("PENTÁGONO");
        }
    }
}
