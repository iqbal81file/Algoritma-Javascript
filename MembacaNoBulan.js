const prompt = require(`prompt-sync`)({ sigint: true });
let Bulan = Number(prompt(`Masukkan Angka Bulan : `));
console.log(`-----------------`)
if (Bulan == 1) {
  console.log(`Januari`)
  console.log(`Jumlah Hari = 31`)
}
else if (Bulan == 2) {
  let Tahun = Number(prompt(`Masukkan Tahun : `))
  console.log(`Februari`)
  if (Tahun % 4 == 0) {
    console.log(`Jumlah Hari = 29`)
    console.log(`Tahun Kabisat`)
  }
  else {
    console.log(`Jumlah Hari = 28`)
    console.log(`Bukan Tahun Kabisat`)
  }
}
else if (Bulan == 3) {
  console.log(`Maret`)
  console.log(`Jumlah Hari = 31`)
}
else if (Bulan == 4) {
  console.log(`April`)
  console.log(`Jumlah Hari = 30`)
}
else if (Bulan == 5) {
  console.log(`Mei`)
  console.log(`Jumlah Hari = 31`)
}
else if (Bulan == 6) {
  console.log(`Juni`)
  console.log(`Jumlah Hari = 30`)
}
else if (Bulan == 7) {
  console.log(`Juli`)
  console.log(`Jumlah Hari = 31`)
}
else if (Bulan == 8) {
  console.log(`Agustus`)
  console.log(`Jumlah Hari = 31`)
}
else if (Bulan == 9) {
  console.log(`September`)
  console.log(`Jumlah Hari = 30`)
}
else if (Bulan == 10) {
  console.log(`Oktober`)
  console.log(`Jumlah Hari = 31`)
}
else if (Bulan == 11) {
  console.log(`November`)
  console.log(`Jumlah Hari = 30`)
}
else if (Bulan == 12) {
  console.log(`Desember`)
  console.log(`Jumlah Hari = 31`)
}
else {
  console.log(`Masukkan Angka Bulan 1-12`)
}
