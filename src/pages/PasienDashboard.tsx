import { ActivitySquare, Box, FileText, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const PasienDashboard = () => {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-extrabold text-slate-800">Halo, Bapak Budi Santoso</h2>
        <p className="text-slate-500 font-medium text-lg mt-1">Berikut adalah ringkasan hasil pemeriksaan radiologi Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Status Kesembuhan (Disederhanakan) */}
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className="md:col-span-2 bg-brand-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-brand-500/20">
          <div className="relative z-10">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 inline-block">Bulan Pemeriksaan: Ke-2</span>
            <h3 className="text-4xl font-extrabold mb-4">Kemajuan Sangat Baik!</h3>
            <p className="text-white/80 font-medium text-lg max-w-md leading-relaxed">
              Berdasarkan analisis AI dari dr. Ahmad, volume lesi / kavitas di paru-paru Anda telah <strong>mengecil sebesar 45%</strong> dibandingkan bulan lalu. Teruskan pengobatan!
            </p>
          </div>
          <ActivitySquare className="absolute -bottom-10 -right-10 w-64 h-64 text-white opacity-10" />
        </motion.div>

        {/* Ringkasan Angka (Sangat Awam) */}
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.1}} className="bg-white rounded-3xl p-8 border border-slate-200 flex flex-col justify-center items-center text-center">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 size={32} />
          </div>
          <span className="text-5xl font-extrabold text-slate-800">12.5 <span className="text-xl text-slate-400">cm³</span></span>
          <p className="text-slate-500 font-bold mt-2">Sisa Volume Kavitas Terdeteksi</p>
        </motion.div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Pesan Dokter */}
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.2}} className="bg-amber-50 rounded-3xl p-6 border border-amber-100 flex flex-col gap-4">
          <div className="flex items-center gap-3 text-amber-700">
            <FileText size={24} />
            <span className="font-extrabold text-lg">Catatan Klinisi (dr. Ahmad)</span>
          </div>
          <p className="text-amber-900/80 font-medium leading-relaxed bg-white p-4 rounded-xl">
            "Bapak Budi, respons obat anti-tuberkulosis berjalan sangat bagus. Tolong obatnya dihabiskan dan jangan sampai terlewat satu hari pun. Jadwal Rontgen berikutnya adalah bulan ke-6."
          </p>
        </motion.div>

        {/* Pemutar Animasi Sederhana */}
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.3}} className="bg-slate-900 rounded-3xl p-6 overflow-hidden relative min-h-[250px] flex items-center justify-center">
          <Box className="absolute opacity-5 w-40 h-40 text-white" />
          <div className="text-center relative z-10">
            <button className="bg-white text-slate-900 font-bold px-6 py-3 rounded-full hover:bg-slate-200 transition-colors shadow-lg">
              Lihat Interaktif 3D Paru-Paru Anda
            </button>
            <p className="text-white/50 text-xs mt-4">Model 3D dibuat menggunakan teknologi difusi XPand-TB</p>
          </div>
        </motion.div>

      </div>

    </div>
  );
};
