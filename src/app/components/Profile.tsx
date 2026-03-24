import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext'
import { ArrowLeft, User, Mail, Phone, Lock, CreditCard, Bell, Shield, LogOut, ChevronRight, Edit2, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';

export function Profile() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [isLoadingProfile, setIsLoadingProfile] = useState(true)
  const [formData, setFormData] = useState({ nombre: '', email: '', telefono: '' })
  const [tempData, setTempData] = useState(formData)
  const [vehiculosCount, setVehiculosCount] = useState(0)

useEffect(() => {
  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/auth/profile', {
        headers: { Authorization: `Bearer ${user?.token}` }
      })

    if (res.status === 401) { 
      await logout()
      navigate('/')
      return
    }

      const data = await res.json()
      const profile = { nombre: data.nombre, email: data.email, telefono: data.telefono }
      setFormData(profile)
      setTempData(profile)

      const resVehiculos = await fetch('/api/auth/vehiculos', {
        headers: { Authorization: `Bearer ${user?.token}` }
      })
      const dataVehiculos = await resVehiculos.json()
      setVehiculosCount(dataVehiculos.vehiculos.length)

    } catch (err) {
      console.error('Error cargando perfil', err)
    } finally {
      setIsLoadingProfile(false)
    }
  }


  if (user?.token) fetchProfile()
}, [user])


const handleSave = async () => {
  try {
    const res = await fetch('/api/auth/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user?.token}`
      },
      body: JSON.stringify({ nombre: tempData.nombre,  telefono: tempData.telefono })
    })
    if (!res.ok) throw new Error('Error al guardar')
    setFormData(tempData)
    setIsEditing(false)
  } catch (err) {
    console.error('Error guardando perfil', err)
  }
}

const handleCancel = () => {
  setTempData(formData)
  setIsEditing(false)
}
  const settingsSections = [
    {
      title: 'Cuenta',
      items: [
        { icon: Check, label: 'Gestionar mis vehículos', action: () => navigate('/home/vehicles') },
        { icon: Lock, label: 'Cambiar contraseña', action: () => {} },
        { icon: CreditCard, label: 'Métodos de pago', action: () => {} },
        { icon: Bell, label: 'Notificaciones', action: () => {} },
      ],
    },
    {
      title: 'Seguridad',
      items: [
        { icon: Shield, label: 'Ajustes de privacidad', action: () => {} },
      ],
    },
  ];

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  if (isLoadingProfile) {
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
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/home')}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ArrowLeft size={20} className="text-white" />
            </button>
            <h1 className="text-2xl font-semibold text-white">Perfil</h1>
          </div>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <Edit2 size={18} className="text-white" />
            </button>
          )}
        </div>

        {/* Profile Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center"
        >
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-3 shadow-lg">
            <User className="text-indigo-600" size={48} />
          </div>
          <h2 className="text-white text-xl font-semibold">{formData.nombre}</h2>
        </motion.div>
      </div>

      <div className="px-6 -mt-8">
        {/* Personal Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Información personal</h3>
            {isEditing && (
              <div className="flex gap-2">
                <button
                  onClick={handleCancel}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X size={16} className="text-gray-600" />
                </button>
                <button
                  onClick={handleSave}
                  className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center hover:bg-emerald-200 transition-colors"
                >
                  <Check size={16} className="text-emerald-600" />
                </button>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {/* Name */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <User className="text-indigo-600" size={20} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Nombre</p>
                {isEditing ? (
                  <input
                    type="text"
                    value={tempData.nombre}
                    onChange={(e) => setTempData({ ...tempData, nombre: e.target.value })}
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="font-medium text-gray-900">{formData.nombre}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="text-emerald-600" size={20} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Correo electrónico</p>
                {isEditing ? (
                  <input
                    type="email"
                    value={tempData.email}
                    onChange={(e) => setTempData({ ...tempData, email: e.target.value })}
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="font-medium text-gray-900">{formData.email}</p>
                )}
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="text-purple-600" size={20} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Celular</p>
                {isEditing ? (
                  <input
                    type="tel"
                    value={tempData.telefono}
                    onChange={(e) => setTempData({ ...tempData, telefono: e.target.value })}
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="font-medium text-gray-900">{formData.telefono}</p>
                )}
              </div>
            </div>

            {/* Vehicles Registered */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Check className="text-blue-600" size={20} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Vehículos registrados</p>
                <p className="font-medium text-gray-900">{vehiculosCount}/2</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + sectionIndex * 0.1 }}
            className="mb-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{section.title}</h3>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {section.items.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className={`w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors ${
                      index !== section.items.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Icon className="text-gray-600" size={20} />
                      </div>
                      <span className="font-medium text-gray-900">{item.label}</span>
                    </div>
                    <ChevronRight className="text-gray-400" size={20} />
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}

        {/* Logout Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onClick={() => setShowLogoutModal(true)}
          className="w-full bg-red-50 border-2 border-red-200 text-red-600 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
          whileTap={{ scale: 0.98 }}
        >
          <LogOut size={20} />
          Cerrar sesión
        </motion.button>

        {/* App Version */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-6 text-sm text-gray-500"
        >
          Version 1.0.0
        </motion.div>
      </div>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setShowLogoutModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl shadow-2xl z-50 max-w-sm w-full mx-6 p-6"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <LogOut className="text-red-600" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Cerrar sesión</h3>
                <p className="text-gray-600">¿Estás seguro de que quieres salir de tu cuenta?</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleLogout}
                  className="flex-1 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors"
                >
                  Salir
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}