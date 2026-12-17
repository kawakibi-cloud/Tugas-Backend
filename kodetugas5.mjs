import { data } from "./datanya.mjs"; // Import & Export

class DataMahasiswaError extends Error {
  constructor(message, options = {}) {
    super(message);
    this.name = this.constructor.name;
    this.code = options.code || "DATA_MAHASISWA_ERROR";
  }
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function tampilkanSatuMahasiswa(mhs, nomor) {
  if (!mhs.nama || !mhs.alamat) {
    throw new DataMahasiswaError(`Data mahasiswa ke-${nomor} tidak lengkap`);
  }

  console.log(`==== Data Mahasiswa ${nomor} ====`);
  console.log(`Nama = ${mhs.nama}`);
  console.log(`Kelas = ${mhs.kelas}`);
  console.log(`Program Studi = ${mhs.program_studi}`);
  console.log(`Fakultas = ${mhs.fakultas}`);
  console.log(`Universitas = ${mhs.universitas}`);
  console.log(`No Telepon = ${mhs.no_telepon}`);
  console.log(`Desa = ${mhs.alamat.desa}`);
  console.log(`Kecamatan = ${mhs.alamat.kecamatan}`);
  console.log(`Kabupaten = ${mhs.alamat.kabupaten}`);
  console.log(`Provinsi = ${mhs.alamat.provinsi}`);
  console.log(`Negara = ${mhs.alamat.negara}`);
  console.log(`Kode POS = ${mhs.alamat.kode_pos}`);
}

async function tampilkanSemuaMahasiswa(dataMahasiswa) {
  console.log("=====================================");

  for (let i = 0; i < dataMahasiswa.length; i++) {
    try {
      await delay(100);
      tampilkanSatuMahasiswa(dataMahasiswa[i], i + 1);
    } catch (error) {
      if (error instanceof DataMahasiswaError) {
        console.log(`[INVALID] ${error.message}`);
      } else {
        console.log(`[FATAL] ${error.message}`);
      }
    } finally {
      console.log("");
    }
  }

  console.log("=====================================");
}

tampilkanSemuaMahasiswa(data);
