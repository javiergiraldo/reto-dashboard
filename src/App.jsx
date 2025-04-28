import React from 'react';
import DashboardLayout from './components/DashboardLayout';
import './App.css'; // Importar estilos

function App() {
  return (
    <div className="mx-auto bg-gray-200 min-h-screen rounded">
      <header className="bg-white shadow-md py-4">
        <h1 className="text-2xl font-bold text-gray-800 text-center">Dashboard de Datos Simulado</h1>
      </header>
      <main className="container mx-auto mt-8">
        <DashboardLayout />
      </main>
    </div>
  );
}

export default App;