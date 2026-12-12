const Users = require("../model/userModel");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cloudinary = require("../config/cloudinary");
const fs = require("fs");
const { v4: uuid } = require("uuid");

const createToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

const createUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!email && !phone) {
      return res
        .status(200)
        .json({ message: "Email and Phone both are required" });
    }
    let hashPassword = await bcryptjs.hash(password, 10);
    const user = await new Users({
      name: name,
      email: email,
      password: hashPassword,
      phone: phone,
    }).save();

    const data = user.toObject();
    delete data.password;
    res.status(201).json({
      success: true,
      message: "User created Successfully",
      token: createToken(user),
      data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error", error });
  }
};

//Single user
const getSingleUser = async (req, res) => {
  try {
    const id = req.user.id;
    const user = await Users.findById(id).select("-password");
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User Not Found ",
      });
    }
    res.status(200).json({
      success: true,
      message: "User Found",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "User not Found",
    });
  }
};

const updateSingleUser = async (req, res) => {
  try {
    const fields = [
      "name",
      "email",
      "phone",
      "gender",
      "DOB",
      "address",
      "PinCode",
    ];
    const updates = {};
    fields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });

    const user = await Users.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true },
    ).select("-password");

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message:
        error.code === 11000
          ? "Email address is already in use"
          : "Unable to update profile",
    });
  }
};

const updateProfileImage = async (req, res) => {
  if (!req.file) {
    return res
      .status(400)
      .json({ success: false, message: "Choose an image to upload" });
  }

  let uploadedImage;
  try {
    uploadedImage = await cloudinary.uploader.upload(req.file.path, {
      folder: "shoopy/profile-images",
      resource_type: "image",
    });

    const currentUser = await Users.findById(req.user.id).select("public_Id");
    if (!currentUser) {
      await cloudinary.uploader.destroy(uploadedImage.public_id);
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    const oldPublicId = currentUser.public_Id;
    const user = await Users.findByIdAndUpdate(
      req.user.id,
      {
        $set: {
          image: uploadedImage.secure_url,
          public_Id: uploadedImage.public_id,
        },
      },
      { new: true },
    ).select("-password");

    if (!user) {
      await cloudinary.uploader.destroy(uploadedImage.public_id);
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    if (oldPublicId && oldPublicId !== uploadedImage.public_id) {
      try {
        await cloudinary.uploader.destroy(oldPublicId);
      } catch (error) {
        console.error("Unable to remove the previous profile image:", error);
      }
    }

    res.status(200).json({
      success: true,
      message: "Profile image updated successfully",
      data: user,
    });
  } catch (error) {
    if (uploadedImage?.public_id) {
      try {
        await cloudinary.uploader.destroy(uploadedImage.public_id);
      } catch (cleanupError) {
        console.error(
          "Unable to remove an unused profile image:",
          cleanupError,
        );
      }
    }
    console.error("Unable to update profile image:", error);
    res.status(500).json({
      success: false,
      message: "Unable to update profile image",
    });
  } finally {
    try {
      await fs.promises.unlink(req.file.path);
    } catch (error) {
      console.error("Unable to remove temporary profile image:", error);
    }
  }
};

//AllUser

const getAllUser = async (req, res) => {
  try {
    const user = await Users.find();
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User found ",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "User is not found",
    });
  }
};

//login

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Users.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }
    const hashPassword = await bcryptjs.compare(password, user.password);
    if (!hashPassword) {
      return res.status(400).json({ message: "Invalid User", success: false });
    }
    const token = createToken(user);
    res.status(200).json({ message: "User Login Successful", token });
  } catch (error) {
    res.status(500).json({ message: "Server error", success: false });
  }
};

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Users.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: "User not found", success: false });
    }
    if (user.role != "admin") {
      return res.status(404).json({ message: "Invalid email or password" });
    }
    const hashPassword = await bcryptjs.compare(password, user.password);
    if (!hashPassword) {
      return res.status(400).json({ message: "Invalid User", success: false });
    }
    if (user.sessionId) {
      res
        .status(400)
        .json({
          message: "Admin already Login in other device",
          success: false,
        });
    }
    const sessionId = uuid();
    user.sessionId = sessionId;
    await user.save();
    const  token= jwt.sign(
      { id: user._id, role: user.role, sessionId: sessionId },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );
   
    res.status(200).json({ message: "User Login Successful", token });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

// const refreshToken = async(req, res) => {
//   try {
//     const user = await Users.findById(req.user.id)
//     if(req.user.sessionId!=user.sessionId){
//       return res.status(401).json({message:"Invalid Session"})
//     }
//     const token = jwt.sign(
//       { id: req.user.id, role: req.user.role, sessionId:user.sessionId},
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" },
//     );
//     res.json({ message: "new tokn", token });
//   } catch (error) {
//     res.json(error);
//   }
// };

const logoutAdmin = async (req,res)=>{
  try {
    const user = await Users.findById(req.user.id)
      if(!user){
        return res.status(404).json({message:"User not found"})
      }
      user.sessionId = null
      await user.save()
      res.status(200).json({message:"Logout successfully",success:true})
  
  } catch (error) {
    res.status(500).json({message:"Server Error",error})
  }
}

module.exports = {
  createUser,
  getSingleUser,
  updateSingleUser,
  updateProfileImage,
  getAllUser,
  loginUser,
  loginAdmin,
  logoutAdmin
};
