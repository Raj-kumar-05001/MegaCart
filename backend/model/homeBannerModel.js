const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    public_id: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("HomeBanner", bannerSchema);