const prompt = require(`prompt-sync`)({ sigint : true});
let Tinggi = Number(prompt(`Masukkan Tinggi Anda : `))
let Berat = Number(prompt(`Masukkan Berat Badan Anda : `))

let Ideal = (Tinggi - 100) - (10 / 100 * (Tinggi - 100))
if (Berat >= Ideal - 2 && Berat <= Ideal + 2) {
  console.log(`Ideal`)
}
else {
  console.log(`Tidak Ideal`)
}