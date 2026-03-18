const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// Create email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// FORGOT PASSWORD
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Email not found' });
    }

    // Generate reset token
    const resetToken = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    // Reset URL
    const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;

    // Send email
    await transporter.sendMail({
      from: `"Halleyx" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Password Reset Request - Halleyx',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0d1f1e; padding: 40px; border-radius: 16px;">
          <div style="text-align: center; margin-bottom: 32px;">
            <h1 style="color: #2dd4bf; font-size: 28px; margin: 0;">HALLE<span style="color: white;">YX</span></h1>
          </div>
          <div style="background: #112221; border-radius: 12px; padding: 32px; border: 1px solid rgba(20,184,166,0.2);">
            <h2 style="color: white; margin-top: 0;">Password Reset Request</h2>
            <p style="color: #aaa; font-size: 14px;">Hi ${user.name},</p>
            <p style="color: #aaa; font-size: 14px;">You requested to reset your password. Click the button below to reset it.</p>
            <p style="color: #aaa; font-size: 14px;">This link will expire in <strong style="color: #2dd4bf;">15 minutes</strong>.</p>
            <div style="text-align: center; margin: 32px 0;">
              <a href="${resetUrl}"
                style="background: linear-gradient(135deg, #0f766e, #14b8a6); color: white; padding: 14px 32px; border-radius: 10px; text-decoration: none; font-weight: bold; font-size: 15px; letter-spacing: 1px;">
                RESET PASSWORD
              </a>
            </div>
            <p style="color: #555; font-size: 12px;">If you did not request this, please ignore this email.</p>
          </div>
        </div>
      `
    });

    res.json({ success: true, message: 'Password reset email sent!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// RESET PASSWORD
exports.resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Update password
    user.password = password;
    await user.save();

    res.json({ success: true, message: 'Password reset successfully!' });
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(400).json({ success: false, message: 'Reset link has expired!' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};