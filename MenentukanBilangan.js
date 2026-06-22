const prompt = require('prompt-sync')({ sigint : true});
Angka = Number(prompt(' Masukkan angka : '))
if  (Angka > 0){
  console.log('Angkanya Positif')
}
else if (Angka < 0){
  console.log('Angkanya Negatif')
}
else {
  console.log('Nol')
}