import { useState, useRef, useEffect } from 'react';
import { X, MapPin, Plus, Minus, ChevronLeft } from 'lucide-react';
import { topUSCities, CityData } from '../data/cities';
import { Input } from './ui/input';
import mapImage from 'figma:asset/ecc00b20df1917f342758663b71c2118447af04e.png';

interface LocationMapSelectorProps {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  onClose: () => void;
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}

function findNearestCity(lat: number, lng: number): CityData {
  let nearest = topUSCities[0];
  let minDistance = calculateDistance(lat, lng, nearest.lat, nearest.lng);

  for (const city of topUSCities) {
    const distance = calculateDistance(lat, lng, city.lat, city.lng);
    if (distance < minDistance) {
      minDistance = distance;
      nearest = city;
    }
  }

  return nearest;
}

export default function LocationMapSelector({ selectedLocation, onLocationChange, onClose }: LocationMapSelectorProps) {
  const selectedCity = topUSCities.find(c => c.value === selectedLocation) || topUSCities[0];
  const [center, setCenter] = useState({ lat: selectedCity.lat, lng: selectedCity.lng });
  const [zoom, setZoom] = useState(12);
  const [nearestCity, setNearestCity] = useState<CityData>(selectedCity);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [searchText, setSearchText] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nearest = findNearestCity(center.lat, center.lng);
    setNearestCity(nearest);
  }, [center]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;
    
    // Convert pixel movement to lat/lng (approximate)
    const latDelta = -deltaY * 0.0001 * Math.pow(2, 12 - zoom);
    const lngDelta = deltaX * 0.0001 * Math.pow(2, 12 - zoom);
    
    setCenter({
      lat: center.lat + latDelta,
      lng: center.lng + lngDelta
    });
    
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.touches[0].clientX - dragStart.x;
    const deltaY = e.touches[0].clientY - dragStart.y;
    
    // Convert pixel movement to lat/lng (approximate)
    const latDelta = -deltaY * 0.0001 * Math.pow(2, 12 - zoom);
    const lngDelta = deltaX * 0.0001 * Math.pow(2, 12 - zoom);
    
    setCenter({
      lat: center.lat + latDelta,
      lng: center.lng + lngDelta
    });
    
    setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleClose = () => {
    onLocationChange(nearestCity.value);
    onClose();
  };

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 1, 18));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 1, 3));
  };

  // Calculate map tile URL
  const getTileUrl = (lat: number, lng: number, z: number) => {
    const x = Math.floor((lng + 180) / 360 * Math.pow(2, z));
    const y = Math.floor((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, z));
    return `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
  };

  return (
    <div className="fixed inset-0 bg-white z-[60] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b">
        <button
          onClick={handleClose}
          className="w-10 h-10 flex items-center justify-center"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-center">Location</h1>
        <div className="w-10"></div>
      </div>

      {/* Subheader Text */}
      <div className="px-4 py-3 text-[13px] text-muted-foreground">
        Only the neighborhood name will appear on your profile
      </div>

      {/* Map Container */}
      <div className="mx-4 rounded-2xl overflow-hidden">
        <img 
          src={mapImage} 
          alt="Map"
          className="w-full h-auto"
        />
      </div>

      {/* Input Section */}
      <div className="px-4 mt-4">
        <Input
          placeholder="Enter your address, neighborhood, or ZIP"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full bg-transparent border-0 border-b border-gray-300 rounded-none px-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#6B9D96]"
        />
      </div>

      {/* Spacer */}
      <div className="flex-1"></div>
    </div>
  );
}
