import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage'; // Import Asli
import DetailPage from './pages/DetailPage';     // Import Asli
import ProfilePage from './pages/ProfilePage';   // Import Asli

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 max-w-md mx-auto border-x border-gray-200 shadow-xl min-w-[320px] relative">
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Route Dinamis untuk Kategori */}
          <Route path="/kategori/:categoryName" element={<CategoryPage />} />
          {/* Route Dinamis untuk Detail */}
          <Route path="/detail/:id" element={<DetailPage />} />
          {/* Route Profil */}
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>

        {/* Navigasi Bawah selalu muncul (kecuali mungkin di detail, tapi biarkan saja agar mudah) */}
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;