
const authModel = require("../models/authModel");
const bcrypt = require("bcryptjs");

// Get logged-in user's profile
function getProfile(req, res) {
    const userId = req.user.userId;

    authModel.getUserById(userId, (error, results) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: "Unable to retrieve profile."
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        res.json({
            success: true,
            user: {
                userId: results[0].user_id,
                fullName: results[0].full_name,
                email: results[0].email
            }
        });
    });
}

// Update profile
function updateProfile(req, res) {
    const userId = req.user.userId;
    const { fullName, email } = req.body;

    if (!fullName || !email || !fullName.trim() || !email.trim()) {
        return res.status(400).json({
            success: false,
            message: "Name and email are required."
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    authModel.findUserByEmail(normalizedEmail, (error, results) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: "Database error."
            });
        }

        if (results.some(user => user.user_id !== userId)) {
            return res.status(409).json({
                success: false,
                message: "This email is already being used."
            });
        }

        authModel.updateUserProfile(
            userId,
            fullName.trim(),
            normalizedEmail,
            (error) => {
                if (error) {
                    return res.status(500).json({
                        success: false,
                        message: "Unable to update profile."
                    });
                }

                res.json({
                    success: true,
                    message: "Profile updated successfully.",
                    user: {
                        userId,
                        fullName: fullName.trim(),
                        email: normalizedEmail
                    }
                });
            }
        );
    });
}

// Change password
async function changePassword(req, res) {
    const userId = req.user.userId;
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
        return res.status(400).json({
            success: false,
            message: "Please provide both passwords."
        });
    }

    if (newPassword.length < 8) {
        return res.status(400).json({
            success: false,
            message: "New password must contain at least 8 characters."
        });
    }

    try {
        authModel.getUserByIdWithPassword(userId, async (error, results) => {
            if (error || results.length === 0) {
                return res.status(500).json({
                    success: false,
                    message: "Unable to verify your account."
                });
            }

            const user = results[0];

            const passwordMatch = await bcrypt.compare(
                currentPassword,
                user.password_hash
            );

            if (!passwordMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Your current password is incorrect."
                });
            }

            const passwordHash = await bcrypt.hash(newPassword, 12);

            authModel.updateUserPassword(userId, passwordHash, (error) => {
                if (error) {
                    return res.status(500).json({
                        success: false,
                        message: "Unable to change password."
                    });
                }

                res.json({
                    success: true,
                    message: "Password changed successfully."
                });
            });
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to change password."
        });
    }
}

module.exports = {
    getProfile,
    updateProfile,
    changePassword
};
