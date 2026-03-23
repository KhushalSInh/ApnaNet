const { Server } = require("socket.io");
const Message = require("../Model/MessageModel");

let io;

const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: process.env.FRONTEND_URL || 'http://localhost:5173',
            methods: ["GET", "POST"]
        }
    });

    io.on("connection", (socket) => {
        console.log("A user connected via socket:", socket.id);

        socket.on("joinConversations", (conversationIds) => {
             if (Array.isArray(conversationIds)) {
                 conversationIds.forEach((id) => {
                     socket.join(id);
                     console.log(`Socket ${socket.id} joined conversation: ${id}`);
                 });
             }
        });

        socket.on("typing", ({ conversationId, isTyping }) => {
             socket.to(conversationId).emit("userTyping", { conversationId, isTyping });
        });

        socket.on("sendMessage", async ({ conversationId, messageId }) => {
             try {
                 const message = await Message.findById(messageId)
                    .populate('senderId', 'name email avatar')
                    .populate('readBy.userId', 'name email avatar');
                 if (message) {
                      socket.to(conversationId).emit("newMessage", message);
                 }
             } catch (error) {
                 console.error("Socket send message error:", error);
             }
        });

        socket.on("markAsRead", ({ conversationId }) => {
             socket.to(conversationId).emit("messagesRead", { conversationId });
        });

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });
    });

    return io;
};

const getIO = () => {
    if (!io) {
        throw new Error("Socket.io not initialized!");
    }
    return io;
};

module.exports = { initSocket, getIO };
