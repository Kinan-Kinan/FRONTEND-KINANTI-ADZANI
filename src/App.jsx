import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import RuteTerlindungi from "./components/RuteTerlindungi.jsx";
import HalamanKatalog from "./pages/HalamanKatalog.jsx";
import HalamanDetail from "./pages/HalamanDetail.jsx";
import HalamanFavorit from "./pages/HalamanFavorit.jsx";
import HalamanMasuk from "./pages/HalamanMasuk.jsx";
import HalamanDaftar from "./pages/HalamanDaftar.jsx";
import HalamanAdmin from "./pages/HalamanAdmin.jsx";
import HalamanTidakDitemukan from "./pages/HalamanTidakDitemukan.jsx";

function App() {
  return (
    <div className="min-h-screen bg-[#F4F7F4] text-emerald-950 font-sans flex flex-col justify-between">
      <div>
        <Navbar />

        <Routes>
          <Route path="/" element={<HalamanKatalog />} />
          <Route path="/tanaman/:id" element={<HalamanDetail />} />
          <Route path="/favorit" element={<HalamanFavorit />} />
          <Route path="/masuk" element={<HalamanMasuk />} />
          <Route path="/daftar" element={<HalamanDaftar />} />
          <Route
            path="/admin"
            element={
              <RuteTerlindungi>
                <HalamanAdmin />
              </RuteTerlindungi>
            }
          />
          <Route path="*" element={<HalamanTidakDitemukan />} />
        </Routes>
      </div>

      <footer className="mt-16 py-6 text-center text-sm text-emerald-700 border-t border-emerald-200 bg-white/50">
        <p>&copy; 2026 PlantHouse. Hak Cipta Dilindungi.</p>
      </footer>
    </div>
  );
}

export default App;