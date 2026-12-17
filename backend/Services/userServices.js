const User = require('../Models/user');
const InvitationCode = require('../Models/invitationCode');
const bcrypt = require('bcrypt');

// Sign Up Engineer
const insertUser = async (firstName, lastName, email, password, phoneNumber, invitationCode) => {
    // Check invitation code
    const invitation = await InvitationCode.findOne({ code: invitationCode });

    if (!invitation) {
        throw new Error('Invalid invitation code');
    }

    if (invitation.status !== 'pending') {
        throw new Error('Invitation code is not available');
    }

    if (invitation.expiresAt <= new Date()) {
        invitation.status = 'expired';
        await invitation.save();

        throw new Error('Invitation code has expired');
    }

    // Check if email already exists
    const existingEmail = await User.findOne({ email });

    if (existingEmail) {
        throw new Error('Email is already registered');
    }

    // Check if phone number already exists
    const existingPhone = await User.findOne({ phoneNumber });

    if (existingPhone) {
        throw new Error('Phone number is already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const userToCreate = {
        firstName,
        lastName,
        email,
        password: hashedPassword,
        phoneNumber,
        role: 'engineer',
        status: 'active'
    };

    // Save user in database
    const newUser = await User.create(userToCreate);

    // Mark invitation code as used
    invitation.status = 'used';
    await invitation.save();

    return {
        id: newUser._id
    };
};


// Login
const loginUser = async (email, password) => {
    const user = await User.findOne({ email });

    if (!user || user.status !== 'active') {
        return null;
    }

    // Check password
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
        return null;
    }

    return {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role
    };
};


module.exports = {
    insertUser,
    loginUser
};