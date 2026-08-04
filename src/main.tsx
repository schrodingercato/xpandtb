import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

import { Login } from './pages/Login';
import { MainLayout } from './layouts/MainLayout';
import { Worklist } from './pages/Worklist';
import { Dashboard } from './pages/Dashboard';

import { AdminLayout } from './layouts/AdminLayout';
import { AdminDashboard } from './pages/AdminDashboard';
import { PasienLayout } from './layouts/PasienLayout';
import { PasienDashboard } from './pages/PasienDashboard';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Rute Halaman Depan */}
        <Route path="/" element={<Login />} />
        
        {/* Rute Klinisi (Dokter) */}
        <Route path="/app" element={<MainLayout />}>
          <Route index element={<Worklist />} />
          <Route path="dashboard/:id" element={<Dashboard />} />
        </Route>

        {/* Rute Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
        </Route>

        {/* Rute Pasien */}
        <Route path="/pasien" element={<PasienLayout />}>
          <Route index element={<PasienDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
