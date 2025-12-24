import React, { useState, useEffect } from "react";

const players = [
  // new player using the uploaded image; copy the attached file to public/images/players/raja_langit.jpg
  { name: "Galang", role: "Player", img: "/images/players/galang.jpg" },
  { name: "Alex", role: "Player", img: "/images/players/alex.jpg" },
  { name: "Zia", role: "Player", img: "/images/players/zia.jpg" },
  { name: "Ferdi", role: "Player", img: "/images/players/ferdi.jpg" },
  { name: "Rehan", role: "Player", img: "/images/players/rehan.jpg" },
  { name: "Opang", role: "Player", img: "/images/players/opang.jpg" },
  { name: "Bintang", role: "Player", img: "/images/players/bintang.jpg" }
];

export default function Tim() {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxAlt, setLightboxAlt] = useState<string>('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxSrc(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function openLightbox(src: string, alt = '') {
    setLightboxSrc(src);
    setLightboxAlt(alt);
  }

  function closeLightbox() {
    setLightboxSrc(null);
    setLightboxAlt('');
  }

  return (
    <section className="content">
      <h2 className="page-title">Tim</h2>
      <div className="team-grid">
        {players.map((p) => (
          <div className="player-card" key={p.name}>
            <div className="player-photo">
              <img
                src={p.img}
                alt={p.name}
                onClick={() => openLightbox(p.img, p.name)}
                style={{ cursor: 'zoom-in' }}
              />
            </div>
            <div className="player-info">
              <div className="player-name">{p.name}</div>
              <div className="player-role">{p.role}</div>
            </div>
          </div>
        ))}
      </div>

      {lightboxSrc && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">×</button>
            <img src={lightboxSrc} alt={lightboxAlt} className="lightbox-img" />
            <div className="lightbox-caption">{lightboxAlt}</div>
          </div>
        </div>
      )}
    </section>
  );
}