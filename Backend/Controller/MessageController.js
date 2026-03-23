const Message = require('../Model/MessageModel');
const Conversation = require('../Model/ConversationModel');
const Participant = require('../Model/ParticipantModel');

// @desc    Send message
// @route   POST /api/messages
// @access  Private
exports.sendMessage = async (req, res) => {
     try {
          const { conversationId, content, type = 'text', attachments = [] } = req.body;

          console.log('Sending message:', { conversationId, type, sender: req.user.id });

          // Check if user is participant
          const isParticipant = await Participant.findOne({
               userId: req.user.id,
               conversationId
          });

          if (!isParticipant) {
               return res.status(403).json({
                    success: false,
                    message: 'Not a participant of this conversation'
               });
          }

          // Create message
          const message = await Message.create({
               conversationId,
               senderId: req.user.id,
               content,
               type,
               attachments,
               readBy: [{ userId: req.user.id, readAt: new Date() }]
          });

          // Update conversation last message
          await Conversation.findByIdAndUpdate(conversationId, {
               lastMessage: message._id,
               lastMessageAt: new Date()
          });

          // Populate sender info
          const populatedMessage = await Message.findById(message._id)
               .populate('senderId', 'name email avatar')
               .populate('readBy.userId', 'name email avatar');

          res.status(201).json({
               success: true,
               data: populatedMessage
          });

     } catch (error) {
          console.error('Send message error:', error);
          res.status(500).json({
               success: false,
               message: 'Error sending message',
               error: error.message
          });
     }
};

// @desc    Get messages for conversation
// @route   GET /api/messages/:conversationId
// @access  Private
exports.getMessages = async (req, res) => {
     try {
          const { conversationId } = req.params;
          const { page = 1, limit = 50 } = req.query;

          console.log('Fetching messages for conversation:', conversationId);

          // Check if user is participant
          const isParticipant = await Participant.findOne({
               userId: req.user.id,
               conversationId
          });

          if (!isParticipant) {
               return res.status(403).json({
                    success: false,
                    message: 'Not a participant of this conversation'
               });
          }

          const skip = (page - 1) * limit;

          const messages = await Message.find({
               conversationId,
               isDeleted: false
          })
               .sort('-createdAt')
               .skip(skip)
               .limit(parseInt(limit))
               .populate('senderId', 'name email avatar')
               .populate('readBy.userId', 'name email avatar')
               .lean();

          const total = await Message.countDocuments({ conversationId });

          res.status(200).json({
               success: true,
               data: messages.reverse(), // Return in chronological order
               pagination: {
                    page: parseInt(page),
                    limit: parseInt(limit),
                    total,
                    pages: Math.ceil(total / limit)
               }
          });

     } catch (error) {
          console.error('Get messages error:', error);
          res.status(500).json({
               success: false,
               message: 'Error fetching messages',
               error: error.message
          });
     }
};

// @desc    Mark messages as read
// @route   POST /api/messages/read/:conversationId
// @access  Private
exports.markAsRead = async (req, res) => {
     try {
          const { conversationId } = req.params;

          console.log('Marking messages as read:', { conversationId, userId: req.user.id });

          // Update all unread messages
          await Message.updateMany(
               {
                    conversationId,
                    senderId: { $ne: req.user.id },
                    'readBy.userId': { $ne: req.user.id }
               },
               {
                    $push: {
                         readBy: {
                              userId: req.user.id,
                              readAt: new Date()
                         }
                    }
               }
          );

          // Update participant last read
          await Participant.findOneAndUpdate(
               { userId: req.user.id, conversationId },
               {
                    lastReadAt: new Date()
               }
          );

          res.status(200).json({
               success: true,
               message: 'Messages marked as read'
          });

     } catch (error) {
          console.error('Mark as read error:', error);
          res.status(500).json({
               success: false,
               message: 'Error marking messages as read'
          });
     }
};

// @desc    Delete message
// @route   DELETE /api/messages/:messageId
// @access  Private
exports.deleteMessage = async (req, res) => {
     try {
          const { messageId } = req.params;
          const { deleteForEveryone = false } = req.body;

          console.log('Deleting message:', { messageId, userId: req.user.id, deleteForEveryone });

          const message = await Message.findById(messageId);

          if (!message) {
               return res.status(404).json({
                    success: false,
                    message: 'Message not found'
               });
          }

          // Check if user is sender
          if (message.senderId.toString() === req.user.id) {
               if (deleteForEveryone) {
                    // Delete for everyone
                    await message.deleteOne();
               } else {
                    // Delete for self only
                    message.isDeleted = true;
                    await message.save();
               }
          } else {
               // Delete for self only (for non-senders)
               message.deletedFor = message.deletedFor || [];
               message.deletedFor.push(req.user.id);
               await message.save();
          }

          res.status(200).json({
               success: true,
               message: 'Message deleted successfully'
          });

     } catch (error) {
          console.error('Delete message error:', error);
          res.status(500).json({
               success: false,
               message: 'Error deleting message',
               error: error.message
          });
     }
};

// @desc    Add reaction to message
// @route   POST /api/messages/:messageId/reactions
// @access  Private
exports.addReaction = async (req, res) => {
     try {
          const { messageId } = req.params;
          const { emoji } = req.body;

          console.log('Adding reaction:', { messageId, emoji, userId: req.user.id });

          const message = await Message.findById(messageId);

          if (!message) {
               return res.status(404).json({
                    success: false,
                    message: 'Message not found'
               });
          }

          // Initialize reactions array if it doesn't exist
          message.reactions = message.reactions || [];

          // Check if reaction exists
          const existingReactionIndex = message.reactions.findIndex(
               r => r.userId.toString() === req.user.id && r.emoji === emoji
          );

          if (existingReactionIndex > -1) {
               // Remove reaction
               message.reactions.splice(existingReactionIndex, 1);
          } else {
               // Add reaction
               message.reactions.push({
                    userId: req.user.id,
                    emoji,
                    createdAt: new Date()
               });
          }

          await message.save();

          res.status(200).json({
               success: true,
               data: message.reactions
          });

     } catch (error) {
          console.error('Add reaction error:', error);
          res.status(500).json({
               success: false,
               message: 'Error adding reaction',
               error: error.message
          });
     }
};