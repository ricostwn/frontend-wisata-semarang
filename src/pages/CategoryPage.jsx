import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft } from 'lucide-react';

export default function CategoryPage() {
  const { categoryName } = useParams(); // Ambil parameter "Alam" atau "Kuliner" dari URL
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Kita ambil semua data dulu, baru filter di frontend (Cara Cepat MVP)
        const response = await axios.get('https://backend-wisata-semarang.vercel.app/api/destinations');
        
        // Filter data berdasarkan nama kategori
        const filtered = response.data.filter(item => 
          item.categories?.name?.toLowerCase() === categoryName.toLowerCase()
        );
        
        setDestinations(filtered);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [categoryName]);

  return (
    <div className="p-4 pb-24 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link to="/" className="p-2 bg-white rounded-full shadow-sm border">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-xl font-bold text-slate-800 capitalize">Wisata {categoryName}</h1>
      </div>

      {loading ? (
        <div className="text-center p-10 text-slate-400">Memuat kategori...</div>
      ) : destinations.length === 0 ? (
        <div className="text-center p-10 bg-white rounded-xl border border-dashed border-slate-300">
          <p className="text-slate-500">Belum ada data untuk kategori ini.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {destinations.map((item) => (
            <Link to={`/detail/${item.id}`} key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100 block group">
              <div className="h-40 overflow-hidden">
                <img 
                  src={item.image_url} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-800 text-lg">{item.name}</h3>
                <p className="text-slate-500 text-sm line-clamp-2 mt-1">{item.description}</p>
                <div className="mt-3 flex justify-between items-center">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    {item.categories?.name}
                  </span>
                  <span className="text-xs text-slate-400">Lihat Detail →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}