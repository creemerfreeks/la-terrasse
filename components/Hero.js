"use client";

import Image from "next/image";
import { UtensilsCrossed, CalendarDays, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section style={{
      position: "relative",
      width: "100%",
      height: "100vh",
      minHeight: "700px",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>

      {/* Image fond avec Ken Burns */}
      <div style={{
        position: "absolute",
        inset: 0,
        animation: "kenBurns 12s ease-in-out infinite alternate",
        transformOrigin: "center center",
      }}>
        <Image
          src="/images/restauntlaterrasse.jpg"
          alt="La Terrasse Restaurant"
          fill
          priority
          quality={90}
          style={{ objectFit: "cover", objectPosition: "center 60%" }}
        />
      </div>

      {/* Overlay multicouche premium */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.8) 100%)",
      }} />
      {/* Vignette latérale */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
      }} />

      {/* Contenu centré */}
      <div style={{
        position: "relative",
        zIndex: 10,
        textAlign: "center",
        padding: "0 24px",
        maxWidth: "900px",
        margin: "0 auto",
      }}>

        {/* Label supérieur */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "32px",
          animation: "fadeIn 1s ease 0.2s both",
        }}>
          <div style={{ width: "40px", height: "1px", background: "rgba(255,255,255,0.5)" }} />
          <span style={{
            fontFamily: "var(--font-body)",
            color: "rgba(255,255,255,0.7)",
            fontSize: "10px",
            fontWeight: "500",
            letterSpacing: "5px",
            textTransform: "uppercase",
          }}>
            Mahajanga, Madagascar
          </span>
          <div style={{ width: "40px", height: "1px", background: "rgba(255,255,255,0.5)" }} />
        </div>

        {/* Titre principal */}
        <h1 style={{
          fontFamily: "var(--font-title)",
          color: "white",
          fontSize: "clamp(52px, 10vw, 110px)",
          fontWeight: "300",
          letterSpacing: "8px",
          lineHeight: "1",
          textTransform: "uppercase",
          marginBottom: "4px",
          animation: "fadeUp 1s ease 0.4s both",
          textShadow: "0 4px 30px rgba(0,0,0,0.3)",
        }}>
          La Terrasse
        </h1>

        {/* Sous-titre */}
        <p style={{
          fontFamily: "var(--font-body)",
          color: "rgba(255,255,255,0.6)",
          fontSize: "11px",
          fontWeight: "400",
          letterSpacing: "8px",
          textTransform: "uppercase",
          marginBottom: "32px",
          animation: "fadeUp 1s ease 0.5s both",
        }}>
          Restaurant
        </p>

        {/* Divider décoratif */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          marginBottom: "32px",
          animation: "fadeIn 1s ease 0.6s both",
        }}>
          <div style={{ width: "60px", height: "1px", background: "rgba(255,255,255,0.3)" }} />
          <div style={{
            width: "5px", height: "5px",
            background: "white",
            transform: "rotate(45deg)",
            opacity: 0.5,
          }} />
          <div style={{ width: "60px", height: "1px", background: "rgba(255,255,255,0.3)" }} />
        </div>

        {/* Slogan */}
        <p style={{
          fontFamily: "var(--font-title)",
          color: "rgba(255,255,255,0.85)",
          fontSize: "clamp(18px, 3vw, 26px)",
          fontWeight: "300",
          fontStyle: "italic",
          lineHeight: "1.5",
          marginBottom: "48px",
          animation: "fadeUp 1s ease 0.7s both",
        }}>
          Un moment d&apos;exception au cœur de Mahajanga
        </p>

        {/* Boutons */}
        <div style={{
          display: "flex",
          gap: "16px",
          justifyContent: "center",
          flexWrap: "wrap",
          animation: "fadeUp 1s ease 0.9s both",
        }}>
          <a href="#menu" className="btn-gold">
            <UtensilsCrossed size={14} strokeWidth={2} />
            Découvrir le Menu
          </a>
          <a href="#reservation" className="btn-outline">
            <CalendarDays size={14} strokeWidth={1.5} />
            Réserver une Table
          </a>
        </div>
      </div>

      {/* Bande horaires en bas */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        background: "rgba(10,10,10,0.75)",
        backdropFilter: "blur(16px)",
        borderTop: "1px solid rgba(42,92,69,0.4)",
        padding: "16px 40px",
        animation: "fadeIn 1s ease 1.2s both",
      }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
        }}>
          {[
            { label: "Lun – Sam", value: "08h00 – 21h00", closed: false },
            { label: "Mercredi", value: "Fermé", closed: true },
            { label: "Dimanche", value: "18h00 – 21h00", closed: false },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "32px" }}>
              {i > 0 && (
                <div style={{ width: "1px", height: "18px", background: "rgba(201,168,76,0.2)" }} />
              )}
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{
                  fontFamily: "var(--font-body)",
                  color: "rgba(255,255,255,0.4)",
                  fontSize: "10px",
                  fontWeight: "500",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                }}>
                  {item.label}
                </span>
                <span style={{ color: "rgba(201,168,76,0.3)", fontSize: "10px" }}>—</span>
                <span style={{
                  fontFamily: "var(--font-body)",
                  color: item.closed ? "rgba(239,68,68,0.8)" : "rgba(255,255,255,0.85)",
                  fontSize: "12px",
                  fontWeight: item.closed ? "400" : "600",
                  letterSpacing: "1px",
                }}>
                  {item.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute",
        bottom: "70px",
        left: "50%",
        transform: "translateX(-50%)",
        animation: "scrollBounce 2s ease-in-out infinite",
        cursor: "pointer",
      }}>
        <ChevronDown size={20} color="rgba(255,255,255,0.35)" strokeWidth={1.5} />
      </div>
    </section>
  );
}
