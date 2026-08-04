import { useState } from 'react';
import { Check, X, Plus, Search, Filter } from 'lucide-react';
import { UploadModal } from '../components/UploadModal';

const mockRequests = [
  { id: 'REQ-01', name: 'Dr. Ahmad Setiawan', phone: '081234567890', email: 'ahmad.setiawan@rsud.com', role: 'Klinisi (Dokter/Radiolog)', notes: 'Mohon akses ke Worklist Rontgen Paru', status: 'pending', date: 'Hari Ini' },
  { id: 'REQ-02', name: 'Budi Santoso', phone: '085712345678', email: 'budi.s@gmail.com', role: 'Pasien', notes: 'Pasien dr. Ahmad, butuh lihat hasil 3D', status: 'pending', date: 'Hari Ini' },
];

const mockPatients = [
  { id: 'PAS-001', name: 'Budi Santoso', nik: '3578102030405001', dob: '1985-10-15', registeredDate: 'Hari Ini' },
  { id: 'PAS-002', name: 'Siti Aminah', nik: '3578102030405002', dob: '1990-05-20', registeredDate: 'Kemarin' },
];

export const AdminDashboard = () => {
  const [showUploadModal, setShowUploadModal] = useState(false);

  const handleUploadSubmit = (patientName: string, uploadMode: string) => {
    alert(`Data Pasien "${patientName}" berhasil didaftarkan (Mode Awal: ${uploadMode}). Data akan muncul di tabel pasien.`);
    setShowUploadModal(false);
  };

  return (
    <div className="w-full flex flex-col gap-10">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Permintaan Akses Sistem</h1>
        <p className="text-slate-500 font-medium mt-1">Kelola registrasi akun baru untuk dokter dan pasien yang terhubung ke SIMRS.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-slate-800 font-bold uppercase text-xs tracking-wider border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Nama Pendaftar</th>
              <th className="px-6 py-4">Kontak (Email / HP)</th>
              <th className="px-6 py-4">Peran Diminta</th>
              <th className="px-6 py-4 w-1/3">Catatan Medis / Keperluan</th>
              <th className="px-6 py-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockRequests.map((req) => (
              <tr key={req.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-800">{req.name}</div>
                  <div className="text-xs text-slate-400">ID: {req.id}</div>
                </td>
                <td className="px-6 py-4 font-medium">
                  <div>{req.email}</div>
                  <div className="text-slate-400">{req.phone}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${req.role === 'Pasien' ? 'bg-amber-100 text-amber-700' : 'bg-brand-100 text-brand-700'}`}>
                    {req.role}
                  </span>
                </td>
                <td className="px-6 py-4 italic text-slate-500">{req.notes}</td>
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center gap-2">
                    <button className="p-2 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200" title="Setujui (Buatkan Akun)">
                      <Check size={18} />
                    </button>
                    <button className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200" title="Tolak">
                      <X size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bagian 2: Daftar Pasien Terdaftar */}
      <div className="mt-4">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Daftar Pasien Terdaftar</h2>
            <p className="text-slate-500 font-medium mt-1">Manajemen rekam medis dan pendaftaran pasien baru secara manual.</p>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <input type="text" placeholder="Cari Nama/NIK..." className="w-64 pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none font-medium transition-all" />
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

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-800 font-bold uppercase text-xs tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">ID Pasien</th>
                <th className="px-6 py-4">Nama Lengkap</th>
                <th className="px-6 py-4">NIK</th>
                <th className="px-6 py-4">Tanggal Lahir</th>
                <th className="px-6 py-4">Terdaftar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockPatients.map((pas) => (
                <tr key={pas.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-800">{pas.id}</td>
                  <td className="px-6 py-4 font-medium">{pas.name}</td>
                  <td className="px-6 py-4">{pas.nik}</td>
                  <td className="px-6 py-4">{pas.dob}</td>
                  <td className="px-6 py-4 text-slate-500">{pas.registeredDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <UploadModal 
        isOpen={showUploadModal} 
        onClose={() => setShowUploadModal(false)} 
        onSubmit={handleUploadSubmit} 
      />

    </div>
  );
};
