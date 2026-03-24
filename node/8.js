const prompt = require("prompt-sync")();
let n1 = Number(prompt("Digite o primeiro número: "))
let n2 = Number(prompt("Digite o segundo número: "))
if (n1>n2) {
    console.log("O maior número é: "+n1);
}else if(n2>n1){
    console.log("O maior número é: "+n2);
}else{
    console.log("Os números são iguais.");
}