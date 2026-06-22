let maior = null;
let menor = null;

while (true) {
    let numero = parseInt(prompt("Digite um número inteiro positivo (ou 0 para parar):"));

    if (numero === 0) {
        break;
    }

    if (!isNaN(numero) && numero > 0) {
        if (maior === null || numero > maior) {
            maior = numero;
        }
        if (menor === null || numero < menor) {
            menor = numero;
        }
    }
}

if (maior !== null) {
    console.log("Maior número digitado: " + maior);
    console.log("Menor número digitado: " + menor);
} else {
    console.log("Nenhum número positivo foi digitado.");
}
