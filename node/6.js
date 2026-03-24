const prompt = require("prompt-sync")()

let valor = Number(prompt("Informe o valor da compra: "));
let desconto = valor*10/100;
if(valor>=100){
console.log("O valor do desconto é: "+desconto);
}
else{
    console.log("Não tem desconto")
}