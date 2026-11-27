"use client";

import React from "react";
import styles from "./WhatsAppButton.module.css";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "@/lib/site";

const WhatsAppButton = () => {
  return (
    <a
      href={whatsappUrl("Hola, quiero información sobre una pieza a medida.")}
      className={styles.whatsapp_float}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <FaWhatsapp className={styles.whatsapp_icon} />
      <span className={styles.hover_text}>¿Necesitas ayuda?</span>
    </a>
  );
};

export default WhatsAppButton;
