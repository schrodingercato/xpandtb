import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UploadCloud, FileImage } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (patientName: string, uploadMode: string) => void;
}

export const UploadModal = ({ isOpen, onClose, onSubmit }: UploadModalProps) => {
  const [uploadMode, setUploadMode] = useState<'PA' | 'PA_LATERAL'>('PA');
  const [patientData, setPatientData] = useState({ name: '', nik: '', dob: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(patientData.name, uploadMode);
    setPatientData({ name: '', nik: '', dob: '' });
    setUploadMode('PA');
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
              <button onClick={onClose} type="button" className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#e3d5b8] text-slate-500 transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Body Formulir */}
            <div className="p-6 overflow-y-auto">
              <form id="uploadForm" onSubmit={handleSubmit} className="flex flex-col gap-6">
                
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

                    {/* Lateral Dropzone */}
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
              <button type="button" onClick={onClose} className="px-6 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-[#e3d5b8] transition-colors">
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
  );
};
