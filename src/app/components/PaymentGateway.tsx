import { useState } from 'react';
import { ArrowLeft, CreditCard, Smartphone, Building2, Lock, Check } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';

type PaymentMethod = 'card' | 'mobile' | 'bank';

export function PaymentGateway() {
  const navigate = useNavigate();
  const location = useLocation();
  const amount = location.state?.amount || 0;
  
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const paymentMethods = [
    { id: 'card' as PaymentMethod, icon: CreditCard, label: 'Tarjeta Crédito/Debito' },
    { id: 'mobile' as PaymentMethod, icon: Smartphone, label: 'Cartera digital' },
    { id: 'bank' as PaymentMethod, icon: Building2, label: 'Transferencia bancaria' },
  ];

  const formatCardNumber = (value: string) => {
    const numbers = value.replace(/\s/g, '');
    const groups = numbers.match(/.{1,4}/g);
    return groups ? groups.join(' ') : numbers;
  };

  const formatExpiryDate = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length >= 2) {
      return numbers.slice(0, 2) + '/' + numbers.slice(2, 4);
    }
    return numbers;
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setIsSuccess(true);
    
    // Redirect to home after success
    setTimeout(() => {
      navigate('/home');
    }, 2000);
  };

  const isFormValid = cardNumber.length >= 16 && cardName.length > 0 && expiryDate.length === 5 && cvv.length >= 3;

  return (
    <div className="min-h-screen pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 pt-12 pb-8 px-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
          <h1 className="text-2xl font-semibold text-white">Pasarela de pago</h1>
        </div>

        {/* Amount Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20"
        >
          <p className="text-indigo-100 text-sm mb-1">Monto a pagar</p>
          <h2 className="text-white text-4xl font-semibold">${amount.toLocaleString('es-CO')}</h2>
        </motion.div>
      </div>

      <div className="px-6 mt-6">
        {/* Secure Payment Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-2 mb-6 text-emerald-600"
        >
          <Lock size={16} />
          <span className="text-sm font-medium">Pago seguro</span>
        </motion.div>

        {/* Payment Method Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Seleccionar metodo de pago</h3>
          <div className="space-y-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`w-full p-4 rounded-xl flex items-center gap-4 transition-all ${
                    selectedMethod === method.id
                      ? 'bg-indigo-50 border-2 border-indigo-600'
                      : 'bg-white border-2 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    selectedMethod === method.id
                      ? 'bg-indigo-100 text-indigo-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    <Icon size={24} />
                  </div>
                  <span className={`font-medium flex-1 text-left ${
                    selectedMethod === method.id ? 'text-indigo-900' : 'text-gray-700'
                  }`}>
                    {method.label}
                  </span>
                  {selectedMethod === method.id && (
                    <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
                      <Check size={16} className="text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Card Details Form */}
        {selectedMethod === 'card' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4 mb-6"
          >
            <h3 className="text-lg font-semibold text-gray-900">Detalles de la tarjeta</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Número de tarjeta</label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value.replace(/\s/g, '')).slice(0, 19))}
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nombre en la tarjeta</label>
              <input
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value.toUpperCase())}
                placeholder="ISIS AMAYA"
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Fecha de expiración</label>
                <input
                  type="text"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                  placeholder="MM/YY"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                <input
                  type="password"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="123"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Mobile Wallet Info */}
        {selectedMethod === 'mobile' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6"
          >
            <p className="text-center text-gray-700 mb-4">
              Serás redirigido a la aplicación de tu billetera móvil para completar el pago.
            </p>
            <div className="flex justify-center gap-4">
              <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center">
                <span className="font-semibold text-lg">💳</span>
              </div>
              <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center">
                <span className="font-semibold text-lg">📱</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Bank Transfer Info */}
        {selectedMethod === 'bank' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6"
          >
            <p className="text-center text-gray-700">
              Serás redirigido a la pasarela de pago segura de tu banco para completar la transacción.
            </p>
          </motion.div>
        )}

        {/* Pay Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onClick={handleSubmit}
          disabled={selectedMethod === 'card' ? !isFormValid : false}
          className={`w-full py-4 rounded-xl font-semibold text-lg transition-all relative overflow-hidden ${
            (selectedMethod === 'card' ? isFormValid : true)
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
          whileTap={(selectedMethod === 'card' ? isFormValid : true) ? { scale: 0.98 } : {}}
        >
          {isProcessing ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Procesando...
            </div>
          ) : (
            `Pagar $${amount.toLocaleString('es-CO')}`
          )}
        </motion.button>

        {/* Security Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200"
        >
          <div className="flex items-start gap-3">
            <Lock className="text-gray-500 flex-shrink-0 mt-0.5" size={18} />
            <p className="text-xs text-gray-600">
              Tu información de pago está cifrada y protegida. No almacenamos los datos de tu tarjeta en nuestros servidores.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-6"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full"
            >
              <div className="flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-4"
                >
                  <Check className="text-emerald-600" size={40} strokeWidth={3} />
                </motion.div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">¡Pago exitoso!</h3>
                <p className="text-gray-600 mb-1">Tu cuenta ha sido recargada con</p>
                <p className="text-3xl font-semibold text-emerald-600 mb-4">${amount.toLocaleString('es-CO')}</p>
                <p className="text-sm text-gray-500">Redirigiándote a la página principal...</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}