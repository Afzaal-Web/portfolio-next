import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiMapPin,
  FiSend,
  FiPhone,
  FiClock,
  FiShare2,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";
import { personalInfo } from "../../data/personal";
import SectionHeading from "../common/SectionHeading";
import { fadeUp, fadeLeft, fadeRight } from "../../utils/animations";

const initialForm = { name: "", email: "", subject: "", message: "" };

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!form.subject.trim()) newErrors.subject = "Subject is required";
    if (!form.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setForm(initialForm);
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        alert(result.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      alert("Failed to send message.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Contact"
          title="Let's Work Together"
          subtitle="Have a project idea, freelance opportunity, or collaboration request? Let's connect."
        />

        <div className="row g-4">
          <div className="col-lg-5">
            <motion.div
              className="contact-info-card glass-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeLeft}
            >
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <FiMail />
                </div>
                <div className="contact-info-text">
                  <h5>Email</h5>
                  <a href={`mailto:${personalInfo.email}`}>
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <FiMapPin />
                </div>
                <div className="contact-info-text">
                  <h5>Location</h5>
                  <p>{personalInfo.location}</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <FiPhone />
                </div>
                <div className="contact-info-text">
                  <h5>Phone</h5>
                  <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <FiClock />
                </div>
                <div className="contact-info-text">
                  <h5>Availability</h5>
                  <p>{personalInfo.availability}</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-text">
                  <div className="contact-social-links">
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="GitHub"
                    >
                      <FiGithub />
                    </a>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="LinkedIn"
                    >
                      <FiLinkedin />
                    </a>
                    <a href={`mailto:${personalInfo.email}`} title="Email">
                      <FiMail />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="col-lg-7">
            <motion.div
              className="contact-form-card glass-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeRight}
            >
              {submitted && (
                <div className="form-success">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-group-custom">
                      <label htmlFor="name">Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className={`form-control-custom ${errors.name ? "error" : ""}`}
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <div className="form-error">{errors.name}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group-custom">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className={`form-control-custom ${errors.email ? "error" : ""}`}
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                      />
                      {errors.email && (
                        <div className="form-error">{errors.email}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-group-custom">
                      <label htmlFor="subject">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        className={`form-control-custom ${errors.subject ? "error" : ""}`}
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Project inquiry"
                      />
                      {errors.subject && (
                        <div className="form-error">{errors.subject}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-group-custom">
                      <label htmlFor="message">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        className={`form-control-custom ${errors.message ? "error" : ""}`}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project..."
                      />
                      {errors.message && (
                        <div className="form-error">{errors.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn-primary-custom"
                      disabled={sending}
                    >
                      <FiSend /> {sending ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
