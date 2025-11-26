import { User, Github, Mail } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="p-4 pb-24 min-h-screen bg-slate-50 flex flex-col items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm text-center border border-slate-100">
        <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center text-blue-600">
          <User size={48} />
        </div>
        
        <h1 className="text-2xl font-bold text-slate-800 mb-1">Nama Mahasiswa</h1>
        <p className="text-slate-500 text-sm mb-6">NIM: 123456789</p>
        
        <div className="space-y-3 text-left">
          <h3 className="font-semibold text-slate-700 border-b pb-2">Tentang Aplikasi</h3>
          <p className="text-sm text-slate-600">
            Aplikasi PWA Wisata Semarang dibuat untuk memenuhi Tugas Akhir Praktikum PPB. 
            Dibangun menggunakan React, Vite, Tailwind, dan Supabase.
          </p>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <a href="https://github.com" target="_blank" className="p-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition">
            <Github size={20} />
          </a>
          <a href="mailto:email@student.undip.ac.id" className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </div>
  );
}