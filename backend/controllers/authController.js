
const authModel = require("../models/authModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// USER REGISTRATION
function registerUser(req, res) {
    const { fullName, email, password } = req.body;

    // Check required fields
    if (!fullName || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please provide your name, email and password."
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must contain at least 8 characters."
        });
    }

    // Check whether the email already exists
    authModel.findUserByEmail(normalizedEmail, async (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database error."
            });
        }

        if (results.length > 0) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        try {
            const passwordHash = await bcrypt.hash(password, 12);

            authModel.createUser(
                fullName.trim(),
                normalizedEmail,
                passwordHash,
                (err, result) => {
                    if (err) {
                        return res.status(500).json({
                            success: false,
                            message: "Unable to create your account."
                        });
                    }

                    res.status(201).json({
                        success: true,
                        message: "Account created successfully!",
                        userId: result.insertId
                    });
                }
            );
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Registration failed."
            });
        }
    });
}

// USER LOGIN
function loginUser(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please provide your email and password."
        });
    }

    authModel.findUserByEmail(email.trim().toLowerCase(), async (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database error."
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        try {
            const user = results[0];

            const passwordMatch = await bcrypt.compare(
                password,
                user.password_hash
            );

            if (!passwordMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password."
                });
            }

            if (!process.env.JWT_SECRET) {
                return res.status(500).json({
                    success: false,
                    message: "Authentication is not configured."
                });
            }

            const token = jwt.sign(
                { userId: user.user_id },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );

            res.status(200).json({
                success: true,
                message: "Login successful!",
                token,
                user: {
                    userId: user.user_id,
                    fullName: user.full_name,
                    email: user.email
                }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Login failed."
            });
        }
    });
}

module.exports = {
    registerUser,
    loginUser
};
