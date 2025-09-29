const express = require('express');
const multer = require('multer');
const path = require('path');

const router = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(
            null,
            file.fieldname + '-' + Date.now() + path.extname(file.originalname)
        );
    }
});

function fileFilter(req, file, cb){
    const allowedType = [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel'
    ];
    if (allowedType.includes(file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error('Only Excel files are allowed! '), false);
    }
}

const upload = multer({
    storage : storage,
    fileFilter : fileFilter,
    limits: {fileSize: 5 * 1024 * 1024}
});

router.post('/', upload.single('excelFile'), (req, res) =>{
    if (!req.file) {
        return res.status(400).json({ message: 'File not uploaded! '});
    }
    res.status(200).json({
        message: 'File uploaded sucessfully!',
        file: req.file
    });
} );

module.exports = router;