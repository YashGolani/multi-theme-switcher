import React, { useState } from "react";
import styles from "./Contact.module.css";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(
    null
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): boolean => {
    const { name, email, subject, message } = formData;

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      setSubmitStatus("error");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: "📧",
      title: "Email",
      info: "yash.golani@example.com",
    },
    {
      icon: "💼",
      title: "LinkedIn",
      info: "linkedin.com/in/yashgolani",
    },
    {
      icon: "🐙",
      title: "GitHub",
      info: "github.com/yashgolani",
    },
    {
      icon: "📱",
      title: "Phone",
      info: "+91 XXXXX XXXXX",
    },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Contact Me</h1>

      <div className={styles.info}>
        <h2 className={styles.infoTitle}>Get In Touch</h2>
        <div className={styles.infoContent}>
          <p>
            Thank you for checking out the Multi-Theme Switcher application! If
            you have any questions about the implementation, want to discuss the
            technical details, or have feedback about the project, feel free to
            reach out.
          </p>
          <p>
            This contact form demonstrates form handling, validation, and state
            management in React with TypeScript. In a production environment,
            this would integrate with a backend service for actual message
            delivery.
          </p>
        </div>
      </div>

      <div className={styles.contactMethods}>
        {contactMethods.map((method, index) => (
          <div key={index} className={styles.contactMethod}>
            <span className={styles.methodIcon}>{method.icon}</span>
            <div className={styles.methodTitle}>{method.title}</div>
            <div className={styles.methodInfo}>{method.info}</div>
          </div>
        ))}
      </div>

      {submitStatus === "success" && (
        <div className={styles.success}>
          Thank you for your message! I'll get back to you soon.
        </div>
      )}

      {submitStatus === "error" && (
        <div className={styles.error}>
          Please fill in all fields with valid information.
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={styles.input}
            required
            maxLength={100}
            placeholder="Enter your full name"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={styles.input}
            required
            maxLength={254}
            placeholder="Enter your email address"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="subject" className={styles.label}>
            Subject *
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={styles.input}
            required
            maxLength={200}
            placeholder="Enter the subject"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="message" className={styles.label}>
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className={styles.textarea}
            required
            maxLength={1000}
            placeholder="Enter your message"
            rows={5}
          />
        </div>

        <button type="submit" className={styles.button} disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default Contact;
