const mongoose = require('mongoose');

const participantSchema = new mongoose.Schema({
     userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
     },
     conversationId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Conversation',
          required: true
     },
     role: {
          type: String,
          enum: ['admin', 'member'],
          default: 'member'
     },
     joinedAt: {
          type: Date,
          default: Date.now
     },
     lastReadMessageId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Message'
     },
     lastReadAt: {
          type: Date
     },
     isMuted: {
          type: Boolean,
          default: false
     },
     mutedUntil: Date,
     isArchived: {
          type: Boolean,
          default: false
     },
     nickname: String
}, {
     timestamps: true
});

// Compound index to ensure unique participant per conversation
participantSchema.index({ userId: 1, conversationId: 1 }, { unique: true });

module.exports = mongoose.model('Participant', participantSchema);