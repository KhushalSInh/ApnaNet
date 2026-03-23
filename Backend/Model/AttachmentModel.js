const mongoose = require('mongoose');

const attachmentSchema = new mongoose.Schema({
     messageId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Message',
          required: true
     },
     userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
     },
     fileName: {
          type: String,
          required: true
     },
     fileType: {
          type: String,
          required: true
     },
     fileSize: {
          type: Number,
          required: true
     },
     url: {
          type: String,
          required: true
     },
     publicId: String,
     thumbnail: String,
     width: Number,
     height: Number,
     duration: Number, // For audio/video
     isDeleted: {
          type: Boolean,
          default: false
     }
}, {
     timestamps: true
});

module.exports = mongoose.model('Attachment', attachmentSchema);