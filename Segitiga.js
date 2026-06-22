const prompt = require(`prompt-sync`)({sigint : true});
let A = Number(prompt(`Masukkan Sisi A : `))
let B = Number(prompt(`Masukkan Sisi B : `))
let C = Number(prompt(`Masukkan Sisi C : `))
let Hasil = (A * A) + (B * B);
if (Hasil == C * C){
  console.log(`Segitiga Siku Siku`)
}
else if (Hasil > C * C){
  console.log(`Segitiga Lancip`)
}
else{
  console.log(`Segitiga Tumpul`)
}