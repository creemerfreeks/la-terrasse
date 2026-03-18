"use client";

import Image from "next/image";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const photos = [
  { image: "/images/roomtable3.jpg", alt: "Salle principale", categorie: "Salle" },
  { image: "/images/rootable1.jpg", alt: "Espace restaurant", categorie: "Salle" },
  { image: "/images/romtable.jpg", alt: "Tables du restaurant", categorie: "Salle" },
  { image: "/images/roomtbar.jpg", alt: "Le Bar", categorie: "Bar" },
  { image: "/images/etagerdesalool.jpg", alt: "Cave à spiritueux", categorie: "Bar" },
  { image: "/images/roomtab.jpg", alt: "Terrasse extérieure", categorie: "Terrasse" },
  { image: "/images/room.jpg", alt: "Espace lounge", categorie: "Lounge" },
  { image: "/images/room1.jpg", alt: "Salon VIP", categorie: "Lounge" },
  { image: "/images/roomtv.jpg", alt: "Espace détente", categorie: "Lounge" },
];

export default function Galerie() {
  const [lightbox, setLightbox] = useState(null);
  const [filtre, setFiltre] = useState("Tous");

  const categories = ["Tous", "Salle", "Bar", "Terrasse", "Lounge"];
  const filtrees = filtre === "Tous" ? photos : photos.filter(p => p.categorie === filtre);

  const prev = () => setLightbox(i => (i - 1 + filtrees.length) % filtrees.length);
  const next = () => setLightbox(i => (i + 1) % filtrees.length);

  return (
    <section id="galerie" style={{
      background: "var(--gris-fonce)",
      padding: "100px 0",
      position: "relative",
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        {/* En-tête */}
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <span style={{
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            fontWeight: "600",
            letterSpacing: "5px",
            textTransform: "uppercase",
            color: "var(--vert-foret)",
          }}>
            Notre Espace
          </span>
          <h2 style={{
            fontFamily: "var(--font-title)",
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: "300",
            color: "white",
            marginTop: "12px",
            lineHeight: 1.1,
          }}>
            Découvrez La Terrasse
          </h2>

          {/* Divider */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            marginTop: "24px",
            marginBottom: "40px",
          }}>
            <div style={{ width: "40px", height: "1px", background: "rgba(255,255,255,0.2)" }} />
            <div style={{ width: "5px", height: "5px", background: "var(--vert-foret)", transform: "rotate(45deg)" }} />
            <div style={{ width: "40px", height: "1px", background: "rgba(255,255,255,0.2)" }} />
          </div>

          {/* Filtres */}
          <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setFiltre(cat)} style={{
                fontFamily: "var(--font-body)",
                fontSize: "10px",
                fontWeight: "500",
                letterSpacing: "3px",
                textTransform: "uppercase",
                padding: "8px 20px",
                border: "1px solid",
                borderColor: filtre === cat ? "var(--vert-foret)" : "rgba(255,255,255,0.15)",
                background: filtre === cat ? "var(--vert-foret)" : "transparent",
                color: filtre === cat ? "white" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                transition: "all 0.3s",
              }}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grille photos */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridAutoRows: "240px",
          gap: "4px",
        }}>
          {filtrees.map((photo, i) => (
            <div
              key={i}
              onClick={() => setLightbox(i)}
              style={{
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
                gridColumn: i === 0 ? "span 2" : "span 1",
                gridRow: i === 0 ? "span 2" : "span 1",
              }}
            >
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                style={{
                  objectFit: "cover",
                  objectPosition: "center",
                  transition: "transform 0.6s ease",
                }}
                sizes="(max-width: 768px) 100vw, 33vw"
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.06)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              />

              {/* Overlay au hover */}
              <div style={{
                position: "absolute",
                inset: 0,
                background: "rgba(42,92,69,0)",
                transition: "background 0.4s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(42,92,69,0.5)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(42,92,69,0)"}
              >
                <span style={{
                  fontFamily: "var(--font-title)",
                  color: "white",
                  fontSize: "18px",
                  fontStyle: "italic",
                  opacity: 0,
                  transform: "translateY(10px)",
                  transition: "all 0.4s",
                  pointerEvents: "none",
                }}>
                  {photo.alt}
                </span>
              </div>

              {/* Badge */}
              <div style={{
                position: "absolute",
                bottom: "12px",
                left: "12px",
                background: "rgba(10,10,10,0.7)",
                backdropFilter: "blur(8px)",
                color: "rgba(255,255,255,0.7)",
                fontFamily: "var(--font-body)",
                fontSize: "9px",
                fontWeight: "500",
                letterSpacing: "3px",
                textTransform: "uppercase",
                padding: "5px 12px",
              }}>
                {photo.categorie}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.95)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        onClick={() => setLightbox(null)}
        >
          {/* Image */}
          <div style={{
            position: "relative",
            width: "80vw",
            height: "80vh",
            maxWidth: "1200px",
          }}
          onClick={e => e.stopPropagation()}
          >
            <Image
              src={filtrees[lightbox].image}
              alt={filtrees[lightbox].alt}
              fill
              style={{ objectFit: "contain" }}
              sizes="80vw"
            />
          </div>

          {/* Fermer */}
          <button onClick={() => setLightbox(null)} style={{
            position: "absolute",
            top: "24px",
            right: "24px",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "white",
            width: "44px",
            height: "44px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.3s",
          }}>
            <X size={18} strokeWidth={1.5} />
          </button>

          {/* Navigation */}
          <button onClick={e => { e.stopPropagation(); prev(); }} style={{
            position: "absolute",
            left: "24px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "white",
            width: "48px",
            height: "48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.3s",
          }}>
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>

          <button onClick={e => { e.stopPropagation(); next(); }} style={{
            position: "absolute",
            right: "24px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "white",
            width: "48px",
            height: "48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.3s",
          }}>
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>

          {/* Caption */}
          <div style={{
            position: "absolute",
            bottom: "32px",
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
          }}>
            <p style={{
              fontFamily: "var(--font-title)",
              color: "rgba(255,255,255,0.7)",
              fontSize: "18px",
              fontStyle: "italic",
            }}>
              {filtrees[lightbox].alt}
            </p>
            <p style={{
              fontFamily: "var(--font-body)",
              color: "rgba(255,255,255,0.35)",
              fontSize: "11px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginTop: "8px",
            }}>
              {lightbox + 1} / {filtrees.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}