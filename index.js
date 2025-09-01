
// 7vendayChallenge-D4 - Juego de adivinar el número (Node.js)

// --- Versión con número fijo ---
// const numeroSecreto = 7;

// --- Versión con número aleatorio ---
const minimo = 0;
const maximo = 10;
const numeroSecreto = Math.floor(Math.random() * (maximo - minimo + 1) + minimo);

let intentos = 3;
let acierto = false;

const prompt = require("prompt-sync")();

console.log("🎲 Bienvenido al juego de adivinar el número!");
console.log(`Tienes ${intentos} intentos para adivinar un número entre ${minimo} y ${maximo}.\n`);

while (intentos > 0) {
  let intento = Number(prompt("👉 Ingresa tu número: "));

  if (intento === numeroSecreto) {
    console.log("🎉 ¡Felicidades! Adivinaste el número secreto 🎉");
    acierto = true;
    break;
  } else {
    intentos--;
    if (intentos > 0) {
      console.log(`❌ Incorrecto. Te quedan ${intentos} intentos.\n`);
    }
  }
}

if (!acierto) {
  console.log(`😢 Lo siento, no adivinaste. El número era: ${numeroSecreto}`);
}
