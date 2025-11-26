import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, MapPin, Star } from 'lucide-react';

export default function DetailPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        // Panggil endpoint detail ID dari Backend
        const response = await axios.get(`https://backend-wisata-semarang.vercel.app/api/destinations/${id}`);
        setData(response.data);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  if (loading) return <div className="p-10 text-center">Memuat Detail...</div>;
  if (!data) return <div className="p-10 text-center">Data tidak ditemukan!</div>;

  return (
    <div className="bg-white min-h-screen pb-24 relative">
      {/* Tombol Kembali Floating */}
      <Link to="/" className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur p-2 rounded-full shadow-lg">
        <ArrowLeft size={24} className="text-slate-800" />
      </Link>

      {/* Gambar Full */}
      <div className="h-72 w-full bg-gray-200">
        <img src={data.image_url} alt={data.name} className="w-full h-full object-cover" />
      </div>

      {/* Konten Detail (Card naik ke atas sedikit) */}
      <div className="-mt-6 relative bg-white rounded-t-3xl p-6 shadow-inner min-h-[50vh]">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold text-blue-600 bg-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">
            {data.categories?.name}
          </span>
          <div className="flex items-center gap-1 text-yellow-500 bg-yellow-50 px-2 py-1 rounded-lg">
            <Star size={16} fill="currentColor" />
            <span className="font-bold text-sm">{data.rating}</span>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2">{data.name}</h1>
        
        <div className="flex items-center gap-2 text-slate-500 text-sm mb-6">
          <MapPin size={16} />
          <span>{data.location}</span>
        </div>

        <hr className="border-slate-100 mb-6" />

        <h3 className="font-semibold text-slate-800 mb-2">Deskripsi</h3>
        <p className="text-slate-600 leading-relaxed text-sm text-justify">
          {data.description}
        </p>
      </div>
    </div>
  );
}