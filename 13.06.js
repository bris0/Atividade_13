function calcularFatorial(numero) {
    if (numero < 0 || isNaN(numero)) {
        return "Por favor, insira um número inteiro positivo válido.";
    }

    let fatorial = 1;

    for (let i = numero; i > 1; i--) {
        fatorial *= i;
    }

    return fatorial;
}

const entradaUsuario = prompt("Digite um número inteiro positivo:");
const numeroInformado = parseInt(entradaUsuario);
const resultado = calcularFatorial(numeroInformado);

alert(`O fatorial de ${numeroInformado} é: ${resultado}`);


