const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
     type: {
          type: String,
          enum: ['direct', 'group'],
          default: 'direct'
     },
     name: {
          type: String,
          trim: true,
          maxlength: [100, 'Group name cannot be more than 100 characters']
     },
     avatar: {
          type: String,
          default: 'default-group.png'
     },
     avatarPublicId: String,
     createdBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
     },
     adminIds: [{
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
     }],
     description: {
          type: String,
          maxlength: [500, 'Description cannot be more than 500 characters']
     },
     lastMessage: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Message'
     },
     lastMessageAt: {
          type: Date,
          default: Date.now
     },
     isArchived: {
          type: Boolean,
          default: false
     }
}, {
     timestamps: true,
     toJSON: { virtuals: true },
     toObject: { virtuals: true }
});

// Virtual for participants
conversationSchema.virtual('participants', {
     ref: 'Participant',
     localField: '_id',
     foreignField: 'conversationId'
});

// Virtual for messages
conversationSchema.virtual('messages', {
     ref: 'Message',
     localField: '_id',
     foreignField: 'conversationId'
});

module.exports = mongoose.model('Conversation', conversationSchema);