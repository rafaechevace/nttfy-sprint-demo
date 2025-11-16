// src/components/MobileView.tsx
'use client';

export function MobileView() {
  return (
    <div className="mobile-container">
      <h2>Sprint 4: App Móvil Nativa (Android & iOS)</h2>
      <p>
        En este sprint, el foco principal es el desarrollo de las apps nativas y la
        infraestructura de streaming.
      </p>
      {/* Recuerda poner tu qr_code.png en la carpeta /public de tu proyecto 
      */}
      <img
        src="/qr_code.png"
        alt="QR Code"
        style={{ width: 200, background: 'white', padding: 10, borderRadius: 8 }}
      />
      <p style={{ fontSize: '0.9em', color: '#ccc' }}>
        (Escanea para descargar el prototipo .apk)
      </p>
    </div>
  );
}