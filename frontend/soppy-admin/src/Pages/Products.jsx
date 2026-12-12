import { useEffect, useState } from "react";
import axios from "axios";
import { ImagePlus, Pencil, Plus, Trash2, X } from "lucide-react";
import DashboardLayout from "../Components/DashboardLayout";
import "./Products.css";

const apiUrl = import.meta.env.VITE_API || "http://localhost:4000";

const getProductImages = (product) => {
  if (!Array.isArray(product?.productImage)) return [];
  return product.productImage
    .map((entry) => typeof entry === "string" ? { image: entry, public_id: entry } : entry)
    .filter((entry) => entry?.image);
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    productName: "",
    productDescription: "",
    price: "",
    productCategory: "",
  });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${apiUrl}/api/product/get-product`);
      setProducts(Array.isArray(response.data.data) ? response.data.data : []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/category/get-all`);
      const categoryData = response.data.data || response.data.categories || [];
      setCategories(Array.isArray(categoryData) ? categoryData : []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load categories.");
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      window.location.href = "/login";
      return;
    }
    fetchProducts();
    fetchCategories();
  }, []);

  const resetForm = () => {
    setShowModal(false);
    setEditingProduct(null);
    setImages([]);
    setPreviewImages([]);
    setError("");
    setFormData({ productName: "", productDescription: "", price: "", productCategory: "" });
  };

  const openNewProduct = () => {
    resetForm();
    setShowModal(true);
  };

  const openEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      productName: product.productName || "",
      productDescription: product.productDescription || "",
      price: product.price ?? "",
      productCategory: product.productCategory?._id || product.productCategory || "",
    });
    setImages([]);
    setPreviewImages(getProductImages(product).map((entry) => ({ src: entry.image, label: "Current image" })));
    setError("");
    setShowModal(true);
  };

  const handleImageChange = (event) => {
    const selectedImages = Array.from(event.target.files || []).slice(0, 5);
    setImages(selectedImages);
    setPreviewImages(selectedImages.map((file) => ({ src: URL.createObjectURL(file), label: file.name })));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const data = new FormData();
      data.append("productName", formData.productName.trim());
      data.append("productDescription", formData.productDescription.trim());
      data.append("price", formData.price);
      data.append("productCategory", formData.productCategory);
      images.forEach((image) => data.append("productImage", image));

      const config = { headers: { Authorization: localStorage.getItem("token") } };
      if (editingProduct) {
        await axios.put(`${apiUrl}/api/product/${editingProduct._id}`, data, config);
      } else {
        await axios.post(`${apiUrl}/api/product/add`, data, config);
      }

      resetForm();
      await fetchProducts();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to save this product.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete “${product.productName}”? This also removes its uploaded images.`)) return;
    setError("");
    try {
      await axios.delete(`${apiUrl}/api/product/${product._id}`, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      await fetchProducts();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to delete this product.");
    }
  };

  return (
    <DashboardLayout>
      <div className="products-page">
        <header className="products-header">
          <div>
            <span className="products-kicker">Catalog management</span>
            <h2>Products</h2>
            <p>Add products, update details and images, or remove products from the store.</p>
          </div>
          <button className="add-product-btn" onClick={openNewProduct}>
            <Plus size={18} /> Add Product
          </button>
        </header>

        {error && !showModal && <p className="products-page-error" role="alert">{error}</p>}

        <section className="products-container">
          <div className="products-count">
            <div><h3>Product catalog</h3><p>Storefront products and image galleries</p></div>
            <span>{products.length} {products.length === 1 ? "product" : "products"}</span>
          </div>

          {loading ? (
            <div className="empty-products">Loading products…</div>
          ) : products.length > 0 ? (
            <div className="admin-products-grid">
              {products.map((product) => {
                const productImages = getProductImages(product);
                const categoryName = product.productCategory?.categoryName || product.productCategory || "Uncategorized";
                return (
                  <article className="admin-product-card" key={product._id}>
                    <div className="admin-product-main-image">
                      {productImages[0]?.image ? (
                        <img src={productImages[0].image} alt={product.productName} />
                      ) : (
                        <div className="admin-product-no-image"><ImagePlus size={28} /><span>No image uploaded</span></div>
                      )}
                      {productImages.length > 1 && <span className="admin-product-image-count">{productImages.length} images</span>}
                    </div>
                    {productImages.length > 1 && (
                      <div className="admin-product-thumbnails" aria-label="Product images">
                        {productImages.map((image, index) => (
                          <img key={image.public_id || `${product._id}-${index}`} src={image.image} alt={`${product.productName} image ${index + 1}`} />
                        ))}
                      </div>
                    )}
                    <div className="admin-product-content">
                      <div className="admin-product-heading">
                        <span>{categoryName}</span>
                        <strong>₹{Number(product.price || 0).toLocaleString("en-IN")}</strong>
                      </div>
                      <h3>{product.productName}</h3>
                      <p>{product.productDescription || "No description provided."}</p>
                      <div className="admin-product-actions">
                        <button type="button" onClick={() => openEditProduct(product)}><Pencil size={15} /> Edit</button>
                        <button type="button" className="delete-product-action" onClick={() => handleDelete(product)}><Trash2 size={15} /> Delete</button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-products"><h3>No products yet</h3><p>Add your first product to publish it in the storefront.</p></div>
          )}
        </section>

        {showModal && (
          <div className="product-modal-overlay" onClick={resetForm}>
            <div className="product-modal" onClick={(event) => event.stopPropagation()}>
              <div className="modal-header">
                <div><h2>{editingProduct ? "Edit product" : "Add new product"}</h2><p>Product images appear in the storefront gallery.</p></div>
                <button className="close-modal" type="button" onClick={resetForm} aria-label="Close form"><X size={19} /></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group"><label htmlFor="product-name">Product name</label><input id="product-name" value={formData.productName} onChange={(event) => setFormData({ ...formData, productName: event.target.value })} required /></div>
                <div className="form-group"><label htmlFor="product-description">Description</label><textarea id="product-description" value={formData.productDescription} onChange={(event) => setFormData({ ...formData, productDescription: event.target.value })} rows="3" required /></div>
                <div className="product-form-row">
                  <div className="form-group"><label htmlFor="product-price">Price (₹)</label><input id="product-price" type="number" min="0" step="0.01" value={formData.price} onChange={(event) => setFormData({ ...formData, price: event.target.value })} required /></div>
                  <div className="form-group"><label htmlFor="product-category">Category</label><select id="product-category" value={formData.productCategory} onChange={(event) => setFormData({ ...formData, productCategory: event.target.value })} required><option value="">Select category</option>{categories.map((category) => <option key={category._id} value={category._id}>{category.categoryName}</option>)}</select></div>
                </div>
                <div className="form-group">
                  <label htmlFor="product-images">Product images (up to 5)</label>
                  <input id="product-images" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple onChange={handleImageChange} required={!editingProduct} />
                  <small>{editingProduct ? "Leave empty to keep current images. Selecting images replaces the current gallery." : "Choose at least one image. You can select up to five."}</small>
                </div>
                {previewImages.length > 0 && <div className="product-image-preview-grid">{previewImages.map((image, index) => <div key={`${image.src}-${index}`}><img src={image.src} alt={`Selected product image ${index + 1}`} /><span>{image.label}</span></div>)}</div>}
                {error && <p className="products-form-error" role="alert">{error}</p>}
                <div className="modal-actions"><button type="button" className="cancel-btn" onClick={resetForm}>Cancel</button><button type="submit" className="save-product-btn" disabled={saving}>{saving ? "Saving…" : editingProduct ? "Save changes" : "Create product"}</button></div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Products;
