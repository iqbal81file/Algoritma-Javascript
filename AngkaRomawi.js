const prompt = require(`prompt-sync`)({ sigint : true});
let Pilihan = prompt(`Pilih A / B : `)
let Romawi = ``
if (Pilihan == `A`){
  let Angka = Number(prompt(`Masukkan Angka 1-10 Untuk Angka Romawi : `))
  if (Angka == `1`){
    console.log(`I`)
  }
  else if (Angka == `2`){
    console.log(`II`)
  }
  else if (Angka == `3`){
    console.log(`III`)
  }
  else if (Angka == `4`){
    console.log(`IV`)
  }
  else if (Angka == `5`){
    console.log(`V`)
  }
  else if (Angka == `6`){
    console.log(`VI`)
  }
  else if (Angka == `7`){
    console.log(`VII`)
  }
  else if (Angka == `8`){
    console.log(`VIII`)
  }
  else if (Angka == `9`){
    console.log(`IX`)
  }
  else if (Angka == `10`){
    console.log(`X`)
  }
}
else if (Pilihan == `B`){
  let Angka2 = Number(prompt(`Masukkan Angka : `))
  while (Angka2 >= 1000){
    Romawi += `M`
    Angka2 -= 1000
  }
  if (Angka2 >= 900) {
    Romawi += `CM`
    Angka2 -= 900
}
  else if (Angka2 >= 500){
    Romawi += `D`
    Angka2 -= 500
  }
  
  else if (Angka2 >= 400){
    Romawi += `CD`
    Angka2 -= 400
  }
  while (Angka2 >= 100){
    Romawi += `C`
    Angka2 -= 100
  }

  if (Angka2 >= 90) {
    Romawi += `XC`
    Angka2 -= 90
  }
  else if (Angka2 >= 50) {
    Romawi += `L`
    Angka2 -= 50
  }
  else if (Angka2 >= 40) {
    Romawi += `XL`
    Angka2 -= 40
  }
  while (Angka2 >= 10){
    Romawi += `X`
    Angka2 -= 10
  }
  if (Angka2 == 9){
    Romawi += `IX`
    Angka2 -= 9
  }
  else if (Angka2 >= 5){
    Romawi += `V`
    Angka2 -= 5;
  }
  else if (Angka2 == 4) {
    Romawi += `IV`
    Angka2 -= 4
  }
  while (Angka2 >= 1) {
    Romawi += `I`
    Angka2 -= 1
  }
  console.log(`Angka Romawi : ${Romawi}`)
}
else {
  console.log(`Hanya Bisa Masukkan Huruf A/B!`)
}
