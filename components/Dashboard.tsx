
import React, { useState, useMemo } from 'react';
import { InspectionRecord, ContractType, SECURITY_ITEMS, SecurityItemState } from '../types';
import { generateSummary } from '../services/geminiService';

interface DashboardProps {
  records: InspectionRecord[];
  onDelete: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ records, onDelete }) => {
  const [filterContract, setFilterContract] = useState<string>('all');
  const [selectedRecord, setSelectedRecord] = useState<InspectionRecord | null>(null);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [loadingSummary, setLoadingSummary] = useState(false);

  const filteredRecords = useMemo(() => {
    if (filterContract === 'all') return records;
    return records.filter(r => r.contract === filterContract);
  }, [records, filterContract]);

  const stats = useMemo(() => {
    return {
      total: records.length,
      admin: records.filter(r => r.contract === ContractType.ADMINISTRADORA).length,
      images: records.filter(r => r.contract === ContractType.IMAGENES).length,
    };
  }, [records]);

  const handleOpenDetails = async (record: InspectionRecord) => {
    setSelectedRecord(record);
    setAiSummary('');
    setLoadingSummary(true);
    const summary = await generateSummary(record);
    setAiSummary(summary);
    setLoadingSummary(false);
  };

  if (records.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200">
        <div className="flex justify-center mb-4">
          <svg className="w-16 h-16 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-xl font-medium text-slate-600">No hay registros aún</h3>
        <p className="text-slate-400 mt-2">Comienza agregando tu primera inspección.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500">Total Inspecciones</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-indigo-500">
          <p className="text-sm font-medium text-slate-500">Administradora Country</p>
          <p className="text-3xl font-bold text-indigo-600 mt-1">{stats.admin}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-emerald-500">
          <p className="text-sm font-medium text-slate-500">Imágenes Diagnósticas</p>
          <p className="text-3xl font-bold text-emerald-600 mt-1">{stats.images}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-600">Filtrar por Contrato:</span>
          <select
            value={filterContract}
            onChange={(e) => setFilterContract(e.target.value)}
            className="rounded-lg border-slate-300 text-sm focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="all">Todos</option>
            <option value={ContractType.ADMINISTRADORA}>{ContractType.ADMINISTRADORA}</option>
            <option value={ContractType.IMAGENES}>{ContractType.IMAGENES}</option>
          </select>
        </div>
        <span className="text-sm text-slate-400">Mostrando {filteredRecords.length} resultados</span>
      </div>

      {/* Grid of Records */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecords.map((record) => (
          <div
            key={record.id}
            className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all group flex flex-col"
          >
            <div className="h-40 bg-slate-100 relative">
              {record.photo ? (
                <img src={record.photo} alt="Área" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-300 bg-slate-100">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
              <div className="absolute top-2 right-2 flex gap-1">
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-white ${
                  record.contract === ContractType.ADMINISTRADORA ? 'bg-indigo-500' : 'bg-emerald-500'
                }`}>
                  {record.contract === ContractType.ADMINISTRADORA ? 'Admin' : 'Imágenes'}
                </span>
              </div>
            </div>
            
            <div className="p-4 flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-slate-800 line-clamp-1">{record.area}</h4>
                <span className="text-[10px] text-slate-400 font-medium uppercase">{record.date}</span>
              </div>
              <p className="text-xs text-slate-500 font-medium mb-1">{record.sede}</p>
              <p className="text-xs text-slate-400 mb-4">{record.floor}</p>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {/* Fix: Destructure as [key, value] and cast value to SecurityItemState to fix unknown type errors */}
                {Object.entries(record.securitySystems).map(([key, value]) => {
                   const state = value as SecurityItemState;
                   if (!state.enabled) return null;
                   const label = SECURITY_ITEMS.find(item => item.id === key)?.label;
                   return (
                     <span key={key} className="bg-indigo-50 text-indigo-600 border border-indigo-100 px-2 py-0.5 rounded-full text-[10px] whitespace-nowrap flex items-center gap-1">
                       <span className="font-bold">{state.quantity}x</span> {label}
                     </span>
                   );
                })}
              </div>
            </div>

            <div className="p-4 bg-slate-50 flex justify-between gap-2 border-t border-slate-100 mt-auto">
              <button
                onClick={() => onDelete(record.id)}
                className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors"
                title="Eliminar registro"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
              <button
                onClick={() => handleOpenDetails(record)}
                className="text-indigo-600 hover:text-indigo-800 text-sm font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform"
              >
                Detalles e IA
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal with Gemini Summary */}
      {selectedRecord && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto overflow-x-hidden animate-in zoom-in-95 duration-300">
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center z-10">
              <h3 className="text-xl font-bold text-slate-800">Detalles de Inspección</h3>
              <button onClick={() => setSelectedRecord(null)} className="text-slate-400 hover:text-slate-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Contrato</label>
                  <p className="text-slate-800 font-medium">{selectedRecord.contract}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Sede</label>
                  <p className="text-slate-800 font-medium">{selectedRecord.sede}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Área y Piso</label>
                  <p className="text-slate-800 font-medium">{selectedRecord.area} - {selectedRecord.floor}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Fecha Registro</label>
                  <p className="text-slate-800 font-medium">{selectedRecord.date}</p>
                </div>
              </div>

              {selectedRecord.photo && (
                <div className="rounded-xl overflow-hidden shadow-inner border border-slate-200">
                  <img src={selectedRecord.photo} alt="Área inspeccionada" className="w-full object-cover max-h-64" />
                </div>
              )}

              <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 relative min-h-[100px]">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h4 className="text-indigo-800 font-bold text-sm">Resumen de Seguridad (Gemini AI)</h4>
                </div>
                {loadingSummary ? (
                  <div className="flex items-center gap-3 text-indigo-400 animate-pulse py-2">
                    <div className="w-4 h-4 rounded-full bg-indigo-400"></div>
                    <span className="text-sm font-medium italic">Gemini está analizando los datos...</span>
                  </div>
                ) : (
                  <p className="text-indigo-900 text-sm leading-relaxed italic">
                    "{aiSummary}"
                  </p>
                )}
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-800 mb-3">Sistemas Registrados:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {/* Fix: Added explicit type casting for security system state to resolve unknown type errors in modal mapping */}
                  {Object.entries(selectedRecord.securitySystems).map(([key, value]) => {
                    const state = value as SecurityItemState;
                    const item = SECURITY_ITEMS.find(i => i.id === key);
                    return (
                      <div key={key} className={`flex items-center justify-between gap-2 p-3 rounded-lg text-xs font-medium border ${
                        state.enabled ? 'bg-indigo-50 border-indigo-100 text-indigo-700' : 'bg-slate-50 border-slate-100 text-slate-400'
                      }`}>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${state.enabled ? 'bg-indigo-500' : 'bg-slate-300'}`} />
                          {item?.label}
                        </div>
                        {state.enabled && (
                          <span className="bg-indigo-600 text-white px-2 py-0.5 rounded text-[10px] font-bold">
                            Cant: {state.quantity}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-slate-50 border-t flex justify-end">
              <button
                onClick={() => setSelectedRecord(null)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-2 rounded-lg font-bold shadow-md transition-all"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
