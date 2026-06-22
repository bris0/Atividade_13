

let valorTotal = 0;

for (let i = 1; i <= 10; i++) {
    
    let preco = Number(prompt(`Digite o preço do produto ${i}:`));
    
    
    valorTotal += preco;
}

console.log(`Compra finalizada!
\nO valor total gasto foi: R$ ${valorTotal}`);
alert(`Compra finalizada!
\nO valor total gasto foi: R$ ${valorTotal}`);
