
import Write from "@/components/write1/page"
import  writers  from "@/data/write"
import Link from "next/link"
import Image from "next/image"

interface WriterDetailProps{
  params: Promise <{id: string}>;
}
export default async function WriterDetail({params}: WriterDetailProps) {
  const {id} = await params;

  const writer = writers.find((w) => w.id === id);
  //return kalo salah
  if (!writer) {
        return (
            <div className="text-red-500 font-bold text-center mt-20">
                <h2 className="text-2xl mb-2">Penulis tidak ditemukan!</h2>
                <p className="text-gray-600">ID: {id}</p>
                <Link href="/writer" className="text-indigo-600 hover:underline mt-4 block">
                    Kembali ke Daftar
                </Link>
            </div>
        );
    }

  
  //return klo berhasil nemu
  return (
    
      

      <div className="flex mt-4 flex-col items-center text-center">
        <div className="relative w-32 h-32 mb-6">
          <Image
          src={writer.avatar}
          alt={writer.name}
          fill
          className="rounded-full object-cover border-4 border-red-700 shadow-sm"
          />
        </div>
        <h1 className=" text-black text-2xl font-bold mb-2">{writer.name}</h1>
        <p className="text-gray-600 font-medium mb-6">{(writer.followers).toLocaleString()} followers</p>

        <div className="bg-gray-500 p-6 rounded-x1 w-full text-left">
          <h3 className="text-lg font-bold text-white mb-2">Deskripsi</h3>
          <p className="text-white leading-relaxed">{writer.deskripsi}</p>
        </div>

        <Link href="/writer" className="text-white hover:underline mt-4 block bg-red-600 px-3 py-2 rounded-md font-semibold text-sm transition-colors shadow-sm">
                    <button>
                    Kembali
                    </button>
          </Link>
      </div>
    
  )
}



