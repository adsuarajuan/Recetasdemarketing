
import React from 'react';
import { CERTIFICATE_DATA } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{CERTIFICATE_DATA.name}</h1>
          <p className="text-gray-600 leading-relaxed">
            Complemento digital oficial para la impartición del certificado {CERTIFICATE_DATA.code}. 
            Accede a recursos, gestiona el temario y utiliza el asistente IA especializado en logística de almacenamiento.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-100">
              Nivel {CERTIFICATE_DATA.level}
            </span>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-100">
              {CERTIFICATE_DATA.duration} Horas totales
            </span>
          </div>
        </div>
        <div className="w-full md:w-64 aspect-square bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 overflow-hidden">
           <img src="https://picsum.photos/400/400?grayscale" alt="Warehouse" className="object-cover w-full h-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4">
            <i className="fas fa-boxes-stacked"></i>
          </div>
          <h3 className="font-bold text-lg mb-2">3 Módulos Formativos</h3>
          <p className="text-sm text-gray-500">Desde el diseño del almacén hasta la optimización de la cadena.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-4">
            <i className="fas fa-user-gear"></i>
          </div>
          <h3 className="font-bold text-lg mb-2">Perfil Profesional</h3>
          <p className="text-sm text-gray-500">Formamos Jefes de Almacén y Técnicos en gestión de stocks.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center mb-4">
            <i className="fas fa-shield-halved"></i>
          </div>
          <h3 className="font-bold text-lg mb-2">Seguridad Transversal</h3>
          <p className="text-sm text-gray-500">Formación integral en prevención de riesgos laborales (UF0928).</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
