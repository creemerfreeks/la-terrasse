"use client";

import { MapPin, Phone, Mail, Facebook, Instagram, ArrowUp } from "lucide-react";

const navLinks = [
  { label: "Accueil", href: "#" },
  { label: "Notre Menu", href: "#menu" },
  { label: "Galerie", href: "#galerie" },
  { label: "Réservation", href: "#reservation" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer style={{ background: "#0F0F0F", position: "relative" }}>

      {/* Bande verte supérieure */}
      <div style={{
        height: "3px",
        background: "linear-gradient(to right, transparent, var(--vert-foret), transparent)",
      }} />

      {/* Contenu principal */}
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "80px 40px 48px",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr",
          gap: "60px",
          marginBottom: "60px",
        }}>

          {/* Colonne 1 — Logo & slogan */}
          <div>
            <div style={{ marginBottom: "24px" }}>
              <p style={{
                fontFamily: "var(--font-title)",
                color: "white",
                fontSize: "28px",
                fontWeight: "300",
                letterSpacing: "4px",
                textTransform: "uppercase",
                lineHeight: 1,
                marginBottom: "6px",
              }}>
                La Terrasse
              </p>
              <p style={{
                fontFamily: "var(--font-body)",
                color: "var(--vert-foret)",
                fontSize: "9px",
                fontWeight: "600",
                letterSpacing: "6px",
                textTransform: "uppercase",
              }}>
                Restaurant · Mahajanga
              </p>
            </div>

            <div style={{
              width: "40px",
              height: "1px",
              background: "rgba(255,255,255,0.15)",
              marginBottom: "24px",
            }} />

            <p style={{
              fontFamily: "var(--font-title)",
              color: "rgba(255,255,255,0.4)",
              fontSize: "17px",
              fontStyle: "italic",
              fontWeight: "300",
              lineHeight: 1.7,
              maxWidth: "280px",
              marginBottom: "32px",
            }}>
              Un moment d&apos;exception au cœur de Mahajanga, Madagascar.
            </p>

            {/* Contacts */}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                { Icon: MapPin, val: "4 Rue de Serbie, Mahajanga" },
                { Icon: Phone, val: "+261 38 548 1107" },
                { Icon: Mail, val: "ablaterasse@gmail.com" },
              ].map(({ Icon, val }, i) => (
                <div key={i} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}>
                  <Icon size={13} color="var(--vert-foret)" strokeWidth={1.5} />
                  <span style={{
                    fontFamily: "var(--font-body)",
                    color: "rgba(255,255,255,0.35)",
                    fontSize: "12px",
                    fontWeight: "300",
                  }}>
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Colonne 2 — Navigation */}
          <div>
            <p style={{
              fontFamily: "var(--font-body)",
              color: "rgba(255,255,255,0.25)",
              fontSize: "10px",
              fontWeight: "600",
              letterSpacing: "4px",
              textTransform: "uppercase",
              marginBottom: "28px",
            }}>
              Navigation
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {navLinks.map((link, i) => (
                <a key={i} href={link.href} style={{
                  fontFamily: "var(--font-body)",
                  color: "rgba(255,255,255,0.4)",
                  fontSize: "13px",
                  fontWeight: "300",
                  textDecoration: "none",
                  letterSpacing: "0.5px",
                  transition: "color 0.3s",
                }}
                onMouseEnter={e => e.currentTarget.style.color = "white"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.4)"}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Colonne 3 — Horaires résumé */}
          <div>
            <p style={{
              fontFamily: "var(--font-body)",
              color: "rgba(255,255,255,0.25)",
              fontSize: "10px",
              fontWeight: "600",
              letterSpacing: "4px",
              textTransform: "uppercase",
              marginBottom: "28px",
            }}>
              Horaires
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { j: "Lun – Sam", h: "08h00 – 21h00" },
                { j: "Dimanche", h: "18h00 – 21h00" },
                { j: "Mercredi", h: "Fermé", ferme: true },
              ].map((h, i) => (
                <div key={i} style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                  paddingBottom: "12px",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}>
                  <span style={{
                    fontFamily: "var(--font-body)",
                    color: "rgba(255,255,255,0.25)",
                    fontSize: "10px",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}>
                    {h.j}
                  </span>
                  <span style={{
                    fontFamily: "var(--font-body)",
                    color: h.ferme ? "rgba(239,68,68,0.6)" : "rgba(255,255,255,0.55)",
                    fontSize: "13px",
                    fontWeight: h.ferme ? "300" : "400",
                  }}>
                    {h.h}
                  </span>
                </div>
              ))}
            </div>

            {/* Réseaux sociaux */}
            <div style={{ marginTop: "32px" }}>
              <p style={{
                fontFamily: "var(--font-body)",
                color: "rgba(255,255,255,0.25)",
                fontSize: "10px",
                fontWeight: "600",
                letterSpacing: "4px",
                textTransform: "uppercase",
                marginBottom: "16px",
              }}>
                Suivez-nous
              </p>
              <div style={{ display: "flex", gap: "10px" }}>
                {[
                  { Icon: Facebook, href: "#" },
                  { Icon: Instagram, href: "#" },
                ].map(({ Icon, href }, i) => (
                  <a key={i} href={href} style={{
                    width: "38px",
                    height: "38px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.35)",
                    textDecoration: "none",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "var(--vert-foret)";
                    e.currentTarget.style.color = "var(--vert-foret)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.color = "rgba(255,255,255,0.35)";
                  }}
                  >
                    <Icon size={15} strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bas du footer — copyright */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: "32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}>
          <p style={{
            fontFamily: "var(--font-body)",
            color: "rgba(255,255,255,0.2)",
            fontSize: "12px",
            fontWeight: "300",
          }}>
            © 2025 La Terrasse Restaurant — Mahajanga, Madagascar. Tous droits réservés.
          </p>

          {/* Bouton retour en haut */}
          <button onClick={scrollTop} style={{
            width: "40px",
            height: "40px",
            border: "1px solid rgba(255,255,255,0.1)",
            background: "transparent",
            color: "rgba(255,255,255,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.3s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = "var(--vert-foret)";
            e.currentTarget.style.color = "var(--vert-foret)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            e.currentTarget.style.color = "rgba(255,255,255,0.3)";
          }}
          >
            <ArrowUp size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}