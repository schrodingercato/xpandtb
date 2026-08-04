import { Check, X } from 'lucide-react';

const mockRequests = [
  { id: 'REQ-01', name: 'Dr. Ahmad Setiawan', phone: '081234567890', email: 'ahmad.setiawan@rsud.com', role: 'Klinisi (Dokter/Radiolog)', notes: 'Mohon akses ke Worklist Rontgen Paru', status: 'pending', date: 'Hari Ini' },
  { id: 'REQ-02', name: 'Budi Santoso', phone: '085712345678', email: 'budi.s@gmail.com', role: 'Pasien', notes: 'Pasien dr. Ahmad, butuh lihat hasil 3D', status: 'pending', date: 'Hari Ini' },
];

export const AdminDashboard = () => {
  return (
    <div className="w-full flex flex-col gap-6">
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
    </div>
  );
};
