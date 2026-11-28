import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { ALAMAT_TANAMAN } from "../alamat.js";
import { useAuth } from "../AuthContext.jsx";
import Kartu from "../components/Kartu.jsx";
import FormTambah from "../components/FormTambah.jsx";

function HalamanAdmin() {
  const [daftarItem, setDaftarItem] = useState([]);
  const [status, setStatus] = useState("memuat");
  const { token, keluar } = useAuth();
  const navigate = useNavigate();

  function tanganiTidakBerwenang() {
    // 401 berarti token ditolak atau kedaluwarsa, jadi token lama dihapus agar pengguna masuk ulang.
    keluar();
    alert("Sesi berakhir atau token tidak valid. Silakan masuk kembali.");
    navigate("/masuk", { replace: true });
  }

  useEffect(() => {
    async function ambilData() {
      try {
        const respons = await fetch(ALAMAT_TANAMAN);
        if (!respons.ok) {
          throw new Error("Gagal mengambil data tanaman");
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

  async function tambahItem(itemBaru) {
    try {
      const respons = await fetch(ALAMAT_TANAMAN, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify(itemBaru),
      });

      if (respons.status === 401) {
        tanganiTidakBerwenang();
        return false;
      }

      if (!respons.ok) {
        throw new Error("Gagal menambah data ke server");
      }

      const itemTersimpan = await respons.json();
      setDaftarItem([...daftarItem, itemTersimpan]);
      return true;
    } catch (error) {
      console.error(error);
      alert("Gagal menambahkan tanaman. Periksa koneksi server atau status masuk Anda.");
      return false;
    }
  }

  async function hapusItem(item) {
    const konfirmasi = window.confirm(
      `Apakah Anda yakin ingin menghapus "${item.nama}"?`
    );
    if (!konfirmasi) return;

    try {
      const respons = await fetch(`${ALAMAT_TANAMAN}/${item.id}`, {
        method: "DELETE",
        headers: {
          Authorization: "Bearer " + token,
        },
      });

      if (respons.status === 401) {
        tanganiTidakBerwenang();
        return;
      }

      if (!respons.ok) {
        throw new Error("Gagal menghapus data dari server");
      }

      setDaftarItem(daftarItem.filter((d) => d.id !== item.id));
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus tanaman dari server.");
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <section className="mb-8">
        <h1 className="text-3xl font-extrabold text-emerald-950 mb-2">
          Kelola Katalog Tanaman
        </h1>
        <p className="text-emerald-800 text-sm">
          Tambah atau hapus data tanaman hias pada server.
        </p>
      </section>

      <FormTambah onTambah={tambahItem} />

      {status === "memuat" && (
        <p className="text-center py-10 text-emerald-800">Memuat data...</p>
      )}
      {status === "gagal" && (
        <p className="text-center py-10 text-red-600 font-semibold">
          Gagal memuat data tanaman.
        </p>
      )}
      {status === "berhasil" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {daftarItem.map((item) => (
            <Kartu key={item.id} item={item} onHapus={() => hapusItem(item)} />
          ))}
        </div>
      )}
    </main>
  );
}

export default HalamanAdmin;