const prompt = require("prompt-sync")({ sigin: true });

// Konversi waktu dari detik ke jam, menit, dan detik
let waktu = Number(prompt("input waktu dalam detik: "));

let jam = parseInt(waktu / 3600)
let sisa = waktu % 3600
let menit = parseInt(sisa / 60)
let detik = sisa % 60

console.log(`${jam} jam, ${menit} menit, ${detik} detik`)