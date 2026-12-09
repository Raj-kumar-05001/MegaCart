
import React from "react";
import {
  ShoppingBag,
  Target,
  Eye,
  Heart,
  ShieldCheck,
  Truck,
  Headphones,
  Award,
  Users,
  PackageCheck,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import "./CSS/About.css";

const About = () => {
  const features = [
    {
      icon: <ShieldCheck />,
      title: "Secure Shopping",
      description: "Your personal information and payments are always protected."
    },
    {
      icon: <Truck />,
      title: "Fast Delivery",
      description: "We work to deliver your favorite products right to your doorstep."
    },
    {
      icon: <Headphones />,
      title: "Customer Support",
      description: "Our support team is always ready to help you with your queries."
    },
    {
      icon: <Award />,
      title: "Quality Products",
      description: "We focus on providing reliable and quality products."
    }
  ];

  const values = [
    "Customer satisfaction comes first",
    "Quality products at fair prices",
    "Simple and secure shopping",
    "Building trust through transparency"
  ];

  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">ABOUT MEGACART</span>
          <h1>
            Making Online Shopping
            <span> Simple & Better</span>
          </h1>
          <p>
            Welcome to MegaCart! We believe shopping should be simple,
            convenient, and enjoyable. Our goal is to bring quality
            products and a smooth shopping experience together in one place.
          </p>
          <a href="/product" className="about-primary-btn">
            Explore Products <ArrowRight size={18} />
          </a>
        </div>

        <div className="about-hero-visual">
          <div className="about-image-circle">
            <ShoppingBag size={100} strokeWidth={1.3} />
          </div>
          <div className="about-floating-card">
            <div className="about-floating-icon">
              <CheckCircle size={22} />
            </div>
            <div>
              <strong>Shopping Made Easy</strong>
              <span>Your happiness matters!</span>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="about-intro">
        <div className="about-intro-heading">
          <span className="about-tag">WHO WE ARE</span>
          <h2>Welcome to <span>MegaCart</span></h2>
        </div>

        <div className="about-intro-content">
          <p>
            MegaCart is an online shopping platform designed to make
            everyday shopping easier and more convenient. We bring
            different products together so customers can explore and
            find what they need without unnecessary hassle.
          </p>
          <p>
            We focus on creating a user-friendly experience where
            customers can browse products, discover new items, and
            enjoy a simple shopping journey. Your trust and satisfaction
            inspire us to keep improving.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-purpose">
        <div className="about-purpose-card">
          <div className="about-purpose-icon">
            <Target size={30} />
          </div>
          <span>OUR MISSION</span>
          <h3>Making Shopping Accessible to Everyone</h3>
          <p>
            Our mission is to provide a convenient and reliable online
            shopping experience with quality products, fair prices,
            and customer-focused service.
          </p>
        </div>

        <div className="about-purpose-card vision-card">
          <div className="about-purpose-icon">
            <Eye size={30} />
          </div>
          <span>OUR VISION</span>
          <h3>Building a Better Shopping Experience</h3>
          <p>
            We aim to become a trusted shopping destination by
            continuously improving our services and making online
            shopping easier for everyone.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-features">
        <div className="about-section-heading">
          <span className="about-tag">WHY MEGACART</span>
          <h2>Why Choose Us?</h2>
          <p>
            We focus on the things that make your shopping experience
            better, safer, and more convenient.
          </p>
        </div>

        <div className="about-features-grid">
          {features.map((feature, index) => (
            <div className="about-feature-card" key={index}>
              <div className="about-feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Values */}
      <section className="about-values">
        <div className="about-values-content">
          <span className="about-tag">WHAT WE BELIEVE</span>
          <h2>Our Values Make Us Different</h2>
          <p>
            At MegaCart, our values guide everything we do.
            We believe that a great shopping experience starts
            with understanding and caring about our customers.
          </p>

          <div className="about-values-list">
            {values.map((value, index) => (
              <div className="about-value-item" key={index}>
                <CheckCircle size={19} />
                <span>{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-values-visual">
          <div className="about-values-main-icon">
            <Heart size={65} />
          </div>
          <h3>Customer First</h3>
          <p>Your satisfaction is at the heart of everything we do.</p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="about-cta">
        <div>
          <span>LET'S SHOP TOGETHER</span>
          <h2>Discover Something You'll Love!</h2>
          <p>
            Explore our collection and enjoy a simple shopping experience
            with MegaCart.
          </p>
        </div>

        <a href="/product" className="about-cta-btn">
          Start Shopping <ArrowRight size={18} />
        </a>
      </section>

    </div>
  );
};

export default About;
