const prompt = require("prompt-sync")();
let chaine = prompt("entrer votre chaine : ")
let compter = 0
for(let i = 0 ;i<chaine.length ; i++){
    if(chaine[i]=="a" || chaine[i]=="o" || chaine[i]=="i" || chaine[i]=="e" || chaine[i]=="u"){
        compter++;
    }
}
console.log("nombre voyelle est : " ,compter)



