const prompt = require("prompt-sync")({ sigin: true });

// pertukaran 2 nilai

let a = Number(prompt("masukkan nilai a: "));
let b = Number(prompt("masukkan nilai b: "));

let temp = a;
a = b;
b = temp;

console.log("Setelah ditukar:")
console.log("A =", a)
console.log("B =", b)