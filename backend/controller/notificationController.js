const Notification = require("../model/notificationModel")


const createNotification = async (req,res) => {
    try {
        const {title,body} = req.body;
        if(!title || !body){
            return res.status(200).json({message:"Title and body both are required"})
        }
        const notification = await new Notification({
            title:title,
            body:body
        }).save();
        const data = notification.toObject();
        res.status(201).json({success:true,message:"Notification send Successfully",data})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Server error in Creating notification",error})
    }
}

module.exports = {createNotification}