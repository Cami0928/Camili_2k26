const prompt = require("prompt-sync")()

let a = Number(prompt("Informe lado A: "));
let b = Number(prompt("Informe lado B: "));
let c = Number(prompt("Informe lado C: "));
if((c < a + b ) && (b + c < a) && (b + c < a)){
    console.log("Forma um triângulo");
}
else {
    console.log("Não forma um triângulo")
}