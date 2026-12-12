const express = require('express')
const { createNotification } = require('../controller/notificationController')
// const auth = require('../middleware/auth')
const router = express.Router()

router.post('/notification',createNotification)

module.exports = router