const prompt = require('prompt-sync')({sigint : true});
let Gaji, Lembur, Uang, Nama, Golongan, Jam
nama= prompt(`Masukkan Nama Anda : `)
Golongan= prompt('Masukkan Golongan Anda : ')
Jam= Number(prompt('Massukkan jam Kerja : '))

if (Golongan == "A"){
  Uang = 4000
}
else if (Golongan == "B"){
  Uang = 5000
}
else if (Golongan == "C"){
  Uang = 6000
}
else if (Golongan == "D"){
  Uang = 7500
}
else{
  console.log('Golongan Hanya dari A-D')
}

if (Jam <= 48){
  Gaji = Jam * Uang;
}
else if (Jam >= 48){
  Lembur = Jam - 48
  Gaji = (48 * Uang) + (Lembur * 3000)
}

console.log(`-----------Hasil-------------`)
console.log(`Nama : ${nama}`)
console.log(`Golongan : ${Golongan}`)
console.log (`Gaji Mingguan = ${Gaji}`)