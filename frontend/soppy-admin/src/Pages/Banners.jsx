import { useEffect, useState } from "react";
import axios from "axios";
import { ImagePlus, Pencil, Plus, RefreshCw, Trash2, X } from "lucide-react";
import DashboardLayout from "../Components/DashboardLayout";
import "./Banners.css";

const Banners = () => {
  const apiUrl = import.meta.env.VITE_API || "http://localhost:4000";
  const [banners, setBanners] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${apiUrl}/api/banner`);
      setBanners(Array.isArray(response.data.data) ? response.data.data : []);
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load banners.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      window.location.href = "/login";
      return;
    }
    fetchBanners();
  }, []);

  const resetForm = () => {
    setEditId(null);
    setTitle("");
    setDescription("");
    setImage(null);
    setPreview("");
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0] || null;
    setImage(file);
    setPreview(file ? URL.createObjectURL(file) : "");
  };

  const handleEdit = (banner) => {
    setEditId(banner._id);
    setTitle(banner.title);
    setDescription(banner.description);
    setImage(null);
    setPreview(banner.image);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("description", description.trim());
      if (image) formData.append("image", image);

      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: token } };
      if (editId) {
        await axios.put(`${apiUrl}/api/banner/${editId}`, formData, config);
      } else {
        if (!image) {
          setError("Choose a banner image before saving.");
          return;
        }
        await axios.post(`${apiUrl}/api/banner`, formData, config);
      }

      resetForm();
      await fetchBanners();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not save this banner.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (banner) => {
    if (!window.confirm(`Delete the banner “${banner.title}”?`)) return;
    setError("");
    try {
      await axios.delete(`${apiUrl}/api/banner/${banner._id}`, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      if (editId === banner._id) resetForm();
      await fetchBanners();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not delete this banner.");
    }
  };

  return (
    <DashboardLayout>
      <div className="banner-admin-page">
        <header className="banner-admin-header">
          <div>
            <span className="banner-admin-kicker">Storefront content</span>
            <h1>Home page banners</h1>
            <p>Add and manage the images and copy shown in the home page slider.</p>
          </div>
          <button type="button" className="banner-refresh-button" onClick={fetchBanners} disabled={loading}>
            <RefreshCw size={17} className={loading ? "banner-spin" : ""} /> Refresh
          </button>
        </header>

        <div className="banner-admin-layout">
          <section className="banner-editor-card">
            <div className="banner-editor-heading">
              <div className="banner-editor-icon"><ImagePlus size={21} /></div>
              <div>
                <h2>{editId ? "Edit banner" : "Add a banner"}</h2>
                <p>{editId ? "Update the slide content or replace its image." : "Create a slide for the home page carousel."}</p>
              </div>
              {editId && <button type="button" className="banner-cancel-edit" onClick={resetForm} aria-label="Cancel editing"><X size={18} /></button>}
            </div>

            <form className="banner-editor-form" onSubmit={handleSubmit}>
              <label>
                Banner title
                <input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={100} required placeholder="A short, clear headline" />
              </label>
              <label>
                Description
                <textarea value={description} onChange={(event) => setDescription(event.target.value)} maxLength={240} required rows={4} placeholder="A line to support your headline" />
              </label>
              <label>
                Banner image {editId && <span className="banner-optional-label">(optional)</span>}
                <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleImageChange} required={!editId} />
                <small>JPG, PNG, WebP, or GIF. Maximum file size: 5 MB.</small>
              </label>
              {preview && <img className="banner-image-preview" src={preview} alt="Banner preview" />}
              {error && <p className="banner-admin-error" role="alert">{error}</p>}
              <button type="submit" className="banner-save-button" disabled={saving}>
                <Plus size={18} /> {saving ? "Saving…" : editId ? "Save changes" : "Add banner"}
              </button>
            </form>
          </section>

          <section className="banner-list-section">
            <div className="banner-list-heading">
              <div><h2>Slider slides</h2><p>{banners.length} {banners.length === 1 ? "banner" : "banners"} published</p></div>
            </div>
            {loading && banners.length === 0 ? (
              <div className="banner-list-empty">Loading banners…</div>
            ) : banners.length === 0 ? (
              <div className="banner-list-empty"><ImagePlus size={28} /><strong>No banners yet</strong><span>Add your first slide using the form.</span></div>
            ) : (
              <div className="banner-list">
                {banners.map((banner, index) => (
                  <article className="banner-list-card" key={banner._id}>
                    <div className="banner-list-image"><img src={banner.image} alt="" /><span>Slide {index + 1}</span></div>
                    <div className="banner-list-content">
                      <h3>{banner.title}</h3>
                      <p>{banner.description}</p>
                      <div className="banner-list-actions">
                        <button type="button" onClick={() => handleEdit(banner)}><Pencil size={15} /> Edit</button>
                        <button type="button" className="banner-delete-action" onClick={() => handleDelete(banner)}><Trash2 size={15} /> Delete</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Banners;
