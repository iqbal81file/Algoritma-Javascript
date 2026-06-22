const prompt = require(`prompt-sync`)({ sigint : true});
Bilangan = Number(prompt(`Masukkan Bilangan : `))
if (Bilangan % 4 == 0){
  console.log(`Kelipatan 4`)
}
else {
  console.log(`Bukan Bilangan 4`)
}