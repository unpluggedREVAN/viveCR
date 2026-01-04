import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { User as UserIcon, Save } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

const AVATAR_OPTIONS = [
  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
  'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
  'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
  'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
  'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
  'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
  'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
  'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200&h=200'
];

const PREFERENCE_OPTIONS = [
  'naturaleza',
  'aventura',
  'fotografía',
  'aves',
  'senderismo',
  'cultura',
  'gastronomía',
  'familiar',
  'relax'
];

export function Perfil() {
  const { user, updateProfile } = useAuth();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || '');
  const [preferences, setPreferences] = useState<string[]>(user?.preferences || []);
  const [saved, setSaved] = useState(false);

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const togglePreference = (pref: string) => {
    setPreferences(prev =>
      prev.includes(pref)
        ? prev.filter(p => p !== pref)
        : [...prev, pref]
    );
  };

  const handleSave = () => {
    updateProfile({
      displayName,
      avatar: selectedAvatar,
      preferences
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <UserIcon className="w-8 h-8 text-amber-700" />
          <h1 className="text-4xl font-bold text-stone-900">Mi Perfil</h1>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 md:p-8">
          <div className="space-y-8">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-3">
                Nombre
              </label>
              <Input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Tu nombre"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-3">
                Avatar
              </label>
              <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
                {AVATAR_OPTIONS.map((avatar) => (
                  <button
                    key={avatar}
                    onClick={() => setSelectedAvatar(avatar)}
                    className={`aspect-square rounded-full overflow-hidden border-4 transition-all ${selectedAvatar === avatar
                      ? 'border-amber-700 scale-110'
                      : 'border-transparent hover:border-stone-300'
                      }`}
                  >
                    <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-3">
                Preferencias e intereses
              </label>
              <p className="text-sm text-stone-600 mb-3">
                Selecciona tus intereses para recibir recomendaciones personalizadas
              </p>
              <div className="flex flex-wrap gap-2">
                {PREFERENCE_OPTIONS.map((pref) => (
                  <button
                    key={pref}
                    onClick={() => togglePreference(pref)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${preferences.includes(pref)
                      ? 'bg-amber-700 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                  >
                    {pref}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-stone-200">
              <div className="bg-stone-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-stone-900 mb-2">Información de cuenta</h3>
                <p className="text-sm text-stone-600">Email: {user.email}</p>
                <p className="text-sm text-stone-600">
                  Miembro desde: {new Date(user.createdAt).toLocaleDateString('es-CR')}
                </p>
              </div>

              <Button
                onClick={handleSave}
                fullWidth
                size="lg"
                className="flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                Guardar cambios
              </Button>

              {saved && (
                <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="text-sm text-green-700 text-center font-medium">
                    Cambios guardados exitosamente
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
