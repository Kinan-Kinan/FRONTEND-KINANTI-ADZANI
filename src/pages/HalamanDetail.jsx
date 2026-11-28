import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { ALAMAT_TANAMAN } from "../alamat.js";
import { useFavorit } from "../FavoritContext.jsx";

function HalamanDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState("memuat");
  const { daftarFavorit, ubahFavorit } = useFavorit();

  useEffect(() => {
    async function ambilDetail() {
      setStatus("memuat");

      try {
        const respons = await fetch(`${ALAMAT_TANAMAN}/${id}`);

        if (respons.status === 404) {
          setStatus("tidak-ada");
          return;
        }

        if (!respons.ok) {
          throw new Error("Gagal mengambil detail tanaman");
        }

        const data = await respons.json();
        setItem(data);
        setStatus("berhasil");
      } catch (error) {
        console.error(error);
        setStatus("gagal");
      }
    }

    ambilDetail();
  }, [id]);

  const sudahFavorit = item ? daftarFavorit.includes(item.id) : false;

  let isi;
  if (status === "memuat") {
    isi = (
      <p className="text-center py-12 text-emerald-800">
        Sedang memuat detail tanaman...
      </p>
    );
  } else if (status === "tidak-ada") {
    isi = (
      <div className="bg-white rounded-2xl p-8 border border-emerald-100 text-center">
        <h2 className="text-xl font-bold text-emerald-950 mb-2">
          Tanaman tidak ditemukan
        </h2>
        <p className="text-emerald-800 text-sm">
          Data tanaman dengan ID tersebut tidak tersedia di server.
        </p>
      </div>
    );
  } else if (status === "gagal") {
    isi = (
      <p className="text-center py-12 text-red-600 font-semibold">
        Gagal memuat detail tanaman. Pastikan json-server sudah menyala.
      </p>
    );
  } else {
    const statusTeks = item.tersedia ? "Tersedia" : "Habis";
    const statusWarna = item.tersedia
      ? "bg-emerald-100 text-emerald-800"
      : "bg-red-100 text-red-800";

    isi = (
      <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="h-72 md:h-auto bg-emerald-50 flex items-center justify-center">
          <img
            src={`/${item.gambar}`}
            alt={item.nama}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src =
                "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=500&q=80";
            }}
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800">
                {item.kategori}
              </span>
              <span
                className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${statusWarna}`}
              >
                {statusTeks}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mb-3">
              {item.nama}
            </h1>

            <p className="text-xl font-bold text-emerald-950 mb-4">
              Rp {item.harga.toLocaleString("id-ID")}
            </p>

            <p className="text-emerald-800 text-sm sm:text-base leading-relaxed mb-6">
              {item.deskripsi && item.deskripsi.trim() !== ""
                ? item.deskripsi
                : "Belum ada deskripsi lengkap untuk tanaman ini."}
            </p>
          </div>

          <button
            type="button"
            onClick={() => ubahFavorit(item.id)}
            className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              sudahFavorit
                ? "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
                : "bg-emerald-700 text-white hover:bg-emerald-800"
            }`}
          >
            {sudahFavorit ? "Hapus dari Favorit" : "Tambah ke Favorit"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center text-sm font-semibold text-emerald-800 hover:text-emerald-600"
        >
          ← Kembali ke daftar tanaman
        </Link>
      </div>

      {isi}
    </main>
  );
}

export default HalamanDetail;