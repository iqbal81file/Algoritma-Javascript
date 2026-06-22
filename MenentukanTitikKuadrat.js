const prompt = require('prompt-sync')({ sigint: true});
X = Number(prompt('Masukkan Titik X : '));
Y = Number(prompt('Masukkan Titik Y : '));
if (X > 0 && Y > 0){
  console.log ('Titik P berada di Kuadrat I')
}
else if (X < 0 && Y > 0){
  console.log ('Titik P berada di Kuadrat II')
}
else if (X < 0 && Y < 0){
  console.log ('Titik P berada di Kuadrat III')
}
else if (X > 0 && Y < 0){
  console.log ('Titik P berada di Kuadrat IV')
}