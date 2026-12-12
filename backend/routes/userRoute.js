const express = require('express')
const { createUser, getSingleUser, updateSingleUser, updateProfileImage, getAllUser, loginUser, loginAdmin, logoutAdmin } = require('../controller/userController')
const auth = require('../middleware/auth')
const upload = require('../middleware/upload')
const router = express.Router()

const parseProfileImage = (req, res, next) => {
    upload.single('image')(req, res, (error) => {
        if (error) {
            const status = error.code === 'LIMIT_FILE_SIZE' ? 413 : 400
            return res.status(status).json({
                success: false,
                message: error.code === 'LIMIT_FILE_SIZE'
                    ? 'Profile image must be 5 MB or smaller'
                    : error.message,
            })
        }
        next()
    })
}

router.post('/register',createUser)
router.post("/login",loginUser)
router.post("/admin-login",loginAdmin)
router.get('/get-single',auth,getSingleUser)
router.put('/update-single',auth,updateSingleUser)
router.post('/profile-image',auth,parseProfileImage,updateProfileImage)
router.get("/get-all",getAllUser)
router.get('/logout',auth,logoutAdmin)


module.exports = router