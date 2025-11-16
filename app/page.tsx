// src/app/page.tsx
'use client';
import { useState } from 'react';
import { getFeaturesUpToSprint, sprints } from '@/lib/SprintsData';
import { SprintNavigator } from '@/components/SprintsNavigator';
import { NttfyMockup } from '@/components/NttfyMockup';
import { MobileView } from '@/components/MobileView';

// Este es el componente Principal de la Página
export default function Home() {
  const [currentSprint, setCurrentSprint] = useState(1);
  
  // Obtenemos TODOS los features de Sprints 1...hasta...currentSprint
  const allFeatures = getFeaturesUpToSprint(currentSprint);
  
  // Obtenemos solo los features de ESTE sprint (para la lista)
  const currentSprintFeatures = sprints[currentSprint] || [];
  const totalSprints = Object.keys(sprints).length;

  return (
    <main>
      {/* 1. El Navegador de Sprints (arriba) */}
      <SprintNavigator
        current={currentSprint}
        total={totalSprints}
        onChange={setCurrentSprint}
      />

      {/* 2. El Layout Principal (Maqueta + Lista) */}
      <div className="page-layout">
        
        {/* Columna Izquierda: La Maqueta */}
        <div className="mockup-area">
          {currentSprint === 4 ? (
            <MobileView />
          ) : (
            <NttfyMockup features={allFeatures} />
          )}
        </div>

        {/* Columna Derecha: La Lista de Features */}
        <aside className="features-list">
          <h2>Características del Sprint {currentSprint}</h2>
          <ul>
            {currentSprintFeatures.map((feature) => (
              <li key={feature.id}>{feature.name}</li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  );
}