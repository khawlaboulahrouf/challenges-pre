const prompt = require("prompt-sync")();

let liste = [2, 4, -6, -3, 5, 7];
let somme = 0;

for (let i = 0; i < liste.length; i++) {
  if (liste[i] < 0) {
    break; 
  }
  somme += liste[i];
}

console.log("La somme est :", somme); 