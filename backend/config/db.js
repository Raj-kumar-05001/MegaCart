const mongoose = require('mongoose')

const connectDB = async()=>{
    try {
        if (!process.env.MONGO_URL) {
            throw new Error("MONGO_URL is not configured")
        }
        await mongoose.connect(process.env.MONGO_URL)
        console.log("MongoDB is connected");
        
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}
module.exports = connectDB
