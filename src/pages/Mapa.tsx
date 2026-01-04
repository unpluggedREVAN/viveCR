import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { MapPin, X, Navigation } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useApp } from '../contexts/AppContext';
import { Listing } from '../lib/types';
import { formatCurrency } from '../lib/utils';

const createCustomIcon = (isSelected: boolean) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 32px;
        height: 32px;
        background-color: ${isSelected ? '#b45309' : '#d97706'};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
      ">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

function RecenterButton({ center }: { center: [number, number] }) {
  const map = useMap();

  const handleRecenter = () => {
    map.setView(center, 11);
  };

  return (
    <button
      onClick={handleRecenter}
      className="absolute top-20 right-4 z-[1000] bg-white rounded-lg p-3 shadow-lg border border-stone-200 hover:bg-stone-50 transition-colors"
      title="Centrar mapa"
    >
      <Navigation className="w-5 h-5 text-amber-700" />
    </button>
  );
}

function MapController({ selectedListing }: { selectedListing: Listing | null }) {
  const map = useMap();

  useEffect(() => {
    if (selectedListing) {
      map.setView([selectedListing.location.lat, selectedListing.location.lng], 13, {
        animate: true
      });
    }
  }, [selectedListing, map]);

  return null;
}

export function Mapa() {
  const { listings } = useApp();
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [showSidebar, setShowSidebar] = useState(true);

  const centerLat = 9.37;
  const centerLng = -83.70;

  return (
    <div className="h-[calc(100vh-4rem)] bg-stone-50 flex relative">
      <div
        className={`
          ${showSidebar ? 'w-full md:w-96' : 'w-0'}
          bg-white border-r border-stone-200 overflow-hidden transition-all duration-300
          absolute md:relative z-[999] h-full
        `}
      >
        <div className="h-full overflow-y-auto">
          <div className="p-6 border-b border-stone-200 sticky top-0 bg-white z-10">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold text-stone-900">Mapa de Experiencias</h2>
              <button
                onClick={() => setShowSidebar(false)}
                className="md:hidden p-2 hover:bg-stone-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-stone-600">
              {listings.length} lugares en Pérez Zeledón
            </p>
          </div>
          <div className="p-4 space-y-3">
            {listings.map(listing => (
              <button
                key={listing.id}
                onClick={() => {
                  setSelectedListing(listing);
                  if (window.innerWidth < 768) {
                    setShowSidebar(false);
                  }
                }}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  selectedListing?.id === listing.id
                    ? 'border-amber-700 bg-amber-50'
                    : 'border-stone-200 hover:border-amber-600 hover:bg-stone-50'
                }`}
              >
                <div className="flex gap-3">
                  <img
                    src={listing.heroImage}
                    alt={listing.title}
                    className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-stone-900 mb-1 truncate">
                      {listing.title}
                    </h3>
                    <p className="text-xs text-stone-600 mb-2 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {listing.location.district}
                    </p>
                    <p className="text-sm font-bold text-amber-800">
                      {formatCurrency(listing.priceCRC.basePerPerson)}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {!showSidebar && (
        <button
          onClick={() => setShowSidebar(true)}
          className="absolute top-4 left-4 z-[1000] bg-white rounded-lg px-4 py-3 shadow-lg border border-stone-200 hover:bg-stone-50 transition-colors flex items-center gap-2"
        >
          <MapPin className="w-5 h-5 text-amber-700" />
          <span className="font-medium text-stone-900">Ver lista</span>
        </button>
      )}

      <div className="flex-1 relative">
        <MapContainer
          center={[centerLat, centerLng]}
          zoom={11}
          className="h-full w-full"
          zoomControl={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {listings.map(listing => (
            <Marker
              key={listing.id}
              position={[listing.location.lat, listing.location.lng]}
              icon={createCustomIcon(selectedListing?.id === listing.id)}
              eventHandlers={{
                click: () => setSelectedListing(listing)
              }}
            >
              <Popup closeButton={false} className="custom-popup">
                <div className="p-2 min-w-[250px]">
                  <div className="flex gap-3 mb-3">
                    <img
                      src={listing.heroImage}
                      alt={listing.title}
                      className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-stone-900 text-sm mb-1">
                        {listing.title}
                      </h3>
                      <p className="text-xs text-stone-600 mb-1 line-clamp-2">
                        {listing.summary}
                      </p>
                      <p className="text-sm font-bold text-amber-800">
                        {formatCurrency(listing.priceCRC.basePerPerson)}
                      </p>
                    </div>
                  </div>
                  <Link
                    to={`/lugar/${listing.slug}`}
                    className="block w-full text-center py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors font-medium text-sm"
                  >
                    Ver detalles
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}

          <RecenterButton center={[centerLat, centerLng]} />
          <MapController selectedListing={selectedListing} />
        </MapContainer>

        {selectedListing && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-[1000] hidden md:block">
            <div className="bg-white rounded-xl shadow-lg border border-stone-200 p-4 relative">
              <button
                onClick={() => setSelectedListing(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex gap-4">
                <img
                  src={selectedListing.heroImage}
                  alt={selectedListing.title}
                  className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-stone-900 mb-1 pr-8">
                    {selectedListing.title}
                  </h3>
                  <p className="text-sm text-stone-600 mb-2 line-clamp-2">
                    {selectedListing.summary}
                  </p>
                  <p className="text-lg font-bold text-amber-800">
                    {formatCurrency(selectedListing.priceCRC.basePerPerson)}
                  </p>
                </div>
              </div>

              <Link
                to={`/lugar/${selectedListing.slug}`}
                className="block mt-4 w-full text-center py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors font-medium"
              >
                Ver detalles
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
