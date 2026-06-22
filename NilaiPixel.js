const prompt = require(`prompt-sync`)({ sigint : true});
let Pixel = Number(prompt(`Masukkan Nilai Pixel : `))

if (Pixel > 225) {
  Pixel = 255
}
else if (Pixel < 0) {
  Pixel = 0
}
console.log(`Hasilnya : ${Pixel}`)