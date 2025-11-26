import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Panggil API Backend Sendiri
    const fetchData = async () => {
      try {
        const response = await axios.get('https://backend-wisata-semarang.vercel.app/api/destinations');
        setDestinations(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
        alert("Gagal mengambil data dari server. Pastikan Backend menyala!");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center">Memuat Wisata...</div>;

  return (
    <div className="p-4 pb-24"> {/* Padding bawah agar tidak tertutup navbar */}
      {/* Header / Hero */}
      <div className="mb-6 bg-blue-600 p-6 rounded-2xl text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-1">Wisata Semarang</h1>
        <p className="text-blue-100 text-sm">Jelajahi keindahan kota lumpia.</p>
      </div>

      <h2 className="text-lg font-bold mb-4 text-gray-800">Rekomendasi Populer</h2>

      {/* List Wisata */}
      <div className="grid grid-cols-1 gap-4">
        {destinations.map((item) => (
          <Link to={`/detail/${item.id}`} key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden flex border border-gray-100">
            <div className="w-1/3 h-32">
              <img 
                src={item.image_url} 
                alt={item.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-2/3 p-4 flex flex-col justify-center">
              <span className="text-xs font-semibold text-blue-500 mb-1 bg-blue-50 w-fit px-2 py-1 rounded">
                {item.categories?.name || 'Umum'}
              </span>
              <h3 className="font-bold text-gray-800 text-lg leading-tight mb-1">{item.name}</h3>
              <p className="text-gray-500 text-xs line-clamp-2">{item.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}