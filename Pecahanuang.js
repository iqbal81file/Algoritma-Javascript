const prompt = require('prompt-sync')({sigint : true});
let uang, Seribu, limaratus, seratus, limapuluh, dualima
uang = Number(prompt("Masukkan Nilai Rupiah : "))

Seribu = Math.floor(uang / 1000)
uang = uang % 1000
limaratus = Math.floor(uang / 500)
uang = uang % 500
seratus = Math.floor(uang / 100)
uang = uang % 100
limapuluh = Math.floor(uang / 50)
uang = uang % 50
dualima = Math.floor(uang/25)
uang = uang % 25

console.log (`${Seribu} 1000 , ${limaratus} 500 , ${seratus} 100 , ${limapuluh} 50 , ${dualima} 25`)