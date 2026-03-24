const prompt = require("prompt-sync")()
let i;
let numero;
let maior;
for(i=0;i<3; i++){
    numero=Number(prompt("Informe...: "));
    if(i==0){
        maior=numero;
    }
    else if(numero>maior){
        maior=numero;
    }
}
console.log(maior);