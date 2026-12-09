import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/Profile.css";
import axios from "axios";

const emptyProfile = {
  name: "",
  email: "",
  phone: "",
  gender: "",
  DOB: "",
  image: "",
  address: "",
  PinCode: "",
};

const toProfile = (user) => ({
  name: user.name || "",
  email: user.email || "",
  phone: user.phone || "",
  gender: user.gender || "",
  DOB: user.DOB || "",
  image: user.image || "",
  address: user.address || "",
  PinCode: user.PinCode || "",
});

const Profile = () => {
  const [profile, setProfile] = useState(emptyProfile);
  const [draft, setDraft] = useState(emptyProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const imageInputRef = useRef(null);
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API;
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    let isMounted = true;
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${apiUrl}/api/user/get-single`, {
          headers: { Authorization: token },
        });
        const user = response.data.data;
        const fetchedProfile = toProfile(user);
        if (isMounted) {
          setProfile(fetchedProfile);
          setDraft(fetchedProfile);
        }
      } catch (error) {
        if (isMounted) {
          if (error.response?.status === 401) {
            sessionStorage.removeItem("token");
            window.dispatchEvent(new Event("auth-change"));
            navigate("/login", { replace: true });
          }
          setErrorMessage(
            error.response?.data?.message || "Unable to load your profile. Please try again."
          );
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchProfile();
    return () => {
      isMounted = false;
    };
  }, [apiUrl, navigate, token]);

  const handleEdit = () => {
    setDraft(profile);
    setErrorMessage("");
    setSuccessMessage("");
    setIsEditing(true);
  };

  const handleChange = (event) => {
    setDraft({ ...draft, [event.target.name]: event.target.value });
  };

  const handleImageSelect = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      setErrorMessage("Choose a JPEG, PNG, GIF, or WEBP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("Profile image must be 5 MB or smaller.");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);
    setErrorMessage("");
    setSuccessMessage("");
    setIsUploadingImage(true);

    try {
      const response = await axios.post(`${apiUrl}/api/user/profile-image`, formData, {
        headers: { Authorization: token },
      });
      const updatedProfile = toProfile(response.data.data);
      setProfile(updatedProfile);
      setDraft((currentDraft) => ({ ...currentDraft, image: updatedProfile.image }));
      setSuccessMessage("Profile image updated successfully.");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Unable to upload your profile image. Please try again."
      );
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await axios.put(
        `${apiUrl}/api/user/update-single`,
        draft,
        { headers: { Authorization: token } }
      );
      const updatedProfile = toProfile(response.data.data);
      setProfile(updatedProfile);
      setDraft(updatedProfile);
      setIsEditing(false);
      setSuccessMessage("Your profile has been saved.");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Unable to save your profile. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setDraft(profile);
    setErrorMessage("");
    setIsEditing(false);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    window.dispatchEvent(new Event("auth-change"));
    navigate("/login", { replace: true });
  };

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <main className="profile-page">
      <div className="profile-layout">
        <aside className="profile-sidebar">
          <button
            className="profile-avatar"
            type="button"
            onClick={() => imageInputRef.current?.click()}
            disabled={isLoading || isUploadingImage}
            aria-label="Choose a profile image"
            aria-busy={isUploadingImage}
          >
            {profile.image ? (
              <img src={profile.image} alt={profile.name ? `${profile.name} profile` : "Profile"} />
            ) : (
              initials
            )}
            <span className="profile-avatar-overlay">
              {isUploadingImage ? "Uploading..." : "Change photo"}
            </span>
          </button>
          <input
            ref={imageInputRef}
            className="profile-image-input"
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp"
            onChange={handleImageSelect}
            aria-label="Select a profile image"
          />
          <h1>{profile.name}</h1>
          <p>{profile.email}</p>

          <nav className="profile-menu" aria-label="Profile sections">
            <button className="active" type="button">
              <span>👤</span> My Profile
            </button>
            <button type="button" onClick={() => navigate("/orders")}>
              <span>📦</span> My Orders
            </button>
            <button type="button" onClick={() => navigate("/cart")}>
              <span>🛒</span> Shopping Cart
            </button>
          </nav>

          <button className="profile-logout" type="button" onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <section className="profile-content">
          <div className="profile-heading">
            <div>
              <span className="profile-eyebrow">Account settings</span>
              <h2>Personal Information</h2>
            </div>
            {!isEditing && !isLoading && (
              <button className="profile-edit" type="button" onClick={handleEdit}>
                Edit Profile
              </button>
            )}
          </div>

          {errorMessage && <p className="profile-message profile-error" role="alert">{errorMessage}</p>}
          {successMessage && <p className="profile-message profile-success" role="status">{successMessage}</p>}

          {isLoading ? (
            <p className="profile-loading">Loading your profile...</p>
          ) : (
            <form className="profile-form" onSubmit={handleSave}>
              <div className="profile-field">
                <label htmlFor="profile-name">Full Name</label>
                <input
                  id="profile-name"
                  name="name"
                  value={isEditing ? draft.name : profile.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-email">Email Address</label>
                <input
                  id="profile-email"
                  name="email"
                  type="email"
                  value={isEditing ? draft.email : profile.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-phone">Phone Number</label>
                <input
                  id="profile-phone"
                  name="phone"
                  type="tel"
                  value={isEditing ? draft.phone : profile.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-gender">Gender</label>
                <input
                  id="profile-gender"
                  name="gender"
                  value={isEditing ? draft.gender : profile.gender}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-dob">Date of Birth</label>
                <input
                  id="profile-dob"
                  name="DOB"
                  type="date"
                  value={isEditing ? draft.DOB : profile.DOB}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field profile-field-full">
                <label htmlFor="profile-address">Address</label>
                <input
                  id="profile-address"
                  name="address"
                  value={isEditing ? draft.address : profile.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-pincode">Pincode</label>
                <input
                  id="profile-pincode"
                  name="PinCode"
                  value={isEditing ? draft.PinCode : profile.PinCode}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              {isEditing && (
                <div className="profile-actions">
                  <button className="profile-cancel" type="button" onClick={handleCancel} disabled={isSaving}>
                    Cancel
                  </button>
                  <button className="profile-save" type="submit" disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              )}
            </form>
          )}
        </section>
      </div>
    </main>
  );
};

export default Profile;
