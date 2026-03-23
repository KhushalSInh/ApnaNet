const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
     conversationId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Conversation',
          required: true
     },
     senderId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
     },
     content: {
          type: String,
          trim: true,
          maxlength: [5000, 'Message cannot be more than 5000 characters']
     },
     type: {
          type: String,
          enum: ['text', 'image', 'file', 'audio', 'video', 'system'],
          default: 'text'
     },
     attachments: [{
          url: String,
          publicId: String,
          fileName: String,
          fileType: String,
          fileSize: Number,
          thumbnail: String
     }],
     replyTo: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Message'
     },
     forwardedFrom: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Message'
     },
     readBy: [{
          userId: {
               type: mongoose.Schema.Types.ObjectId,
               ref: 'User'
          },
          readAt: {
               type: Date,
               default: Date.now
          }
     }],
     deliveredTo: [{
          userId: {
               type: mongoose.Schema.Types.ObjectId,
               ref: 'User'
          },
          deliveredAt: {
               type: Date,
               default: Date.now
          }
     }],
     isEdited: {
          type: Boolean,
          default: false
     },
     editedAt: Date,
     isDeleted: {
          type: Boolean,
          default: false
     },
     deletedFor: [{
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
     }],
     reactions: [{
          userId: {
               type: mongoose.Schema.Types.ObjectId,
               ref: 'User'
          },
          emoji: String,
          createdAt: {
               type: Date,
               default: Date.now
          }
     }],
     metadata: {
          type: Map,
          of: mongoose.Schema.Types.Mixed
     }
}, {
     timestamps: true
});

// Index for efficient querying
messageSchema.index({ conversationId: 1, createdAt: -1 });
messageSchema.index({ senderId: 1, createdAt: -1 });

module.exports = mongoose.model('Message', messageSchema);