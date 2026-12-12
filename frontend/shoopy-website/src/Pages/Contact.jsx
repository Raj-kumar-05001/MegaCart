import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShoppingBag,
} from "lucide-react";
import "./CSS/Contact.css";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", order: "", message: "" });
  const [notice, setNotice] = useState("");

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setNotice("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(form.order ? `Help with order ${form.order}` : "Message from MegaCart");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n${form.order ? `Order number: ${form.order}\n` : ""}\n${form.message}`,
    );
    window.location.href = `mailto:support@example.com?subject=${subject}&body=${body}`;
    setNotice("Your email app should open with your message ready to send.");
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-eyebrow"><MessageCircle size={15} /> WE'RE HERE TO HELP</span>
          <h1>Let’s talk about <span>what you need.</span></h1>
          <p>Questions about an order, a product, or your account? Send us a message and we’ll be glad to help.</p>
          <a className="contact-hero-email" href="mailto:support@example.com">
            <Mail size={17} /> support@example.com <ArrowRight size={16} />
          </a>
        </div>
        <div className="contact-hero-art" aria-hidden="true">
          <div className="contact-art-circle"><ShoppingBag size={72} strokeWidth={1.3} /></div>
          <span className="contact-art-star star-a">✦</span>
          <span className="contact-art-star star-b">✳</span>
          <div className="contact-art-note"><span>Need a hand?</span><strong>We’re listening.</strong></div>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-info-column">
          <div className="contact-section-heading">
            <span className="contact-section-kicker">GET IN TOUCH</span>
            <h2>We’re one message away.</h2>
            <p>Choose the way that works best for you. Our team is happy to point you in the right direction.</p>
          </div>

          <div className="contact-info-cards">
            <a className="contact-info-card" href="mailto:support@example.com">
              <span className="contact-info-icon"><Mail size={20} /></span>
              <span className="contact-info-copy"><strong>Email us</strong><small>For orders and general questions</small><b>support@example.com</b></span>
              <ArrowRight className="contact-info-arrow" size={17} />
            </a>
            <a className="contact-info-card" href="tel:+919876543210">
              <span className="contact-info-icon"><Phone size={20} /></span>
              <span className="contact-info-copy"><strong>Call our team</strong><small>Speak with customer support</small><b>+91 98765 43210</b></span>
              <ArrowRight className="contact-info-arrow" size={17} />
            </a>
            <div className="contact-info-card contact-location-card">
              <span className="contact-info-icon"><MapPin size={20} /></span>
              <span className="contact-info-copy"><strong>Find us</strong><small>We’re based in</small><b>Lucknow, India</b></span>
            </div>
          </div>

          <div className="contact-response-note">
            <Clock3 size={19} />
            <p><strong>We’re ready to help.</strong><br />Send us your question and include your order number if it’s about a purchase.</p>
          </div>
        </div>

        <section className="contact-form-card" aria-labelledby="contact-form-title">
          <div className="contact-form-heading">
            <span className="contact-form-icon"><Send size={19} /></span>
            <div>
              <h2 id="contact-form-title">Send us a message</h2>
              <p>Fill out the form and we’ll help you get started.</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <label>
                Your name
                <input name="name" type="text" autoComplete="name" placeholder="e.g. Alex Morgan" value={form.name} onChange={handleChange} required />
              </label>
              <label>
                Email address
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
              </label>
            </div>
            <label>
              Order number <span className="contact-optional">(optional)</span>
              <input name="order" type="text" placeholder="e.g. MC-1024" value={form.order} onChange={handleChange} />
            </label>
            <label>
              How can we help?
              <textarea name="message" rows="5" placeholder="Tell us a little about what you need…" value={form.message} onChange={handleChange} required />
            </label>
            <button className="contact-submit" type="submit">Prepare email <ArrowRight size={17} /></button>
            <p className="contact-form-hint" aria-live="polite">{notice || "Submitting opens your email app so you can send your message."}</p>
          </form>
        </section>
      </section>

      <section className="contact-bottom-cta">
        <div className="contact-bottom-icon"><ShoppingBag size={22} /></div>
        <div><h2>Ready to keep browsing?</h2><p>Explore the latest finds from MegaCart.</p></div>
        <Link to="/products">Shop products <ArrowRight size={17} /></Link>
      </section>
    </main>
  );
};

export default Contact;
