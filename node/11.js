const prompt = require("prompt-sync")();
let preco = Number(prompt("Informe a velocidade: "));
if(preco < 60){
    console.log("Dentro do limite!")
}
else if(preco>=61 && preco <=80){
    console.log("Multa leve!");
}
else{
    console.log("Multa grave!");
}