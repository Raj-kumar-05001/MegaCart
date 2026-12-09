import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowRight, ChevronLeft, ChevronRight, PackageOpen, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import "./CSS/Home.css";

const bannerSlides = [
  {
    eyebrow: "A little something for you",
    title: "Find your next favourite.",
    description: "Thoughtful picks, everyday essentials, and good finds all in one place.",
  },
  {
    eyebrow: "Good finds, all in one place",
    title: "Make every day feel special.",
    description: "Explore the latest additions to our collection and find something you’ll love.",
  },
  {
    eyebrow: "Your next great find awaits",
    title: "Shop the things you love.",
    description: "Browse our collection and discover something new for your everyday.",
  },
];

const getFirstProductImage = (productImage) => {
  const firstImage = Array.isArray(productImage) ? productImage[0] : productImage;
  return typeof firstImage === "string" ? firstImage : firstImage?.image || "";
};

const defaultBanner = {
  _id: "default-banner",
  title: "Find your next favourite.",
  description: "Thoughtful picks, everyday essentials, and good finds all in one place.",
};

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [banners, setBanners] = useState([defaultBanner]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % banners.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [banners.length]);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API || "http://localhost:4000";
        const response = await axios.get(`${apiUrl}/api/banner`);
        if (Array.isArray(response.data.data) && response.data.data.length > 0) {
          setBanners(response.data.data);
          setActiveSlide(0);
        }
      } catch (error) {
        console.error("Unable to load home page banners:", error);
      }
    };

    fetchBanners();
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API || "http://localhost:4000";
        const response = await axios.get(`${apiUrl}/api/category/get-all`);
        const categoryData = response.data.data || response.data.categories || [];
        if (Array.isArray(categoryData)) setCategories(categoryData);
      } catch (error) {
        console.error("Unable to load product categories:", error);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API || "http://localhost:4000";
        const response = await axios.get(`${apiUrl}/api/product/get-product`, {
          headers: { Authorization: localStorage.getItem("token") || "" },
        });

        if (!Array.isArray(response.data.data)) {
          throw new Error("Invalid product data received");
        }

        setProducts(response.data.data);
      } catch (error) {
        console.error("Unable to load home page products:", error);
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="home-page">
      <nav className="home-category-bar" aria-label="Shop by category">
        <span className="home-category-label">Browse categories</span>
        <div className="home-category-list">
          {categoriesLoading ? (
            <span className="home-category-loading">Loading categories…</span>
          ) : categories.length > 0 ? (
            categories.map((category) => (
              <Link
                className="home-category-link"
                key={category._id}
                to={`/products?category=${encodeURIComponent(category.categoryName)}`}
              >
                {category.categoryName}
              </Link>
            ))
          ) : (
            <span className="home-category-loading">No categories available</span>
          )}
        </div>
        <Link className="home-category-all" to="/products">All products <ArrowRight size={15} /></Link>
      </nav>

      <section
        className={`home-banner${banners[activeSlide]?.image ? " has-image" : ""}`}
        aria-label="Featured collection"
        style={banners[activeSlide]?.image ? {
          backgroundImage: `linear-gradient(90deg, rgba(0, 35, 24, 0.78), rgba(0, 35, 24, 0.12)), url("${banners[activeSlide].image}")`,
        } : undefined}
      >
        <div className="home-banner-copy">
          {!banners[activeSlide]?.image && <span className="home-banner-eyebrow">{bannerSlides[activeSlide]?.eyebrow}</span>}
          <h1 key={activeSlide}>{banners[activeSlide]?.title}</h1>
          <p>{banners[activeSlide]?.description}</p>
          <Link className="home-banner-cta" to="/products">
            Explore products <ArrowRight size={18} />
          </Link>
        </div>
        {!banners[activeSlide]?.image && <div className="home-banner-art" aria-hidden="true">
          <span className="banner-orbit banner-orbit-one" />
          <span className="banner-orbit banner-orbit-two" />
          <div className="banner-shopping-bag"><ShoppingBag size={74} strokeWidth={1.2} /></div>
          <span className="banner-sparkle sparkle-one">✦</span>
          <span className="banner-sparkle sparkle-two">✳</span>
        </div>}
        <div className="home-banner-controls" aria-label="Banner slides">
          <button
            type="button"
            className="home-banner-arrow"
            aria-label="Previous banner"
            onClick={() => setActiveSlide((activeSlide + banners.length - 1) % banners.length)}
          >
            <ChevronLeft size={17} />
          </button>
          <div className="home-banner-pagination">
            {banners.map((slide, index) => (
              <button
                type="button"
                key={slide._id}
                className={index === activeSlide ? "active" : ""}
                aria-label={`Show banner ${index + 1}`}
                aria-current={index === activeSlide ? "true" : undefined}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
          <button
            type="button"
            className="home-banner-arrow"
            aria-label="Next banner"
            onClick={() => setActiveSlide((activeSlide + 1) % banners.length)}
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </section>

      <section className="home-products-section" aria-labelledby="home-products-title">
        <div className="home-section-heading">
          <div>
            <span className="home-section-eyebrow">Made for your everyday</span>
            <h2 id="home-products-title">Shop our products</h2>
          </div>
          <Link className="home-view-all" to="/products">
            View all <ArrowRight size={17} />
          </Link>
        </div>

        {loading ? (
          <div className="home-products-message" role="status">
            <span className="home-loader" />
            <p>Loading products…</p>
          </div>
        ) : loadError ? (
          <div className="home-products-message">
            <PackageOpen size={35} />
            <h3>Products are unavailable right now</h3>
            <p>Please try again in a little while.</p>
          </div>
        ) : products.length === 0 ? (
          <div className="home-products-message">
            <PackageOpen size={35} />
            <h3>New products are on the way</h3>
            <p>Once products are added, you’ll find them here.</p>
          </div>
        ) : (
          <div className="home-products-grid">
            {products.map((product) => {
              const image = getFirstProductImage(product.productImage);
              const category = typeof product.productCategory === "object"
                ? product.productCategory?.categoryName
                : product.productCategory;

              return (
                <Link className="home-product-card" to="/products" key={product._id}>
                  <div className="home-product-image">
                    <img
                      src={image || "https://placehold.co/600x600?text=Product"}
                      alt={product.productName || "Product"}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.src = "https://placehold.co/600x600?text=Product";
                      }}
                    />
                    <span className="home-product-arrow"><ArrowRight size={17} /></span>
                  </div>
                  <div className="home-product-info">
                    <span className="home-product-category">{category || "Everyday find"}</span>
                    <h3>{product.productName}</h3>
                    <p className="home-product-description">{product.productDescription || "A great find, picked just for you."}</p>
                    <strong>₹{Number(product.price || 0).toLocaleString("en-IN")}</strong>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;
