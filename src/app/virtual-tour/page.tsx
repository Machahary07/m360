"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, Maximize2, Minimize2, RotateCcw, Info, MapPin, Calendar, Users, Share2 } from 'lucide-react';
import styles from './virtual-tour.module.scss';

interface Monastery {
  key: string;
  name: string;
  tradition: string;
  altitude: number;
  year: number;
  desc: string;
  img: string;
  coords: [number, number];
  tourUrl: string;
}

const monasteryData: Monastery[] = [
  { 
    key: "Rumtek", 
    name: "Rumtek Monastery", 
    tradition: "Kagyu", 
    altitude: 1550, 
    year: 1966, 
    desc: "Largest monastery in Sikkim, seat of the 16th Karmapa.", 
    img: "/images/home.webp", 
    coords: [27.3176, 88.6122],
    tourUrl: "https://momento360.com/e/u/88ef2d99f0d44f6a9bb30040094e8260?utm_campaign=embed&utm_source=other&heading=366.1&pitch=-25.55&field-of-view=75&size=medium&display-plan=true"
  },
  { 
    key: "Pemayangtse", 
    name: "Pemayangtse Monastery", 
    tradition: "Nyingma", 
    altitude: 2085, 
    year: 1705, 
    desc: "Among the oldest; stunning views of Kanchenjunga.", 
    img: "/images/about.webp", 
    coords: [27.3064, 88.2396],
    tourUrl: "https://momento360.com/e/u/88ef2d99f0d44f6a9bb30040094e8260?utm_campaign=embed&utm_source=other&heading=120.5&pitch=-15.2&field-of-view=85&size=medium&display-plan=true"
  },
  { 
    key: "Tashiding", 
    name: "Tashiding Monastery", 
    tradition: "Nyingma", 
    altitude: 1465, 
    year: 1641, 
    desc: "Sacred site; believed to cleanse sins of devotees.", 
    img: "/images/archive.webp", 
    coords: [27.2994, 88.2326],
    tourUrl: "https://momento360.com/e/u/88ef2d99f0d44f6a9bb30040094e8260?utm_campaign=embed&utm_source=other&heading=45.8&pitch=-30.1&field-of-view=90&size=medium&display-plan=true"
  },
  { 
    key: "Enchey", 
    name: "Enchey Monastery", 
    tradition: "Nyingma", 
    altitude: 1980, 
    year: 1909, 
    desc: "Known for vibrant Cham dance festival.", 
    img: "/images/events.webp", 
    coords: [27.3418, 88.6227],
    tourUrl: "https://momento360.com/e/u/88ef2d99f0d44f6a9bb30040094e8260?utm_campaign=embed&utm_source=other&heading=200.3&pitch=-20.7&field-of-view=80&size=medium&display-plan=true"
  }
];

