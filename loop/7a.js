const prompt = require("prompt-sync")()
let i;
let numero;
let ímpar;
let par;
for(i=0;i<8; i++){
    numero=Number(prompt("Informe...: "));
    if(i==0){
        ímpar=numero;
    }
    else if(numero>ímpar){
        maior=numero;
    }
}
console.log(maior);