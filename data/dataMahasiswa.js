let mahasiswa = [
    {
        id: 1,
        nama: "Boby Ramadhani",
        nim: "202451134",
        jurusan: "Teknik Informatika"
    },

    {
        id: 2,
        nama: "Ani Rahayu",
        nim: "2024002",
        jurusan: "Sistem Informasi"
    }
]

let nexId = 3

module.exports = {mahasiswa, getNextId: () => nextId++}