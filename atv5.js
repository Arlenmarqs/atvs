let a = 19;
let b =60;
let c = 15;


if (a === b || b === c || a === c) {
  console.log("Os valores devem ser diferentes.");
} else {
  
  let numeros = [a, b, c];
  

  numeros.sort(function(x, y) {
    return x - y;
  });
  
  console.log("Valores em ordem crescente: " + numeros.join(", "));
}
