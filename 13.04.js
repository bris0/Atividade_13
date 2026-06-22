let pares = 0;
let impares = 0;

for (let i = 1; i <= 10; i++){
    let numero = Number(prompt(`Digite o ${i} número inteiro:`));
    
    if (numero % 2 === 0){
        pares++;
    }else{
        impares++;
    }
    }

alert(`Quantidade de números pares: ${pares} \n Quantidades de númeross impares: ${impares}`)