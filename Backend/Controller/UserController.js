// Try different import approaches
let User;
try {
     User = require('../Model/UserModel');
     console.log('✅ User model loaded successfully:', User ? 'Yes' : 'No');
     console.log('User model type:', typeof User);
     console.log('User model functions:', Object.keys(User));
} catch (importError) {
     console.error('❌ Error importing User model:', importError.message);
     console.error('Import error stack:', importError.stack);
}

// @desc    Search users by name or email
// @route   GET /api/users/search
// @access  Private
exports.searchUsers = async (req, res) => {
     try {
          console.log('=== Search Users Debug ===');
          console.log('1. User model exists?', !!User);

          if (!User) {
               console.log('2. User model is undefined!');
               return res.status(500).json({
                    success: false,
                    message: 'User model not loaded properly',
                    debug: 'Check if Model/UserModel.js exists and exports correctly'
               });
          }

          console.log('3. Request query:', req.query);
          console.log('4. User from token:', req.user?.id);

          const { q } = req.query;

          if (!q || q.trim() === '') {
               return res.status(400).json({
                    success: false,
                    message: 'Search query is required'
               });
          }

          console.log('5. Searching for:', q);
          console.log('6. Excluding user ID:', req.user.id);

          // Search for users excluding the current user
          const users = await User.find({
               $and: [
                    {
                         $or: [
                              { name: { $regex: q, $options: 'i' } },
                              { email: { $regex: q, $options: 'i' } }
                         ]
                    },
                    { _id: { $ne: req.user.id } }
               ]
          })
               .select('name email avatar status lastSeen')
               .limit(20);

          console.log(`7. Found ${users.length} users`);

          res.status(200).json({
               success: true,
               count: users.length,
               data: users
          });

     } catch (error) {
          console.error('❌ Search users error:', error);
          console.error('Error name:', error.name);
          console.error('Error message:', error.message);
          console.error('Error stack:', error.stack);

          res.status(500).json({
               success: false,
               message: 'Error searching users',
               error: error.message,
               stack: error.stack
          });
     }
};

// ... rest of your controller code remains the same

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res) => {
     try {
          const user = await User.findById(req.user.id)
               .select('-password -resetPasswordToken -resetPasswordExpire -verificationToken');

          if (!user) {
               return res.status(404).json({
                    success: false,
                    message: 'User not found'
               });
          }

          res.status(200).json({
               success: true,
               data: user
          });
     } catch (error) {
          console.error('Get profile error:', error);
          res.status(500).json({
               success: false,
               message: 'Error fetching profile'
          });
     }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res) => {
     try {
          const { name, phone, bio, settings } = req.body;

          const updateData = {};
          if (name) updateData.name = name;
          if (phone) updateData.phone = phone;
          if (bio) updateData.bio = bio;
          if (settings) updateData.settings = settings;

          const user = await User.findByIdAndUpdate(
               req.user.id,
               updateData,
               { new: true, runValidators: true }
          ).select('-password');

          if (!user) {
               return res.status(404).json({
                    success: false,
                    message: 'User not found'
               });
          }

          res.status(200).json({
               success: true,
               data: user
          });
     } catch (error) {
          console.error('Update profile error:', error);
          res.status(500).json({
               success: false,
               message: 'Error updating profile'
          });
     }
};

// @desc    Get user by ID
// @route   GET /api/users/:userId
// @access  Private
exports.getUserById = async (req, res) => {
     try {
          const user = await User.findById(req.params.userId)
               .select('name email avatar status lastSeen bio');

          if (!user) {
               return res.status(404).json({
                    success: false,
                    message: 'User not found'
               });
          }

          res.status(200).json({
               success: true,
               data: user
          });
     } catch (error) {
          console.error('Get user by ID error:', error);
          res.status(500).json({
               success: false,
               message: 'Error fetching user'
          });
     }
};

