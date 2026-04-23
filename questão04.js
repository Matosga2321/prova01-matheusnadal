const prompt = require('prompt-sync')();
function verificarConsoante() {
    const letra = prompt('Digite uma letra: ').toLowerCase();
    const consoantes = 'aeiou';
    if (consoantes.includes(letra)) {
        console.log(`${letra}, é uma vogal.`);
    } else {
        console.log(`${letra}, não é uma vogal.`);
    }
 }
 verificarConsoante()
 // salvou dms professor