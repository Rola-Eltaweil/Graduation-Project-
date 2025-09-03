import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { PatientProvider } from './context/patient';
import { AdminProvider } from './context/admin';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <PatientProvider>
    <AdminProvider>
      <App />
    </AdminProvider>
  </PatientProvider>
);