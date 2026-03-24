const prompt = require("prompt-sync")()
let numero = Number(prompt("Informe o número: "))
if(numero % 2 == 0){
    console.log("PAR")
}
else{
    console.log("ÍMPAR");
}