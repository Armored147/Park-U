import { useState } from 'react';
import { ArrowLeft, Car, Edit2, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';

type Vehicle = {
  id: number;
  placa: string;
  tipo: string;
};

export function Vehicles() {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState<Vehicle[]>([
    { id: 1, placa: 'MVM 655', tipo: 'Estandar' },
    { id: 2, placa: 'ZUNM 776', tipo: 'Electrico' },
  ]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<{ placa: string; tipo: string }>({
    placa: '',
    tipo: '',
  });

  const vehicleTypes = ['Estandar', 'Electrico', 'Movilidad reducida', 'Bajas emisiones'];

  const handleEdit = (vehicle: Vehicle) => {
    setEditingId(vehicle.id);
    setEditForm({ placa: vehicle.placa, tipo: vehicle.tipo });
  };

  const handleSave = (id: number) => {
    setVehicles(
      vehicles.map((v) =>
        v.id === id ? { ...v, placa: editForm.placa, tipo: editForm.tipo } : v
      )
    );
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({ placa: '', tipo: '' });
  };

  return (
    <div className="min-h-screen pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 pt-12 pb-20 px-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={() => navigate('/home')}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
          <h1 className="text-2xl font-semibold text-white">Mis Vehículos</h1>
        </div>
        <p className="text-indigo-100 ml-14">Administra tus vehículos registrados</p>
      </div>

      <div className="px-6 mt-6">
        <div className="space-y-4">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    vehicle.tipo === 'Electrico' 
                      ? 'bg-emerald-100 text-emerald-600' 
                      : 'bg-indigo-100 text-indigo-600'
                  }`}>
                    <Car size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Vehículo {vehicle.id}</h3>
                    <p className="text-sm text-gray-500">
                      {vehicle.tipo === 'Electrico' && '⚡ '}
                      {vehicle.tipo}
                    </p>
                  </div>
                  {editingId !== vehicle.id && (
                    <button
                      onClick={() => handleEdit(vehicle)}
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <Edit2 size={18} className="text-gray-600" />
                    </button>
                  )}
                </div>

                {editingId === vehicle.id ? (
                  // Edit Mode
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Placa
                      </label>
                      <input
                        type="text"
                        value={editForm.placa}
                        onChange={(e) =>
                          setEditForm({ ...editForm, placa: e.target.value.toUpperCase() })
                        }
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-900 font-medium"
                        placeholder="Ej: ABC 123"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tipo
                      </label>
                      <select
                        value={editForm.tipo}
                        onChange={(e) =>
                          setEditForm({ ...editForm, tipo: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-900 font-medium"
                      >
                        {vehicleTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={handleCancel}
                        className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                      >
                        <X size={18} />
                        Cancelar
                      </button>
                      <button
                        onClick={() => handleSave(vehicle.id)}
                        className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <Check size={18} />
                        Guardar
                      </button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div className="space-y-3 bg-gray-50 rounded-xl p-4">
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600">Placa</span>
                      <span className="font-semibold text-gray-900 text-lg tracking-wide">
                        {vehicle.placa}
                      </span>
                    </div>
                    <div className="h-px bg-gray-200"></div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600">Tipo</span>
                      <span className="font-medium text-gray-900">{vehicle.tipo}</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4"
        >
          <p className="text-sm text-blue-800">
            💡 <span className="font-medium">Tip:</span> Mantén la información de tus vehículos actualizada para un mejor servicio.
          </p>
        </motion.div>
      </div>
    </div>
  );
}