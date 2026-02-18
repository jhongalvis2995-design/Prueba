
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { InspectionForm } from './components/InspectionForm';
import { Dashboard } from './components/Dashboard';
import { InspectionRecord } from './types';

const App: React.FC = () => {
  const [records, setRecords] = useState<InspectionRecord[]>([]);
  const [view, setView] = useState<'form' | 'dashboard'>('dashboard');

  // Load initial data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('country_inspections');
    if (saved) {
      try {
        setRecords(JSON.parse(saved));
      } catch (e) {
        console.error("Error parsing saved records", e);
      }
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('country_inspections', JSON.stringify(records));
  }, [records]);

  const handleAddRecord = (newRecord: InspectionRecord) => {
    setRecords(prev => [newRecord, ...prev]);
    setView('dashboard');
  };

  const handleDeleteRecord = (id: string) => {
    setRecords(prev => prev.filter(r => r.id !== id));
  };

  return (
    <Layout currentView={view} setView={setView}>
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {view === 'form' ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">
              Nuevo Registro de Inspección
            </h2>
            <div className="flex justify-center">
              <div className="w-full max-w-4xl">
                <InspectionForm onSave={handleAddRecord} onCancel={() => setView('dashboard')} />
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in duration-500">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-slate-800">Panel de Control de Inspecciones</h2>
              <button
                onClick={() => setView('form')}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Nuevo Registro
              </button>
            </div>
            <Dashboard records={records} onDelete={handleDeleteRecord} />
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;
