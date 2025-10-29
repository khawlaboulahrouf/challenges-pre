const prompt = require("prompt-sync")();

let tableau = [1, 2, 3];

let x= tableau.length 

for (let i = x- 1; i >= 0; i--) {
  tableau.push(tableau[i]);
}

console.log("Tableau miroir :", tableau); 