
import React, { useState } from 'react';
import { ContractType, SEDES_MAP, SECURITY_ITEMS, SecuritySystems, InspectionRecord, FLOORS_LIST, AREAS_LIST } from '../types';

interface InspectionFormProps {
  onSave: (record: InspectionRecord) => void;
  onCancel: () => void;
}

export const InspectionForm: React.FC<InspectionFormProps> = ({ onSave, onCancel }) => {
  const [contract, setContract] = useState<ContractType>(ContractType.ADMINISTRADORA);
  const [sede, setSede] = useState<string>(SEDES_MAP[ContractType.ADMINISTRADORA][0]);
  const [floor, setFloor] = useState<string>(FLOORS_LIST[0]);
  const [customFloor, setCustomFloor] = useState<string>('');
  const [area, setArea] = useState<string>(AREAS_LIST[0]);
  const [customArea, setCustomArea] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  const [securitySystems, setSecuritySystems] = useState<SecuritySystems>({
    fireDetection: { enabled: false, quantity: 0 },
    strobeSiren: { enabled: false, quantity: 0 },
    manualStations: { enabled: false, quantity: 0 },
    smokeDetectors: { enabled: false, quantity: 0 },
    securityCameras: { enabled: false, quantity: 0 },
    accessControl: { enabled: false, quantity: 0 },
    alarmSystems: { enabled: false, quantity: 0 },
  });

  const handleContractChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newContract = e.target.value as ContractType;
    setContract(newContract);
    setSede(SEDES_MAP[newContract][0]);
  };

  const handleCheckboxChange = (id: keyof SecuritySystems) => {
    setSecuritySystems(prev => ({
      ...prev,
      [id]: { ...prev[id], enabled: !prev[id].enabled, quantity: !prev[id].enabled ? 1 : 0 }
    }));
  };

  const handleQuantityChange = (id: keyof SecuritySystems, value: string) => {
    const quantity = parseInt(value, 10) || 0;
    setSecuritySystems(prev => ({
      ...prev,
      [id]: { ...prev[id], quantity }
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const finalFloor = floor === 'OTRO' ? customFloor : floor;
    const finalArea = area === 'OTRA' ? customArea : area;

    if (!finalFloor || !finalArea) {
      alert("Por favor complete todos los campos obligatorios");
      return;
    }

    const newRecord: InspectionRecord = {
      id: crypto.randomUUID(),
      date,
      contract,
      sede,
      floor: finalFloor,
      area: finalArea,
      photo,
      securitySystems,
      createdAt: Date.now()
    };
    onSave(newRecord);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="p-6 md:p-8 space-y-8">
        
        {/* Basic Information Section */}
        <section>
          <h3 className="text-lg font-semibold text-slate-800 border-b pb-2 mb-4">Información General</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Contrato</label>
              <select
                value={contract}
                onChange={handleContractChange}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all p-2 bg-slate-50"
              >
                {Object.values(ContractType).map(ct => (
                  <option key={ct} value={ct}>{ct}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Sede</label>
              <select
                value={sede}
                onChange={(e) => setSede(e.target.value)}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all p-2 bg-slate-50"
              >
                {SEDES_MAP[contract].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Piso</label>
              <select
                value={floor}
                onChange={(e) => setFloor(e.target.value)}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all p-2 bg-slate-50"
              >
                {FLOORS_LIST.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
              {floor === 'OTRO' && (
                <input
                  type="text"
                  value={customFloor}
                  onChange={(e) => setCustomFloor(e.target.value)}
                  placeholder="Especifique el piso"
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all p-2 bg-white animate-in slide-in-from-top-1"
                  required
                />
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Área específica</label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all p-2 bg-slate-50"
              >
                {AREAS_LIST.map(a => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
              {area === 'OTRA' && (
                <input
                  type="text"
                  value={customArea}
                  onChange={(e) => setCustomArea(e.target.value)}
                  placeholder="Especifique el área"
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all p-2 bg-white animate-in slide-in-from-top-1"
                  required
                />
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Fecha de Registro</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all p-2 bg-slate-50"
              />
            </div>
          </div>
        </section>

        {/* Security Checklist Section */}
        <section>
          <h3 className="text-lg font-semibold text-slate-800 border-b pb-2 mb-4">Requerimientos / Sistemas de Seguridad</h3>
          <p className="text-sm text-slate-500 mb-6">Marque los sistemas que el espacio requiere y especifique la cantidad.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECURITY_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                  securitySystems[item.id].enabled
                    ? 'bg-indigo-50 border-indigo-200 shadow-sm'
                    : 'bg-white border-slate-200 opacity-70 hover:opacity-100'
                }`}
              >
                <label className="flex items-center cursor-pointer flex-grow">
                  <input
                    type="checkbox"
                    checked={securitySystems[item.id].enabled}
                    onChange={() => handleCheckboxChange(item.id)}
                    className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 mr-4"
                  />
                  <span className="text-sm font-semibold text-slate-700">{item.label}</span>
                </label>
                
                {securitySystems[item.id].enabled && (
                  <div className="flex items-center gap-2 animate-in fade-in zoom-in-95 duration-200">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase">Cantidad:</span>
                    <input
                      type="number"
                      min="1"
                      value={securitySystems[item.id].quantity}
                      onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                      className="w-20 rounded-lg border-indigo-200 focus:ring-indigo-500 focus:border-indigo-500 text-sm font-bold text-indigo-700 p-2 text-center"
                      required
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Photo Upload Section */}
        <section>
          <h3 className="text-lg font-semibold text-slate-800 border-b pb-2 mb-4">Registro Fotográfico</h3>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-full md:w-1/2">
              <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition-all overflow-hidden relative">
                {photo ? (
                  <img src={photo} alt="Vista previa" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg className="w-10 h-10 mb-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="mb-2 text-sm text-slate-500 font-semibold text-center px-4">Haz clic para subir foto del área</p>
                    <p className="text-xs text-slate-400">PNG, JPG o JPEG</p>
                  </div>
                )}
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
            </div>
            <div className="w-full md:w-1/2 text-sm text-slate-500 italic bg-amber-50 p-4 rounded-lg border border-amber-100">
              <p>Nota: Asegúrese de que el registro fotográfico sea claro y muestre el estado general del área para facilitar la identificación de necesidades.</p>
            </div>
          </div>
        </section>
      </div>

      <div className="bg-slate-100 px-6 py-4 flex justify-end gap-3 border-t border-slate-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-8 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-md transition-all active:scale-95"
        >
          Guardar Registro
        </button>
      </div>
    </form>
  );
};
