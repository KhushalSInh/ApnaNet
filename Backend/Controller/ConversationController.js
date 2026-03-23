const Conversation = require('../Model/ConversationModel');
const Participant = require('../Model/ParticipantModel');
const User = require('../Model/UserModel');
const Message = require('../Model/MessageModel');
const mongoose = require('mongoose');

// @desc    Get user conversations
// @route   GET /api/conversations
// @access  Private
exports.getConversations = async (req, res) => {
     try {
          console.log('Fetching conversations for user:', req.user.id);

          // Find all conversations where user is a participant
          const participantRecords = await Participant.find({
               userId: req.user.id
          }).select('conversationId');

          const conversationIds = participantRecords.map(p => p.conversationId);

          // Get all conversations with populated data
          const conversations = await Conversation.find({
               _id: { $in: conversationIds }
          })
               .populate({
                    path: 'participants',
                    populate: {
                         path: 'userId',
                         select: 'name email avatar status lastSeen'
                    }
               })
               .populate({
                    path: 'lastMessage',
                    populate: {
                         path: 'senderId',
                         select: 'name email avatar'
                    }
               })
               .sort('-lastMessageAt')
               .lean();

          // For each conversation, get unread count and other participant info
          const conversationsWithDetails = await Promise.all(
               conversations.map(async (conv) => {
                    // Get participant's last read
                    const participant = await Participant.findOne({
                         userId: req.user.id,
                         conversationId: conv._id
                    }).lean();

                    // Count unread messages
                    const unreadCount = await Message.countDocuments({
                         conversationId: conv._id,
                         createdAt: { $gt: participant?.lastReadAt || new Date(0) },
                         senderId: { $ne: req.user.id }
                    });

                    // For direct conversations, get the other participant's info
                    let otherParticipant = null;
                    if (conv.type === 'direct') {
                         const otherParticipantRecord = conv.participants?.find(
                              p => p.userId?._id.toString() !== req.user.id.toString()
                         );
                         otherParticipant = otherParticipantRecord?.userId || null;
                    }

                    return {
                         ...conv,
                         unreadCount,
                         otherParticipant,
                         // For frontend compatibility
                         name: conv.type === 'direct'
                              ? otherParticipant?.name || 'User'
                              : conv.name || 'Group Chat',
                         avatar: conv.type === 'direct'
                              ? otherParticipant?.avatar
                              : conv.avatar,
                         online: otherParticipant?.status === 'online'
                    };
               })
          );

          res.status(200).json({
               success: true,
               count: conversationsWithDetails.length,
               data: conversationsWithDetails
          });

     } catch (error) {
          console.error('Get conversations error:', error);
          res.status(500).json({
               success: false,
               message: 'Error fetching conversations',
               error: error.message
          });
     }
};

// @desc    Create new conversation
// @route   POST /api/conversations
// @access  Private
exports.createConversation = async (req, res) => {
     try {
          const { participantIds, type, name } = req.body;

          console.log('Creating conversation:', { participantIds, type, name, creator: req.user.id });

          // Check if direct conversation already exists
          if (type === 'direct') {
               const targetUserId = participantIds[0];

               // Find all conversation IDs for current user
               const p1Logs = await Participant.find({ userId: req.user.id }).select('conversationId');
               // Find all conversation IDs for target user
               const p2Logs = await Participant.find({ userId: targetUserId }).select('conversationId');

               const p1ConvIds = p1Logs.map(p => p.conversationId.toString());
               const commonConvIds = p2Logs
                    .filter(p => p1ConvIds.includes(p.conversationId.toString()))
                    .map(p => p.conversationId);

               if (commonConvIds.length > 0) {
                    const existingConversation = await Conversation.findOne({
                         _id: { $in: commonConvIds },
                         type: 'direct'
                    }).populate({
                         path: 'participants',
                         populate: {
                              path: 'userId',
                              select: 'name email avatar status'
                         }
                    });

                    if (existingConversation) {
                         return res.status(200).json({
                              success: true,
                              data: existingConversation,
                              message: 'Conversation already exists'
                         });
                    }
               }
          }

          // Create new conversation
          const conversation = await Conversation.create({
               type,
               name: type === 'group' ? name : null,
               createdBy: req.user.id,
               adminIds: type === 'group' ? [req.user.id] : []
          });

          // Add participants
          const allParticipants = [req.user.id, ...participantIds];
          const participantDocs = allParticipants.map(userId => ({
               userId,
               conversationId: conversation._id,
               role: userId === req.user.id && type === 'group' ? 'admin' : 'member',
               joinedAt: new Date()
          }));

          await Participant.insertMany(participantDocs);

          // Populate and return
          const populatedConversation = await Conversation.findById(conversation._id)
               .populate({
                    path: 'participants',
                    populate: {
                         path: 'userId',
                         select: 'name email avatar status'
                    }
               });

          res.status(201).json({
               success: true,
               data: populatedConversation
          });

     } catch (error) {
          console.error('Create conversation error:', error);
          res.status(500).json({
               success: false,
               message: 'Error creating conversation',
               error: error.message
          });
     }
};

// @desc    Get conversation details
// @route   GET /api/conversations/:conversationId
// @access  Private
exports.getConversationDetails = async (req, res) => {
     try {
          const { conversationId } = req.params;

          const conversation = await Conversation.findById(conversationId)
               .populate({
                    path: 'participants',
                    populate: {
                         path: 'userId',
                         select: 'name email avatar status lastSeen bio'
                    }
               })
               .populate({
                    path: 'lastMessage',
                    populate: {
                         path: 'senderId',
                         select: 'name email avatar'
                    }
               });

          if (!conversation) {
               return res.status(404).json({
                    success: false,
                    message: 'Conversation not found'
               });
          }

          res.status(200).json({
               success: true,
               data: conversation
          });

     } catch (error) {
          console.error('Get conversation error:', error);
          res.status(500).json({
               success: false,
               message: 'Error fetching conversation'
          });
     }
};

// @desc    Archive conversation
// @route   PUT /api/conversations/:conversationId/archive
// @access  Private
exports.archiveConversation = async (req, res) => {
     try {
          const { conversationId } = req.params;

          await Participant.findOneAndUpdate(
               { userId: req.user.id, conversationId },
               { isArchived: true }
          );

          res.status(200).json({
               success: true,
               message: 'Conversation archived'
          });

     } catch (error) {
          console.error('Archive conversation error:', error);
          res.status(500).json({
               success: false,
               message: 'Error archiving conversation'
          });
     }
};