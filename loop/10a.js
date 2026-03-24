const prompt = require("prompt-sync")();
for(i=0; i<5; i+=2){
let senha = prompt("Digite sua senha: ");
if (senha === "1234"){
    console.log("Bem vindo!");
}
else {
    console.log("Acesso negado.")
}
}