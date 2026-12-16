"use client";

import { createElement, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub } from "react-icons/fa";
import { FiMapPin, FiMail, FiArrowUpRight } from "react-icons/fi";
import "./Contact.css";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const contactItems = [
  {
    label: "Location",
    value: "Ethiopia",
    Icon: FiMapPin,
  },
  {
    label: "Email",
    value: "Send a message through the contact form",
    Icon: FiMail,
    href: "#contact-form",
  },
];

const Contact = () => {
  const form = useRef(null);
  const isSubmitting = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleInputChange = (event) => {
    const { name } = event.target;
    setErrors((currentErrors) => {
      if (!currentErrors[name]) return currentErrors;
      const nextErrors = { ...currentErrors };
      delete nextErrors[name];
      return nextErrors;
    });
    setStatus({ type: "", message: "" });
  };

  const sendEmail = async (event) => {
    event.preventDefault();
    if (isSubmitting.current) return;

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const values = {
      user_name: String(formData.get("user_name") || "").trim(),
      user_email: String(formData.get("user_email") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };
    const nextErrors = {};

    if (!values.user_name) nextErrors.user_name = "Enter your full name.";
    if (!values.user_email) {
      nextErrors.user_email = "Enter your email address.";
    } else if (!emailPattern.test(values.user_email)) {
      nextErrors.user_email = "Enter a valid email address.";
    }
    if (!values.subject) nextErrors.subject = "Enter a subject.";
    if (!values.message) nextErrors.message = "Enter a message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Please check the highlighted fields and try again.",
      });
      return;
    }

    isSubmitting.current = true;
    setSubmitting(true);
    setStatus({ type: "pending", message: "Sending your message…" });

    try {
      await emailjs.sendForm(
        "service_w0x06ll",
        "template_38x3tgi",
        form.current,
        "T033iB4ISh_0kqBl7"
      );
      setStatus({
        type: "success",
        message: "Your message was sent successfully. Thank you for reaching out.",
      });
      formElement.reset();
    } catch {
      setStatus({
        type: "error",
        message: "Your message could not be sent right now. Please try again later.",
      });
    } finally {
      isSubmitting.current = false;
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-shell">
        <header className="contact-heading">
          <span className="contact-kicker">GET IN TOUCH</span>
          <h2>Let&apos;s Work Together</h2>
          <p>
            Have a project in mind, looking for a developer, or interested in
            collaborating? I&apos;d love to hear from you.
          </p>
        </header>

        <div className="contact-layout">
          <div className="contact-copy">
            <h3>Let&apos;s Connect</h3>
            <p className="contact-invitation">
              I&apos;m open to thoughtful conversations about opportunities,
              projects, and collaboration. Choose a contact option or send a
              message using the form.
            </p>

            <div className="contact-details" aria-label="Contact information">
              {contactItems.map(({ label, value, Icon, href }) => {
                const content = (
                  <>
                    <span className="contact-detail-icon">
                      {createElement(Icon, { "aria-hidden": true })}
                    </span>
                    <span className="contact-detail-copy">
                      <strong>{label}</strong>
                      <span>{value}</span>
                    </span>
                    {href && <FiArrowUpRight className="contact-detail-arrow" aria-hidden="true" />}
                  </>
                );

                return href ? (
                  <a className="contact-detail-card" href={href} key={label}>
                    {content}
                  </a>
                ) : (
                  <div className="contact-detail-card" key={label}>
                    {content}
                  </div>
                );
              })}
            </div>

            <a
              className="contact-social-link"
              href="https://github.com/ashikurahmed380-bot"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Abdrshikur Ahmed on GitHub (opens in a new tab)"
            >
              <FaGithub aria-hidden="true" />
              <span>Find me on GitHub</span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="contact-form-wrap">
            <div className="contact-form-heading">
              <h3>Send a message</h3>
              <p>Fields marked with * are required.</p>
            </div>

            <form
              id="contact-form"
              ref={form}
              onSubmit={sendEmail}
              noValidate
              aria-busy={submitting}
            >
              <div className="contact-field">
                <label htmlFor="contact-name">Full Name <span>*</span></label>
                <input
                  id="contact-name"
                  type="text"
                  name="user_name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  aria-invalid={Boolean(errors.user_name)}
                  aria-describedby={errors.user_name ? "contact-name-error" : undefined}
                  onChange={handleInputChange}
                />
                {errors.user_name && <span className="contact-error" id="contact-name-error" role="alert">{errors.user_name}</span>}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address <span>*</span></label>
                <input
                  id="contact-email"
                  type="email"
                  name="user_email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  aria-invalid={Boolean(errors.user_email)}
                  aria-describedby={errors.user_email ? "contact-email-error" : undefined}
                  onChange={handleInputChange}
                />
                {errors.user_email && <span className="contact-error" id="contact-email-error" role="alert">{errors.user_email}</span>}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject <span>*</span></label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What would you like to discuss?"
                  required
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  onChange={handleInputChange}
                />
                {errors.subject && <span className="contact-error" id="contact-subject-error" role="alert">{errors.subject}</span>}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Message <span>*</span></label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me a little about your project or opportunity"
                  rows="5"
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  onChange={handleInputChange}
                />
                {errors.message && <span className="contact-error" id="contact-message-error" role="alert">{errors.message}</span>}
              </div>

              <button type="submit" disabled={submitting}>
                {submitting ? "Sending…" : "Send Message"}
                {!submitting && <FiArrowUpRight aria-hidden="true" />}
              </button>

              <p
                className={`contact-status contact-status-${status.type}`}
                role={status.type === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                {status.message}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
