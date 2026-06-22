const prompt = require(`prompt-sync`)({ sigint : true});
let Belanja = Number(prompt(`Masukkan Nilai Belanja : `))

let Hasil = Math.floor(Belanja / 25) * 25

console.log(`Hasil Pembulatan Harga = ${Hasil}`)