const readlineSync = require('readline-sync');
let batas = parseFloat(readlineSync.question("Masukan batas: "));
function tampilkanGanjil(batas) {
  let hasil = [];
  for (let i = 1; i <= batas; i += 2) {
    hasil.push(i);
  }
  console.log(hasil.join(" "));
}

tampilkanGanjil(25);