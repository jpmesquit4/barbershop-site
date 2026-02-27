import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.scss';

import Register from './pages/register';
import Login from './pages/login';
import Home from './pages/home';
import Admin from './pages/admin';
import Bloqueios from './pages/configAgenda';
import Agendamentos from './pages/agendamentos';

import AdminLogin from './pages/loginAdmin';
import AdminRegister from './pages/registerAdmin';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/admin/configHorarioPadrao" element={<Admin />} />
        <Route path="/admin/configAgenda" element={<Bloqueios />} />
        <Route path="/admin/agendamentos" element={<Agendamentos />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
