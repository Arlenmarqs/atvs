let data = prompt("Digite uma data no formato dd/mm/aaaa:");

function dataValida(data) {
    
    let formato = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    let resultado = formato.exec(data);

    if (!resultado) {
        return false;
    }

    let dia = parseInt(resultado[1]);
    let mes = parseInt(resultado[2]);
    let ano = parseInt(resultado[3]);

    
    if (mes < 1 || mes > 12) {
        return false;
    }

    
    let diasPorMes = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    
    if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)) {
        diasPorMes[1] = 29;
    }

    
    if (dia < 1 || dia > diasPorMes[mes - 1]) {
        return false;
    }

    return true;
}

if (dataValida(data)) {
    alert(" A data é válida: " + data);
} else {
    alert(" Data inválida. Use o formato correto com ( / ) e valores reais.");
}
