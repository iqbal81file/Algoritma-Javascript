const prompt = require(`prompt-sync`)({ sigint : true})
let Huruf = prompt(`Masukkan Huruf Konsonan/Vokal : `)
if (Huruf == `a`|| Huruf == `i` || Huruf == `u`|| Huruf == `e` || Huruf == `o`||
    Huruf == `A`|| Huruf == `I` || Huruf == `U`|| Huruf == `E` || Huruf == `O`){
  console.log(`Huruf Vokal`)
}
else {
  console.log(`Huruf Konsonan`)
}