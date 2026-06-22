
function calcularTabuada(numeroBase) {
    console.log(`--- TABUADA DO ${numeroBase} ---`);
    
   
    for (let i = 1; i <= 10; i++) {
        let resultado = numeroBase * i;
        console.log(`${numeroBase} x ${i} = ${resultado}`);
        alert(`${numeroBase} x ${i} = ${resultado}`)
    }
}


let entrada = prompt("Qual tabuada você quer ver?");
let numeroEscolhido = Number(entrada);


calcularTabuada(numeroEscolhido);
    