import React from 'react';
import { UserGroupIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';

const ConversationItem = ({ conversation, isActive, onClick }) => {
     const { user: currentUser } = useAuth();

     const formatTime = (timestamp) => {
          if (!timestamp) return '';

          const date = new Date(timestamp);
          const now = new Date();
          const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

          if (diffInDays === 0) {
               return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          } else if (diffInDays === 1) {
               return 'Yesterday';
          } else if (diffInDays < 7) {
               return date.toLocaleDateString([], { weekday: 'short' });
          } else {
               return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
          }
     };

     // Get the other participant in a direct conversation
     const getOtherParticipant = () => {
          if (conversation.type === 'group') {
               return null;
          }

          // If participants array exists
          if (conversation.participants && conversation.participants.length > 0) {
               const otherParticipant = conversation.participants.find(
                    p => p.userId?._id !== currentUser?._id && p.userId?._id !== currentUser?.id
               );
               return otherParticipant?.userId || null;
          }

          // If participantInfo exists (from your API)
          if (conversation.participantInfo) {
               return conversation.participantInfo;
          }

          return null;
     };

     const otherParticipant = getOtherParticipant();

     // Get display name - show other participant's name for direct chats
     const getDisplayName = () => {
          if (conversation.type === 'group') {
               return conversation.name || 'Group Chat';
          }
          return otherParticipant?.name || conversation.name || 'User';
     };

     // Get avatar
     const getAvatar = () => {
          if (conversation.type === 'group') {
               return (
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#5048e5]/20 to-[#5048e5]/10 flex items-center justify-center text-[#5048e5]">
                         <UserGroupIcon className="w-6 h-6" />
                    </div>
               );
          }

          const avatarUrl = otherParticipant?.avatar || conversation.avatar;
          const name = getDisplayName();

          return (
               <img
                    src={avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=5048e5&color=fff`}
                    alt={name}
                    className="h-12 w-12 rounded-full object-cover"
                    onError={(e) => {
                         e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=5048e5&color=fff`;
                    }}
               />
          );
     };

     // Get online status of other participant
     const isOtherOnline = () => {
          if (conversation.type === 'group') return false;
          return otherParticipant?.status === 'online' || conversation.online;
     };

     // Get last message preview
     const getLastMessage = () => {
          if (!conversation.lastMessage) return 'No messages yet';

          const senderId = conversation.lastMessage.senderId?._id || conversation.lastMessage.senderId;
          const isMe = senderId === currentUser?._id || senderId === currentUser?.id;
          const senderName = isMe ? 'You' : (otherParticipant?.name || 'User');
          const content = conversation.lastMessage.content || '';

          return `${senderName}: ${content}`;
     };

     return (
          <div
               onClick={onClick}
               className={`
        flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all
        ${isActive
                         ? 'bg-[#5048e5]/10 border border-[#5048e5]/20'
                         : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }
      `}
          >
               {/* Avatar */}
               <div className="relative shrink-0">
                    {getAvatar()}
                    {isOtherOnline() && (
                         <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white dark:border-slate-900 bg-green-500"></span>
                    )}
               </div>

               {/* Chat Info */}
               <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                         <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                              {getDisplayName()}
                         </p>
                         <span className="text-[10px] text-slate-400">
                              {formatTime(conversation.lastMessage?.createdAt || conversation.lastMessageAt)}
                         </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                         {getLastMessage()}
                    </p>
               </div>

               {/* Unread Badge */}
               {conversation.unreadCount > 0 && (
                    <div className="h-5 min-w-5 px-1 flex items-center justify-center bg-[#5048e5] text-white text-[10px] font-bold rounded-full">
                         {conversation.unreadCount}
                    </div>
               )}
          </div>
     );
};

export default ConversationItem;