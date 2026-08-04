import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Stethoscope, LayoutDashboard, FolderKanban, Settings, LogOut } from 'lucide-react';

export const MainLayout = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full bg-[#f4efe5] font-sans overflow-hidden">
      {/* Sidebar Minimalis */}
      <aside className="w-20 lg:w-64 bg-white border-r border-slate-200 flex flex-col transition-all duration-300">
        
        {/* Logo Area */}
        <div className="h-20 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-100 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shrink-0">
            <Stethoscope size={24} />
          </div>
          <span className="hidden lg:block ml-3 text-xl font-extrabold text-slate-800 tracking-tight">XPand-TB</span>
        </div>

        {/* Menu Navigasi */}
        <nav className="flex-1 flex flex-col gap-2 p-4 mt-4">
          <NavLink 
            to="/app" 
            end
            className={({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl font-bold transition-all ${isActive ? 'bg-brand-50 text-brand-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
          >
            <FolderKanban size={20} className="shrink-0" />
            <span className="hidden lg:block text-sm">Worklist Kasus</span>
          </NavLink>
          
          <NavLink 
            to="/app/history"
            className={({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl font-bold transition-all ${isActive ? 'bg-brand-50 text-brand-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
          >
            <LayoutDashboard size={20} className="shrink-0" />
            <span className="hidden lg:block text-sm">Riwayat Analisis</span>
          </NavLink>
        </nav>

        {/* Bagian Bawah Sidebar */}
        <div className="p-4 border-t border-slate-100 flex flex-col gap-2">
          <button className="flex items-center gap-3 px-3 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-all">
            <Settings size={20} className="shrink-0" />
            <span className="hidden lg:block text-sm">Pengaturan</span>
          </button>
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 px-3 py-3 rounded-xl font-bold text-red-500 hover:bg-red-50 transition-all mt-2"
          >
            <LogOut size={20} className="shrink-0" />
            <span className="hidden lg:block text-sm">Keluar</span>
          </button>
        </div>
      </aside>

      {/* Konten Utama */}
      <main className="flex-1 flex flex-col relative overflow-y-auto">
        {/* Header Opsional jika diperlukan (disembunyikan untuk desain ultra-clean) */}
        <div className="w-full p-8 h-full max-w-[1600px] mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
