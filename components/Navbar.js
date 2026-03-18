"use client";

import { useState, useEffect } from "react";
import { UtensilsCrossed, Menu, X } from "lucide-react";

const links = [
  { label: "Accueil", href: "#" },
  { label: "Menu", href: "#menu" },
  { label: "Galerie", href: "#galerie" },
  { label: "À Propos", href: "#histoire" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed",
      top: 0, left: 0, right: 0,
      zIndex: 100,
      transition: "all 0.4s ease",
      padding: scrolled ? "14px 0" : "24px 0",
      background: scrolled
        ? "rgba(15,15,15,0.96)"
        : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(201,168,76,0.12)" : "none",
    }}>
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "0 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>

        {/* Logo */}
        <a href="#" style={{ textDecoration: "none" }}>
          <div style={{
            fontFamily: "var(--font-title)",
            color: "white",
            fontSize: "22px",
            fontWeight: "600",
            letterSpacing: "3px",
            textTransform: "uppercase",
            lineHeight: 1,
          }}>
            La Terrasse
          </div>
          <div style={{
            fontFamily: "var(--font-body)",
            color: "var(--or)",
            fontSize: "9px",
            letterSpacing: "5px",
            textTransform: "uppercase",
            marginTop: "3px",
          }}>
            Restaurant · Mahajanga
          </div>
        </a>

        {/* Links desktop */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "36px",
        }} className="hidden-mobile">
          {links.map(link => (
            <a key={link.href} href={link.href} style={{
              fontFamily: "var(--font-body)",
              color: "rgba(255,255,255,0.75)",
              fontSize: "11px",
              fontWeight: "500",
              letterSpacing: "2px",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "color 0.3s",
              position: "relative",
              paddingBottom: "4px",
            }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--or)"}
            onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.75)"}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a href="#reservation" className="btn-gold hidden-mobile" style={{ padding: "12px 24px", fontSize: "11px" }}>
          <UtensilsCrossed size={13} strokeWidth={2} />
          Réserver
        </a>

        {/* Hamburger mobile */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "white",
            cursor: "pointer",
          }}
          className="show-mobile"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <div style={{
          background: "rgba(15,15,15,0.98)",
          backdropFilter: "blur(20px)",
          padding: "24px 40px",
          borderTop: "1px solid rgba(201,168,76,0.1)",
          animation: "slideDown 0.3s ease forwards",
        }}>
          {links.map(link => (
            <a key={link.href} href={link.href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                fontFamily: "var(--font-body)",
                color: "rgba(255,255,255,0.8)",
                fontSize: "13px",
                fontWeight: "500",
                letterSpacing: "2px",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "14px 0",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                transition: "color 0.3s",
              }}
            >
              {link.label}
            </a>
          ))}
          <a href="#reservation" className="btn-gold" style={{ marginTop: "20px", justifyContent: "center" }}>
            Réserver une table
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
