const prompt = require(`Prompt-sync`)({ sigint : true});
let Harga = Number(prompt(`Masukkan Total Belanja : `))
let Diskon = 0
if (Harga > 100000) {
  Diskon = Harga * 10 / 100
}
else {
  Diskon = 0
}
Total = Harga - Diskon
console.log(`Diskon = ${Diskon}`)
console.log(`Total Bayar = ${Total}`)