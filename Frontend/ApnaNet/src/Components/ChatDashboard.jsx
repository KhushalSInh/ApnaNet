import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useChat } from '../hooks/useChat';
import { useAuth } from '../context/AuthContext';
import {
     MagnifyingGlassIcon,
     PlusIcon,
     PaperAirplaneIcon,
     UserGroupIcon,
     BellIcon,
     ArrowLeftIcon,
     PhotoIcon,
     PaperClipIcon,
     FaceSmileIcon,
     EllipsisVerticalIcon,
     CheckIcon,
     XMarkIcon,
} from '@heroicons/react/24/outline';
import Swal from 'sweetalert2';
import ConversationItem from './ConversationItem';
import Message from './Message';
import SearchResults from './SearchResults';
import { userAPI } from '../services/api';

const ChatDashboard = () => {
     const {
          conversations,
          currentConversation,
          messages,
          loading,
          error,
          users,
          searchQuery,
          setSearchQuery,
          selectConversation,
          sendMessage,
          startConversation,
          loadMoreMessages,
          deleteMessage,
          refreshConversations,
          currentUser,
          friends = [],
          friendRequests = [],
          sendFriendRequest,
          acceptFriendRequest,
          rejectFriendRequest,
          refreshFriendsInfo,
     } = useChat();

     const { logout } = useAuth();
     const [newMessage, setNewMessage] = useState('');
     const [showUserSearch, setShowUserSearch] = useState(false);
     const [showFriendsModal, setShowFriendsModal] = useState(false);
     const [activeTab, setActiveTab] = useState('friends'); // friends, requests, search
     const [sentRequestsLocal, setSentRequestsLocal] = useState(new Set());
     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
     const [isTyping, setIsTyping] = useState(false);
     const [selectedFile, setSelectedFile] = useState(null);
     const [isUploading, setIsUploading] = useState(false);
     const fileInputRef = useRef(null);
     const messagesEndRef = useRef(null);
     const messageInputRef = useRef(null);
     const messagesContainerRef = useRef(null);

     // Local storage caching for chat history
     const [cachedConversations, setCachedConversations] = useState(() => {
          try {
               const saved = localStorage.getItem('chat_conversations');
               return saved ? JSON.parse(saved) : [];
          } catch (e) {
               return [];
          }
     });

     const [cachedMessages, setCachedMessages] = useState({});

     // Sync conversations to local storage
     useEffect(() => {
          if (conversations && conversations.length > 0) {
               localStorage.setItem('chat_conversations', JSON.stringify(conversations));
               setCachedConversations(conversations);
          }
     }, [conversations]);

     // Sync messages to local storage and load from cache
     useEffect(() => {
          if (currentConversation) {
               const convId = currentConversation._id || currentConversation.id;
               
               // Read from cache if not already in state
               if (!cachedMessages[convId]) {
                    try {
                         const saved = localStorage.getItem(`chat_messages_${convId}`);
                         if (saved) {
                              setCachedMessages(prev => ({ ...prev, [convId]: JSON.parse(saved) }));
                         }
                    } catch (e) {}
               }

               // Save to cache when messages update
               if (messages && messages.length > 0) {
                    localStorage.setItem(`chat_messages_${convId}`, JSON.stringify(messages));
                    setCachedMessages(prev => ({ ...prev, [convId]: messages }));
               } else if (!loading && messages && messages.length === 0) {
                    // Handle empty messages when fully loaded (e.g. wiped)
                    localStorage.removeItem(`chat_messages_${convId}`);
                    setCachedMessages(prev => ({ ...prev, [convId]: [] }));
               }
          }
     }, [messages, currentConversation, loading]);

     const displayConversations = conversations.length > 0 ? conversations : cachedConversations;
     const currentConvId = currentConversation?._id || currentConversation?.id;
     const displayMessages = messages.length > 0 ? messages : (cachedMessages[currentConvId] || []);

     // Scroll to bottom when messages change
     useEffect(() => {
          if (messagesContainerRef.current) {
               const { scrollHeight, clientHeight } = messagesContainerRef.current;
               messagesContainerRef.current.scrollTop = scrollHeight - clientHeight;
          }
     }, [displayMessages]);

     // Handle infinite scroll
     const handleScroll = useCallback(() => {
          if (!messagesContainerRef.current || loading) return;

          const { scrollTop } = messagesContainerRef.current;
          if (scrollTop === 0) {
               loadMoreMessages();
          }
     }, [loadMoreMessages, loading]);

     useEffect(() => {
          const container = messagesContainerRef.current;
          if (container) {
               container.addEventListener('scroll', handleScroll);
               return () => container.removeEventListener('scroll', handleScroll);
          }
     }, [handleScroll]);

     const handleSendMessage = async (e) => {
          e.preventDefault();
          if ((!newMessage.trim() && !selectedFile) || !currentConversation || isUploading) return;

          try {
               setIsUploading(true);
               let attachments = [];
               let messageType = 'text';

               if (selectedFile) {
                    const formData = new FormData();
                    formData.append('files', selectedFile);

                    const res = await userAPI.uploadFile(formData);
                    attachments = res.data.data;
                    messageType = selectedFile.type.startsWith('image/') ? 'image' : 'file';
               }

               await sendMessage(
                    currentConversation._id || currentConversation.id,
                    newMessage,
                    messageType,
                    attachments
               );
               setNewMessage('');
               setSelectedFile(null);
               messageInputRef.current?.focus();
          } catch (error) {
               console.error('Failed to send message:', error);
               Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to send message.' });
          } finally {
               setIsUploading(false);
          }
     };

     const handleKeyPress = (e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
               e.preventDefault();
               handleSendMessage(e);
          }
     };

     const handleSelectUser = async (user) => {
          await startConversation(user);
          setShowUserSearch(false);
          setSearchQuery('');
     };

     const handleLogout = async () => {
          await logout();
     };

     // Render modal for friends features
     const renderFriendsModal = () => {
          if (!showFriendsModal) return null;

          return (
               <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl flex flex-col max-h-[80vh]">
                         <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800">
                              <h2 className="text-xl font-bold text-slate-800 dark:text-white">Friends & Requests</h2>
                              <button onClick={() => setShowFriendsModal(false)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
                                   <XMarkIcon className="w-5 h-5 text-slate-500" />
                              </button>
                         </div>
                         <div className="flex border-b border-slate-200 dark:border-slate-800">
                              <button
                                   onClick={() => setActiveTab('friends')}
                                   className={`flex-1 py-3 text-sm font-medium ${activeTab === 'friends' ? 'text-[#5048e5] border-b-2 border-[#5048e5]' : 'text-slate-500'}`}
                              >
                                   Friends ({friends.length})
                              </button>
                              <button
                                   onClick={() => setActiveTab('requests')}
                                   className={`flex-1 py-3 text-sm font-medium ${activeTab === 'requests' ? 'text-[#5048e5] border-b-2 border-[#5048e5]' : 'text-slate-500'}`}
                              >
                                   Requests {friendRequests.length > 0 && <span className="ml-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{friendRequests.length}</span>}
                              </button>
                              <button
                                   onClick={() => setActiveTab('search')}
                                   className={`flex-1 py-3 text-sm font-medium ${activeTab === 'search' ? 'text-[#5048e5] border-b-2 border-[#5048e5]' : 'text-slate-500'}`}
                              >
                                   Add New
                              </button>
                         </div>

                         <div className="flex-1 overflow-y-auto p-4 space-y-4">
                              {activeTab === 'friends' && (
                                   <>
                                        {friends.length === 0 && <p className="text-center text-slate-500 py-4">No friends added yet.</p>}
                                        {friends.map(friend => (
                                             <div key={friend._id || friend.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                                                  <div className="flex items-center gap-3">
                                                       <img src={friend.avatar || `https://ui-avatars.com/api/?name=${friend.name}&background=5048e5&color=fff`} alt={friend.name} className="w-10 h-10 rounded-full" />
                                                       <div>
                                                            <p className="font-semibold text-slate-800 dark:text-white">{friend.name}</p>
                                                            <p className="text-xs text-slate-500">{friend.email}</p>
                                                       </div>
                                                  </div>
                                                  <button
                                                       onClick={() => {
                                                            startConversation(friend);
                                                            setShowFriendsModal(false);
                                                       }}
                                                       className="px-3 py-1.5 bg-[#5048e5]/10 text-[#5048e5] font-medium text-sm rounded-lg hover:bg-[#5048e5] hover:text-white transition-colors"
                                                  >
                                                       Message
                                                  </button>
                                             </div>
                                        ))}
                                   </>
                              )}

                              {activeTab === 'requests' && (
                                   <>
                                        {friendRequests.length === 0 && <p className="text-center text-slate-500 py-4">No pending friend requests.</p>}
                                        {friendRequests.map(req => (
                                             <div key={req._id || req.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                                                  <div className="flex items-center gap-3">
                                                       <img src={req.avatar || `https://ui-avatars.com/api/?name=${req.name}&background=5048e5&color=fff`} alt={req.name} className="w-10 h-10 rounded-full" />
                                                       <div>
                                                            <p className="font-semibold text-slate-800 dark:text-white">{req.name}</p>
                                                       </div>
                                                  </div>
                                                  <div className="flex items-center gap-2">
                                                       <button onClick={async () => {
                                                            try {
                                                                 await acceptFriendRequest(req._id || req.id);
                                                                 Swal.fire({
                                                                      icon: 'success',
                                                                      title: 'Accepted!',
                                                                      text: 'Friend request accepted!',
                                                                      timer: 2000,
                                                                      showConfirmButton: false,
                                                                 });
                                                                 await startConversation(req);
                                                                 setShowFriendsModal(false);
                                                            } catch (error) {
                                                                 console.error("Failed to accept request", error);
                                                            }
                                                       }} className="p-2 bg-green-500/10 text-green-600 rounded-lg hover:bg-green-500 hover:text-white">
                                                            <CheckIcon className="w-5 h-5" />
                                                       </button>
                                                       <button onClick={() => rejectFriendRequest(req._id || req.id)} className="p-2 bg-red-500/10 text-red-600 rounded-lg hover:bg-red-500 hover:text-white">
                                                            <XMarkIcon className="w-5 h-5" />
                                                       </button>
                                                  </div>
                                             </div>
                                        ))}
                                   </>
                              )}

                              {activeTab === 'search' && (
                                   <>
                                        <div className="relative mb-4">
                                             <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                             <input
                                                  type="text"
                                                  value={searchQuery}
                                                  onChange={(e) => setSearchQuery(e.target.value)}
                                                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-[#5048e5]/50"
                                                  placeholder="Search users to add..."
                                             />
                                        </div>
                                        <div className="space-y-2">
                                             {users.map(u => {
                                                  const isFriend = friends.some(f => (f._id || f.id) === (u._id || u.id));
                                                  return (
                                                       <div key={u._id || u.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                                                            <div className="flex items-center gap-3">
                                                                 <img src={u.avatar || `https://ui-avatars.com/api/?name=${u.name}&background=5048e5&color=fff`} alt={u.name} className="w-10 h-10 rounded-full" />
                                                                 <div>
                                                                      <p className="font-semibold text-slate-800 dark:text-white">{u.name}</p>
                                                                 </div>
                                                            </div>
                                                            {isFriend ? (
                                                                 <span className="text-xs text-slate-500 font-medium px-2">Already Friends</span>
                                                            ) : sentRequestsLocal.has(u._id || u.id) ? (
                                                                 <span className="text-xs text-green-500 font-medium px-2">Request Sent</span>
                                                            ) : (
                                                                 <button onClick={async () => {
                                                                      try {
                                                                           await sendFriendRequest(u._id || u.id);
                                                                           setSentRequestsLocal(prev => new Set(prev).add(u._id || u.id));
                                                                      } catch (error) {
                                                                           console.error("Failed to send request", error);
                                                                      }
                                                                 }} className="px-3 py-1.5 bg-[#5048e5] text-white font-medium text-sm rounded-lg hover:bg-[#5048e5]/90 transition-colors flex items-center gap-1">
                                                                      <PlusIcon className="w-4 h-4" /> Add
                                                                 </button>
                                                            )}
                                                       </div>
                                                  );
                                             })}
                                        </div>
                                   </>
                              )}
                         </div>
                    </div>
               </div>
          );
     };

     return (
          <div className="h-screen flex flex-col bg-[#f6f6f8] dark:bg-[#121121] font-display">
               {/* Header */}
               <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 sm:px-6">
                    <div className="flex items-center gap-4 sm:gap-8">
                         {/* Logo */}
                         <div className="flex items-center gap-2 text-[#5048e5]">
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5048e5] text-white">
                                   <span className="text-xl font-bold">A</span>
                              </div>
                              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                                   ApnaChat
                              </h2>
                         </div>

                         {/* Search Bar - Desktop */}
                         <div className="hidden md:flex items-center w-72 lg:w-96">
                              <div className="relative w-full">
                                   <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                   <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => {
                                             console.log('Search input changed:', e.target.value);
                                             setSearchQuery(e.target.value);
                                             setShowUserSearch(true);
                                        }}
                                        onFocus={() => {
                                             console.log('Search focused');
                                             setShowUserSearch(true);
                                        }}
                                        onBlur={() => {
                                             console.log('Search blurred - hiding after delay');
                                             setTimeout(() => setShowUserSearch(false), 200);
                                        }}
                                        className="w-full rounded-lg border-none bg-slate-100 dark:bg-slate-800 pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-[#5048e5]/50 placeholder:text-slate-500"
                                        placeholder="Search users..."
                                   />

                                   {/* Show search results */}
                                   {showUserSearch && users.length > 0 && (
                                        <SearchResults
                                             users={users}
                                             onSelectUser={handleSelectUser}
                                             onClose={() => setShowUserSearch(false)}
                                        />
                                   )}
                              </div>
                         </div>
                    </div>

                    {/* Right Header Icons */}
                    <div className="flex items-center gap-3 sm:gap-4">
                         <button className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
                              <BellIcon className="w-5 h-5" />
                              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                         </button>

                         <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>

                         {/* User Profile */}
                         <div className="flex items-center gap-2">
                              <img
                                   src={currentUser?.avatar || `https://ui-avatars.com/api/?name=${currentUser?.name || 'User'}&background=5048e5&color=fff`}
                                   alt={currentUser?.name}
                                   className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-[#5048e5]/20"
                              />
                              <button
                                   onClick={handleLogout}
                                   className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-red-500 transition-colors"
                              >
                                   <span className="material-symbols-outlined text-sm sm:text-base">logout</span>
                              </button>
                         </div>
                    </div>
               </header>

               {/* Mobile Search Bar */}
               <div className="md:hidden px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="relative">
                         <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                         <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => {
                                   setSearchQuery(e.target.value);
                                   setShowUserSearch(true);
                              }}
                              onFocus={() => setShowUserSearch(true)}
                              onBlur={() => setTimeout(() => setShowUserSearch(false), 200)}
                              className="w-full rounded-lg border-none bg-slate-100 dark:bg-slate-800 pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-[#5048e5]/50"
                              placeholder="Search users..."
                         />
                         <SearchResults
                              users={users}
                              onSelectUser={handleSelectUser}
                              onClose={() => setShowUserSearch(false)}
                         />
                    </div>
               </div>

               {/* Main Content */}
               <div className="flex flex-1 overflow-hidden">
                    {/* Sidebar - Chat List */}
                    <aside className={`
          ${isMobileMenuOpen ? 'block' : 'hidden'} 
          md:block w-full md:w-80 lg:w-96 
          border-r border-slate-200 dark:border-slate-800 
          bg-white dark:bg-slate-900
          absolute md:relative z-20 h-full
        `}>
                         <div className="flex flex-col h-full">
                              {/* Mobile Header */}
                              <div className="md:hidden p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                   <h3 className="font-semibold">Messages</h3>
                                   <button
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                                   >
                                        <ArrowLeftIcon className="w-5 h-5" />
                                   </button>
                              </div>

                              {/* Messages Header */}
                              <div className="p-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
                                   <h3 className="font-semibold text-slate-800 dark:text-slate-200">Messages</h3>
                                   <button
                                        onClick={() => {
                                             setActiveTab('search');
                                             setShowFriendsModal(true);
                                        }}
                                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5048e5]/10 text-[#5048e5] hover:bg-[#5048e5]/20 transition-all hover:scale-110"
                                   >
                                        <PlusIcon className="w-5 h-5" />
                                   </button>
                              </div>

                              {/* Chat List */}
                              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                                   {loading && !displayConversations.length ? (
                                        <div className="flex items-center justify-center h-32">
                                             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#5048e5]"></div>
                                        </div>
                                   ) : displayConversations.length > 0 ? (
                                        displayConversations.map((conv) => (
                                             <ConversationItem
                                                  key={conv._id || conv.id}
                                                  conversation={conv}
                                                  isActive={
                                                       currentConversation?._id === conv._id ||
                                                       currentConversation?.id === conv.id
                                                  }
                                                  onClick={() => {
                                                       selectConversation(conv);
                                                       setIsMobileMenuOpen(false);
                                                  }}
                                             />
                                        ))
                                   ) : (
                                        <div className="text-center py-8">
                                             <p className="text-slate-500 dark:text-slate-400 text-sm">
                                                  No conversations yet
                                             </p>
                                             <button
                                                  onClick={() => {
                                                       setActiveTab('search');
                                                       setShowFriendsModal(true);
                                                  }}
                                                  className="mt-2 text-[#5048e5] text-sm font-medium hover:underline"
                                             >
                                                  Start a new chat
                                             </button>
                                        </div>
                                   )}
                              </div>

                              {/* Chat Settings */}
                              <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                                   <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors">
                                        <span className="material-symbols-outlined text-slate-400">settings</span>
                                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                                             Chat Settings
                                        </span>
                                   </div>
                              </div>
                         </div>
                    </aside>

                    {/* Chat Area */}
                    <section className="flex-1 flex flex-col bg-[#f6f6f8] dark:bg-[#121121]">
                         {currentConversation ? (
                              <>
                                   {/* Chat Header */}
                                   <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
                                        <div className="flex items-center gap-3">
                                             {/* Mobile Menu Toggle */}
                                             <button
                                                  onClick={() => setIsMobileMenuOpen(true)}
                                                  className="md:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                                             >
                                                  <UserGroupIcon className="w-5 h-5" />
                                             </button>

                                             {/* Contact Info */}
                                             <div className="flex items-center gap-3">
                                                  <div className="relative">
                                                       {currentConversation.type === 'group' ? (
                                                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#5048e5]/20 to-[#5048e5]/10 flex items-center justify-center text-[#5048e5]">
                                                                 <UserGroupIcon className="w-5 h-5" />
                                                            </div>
                                                       ) : (
                                                            <img
                                                                 src={currentConversation.avatar || `https://ui-avatars.com/api/?name=${currentConversation.name}&background=5048e5&color=fff`}
                                                                 alt={currentConversation.name}
                                                                 className="h-10 w-10 rounded-full"
                                                            />
                                                       )}
                                                       {currentConversation.online && (
                                                            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-slate-900 bg-green-500"></span>
                                                       )}
                                                  </div>
                                                  <div>
                                                       <h2 className="font-semibold text-slate-900 dark:text-white">
                                                            {currentConversation.name}
                                                       </h2>
                                                       <p className="text-xs text-slate-500">
                                                            {currentConversation.online ? 'Online' : 'Offline'}
                                                       </p>
                                                  </div>
                                             </div>
                                        </div>

                                        {/* Chat Actions */}
                                        <div className="flex items-center gap-2">
                                             <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
                                                  <PhotoIcon className="w-5 h-5" />
                                             </button>
                                             <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
                                                  <PaperClipIcon className="w-5 h-5" />
                                             </button>
                                             <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
                                                  <EllipsisVerticalIcon className="w-5 h-5" />
                                             </button>
                                        </div>
                                   </div>

                                   {/* Messages */}
                                   <div
                                        ref={messagesContainerRef}
                                        className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4"
                                   >
                                        {loading && !displayMessages.length && (
                                             <div className="flex justify-center py-4">
                                                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#5048e5]"></div>
                                             </div>
                                        )}

                                        {displayMessages.map((msg) => (
                                             <Message
                                                  key={msg._id || msg.id}
                                                  message={msg}
                                                  isMe={msg.senderId?._id === currentUser?._id || msg.senderId === currentUser?._id}
                                                  onDelete={deleteMessage}
                                             />
                                        ))}
                                        <div ref={messagesEndRef} />
                                   </div>

                                   {/* File Preview */}
                                   {selectedFile && (
                                        <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 flex items-center justify-between">
                                             <div className="flex items-center gap-2">
                                                  <PaperClipIcon className="w-4 h-4 text-[#5048e5]" />
                                                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate max-w-sm">{selectedFile.name}</span>
                                                  <span className="text-xs text-slate-500 font-medium">({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)</span>
                                             </div>
                                             <button onClick={() => setSelectedFile(null)} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full text-slate-500 hover:text-red-500 transition-colors">
                                                  <XMarkIcon className="w-4 h-4" />
                                             </button>
                                        </div>
                                   )}

                                   {/* Message Input */}
                                   <div className="px-4 sm:px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
                                        <form onSubmit={handleSendMessage} className="flex flex-col gap-2">
                                             <div className="flex items-center gap-2">
                                                  <input
                                                       type="file"
                                                       ref={fileInputRef}
                                                       className="hidden"
                                                       accept="image/*,.pdf,.doc,.docx"
                                                       onChange={(e) => {
                                                            if (e.target.files && e.target.files[0]) {
                                                                 const file = e.target.files[0];
                                                                 if (file.size > 50 * 1024 * 1024) {
                                                                      Swal.fire({ icon: 'error', title: 'Too Large', text: 'Max 50MB allowed.' });
                                                                      return;
                                                                 }
                                                                 setSelectedFile(file);
                                                            }
                                                       }}
                                                  />
                                                  <button
                                                       type="button"
                                                       onClick={() => fileInputRef.current?.click()}
                                                       className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors"
                                                  >
                                                       <PlusIcon className="w-5 h-5" />
                                                  </button>
                                                  <button
                                                       type="button"
                                                       className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors"
                                                  >
                                                       <FaceSmileIcon className="w-5 h-5" />
                                                  </button>
                                                  <div className="flex-1 relative">
                                                       <input
                                                            ref={messageInputRef}
                                                            type="text"
                                                            value={newMessage}
                                                            onChange={(e) => setNewMessage(e.target.value)}
                                                            onKeyPress={handleKeyPress}
                                                            disabled={isUploading}
                                                            placeholder={isUploading ? "Uploading file..." : "Type a message..."}
                                                            className="w-full rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#5048e5]/50 focus:border-transparent transition-all"
                                                       />
                                                  </div>
                                                  <button
                                                       type="submit"
                                                       disabled={(!newMessage.trim() && !selectedFile) || isUploading}
                                                       className={`
                       p-2.5 rounded-full transition-all flex items-center justify-center min-w-[40px] min-h-[40px]
                       ${(newMessage.trim() || selectedFile) && !isUploading
                                                                 ? 'bg-[#5048e5] text-white hover:bg-[#5048e5]/90 hover:scale-105'
                                                                 : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                                                            }
                     `}
                                                  >
                                                       {isUploading ? (
                                                            <div className="w-5 h-5 border-2 border-slate-400 border-t-white rounded-full animate-spin"></div>
                                                       ) : (
                                                            <PaperAirplaneIcon className="w-5 h-5" />
                                                       )}
                                                  </button>
                                             </div>
                                        </form>
                                   </div>
                              </>
                         ) : (
                              // Empty State
                              <div className="flex-1 flex items-center justify-center p-6">
                                   <div className="max-w-md w-full text-center space-y-6">
                                        <div className="relative mx-auto w-48 h-48 flex items-center justify-center">
                                             <div className="absolute inset-0 bg-[#5048e5]/10 rounded-full blur-3xl"></div>
                                             <div className="relative z-10 flex flex-col items-center">
                                                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white dark:bg-slate-800 shadow-xl shadow-[#5048e5]/10 border border-slate-200 dark:border-slate-700 mb-4">
                                                       <span className="text-5xl text-[#5048e5]">💬</span>
                                                  </div>
                                                  <div className="flex -space-x-3">
                                                       {[1, 2, 3].map((i) => (
                                                            <img
                                                                 key={i}
                                                                 src={`https://ui-avatars.com/api/?name=User+${i}&background=5048e5&color=fff`}
                                                                 alt={`Avatar ${i}`}
                                                                 className="h-10 w-10 rounded-full border-4 border-white dark:border-slate-900"
                                                            />
                                                       ))}
                                                       <div className="h-10 w-10 rounded-full border-4 border-white dark:border-slate-900 bg-[#5048e5]/20 flex items-center justify-center text-xs font-bold text-[#5048e5]">
                                                            12+
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>

                                        <div className="space-y-2">
                                             <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                                                  Ready to start chatting?
                                             </h2>
                                             <p className="text-slate-500 dark:text-slate-400">
                                                  Search for users or start a new conversation to connect with your friends and team members.
                                             </p>
                                        </div>

                                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                                             <button
                                                  onClick={() => {
                                                       setActiveTab('search');
                                                       setShowFriendsModal(true);
                                                  }}
                                                  className="w-full sm:w-auto px-6 py-2.5 bg-[#5048e5] text-white rounded-xl font-semibold hover:bg-[#5048e5]/90 transition-all shadow-lg shadow-[#5048e5]/20 hover:scale-105"
                                             >
                                                  Start New Conversation
                                             </button>
                                             <button className="w-full sm:w-auto px-6 py-2.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all hover:scale-105">
                                                  Browse Groups
                                             </button>
                                        </div>

                                        {/* Stats */}
                                        <div className="pt-8 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800">
                                             <div className="text-center">
                                                  <p className="text-xl font-bold text-slate-800 dark:text-slate-100">1.2k</p>
                                                  <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Messages sent</p>
                                             </div>
                                             <div className="text-center">
                                                  <p className="text-xl font-bold text-slate-800 dark:text-slate-100">48</p>
                                                  <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Total Contacts</p>
                                             </div>
                                             <div className="text-center">
                                                  <p className="text-xl font-bold text-slate-800 dark:text-slate-100">12</p>
                                                  <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Active Groups</p>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         )}
                    </section>
               </div>
               {renderFriendsModal()}
          </div>
     );
};

export default ChatDashboard;