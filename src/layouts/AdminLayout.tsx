import { Outlet, useNavigate } from 'react-router-dom';
import { Server, Users, ShieldAlert, LogOut } from 'lucide-react';

export const AdminLayout = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full bg-[#f4efe5] overflow-hidden">
      <aside className="w-64 bg-slate-900 text-white flex flex-col transition-all duration-300">
        <div className="h-20 flex items-center px-6 border-b border-slate-800 shrink-0">
          <Server className="text-brand-400 mr-3" size={24} />
          <span className="text-xl font-extrabold tracking-tight">Admin IT RS</span>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-2 mt-4">
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl font-bold bg-brand-600 text-white cursor-pointer">
            <Users size={20} /> Permintaan Akses
          </div>
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl font-bold text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer">
            <ShieldAlert size={20} /> Log Keamanan Server
          </div>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button onClick={() => navigate('/')} className="flex items-center gap-3 px-3 py-3 rounded-xl font-bold text-red-400 hover:bg-red-500/10 transition-all w-full">
            <LogOut size={20} /> Keluar
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};
