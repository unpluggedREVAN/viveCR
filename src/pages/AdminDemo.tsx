import { useState } from 'react';
import { Settings, RefreshCw, Trash2, Database, AlertTriangle } from 'lucide-react';
import { Button } from '../components/Button';
import { resetStorage, initializeStorage } from '../lib/storage';

export function AdminDemo() {
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString('es-CR');
    setLogs(prev => [`[${timestamp}] ${message}`, ...prev].slice(0, 20));
  };

  const handleResetStorage = () => {
    if (window.confirm('¿Estás seguro de que deseas restablecer todos los datos? Esto cerrará tu sesión.')) {
      resetStorage();
      addLog('Storage restablecido exitosamente');
      setTimeout(() => {
        window.location.href = '/';
      }, 1000);
    }
  };

  const handleInitializeStorage = () => {
    initializeStorage();
    addLog('Storage inicializado con datos seed');
  };

  const handleSimulateError = () => {
    addLog('Simulando error...');
    throw new Error('Error de prueba simulado desde admin-demo');
  };

  const handleClearLogs = () => {
    setLogs([]);
    addLog('Logs limpiados');
  };

  const storageInfo = {
    seeded: localStorage.getItem('vivecr_seeded'),
    users: JSON.parse(localStorage.getItem('vivecr_users') || '[]').length,
    listings: JSON.parse(localStorage.getItem('vivecr_listings') || '[]').length,
    bookings: JSON.parse(localStorage.getItem('vivecr_bookings') || '[]').length,
    session: localStorage.getItem('vivecr_session') ? 'Activa' : 'Ninguna'
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Settings className="w-8 h-8 text-amber-700" />
          <h1 className="text-4xl font-bold text-stone-900">Admin Demo</h1>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-900 mb-1">Panel de administración demo</h3>
              <p className="text-sm text-amber-700">
                Este panel es solo para propósitos de demostración y pruebas.
                En producción, estas funciones estarían protegidas.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
            <div className="flex items-center gap-2 mb-4">
              <Database className="w-5 h-5 text-amber-700" />
              <h2 className="text-xl font-bold text-stone-900">Estado del Storage</h2>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-stone-100">
                <span className="text-stone-600">Seeded:</span>
                <span className="font-medium text-stone-900">{storageInfo.seeded || 'No'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-stone-100">
                <span className="text-stone-600">Usuarios:</span>
                <span className="font-medium text-stone-900">{storageInfo.users}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-stone-100">
                <span className="text-stone-600">Listings:</span>
                <span className="font-medium text-stone-900">{storageInfo.listings}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-stone-100">
                <span className="text-stone-600">Reservas:</span>
                <span className="font-medium text-stone-900">{storageInfo.bookings}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-stone-600">Sesión:</span>
                <span className="font-medium text-stone-900">{storageInfo.session}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
            <h2 className="text-xl font-bold text-stone-900 mb-4">Acciones</h2>
            <div className="space-y-3">
              <Button
                onClick={handleInitializeStorage}
                fullWidth
                variant="secondary"
                className="flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Cargar datos seed
              </Button>

              <Button
                onClick={handleResetStorage}
                fullWidth
                variant="danger"
                className="flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Restablecer todo
              </Button>

              <Button
                onClick={handleSimulateError}
                fullWidth
                variant="secondary"
                className="flex items-center justify-center gap-2"
              >
                <AlertTriangle className="w-4 h-4" />
                Simular error
              </Button>

              <Button
                onClick={handleClearLogs}
                fullWidth
                variant="ghost"
                size="sm"
              >
                Limpiar logs
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
          <h2 className="text-xl font-bold text-stone-900 mb-4">Logs del sistema</h2>
          <div className="bg-stone-50 rounded-lg p-4 max-h-96 overflow-y-auto font-mono text-xs">
            {logs.length > 0 ? (
              logs.map((log, i) => (
                <div key={i} className="py-1 text-stone-700">
                  {log}
                </div>
              ))
            ) : (
              <div className="text-stone-400 text-center py-8">
                No hay logs aún
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
