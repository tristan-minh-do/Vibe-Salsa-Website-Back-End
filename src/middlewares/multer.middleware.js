// HANDLING FILE UPLOADS

import multer from "multer"
import path from "path";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.resolve('public/temp'))
    },
    filename : function (req, file, cb) {
        // TODO: for users
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix+path.extname(file.originalname))
    }
})

export const upload = multer({
    storage
})
