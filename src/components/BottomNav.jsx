import { Home, Mountain, Coffee, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();
  const path = location.pathname;

  // Fungsi untuk cek apakah link aktif
  const isActive = (route) => path === route ? "text-blue-600" : "text-gray-400 hover:text-blue-400";

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="flex justify-around items-center p-3">
        
        <Link to="/" className={`flex flex-col items-center ${isActive('/')}`}>
          <Home size={24} />
          <span className="text-xs mt-1">Beranda</span>
        </Link>

        <Link to="/kategori/Alam" className={`flex flex-col items-center ${isActive('/kategori/Alam')}`}>
          <Mountain size={24} />
          <span className="text-xs mt-1">Alam</span>
        </Link>

        <Link to="/kategori/Kuliner" className={`flex flex-col items-center ${isActive('/kategori/Kuliner')}`}>
          <Coffee size={24} />
          <span className="text-xs mt-1">Kuliner</span>
        </Link>

        <Link to="/profile" className={`flex flex-col items-center ${isActive('/profile')}`}>
          <User size={24} />
          <span className="text-xs mt-1">Profil</span>
        </Link>

      </div>
    </nav>
  );
}