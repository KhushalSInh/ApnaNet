import { io } from 'socket.io-client';

class SocketService {
     constructor() {
          this.socket = null;
     }

     connect(token) {
          if (!token) return;

          this.socket = io('http://localhost:8080', {
               auth: { token },
               transports: ['websocket'],
               reconnection: true,
               reconnectionAttempts: 5,
               reconnectionDelay: 1000,
          });

          this.socket.on('connect', () => {
               console.log('Socket connected');
          });

          this.socket.on('connect_error', (error) => {
               console.error('Socket connection error:', error);
          });

          this.socket.on('disconnect', (reason) => {
               console.log('Socket disconnected:', reason);
          });
     }

     disconnect() {
          if (this.socket) {
               this.socket.disconnect();
               this.socket = null;
          }
     }

     // Join conversation rooms
     joinConversations(conversationIds) {
          if (this.socket && conversationIds.length > 0) {
               this.socket.emit('joinConversations', conversationIds);
          }
     }

     // Send a message
     sendMessage(data) {
          if (this.socket) {
               this.socket.emit('sendMessage', data);
          }
     }

     // Listen for new messages
     onNewMessage(callback) {
          if (this.socket) {
               this.socket.on('newMessage', callback);
          }
     }

     // Listen for typing events
     onUserTyping(callback) {
          if (this.socket) {
               this.socket.on('userTyping', callback);
          }
     }

     // Emit typing event
     emitTyping(conversationId, isTyping) {
          if (this.socket) {
               this.socket.emit('typing', { conversationId, isTyping });
          }
     }

     // Listen for messages read
     onMessagesRead(callback) {
          if (this.socket) {
               this.socket.on('messagesRead', callback);
          }
     }

     // Mark messages as read
     markAsRead(data) {
          if (this.socket) {
               this.socket.emit('markAsRead', data);
          }
     }

     // Remove listeners
     removeListeners() {
          if (this.socket) {
               this.socket.off('newMessage');
               this.socket.off('userTyping');
               this.socket.off('messagesRead');
          }
     }
}

export default new SocketService();