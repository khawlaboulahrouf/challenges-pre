const prompt = require("prompt-sync")();

let tableau = [1, 2, 2, 3, 4, 4, 5];


for (let i = 0; i < tableau.length; i++) {
    for(let j=i+1;j<tableau.length;j++){
        if(tableau[i]==tableau[j]){
        tableau.splice(j,1);
        }
    }
  }
console.log(tableau)
