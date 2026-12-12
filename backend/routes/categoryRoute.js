const express = require('express')
const {createCategory, getSingleCategory, getAllCategory} = require('../controller/categoryController')
const router = express.Router()
const auth = require('../middleware/auth')
const upload = require('../middleware/upload')
const onlyAdmin = require('../middleware/onlyAdmin')

router.post('/add',auth,onlyAdmin,upload.single('image'),createCategory)
router.get('/get-single',getSingleCategory)
router.get('/get-all',getAllCategory)
module.exports = router