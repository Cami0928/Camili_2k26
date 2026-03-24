const prompt = require("prompt-sync")();
let i;
let numero;
let soma = 0;
for(i=0; i<5; i++){
    if(numero!=0){
    numero= Number(prompt("Informe um número: "))
    soma=soma+numero;
    }
    else{
        soma = soma + numero;
    }
}
console.log(soma);
 
    
