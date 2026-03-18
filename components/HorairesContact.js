"use client";

import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, fadeLeft, fadeRight, staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";

const horaires = [
  { jour: "Lundi", heures: "08h00 – 21h00", ferme: false },
  { jour: "Mardi", heures: "08h00 – 21h00", ferme: false },
  { jour: "Mercredi", heures: "Fermé", ferme: true },
  { jour: "Jeudi", heures: "08h00 – 21h00", ferme: false },
  { jour: "Vendredi", heures: "08h00 – 21h00", ferme: false },
  { jour: "Samedi", heures: "08h00 – 21h00", ferme: false },
  { jour: "Dimanche", heures: "18h00 – 21h00", ferme: false },
];

const contacts = [
  { Icon: MapPin, label: "Adresse", value: "4 Rue de Serbie, Mahajanga, Madagascar", href: "https://maps.google.com" },
  { Icon: Phone, label: "Téléphone", value: "+261 38 548 1107", href: "tel:+261385481107" },
  { Icon: Mail, label: "Email", value: "ablaterasse@gmail.com", href: "mailto:ablaterasse@gmail.com" },
];

export default function HorairesContact() {
  return (
    <section id="contact" style={{
      background: "var(--blanc-casse)",
      padding: "100px 0 0",
      position: "relative",
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        {/* En-tête */}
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
            Nous Rejoindre
          </span>
          <h2 style={{
            fontFamily: "var(--font-title)",
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: "300",
            color: "var(--gris-fonce)",
            marginTop: "12px",
            lineHeight: 1.1,
          }}>
            Horaires & Contact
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

        {/* Grille 2 colonnes */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "80px",
          marginBottom: "80px",
        }}>

          {/* Horaires */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={fadeLeft}
          >
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "36px",
            }}>
              <Clock size={18} color="var(--vert-foret)" strokeWidth={1.5} />
              <span style={{
                fontFamily: "var(--font-body)",
                fontSize: "11px",
                fontWeight: "600",
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "var(--vert-foret)",
              }}>
                Nos Horaires
              </span>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
              variants={staggerContainer}
              style={{ display: "flex", flexDirection: "column" }}
            >
              {horaires.map((h, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px 0",
                    borderBottom: "1px solid rgba(0,0,0,0.06)",
                    opacity: h.ferme ? 0.45 : 1,
                  }}
                >
                  <span style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    fontWeight: "500",
                    color: "var(--gris-fonce)",
                  }}>
                    {h.jour}
                  </span>
                  <span style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    fontWeight: h.ferme ? "400" : "600",
                    color: h.ferme ? "#ef4444" : "var(--vert-foret)",
                  }}>
                    {h.heures}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={fadeRight}
          >
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "36px",
            }}>
              <MapPin size={18} color="var(--vert-foret)" strokeWidth={1.5} />
              <span style={{
                fontFamily: "var(--font-body)",
                fontSize: "11px",
                fontWeight: "600",
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "var(--vert-foret)",
              }}>
                Nous Trouver
              </span>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
              variants={staggerContainer}
              style={{ display: "flex", flexDirection: "column", gap: "28px", marginBottom: "48px" }}
            >
              {contacts.map(({ Icon, label, value, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={staggerItem}
                  whileHover={{ x: 6 }}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "20px",
                    textDecoration: "none",
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1, borderColor: "var(--vert-foret)" }}
                    style={{
                      width: "44px",
                      height: "44px",
                      border: "1px solid rgba(42,92,69,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={17} color="var(--vert-foret)" strokeWidth={1.5} />
                  </motion.div>
                  <div>
                    <p style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "10px",
                      fontWeight: "600",
                      letterSpacing: "3px",
                      textTransform: "uppercase",
                      color: "var(--gris)",
                      marginBottom: "4px",
                    }}>
                      {label}
                    </p>
                    <p style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "14px",
                      color: "var(--gris-fonce)",
                      lineHeight: 1.5,
                    }}>
                      {value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Réseaux sociaux */}
            <div>
              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "10px",
                fontWeight: "600",
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: "var(--gris)",
                marginBottom: "16px",
              }}>
                Suivez-nous
              </p>
              <div style={{ display: "flex", gap: "12px" }}>
                {[Facebook, Instagram].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.1, borderColor: "var(--vert-foret)", color: "var(--vert-foret)" }}
                    style={{
                      width: "44px",
                      height: "44px",
                      border: "1px solid rgba(42,92,69,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--vert-foret)",
                      textDecoration: "none",
                    }}
                  >
                    <Icon size={17} strokeWidth={1.5} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Google Maps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOptions}
          transition={{ duration: 0.8 }}
          style={{
            width: "100%",
            height: "360px",
            overflow: "hidden",
            marginBottom: "100px",
          }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.8!2d46.3167!3d-15.7167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDQzJzAwLjAiUyA0NsKwMTknMDAuMCJF!5e0!3m2!1sfr!2smg!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(30%) contrast(1.1)" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="La Terrasse Restaurant - Mahajanga"
          />
        </motion.div>
      </div>
    </section>
  );
}