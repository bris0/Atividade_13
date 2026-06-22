function verificarPrimo(numero) {
    if (numero <= 1) {
        return "Não Primo";
    }

    let divisores = 0;

    for (let i = 1; i <= numero; i++) {
        if (numero % i === 0) {
            divisores += 1;
        }
    }

    if (divisores === 2) {
        return "Primo";
    } else {
        return "Não Primo";
    }
}

const numeroUsuario = parseInt(prompt("Digite um número inteiro positivo:"));
const resultado = verificarPrimo(numeroUsuario);
console.log("O número " + numeroUsuario + " é: " + resultado);
