import { Link, useNavigate } from "react-router";
import { useFavorit } from "../FavoritContext.jsx";
import { useAuth } from "../AuthContext.jsx";

function Navbar() {
  const { daftarFavorit } = useFavorit();
  const { token, email, keluar } = useAuth();
  const navigate = useNavigate();

  function handleKeluar() {
    keluar();
    navigate("/");
  }

  return (
    <header className="bg-emerald-900 text-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="text-lg sm:text-xl font-extrabold tracking-tight text-white hover:text-emerald-200 transition-colors flex items-center gap-2"
        >
          <span>PlantHouse</span>
          <span aria-hidden="true">🌱</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-4 sm:gap-5 text-sm font-semibold">
          <Link to="/" className="hover:text-emerald-200 transition-colors">
            Katalog
          </Link>
          <Link
            to="/favorit"
            className="hover:text-emerald-200 transition-colors"
          >
            Favorit ({daftarFavorit ? daftarFavorit.length : 0})
          </Link>

          {token ? (
            <>
              <Link
                to="/admin"
                className="hover:text-emerald-200 transition-colors"
              >
                Kelola
              </Link>
              <span className="text-emerald-200 font-normal text-xs sm:text-sm">
                {email}
              </span>
              <button
                type="button"
                onClick={handleKeluar}
                className="bg-emerald-800 hover:bg-emerald-700 px-3 py-1.5 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer"
              >
                Keluar
              </button>
            </>
          ) : (
            <>
              <Link
                to="/masuk"
                className="hover:text-emerald-200 transition-colors"
              >
                Masuk
              </Link>
              <Link
                to="/daftar"
                className="bg-emerald-700 hover:bg-emerald-600 px-3 py-1.5 rounded-lg text-xs sm:text-sm transition-colors"
              >
                Daftar
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;