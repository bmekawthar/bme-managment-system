require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./Models/user');

const createAdmin = async () => {
    try {
        const connectionString = process.env.CONNECTION_STRING;
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!connectionString || !adminEmail || !adminPassword) {
            throw new Error('Required environment variables are missing');
        }

        await mongoose.connect(connectionString);

        console.log('Connected to MongoDB Atlas');

        const hashedPassword = await bcrypt.hash(adminPassword, 10);

        const existingAdmin = await User.findOne({ role: 'admin' });

        if (existingAdmin) {
            existingAdmin.email = adminEmail;
            existingAdmin.password = hashedPassword;

            await existingAdmin.save();

            console.log('Admin email and password updated successfully');

        } else {
            await User.create({
                firstName: 'Admin',
                lastName: 'Account',
                email: adminEmail,
                password: hashedPassword,
                role: 'admin',
                status: 'active'
            });

            console.log('Admin account created successfully');
        }

    } catch (error) {
        console.log(error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
};

createAdmin();