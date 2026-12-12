const Products = require("../model/productModel");
const cloudinary = require("../config/cloudinary");

const uploadProductImages = async (files) => Promise.all(
  files.map(async (file) => {
    const result = await cloudinary.uploader.upload(file.path, { folder: "products" });
    return { image: result.secure_url || result.url, public_id: result.public_id };
  }),
);

const removeCloudinaryImages = async (images = []) => {
  const publicIds = images.map((image) => image.public_id).filter(Boolean);
  const results = await Promise.allSettled(publicIds.map((publicId) => cloudinary.uploader.destroy(publicId)));
  results.filter((result) => result.status === "rejected").forEach((result) => console.error("Unable to remove product image:", result.reason?.message));
};

const createProduct = async (req, res) => {
  try {
    const { productName, productDescription, price, productCategory } = req.body;
    if (!productName?.trim() || !productDescription?.trim() || !productCategory || !Number.isFinite(Number(price))) {
      return res.status(400).json({ message: "Product name, description, valid price, and category are required" });
    }
    if (!req.files?.length) {
      return res.status(400).json({ message: "Upload at least one product image" });
    }

    const productImage = await uploadProductImages(req.files);
    const product = await Products.create({
      productName: productName.trim(),
      productDescription: productDescription.trim(),
      price: Number(price),
      productImage,
      productCategory,
    });
    return res.status(201).json({ success: true, message: "Product added successfully", data: product });
  } catch (error) {
    console.error("Product create error:", error.message);
    return res.status(500).json({ message: "Server error while creating product" });
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await Products.find().populate("productCategory");
    return res.status(200).json({ success: true, message: "Products found", data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error while fetching products" });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Products.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const { productName, productDescription, price, productCategory } = req.body;
    if (productName !== undefined) product.productName = productName.trim();
    if (productDescription !== undefined) product.productDescription = productDescription.trim();
    if (price !== undefined) {
      if (!Number.isFinite(Number(price)) || Number(price) < 0) {
        return res.status(400).json({ message: "Enter a valid product price" });
      }
      product.price = Number(price);
    }
    if (productCategory !== undefined) product.productCategory = productCategory;

    let oldImages = [];
    if (req.files?.length) {
      oldImages = product.productImage || [];
      product.productImage = await uploadProductImages(req.files);
    }

    await product.save();
    if (oldImages.length) await removeCloudinaryImages(oldImages);
    return res.status(200).json({ success: true, message: "Product updated successfully", data: product });
  } catch (error) {
    console.error("Product update error:", error.message);
    return res.status(500).json({ message: "Server error while updating product" });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Products.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    await Products.findByIdAndDelete(req.params.id);
    await removeCloudinaryImages(product.productImage || []);
    return res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Product delete error:", error.message);
    return res.status(500).json({ message: "Server error while deleting product" });
  }
};

module.exports = { createProduct, getProducts, updateProduct, deleteProduct };