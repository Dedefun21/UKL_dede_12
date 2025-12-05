// components/write1/WriterCard.tsx
// (Isi sama dengan perbaikan sebelumnya, hanya fokus pada optimasi styling)

'use client';

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import  Writer  from "@/data/write"; 

interface Writer {
    id: string;
    name: string;
    avatar: string;
    bio: string;
    followers: number;
    book: string;
    deskripsi: string;
}

export default function WriterCard({ id, name, avatar, bio, followers, book, deskripsi } : Writer) {
    const [followedWriters, setFollowedWriters] = useState<string[]>([]);
    
    // ... (handleFollowToggle dan isFollowed function)
    const handleFollowToggle = () => {
        if (followedWriters.includes(id)) {
            setFollowedWriters(followedWriters.filter(i => i !== id));
        } else {
            setFollowedWriters([...followedWriters, id]);
        }
    };
    const isFollowed = followedWriters.includes(id); 
    // ...

    return (
        <div
            // Menambahkan height minimal (min-h-full) untuk card yang berbeda tingginya agar tetap sejajar
            className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col min-h-full"
        >
            <div className="p-4 flex flex-col justify-between grow">
                
                {/* Bagian Atas: Avatar, Nama, Follower */}
                <div className="flex items-start gap-4 mb-3">
                    <Image
                        src={avatar} 
                        alt={name}   
                        width={60} // Sedikit diperkecil
                        height={60}
                        className="rounded-full border-2 border-blue-100 object-cover" // Tambah object-cover
                    />

                    <div className="flex-1">
                        <h3 className="text-lg font-extrabold text-gray-900 leading-tight">
                            {name}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                            <span className="text-blue-500">⭐</span> 
                            <span className="font-semibold">{followers.toLocaleString()}</span> {/* Formatted for readability */}
                            <span>pengikut</span>
                        </p>
                    </div>
                </div>

                {/* Bagian Tengah: Bio dan Jumlah Buku */}
                <div className="mb-4">
                    <p className="text-gray-700 text-sm leading-snug line-clamp-3 mb-2">
                        {bio} 
                    </p>

                    <div className="flex items-center gap-1 text-sm text-gray-600 font-medium">
                        <span className="text-yellow-600">📚</span>
                        <span>{book}</span> 
                        <span className="text-xs">buku ditulis</span>
                    </div>
                </div>

                {/* Bagian Bawah: Action Buttons */}
                <div className="flex gap-2 mt-auto pt-2 border-t border-gray-100">
                    <Link
                        href={`/writer/${id}`} 
                        // Jadikan tombol lebih kompak dan fokus
                        className="flex-1 px-3 py-2 bg-blue-600 text-white text-center rounded-md hover:bg-blue-700 transition-colors font-semibold text-sm shadow-md"
                    >
                        Lihat Detail
                    </Link>

                    <button
                        onClick={handleFollowToggle}
                        // Sesuaikan ukuran padding agar tombol terlihat serasi
                        className={`px-3 py-2 rounded-md font-semibold text-sm transition-colors shadow-sm ${isFollowed
                            ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            : 'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
                            }`}
                    >
                        {isFollowed ? '✓ Following' : 'Follow'}
                    </button>
                </div>
            </div>
        </div>
    )
}