function VirtualTourContent() {
  const searchParams = useSearchParams();
  const monasteryKey = searchParams.get('monastery') || 'Rumtek';
  
  const [selectedMonastery, setSelectedMonastery] = useState<Monastery | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const monastery = monasteryData.find(m => m.key === monasteryKey) || monasteryData[0];
    setSelectedMonastery(monastery);
    setIsLoading(true);
    
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [monasteryKey]);

  // Initialize Leaflet map when showMap is true
  useEffect(() => {
    let mapInstance: any = null;
    let mounted = true;
    
    if (showMap && selectedMonastery) {
      const initMap = async () => {
        try {
          // Wait for DOM and import Leaflet
          await new Promise(resolve => setTimeout(resolve, 200));
          
          if (!mounted) return;
          
          const L = await import('leaflet');
          const mapElement = document.getElementById('monasteryMap');
          
          if (mapElement && !mapElement.hasChildNodes() && mounted) {
            // Initialize the map with better options
            mapInstance = L.map('monasteryMap', {
              center: [selectedMonastery.coords[0], selectedMonastery.coords[1]],
              zoom: 15,
              zoomControl: true,
              scrollWheelZoom: true
            });

            // Add tile layer with error handling
            const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
              attribution: '&copy; OpenStreetMap contributors',
              maxZoom: 18
            });
            
            tileLayer.addTo(mapInstance);

            // Add marker for the monastery
            const monasteryIcon = L.divIcon({
              className: 'custom-monastery-marker',
              html: '<div style="font-size: 24px; text-align: center; line-height: 1;">🛕</div>',
              iconSize: [32, 32],
              iconAnchor: [16, 16],
              popupAnchor: [0, -16]
            });

            const marker = L.marker([selectedMonastery.coords[0], selectedMonastery.coords[1]], {
              icon: monasteryIcon
            }).addTo(mapInstance);
            
            marker.bindPopup(`
              <div style="text-align: center; font-family: -apple-system, BlinkMacSystemFont, sans-serif; min-width: 200px;">
                <div style="font-weight: bold; font-size: 16px; margin-bottom: 8px; color: #1f2937;">${selectedMonastery.name}</div>
                <div style="color: #6b7280; font-size: 14px; margin-bottom: 8px;">
                  ${selectedMonastery.tradition} • ${selectedMonastery.altitude}m • Est. ${selectedMonastery.year}
                </div>
                <div style="font-size: 13px; color: #4b5563; line-height: 1.4;">${selectedMonastery.desc}</div>
              </div>
            `).openPopup();
            
            // Force map refresh
            setTimeout(() => {
              if (mapInstance && mounted) {
                mapInstance.invalidateSize();
              }
            }, 100);
          }
        } catch (error) {
          console.error('Map initialization error:', error);
        }
      };
      
      initMap();
    }
    
    // Cleanup function
    return () => {
      mounted = false;
      if (mapInstance) {
        try {
          mapInstance.remove();
        } catch (error) {
          console.warn('Error removing map:', error);
        }
      }
    };
  }, [showMap, selectedMonastery]);

  const handleMonasteryChange = (monastery: Monastery) => {
    setSelectedMonastery(monastery);
    setIsLoading(true);
    
    // Update URL without page reload
    window.history.pushState({}, '', `/virtual-tour?monastery=${monastery.key}`);
    
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleShare = async () => {
    if (navigator.share && selectedMonastery) {
      try {
        await navigator.share({
          title: `${selectedMonastery.name} - Virtual Tour`,
          text: `Explore ${selectedMonastery.name} in 360°`,
          url: window.location.href,
        });
      } catch (error) {
        // Fallback to clipboard
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (!selectedMonastery) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={`${styles.virtualTourPage} ${isFullscreen ? styles.fullscreen : ''}`}>
      {/* Header */}
      {!isFullscreen && (
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <button 
              className={styles.backBtn}
              onClick={() => window.history.back()}
            >
              <ArrowLeft size={20} />
              Back
            </button>
            
            <div className={styles.headerInfo}>
              <h1 className={styles.title}>{selectedMonastery.name}</h1>
              <p className={styles.subtitle}>360° Virtual Experience</p>
            </div>

            <div className={styles.headerActions}>
              <button 
                className={styles.actionBtn}
                onClick={() => setShowInfo(!showInfo)}
              >
                <Info size={20} />
              </button>
              <button 
                className={styles.actionBtn}
                onClick={handleShare}
              >
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* 360 Viewer */}
        <div className={styles.viewerContainer}>
          {isLoading && (
            <div className={styles.loadingOverlay}>
              <div className={styles.loadingSpinner}></div>
              <p>Loading 360° Experience...</p>
            </div>
          )}
          
          <iframe
            src={selectedMonastery.tourUrl}
            className={styles.viewer}
            frameBorder="0"
            allowFullScreen
            title={`${selectedMonastery.name} 360° Tour`}
            onLoad={() => setIsLoading(false)}
          />
          
          {/* Viewer Controls */}
          <div className={styles.viewerControls}>
            <button 
              className={styles.controlBtn}
              onClick={toggleFullscreen}
              title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            >
              {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
            </button>
          </div>
        </div>

        {/* Sidebar */}
        {!isFullscreen && (
          <div className={`${styles.sidebar} ${showInfo ? styles.sidebarOpen : ''}`}>
            {/* Monastery Info */}
            <div className={styles.infoSection}>
              <div className={styles.monasteryImage}>
                <img src={selectedMonastery.img} alt={selectedMonastery.name} />
              </div>
              
              <div className={styles.monasteryInfo}>
                <h3 className={styles.monasteryName}>{selectedMonastery.name}</h3>
                <div className={styles.infoGrid}>
                  <div className={styles.infoItem}>
                    <MapPin size={16} />
                    <span>{selectedMonastery.altitude}m altitude</span>
                  </div>
                  <div className={styles.infoItem}>
                    <Calendar size={16} />
                    <span>Est. {selectedMonastery.year}</span>
                  </div>
                  <div className={styles.infoItem}>
                    <Users size={16} />
                    <span>{selectedMonastery.tradition}</span>
                  </div>
                </div>
                <p className={styles.description}>{selectedMonastery.desc}</p>
              </div>
            </div>

            {/* Monastery Selector */}
            <div className={styles.selectorSection}>
              <h4 className={styles.sectionTitle}>Explore Other Monasteries</h4>
              <div className={styles.monasteryList}>
                {monasteryData.map(monastery => (
                  <button
                    key={monastery.key}
                    className={`${styles.monasteryItem} ${
                      selectedMonastery.key === monastery.key ? styles.active : ''
                    }`}
                    onClick={() => handleMonasteryChange(monastery)}
                  >
                    <img src={monastery.img} alt={monastery.name} />
                    <div className={styles.itemInfo}>
                      <span className={styles.itemName}>{monastery.name}</span>
                      <span className={styles.itemTradition}>{monastery.tradition}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className={styles.actionsSection}>
              <button 
                className={styles.actionButton}
                onClick={() => setShowMap(true)}
              >
                <MapPin size={16} />
                View on Map
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Bottom Controls */}
      {!isFullscreen && (
        <div className={styles.mobileControls}>
          <button 
            className={styles.mobileControlBtn}
            onClick={() => setShowInfo(!showInfo)}
          >
            <Info size={18} />
            Info
          </button>
          <button 
            className={styles.mobileControlBtn}
            onClick={toggleFullscreen}
          >
            <Maximize2 size={18} />
            Fullscreen
          </button>
          <button 
            className={styles.mobileControlBtn}
            onClick={handleShare}
          >
            <Share2 size={18} />
            Share
          </button>
        </div>
      )}

      {/* Map Modal */}
      {showMap && (
        <div className={styles.mapModal} onClick={() => setShowMap(false)}>
          <div className={styles.mapModalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.mapModalHeader}>
              <h3>{selectedMonastery.name} Location</h3>
              <button onClick={() => setShowMap(false)} className={styles.closeBtn}>
                ×
              </button>
            </div>
            <div className={styles.mapContainer}>
              <div id="monasteryMap" className={styles.leafletMap}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VirtualTourPage() {
  return (
    <Suspense fallback={<div className={styles.loading}>Loading...</div>}>
      <VirtualTourContent />
    </Suspense>
  );
}
