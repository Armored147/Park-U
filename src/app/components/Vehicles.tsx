import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext'
import { ArrowLeft, Car, Edit2, Check, X, Plus } from 'lucide-react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';

type Vehicle = {
  id: number;
  placa: string;
  tipo: string;
  modelo: string;
};

const emptyForm = { placa: '', tipo: 'Estandar', modelo: 'Carro' }

export function Vehicles() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editForm, setEditForm] = useState(emptyForm)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newForm, setNewForm] = useState(emptyForm)

  const vehicleTypes = ['Estandar', 'Electrico', 'Movilidad reducida', 'Bajas emisiones']

  useEffect(() => {
    const fetchVehiculos = async () => {
      try {
        const res = await fetch('/api/auth/vehiculos', {
          headers: { Authorization: `Bearer ${user?.token}` }
        })
        if (!res.ok) return
        const data = await res.json()
        setVehicles(data.vehiculos)
      } catch (err) {
        console.error('Error cargando vehículos', err)
      } finally {
        setIsLoading(false)
      }
    }

    if (user?.token) fetchVehiculos()
  }, [user])

  const handleEdit = (vehicle: Vehicle) => {
    setEditingId(vehicle.id)
    setEditForm({ placa: vehicle.placa, tipo: vehicle.tipo, modelo: vehicle.modelo })
  }

  const handleSave = async (id: number) => {
    try {
      const res = await fetch(`/api/auth/vehiculos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user?.token}`
        },
        body: JSON.stringify(editForm)
      })
      if (!res.ok) throw new Error('Error al guardar')
      const data = await res.json()
      setVehicles(vehicles.map(v => v.id === id ? data.vehiculo : v))
      setEditingId(null)
    } catch (err) {
      console.error('Error guardando vehículo', err)
    }
  }

  const [addError, setAddError] = useState('')

const handleAdd = async () => {
  setAddError('')
  try {
    const res = await fetch('/api/auth/vehiculos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user?.token}`
      },
      body: JSON.stringify(newForm)
    })
    const data = await res.json()
    if (!res.ok) {
      setAddError(data.error)  // ← muestra el error
      return
    }
    setVehicles([...vehicles, data.vehiculo])
    setNewForm(emptyForm)
    setShowAddForm(false)
  } catch (err) {
    console.error('Error agregando vehículo', err)
  }
}

  const handleCancel = () => {
    setEditingId(null)
    setEditForm(emptyForm)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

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
        {/* Lista de vehículos */}
        {vehicles.length === 0 && !showAddForm ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8 text-center mb-4"
          >
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Car className="text-indigo-600" size={32} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Sin vehículos registrados</h3>
            <p className="text-gray-500 text-sm">Agrega tu primer vehículo para comenzar</p>
          </motion.div>
        ) : (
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
                      <h3 className="font-semibold text-gray-900">Vehículo {index + 1}</h3>
                      <p className="text-sm text-gray-500">
                        {vehicle.tipo === 'Electrico' && '⚡ '}{vehicle.tipo}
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
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Placa</label>
                        <input
                          type="text"
                          value={editForm.placa}
                          onChange={(e) => setEditForm({ ...editForm, placa: e.target.value.toUpperCase() })}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 font-medium"
                          placeholder="Ej: ABC 123"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Categoría</label>
                        <select
                          value={editForm.modelo}  // o newForm.modelo según el formulario
                          onChange={(e) => setEditForm({ ...editForm, modelo: e.target.value })}  // o setNewForm
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 font-medium"
                        >
                          <option value="Carro">Carro</option>
                          <option value="Moto">Moto</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                        <select
                          value={editForm.tipo}
                          onChange={(e) => setEditForm({ ...editForm, tipo: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 font-medium"
                        >
                          {vehicleTypes.map(type => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex gap-3 pt-2">
                        <button onClick={handleCancel} className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                          <X size={18} /> Cancelar
                        </button>
                        <button onClick={() => handleSave(vehicle.id)} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
                          <Check size={18} /> Guardar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 bg-gray-50 rounded-xl p-4">
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600">Placa</span>
                        <span className="font-semibold text-gray-900 text-lg tracking-wide">{vehicle.placa}</span>
                      </div>
                      <div className="h-px bg-gray-200"></div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600">Categoría</span>
                        <span className="font-medium text-gray-900">{vehicle.modelo}</span>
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
        )}

        {/* Formulario agregar vehículo */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-lg p-6 mt-4"
            >
              <h3 className="font-semibold text-gray-900 mb-4">Nuevo vehículo</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Placa</label>
                  <input
                    type="text"
                    value={newForm.placa}
                    onChange={(e) => setNewForm({ ...newForm, placa: e.target.value.toUpperCase() })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 font-medium"
                    placeholder="Ej: ABC 123"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Categoría</label>
                  <select
                    value={newForm.modelo}  // o newForm.modelo según el formulario
                    onChange={(e) => setEditForm({ ...newForm, modelo: e.target.value })}  // o setNewForm
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 font-medium"
                  >
                    <option value="Carro">Carro</option>
                    <option value="Moto">Moto</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                  <select
                    value={newForm.tipo}
                    onChange={(e) => setNewForm({ ...newForm, tipo: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 font-medium"
                  >
                    {vehicleTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => { setShowAddForm(false); setNewForm(emptyForm) }} className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                    <X size={18} /> Cancelar
                  </button>
                  <button onClick={handleAdd} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
                    <Check size={18} /> Agregar
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {addError && (
          <p className="text-red-500 text-sm text-center">{addError}</p>
        )}

        {/* Botón agregar */}
        {!showAddForm && vehicles.length < 2 &&  (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setShowAddForm(true)}
            className="w-full mt-4 py-4 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 shadow-lg"
          >
            <Plus size={20} /> Agregar vehículo
          </motion.button>
        )}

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
  )
}