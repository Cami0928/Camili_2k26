const prompt = require("prompt-sync")();

let usuario = prompt("Digite seu úsuario: ");
if (usuario === "admin" || usuario === "Admin" || usuario === "ADMIN"){
    console.log("Bem vindo, " + usuario + "!");
}
else {
    console.log("Acesso negado.")
}