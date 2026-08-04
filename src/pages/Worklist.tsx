import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Clock, CheckCircle2, ChevronRight, Search, Filter, Plus, X, UploadCloud, FileImage } from 'lucide-react';

const mockCases = [
  { id: 'XP-24-001', name: 'Budi Santoso', date: 'Hari Ini, 09:30', status: 'COMPLETED', confidence: 'Tinggi (94%)' },
  { id: 'XP-24-002', name: 'Siti Aminah', date: 'Hari Ini, 10:15', status: 'PROCESSING', confidence: null },
  { id: 'XP-24-003', name: 'Agus Pratama', date: 'Hari Ini, 11:00', status: 'REVIEW', confidence: 'Sedang (82%)' },
  { id: 'XP-24-004', name: 'Dewi Lestari', date: 'Kemarin, 15:20', status: 'COMPLETED', confidence: 'Tinggi (98%)' },
];

export const Worklist = () => {
  const navigate = useNavigate();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadMode, setUploadMode] = useState<'PA' | 'PA_LATERAL'>('PA');
  const [patientData, setPatientData] = useState({ name: '', nik: '', dob: '' });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Data Pasien Baru "${patientData.name}" (Mode: ${uploadMode}) telah diunggah ke antrean!`);
    setShowUploadModal(false);
    setPatientData({ name: '', nik: '', dob: '' });
    setUploadMode('PA');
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

      {/* MODAL UPLOAD PASIEN BARU */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-[#f4efe5] rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="flex justify-between items-center p-6 border-b border-[#e3d5b8] bg-[#fbf9f6] shrink-0">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-800">Tambah Pasien Baru</h3>
                  <p className="text-xs text-slate-500 font-bold mt-1">Unggah citra Rontgen (DICOM/JPG/PNG) untuk analisis AI.</p>
                </div>
                <button onClick={() => setShowUploadModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#e3d5b8] text-slate-500 transition-colors">
                  <X size={18} />
                </button>
              </div>

              {/* Body Formulir (Bisa discroll jika kepanjangan) */}
              <div className="p-6 overflow-y-auto">
                <form id="uploadForm" onSubmit={handleUploadSubmit} className="flex flex-col gap-6">
                  
                  {/* Seksi Identitas */}
                  <div className="bg-white/60 border border-[#e3d5b8] rounded-2xl p-5">
                    <h4 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-wider flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#e3d5b8] text-slate-700 flex items-center justify-center text-xs">1</span> 
                      Identitas Pasien
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5 md:col-span-2">
                        <label className="text-xs font-bold text-slate-700">Nama Lengkap Pasien</label>
                        <input type="text" value={patientData.name} onChange={e => setPatientData({...patientData, name: e.target.value})} required className="px-4 py-2.5 bg-white border border-[#e3d5b8] rounded-xl text-sm focus:outline-none focus:border-slate-800" />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">Nomor Induk Kependudukan (NIK)</label>
                        <input type="number" value={patientData.nik} onChange={e => setPatientData({...patientData, nik: e.target.value})} required className="px-4 py-2.5 bg-white border border-[#e3d5b8] rounded-xl text-sm focus:outline-none focus:border-slate-800" />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700">Tanggal Lahir</label>
                        <input type="date" value={patientData.dob} onChange={e => setPatientData({...patientData, dob: e.target.value})} required className="px-4 py-2.5 bg-white border border-[#e3d5b8] rounded-xl text-sm focus:outline-none focus:border-slate-800" />
                      </div>
                    </div>
                  </div>

                  {/* Seksi Unggah Citra */}
                  <div className="bg-white/60 border border-[#e3d5b8] rounded-2xl p-5">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                      <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#e3d5b8] text-slate-700 flex items-center justify-center text-xs">2</span> 
                        File Rontgen (CXR)
                      </h4>

                      {/* Mode Toggle */}
                      <div className="flex bg-[#e3d5b8] rounded-lg p-1">
                        <button type="button" onClick={() => setUploadMode('PA')} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${uploadMode === 'PA' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}>PA Saja (1 File)</button>
                        <button type="button" onClick={() => setUploadMode('PA_LATERAL')} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${uploadMode === 'PA_LATERAL' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}>PA + Lateral (2 File)</button>
                      </div>
                    </div>

                    <div className={`grid gap-4 ${uploadMode === 'PA_LATERAL' ? 'grid-cols-2' : 'grid-cols-1'}`}>
                      {/* PA Dropzone */}
                      <div className="border-2 border-dashed border-[#d0c0a3] rounded-xl p-8 flex flex-col items-center justify-center text-center bg-white/40 hover:bg-white/80 transition-colors cursor-pointer group">
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-slate-800 transition-colors mb-3">
                          <FileImage size={24} />
                        </div>
                        <p className="text-sm font-bold text-slate-700">Unggah Citra PA (Posteroanterior)</p>
                        <p className="text-xs text-slate-500 font-medium mt-1">Tarik & Lepas, atau Klik</p>
                      </div>

                      {/* Lateral Dropzone (Muncul jika mode PA_LATERAL) */}
                      {uploadMode === 'PA_LATERAL' && (
                        <div className="border-2 border-dashed border-[#d0c0a3] rounded-xl p-8 flex flex-col items-center justify-center text-center bg-white/40 hover:bg-white/80 transition-colors cursor-pointer group">
                          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-slate-800 transition-colors mb-3">
                            <FileImage size={24} />
                          </div>
                          <p className="text-sm font-bold text-slate-700">Unggah Citra Lateral (Opsional)</p>
                          <p className="text-xs text-slate-500 font-medium mt-1">Samping / Y-axis</p>
                        </div>
                      )}
                    </div>
                  </div>

                </form>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-[#e3d5b8] bg-[#fbf9f6] flex justify-end gap-3 shrink-0">
                <button type="button" onClick={() => setShowUploadModal(false)} className="px-6 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-[#e3d5b8] transition-colors">
                  Batal
                </button>
                <button type="submit" form="uploadForm" className="px-6 py-2.5 rounded-xl font-bold text-white bg-slate-800 hover:bg-slate-900 transition-colors flex items-center gap-2 shadow-md">
                  <UploadCloud size={18} /> Unggah ke Worklist
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
