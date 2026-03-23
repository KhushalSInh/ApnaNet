import { useState, useEffect, useCallback } from 'react';
import { conversationAPI, messageAPI, userAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import socketService from '../services/socket';
import Swal from 'sweetalert2';

export const useChat = () => {
     const [conversations, setConversations] = useState([]);
     const [currentConversation, setCurrentConversation] = useState(null);
     const [messages, setMessages] = useState([]);
     const [loading, setLoading] = useState(false);
     const [error, setError] = useState(null);
     const [users, setSearchResults] = useState([]);
     const [searchQuery, setSearchQuery] = useState('');
     const [typingUsers, setTypingUsers] = useState({});
     const [friends, setFriends] = useState([]);
     const [friendRequests, setFriendRequests] = useState([]);
     const { user: currentUser, token } = useAuth();

     // Initialize socket connection
     useEffect(() => {
          if (token) {
               socketService.connect(token);
               
               // Request Window Notification permissions
               if ('Notification' in window && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
                    Notification.requestPermission();
               }
          }

          return () => {
               socketService.disconnect();
          };
     }, [token]);

     // Listen for real-time messages
     useEffect(() => {
          socketService.onNewMessage((newMessage) => {
               console.log('New message received:', newMessage);

               // Update messages if it's for current conversation
               if (currentConversation &&
                    (newMessage.conversationId === currentConversation._id ||
                         newMessage.conversationId === currentConversation.id)) {
                    setMessages(prev => {
                         // Prevent adding duplicate if it already exists (e.g. from HTTP response)
                         if (prev.some(m => (m._id || m.id) === (newMessage._id || newMessage.id))) {
                              return prev;
                         }
                         return [...prev, newMessage];
                    });
                    
                    // Show Window Notification ONLY if browser tab is not visible/in background
                    if (document.visibilityState !== 'visible' && 'Notification' in window && Notification.permission === 'granted' && newMessage.senderId?._id !== currentUser?._id) {
                         new Notification(`ApnaChat: ${newMessage.senderId?.name || 'Friend'}`, {
                              body: (newMessage.content || '').substring(0, 50),
                         });
                    }
               } else {
                    // Show notification for messages in other conversations
                    if (newMessage.senderId && newMessage.senderId._id !== currentUser?._id) {
                         // SweetAlert Toast
                         Swal.fire({
                              toast: true,
                              position: 'top-end',
                              icon: 'info',
                              title: `New message from ${newMessage.senderId?.name || 'Friend'}`,
                              text: (newMessage.content || '').substring(0, 30) + (newMessage.content?.length > 30 ? '...' : ''),
                              showConfirmButton: false,
                              timer: 4000,
                              timerProgressBar: true,
                         });
                         
                         // Native Window Notification
                         if ('Notification' in window && Notification.permission === 'granted') {
                              new Notification(`ApnaChat: ${newMessage.senderId?.name || 'Friend'}`, {
                                   body: (newMessage.content || '').substring(0, 50),
                              });
                         }
                    }
               }

               // Update conversations list
               setConversations(prev =>
                    prev.map(conv => {
                         if (conv._id === newMessage.conversationId || conv.id === newMessage.conversationId) {
                              return {
                                   ...conv,
                                   lastMessage: newMessage,
                                   lastMessageAt: new Date(),
                                   unreadCount: (conv.unreadCount || 0) + (newMessage.senderId !== currentUser?._id ? 1 : 0)
                              };
                         }
                         return conv;
                    })
               );
          });

          socketService.onUserTyping(({ userId, name, isTyping }) => {
               setTypingUsers(prev => ({
                    ...prev,
                    [userId]: isTyping ? name : null
               }));
          });

          socketService.onMessagesRead(({ userId, conversationId }) => {
               // Update read status in messages
               setMessages(prev =>
                    prev.map(msg => ({
                         ...msg,
                         readBy: msg.readBy ? [...msg.readBy, { userId }] : [{ userId }]
                    }))
               );
          });

          return () => {
               socketService.removeListeners();
          };
     }, [currentConversation, currentUser]);

     // Join conversation rooms when conversations change
     useEffect(() => {
          if (conversations.length > 0) {
               const conversationIds = conversations.map(c => c._id || c.id);
               socketService.joinConversations(conversationIds);
          }
     }, [conversations]);

     // Fetch all conversations
     const fetchConversations = useCallback(async () => {
          setLoading(true);
          try {
               const response = await conversationAPI.getConversations();
               console.log('Conversations fetched:', response.data);
               
               // Deduplicate direct conversations on frontend just in case
               const uniqueConvs = [];
               const seenUserIds = new Set();
               const rawConvs = response.data.data || [];
               
               for (const conv of rawConvs) {
                    if (conv.type === 'direct' && conv.otherParticipant) {
                         const oid = conv.otherParticipant._id || conv.otherParticipant;
                         if (!seenUserIds.has(oid)) {
                              seenUserIds.add(oid);
                              uniqueConvs.push(conv);
                         }
                    } else {
                         uniqueConvs.push(conv);
                    }
               }
               
               setConversations(uniqueConvs);
               setError(null);
          } catch (err) {
               console.error('Error fetching conversations:', err);
               setError('Failed to load conversations');
          } finally {
               setLoading(false);
          }
     }, []);

     // Fetch messages for a specific conversation
     const fetchMessages = useCallback(async (conversationId) => {
          if (!conversationId) return;

          setLoading(true);
          try {
               const response = await messageAPI.getMessages(conversationId);
               console.log('Messages fetched:', response.data);
               setMessages(response.data.data || []);

               // Mark messages as read
               await messageAPI.markAsRead(conversationId);
               socketService.markAsRead({ conversationId });

               setError(null);
          } catch (err) {
               console.error('Error fetching messages:', err);
               setError('Failed to load messages');
          } finally {
               setLoading(false);
          }
     }, []);

     // Send a new message
     const sendMessage = useCallback(async (conversationId, content, type = 'text', attachments = []) => {
          if (!conversationId || (!content?.trim() && !attachments?.length)) return;

          try {
               const response = await messageAPI.sendMessage(conversationId, content, type, attachments);
               const newMessage = response.data.data || response.data;

               setMessages(prev => [...prev, newMessage]);

               // Emit via socket for real-time
               socketService.sendMessage({
                    conversationId,
                    messageId: newMessage._id || newMessage.id
               });

               // Update conversation last message
               setConversations(prev =>
                    prev.map(conv =>
                         (conv._id === conversationId || conv.id === conversationId)
                              ? {
                                   ...conv,
                                   lastMessage: newMessage,
                                   lastMessageAt: new Date(),
                                   unreadCount: 0
                              }
                              : conv
                    )
               );

               return newMessage;
          } catch (err) {
               console.error('Error sending message:', err);
               setError('Failed to send message');
               throw err;
          }
     }, []);

     // Emit typing event
     const emitTyping = useCallback((conversationId, isTyping) => {
          socketService.emitTyping(conversationId, isTyping);
     }, []);

     // Search users
     const searchUsers = useCallback(async (query) => {
          if (!query.trim()) {
               setSearchResults([]);
               return;
          }

          try {
               const response = await userAPI.searchUsers(query);
               console.log('Search response:', response.data);
               setSearchResults(response.data.data || []);
          } catch (err) {
               console.error('Error searching users:', err);
               setSearchResults([]);
          }
     }, []);

     // Create new conversation
     const createConversation = useCallback(async (participantIds, type = 'direct', name = null) => {
          try {
               const response = await conversationAPI.createConversation({
                    participantIds,
                    type,
                    name
               });

               const newConversation = response.data.data || response.data;
               setConversations(prev => [newConversation, ...prev]);

               // Join the new conversation room
               socketService.joinConversations([newConversation._id || newConversation.id]);

               return newConversation;
          } catch (err) {
               console.error('Error creating conversation:', err);
               setError('Failed to create conversation');
               throw err;
          }
     }, []);

     // Start a new conversation with a user
     const startConversation = useCallback(async (user) => {
          try {
               // Check if conversation already exists
               const existingConv = conversations.find(conv => {
                    if (conv.type === 'direct' && conv.participants) {
                         const otherParticipant = conv.participants.find(
                              p => p.userId?._id === user._id || p.userId === user._id
                         );
                         return otherParticipant;
                    }
                    return false;
               });

               if (existingConv) {
                    setCurrentConversation(existingConv);
                    await fetchMessages(existingConv._id || existingConv.id);
                    return existingConv;
               }

               // Create new conversation
               const newConv = await createConversation([user._id || user.id], 'direct');
               setCurrentConversation(newConv);
               await fetchMessages(newConv._id || newConv.id);
               return newConv;
          } catch (err) {
               console.error('Error starting conversation:', err);
          }
     }, [conversations, createConversation, fetchMessages]);

     // Select a conversation
     const selectConversation = useCallback(async (conversation) => {
          setCurrentConversation(conversation);
          await fetchMessages(conversation._id || conversation.id);
     }, [fetchMessages]);

     // Load more messages (pagination)
     const loadMoreMessages = useCallback(async () => {
          if (!currentConversation) return;

          try {
               const page = Math.ceil(messages.length / 50) + 1;
               const response = await messageAPI.getMessages(
                    currentConversation._id || currentConversation.id,
                    page
               );

               const newMessages = response.data.data || [];
               if (newMessages.length > 0) {
                    setMessages(prev => [...newMessages, ...prev]);
               }
          } catch (err) {
               console.error('Error loading more messages:', err);
          }
     }, [currentConversation, messages.length]);

     // Delete message
     const deleteMessage = useCallback(async (messageId, deleteForEveryone = false) => {
          try {
               await messageAPI.deleteMessage(messageId, deleteForEveryone);
               setMessages(prev => prev.filter(msg =>
                    (msg._id !== messageId && msg.id !== messageId)
               ));
          } catch (err) {
               console.error('Error deleting message:', err);
          }
     }, []);

     // Fetch friends and requests
     const fetchFriendsAndRequests = useCallback(async () => {
          try {
               const [friendsRes, requestsRes] = await Promise.all([
                    userAPI.getFriends(),
                    userAPI.getFriendRequests()
               ]);
               setFriends(friendsRes.data.data || []);
               setFriendRequests(requestsRes.data.data || []);
          } catch (err) {
               console.error('Error fetching friends data:', err);
          }
     }, []);

     const sendFriendRequest = useCallback(async (userId) => {
          try {
               await userAPI.sendFriendRequest(userId);
          } catch (err) {
               console.error('Error sending friend request:', err);
               throw err;
          }
     }, []);

     const acceptFriendRequest = useCallback(async (userId) => {
          try {
               await userAPI.acceptFriendRequest(userId);
               fetchFriendsAndRequests(); // Refresh lists
          } catch (err) {
               console.error('Error accepting friend request:', err);
               throw err;
          }
     }, []);

     const rejectFriendRequest = useCallback(async (userId) => {
          try {
               await userAPI.rejectFriendRequest(userId);
               fetchFriendsAndRequests(); // Refresh lists
          } catch (err) {
               console.error('Error rejecting friend request:', err);
               throw err;
          }
     }, []);

     // Initial fetch
     useEffect(() => {
          fetchConversations();
          fetchFriendsAndRequests();
     }, [fetchConversations, fetchFriendsAndRequests]);

     // Debounced search
     useEffect(() => {
          const timer = setTimeout(() => {
               if (searchQuery) {
                    searchUsers(searchQuery);
               } else {
                    setSearchResults([]);
               }
          }, 300);

          return () => clearTimeout(timer);
     }, [searchQuery, searchUsers]);

     return {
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
          searchUsers,
          createConversation,
          startConversation,
          deleteMessage,
          loadMoreMessages,
          refreshConversations: fetchConversations,
          currentUser,
          typingUsers,
          emitTyping,
          friends,
          friendRequests,
          sendFriendRequest,
          acceptFriendRequest,
          rejectFriendRequest,
          refreshFriendsInfo: fetchFriendsAndRequests,
     };
};