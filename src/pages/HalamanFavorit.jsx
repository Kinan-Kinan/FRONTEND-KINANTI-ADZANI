import { useState, useEffect } from "react";
import { Link } from "react-router";
import { ALAMAT_TANAMAN } from "../alamat.js";
import { useFavorit } from "../FavoritContext.jsx";

function HalamanFavorit() {
  const [daftarItem, setDaftarItem] = useState([]);
  const [status, setStatus] = useState("memuat");
  const { daftarFavorit, ubahFavorit } = useFavorit();

  useEffect(() => {
    async function ambilData() {
      try {
        const respons = await fetch(ALAMAT_TANAMAN);
        if (!respons.ok) {
          throw new Error("Gagal mengambil data tanaman");
        }
        const data = await respons.json();
        setDaftarItem(Array.isArray(data) ? data : []);
        setStatus("berhasil");
      } catch (error) {
        console.error(error);
        setStatus("gagal");
      }
    }

    ambilData();
  }, []);

  const daftarIdFavorit = Array.isArray(daftarFavorit) ? daftarFavorit : [];
  const itemFavorit = daftarItem.filter((item) =>
    daftarIdFavorit.includes(item.id)
  );

  let isi;
  if (status === "memuat") {
    isi = (
      <p className="text-center py-10 text-emerald-800">
        Sedang memuat daftar favorit...
      </p>
    );
  } else if (status === "gagal") {
    isi = (
      <p className="text-center py-10 text-red-600 font-semibold">
        Gagal memuat data favorit dari server. Pastikan json-server sudah menyala.
      </p>
    );
  } else if (itemFavorit.length === 0) {
    isi = (
      <div className="bg-white rounded-2xl p-8 border border-emerald-100 text-center">
        <p className="text-emerald-800 mb-4">
          Belum ada tanaman yang ditandai sebagai favorit.
        </p>
        <Link
          to="/"
          className="inline-block px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
        >
          Jelajahi Katalog Tanaman
        </Link>
      </div>
    );
  } else {
    isi = (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {itemFavorit.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-sm overflow-hidden border border-emerald-100 flex flex-col justify-between"
          >
            <div className="h-44 overflow-hidden bg-emerald-50">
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

            <div className="p-5 flex flex-col justify-between flex-grow">
              <div>
                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800 mb-2">
                  {item.kategori}
                </span>
                <h3 className="font-bold text-lg text-emerald-950 mb-2">
                  <Link
                    to={`/tanaman/${item.id}`}
                    className="hover:text-emerald-700 transition-colors"
                  >
                    {item.nama}
                  </Link>
                </h3>
                <p className="text-base font-bold text-emerald-950 mb-4">
                  Rp {Number(item.harga || 0).toLocaleString("id-ID")}
                </p>
              </div>

              <button
                type="button"
                onClick={() => ubahFavorit(item.id)}
                className="w-full bg-red-50 text-red-600 hover:bg-red-100 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              >
                Hapus dari Favorit
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <section className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mb-2">
          Tanaman Favorit
        </h1>
        <p className="text-emerald-800 text-sm sm:text-base">
          Koleksi tanaman pilihan yang kamu tandai.
        </p>
      </section>

      {isi}
    </main>
  );
}

export default HalamanFavorit;