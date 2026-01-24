"use client";

import { useState, FormEvent } from "react";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import { siteMetadata } from "@/src/lib/siteMetadata";
import styles from "../../contact/page.module.css";

export default function ContactPageAr() {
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
          message: "شكراً لك! تم إرسال رسالتك بنجاح.",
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
          message: data.error || "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "فشل إرسال الرسالة. يرجى المحاولة لاحقاً.",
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
            <h1 className={styles.title}>اتصل بنا</h1>
            <p className={styles.description}>
              هل لديك سؤال أو تريد التواصل معنا؟ نحن نحب أن نسمع منك.
              أرسل لنا رسالة وسنرد في أقرب وقت ممكن.
            </p>
          </div>

          <div className={styles.content}>
            <div className={styles.contactInfo}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>تواصل معنا</h3>
                <p className={styles.infoText}>
                  نحن هنا للمساعدة! سواء كان لديك سؤال حول محتوانا،
                  تريد التعاون، أو فقط تريد أن تقول مرحباً، لا تتردد في التواصل معنا.
                </p>
                <div className={styles.emailInfo}>
                  <strong>البريد الإلكتروني:</strong>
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
                    الاسم *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="اسمك"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>
                    البريد الإلكتروني *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="بريدك@example.com"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject" className={styles.label}>
                    الموضوع *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="ما هذا الموضوع؟"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.label}>
                    الرسالة *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className={styles.textarea}
                    placeholder="رسالتك..."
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
                  {isSubmitting ? "جاري الإرسال..." : "إرسال الرسالة"}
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
