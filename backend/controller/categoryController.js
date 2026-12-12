const Categorys = require("../model/categoryModel");
const cloudinary = require("../config/cloudinary");
const slugify = require("slugify");

const createCategory = async (req, res) => {
  try {
    const { categoryName, description } = req.body;
    const image = req.file.path;
    const slug = slugify(categoryName, {
      lower: true,
      strict: true,
    });
    const result = await cloudinary.uploader.upload(image, {
      folder: "category",
    });
    const category = new Categorys({
      categoryName,
      description,
      image: result.secure_url,
      public_id: result.public_id,
      slug: slug,
    });
    await category.save();
    // const data = category.toObject();
    res
      .status(201)
      .json({ message: "Category Created Successfully", data: category });
  } catch (error) {
    res.status(500). json({ message: "Error in Creating Category", error });
  }
};

//single Product

const getSingleCategory = async (req, res) => {
  try {
    const { categoryName } = req.body;
    const category = await Categorys.findOne("categoryName");
    if (!category) {
      return res.status(400).json({ message: "Category Not found" });
    }
    res
      .status(200)
      .json({
        message: "Category found successfully",
        success: true,
        data: category,
      });
  } catch (error) {
    res.status(500).json({ message: "Server Error", success: fale });
  }
};

const getAllCategory = async (req, res) => {
  try {
    const category = await Categorys.find();
    if (!category) {
      res
        .status(401)
        .json({
          message: "Sorry no categories found in the database",
          success: false,
          error: error.message,
        });
    }
    res
      .status(200)
      .json({
        message: "Categories found Successfully",
        success: true,
        data: category,
      });
  } catch (error) {
    res
      .status(400)
      .json({
        message: "Something went wrong while fetching all categories",
        success: false,
        error: error.message,
      });
  }
};

const updateCategory = async(req,res) =>{
    
}

module.exports = { createCategory, getSingleCategory, getAllCategory };