// @desc    Send a friend request
// @route   POST /api/users/friend-request/:userId
// @access  Private
exports.sendFriendRequest = async (req, res) => {
     try {
          const targetUserId = req.params.userId;
          const currentUserId = req.user.id;

          if (targetUserId === currentUserId) {
               return res.status(400).json({ success: false, message: "Cannot send request to yourself" });
          }

          const targetUser = await User.findById(targetUserId);
          const currentUser = await User.findById(currentUserId);

          if (!targetUser) return res.status(404).json({ success: false, message: "User not found" });

          // Check if already friends
          if (currentUser.friends.includes(targetUserId)) {
               return res.status(400).json({ success: false, message: "Already friends" });
          }

          // Check if request already sent
          if (currentUser.sentFriendRequests.includes(targetUserId)) {
               return res.status(400).json({ success: false, message: "Request already sent" });
          }

          // Check if request already received from them
          if (currentUser.friendRequests.includes(targetUserId)) {
               return res.status(400).json({ success: false, message: "They already sent you a request, please accept it." });
          }

          currentUser.sentFriendRequests.push(targetUserId);
          targetUser.friendRequests.push(currentUserId);

          await currentUser.save();
          await targetUser.save();

          res.status(200).json({ success: true, message: "Friend request sent" });
     } catch (error) {
          console.error("Send friend request error:", error);
          res.status(500).json({ success: false, message: "Error sending request" });
     }
};

// @desc    Accept a friend request
// @route   POST /api/users/friend-request/:userId/accept
// @access  Private
exports.acceptFriendRequest = async (req, res) => {
     try {
          const targetUserId = req.params.userId;
          const currentUserId = req.user.id;

          const currentUser = await User.findById(currentUserId);
          const targetUser = await User.findById(targetUserId);

          if (!currentUser.friendRequests.includes(targetUserId)) {
               return res.status(400).json({ success: false, message: "No pending request from this user" });
          }

          // Remove from requests
          currentUser.friendRequests = currentUser.friendRequests.filter(id => id.toString() !== targetUserId.toString());
          targetUser.sentFriendRequests = targetUser.sentFriendRequests.filter(id => id.toString() !== currentUserId.toString());

          // Add to friends
          if (!currentUser.friends.includes(targetUserId)) currentUser.friends.push(targetUserId);
          if (!targetUser.friends.includes(currentUserId)) targetUser.friends.push(currentUserId);

          await currentUser.save();
          await targetUser.save();

          res.status(200).json({ success: true, message: "Friend request accepted" });
     } catch (error) {
          console.error("Accept friend request error:", error);
          res.status(500).json({ success: false, message: "Error accepting request" });
     }
};

// @desc    Reject a friend request
// @route   POST /api/users/friend-request/:userId/reject
// @access  Private
exports.rejectFriendRequest = async (req, res) => {
     try {
          const targetUserId = req.params.userId;
          const currentUserId = req.user.id;

          const currentUser = await User.findById(currentUserId);
          const targetUser = await User.findById(targetUserId);

          if (!currentUser.friendRequests.includes(targetUserId)) {
               return res.status(400).json({ success: false, message: "No pending request from this user" });
          }

          // Remove from requests
          currentUser.friendRequests = currentUser.friendRequests.filter(id => id.toString() !== targetUserId.toString());
          if (targetUser) {
               targetUser.sentFriendRequests = targetUser.sentFriendRequests.filter(id => id.toString() !== currentUserId.toString());
               await targetUser.save();
          }

          await currentUser.save();

          res.status(200).json({ success: true, message: "Friend request rejected" });
     } catch (error) {
          console.error("Reject friend request error:", error);
          res.status(500).json({ success: false, message: "Error rejecting request" });
     }
};

// @desc    Get friend requests
// @route   GET /api/users/friend-requests
// @access  Private
exports.getFriendRequests = async (req, res) => {
     try {
          const user = await User.findById(req.user.id).populate('friendRequests', 'name email avatar status');
          res.status(200).json({ success: true, data: user.friendRequests });
     } catch (error) {
          console.error("Get friend requests error:", error);
          res.status(500).json({ success: false, message: "Error fetching friend requests" });
     }
};

// @desc    Get friends list
// @route   GET /api/users/friends
// @access  Private
exports.getFriends = async (req, res) => {
     try {
          const user = await User.findById(req.user.id).populate('friends', 'name email avatar status lastSeen bio');
          res.status(200).json({ success: true, data: user.friends });
     } catch (error) {
          console.error("Get friends error:", error);
          res.status(500).json({ success: false, message: "Error fetching friends" });
     }
};