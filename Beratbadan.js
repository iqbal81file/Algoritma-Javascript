const prompt = require('prompt-sync')({ sigint: true });
console.log("Pria")
console.log("Wanita")
let Tanya = prompt("Masukkan Gender Anda : ");

if (Tanya == "Pria"){
let tinggi = Number(prompt(`Masukkan Tinggi Badan Anda :`));
Hasil1 = (tinggi - 100) - 0.1;
console.log(`Berat badan ideal : ${Hasil1}`);
}
else if (Tanya == "Wanita"){
let tinggi = Number(prompt(`Masukkan Tinggi Badan Anda :`));
Hasil = (tinggi - 100) - 0.15
console.log(`Berat badan ideal : ${Hasil}`);
}
