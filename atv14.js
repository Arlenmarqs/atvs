let a = parseFloat(prompt("Digite o valor de a:"));
let b = parseFloat(prompt("Digite o valor de b:"));
let c = parseFloat(prompt("Digite o valor de c:"));

if (a === 0) {
    alert(" O valor de 'a' não pode ser zero.");
} else {
    let delta = b * b - 4 * a * c;

    if (delta < 0) {
        alert("A equação não possui raízes reais ( delta < 0 ).");
    } else if (delta === 0) {
        let x = -b / (2 * a);
        alert("A equação possui uma raiz real:\n" + "x = " + x.toFixed(2));
    } else {
        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);
        alert(
            "A equação possui duas raízes reais:\n" +
            "x1 = " + x1.toFixed(2) + "\n" +
            "x2 = " + x2.toFixed(2)
        );
    }
}
