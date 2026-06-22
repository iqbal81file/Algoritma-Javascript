const prompt = require(`prompt-sync`)({ sigint : true});
let Jam = Number(prompt(`Massukkan Jam Berapa : `))
let Menit = Number(prompt(`Masukkan Menit Berapa : `))
let Detik = Number(prompt(`Masukkan Detik Berapa : `))
Detik = Detik + 1
if (Detik == 60) {
  Detik = 0
  Menit = Menit + 1
}
if (Menit == 60) {
  Menit = 0
  Jam = Jam + 1
}
if (Jam == 24) {
  Jam = 0
}
console.log(`${Jam}:${Menit}:${Detik}`)