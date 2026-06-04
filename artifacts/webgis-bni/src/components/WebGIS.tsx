import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ATM_FEATURES, ATMFeature, getTipeConfig, haversineDistance, TIPE_CONFIG } from "@/data/atmData";

delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const TILE_LAYERS = {
  osm: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    label: "Peta",
  },
  sat: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "© Esri",
    label: "Satelit",
  },
  dark: {
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attribution: '© <a href="https://carto.com/">CARTO</a>',
    label: "Dark",
  },
};

function createMarkerIcon(tipe: string, isBranch: boolean) {
  const cfg = getTipeConfig(tipe);
  const size = isBranch ? 40 : 32;
  const radius = isBranch ? "14px" : "11px";
  return L.divIcon({
    className: "",
    html: `
      <div style="
        width:${size}px;height:${size}px;
        border-radius:${radius};
        background:${cfg.color};
        border:2px solid rgba(255,255,255,0.8);
        box-shadow:0 4px 16px rgba(0,0,0,0.35),0 0 0 3px ${cfg.color}33;
        display:flex;align-items:center;justify-content:center;
        font-size:${isBranch ? "18px" : "14px"};
        transition:transform 0.2s;
        cursor:pointer;
      ">${cfg.icon}</div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

function createUserIcon() {
  return L.divIcon({
    className: "",
    html: `
      <div style="position:relative;width:28px;height:28px;display:flex;align-items:center;justify-content:center;">
        <div style="width:14px;height:14px;border-radius:50%;background:#0ea5e9;border:3px solid white;
          box-shadow:0 0 0 6px rgba(14,165,233,0.2),0 0 0 12px rgba(14,165,233,0.08);"></div>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

interface ActiveFilter {
  q: string;
  tipe: string;
  kecamatan: string;
  kelurahan: string;
}

interface MarkerRef {
  feature: ATMFeature;
  marker: L.Marker;
}

export default function WebGIS() {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<MarkerRef[]>([]);
  const userMarkerRef = useRef<L.Marker | null>(null);

  const [splashDone, setSplashDone] = useState(false);
  const [splashHide, setSplashHide] = useState(false);
  const [activeLayer, setActiveLayer] = useState<keyof typeof TILE_LAYERS>("osm");
  const [filter, setFilter] = useState<ActiveFilter>({ q: "", tipe: "", kecamatan: "", kelurahan: "" });
  const [selectedATM, setSelectedATM] = useState<ATMFeature | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);
  const [searchResults, setSearchResults] = useState<ATMFeature[]>([]);
  const [showSearch, setShowSearch] = useState(false);
  const [visibleCount, setVisibleCount] = useState(ATM_FEATURES.length);

  const showToast = useCallback((msg: string, type: string = "info") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const allTipes = useMemo(() => {
    const set = new Set<string>();
    ATM_FEATURES.forEach(f => {
      const t = f.properties.tipe_lokasi;
      const normalized = (t === "Swallayan") ? "Swalayan" : t;
      set.add(normalized);
    });
    return Array.from(set).sort();
  }, []);

  const allKecamatan = useMemo(() => {
    const set = new Set<string>();
    ATM_FEATURES.forEach(f => set.add(f.properties.kecamatan.trim()));
    return Array.from(set).sort();
  }, []);

  const kelurahanForKec = useMemo(() => {
    if (!filter.kecamatan) return [];
    const set = new Set<string>();
    ATM_FEATURES.forEach(f => {
      if (f.properties.kecamatan.trim() === filter.kecamatan) set.add(f.properties.kelurahan);
    });
    return Array.from(set).sort();
  }, [filter.kecamatan]);

  const stats = useMemo(() => ({
    total: ATM_FEATURES.length,
    jam24: ATM_FEATURES.filter(f => f.properties.jam_operasional.toLowerCase().includes("24")).length,
    kecamatan: new Set(ATM_FEATURES.map(f => f.properties.kecamatan.trim())).size,
    cabang: ATM_FEATURES.filter(f => f.properties.tipe_lokasi === "Kantor Cabang").length,
  }), []);

  const tipeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    ATM_FEATURES.forEach(f => {
      const t = f.properties.tipe_lokasi === "Swallayan" ? "Swalayan" : f.properties.tipe_lokasi;
      counts[t] = (counts[t] || 0) + 1;
    });
    return counts;
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setSplashHide(true), 2500);
    const t2 = setTimeout(() => setSplashDone(true), 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    const map = L.map(mapContainerRef.current, {
      center: [0.507, 101.447],
      zoom: 13,
      zoomControl: false,
      attributionControl: true,
    });

    const tileLayer = L.tileLayer(TILE_LAYERS.osm.url, {
      attribution: TILE_LAYERS.osm.attribution,
      maxZoom: 19,
    }).addTo(map);
    tileLayerRef.current = tileLayer;
    mapRef.current = map;

    ATM_FEATURES.forEach(feature => {
      const [lng, lat] = feature.geometry.coordinates;
      const isBranch = feature.properties.tipe_lokasi === "Kantor Cabang";
      const icon = createMarkerIcon(feature.properties.tipe_lokasi, isBranch);
      const marker = L.marker([lat, lng], { icon }).addTo(map);
      marker.on("click", () => {
        setSelectedATM(feature);
        setPanelOpen(true);
      });
      markersRef.current.push({ feature, marker });
    });

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    const layer = TILE_LAYERS[activeLayer];
    tileLayerRef.current?.remove();
    tileLayerRef.current = L.tileLayer(layer.url, {
      attribution: layer.attribution,
      maxZoom: 19,
    }).addTo(mapRef.current);
  }, [activeLayer]);

  useEffect(() => {
    let count = 0;
    markersRef.current.forEach(({ feature, marker }) => {
      const p = feature.properties;
      const q = filter.q.toLowerCase();
      const tipeNorm = p.tipe_lokasi === "Swallayan" ? "Swalayan" : p.tipe_lokasi;
      let visible = true;
      if (q && !p.nama_atm.toLowerCase().includes(q) && !p.alamat.toLowerCase().includes(q) && !p.kecamatan.toLowerCase().includes(q) && !p.kelurahan.toLowerCase().includes(q)) visible = false;
      if (filter.tipe && tipeNorm !== filter.tipe) visible = false;
      if (filter.kecamatan && p.kecamatan.trim() !== filter.kecamatan) visible = false;
      if (filter.kelurahan && p.kelurahan !== filter.kelurahan) visible = false;
      const el = marker.getElement();
      if (el) {
        el.style.opacity = visible ? "1" : "0.1";
        el.style.pointerEvents = visible ? "" : "none";
        (el as HTMLElement).style.filter = visible ? "" : "grayscale(1)";
      }
      if (visible) count++;
    });
    setVisibleCount(count);
  }, [filter]);

  const handleSearch = useCallback((q: string) => {
    setFilter(f => ({ ...f, q }));
    if (!q.trim()) { setSearchResults([]); setShowSearch(false); return; }
    const lq = q.toLowerCase();
    const results = ATM_FEATURES.filter(f =>
      f.properties.nama_atm.toLowerCase().includes(lq) ||
      f.properties.alamat.toLowerCase().includes(lq) ||
      f.properties.kecamatan.toLowerCase().includes(lq) ||
      f.properties.kelurahan.toLowerCase().includes(lq)
    ).slice(0, 8);
    setSearchResults(results);
    setShowSearch(results.length > 0);
  }, []);

  const flyToATM = useCallback((feature: ATMFeature) => {
    const [lng, lat] = feature.geometry.coordinates;
    mapRef.current?.flyTo([lat, lng], 17, { animate: true, duration: 0.8 });
    setSelectedATM(feature);
    setPanelOpen(true);
    setShowSearch(false);
  }, []);

  const findMyLocation = useCallback(() => {
    if (!navigator.geolocation) { showToast("Browser tidak mendukung GPS", "error"); return; }
    showToast("Mendeteksi lokasi...", "info");
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setUserLocation({ lat, lng });
        if (userMarkerRef.current) userMarkerRef.current.remove();
        userMarkerRef.current = L.marker([lat, lng], { icon: createUserIcon() }).addTo(mapRef.current!);
        mapRef.current?.flyTo([lat, lng], 15, { animate: true, duration: 1 });
        showToast("Lokasi berhasil ditemukan!", "success");
        setTimeout(() => findNearestATM(lat, lng), 1200);
      },
      () => showToast("Izin lokasi ditolak", "error"),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [showToast]);

  const findNearestATM = useCallback((lat: number, lng: number) => {
    let nearest: ATMFeature | null = null;
    let minDist = Infinity;
    ATM_FEATURES.forEach(f => {
      const [fLng, fLat] = f.geometry.coordinates;
      const d = haversineDistance(lat, lng, fLat, fLng);
      if (d < minDist) { minDist = d; nearest = f; }
    });
    if (!nearest) return;
    showToast(`ATM terdekat ditemukan (${minDist.toFixed(2)} km)`, "success");
    setTimeout(() => {
      flyToATM(nearest!);
      const ref = markersRef.current.find(m => m.feature === nearest);
      if (ref) {
        const el = ref.marker.getElement();
        if (el) {
          el.style.filter = "drop-shadow(0 0 12px rgba(243,112,33,0.9))";
          el.style.transform = "scale(1.3)";
          setTimeout(() => { el.style.filter = ""; el.style.transform = ""; }, 4000);
        }
      }
    }, 1400);
  }, [flyToATM, showToast]);

  const handleLocateNearest = useCallback(() => {
    if (userLocation) { findNearestATM(userLocation.lat, userLocation.lng); }
    else { findMyLocation(); }
  }, [userLocation, findNearestATM, findMyLocation]);

  const resetFilters = useCallback(() => {
    setFilter({ q: "", tipe: "", kecamatan: "", kelurahan: "" });
  }, []);

  return (
    <div className="webgis-root">
      {!splashDone && (
        <div className={`splash-screen${splashHide ? " hide" : ""}`}>
          {/* Floating orbs */}
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
          {/* Mesh grid lines */}
          <div className="splash-grid" />

          <div className="splash-inner">
            {/* Badge pill */}
            <div className="splash-badge">
              <span className="splash-badge-dot" />
              <span>Pekanbaru · Riau</span>
            </div>

            {/* Logo glass card */}
            <div className="splash-logo">
              <div className="splash-logo-ring" />
              <span className="splash-logo-icon">🏦</span>
            </div>

            {/* Typography: display + sans */}
            <div className="splash-headline-wrap">
              <p className="splash-eyebrow">Bank BNI</p>
              <h1 className="splash-title-display">
                <em>ATM</em> Explorer
              </h1>
              <p className="splash-subtitle">Peta Sebaran &amp; Analisis Lokasi ATM</p>
            </div>

            {/* Divider line */}
            <div className="splash-divider">
              <span className="splash-divider-line" />
              <span className="splash-divider-dot" />
              <span className="splash-divider-line" />
            </div>

            {/* Loading */}
            <div className="loading-bar">
              <div className="loading-progress" />
            </div>

            {/* Footer meta */}
            <div className="splash-meta">
              <span className="splash-meta-num">{ATM_FEATURES.length}</span>
              <span className="splash-meta-label">titik ATM terdata</span>
            </div>
          </div>
        </div>
      )}

      <div ref={mapContainerRef} className="map-container" />

      <header className="topbar">
        <div className="topbar-left">
          <button className="sidebar-toggle-btn" onClick={() => setSidebarOpen(o => !o)}>
            <span className="hamburger-icon">☰</span>
          </button>
          <div className="brand-logo-wrap">
            <span className="brand-emoji">🏦</span>
          </div>
          <div className="brand-info">
            <h1>BNI ATM Explorer</h1>
            <span>Peta Sebaran ATM BNI — Pekanbaru</span>
          </div>
        </div>
        <div className="topbar-right">
          <div className="badge-stat">
            <span className="badge-num">{visibleCount}</span>
            <small>ATM Aktif</small>
          </div>
        </div>
      </header>

      <aside className={`sidebar${sidebarOpen ? "" : " sidebar-hidden"}`}>
        <div className="sidebar-scroll">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Cari nama ATM, alamat, kecamatan..."
              value={filter.q}
              onChange={e => handleSearch(e.target.value)}
              onFocus={() => { if (searchResults.length) setShowSearch(true); }}
            />
            {filter.q && (
              <button className="clear-btn" onClick={() => { setFilter(f => ({ ...f, q: "" })); setSearchResults([]); setShowSearch(false); }}>✕</button>
            )}
            {showSearch && (
              <div className="search-dropdown">
                {searchResults.map((f, i) => (
                  <div key={i} className="search-item" onClick={() => flyToATM(f)}>
                    <div className="search-item-icon">{getTipeConfig(f.properties.tipe_lokasi).icon}</div>
                    <div>
                      <div className="search-item-name">{f.properties.nama_atm}</div>
                      <div className="search-item-sub">{f.properties.alamat}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <section className="panel">
            <div className="panel-head"><h3>Tipe Lokasi</h3></div>
            <div className="chips-container">
              {allTipes.map(tipe => (
                <button
                  key={tipe}
                  className={`chip${filter.tipe === tipe ? " chip-active" : ""}`}
                  onClick={() => setFilter(f => ({ ...f, tipe: f.tipe === tipe ? "" : tipe, kelurahan: "" }))}
                  style={filter.tipe === tipe ? { background: getTipeConfig(tipe).color, color: "#fff", borderColor: getTipeConfig(tipe).color } : {}}
                >
                  <span>{getTipeConfig(tipe).icon}</span> {tipe}
                </button>
              ))}
            </div>
            {(filter.tipe || filter.kecamatan || filter.kelurahan || filter.q) && (
              <button className="reset-btn" onClick={resetFilters}>Reset Semua Filter</button>
            )}
          </section>

          <section className="panel">
            <div className="panel-head"><h3>Kecamatan</h3></div>
            <div className="region-list">
              {allKecamatan.map(kec => (
                <button
                  key={kec}
                  className={`region-btn${filter.kecamatan === kec ? " region-btn-active" : ""}`}
                  onClick={() => setFilter(f => ({ ...f, kecamatan: f.kecamatan === kec ? "" : kec, kelurahan: "" }))}
                >
                  {kec}
                </button>
              ))}
            </div>
          </section>

          {filter.kecamatan && (
            <section className="panel">
              <div className="panel-head"><h3>Kelurahan</h3></div>
              <div className="region-list">
                {kelurahanForKec.map(kel => (
                  <button
                    key={kel}
                    className={`region-btn${filter.kelurahan === kel ? " region-btn-active" : ""}`}
                    onClick={() => setFilter(f => ({ ...f, kelurahan: f.kelurahan === kel ? "" : kel }))}
                  >
                    {kel}
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="panel">
            <div className="panel-head"><h3>Statistik</h3></div>
            <div className="stats-grid">
              {[
                { icon: "🏦", num: stats.total, label: "Total ATM" },
                { icon: "📍", num: visibleCount, label: "Ditampilkan" },
                { icon: "🏙️", num: stats.kecamatan, label: "Kecamatan" },
                { icon: "🕐", num: stats.jam24, label: "24 Jam" },
              ].map((s, i) => (
                <div key={i} className="stat-item">
                  <div className="stat-icon">{s.icon}</div>
                  <div>
                    <div className="stat-num">{s.num}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-head"><h3>Legenda Lokasi</h3></div>
            <div className="legend-list">
              {Object.entries(tipeCounts).sort((a, b) => b[1] - a[1]).map(([tipe, count]) => {
                const cfg = getTipeConfig(tipe);
                return (
                  <div key={tipe} className="legend-item" onClick={() => setFilter(f => ({ ...f, tipe: f.tipe === tipe ? "" : tipe }))}>
                    <div className="legend-dot" style={{ background: cfg.color }}>{cfg.icon}</div>
                    <span className="legend-label">{tipe}</span>
                    <span className="legend-count">{count}</span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </aside>

      <div className="layer-switcher">
        {(Object.keys(TILE_LAYERS) as Array<keyof typeof TILE_LAYERS>).map(key => (
          <button
            key={key}
            className={`layer-btn${activeLayer === key ? " layer-btn-active" : ""}`}
            onClick={() => setActiveLayer(key)}
          >
            {TILE_LAYERS[key].label}
          </button>
        ))}
      </div>

      <div className="map-actions">
        <button className="action-btn" onClick={findMyLocation} title="Lokasi Saya">
          <span>📍</span>
        </button>
        <button className="action-btn action-btn-primary" onClick={handleLocateNearest} title="ATM Terdekat">
          <span>🧭</span>
        </button>
      </div>

      <div className="zoom-controls">
        <button onClick={() => mapRef.current?.zoomIn()}>+</button>
        <button onClick={() => mapRef.current?.zoomOut()}>−</button>
      </div>

      {panelOpen && selectedATM && (
        <div className="info-panel">
          <div className="panel-grabber" />
          <div className="info-header">
            <div className="panel-icon" style={{ background: getTipeConfig(selectedATM.properties.tipe_lokasi).color }}>
              {getTipeConfig(selectedATM.properties.tipe_lokasi).icon}
            </div>
            <div className="info-title-wrap">
              <h2 className="panel-title">{selectedATM.properties.nama_atm}</h2>
              <span className="panel-tipe">{selectedATM.properties.tipe_lokasi}</span>
            </div>
            <button className="close-panel-btn" onClick={() => setPanelOpen(false)}>✕</button>
          </div>
          <div className="info-body">
            {[
              ["Alamat", selectedATM.properties.alamat],
              ["Kelurahan", selectedATM.properties.kelurahan],
              ["Kecamatan", selectedATM.properties.kecamatan],
              ["Jam Operasional", selectedATM.properties.jam_operasional || "—"],
              ["Kode Pos", selectedATM.properties.kode_pos],
            ].map(([key, val]) => (
              <div key={key} className="panel-row">
                <span className="panel-key">{key}</span>
                <span className="panel-val">{val}</span>
              </div>
            ))}
            <button
              className="directions-btn"
              onClick={() => {
                const [lng, lat] = selectedATM.geometry.coordinates;
                window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, "_blank");
              }}
            >
              🗺️ Buka di Google Maps
            </button>
          </div>
        </div>
      )}

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === "success" ? "✅" : toast.type === "error" ? "❌" : "ℹ️"} {toast.msg}
        </div>
      )}
    </div>
  );
}
