 const express = require("express");
const upload = require("../middleware/upload");
const onlyAdmin = require("../middleware/onlyAdmin");
const auth = require("../middleware/auth");
const { createProduct, getProducts, updateProduct, deleteProduct } = require("../controller/productController");

const router = express.Router();

router.get("/get-product", getProducts);
router.post("/add", auth, onlyAdmin, upload.array("productImage", 5), createProduct);
router.put("/:id", auth, onlyAdmin, upload.array("productImage", 5), updateProduct);
router.delete("/:id", auth, onlyAdmin, deleteProduct);

module.exports = router;