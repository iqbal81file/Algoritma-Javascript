const prompt = require("prompt-sync")({ sigin: true });

// pertukaran 3 nilai

let a = Number(prompt("masukkan nilai a: "));
let b = Number(prompt("masukkan nilai b: "));
let c = Number(prompt("masukkan nilai c: "));

let temp = a;
a = b;
b = c;
c = temp;

console.log("Setelah ditukar:")
console.log("A =", a)
console.log("B =", b)
console.log("C =", c)
