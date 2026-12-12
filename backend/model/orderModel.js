const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users"
    },
    product:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Products"
    },
    amount:Number,
    razorpayOrderId:String,
    paymentId:String,
    name:String,
    email:String,
    phone:String,
    address:String,
    status:{
        type:String,
        enum:["pending","paid"],
        default:"pending"
    }
},{timestamps:true})

module.exports = mongoose.model('Orders',orderSchema)