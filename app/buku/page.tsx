
import Daftar from "@/components/buku1/page";


const buku = [
  {
    id: "1",
    judul: "my kisah",
    author: "Lutfi",
    cover: "/kisahgw.png",
    pages: 60,
    deskripsi: "buku kisah cinta yang gk akan terwujud oleh pembaca",
  },
  {
    id: "2",
    judul: "Sains",
    author: "Dean",
    cover: "/sains.png",
    pages: 20,
    deskripsi: "buku penambah IQ",
  },
  {
    id: "3",
    judul: "Soeharto",
    author: "Rafif",
    cover: "/Soeharto.png",
    pages: 40,
    deskripsi: "Buku tentang zaman Soeharto",
  },
]

export default function Buku() {
  return (
    <>

        <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            📚 Buku yang Sedang Dibaca
          </h1>
          <p className="text-gray-600">
            Kelola progres bacaan Anda dengan mudah
          </p>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="text-2xl font-bold text-indigo-600">{buku.length}</div>
            <div className="text-sm text-gray-600">Total Buku</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="text-2xl font-bold text-green-600">
             {buku.reduce((total, item) => total + item.pages, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Halaman</div>
          </div>
         </div>

        {/* Book List */}
        <div className="space-y-4">
          {buku.map((item) => (
              <Daftar key={item.id} {...item} /> 
            
            ))}
        </div>
      </div>
    </div>

    </>
      
  );
}