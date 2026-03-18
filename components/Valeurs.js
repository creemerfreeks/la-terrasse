"use client";

import { ChefHat, Armchair, Award } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, fadeIn, staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";

const valeurs = [
  {
    Icon: ChefHat,
    titre: "Gastronomie",
    desc: "Des saveurs raffinées et créatives, inspirées des richesses culinaires de Madagascar et du monde entier.",
  },
  {
    Icon: Armchair,
    titre: "Ambiance",
    desc: "Un cadre chaleureux et élégant où chaque détail est soigneusement pensé pour votre confort et votre plaisir.",
  },
  {
    Icon: Award,
    titre: "Excellence",
    desc: "Un service irréprochable et une attention particulière portée à chaque instant de votre expérience.",
  },
];

export default function Valeurs() {
  return (
    <section style={{
      background: "var(--blanc-casse)",
      padding: "100px 0",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Décoration fond haut */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: "3px",
        background: "linear-gradient(to right, transparent, var(--vert-foret), transparent)",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        {/* En-tête animé */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={fadeUp}
          style={{ textAlign: "center", marginBottom: "72px" }}
        >
          <span style={{
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            fontWeight: "600",
            letterSpacing: "5px",
            textTransform: "uppercase",
            color: "var(--vert-foret)",
          }}>
            Notre Engagement
          </span>

          <h2 style={{
            fontFamily: "var(--font-title)",
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: "300",
            color: "var(--gris-fonce)",
            marginTop: "16px",
            lineHeight: 1.1,
          }}>
            L&apos;Art de Recevoir
          </h2>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            marginTop: "24px",
          }}>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportOptions}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{ width: "40px", height: "1px", background: "var(--vert-foret)", opacity: 0.4, transformOrigin: "right" }}
            />
            <div style={{ width: "5px", height: "5px", background: "var(--vert-foret)", transform: "rotate(45deg)" }} />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportOptions}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{ width: "40px", height: "1px", background: "var(--vert-foret)", opacity: 0.4, transformOrigin: "left" }}
            />
          </div>
        </motion.div>

        {/* Grille 3 colonnes avec stagger */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={staggerContainer}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2px",
            background: "rgba(42,92,69,0.08)",
          }}
        >
          {valeurs.map(({ Icon, titre, desc }, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              style={{
                background: "var(--blanc-casse)",
                padding: "52px 40px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "20px",
                transition: "background 0.3s, transform 0.3s",
                cursor: "default",
                position: "relative",
              }}
              whileHover={{ y: -6, backgroundColor: "#ffffff" }}
            >
              {/* Numéro filigrane */}
              <span style={{
                fontFamily: "var(--font-title)",
                fontSize: "72px",
                fontWeight: "300",
                color: "rgba(42,92,69,0.07)",
                position: "absolute",
                top: "16px",
                right: "24px",
                lineHeight: 1,
                userSelect: "none",
              }}>
                0{i + 1}
              </span>

              {/* Icône */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                style={{
                  width: "52px",
                  height: "52px",
                  border: "1px solid rgba(42,92,69,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={22} color="var(--vert-foret)" strokeWidth={1.5} />
              </motion.div>

              {/* Ligne verte */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "32px" }}
                viewport={viewportOptions}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                style={{ height: "2px", background: "var(--vert-foret)" }}
              />

              {/* Titre */}
              <h3 style={{
                fontFamily: "var(--font-title)",
                fontSize: "28px",
                fontWeight: "400",
                color: "var(--gris-fonce)",
                lineHeight: 1.2,
              }}>
                {titre}
              </h3>

              {/* Description */}
              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                fontWeight: "300",
                color: "var(--gris)",
                lineHeight: 1.8,
              }}>
                {desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Décoration fond bas */}
      <div style={{
        position: "absolute",
        bottom: 0, left: 0, right: 0,
        height: "3px",
        background: "linear-gradient(to right, transparent, var(--vert-foret), transparent)",
        opacity: 0.3,
      }} />
    </section>
  );
}