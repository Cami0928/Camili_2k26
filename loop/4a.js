const prompt = require("prompt-sync")()

let i;
let numero=0;
let soma=0;
for(i=0;i<10;i++){
    numero=Number(prompt("Informe o número da posição: "))
    soma=soma+numero;
    console.log(soma)
}