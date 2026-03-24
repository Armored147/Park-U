import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext'
import { ParkingSquare, CreditCard, User, ChevronRight, Car, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export function Home() {
  const navigate = useNavigate();
  
  const { user } = useAuth()
  const [balance, setBalance] = useState(0)

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const res = await fetch('/api/auth/cuenta', {
          headers: { Authorization: `Bearer ${user?.token}` }
        })
        if (!res.ok) return
        const data = await res.json()
        setBalance(data.saldo ?? 0)
      } catch (err) {
        console.error('Error cargando saldo', err)
      }
    }

    if (user?.token) fetchBalance()
  }, [user])
    
  const currentParking = {
    active: true,
    spot: 'A-24',
    duration: '2h 15m',
    floor: 'Parqueadero Sur'
  };

  const quickActions = [
    { 
      icon: ParkingSquare, 
      label: 'Ver parqueadero', 
      color: 'bg-indigo-100 text-indigo-600',
      path: '/parking'
    },
    { 
      icon: CreditCard, 
      label: 'Recargar carnet', 
      color: 'bg-emerald-100 text-emerald-600',
      path: '/home/recharge'
    },
    { 
      icon: User, 
      label: 'Perfil', 
      color: 'bg-purple-100 text-purple-600',
      path: '/home/profile'  
    },
  ];

const floorNames: Record<string, string> = {
  '1': 'Parqueadero Sur',
  '2': 'Parqueadero Norte',
  '3': 'Parqueadero Guayabos'
};
  
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 pt-12 pb-24 px-6 rounded-b-3xl shadow-lg">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-white text-2xl font-semibold mb-2">¡Bienvenido de nuevo!</h1>
          <p className="text-indigo-100 text-sm">Gestiona tu&nbsp;&nbsp;parqueadero sin problemas</p>
        </motion.div>
      </div>

      <div className="px-6 -mt-16">
        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-gray-500 text-sm mb-1">Saldo actual</p>
              <h2 className="text-3xl font-semibold text-gray-900">${balance.toLocaleString('es-CO')}</h2>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full flex items-center justify-center shadow-md">
              <CreditCard className="text-white" size={24} />
            </div>
          </div>
          <button
            onClick={() => navigate('/home/recharge')}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
          >Recargar saldo</button>
        </motion.div>

        {/* Current Parking Status */}
        {currentParking.active && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Paequeadero en vivo</h3>
              <div className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                Activo
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Car className="text-indigo-600" size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Lugar de parqueo</p>
                  <p className="text-base font-semibold text-gray-900">{currentParking.spot}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Clock className="text-orange-600" size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Tiempo restante</p>
                  <p className="text-base font-semibold text-gray-900">{currentParking.duration}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-gray-100">
                <p className="text-sm text-gray-600">{floorNames[currentParking.floor] || currentParking.floor}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones rápidas</h3>
          <div className="space-y-3 mb-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.label}
                  onClick={() => navigate(action.path)}
                  className="w-full bg-white rounded-xl shadow-md p-4 flex items-center justify-between hover:shadow-lg transition-shadow"
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center`}>
                      <Icon size={24} />
                    </div>
                    <span className="font-medium text-gray-900">{action.label}</span>
                  </div>
                  <ChevronRight className="text-gray-400" size={20} />
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}