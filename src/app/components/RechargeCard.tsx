import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext'
import { ArrowLeft, Wallet, Plus } from 'lucide-react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';

export function RechargeCard() {
  const navigate = useNavigate();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  
  const { user } = useAuth()
  const [currentBalance, setCurrentBalance] = useState(0)
  const [isLoadingBalance, setIsLoadingBalance] = useState(true)
  const quickAmounts = [1000, 5000, 10000, 20000, 50000, 100000];

  useEffect(() => {
  const fetchBalance = async () => {
    try {
      const res = await fetch('/api/auth/cuenta', {
        headers: { Authorization: `Bearer ${user?.token}` }
      })
      if (res.status === 401) return
      const data = await res.json()
      console.log('data cuenta:', data)
      setCurrentBalance(data.saldo ?? 0)
    } catch (err) {
      console.error('Error cargando saldo', err)
    } finally {
      setIsLoadingBalance(false)
    }
  }

  if (user?.token) fetchBalance()
}, [user])

  const handleContinue = () => {
    const amount = selectedAmount || parseFloat(customAmount);
    if (amount && amount > 0) {
      navigate('/home/payment', { state: { amount } });
    }
  };

  const getTotal = () => {
    const amount = selectedAmount || parseFloat(customAmount) || 0;
    return (currentBalance || 0) + amount;
  };

  const isValidAmount = selectedAmount !== null || (customAmount && parseFloat(customAmount) > 0);

  return (
    <div className="min-h-screen pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 pt-12 pb-8 px-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate('/home')}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
          <h1 className="text-2xl font-semibold text-white">Recargar carnet</h1>
        </div>

        {/* Current Balance Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-100 text-sm mb-1">Saldo disponible</p>
              <h2 className="text-white text-3xl font-semibold">
                {isLoadingBalance
                  ? 'Cargando...'
                  : `$${currentBalance.toLocaleString('es-CO')}`
                }
              </h2>
            </div>
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
              <Wallet className="text-white" size={28} />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="px-6 mt-6">
        {/* Quick Amount Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Seleccionar monto</h3>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {quickAmounts.map((amount, index) => (
              <motion.button
                key={amount}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount('');
                }}
                className={`py-4 rounded-xl font-semibold transition-all ${
                  selectedAmount === amount
                    ? 'bg-indigo-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-indigo-300'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                ${amount.toLocaleString('es-CO')}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Custom Amount */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">O ingrese valor personalizado</h3>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg font-medium">
              $
            </span>
            <input
              type="number"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount(null);
              }}
              placeholder="0.00"
              className="w-full pl-10 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl text-lg font-medium focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </motion.div>

        {/* Summary */}
        {isValidAmount && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-5 mb-6 border border-emerald-200"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-700">Saldo actual</span>
                <span className="font-semibold text-gray-900">
                  ${(currentBalance || 0).toLocaleString('es-CO')}
                </span>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-700">Recarga de saldo</span>
              <span className="font-semibold text-emerald-600">
                +${(selectedAmount || parseFloat(customAmount) || 0).toLocaleString('es-CO')}
              </span>
            </div>
            <div className="pt-3 border-t border-emerald-200 flex items-center justify-between">
              <span className="font-semibold text-gray-900">Nuevo saldo</span>
                <span className="text-2xl font-semibold text-emerald-600">
                  ${(getTotal() || 0).toLocaleString('es-CO')}
                </span>
            </div>
          </motion.div>
        )}

        {/* Continue Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onClick={handleContinue}
          disabled={!isValidAmount}
          className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
            isValidAmount
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
          whileTap={isValidAmount ? { scale: 0.98 } : {}}
        >
          Continuar pago
        </motion.button>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200"
        >
          <div className="flex gap-3">
            <Plus className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="text-sm text-gray-700">
                Tu saldo puede utilizarse para todas las transacciones de parqueadero. 
                Los fondos no son reembolsables.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}