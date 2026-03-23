const { body, validationResult } = require('express-validator');

// Validation rules for registration
exports.registerValidation = [
     body('name')
          .notEmpty().withMessage('Name is required')
          .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),

     body('email')
          .notEmpty().withMessage('Email is required')
          .isEmail().withMessage('Please provide a valid email')
          .normalizeEmail(),

     body('password')
          .notEmpty().withMessage('Password is required')
          .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
          .matches(/^(?=.*[A-Za-z])(?=.*\d)/).withMessage('Password must contain at least one letter and one number'),

     body('phone')
          .optional()
          .matches(/^[0-9]{10}$/).withMessage('Please provide a valid 10-digit phone number')
];

// Validation rules for login
exports.loginValidation = [
     body('email')
          .notEmpty().withMessage('Email is required')
          .isEmail().withMessage('Please provide a valid email')
          .normalizeEmail(),

     body('password')
          .notEmpty().withMessage('Password is required')
];

// Validation rules for message
exports.messageValidation = [
     body('content')
          .optional()
          .isLength({ max: 5000 }).withMessage('Message cannot exceed 5000 characters'),

     body('conversationId')
          .notEmpty().withMessage('Conversation ID is required')
          .isMongoId().withMessage('Invalid conversation ID')
];

// Validation rules for conversation
exports.conversationValidation = [
     body('type')
          .notEmpty().withMessage('Conversation type is required')
          .isIn(['direct', 'group']).withMessage('Invalid conversation type'),

     body('participantIds')
          .isArray().withMessage('Participant IDs must be an array')
          .notEmpty().withMessage('At least one participant is required'),

     body('participantIds.*')
          .isMongoId().withMessage('Invalid participant ID'),

     body('name')
          .if(body('type').equals('group'))
          .notEmpty().withMessage('Group name is required for group conversations')
          .isLength({ max: 100 }).withMessage('Group name cannot exceed 100 characters')
];

// Middleware to check validation results
exports.validate = (req, res, next) => {
     const errors = validationResult(req);
     if (!errors.isEmpty()) {
          return res.status(400).json({
               success: false,
               errors: errors.array()
          });
     }
     next();
};