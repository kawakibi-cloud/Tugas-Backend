const readlineSync = require('readline-sync');
let nama = readlineSync.question("Masukan nama: ");
function tunjukanNama(nama) {
    console.log("Selamat pagi! Perkenalkan nama saya adalah  " + nama);
}
function sapa(nama, callback) {
    callback(nama);
}
sapa(nama, tunjukanNama);
