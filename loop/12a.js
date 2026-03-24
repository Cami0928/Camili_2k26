const prompt = require("prompt-sync")()
let nome;
let idade;
let n1;
let n2;
let media=0;
for(i=0; i<=6; i+=2){
    nome=prompt("Informe o nome do usuario: ")
    idade= Number(prompt("Informe a idade: "))
}
 media = (n1+n2)/2;
console.log("A média é: "+media);

if(media >=18){
    console.log("maior de idade!")
}
else{
    console.log("menor de idade!")
}