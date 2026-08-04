import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const Login = () => {
  const navigate = useNavigate();
  const [nip, setNip] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  // State untuk form modal
  const [regData, setRegData] = useState({ email: '', phone: '', role: 'Klinisi (Dokter/Radiolog)', notes: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      // Routing pintar berdasarkan NIP
      const lowerNip = nip.toLowerCase();
      if (lowerNip === 'admin') {
        navigate('/admin');
      } else if (lowerNip === 'pasien') {
        navigate('/pasien');
      } else {
        navigate('/app');
      }
    }, 1000);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(false);
    alert("Permintaan akses berhasil dikirim ke Admin. Silakan tunggu konfirmasi melalui Email atau WhatsApp.");
  };

  return (
    <div className="min-h-screen w-full relative flex overflow-hidden font-sans">
      
      {/* Background Image Baru (Dizoom dengan scale-125 agar pinggirannya rapi) */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 scale-125 md:scale-110"
        style={{ backgroundImage: "url('/latar belakang.png')" }}
      >
        {/* Overlay Hitam agar teks tetap terbaca */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between px-8 lg:px-24 max-w-[1400px] mx-auto py-12 gap-12">
        
        {/* KIRI: Glowing Text & Form */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-1/2 flex flex-col items-start justify-center max-w-md"
        >
          {/* Glowing Title menggunakan Libre Baskerville */}
          <h1 
            className="text-6xl md:text-[80px] font-bold text-white italic mb-4 tracking-tight"
            style={{ 
              fontFamily: "'Libre Baskerville', serif",
              textShadow: '0 0 20px rgba(255,255,255,0.8), 0 0 40px rgba(255,255,255,0.4)' 
            }}
          >
            Xpand-TB
          </h1>
          
          <div className="mb-10 text-left">
            <h2 className="text-3xl font-bold text-white italic mb-2" style={{ fontFamily: "'Libre Baskerville', serif" }}>Selamat Datang</h2>
            <p className="text-white/90 text-sm">Masuk untuk mengakses sistem analisis klinis.</p>
          </div>

          {/* Form Box (Beige) */}
          <div className="bg-[#f4efe5] rounded-3xl p-8 w-full shadow-2xl">
            
            {/* Tempat Logo Transparan Baru */}
            <div className="flex justify-center mb-6">
              <img 
                src="/logo-transparent.png" 
                alt="Logo Xpand-TB" 
                className="w-48 md:w-56 h-auto drop-shadow-sm hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  // Fallback jika user belum menamai filenya dengan benar
                  (e.target as HTMLImageElement).src = '/logo.jpg';
                }}
              />
            </div>

            <form onSubmit={handleLogin} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-slate-800 text-sm font-bold">NIP Klinisi / NIK Pasien / Username Admin</label>
                <input
                  type="text"
                  value={nip}
                  onChange={(e) => setNip(e.target.value)}
                  placeholder="Ketik 'admin' / 'pasien' / sembarang"
                  className="w-full px-4 py-3 bg-white/90 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-slate-800 focus:bg-white transition-colors"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-slate-800 text-sm font-bold">Kata Sandi</label>
                <input
                  type="password"
                  className="w-full px-4 py-3 bg-white/90 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-slate-800 focus:bg-white transition-colors"
                  required
                />
              </div>

              <div className="mt-2 flex flex-col items-center">
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-3.5 rounded-full transition-colors flex items-center justify-center gap-2"
                >
                  Masuk Sistem ➔
                </button>
                {isLoading ? (
                  <span className="text-[11px] text-slate-500 mt-3 font-bold uppercase tracking-widest animate-pulse">Menghubungkan ke EMR...</span>
                ) : (
                  <span className="text-[11px] text-[#f4efe5] mt-3 select-none">-</span> 
                )}
              </div>
            </form>
          </div>
        </motion.div>

        {/* KANAN: Video Lingkaran (Tanpa panel background gelap) */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="w-full md:w-1/2 flex flex-col justify-center items-center"
        >
          {/* Circular Video Container (Transparan karena videonya sudah transparan kata user) */}
          <div className="w-64 h-64 md:w-[400px] md:h-[400px] mb-6 flex items-center justify-center">
            {/* Karena video transparan, kita hilangkan bg-black dan border tebal */}
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-contain drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              <source src="/ctscan.mp4" type="video/mp4" />
              <img src="/ctscan.gif" alt="CT Scan" className="w-full h-full object-contain" />
            </video>
          </div>

          <p className="text-white text-center text-sm md:text-base max-w-md mb-8 leading-relaxed drop-shadow-md">
            Analisis volumetrik spasial tuberkulosis yang mempercepat diagnosis dengan tingkat kepercayaan medis tinggi.
          </p>

          <button 
            onClick={() => setShowModal(true)}
            className="bg-[#f4efe5] hover:bg-white text-slate-900 font-sans font-bold px-8 py-2.5 rounded-full transition-colors flex items-center gap-2 shadow-xl"
          >
            Hubungi Admin IT ➔
          </button>
        </motion.div>

      </div>

      {/* MODAL REGISTRASI (Hubungi Admin) */}
      <AnimatePresence>
        {showModal && (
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
              className="bg-[#f4efe5] rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center p-6 border-b border-[#e3d5b8] bg-[#fbf9f6]">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-800">Permintaan Akses</h3>
                  <p className="text-xs text-slate-500 font-bold mt-1">Data Anda akan diverifikasi oleh Admin RS.</p>
                </div>
                <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 text-slate-500 transition-colors">
                  <X size={18} />
                </button>
              </div>

              {/* Modal Body (Form) */}
              <form onSubmit={handleRegister} className="p-6 flex flex-col gap-4">
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Nomor Handphone</label>
                    <input type="tel" value={regData.phone} onChange={e => setRegData({...regData, phone: e.target.value})} required placeholder="08..." className="px-4 py-2.5 bg-white/60 border border-[#e3d5b8] rounded-xl text-sm focus:outline-none focus:border-slate-800" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Pribadi</label>
                    <input type="email" value={regData.email} onChange={e => setRegData({...regData, email: e.target.value})} required placeholder="email@domain.com" className="px-4 py-2.5 bg-white/60 border border-[#e3d5b8] rounded-xl text-sm focus:outline-none focus:border-slate-800" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Peran Pengguna</label>
                  <select value={regData.role} onChange={e => setRegData({...regData, role: e.target.value})} className="px-4 py-2.5 bg-white/60 border border-[#e3d5b8] rounded-xl text-sm focus:outline-none focus:border-slate-800">
                    <option>Klinisi (Dokter/Radiolog)</option>
                    <option>Pasien</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Catatan / Keperluan</label>
                  <textarea value={regData.notes} onChange={e => setRegData({...regData, notes: e.target.value})} required placeholder="Contoh: Dok, saya pasien dr. Budi ingin meminta akses Rontgen..." rows={3} className="px-4 py-2.5 bg-white/60 border border-[#e3d5b8] rounded-xl text-sm focus:outline-none focus:border-slate-800 resize-none"></textarea>
                </div>

                <button type="submit" className="mt-4 w-full bg-[#8c8c8c] hover:bg-[#6b6b6b] text-white font-bold py-3 rounded-xl transition-colors">
                  Kirim Permintaan
                </button>
              </form>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
