const multer = require('multer');
const path = require('path');

// Configure storage
const storage = multer.diskStorage({
     destination: function (req, file, cb) {
          let uploadPath = 'uploads/';

          if (file.mimetype.startsWith('image/')) {
               uploadPath += 'images';
          } else if (file.mimetype.startsWith('video/')) {
               uploadPath += 'videos';
          } else if (file.mimetype.startsWith('audio/')) {
               uploadPath += 'audio';
          } else {
               uploadPath += 'documents';
          }

          cb(null, uploadPath);
     },
     filename: function (req, file, cb) {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
          cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
     }
});

// File filter
const fileFilter = (req, file, cb) => {
     let allowedTypes = [];
     if (process.env.ALLOWED_FILE_TYPES) {
          allowedTypes = process.env.ALLOWED_FILE_TYPES.split(',');
     } else {
          // Default fallbacks if env is missing
          allowedTypes = [
               'image/jpeg', 'image/png', 'image/gif', 'image/webp',
               'application/pdf', 
               'application/msword', 
               'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
               'text/plain'
          ];
     }

     if (allowedTypes.includes(file.mimetype)) {
          cb(null, true);
     } else {
          cb(new Error(`Invalid file type: ${file.mimetype}. Allowed types: Images, PDF, DOC, DOCX.`), false);
     }
};

// Configure upload
const upload = multer({
     storage: storage,
     limits: {
          fileSize: parseInt(process.env.MAX_FILE_SIZE) || 52428800 // 50MB default
     },
     fileFilter: fileFilter
});

// Middleware for single file upload
exports.uploadSingle = (fieldName) => {
     return (req, res, next) => {
          upload.single(fieldName)(req, res, (err) => {
               if (err instanceof multer.MulterError) {
                    return res.status(400).json({
                         success: false,
                         message: `Upload error: ${err.message}`
                    });
               } else if (err) {
                    return res.status(400).json({
                         success: false,
                         message: err.message
                    });
               }
               next();
          });
     };
};

// Middleware for multiple files upload
exports.uploadMultiple = (fieldName, maxCount = 5) => {
     return (req, res, next) => {
          upload.array(fieldName, maxCount)(req, res, (err) => {
               if (err instanceof multer.MulterError) {
                    return res.status(400).json({
                         success: false,
                         message: `Upload error: ${err.message}`
                    });
               } else if (err) {
                    return res.status(400).json({
                         success: false,
                         message: err.message
                    });
               }
               next();
          });
     };
};