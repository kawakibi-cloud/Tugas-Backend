const readlineSync = require('readline-sync');
let jam = parseFloat(readlineSync.question("Masukan waktu: "));
if (jam >= 6 && jam < 11) {
    console.log("Sekarang adalah Pagi")
} else if (jam >= 11 && jam < 15) {
    console.log("Sekarang adalah Siang")
} else if (jam >= 15 && jam < 19) {
    console.log("Sekarang adalah Sore")
} else if ((jam >= 19 && jam <= 24) || (jam >= 0 && jam < 3)) {
    console.log("Sekarang adalah Malam")
} else if (jam >= 3 && jam < 6) {
    console.log("Sekarang adalah Dini Hari")
} else {
    console.log("Waktu tidak valid")
}