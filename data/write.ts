interface Write  {
    id: string
    name: string
    avatar: string
    bio: string
    followers: number
    book: string
    deskripsi: string
}

const writers: Write [] = [
    {
    id: "1",
    name: "Raja jawa",
    avatar: "/jkw.png",
    bio: "Berasal dari gorong gorong",
    followers: 50500,
    book: "kisah raja yang berhutang",
    deskripsi: "buku yang mengajarkan kita nepotisme",
    },
    {
    id: "2",
    name: "Raja MBG",
    avatar: "/owo.png",
    bio: "jago dalam meracuni anak anak",
    followers: 3000,
    book: "Makanan enak dan menyakitkan",
    deskripsi: "buku resep makanan MBG",
    },
    {
    id: "3",
    name: "Raja Etanol",
    avatar: "/Bahlil.png",
    bio: "Top 1 dalam meracik bahan bakar",
    followers: 7800,
    book: "Kehilangan alam",
    deskripsi: "buku yang mengajarkan tentang cara mengelola alam",
    },

]

export default writers