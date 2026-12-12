const HomeBanner = require("../model/homeBannerModel");
const cloudinary = require("../config/cloudinary");

const getBanners = async (req, res) => {
  try {
    const banners = await HomeBanner.find().sort({ createdAt: 1, _id: 1 });
    return res.status(200).json({ success: true, data: banners });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to fetch home page banners" });
  }
};

const createBanner = async (req, res) => {
  try {
    const title = req.body.title?.trim();
    const description = req.body.description?.trim();
    if (!title || !description || !req.file) {
      return res.status(400).json({ message: "Title, description, and banner image are required" });
    }

    const uploaded = await cloudinary.uploader.upload(req.file.path, { folder: "home-banners" });
    const banner = await HomeBanner.create({
      title,
      description,
      image: uploaded.secure_url || uploaded.url,
      public_id: uploaded.public_id,
    });
    return res.status(201).json({ success: true, message: "Banner added", data: banner });
  } catch (error) {
    console.error("Banner create error:", error.message);
    return res.status(500).json({ message: "Unable to add banner" });
  }
};

const updateBanner = async (req, res) => {
  try {
    const banner = await HomeBanner.findById(req.params.id);
    if (!banner) return res.status(404).json({ message: "Banner not found" });

    if (req.body.title !== undefined) banner.title = req.body.title.trim();
    if (req.body.description !== undefined) banner.description = req.body.description.trim();

    if (!banner.title || !banner.description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    if (req.file) {
      const uploaded = await cloudinary.uploader.upload(req.file.path, { folder: "home-banners" });
      const previousPublicId = banner.public_id;
      banner.image = uploaded.secure_url || uploaded.url;
      banner.public_id = uploaded.public_id;
      await banner.save();
      if (previousPublicId) await cloudinary.uploader.destroy(previousPublicId);
      return res.status(200).json({ success: true, message: "Banner updated", data: banner });
    }

    await banner.save();
    return res.status(200).json({ success: true, message: "Banner updated", data: banner });
  } catch (error) {
    console.error("Banner update error:", error.message);
    return res.status(500).json({ message: "Unable to update banner" });
  }
};

const deleteBanner = async (req, res) => {
  try {
    const banner = await HomeBanner.findById(req.params.id);
    if (!banner) return res.status(404).json({ message: "Banner not found" });

    await HomeBanner.findByIdAndDelete(req.params.id);
    if (banner.public_id) await cloudinary.uploader.destroy(banner.public_id);
    return res.status(200).json({ success: true, message: "Banner deleted" });
  } catch (error) {
    console.error("Banner delete error:", error.message);
    return res.status(500).json({ message: "Unable to delete banner" });
  }
};

module.exports = { getBanners, createBanner, updateBanner, deleteBanner };