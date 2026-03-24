const prompt = require("prompt-sync")();
let preco = Number(prompt("Informe o preço: "));
if(preco < 50){
    console.log("Produto básico!")
}
else if(preco>=51 && preco <=200){
    console.log("Produto intermediário!");
}
else{
    console.log("Poduto premium!");
}