const Orders = require("../model/orderModel");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const Products = require("../model/productModel");
const Users = require("../model/userModel");

const hasRazorpayConfig = () =>
  Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);

const createOrder = async (req, res) => {
  if (!hasRazorpayConfig()) {
    return res
      .status(503)
      .json({ success: false, message: "Payments are not configured" });
  }

  try {
    const { productId, name, email, phone, address } = req.body;

    const product = await Products.findById(productId);

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    const order = await razorpay.orders.create({
      amount: product.price * 100,
      currency: "INR",
    });
    await Orders.create({
      user: req.user?.id,
      product: productId,
      amount: product.price,  
      razorpayOrderId: order.id,
      name,
      email,
      phone,
      address,
    });
    res
      .status(201)
      .json({ success: true, order, key: process.env.RAZORPAY_KEY_ID });
  } catch (error) {
    res.status(500).json({ message: "Payment failed" });
  }
};

const verifyPayment = async (req, res) => {
  if (!hasRazorpayConfig()) {
    return res
      .status(503)
      .json({ success: false, message: "Payments are not configured" });
  }

  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    if (
      typeof razorpay_order_id !== "string" ||
      typeof razorpay_payment_id !== "string" ||
      typeof razorpay_signature !== "string" ||
      !/^[a-f\d]{64}$/i.test(razorpay_signature)
    ) {
      return res.status(400).json({ message: "Invalid payment details" });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");
    const expectedSignatureBuffer = Buffer.from(expectedSignature, "hex");
    const receivedSignatureBuffer = Buffer.from(razorpay_signature, "hex");

    if (
      receivedSignatureBuffer.length !== expectedSignatureBuffer.length ||
      !crypto.timingSafeEqual(expectedSignatureBuffer, receivedSignatureBuffer)
    ) {
      return res.status(400).json({ message: "Invalid signature" });
    }

    const order = await Orders.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        paymentId: razorpay_payment_id,
        status: "paid",
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ success: true, message: "Payment successful" });
  } catch (error) {
    res.status(500).json({ message: "Payment verification failed" });
  }
};


const getAllOrders = async (req, res) => {
  try {
    const orders = await Orders.find()
      .populate({ path: "product", select: "productName productImage price" })
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: orders });
  } catch (error) {
    console.error("Order list error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to fetch orders" });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const user = await Users.findById(req.user.id).select("email");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const orders = await Orders.find({
      $or: [{ user: user._id }, { email: user.email }],
    })
      .populate({ path: "product", select: "productName productDescription productImage price" })
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, data: orders });
  } catch (error) {
    console.error("Customer order list error:", error.message);
    return res.status(500).json({ success: false, message: "Unable to fetch your orders" });
  }
};
module.exports = { createOrder, verifyPayment, getAllOrders, getMyOrders };
