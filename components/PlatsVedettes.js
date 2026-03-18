"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, fadeLeft, fadeRight, staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";

const plats = [
  {
    image: "/images/plat1.jpg",
    categorie: "Entrée",
    nom: "Crevettes en Tempura",
    desc: "Crevettes fraîches enrobées d'une pâte légère et croustillante, servies avec sauce verte maison, salade fraîche et carottes râpées.",
  },
  {
    image: "/images/plat2.jpg",
    categorie: "Entrée",
    nom: "Calamars Frits",
    desc: "Anneaux de calamars dorés à la perfection, accompagnés d'une sauce crémeuse au poivre, citron vert et légumes frais de saison.",
  },
  {
    image: "/images/plat3.jpg",
    categorie: "Entrée",
    nom: "Carpaccio de Thon",
    desc: "Fines tranches de thon frais mariné disposées en rosace élégante, citron jaune, baies roses et huile d'olive premium.",
  },
  {
    image: "/images/plat4.jpg",
    categorie: "Plat Principal",
    nom: "Poulet Grillé Maison",
    desc: "Poulet fermier grillé à la braise, servi avec un dôme de riz safrané doré et une saucière de sauce au poivre vert maison.",
  },
];

export default function PlatsVedettes() {
  return (
    <section id="menu" style={{
      background: "var(--blanc)",
      padding: "100px 0",
      position: "relative",
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        {/* En-tête */}
        <div style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "64px",
          flexWrap: "wrap",
          gap: "24px",
        }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={fadeLeft}
          >
            <span style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              fontWeight: "600",
              letterSpacing: "5px",
              textTransform: "uppercase",
              color: "var(--vert-foret)",
            }}>
              Notre Carte
            </span>
            <h2 style={{
              fontFamily: "var(--font-title)",
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: "300",
              color: "var(--gris-fonce)",
              marginTop: "12px",
              lineHeight: 1.1,
            }}>
              Nos Spécialités
            </h2>
          </motion.div>

          <motion.a
            href="#"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={fadeRight}
            whileHover={{ x: 6 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              fontWeight: "500",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "var(--vert-foret)",
              textDecoration: "none",
              borderBottom: "1px solid var(--vert-foret)",
              paddingBottom: "4px",
            }}
          >
            Menu Complet
            <ArrowRight size={14} strokeWidth={1.5} />
          </motion.a>
        </div>

        {/* Grille plats avec stagger */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={staggerContainer}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
          }}
        >
          {plats.map((plat, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4 }}
              style={{
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
              }}
            >
              {/* Image */}
              <div style={{
                position: "relative",
                height: "280px",
                overflow: "hidden",
                background: "#f0f0f0",
              }}>
                <motion.div
                  whileHover={{ scale: 1.07 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                  style={{ position: "absolute", inset: 0 }}
                >
                  <Image
                    src={plat.image}
                    alt={plat.nom}
                    fill
                    style={{ objectFit: "cover", objectPosition: "center" }}
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </motion.div>

                {/* Badge catégorie */}
                <div style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  background: "var(--vert-foret)",
                  color: "white",
                  fontFamily: "var(--font-body)",
                  fontSize: "9px",
                  fontWeight: "600",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  padding: "6px 14px",
                  zIndex: 2,
                }}>
                  {plat.categorie}
                </div>
              </div>

              {/* Contenu texte */}
              <div style={{
                padding: "28px 0 0",
                borderTop: "2px solid var(--gris-clair)",
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "32px" }}
                  viewport={viewportOptions}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
                  style={{ height: "2px", background: "var(--vert-foret)" }}
                />

                <h3 style={{
                  fontFamily: "var(--font-title)",
                  fontSize: "24px",
                  fontWeight: "400",
                  color: "var(--gris-fonce)",
                  lineHeight: 1.2,
                }}>
                  {plat.nom}
                </h3>

                <p style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  fontWeight: "300",
                  color: "var(--gris)",
                  lineHeight: 1.8,
                }}>
                  {plat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}