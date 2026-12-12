const express = require("express");
const auth = require("../middleware/auth");
const optionalAuth = require("../middleware/optionalAuth");
const onlyAdmin = require("../middleware/onlyAdmin");
const { createOrder, verifyPayment, getAllOrders, getMyOrders } = require("../controller/orderController");

const router = express.Router();

router.get("/admin/all", auth, onlyAdmin, getAllOrders);
router.get("/my-orders", auth, getMyOrders);
router.post("/create-order", optionalAuth, createOrder);
router.post("/verify", verifyPayment);

module.exports = router;