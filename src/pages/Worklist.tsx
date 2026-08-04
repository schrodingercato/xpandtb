import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Clock, CheckCircle2, ChevronRight, Search, Filter, Plus } from 'lucide-react';
import { UploadModal } from '../components/UploadModal';

const mockCases = [
  { id: 'XP-24-001', name: 'Budi Santoso', date: 'Hari Ini, 09:30', status: 'COMPLETED', confidence: 'Tinggi (94%)' },
  { id: 'XP-24-002', name: 'Siti Aminah', date: 'Hari Ini, 10:15', status: 'PROCESSING', confidence: null },
  { id: 'XP-24-003', name: 'Agus Pratama', date: 'Hari Ini, 11:00', status: 'REVIEW', confidence: 'Sedang (82%)' },
  { id: 'XP-24-004', name: 'Dewi Lestari', date: 'Kemarin, 15:20', status: 'COMPLETED', confidence: 'Tinggi (98%)' },
];

export const Worklist = () => {
  const navigate = useNavigate();
  const [showUploadModal, setShowUploadModal] = useState(false);

  const handleUploadSubmit = (patientName: string, uploadMode: string) => {
    alert(`Data Pasien Baru "${patientName}" (Mode: ${uploadMode}) telah diunggah ke antrean!`);
    setShowUploadModal(false);
  };

  const getStatusDisplay = (status: string) => {
    switch(status) {
      case 'COMPLETED': return { icon: <CheckCircle2 size={16}/>, color: 'text-emerald-700 bg-emerald-50 border-emerald-200', text: 'Telah Dianalisis' };
      case 'PROCESSING': return { icon: <Activity size={16} className="animate-pulse"/>, color: 'text-blue-700 bg-blue-50 border-blue-200', text: 'AI Memproses' };
      case 'REVIEW': return { icon: <Clock size={16}/>, color: 'text-amber-700 bg-amber-50 border-amber-200', text: 'Menunggu Review' };
      default: return { icon: null, color: 'text-slate-500 bg-slate-100 border-slate-200', text: status };
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Worklist Kasus</h1>
          <p className="text-slate-500 font-medium mt-1">Daftar antrean radiologi dan analisis AI volumetrik.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <input type="text" placeholder="Cari ID Kasus..." className="w-64 pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none font-medium transition-all" />
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
            <Filter size={16} /> Filter
          </button>
          <button 
            onClick={() => setShowUploadModal(true)}
            className="flex items-center gap-2 bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-900 transition-colors shadow-lg"
          >
            <Plus size={16} /> Tambah Pasien Baru
          </button>
        </div>
      </div>

      {/* Grid Style (Kanban/Card Layout instead of dense table) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {mockCases.map((c, idx) => {
          const status = getStatusDisplay(c.status);
          const isProcessing = c.status === 'PROCESSING';

          return (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={c.id}
              onClick={() => !isProcessing && navigate(`/app/dashboard/${c.id}`)}
              className={`bg-white rounded-2xl p-5 border shadow-sm flex flex-col gap-4 group transition-all duration-300
                ${isProcessing ? 'opacity-75 cursor-not-allowed border-slate-200' : 'cursor-pointer hover:border-brand-300 hover:shadow-md border-slate-200'}
              `}
            >
              <div className="flex justify-between items-start">
                <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md border flex items-center gap-1.5 ${status.color}`}>
                  {status.icon} {status.text}
                </span>
                <span className="text-xs font-bold text-slate-400">{c.date}</span>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-slate-800">{c.name}</h3>
                <p className="text-sm font-bold text-slate-500">ID: {c.id}</p>
              </div>

              {c.confidence && (
                <div className="mt-auto pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">Keyakinan AI</span>
                  <span className="text-xs font-bold text-slate-700">{c.confidence}</span>
                </div>
              )}

              {!isProcessing && (
                <div className="mt-2 flex items-center text-sm font-bold text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  Buka Workbench <ChevronRight size={16} className="ml-1" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <UploadModal 
        isOpen={showUploadModal} 
        onClose={() => setShowUploadModal(false)} 
        onSubmit={handleUploadSubmit} 
      />

    </div>
  );
};
