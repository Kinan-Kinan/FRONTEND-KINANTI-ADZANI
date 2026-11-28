import { Link } from "react-router";

function HalamanTidakDitemukan() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 text-center">
      <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-emerald-100">
        <p className="text-sm font-bold text-emerald-700 mb-2">404</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mb-3">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-emerald-800 text-sm sm:text-base mb-6">
          Alamat yang kamu buka tidak tersedia di PlantHouse. Silakan kembali ke halaman katalog utama.
        </p>
        <Link
          to="/"
          className="inline-block px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}

export default HalamanTidakDitemukan;