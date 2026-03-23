const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
     name: {
          type: String,
          required: [true, 'Please provide a name'],
          trim: true,
          maxlength: [50, 'Name cannot be more than 50 characters']
     },
     email: {
          type: String,
          required: [true, 'Please provide an email'],
          unique: true,
          lowercase: true,
          match: [
               /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
               'Please provide a valid email'
          ]
     },
     phone: {
          type: String,
          unique: true,
          sparse: true,
          match: [/^[0-9]{10}$/, 'Please provide a valid 10-digit phone number']
     },
     password: {
          type: String,
          required: [true, 'Please provide a password'],
          minlength: 6,
          select: false
     },
     avatar: {
          type: String,
          default: 'default-avatar.png'
     },
     avatarPublicId: {
          type: String
     },
     bio: {
          type: String,
          maxlength: [200, 'Bio cannot be more than 200 characters']
     },
     status: {
          type: String,
          enum: ['online', 'offline', 'away', 'busy'],
          default: 'offline'
     },
     lastSeen: {
          type: Date,
          default: Date.now
     },
     isVerified: {
          type: Boolean,
          default: false
     },
     verificationToken: String,
     resetPasswordToken: String,
     resetPasswordExpire: Date,
     friends: [{
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
     }],
     friendRequests: [{
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
     }],
     sentFriendRequests: [{
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
     }],
     blockedUsers: [{
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
     }],
     settings: {
          darkMode: {
               type: Boolean,
               default: false
          },
          notifications: {
               type: Boolean,
               default: true
          },
          sound: {
               type: Boolean,
               default: true
          }
     }
}, {
     timestamps: true,
     toJSON: { virtuals: true },
     toObject: { virtuals: true }
});

// Encrypt password before saving
userSchema.pre('save', async function (next) {
     if (!this.isModified('password')) {
          return next();
     }

     const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10);
     this.password = await bcrypt.hash(this.password, salt);
     next();
});

// Compare password method
userSchema.methods.comparePassword = async function (enteredPassword) {
     return await bcrypt.compare(enteredPassword, this.password);
};

// Generate JWT token
userSchema.methods.generateAuthToken = function () {
     return jwt.sign(
          { id: this._id, email: this.email, name: this.name },
          process.env.JWT_SECRET,
          { expiresIn: process.env.JWT_EXPIRE }
     );
};

// Generate refresh token
userSchema.methods.generateRefreshToken = function () {
     return jwt.sign(
          { id: this._id },
          process.env.JWT_REFRESH_SECRET,
          { expiresIn: process.env.JWT_REFRESH_EXPIRE }
     );
};

// Virtual for conversations
userSchema.virtual('conversations', {
     ref: 'Participant',
     localField: '_id',
     foreignField: 'userId'
});

module.exports = mongoose.model('User', userSchema);