const multer = require('multer')

const storage = multer.diskStorage({})

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024,
    },
    fileFilter: (req, file, callback) => {
        if (!['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(file.mimetype)) {
            return callback(new Error('Only JPEG, PNG, GIF, or WEBP images are allowed.'))
        }
        callback(null, true)
    },
})

module.exports = upload