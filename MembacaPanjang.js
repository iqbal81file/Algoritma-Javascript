const prompt = require('prompt-sync')({sigint : true})
let m, inci, kaki, yard
m = Number(prompt('Masukkan Satuan Meter : '))
inci = m * 39.37
kaki = m * 3.28
yard = m * 1.09
console.log(`  1 Inchi = ${inci} ,1 Kaki = ${kaki} ,1 Yard = ${yard}`)
