import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Box, Check, BrainCircuit, ActivitySquare } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

const LungLobe = ({ position, rotation }: { position: [number, number, number], rotation: [number, number, number] }) => (
  <mesh position={position} rotation={rotation}>
    <capsuleGeometry args={[1.5, 4, 16, 32]} />
    <meshPhysicalMaterial color="#3b82f6" transparent opacity={0.15} roughness={0.1} transmission={0.9} thickness={1} />
  </mesh>
);
const Cavity = ({ position, scale = 1 }: { position: [number, number, number], scale?: number }) => (
  <mesh position={position} scale={scale}>
    <sphereGeometry args={[0.4, 16, 16]} />
    <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.5} roughness={0.8} />
  </mesh>
);
const Scene3D = () => (
  <>
    <ambientLight intensity={0.5} />
    <directionalLight position={[10, 10, 5]} intensity={1} />
    <OrbitControls autoRotate autoRotateSpeed={1} />
    <group>
      <LungLobe position={[-1.8, 0, 0]} rotation={[0, 0, -0.1]} />
      <LungLobe position={[1.8, 0, 0]} rotation={[0, 0, 0.1]} />
      <Cavity position={[-1.5, 1.5, 0.5]} scale={1.2} />
      <Cavity position={[-1.2, 1.7, 0.7]} scale={0.8} />
    </group>
  </>
);

export const Dashboard = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'3d' | '2d'>('3d');

  return (
    <div className="w-full h-[calc(100vh-64px)] flex flex-col font-sans">
      {/* Top Header - Sangat Bersih */}
      <div className="flex justify-between items-center mb-6 shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/app')} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors">
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Agus Pratama</h1>
            <p className="text-sm font-bold text-slate-500">ID Kasus: {id || 'XP-24-003'} • Pemeriksaan Bulan 0</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 text-slate-700 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors">Catat & Tunda</button>
          <button className="bg-brand-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-brand-700 transition-colors flex items-center gap-2 shadow-md shadow-brand-500/20">
            <Check size={18} /> Validasi Hasil AI
          </button>
        </div>
      </div>

      {/* Split Pane Layout (Partial Dark Mode) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        
        {/* Kiri: Clinical Viewer (DARK MODE) */}
        <div className="lg:col-span-8 bg-dark-900 rounded-3xl overflow-hidden flex flex-col relative border border-slate-800 shadow-xl shadow-slate-900/20">
          
          {/* Viewer Tabs (Floating) */}
          <div className="absolute top-6 left-6 z-10 flex bg-white/10 p-1 rounded-xl backdrop-blur-md border border-white/5">
            <button onClick={() => setActiveTab('3d')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === '3d' ? 'bg-white text-slate-900 shadow-sm' : 'text-white/60 hover:text-white'}`}>
              <Box size={16} /> Volume 3D
            </button>
            <button onClick={() => setActiveTab('2d')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === '2d' ? 'bg-white text-slate-900 shadow-sm' : 'text-white/60 hover:text-white'}`}>
              <ActivitySquare size={16} /> 2D Cross-check
            </button>
          </div>

          <div className="flex-1 w-full h-full relative cursor-move">
            {activeTab === '3d' ? (
              <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
                <Scene3D />
              </Canvas>
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8 bg-black">
                <img src="/gambarrontgen.jpg" className="h-full object-contain opacity-70" alt="CXR" />
              </div>
            )}
            
            {/* Tools Overlay */}
            <div className="absolute bottom-6 left-6 flex gap-3">
              <div className="px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 backdrop-blur-md flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]"></div>
                <span className="text-xs font-bold text-white/90">Kavitas Aktif</span>
              </div>
            </div>
          </div>
        </div>

        {/* Kanan: Analytical Report (LIGHT MODE) */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 flex flex-col gap-6 border border-slate-200 overflow-y-auto shadow-sm">
          
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <BrainCircuit size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Analisis AI Volumetrik</h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Keyakinan: 82% (Sedang)</p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Total Lesi Terdeteksi</span>
            <div className="flex items-baseline gap-1 text-slate-900">
              <span className="text-5xl font-extrabold tracking-tighter">42.5</span>
              <span className="text-lg font-bold text-slate-400">cm³</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold text-slate-800">Distribusi Lobus (Rinci)</h3>
            
            {[
              { label: 'Kanan Atas (RUL)', vol: '30.2', pct: '71%', active: true },
              { label: 'Kiri Atas (LUL)', vol: '8.2', pct: '19%', active: true },
              { label: 'Kanan Bawah (RLL)', vol: '4.1', pct: '10%', active: true },
              { label: 'Kiri Bawah (LLL)', vol: '0.0', pct: '0%', active: false },
              { label: 'Kanan Tengah (RML)', vol: '0.0', pct: '0%', active: false },
            ].map(l => (
              <div key={l.label} className="flex justify-between items-center text-sm">
                <span className={`font-medium ${l.active ? 'text-slate-700' : 'text-slate-400'}`}>{l.label}</span>
                <div className="flex items-center gap-3">
                  <span className={`font-bold ${l.active ? 'text-slate-900' : 'text-slate-300'}`}>{l.vol} cm³</span>
                  <span className={`text-xs w-8 text-right font-bold ${l.active ? 'text-brand-500' : 'text-slate-300'}`}>{l.pct}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-6 border-t border-slate-100">
            <label className="text-xs font-bold text-slate-700 mb-2 block">Catatan Dokter (Tercetak di Rekam Medis)</label>
            <textarea 
              placeholder="Ketik observasi klinis tambahan di sini..." 
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 h-24 resize-none transition-all"
            ></textarea>
          </div>
        </div>

      </div>
    </div>
  );
};
