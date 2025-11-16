// src/components/NttfyMockup.tsx
'use client';
import { useState } from 'react';

interface MockupProps {
  features: Set<number>; // El Set de TODOS los features hasta el sprint actual
}

// Estos son los IDs de tu archivo CSV
const FEATURE_IDS = {
  ADMIN_PORTAL: 22,
  PLAYER: 21,
  PLAYLISTS: 50, // "Integracion con pasarelas de pago" (Sprint 2) implica playlists
  PREMIUM_PLANS: 52, // "Planes de suscripcion" (Sprint 3)
  ADS_MANAGEMENT: 54, // "Gestion de anuncios" (Sprint 3)
  RECOMMENDATIONS: 44, // "Sistema de sugerencia colaborativa" (Sprint 5)
  SOCIAL_SHARE: 75, // "Compartir canciones" (Sprint 8)
};

type InternalTab = 'inicio' | 'admin' | 'anuncios';

export function NttfyMockup({ features }: MockupProps) {
  const [activeTab, setActiveTab] = useState<InternalTab>('inicio');

  // Comprobamos qué features están "desbloqueadas"
  const hasPlayer = features.has(FEATURE_IDS.PLAYER);
  const hasAdmin = features.has(FEATURE_IDS.ADMIN_PORTAL);
  const hasPlaylists = features.has(FEATURE_IDS.PLAYLISTS);
  const hasPremium = features.has(FEATURE_IDS.PREMIUM_PLANS);
  const hasAds = features.has(FEATURE_IDS.ADS_MANAGEMENT);
  const hasRecommendations = features.has(FEATURE_IDS.RECOMMENDATIONS);
  const hasSocial = features.has(FEATURE_IDS.SOCIAL_SHARE);

  return (
    <div className="nttfy-mockup">
      {/* --- 1. BARRA LATERAL (Menú Principal) --- */}
      <aside className="mockup-sidebar">
        <div className="logo">nttfy</div>
        <nav className="menu">
          <ul>
            <li className="active">Inicio</li>
            <li>Buscar</li>
            {hasPlaylists && <li>Tu Biblioteca</li>}
          </ul>
        </nav>
        {hasPremium && (
          <div className="premium-ad">
            <button>Hazte Premium</button>
          </div>
        )}
      </aside>

      {/* --- 2. CONTENIDO PRINCIPAL (Con Pestañas) --- */}
      <main className="mockup-main-content">
        <header className="mockup-header">
          {/* Estas son las pestañas INTERNAS de la maqueta */}
          <div className="tabs">
            <button
              className={`tab-btn ${activeTab === 'inicio' ? 'active' : ''}`}
              onClick={() => setActiveTab('inicio')}
            >
              Inicio
            </button>
            
            {/* La pestaña Admin se desbloquea en Sprint 1 */}
            {hasAdmin && (
              <button
                className={`tab-btn ${activeTab === 'admin' ? 'active' : ''}`}
                onClick={() => setActiveTab('admin')}
              >
                Admin
              </button>
            )}
            
            {/* La pestaña Anuncios se desbloquea en Sprint 3 */}
            {hasAds && (
              <button
                className={`tab-btn ${activeTab === 'anuncios' ? 'active' : ''}`}
                onClick={() => setActiveTab('anuncios')}
              >
                Anuncios
              </button>
            )}
          </div>
          {hasSocial && <div className="user-profile">Usuario</div>}
        </header>

        {/* --- Contenido de las Pestañas Internas --- */}
        <div className="tab-content">
          {/* --- Pestaña INICIO --- */}
          {activeTab === 'inicio' && (
            <div className="tab-pane">
              <h3>Bienvenido</h3>
              
              {/* Anuncio horizontal (Sprint 3) */}
              {hasAds && <div className="ad-placeholder-horizontal">ANUNCIO</div>}
              
              {/* Grid de Playlists (Sprint 2) */}
              {hasPlaylists && (
                <>
                  <h4>Tus Playlists</h4>
                  <div className="mockup-grid">
                    <div className="grid-item">Relax Total</div>
                    <div className="grid-item">Éxitos</div>
                  </div>
                </>
              )}
              
              {/* Recomendaciones (Sprint 5) */}
              {hasRecommendations && (
                <>
                  <h4>Hecho para ti</h4>
                  <div className="mockup-grid">
                    <div className="grid-item">Descubrimiento</div>
                    <div className="grid-item">Daily Mix 1</div>
                  </div>
                </>
              )}
              
              {/* Si no hay nada, mostrar mensaje de S1 */}
              {!hasPlaylists && !hasRecommendations && (
                <p>Cargando contenido...</p>
              )}
            </div>
          )}

          {/* --- Pestaña ADMIN --- */}
          {activeTab === 'admin' && hasAdmin && (
            <div className="tab-pane">
              <h3>Panel de Administración</h3>
              <p>Aquí irían las gráficas y tablas de gestión de usuarios.</p>
            </div>
          )}

          {/* --- Pestaña ANUNCIOS --- */}
          {activeTab === 'anuncios' && hasAds && (
            <div className="tab-pane">
              <h3>Gestión de Publicidad</h3>
              <p>Panel para gestionar campañas de anunciantes.</p>
            </div>
          )}
        </div>
      </main>

      {/* --- 3. REPRODUCTOR --- */}
      {/* El reproductor se desbloquea en Sprint 2 */}
      {hasPlayer && (
        <footer className="mockup-player">
          <div className="song-info">
            <strong>Canción de Ejemplo</strong>
            <span>Artista</span>
          </div>
          <div className="player-controls">[ Play ]</div>
          <div className="player-options">[ Volumen ]</div>
        </footer>
      )}
    </div>
  );
}