const prompt = require('prompt-sync')({ sigint : true})

let x = Number(prompt("Masukkan Jumlah Hari : "))

let Tahun = Math.floor(x / 365)
let SisaH = x % 365;

let Bulan = Math.floor(SisaH / 30)
let Hari = SisaH % 30

console.log(`${Tahun} Tahun , ${Bulan} Bulan , ${Hari} Hari`)