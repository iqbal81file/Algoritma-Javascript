const prompt = require(`prompt-sync`)({ sigint : true })
let Tanggal1, Bulan1, Tahun1, Tanggal2, Bulan2, Tahun2, Itung, CTahun, CBulan, Hari, Total1, Total2
console.log(`-------Tanggal,Bulan,Tahun Pertama--------`)

Tanggal1 = Number(prompt(`Masukkan Tanggal Pertama : `))
Bulan1 = Number(prompt(`Masukkan Bulan Pertama : `))
Tahun1 = Number(prompt(`Masukkan Tahun Pertama : `))

console.log(`-------Tanggal,Bulan,Tahun Kedua--------`)

Tanggal2 = Number(prompt(`Masukkan Tanggal Kedua : `))
Bulan2 = Number(prompt(`Masukkan Bulan Kedua : `))
Tahun2 = Number(prompt(`Masukkan Tahun Pertama : `))

Total1 = (Tahun1 * 365) + (Bulan1 * 30) + Tanggal1
Total2 = (Tahun2 * 365) + (Bulan2 * 30) + Tanggal2

Itung = Math.abs(Total2 - Total1)
CTahun = Math.floor(Itung / 365)
Itung = Itung % 365

CBulan = Math.floor(Itung / 30)
Itung = Itung % 30

Hari = Itung
console.log(`Tahun : ${CTahun}`)
console.log(`Bulan : ${CBulan}`)
console.log(`Hari : ${Hari}`)