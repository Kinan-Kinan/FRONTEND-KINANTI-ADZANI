import { Link } from "react-router";
import { useFavorit } from "../FavoritContext.jsx";

function Navbar() {
  // Mengambil daftar favorit langsung dari Context agar jumlahnya selalu tampil dari halaman mana pun
  const { daftarFavorit } = useFavorit();

  return (
    <header className="bg-emerald-900 text-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="text-lg sm:text-xl font-extrabold tracking-tight text-white hover:text-emerald-200 transition-colors flex items-center gap-2"
        >
          <span>PlantHouse</span>
          <span aria-hidden="true">🌱</span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-semibold">
          <Link to="/" className="hover:text-emerald-200 transition-colors">
            Katalog
          </Link>
          <Link
            to="/favorit"
            className="hover:text-emerald-200 transition-colors"
          >
            Favorit ({daftarFavorit.length})
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;