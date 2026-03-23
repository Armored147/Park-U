import { useState } from 'react';
import { ArrowLeft, Info, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';

type ParkingSpot = {
  id: string;
  status: 'available' | 'occupied';
  floor: string;
};

export function ParkingAvailability() {
  const navigate = useNavigate();
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);
  const [selectedFloor, setSelectedFloor] = useState('1');

  // Mock parking data
  const floors = ['1', '2', '3'];
  const parkingSpots: ParkingSpot[] = [
    // Floor 1
    { id: 'A-1', status: 'occupied', floor: '1' },
    { id: 'A-2', status: 'available', floor: '1' },
    { id: 'A-3', status: 'available', floor: '1' },
    { id: 'A-4', status: 'occupied', floor: '1' },
    { id: 'A-5', status: 'available', floor: '1' },
    { id: 'A-6', status: 'occupied', floor: '1' },
    { id: 'A-7', status: 'available', floor: '1' },
    { id: 'A-8', status: 'available', floor: '1' },
    { id: 'A-9', status: 'occupied', floor: '1' },
    { id: 'A-10', status: 'available', floor: '1' },
    { id: 'A-11', status: 'available', floor: '1' },
    { id: 'A-12', status: 'occupied', floor: '1' },
    // Floor 2
    { id: 'B-1', status: 'available', floor: '2' },
    { id: 'B-2', status: 'occupied', floor: '2' },
    { id: 'B-3', status: 'available', floor: '2' },
    { id: 'B-4', status: 'available', floor: '2' },
    { id: 'B-5', status: 'occupied', floor: '2' },
    { id: 'B-6', status: 'available', floor: '2' },
    { id: 'B-7', status: 'occupied', floor: '2' },
    { id: 'B-8', status: 'available', floor: '2' },
    { id: 'B-9', status: 'available', floor: '2' },
    { id: 'B-10', status: 'occupied', floor: '2' },
    { id: 'B-11', status: 'available', floor: '2' },
    { id: 'B-12', status: 'available', floor: '2' },
    // Floor 3
    { id: 'C-1', status: 'occupied', floor: '3' },
    { id: 'C-2', status: 'available', floor: '3' },
    { id: 'C-3', status: 'occupied', floor: '3' },
    { id: 'C-4', status: 'available', floor: '3' },
    { id: 'C-5', status: 'available', floor: '3' },
    { id: 'C-6', status: 'available', floor: '3' },
    { id: 'C-7', status: 'occupied', floor: '3' },
    { id: 'C-8', status: 'available', floor: '3' },
    { id: 'C-9', status: 'available', floor: '3' },
    { id: 'C-10', status: 'occupied', floor: '3' },
    { id: 'C-11', status: 'available', floor: '3' },
    { id: 'C-12', status: 'available', floor: '3' },
  ];

  const getTipo = (spot: ParkingSpot) => {
  // Floor A (1)
  if (spot.floor === '1') {
    if (['A-1', 'A-2', 'A-3'].includes(spot.id)) return 'Movilidad reducida';
    if (['A-4', 'A-5'].includes(spot.id)) return 'Eléctrico';
    return 'Estándar';
  }

  // Floor B (2)
  if (spot.floor === '2') {
    if (['B-1', 'B-2', 'B-3'].includes(spot.id)) return 'Eléctrico';
    if (['B-4', 'B-5'].includes(spot.id)) return 'Baja emisión';
    return 'Estándar';
  }

  // Floor C (3)
  if (spot.floor === '3') {
    if (['C-1', 'C-2', 'C-3'].includes(spot.id)) return 'Baja emisión';
    return 'Estándar';
  }

  return 'Estándar';
};

  const currentFloorSpots = parkingSpots.filter(spot => spot.floor === selectedFloor);
  const availableCount = currentFloorSpots.filter(s => s.status === 'available').length;
  const occupiedCount = currentFloorSpots.filter(s => s.status === 'occupied').length;

  return (
    <div className="min-h-screen pb-6">
      {/* Header */}
      <div className="bg-white pt-12 pb-6 px-6 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate('/home')}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">Parqueadero disponible</h1>
        </div>

        {/* Floor Selector */}
        <div className="flex gap-2">
          {floors.map((floor) => (
            <button
              key={floor}
              onClick={() => setSelectedFloor(floor)}
              className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                selectedFloor === floor
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {{'1': 'Sur', '2': 'Norte', '3': 'Guayabos'}[floor]}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-3 mb-6"
        >
          <div className="flex-1 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Disponible</span>
            </div>
            <p className="text-2xl font-semibold text-gray-900">{availableCount}</p>
          </div>
          <div className="flex-1 bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Ocupado</span>
            </div>
            <p className="text-2xl font-semibold text-gray-900">{occupiedCount}</p>
          </div>
        </motion.div>

        {/* Parking Grid */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <MapPin size={20} className="text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">Parqueadero {{'1': 'Sur', '2': 'Norte', '3': 'Guayabos'}[selectedFloor]}</h2>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {currentFloorSpots.map((spot, index) => (
              <motion.button
                key={spot.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
                onClick={() => setSelectedSpot(spot)}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-2 font-medium transition-all ${
                  spot.status === 'available'
                    ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-300 hover:bg-emerald-200'
                    : 'bg-red-100 text-red-700 border-2 border-red-300 opacity-60'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-lg font-semibold">{spot.id}</div>
                <div className={`w-2 h-2 rounded-full ${
                  spot.status === 'available' ? 'bg-emerald-500' : 'bg-red-500'
                }`}></div>
              </motion.button>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-emerald-500 rounded"></div>
              <span className="text-sm text-gray-600">Disponible</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm text-gray-600">Ocupado</span>
            </div>
          </div>
        </div>
      </div>

      {/* Spot Details Modal */}
      <AnimatePresence>
        {selectedSpot && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setSelectedSpot(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-50 max-w-md mx-auto"
            >
              <div className="p-6">
                <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>
                
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    selectedSpot.status === 'available'
                      ? 'bg-emerald-100 text-emerald-600'
                      : 'bg-red-100 text-red-600'
                  }`}>
                    <Info size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">Lugar {selectedSpot.id}</h3>
                    <p className={`text-sm font-medium ${
                      selectedSpot.status === 'available' ? 'text-emerald-600' : 'text-red-600'
                    }`}>
                      {selectedSpot.status === 'available' ? 'Disponible' : 'Ocupado'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Parqueadero</span>
                    <span className="font-medium text-gray-900">{{'1': 'Sur', '2': 'Norte', '3': 'Guayabos'}[selectedSpot.floor]}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Costo</span>
                    <span className="font-medium text-gray-900">{getTipo(selectedSpot) === 'Eléctrico' ? '$5.000/Día' : '$8.700/Día'}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Tipo</span>
                    <span className="font-medium text-gray-900">{getTipo(selectedSpot)}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedSpot(null)}
                    className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}