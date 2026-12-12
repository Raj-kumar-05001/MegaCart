const express = require("express");
const auth = require("../middleware/auth");
const onlyAdmin = require("../middleware/onlyAdmin");
const upload = require("../middleware/upload");
const { getBanners, createBanner, updateBanner, deleteBanner } = require("../controller/bannerController");

const router = express.Router();

router.get("/", getBanners);
router.post("/", auth, onlyAdmin, upload.single("image"), createBanner);
router.put("/:id", auth, onlyAdmin, upload.single("image"), updateBanner);
router.delete("/:id", auth, onlyAdmin, deleteBanner);

module.exports = router;