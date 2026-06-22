let k = parseInt(prompt("Digite um número inteiro K:"));

if (!isNaN(k) && k > 0) {
    let a = 0;
    let b = 1;
    
    for (let i = 1; i <= k; i++) {
        console.log(a);
        let proximo = a + b;
        a = b;
        b = proximo;
    }
} else {
    console.log("Por favor, digite um número inteiro maior que 0.");
}



