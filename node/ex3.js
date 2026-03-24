const prompt = require("prompt-sync")()

let a = Number(prompt("Informe lado A: "));
let b = Number(prompt("Informe lado B: "));
let c = Number(prompt("Informe lado C: "));
if(A == B && A == C){
    console.log("Equilátero");
}
else if((A+B>C) && (A+C>B) && (B+C>A)){
    console.log("Escaleno");
}
else if((A==B) || (A==C) || (B==C)){
    console.log("Isósceles")
}
else{
    console.log("Inválido!")
}