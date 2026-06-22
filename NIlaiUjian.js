const prompt = require('prompt-sync')({ sigint : true});
nilai = Number(prompt('Masukkan Nilai Ujian anda : '))

if (nilai >= 80){
  console.log ('Nilai anda A')
}
else if (nilai >= 70){
  console.log ('Nilai anda B')
}
else if (nilai >= 55){
  console.log ('Nilai anda C')
}
else if (nilai >= 40){
  console.log ('Nilai anda D')
}
else if (nilai <= 40){
  console.log ('Nilai anda E')
}
else {
  console.log('Harus Angka')
}