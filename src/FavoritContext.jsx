import { createContext, useContext, useState } from "react";

const FavoritContext = createContext(null);

export function FavoritProvider({ children }) {
  // Hanya menyimpan id item agar nama, harga, dan status stok selalu diambil dari server
  const [daftarFavorit, setDaftarFavorit] = useState([]);

  function ubahFavorit(id) {
    // Membuat array baru tanpa memodifikasi state lama secara langsung
    setDaftarFavorit((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  }

  return (
    <FavoritContext.Provider value={{ daftarFavorit, ubahFavorit }}>
      {children}
    </FavoritContext.Provider>
  );
}

export function useFavorit() {
  return useContext(FavoritContext);
}