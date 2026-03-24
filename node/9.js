const prompt = require("prompt-sync")();

let c;
let f;
c=Number(prompt("informe a temperatura: "))
f=(c*9/5)+32;
if(f<50){
console.log("Frio!");
}
else if(f>=50 && f<=86){
    console.log("Temperatura agradavel.")
}
else{
    console.log("Muito quente!")
}