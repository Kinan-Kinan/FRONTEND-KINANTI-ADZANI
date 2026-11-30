import { createContext, useContext, useEffect, useState } from "react";

const FavoritContext = createContext(null);
const KUNCI_FAVORIT = "planthouse_favorit";

export function FavoritProvider({ children }) {
  const [daftarFavorit, setDaftarFavorit] = useState(() => {
    try {
      const tersimpan = localStorage.getItem(KUNCI_FAVORIT);
      // JSON.parse mengubah kembali teks tersimpan menjadi array ID agar mudah dicek dan difilter.
      return tersimpan ? JSON.parse(tersimpan) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    // JSON.stringify wajib dipakai karena localStorage hanya bisa menyimpan data dalam format teks.
    localStorage.setItem(KUNCI_FAVORIT, JSON.stringify(daftarFavorit));
  }, [daftarFavorit]);

  function ubahFavorit(id) {
    setDaftarFavorit((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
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