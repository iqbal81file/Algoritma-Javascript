const prompt = require('prompt-sync')({sigint : true});
let Gaji, Lembur
let Jam= Number(prompt('Massukkan jam Kerja : '))
if (Jam <= 48){
  Gaji = Jam * 20000;
  console.log (`Upah Mingguan = ${Gaji}`)
}
else if (Jam >= 48){
  Lembur = Jam - 48
  Gaji = (48 * 2000) + (Lembur * 3000)
  console.log (`Upah Mingguan = ${Gaji}`)
}