"use client";

import { useState, FormEvent } from "react";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import { siteMetadata } from "@/src/lib/siteMetadata";
import styles from "../../contact/page.module.css";

export default function ContactPageEs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: "success",
          message: "¡Gracias! Tu mensaje ha sido enviado exitosamente.",
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus({
          type: "error",
          message: data.error || "Algo salió mal. Por favor, inténtalo de nuevo.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Error al enviar el mensaje. Por favor, inténtalo más tarde.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1 className={styles.title}>Contáctanos</h1>
            <p className={styles.description}>
              ¿Tienes una pregunta o quieres ponerte en contacto? Nos encantaría saber de ti.
              Envíanos un mensaje y responderemos lo antes posible.
            </p>
          </div>

          <div className={styles.content}>
            <div className={styles.contactInfo}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Ponte en Contacto</h3>
                <p className={styles.infoText}>
                  ¡Estamos aquí para ayudar! Ya sea que tengas una pregunta sobre nuestro contenido,
                  quieras colaborar o solo quieras saludar, no dudes en contactarnos.
                </p>
                <div className={styles.emailInfo}>
                  <strong>Correo:</strong>
                  <a
                    href={`mailto:${siteMetadata.contactEmail}`}
                    className={styles.emailLink}
                  >
                    {siteMetadata.contactEmail}
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.formContainer}>
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.label}>
                    Nombre *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="Tu nombre"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="tu.correo@ejemplo.com"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject" className={styles.label}>
                    Asunto *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="¿De qué se trata?"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.label}>
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className={styles.textarea}
                    placeholder="Tu mensaje..."
                  />
                </div>

                {status.message && (
                  <div
                    className={`${styles.alert} ${
                      status.type === "success" ? styles.alertSuccess : styles.alertError
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.submitButton}
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
