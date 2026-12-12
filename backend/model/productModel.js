const mongoose  = require('mongoose')

const productSchema = new mongoose.Schema({
    productName:String,
    productDescription:String,
    price:Number,
    productImage:[
        {
            image:String,
            public_id:String
        }
    ],
    productCategory:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category",
        required:true
    }
})

module.exports = mongoose.model('Products',productSchema)