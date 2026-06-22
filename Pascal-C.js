const prompt = require(`prompt-sync`)({ sigint: true });
// console.log(`Soal 1 : Membaca Bilangan Kelipatan 4`)
// console.log(`Soal 2 : Menghitung Diskon dan Total Belanja`)
// console.log(`Soal 3 : Mengurutkan 3 Bilangan`)
// console.log(`Soal 4 : Membaca Segitiga Siku-Siku, Segitiga Lancip Dan Segitiga tumpul`)
// console.log(`Soal 5 : Mengubah Karakter Digit menjadi Integer`)
// console.log(`Soal 6 : Membulatkan nilai belanja ke pecahan Terendah`)
// console.log(`Soal 7 : Membulatkan Angka Romawi`)
// console.log(`Soal 8 : Membatasi Nilai Pixel`)
// console.log(`Soal 9 : Mengecek Berat Badan Ideal`)
let Pilihan = Number(prompt(`Pilihlah Soal dari No 1-9 : `))
if (Pilihan == `1`) {
  console.log(`------Soal 1-----`)
  Bilangan = Number(prompt(`Masukkan Bilangan : `))
  if (Bilangan % 4 == 0) {
    console.log(`Kelipatan 4`)
  }
  else {
    console.log(`Bukan Bilangan 4`)
  }
}