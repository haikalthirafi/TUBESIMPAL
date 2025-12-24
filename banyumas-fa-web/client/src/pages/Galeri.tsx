import React, { useState } from "react";

const matchGallery = [
  "/images/Match Gallery/match1.jpg",
  "/images/Match Gallery/match2.jpg",
  "/images/Match Gallery/match3.jpg",
];

const fansGallery = [
  "/images/galeri fans/fans1.jpg",
  "/images/galeri fans/fans2.jpg",
  "/images/galeri fans/fans3.jpg",
];

export default function Galeri(){
  const [matchPhotos, setMatchPhotos] = useState<string[]>(matchGallery);
  const [fansPhotos, setFansPhotos] = useState<string[]>(fansGallery);

  const handleMatchPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result as string;
          if (result) {
            setMatchPhotos((prev) => [...prev, result]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
    e.currentTarget.value = "";
  };

  const handleFansPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result as string;
          if (result) {
            setFansPhotos((prev) => [...prev, result]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
    e.currentTarget.value = "";
  };

  const deleteMatchPhoto = (index: number) => {
    setMatchPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const deleteFansPhoto = (index: number) => {
    setFansPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const isAdmin = localStorage.getItem('role') === 'admin';

  return (
    <section className="content">
      <h2 className="page-title">Galeri</h2>

      <h3 className="sub-title">Match Galeri</h3>
      {isAdmin && (
        <div style={{ marginBottom: "16px" }}>
          <input
            type="file"
            id="match-upload"
            multiple
            accept="image/*"
            onChange={handleMatchPhotoUpload}
            style={{ display: "block", marginBottom: "8px" }}
          />
          <label htmlFor="match-upload" style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Upload foto match ke sini</label>
        </div>
      )}
      <div className="gallery-grid">
        {matchPhotos.map((g, i) => (
          <div className="gallery-item" key={`match-${i}`} style={{ position: "relative" }}>
            <img src={g} alt={`match-${i}`} />
            {isAdmin && (
              <button
                onClick={() => deleteMatchPhoto(i)}
                type="button"
                aria-label="Hapus foto"
                style={{
                  position: "absolute",
                  top: "4px",
                  right: "4px",
                  background: "rgba(220, 53, 69, 0.8)",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "4px 8px",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: "600",
                }}
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>

      <h3 className="sub-title" style={{ marginTop: 28 }}>Fans Galeri</h3>
      {isAdmin && (
        <div style={{ marginBottom: "16px" }}>
          <input
            type="file"
            id="fans-upload"
            multiple
            accept="image/*"
            onChange={handleFansPhotoUpload}
            style={{ display: "block", marginBottom: "8px" }}
          />
          <label htmlFor="fans-upload" style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Upload foto fans ke sini</label>
        </div>
      )}
      <div className="gallery-grid">
        {fansPhotos.map((g, i) => (
          <div className="gallery-item" key={`fans-${i}`} style={{ position: "relative" }}>
            <img src={g} alt={`fans-${i}`} />
            {isAdmin && (
              <button
                onClick={() => deleteFansPhoto(i)}
                type="button"
                aria-label="Hapus foto"
                style={{
                  position: "absolute",
                  top: "4px",
                  right: "4px",
                  background: "rgba(220, 53, 69, 0.8)",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "4px 8px",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: "600",
                }}
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}