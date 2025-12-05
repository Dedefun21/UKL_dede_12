// app/writer/page.tsx

'use client'; 

import writersData from "@/data/write"; 
// Ganti path import sesuai dengan folder Anda (asumsi komponen ada di components/write1)
import WriterCard from "@/components/write1/page"; 


export default function WritersPage() {
    return (
        // Memastikan container memiliki padding dan batas lebar yang wajar
        <div className="container mx-auto px-6 py-10 max-w-7xl">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b-2 pb-2">
                👥 Direktori Penulis
            </h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {writersData.map((writer) => (
                    <WriterCard 
                        key={writer.id}
                        id={writer.id}
                        name={writer.name}
                        avatar={writer.avatar}
                        bio={writer.bio}
                        followers={writer.followers}
                        book={writer.book}
                        deskripsi={writer.deskripsi}
                    />
                ))}
            </div>
        </div>
    );
}