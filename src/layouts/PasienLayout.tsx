import { Outlet, useNavigate } from 'react-router-dom';
import { User, LogOut } from 'lucide-react';

export const PasienLayout = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#f4efe5]">
      {/* Header Sederhana Khusus Pasien */}
      <header className="h-20 bg-[#fbf9f6] border-b border-[#e3d5b8] flex items-center justify-between px-6 lg:px-12 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center">
            <User size={20} />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-slate-800 tracking-tight">Portal Pasien</h1>
            <p className="text-xs font-bold text-slate-500">RSUD Dr. Dungus</p>
          </div>
        </div>
        <button onClick={() => navigate('/')} className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-slate-500 hover:bg-slate-100 transition-colors">
          <LogOut size={16} /> Keluar
        </button>
      </header>
      
      <main className="flex-1 w-full max-w-[1000px] mx-auto p-6 lg:p-12 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};
