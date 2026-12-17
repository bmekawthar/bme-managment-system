require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./Models/user');

const createAdmin = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/bme_test');

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!adminPassword || !adminEmail) {
            throw new Error('Admin environment variables are missing');
        }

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
    } finally {
        await mongoose.connection.close();
    }
};

createAdmin();