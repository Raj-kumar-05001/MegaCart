import { useState, useEffect } from "react";
import axios from "axios";
import {
  FolderTree,
  FolderPlus,
  CheckCircle,
  CircleX,
  Search,
  Pencil,
  Trash2,
  ChevronRight,
  X,
  Tag,
  RefreshCw,
  ImagePlus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../Components/DashboardLayout";
import "./Category.css";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [parentCategory, setParentCategory] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [image, setImage] = useState(null);

  const api_url = import.meta.env.VITE_API;
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${api_url}/api/category/get-all`);
      if (res.data.success) {
        setCategories(res.data.data);
      }
    } catch (error) {
      console.error("Unable to fetch categories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if(!localStorage.getItem('token')){
      window.location.href = '/'
    }else{
    fetchCategories();
    }
  }, []);

  const resetForm = () => {
    setEditId(null);
    setName("");
    setDescription("");
    setParentCategory("");
    setIsActive(true);
    setImage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("categoryName", name);
      formData.append("description", description);
      formData.append("isActive", isActive);

      if (image) {
        formData.append("image", image);
      }

      let res;

      if (editId) {
        res = await axios.put(
          `${api_url}/api/category/update/${editId}`,
          formData,
          {
            headers: {
              Authorization: token,
            },
          },
        );
      } else {
        res = await axios.post(`${api_url}/api/category/add`, formData, {
          headers: {
            Authorization: token,
          },
        });
      }

      if (res.data.success) {
        alert(res.data.message);
        resetForm();
        fetchCategories();
      }
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Something went wrong!");
    }
  };

  const handleEdit = (cat) => {
    setEditId(cat._id);
    setName(cat.name || "");
    setDescription(cat.description || "");
    // setParentCategory(cat.parentCategory?._id || cat.parentCategory || "");
    setIsActive(Boolean(cat.isActive));
    setImage(cat.image);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      const res = await axios.delete(`${api_url}/api/category/delete/${id}`, {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });

      if (res.data.success) {
        alert(res.data.message);
        fetchCategories();
      }
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed!");
    }
  };

  const activeCount = categories.filter((cat) => cat.isActive).length;
  const inactiveCount = categories.length - activeCount;

  const filteredCategories = categories.filter((cat) =>
    (cat.name || "").toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <DashboardLayout>
      <div className="category-page">
        <div className="category-container">
          {/* Page Header */}
          <div className="category-header">
            <div>
              <div className="category-breadcrumb">
                <button
                  type="button"
                  onClick={() => navigate("/admindashboard")}
                >
                  Dashboard
                </button>
                <ChevronRight size={15} />
                <span>Categories</span>
              </div>

              <h1>Category Management</h1>
              <p>Organize and manage your product categories.</p>
            </div>

            <button
              type="button"
              className="category-refresh-btn"
              onClick={fetchCategories}
              disabled={loading}
            >
              <RefreshCw size={17} className={loading ? "category-spin" : ""} />
              Refresh Data
            </button>
          </div>

          {/* Statistics */}
          <div className="category-stats">
            <div className="category-stat-card">
              <div>
                <p>Total Categories</p>
                <h2>{categories.length}</h2>
                <span>All store categories</span>
              </div>
              <div className="category-stat-icon total">
                <FolderTree size={26} />
              </div>
            </div>

            <div className="category-stat-card">
              <div>
                <p>Active Categories</p>
                <h2>{activeCount}</h2>
                <span>Currently available</span>
              </div>
              <div className="category-stat-icon active">
                <CheckCircle size={26} />
              </div>
            </div>

            <div className="category-stat-card">
              <div>
                <p>Inactive Categories</p>
                <h2>{inactiveCount}</h2>
                <span>Currently disabled</span>
              </div>
              <div className="category-stat-icon inactive">
                <CircleX size={26} />
              </div>
            </div>
          </div>

          {/* Create / Edit Form */}
          <section className="category-panel">
            <div className="category-panel-header">
              <div className="category-panel-heading">
                <div className="category-form-icon">
                  {editId ? <Pencil size={21} /> : <FolderPlus size={21} />}
                </div>
                <div>
                  <h3>{editId ? "Update Category" : "Add New Category"}</h3>
                  <p>Enter your category details below</p>
                </div>
              </div>

              {editId && (
                <button
                  type="button"
                  className="category-close-btn"
                  onClick={resetForm}
                  aria-label="Cancel editing"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="category-form">
              <div className="category-form-grid">
                <div className="category-field">
                  <label htmlFor="category-name">
                    Category Name <span>*</span>
                  </label>
                  <input
                    id="category-name"
                    type="text"
                    placeholder="Enter category name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="category-field">
                  <label htmlFor="category-image">Category Image</label>
                  <label className="category-upload" htmlFor="category-image">
                    <ImagePlus size={19} />
                    <span>{image ? image.name : "Choose category image"}</span>
                    <input
                      id="category-image"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImage(e.target.files?.[0] || null)}
                    />
                  </label>
                </div>

                {/* <div className="category-field">
                  <label htmlFor="parent-category">Parent Category</label>
                  <select
                    id="parent-category"
                    value={parentCategory}
                    onChange={(e) => setParentCategory(e.target.value)}
                  >
                    <option value="">None (Main Category)</option>
                    {categories
                      .filter((cat) => cat._id !== editId)
                      .map((cat) => (
                        <option key={cat._id} value={cat._id}>
                          {cat.name}
                        </option>
                      ))}
                  </select>
                </div> */}

                <div className="category-field category-description-field">
                  <label htmlFor="category-description">Description</label>
                  <textarea
                    id="category-description"
                    rows={3}
                    placeholder="Write a short category description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </div>

              <div className="category-form-footer">
                <label className="category-active-toggle">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                  />
                  <span>Active Category</span>
                </label>

                <div className="category-form-actions">
                  {editId && (
                    <button
                      type="button"
                      className="category-cancel-btn"
                      onClick={resetForm}
                    >
                      Cancel
                    </button>
                  )}

                  <button type="submit" className="category-submit-btn">
                    {editId ? <Pencil size={17} /> : <FolderPlus size={18} />}
                    {editId ? "Update Category" : "Add Category"}
                  </button>
                </div>
              </div>
            </form>
          </section>

          {/* Categories Table */}
          <section className="category-panel category-list-panel">
            <div className="category-list-header">
              <div>
                <h3>All Categories</h3>
                <p>View and manage your categories</p>
              </div>

              <div className="category-search">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search categories..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="category-table-wrap">
              <table className="category-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Slug</th>
                    <th>Parent Category</th>
                    <th>Status</th>
                    <th className="category-actions-heading">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="category-empty">
                        <span className="category-loader" />
                        Loading categories...
                      </td>
                    </tr>
                  ) : filteredCategories.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="category-empty">
                        <Tag size={38} />
                        <strong>No categories found</strong>
                        <span>Try another search or add a category.</span>
                      </td>
                    </tr>
                  ) : (
                    filteredCategories.map((cat) => (
                      <tr key={cat._id}>
                        <td>
                          <div className="category-name-cell">
                            <div className="category-avatar">
                              <img className="rounded-full h-10 w-10" src={cat.image}/>
                            </div>
                            <span>{cat.name}</span>
                          </div>
                        </td>

                        <td>
                          <span className="category-slug">
                            {cat.slug || "-"}
                          </span>
                        </td>

                        <td className="category-parent-cell">
                          {cat.parentCategory?.name || "Main Category"}
                        </td>

                        <td>
                          <span
                            className={`category-status ${
                              cat.isActive ? "is-active" : "is-inactive"
                            }`}
                          >
                            <span />
                            {cat.isActive ? "Active" : "Inactive"}
                          </span>
                        </td>

                        <td>
                          <div className="category-row-actions">
                            <button
                              type="button"
                              title="Edit"
                              aria-label={`Edit ${cat.name}`}
                              className="category-edit-btn"
                              onClick={() => handleEdit(cat)}
                            >
                              <Pencil size={17} />
                            </button>
                            <button
                              type="button"
                              title="Delete"
                              aria-label={`Delete ${cat.name}`}
                              className="category-delete-btn"
                              onClick={() => handleDelete(cat._id)}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="category-table-footer">
              Showing {filteredCategories.length} of {categories.length}{" "}
              categories
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Category;
