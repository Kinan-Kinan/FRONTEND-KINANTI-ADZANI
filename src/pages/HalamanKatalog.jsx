import { useState, useEffect } from "react";
import { ALAMAT_TANAMAN } from "../alamat.js";
import Kartu from "../components/Kartu.jsx";
import TombolFilter from "../components/TombolFilter.jsx";

function HalamanKatalog() {
  const [daftarItem, setDaftarItem] = useState([]);
  const [status, setStatus] = useState("memuat");
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [kataKunci, setKataKunci] = useState("");

  useEffect(() => {
    async function ambilData() {
      try {
        const respons = await fetch(ALAMAT_TANAMAN);

        if (!respons.ok) {
          throw new Error("Gagal mengambil data dari server");
        }

        const data = await respons.json();
        setDaftarItem(data);
        setStatus("berhasil");
      } catch (error) {
        console.error(error);
        setStatus("gagal");
      }
    }
    ambilData();
  }, []);

  const daftarTampil = daftarItem.filter((item) => {
    const cocokKategori = kategoriAktif === "Semua" || item.kategori === kategoriAktif;
    const cocokKataKunci = item.nama.toLowerCase().includes(kataKunci.toLowerCase());
    return cocokKategori && cocokKataKunci;
  });

  let isi;
  if (status === "memuat") {
    isi = <p className="text-center py-10 text-emerald-800">Sedang memuat data tanaman...</p>;
  } else if (status === "gagal") {
    isi = (
      <p className="text-center py-10 text-red-600 font-semibold">
        Gagal memuat data dari server. Pastikan server sudah menyala.
      </p>
    );
  } else if (daftarTampil.length === 0) {
    isi = <p className="text-center py-10 text-gray-500">Tidak ada tanaman yang cocok dengan pencarian.</p>;
  } else {
    isi = (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {daftarTampil.map((item) => (
          <Kartu key={item.id} item={item} />
        ))}
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <section className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-emerald-950 mb-2">Katalog Tanaman Hias</h1>
        <p className="text-emerald-800 max-w-xl mx-auto text-sm sm:text-base">
          Lengkapi keindahan sudut rumah dan halamanmu dengan koleksi tanaman pilihan.
        </p>
      </section>

      <section>
        <div className="mb-6">
          <input
            type="text"
            value={kataKunci}
            onChange={(e) => setKataKunci(e.target.value)}
            placeholder="Cari tanaman..."
            className="w-full px-4 py-3 bg-white border border-emerald-200 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm"
          />
        </div>

        <div className="flex gap-2 mb-6">
          <TombolFilter
            teks="Semua"
            aktif={kategoriAktif === "Semua"}
            onPilih={() => setKategoriAktif("Semua")}
          />
          <TombolFilter
            teks="Indoor"
            aktif={kategoriAktif === "Indoor"}
            onPilih={() => setKategoriAktif("Indoor")}
          />
          <TombolFilter
            teks="Outdoor"
            aktif={kategoriAktif === "Outdoor"}
            onPilih={() => setKategoriAktif("Outdoor")}
          />
        </div>

        {status === "berhasil" && (
          <p className="mb-6 text-sm text-emerald-700 font-medium">
            Menampilkan {daftarTampil.length} dari {daftarItem.length} tanaman
          </p>
        )}

        {isi}
      </section>
    </main>
  );
}

export default HalamanKatalog;