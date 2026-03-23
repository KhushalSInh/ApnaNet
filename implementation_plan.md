# Friend Requests and Sidebar Deduplication Plan

This plan introduces a friend system and fixes the duplicate direct conversation issue.

## Proposed Changes

### Backend Changes

#### [MODIFY] [d:\GIt\ApnaNet\backend\Model\UserModel.js](file:///d:/GIt/ApnaNet/backend/Model/UserModel.js)
- Add `friendRequests` array to the schema (references to [User](file:///d:/GIt/ApnaNet/backend/Controller/UserController.js#13-82)).
- (The `friends` array already exists).

#### [MODIFY] [d:\GIt\ApnaNet\backend\Controller\UserController.js](file:///d:/GIt/ApnaNet/backend/Controller/UserController.js)
- Add `sendFriendRequest(req, res)`: Push current user's ID to target user's `friendRequests`.
- Add `acceptFriendRequest(req, res)`: Remove from `friendRequests` and add both users to each other's `friends` arrays.
- Add `rejectFriendRequest(req, res)`: Remove from `friendRequests`.
- Add `getFriendRequests(req, res)`: Return populated `friendRequests` array for the current user.
- Add `getFriends(req, res)`: Return populated `friends` array for the current user.

#### [MODIFY] [d:\GIt\ApnaNet\backend\Routes\Route.js](file:///d:/GIt/ApnaNet/backend/Routes/Route.js)
- Add `POST /api/users/friend-request/:userId`
- Add `POST /api/users/friend-request/:userId/accept`
- Add `POST /api/users/friend-request/:userId/reject`
- Add `GET /api/users/friend-requests`
- Add `GET /api/users/friends`

#### [MODIFY] [d:\GIt\ApnaNet\backend\Controller\ConversationController.js](file:///d:/GIt/ApnaNet/backend/Controller/ConversationController.js)
- Fix [createConversation()](file:///d:/GIt/ApnaNet/backend/Controller/ConversationController.js#99-172): The current code checks for existing direct chats using `Conversation.findOne({ participants: ... })`. However, `participants` is a virtual field. Instead, find common `conversationId`s in the `Participant` collection for both users, and then check `Conversation.findOne({ _id: { $in: commonIds }, type: 'direct' })`. This entirely prevents identical direct chats in the future.

---

### Frontend Changes

#### [MODIFY] `d:\GIt\ApnaNet\Frontend\ApnaNet\src\services\api.js`
- Add the new friend request related endpoint calls inside `userAPI`.

#### [MODIFY] [d:\GIt\ApnaNet\Frontend\ApnaNet\src\hooks\useChat.js](file:///d:/GIt/ApnaNet/Frontend/ApnaNet/src/hooks/useChat.js)
- Add state variables `friendRequests` and `friends`.
- Add functions to fetch friends, fetch friend requests, send request, accept, reject.
- Deduplicate the `conversations` array locally inside `setConversations` as a fallback, ensuring older duplicate chats are merged or only the latest one is shown per user.

#### [MODIFY] [d:\GIt\ApnaNet\Frontend\ApnaNet\src\Components\ChatDashboard.jsx](file:///d:/GIt/ApnaNet/Frontend/ApnaNet/src/Components/ChatDashboard.jsx)
- **Fix Duplicates**: Map the `displayConversations` to hide any duplicates (group by `otherParticipant._id`).
- **Friend Modal / Plus Button**: Update the existing `+` button in the sidebar to open a dedicated modal or dropdown with tabs: "Search Users" (to send requests), "Friend Requests" (to accept/reject), and "Friends" (to quickly message).
- **Start Chat**: Ensure that starting a chat requires the users to be friends, or adjust the UI to explicitly show who is a friend.

## Verification Plan

### Automated Tests
- Restart backend and frontend servers explicitly.

### Manual Verification
1. **Deduplication Check**: Open ChatDashboard and observe that previously duplicated user conversations on the left sidebar are collapsed into a single entry for each user.
2. **Search Users**: Click the `+` icon to search for users. Ensure they show an "Add Friend" button instead of immediately creating a conversation.
3. **Friend Request**: Send a friend request. Log in as the other user and observe the "Friend Request" section showing the pending request.
4. **Accept Request**: Click "Accept" which should update both users' friend list. Verify backend collection.
5. **Start Chat**: Click on the new friend to start sending messages, verify only 1 direct conversation gets created in DB.
