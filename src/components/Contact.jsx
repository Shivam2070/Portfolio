 import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";
import "./Contact.css";

const FORM_URL = "https://formspree.io/f/mrpqrrkd";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <p className="contact-tag">04 // GET IN TOUCH</p>
        <h2 className="contact-title">CONTACT</h2>
        <p className="contact-sub">
          I'm open to jobs, internships and freelance projects. Send me a
          message and I'll reply as soon as I can.
        </p>

        <div className="contact-grid">
          <div className="contact-info">
            <a href="mailto:youremail@gmail.com" className="info-item">
              <FaEnvelope /> youremail@gmail.com
            </a>
            <a
              href="https://github.com/Shivam2070"
              target="_blank"
              rel="noreferrer"
              className="info-item"
            >
              <FaGithub /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/your-username"
              target="_blank"
              rel="noreferrer"
              className="info-item"
            >
              <FaLinkedinIn /> LinkedIn
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your message"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="form-msg ok">Thanks! Your message was sent.</p>
            )}
            {status === "error" && (
              <p className="form-msg fail">
                Something went wrong. Please try again or email me directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;