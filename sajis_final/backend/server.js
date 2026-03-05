const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();

//  Proper CORS configuration
app.use(cors({
    origin: 'http://localhost:3000', // Your React frontend
    credentials: true,
    optionsSuccessStatus: 200
}));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sajis_database';
        const conn = await mongoose.connect(mongoURI);
        console.log(` MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(' MongoDB connection error:', error.message);
        process.exit(1);
    }
};

connectDB();

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

// Test route to verify backend is running
app.get('/api/test', (req, res) => {
    res.json({ 
        message: 'Backend is running!',
        timestamp: new Date().toISOString()
    });
});

//  Health check route
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK',
        database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
        time: new Date().toISOString()
    });
});

// Home route
app.get('/', (req, res) => {
    res.json({ message: 'API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(` Test: http://localhost:${PORT}/api/test`);
    console.log(` Auth: http://localhost:${PORT}/api/auth`);
});