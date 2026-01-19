
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import AssistantIA from './components/AssistantIA';
import { CERTIFICATE_DATA } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'curriculum':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold mb-6">Módulos Formativos</h3>
            <div className="grid grid-cols-1 gap-4">
              {CERTIFICATE_DATA.modules.map((module) => (
                <div key={module.id} className="bg-white p-6 rounded-2xl border shadow-sm hover:border-blue-200 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{module.code}</span>
                      <h4 className="text-xl font-bold text-gray-900">{module.name}</h4>
                    </div>
                    <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-mono">{module.hours}h</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-4">{module.description}</p>
                  <div className="space-y-2">
                    {module.units.map(unit => (
                      <div key={unit.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl text-sm border border-gray-100 hover:bg-white transition-colors cursor-pointer">
                        <div className="flex items-center gap-3">
                          <i className="fas fa-chevron-right text-gray-300 text-xs"></i>
                          <span className="font-medium text-gray-700">{unit.code}: {unit.name}</span>
                        </div>
                        <span className="text-gray-400 font-mono text-xs">{unit.hours}h</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'assistant':
        return <AssistantIA />;
      case 'tools':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-2xl border shadow-sm flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 text-2xl">
                <i className="fas fa-calculator"></i>
              </div>
              <h4 className="font-bold text-lg mb-2">Calculadora de Stock</h4>
              <p className="text-sm text-gray-500 mb-6">Calcula el stock de seguridad, punto de pedido y ratios de rotación.</p>
              <button className="w-full py-2 bg-gray-900 text-white rounded-xl font-medium hover:bg-black transition-all">Abrir Herramienta</button>
            </div>
            <div className="bg-white p-8 rounded-2xl border shadow-sm flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 text-2xl">
                <i className="fas fa-map"></i>
              </div>
              <h4 className="font-bold text-lg mb-2">Simulador Lay-out</h4>
              <p className="text-sm text-gray-500 mb-6">Diseña visualmente la zonificación de tu almacén (Zonas ABC, Carga, Picking).</p>
              <button className="w-full py-2 bg-gray-900 text-white rounded-xl font-medium hover:bg-black transition-all">Empezar Diseño</button>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeSection={activeSection} setActiveSection={setActiveSection}>
      {renderContent()}
    </Layout>
  );
};

export default App;
