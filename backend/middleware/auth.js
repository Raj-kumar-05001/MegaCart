const jwt = require('jsonwebtoken')


const auth = async(req,res,next)=>{
    try {
        const token = req.headers.authorization
        if(!token){
            return res.status(401).json({message:"Unauthorized token not recieved"})
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        // const user = await Users.findById(decoded.id)
      
        req.user = decoded
        next()
        
    } catch (error) {
        res.status(401).json({message:"Something went wrong at authenticating token"})
    }
}

module.exports = auth