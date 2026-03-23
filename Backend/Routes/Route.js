const express = require('express');
const router = express.Router();

// Import Models
const User = require('../Model/UserModel');
const Participant = require('../Model/ParticipantModel'); // Add this import

// Import Controllers
const {
     register,
     login,
     refreshToken,
     logout,
     forgotPassword,
     resetPassword
} = require('../Controller/UserAuthController');

const {
     searchUsers,
     getProfile,
     updateProfile,
     getUserById,
     sendFriendRequest,
     acceptFriendRequest,
     rejectFriendRequest,
     getFriendRequests,
     getFriends
} = require('../Controller/UserController');

const {
     sendMessage,
     getMessages,
     markAsRead,
     deleteMessage,
     addReaction
} = require('../Controller/MessageController');

const {
     getConversations,
     createConversation,
     getConversationDetails
} = require('../Controller/ConversationController');

// Import Middleware
const { protect } = require('../Middleware/authMiddleware');
const {
     registerValidation,
     loginValidation,
     messageValidation,
     conversationValidation,
     validate
} = require('../Middleware/validationMiddleware');
const { uploadSingle, uploadMultiple } = require('../Middleware/uploadMiddleware');

// ========== Test Routes ==========
router.get('/test/model', async (req, res) => {
     try {
          const count = await User.countDocuments();
          res.json({
               success: true,
               message: 'Server is running',
               userCount: count
          });
     } catch (error) {
          res.status(500).json({
               success: false,
               error: error.message
          });
     }
});

// ========== Auth Routes ==========
router.post('/auth/register', registerValidation, validate, register);
router.post('/auth/login', loginValidation, validate, login);
router.post('/auth/refresh-token', refreshToken);
router.post('/auth/logout', protect, logout);
router.post('/auth/forgot-password', forgotPassword);
router.put('/auth/reset-password/:resetToken', resetPassword);

// ========== User Routes ==========
router.get('/users/profile', protect, getProfile);
router.put('/users/profile', protect, uploadSingle('avatar'), updateProfile);
router.get('/users/search', protect, searchUsers);
router.get('/users/friend-requests', protect, getFriendRequests);
router.get('/users/friends', protect, getFriends);
router.post('/users/friend-request/:userId', protect, sendFriendRequest);
router.post('/users/friend-request/:userId/accept', protect, acceptFriendRequest);
router.post('/users/friend-request/:userId/reject', protect, rejectFriendRequest);
router.get('/users/:userId', protect, getUserById);

// ========== Conversation Routes ==========
router.get('/conversations', protect, getConversations);
router.post('/conversations', protect, conversationValidation, validate, createConversation);
router.get('/conversations/:conversationId', protect, getConversationDetails);
router.put('/conversations/:conversationId/archive', protect, async (req, res) => {
     try {
          await Participant.findOneAndUpdate(
               { userId: req.user.id, conversationId: req.params.conversationId },
               { isArchived: true }
          );
          res.json({ success: true, message: 'Conversation archived' });
     } catch (error) {
          res.status(500).json({ success: false, message: error.message });
     }
});

// ========== Message Routes ==========
router.get('/messages/:conversationId', protect, getMessages);
router.post('/messages', protect, messageValidation, validate, sendMessage);
router.post('/messages/read/:conversationId', protect, markAsRead);
router.delete('/messages/:messageId', protect, deleteMessage);
router.post('/messages/:messageId/reactions', protect, addReaction);

// ========== File Upload Routes ==========
router.post('/upload', protect, uploadMultiple('files', 10), async (req, res) => {
     try {
          const files = req.files.map(file => ({
               fileName: file.originalname,
               fileType: file.mimetype,
               fileSize: file.size,
               url: file.path.replace(/\\/g, '/') // Ensure POSIX standard path
          }));
          res.json({ success: true, data: files });
     } catch (error) {
          res.status(500).json({ success: false, message: error.message });
     }
});

module.exports = router;