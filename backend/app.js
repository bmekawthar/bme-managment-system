require('dotenv').config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const db = require('./Config/db');

const userRoute = require('./Routes/userRoute');
const invitationRoute = require('./Routes/invitationRoute');
const departmentRoute = require('./Routes/departmentRoute');
const equipmentRoute = require('./Routes/equipmentRoute');
const cmRoute = require('./Routes/cmRoute');
const pmRoute = require('./Routes/pmRoutes');

const app = express();

// Middleware functions
app.use(cors({
    origin: ['http://localhost:5173', process.env.FRONTEND_URL].filter(Boolean),
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/users', userRoute);
app.use('/api/invitations', invitationRoute);
app.use('/api/departments', departmentRoute);
app.use('/api/equipment', equipmentRoute);
app.use('/api/cm', cmRoute);
app.use('/api/pm', pmRoute);

// Start server after MongoDB connection
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await db.asPromise();

        console.log('Connected to MongoDB');

        app.listen(PORT, () => {
            console.log('Server is running on port', PORT);
        });

    } catch (error) {
        console.error('Unable to connect to MongoDB:', error.message);
        process.exit(1);
    }
};

startServer();