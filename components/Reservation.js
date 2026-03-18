"use client";

import Image from "next/image";
import { useState } from "react";
import { User, Phone, Calendar, Clock, Users, MessageSquare, CheckCircle } from "lucide-react";

export default function Reservation() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    nom: "", telephone: "", date: "", heure: "", personnes: "", message: ""
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="reservation" style={{
      position: "relative",
      minHeight: "700px",
      display: "flex",
      alignItems: "stretch",
    }}>
      {/* Colonne gauche — Image */}
      <div style={{
        flex: "1",
        position: "relative",
        minHeight: "500px",
        display: "none",
      }} className="col-image">
        <Image
          src="/images/romtable.jpg"
          alt="Réservation La Terrasse"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, transparent 60%, var(--vert-fonce))",
        }} />

        {/* Infos overlay */}
        <div style={{
          position: "absolute",
          bottom: "48px",
          left: "40px",
          right: "40px",
        }}>
          <p style={{
            fontFamily: "var(--font-title)",
            color: "white",
            fontSize: "32px",
            fontWeight: "300",
            fontStyle: "italic",
            lineHeight: 1.3,
          }}>
            &ldquo;Une table pour un moment inoubliable&rdquo;
          </p>
          <div style={{
            width: "40px",
            height: "2px",
            background: "white",
            opacity: 0.4,
            marginTop: "20px",
          }} />
        </div>
      </div>

      {/* Colonne droite — Formulaire */}
      <div style={{
        flex: "1",
        background: "var(--vert-fonce)",
        padding: "80px 60px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        minWidth: "min(100%, 600px)",
      }}>

        {/* En-tête */}
        <div style={{ marginBottom: "48px" }}>
          <span style={{
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            fontWeight: "600",
            letterSpacing: "5px",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.45)",
          }}>
            Table pour ce soir ?
          </span>
          <h2 style={{
            fontFamily: "var(--font-title)",
            fontSize: "clamp(32px, 4vw, 48px)",
            fontWeight: "300",
            color: "white",
            marginTop: "12px",
            lineHeight: 1.1,
          }}>
            Réservez votre Table
          </h2>
          <div style={{
            width: "40px",
            height: "2px",
            background: "rgba(255,255,255,0.25)",
            marginTop: "20px",
          }} />
        </div>

        {/* Succès */}
        {sent ? (
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "20px",
            padding: "60px 0",
            textAlign: "center",
          }}>
            <CheckCircle size={56} color="white" strokeWidth={1} />
            <h3 style={{
              fontFamily: "var(--font-title)",
              color: "white",
              fontSize: "32px",
              fontWeight: "300",
            }}>
              Réservation envoyée !
            </h3>
            <p style={{
              fontFamily: "var(--font-body)",
              color: "rgba(255,255,255,0.6)",
              fontSize: "14px",
              lineHeight: 1.7,
              maxWidth: "360px",
            }}>
              Nous vous confirmerons votre table dans les plus brefs délais. À très bientôt à La Terrasse !
            </p>
            <button onClick={() => setSent(false)} style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              fontWeight: "500",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.6)",
              background: "none",
              border: "1px solid rgba(255,255,255,0.2)",
              padding: "12px 24px",
              cursor: "pointer",
              marginTop: "8px",
              transition: "all 0.3s",
            }}>
              Nouvelle réservation
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

            {/* Ligne 1 — Nom + Téléphone */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {/* Nom */}
              <div style={{ position: "relative" }}>
                <User size={14} strokeWidth={1.5} style={{
                  position: "absolute",
                  left: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "rgba(255,255,255,0.3)",
                  pointerEvents: "none",
                }} />
                <input
                  type="text"
                  name="nom"
                  placeholder="Votre nom"
                  required
                  value={form.nom}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderBottom: "1px solid rgba(255,255,255,0.3)",
                    color: "white",
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    padding: "14px 14px 14px 40px",
                    outline: "none",
                    transition: "border-color 0.3s",
                  }}
                  onFocus={e => e.target.style.borderBottomColor = "white"}
                  onBlur={e => e.target.style.borderBottomColor = "rgba(255,255,255,0.3)"}
                />
              </div>

              {/* Téléphone */}
              <div style={{ position: "relative" }}>
                <Phone size={14} strokeWidth={1.5} style={{
                  position: "absolute",
                  left: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "rgba(255,255,255,0.3)",
                  pointerEvents: "none",
                }} />
                <input
                  type="tel"
                  name="telephone"
                  placeholder="Téléphone"
                  required
                  value={form.telephone}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderBottom: "1px solid rgba(255,255,255,0.3)",
                    color: "white",
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    padding: "14px 14px 14px 40px",
                    outline: "none",
                    transition: "border-color 0.3s",
                  }}
                  onFocus={e => e.target.style.borderBottomColor = "white"}
                  onBlur={e => e.target.style.borderBottomColor = "rgba(255,255,255,0.3)"}
                />
              </div>
            </div>

            {/* Ligne 2 — Date + Heure */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {/* Date */}
              <div style={{ position: "relative" }}>
                <Calendar size={14} strokeWidth={1.5} style={{
                  position: "absolute",
                  left: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "rgba(255,255,255,0.3)",
                  pointerEvents: "none",
                }} />
                <input
                  type="date"
                  name="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderBottom: "1px solid rgba(255,255,255,0.3)",
                    color: "white",
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    padding: "14px 14px 14px 40px",
                    outline: "none",
                    colorScheme: "dark",
                    transition: "border-color 0.3s",
                  }}
                  onFocus={e => e.target.style.borderBottomColor = "white"}
                  onBlur={e => e.target.style.borderBottomColor = "rgba(255,255,255,0.3)"}
                />
              </div>

              {/* Heure */}
              <div style={{ position: "relative" }}>
                <Clock size={14} strokeWidth={1.5} style={{
                  position: "absolute",
                  left: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "rgba(255,255,255,0.3)",
                  pointerEvents: "none",
                }} />
                <select
                  name="heure"
                  required
                  value={form.heure}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    background: "rgba(30,68,51,0.95)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderBottom: "1px solid rgba(255,255,255,0.3)",
                    color: form.heure ? "white" : "rgba(255,255,255,0.4)",
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    padding: "14px 14px 14px 40px",
                    outline: "none",
                    cursor: "pointer",
                    appearance: "none",
                  }}
                >
                  <option value="" disabled>Choisir l&apos;heure</option>
                  {["08:00","09:00","10:00","11:00","12:00","13:00","14:00","18:00","19:00","20:00","21:00"].map(h => (
                    <option key={h} value={h}>{h.replace(":", "h")}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Nombre de personnes */}
            <div style={{ position: "relative" }}>
              <Users size={14} strokeWidth={1.5} style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "rgba(255,255,255,0.3)",
                pointerEvents: "none",
              }} />
              <select
                name="personnes"
                required
                value={form.personnes}
                onChange={handleChange}
                style={{
                  width: "100%",
                  background: "rgba(30,68,51,0.95)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderBottom: "1px solid rgba(255,255,255,0.3)",
                  color: form.personnes ? "white" : "rgba(255,255,255,0.4)",
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  padding: "14px 14px 14px 40px",
                  outline: "none",
                  cursor: "pointer",
                  appearance: "none",
                }}
              >
                <option value="" disabled>Nombre de personnes</option>
                {[1,2,3,4,5,6,7,8].map(n => (
                  <option key={n} value={n}>{n} personne{n > 1 ? "s" : ""}</option>
                ))}
                <option value="9+">9+ personnes (groupe)</option>
              </select>
            </div>

            {/* Message */}
            <div style={{ position: "relative" }}>
              <MessageSquare size={14} strokeWidth={1.5} style={{
                position: "absolute",
                left: "14px",
                top: "18px",
                color: "rgba(255,255,255,0.3)",
                pointerEvents: "none",
              }} />
              <textarea
                name="message"
                placeholder="Occasion spéciale, allergies, demandes particulières..."
                rows={3}
                value={form.message}
                onChange={handleChange}
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderBottom: "1px solid rgba(255,255,255,0.3)",
                  color: "white",
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  padding: "14px 14px 14px 40px",
                  outline: "none",
                  resize: "none",
                  transition: "border-color 0.3s",
                }}
                onFocus={e => e.target.style.borderBottomColor = "white"}
                onBlur={e => e.target.style.borderBottomColor = "rgba(255,255,255,0.3)"}
              />
            </div>

            {/* Bouton soumettre */}
            <button type="submit" style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              background: "white",
              color: "var(--vert-fonce)",
              fontFamily: "var(--font-body)",
              fontWeight: "600",
              fontSize: "11px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              padding: "18px 40px",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s",
              marginTop: "8px",
              alignSelf: "flex-start",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.85)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <CheckCircle size={15} strokeWidth={2} />
              Confirmer ma Réservation
            </button>
          </form>
        )}
      </div>

      <style>{`
        @media (min-width: 900px) {
          .col-image { display: block !important; }
        }
      `}</style>
    </section>
  );
}