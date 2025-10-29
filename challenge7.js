const prompt = require("prompt-sync")();

let mot = prompt("entrer votre mot :  ")
let inverse =mot.split("").reverse().join("")
if (mot == inverse ){
    console.log(mot, "true")
}else{
    console.log(mot,"false")
}
