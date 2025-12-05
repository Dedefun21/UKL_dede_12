import React from "react";


export default function Homepage() {
    

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
      {/* Hero Section dengan ukuran yang lebih proporsional */}
      <section 
        className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center text-white"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/30 to-black/60"></div>
        <div className="relative z-10 text-center px-4 py-12 max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 drop-shadow-lg leading-tight">
            Selamat Datang di
            <span className="block text-red-600 mt-2">Perpustakaan Telkom</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto opacity-90">
            Jelajahi ribuan buku, tingkatkan pengetahuan, dan temukan inspirasi di setiap halaman.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-3xl mx-auto">
            <input
              type="text"
              placeholder="Cari buku, penulis, atau genre..."
              className="bg-white px-5 py-3 md:px-6 md:py-4 w-full sm:flex-1 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-white text-gray-800 text-sm md:text-base"
            />
            <button className="bg-red-600 hover:bg-red-900 text-white font-semibold px-6 py-3 md:px-8 md:py-4 rounded-full shadow-lg transition duration-300 flex items-center justify-center gap-2 w-full sm:w-auto whitespace-nowrap">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Cari
            </button>
          </div>
        </div>
      </section>

      

    </div>
  );
}