const prompt = require('prompt-sync')({ sigint : true});
let Tahun = Number(prompt(`Masukkan Tahun : `))
if (Tahun % 4 == 0 && Tahun % 100 != 0 || Tahun % 400 == 0){
  console.log(`Tahun Kabisat`)
}
else{
  console.log(`Bukan Tahun Kabisat`)
}