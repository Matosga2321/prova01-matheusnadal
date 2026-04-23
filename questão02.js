const prompt = require('prompt-sync')();
function exibirpares() {
    const numero = parseInt(prompt('Digite um número: '));
    console.log(`Números ímpares de 1 até ${numero}:`);
    for (let i = 1 ; i <= numero; i++) {//essa 
        if (i % 2 !== 0) {//deu erro nessa linha e na linha de cima, erro por numero.
            console.log(i);
        }
    }
}
exibirpares();1
//travei no meio do codigo, vou deixar grifado professor