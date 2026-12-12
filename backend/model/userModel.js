const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique:true,
        required:true
    },
    phone:String,
    password:{
        type:String,
        required:true
    },
    address:String,
    PinCode:String,
    DOB:String,
    gender:String,
    image:String,
    role:{
        type:String,
        enum: ['user','admin'],
        default: 'user'
    },
    public_Id:String,
    sessionId:String
})

module.exports = mongoose.model('Users',userSchema)