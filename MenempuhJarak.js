const prompt = require('prompt-sync')({ sigint : true});
let cm = Number(prompt("x : "))

let km = Math.floor(cm / 100000);
cm = cm % 100000
let m = Math.floor(cm / 100);
cm = cm % 100

console.log (`Km ${km}, m ${m}, cm ${cm}`)