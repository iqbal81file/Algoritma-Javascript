const prompt = require(`prompt-sync`)({ sigint : true})
console.log(`A. Karakter digit yang di baca diasumsikan sudah beanr terletak dalam rentang '0'..'9'`)
console.log(`B. Angka di baca hanya 0-9, jika selain angka hasilnya -99`)
let Pilihan = prompt(`Pilihan A/B : `)
if (Pilihan == `A`) {
  let Digit = prompt(`Masukkan Digit : `)
  let Angka = Number(Digit)
  console.log(`Hasil : ${Angka}`)
}
if (Pilihan == `B`) {
  let Digit = prompt (`Masukkan Digit : `)
  if (Digit >= `0` && Digit <=`9`) {
    let Angka = Number(Digit)
    console.log(`Hasil = ${Angka}`)
  }
  else {
    console.log(`-99`)
  }
}