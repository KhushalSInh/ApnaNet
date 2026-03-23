const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const http = require('http');
const path = require('path');
const colors = require('colors'); // You need to install this: npm install colors

// Load env vars
dotenv.config();

// Import database connection
const connectDB = require('./dbCon');

// Import routes
const routes = require('./Routes/Route');

// Import middleware
const errorHandler = require('./Middleware/errorMiddleware');

// Connect to database
connectDB();

// Setup WebSocket
const { initSocket } = require('./socket/socket');

// Initialize express
const app = express();

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.io
initSocket(server);

// Body parser
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Set security headers
app.use(helmet({
     crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Enable CORS
app.use(cors({
     origin: process.env.FRONTEND_URL || 'http://localhost:5173',
     credentials: true,
     optionsSuccessStatus: 200
}));

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
     app.use(morgan('dev'));
}

// Rate limiting
const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100, // Limit each IP to 100 requests per windowMs
     message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Static folder for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Mount routers
app.use('/api', routes);

// Error handler middleware
app.use(errorHandler);

// Handle 404
app.use('*', (req, res) => {
     res.status(404).json({
          success: false,
          message: 'Route not found'
     });
});

// Start server
const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
     console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`.yellow.bold);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
     console.log(`Error: ${err.message}`.red);
     // Close server & exit process
     server.close(() => process.exit(1));
});