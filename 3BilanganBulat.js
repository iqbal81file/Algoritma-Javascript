const prompt = require(`prompt-sync`)({ sigint : true})
let A = Number(prompt(`Masukkan Nilai A : `))
let B = Number(prompt(`Masukkan Nilai B : `))
let C = Number(prompt(`Masukkan Nilai C : `))
let Temp
if (A > B){
  Temp = A
  A = B
  B = Temp
}
if (A > C){
  Temp = A
  A = C
  C = Temp
}
if (B > C){
  Temp = B
  B = C
  C = Temp
}
console.log(`${A},${B},${C}`)