// src/components/SprintNavigator.tsx
'use client';

interface SprintNavigatorProps {
  current: number;
  total: number;
  onChange: (sprint: number) => void;
}

export function SprintNavigator({ current, total, onChange }: SprintNavigatorProps) {
  const handlePrev = () => onChange(Math.max(1, current - 1));
  const handleNext = () => onChange(Math.min(total, current + 1));

  return (
    <nav className="sprint-navigator">
      <button onClick={handlePrev} disabled={current === 1} title="Sprint Anterior">
        &lt;
      </button>
      <h2>Simulación: Sprint {current}</h2>
      <button onClick={handleNext} disabled={current === total} title="Siguiente Sprint">
        &gt;
      </button>
    </nav>
  );
}