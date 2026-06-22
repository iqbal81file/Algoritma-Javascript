const prompt = require('prompt-sync')({ sigint : true});
let Angka = Number(prompt('Masukkan Angka 1-4 : '))

if (Angka == 1) {
  console.log('Satu')
}
else if (Angka == 2) {
  console.log('Dua')
}
else if (Angka == 3){
  console.log('Tiga')
}
else if (Angka == 4){
  console.log('Empat')
}
else {
  console.log('Angka yang dimasukkan Salah')
}