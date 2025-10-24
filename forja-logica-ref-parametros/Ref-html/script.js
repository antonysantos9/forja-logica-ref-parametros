function calc() {
    var num1 = parseFloat(document.getElementById('n1').value);
    var num2 = parseFloat(document.getElementById('n2').value);
    var operador = document.getElementById('operador').value;
    var resultado;

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById('resultado').textContent = "Preencha os dois números!";
        return;
    }

    switch (operador) {
        case '+':
            resultado = num1 + num2;
            break;
        case '-':
            resultado = num1 - num2;
            break;
        case '*':
            resultado = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                resultado = "Erro: divisão por zero!";
            } else {
                resultado = num1 / num2;
            }
            break;
        default:
            resultado = "Operador inválido";
            break;
    }

    document.getElementById('resultado').textContent = resultado;
}

