'use client';

import { useState } from "react";
import Image from "next/image";

interface daftar  {
   
    id: string;
    judul: string;
    author: string;
    cover: string;
    pages: number;
    deskripsi: string;
    
}

export default function Daftar({id, judul, author, cover, pages, deskripsi}: daftar) {
    //State untuk mengelola jumlah halaman yang dibaca
    const [halaman, setHalaman] = useState(0);

    // Function untuk menambah halaman
  const incrementPages = () => {
    if (halaman < pages) {
      setHalaman(halaman + 1);
    }
  };
    // presentase progress baca
    const progress = (halaman / pages) * 100;

  return (
    <>
       <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="flex flex-col sm:flex-row">
        {/* Cover */}
        <div className="sm:w-32 md:w-40 shrink-0">
          <Image 
            src={cover} 
            alt={id}
            className="sm:h-full object-cover"
            width={450}
            height={100}
            />
        </div>

        {/* Details */}
        <div className="flex-1 p-4 md:p-6">
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1">
            {judul}
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            by {author}
          </p>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">
                Progress Membaca
              </span>
              <span className="text-sm font-semibold text-indigo-600">
                {progress.toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* pages Counter */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">
                Halaman: <span className="font-bold text-gray-800">{halaman}</span> / {pages}
              </span>
            </div>

            {/* Plus Button */}
            <button
              onClick={incrementPages}
              disabled={halaman >= pages}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                halaman >= pages
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
              }`}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 4v16m8-8H4" 
                />
              </svg>
              <span className="hidden sm:inline">
                {halaman >= pages ? 'Selesai' : 'Tambah'}
              </span>
            </button>
          </div>

          {/* Status Badge */}
          {halaman >= pages && (
            <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Buku Selesai Dibaca
            </div>
          )}
        </div>
      </div>
    </div>


    </>
  )
    
   
}
