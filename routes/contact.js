const express = require('express');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const Message = require('../models/Message');
const { getDBStatus } = require('../config/db');

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 contact submissions per 15 min window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many messages sent from this IP. Please try again in 15 minutes.'
  }
});

/**
 * POST /api/contact
 * Validates and persists a contact form submission into MongoDB Atlas.
 */
router.post('/contact', contactLimiter, async (req, res, next) => {
  try {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
    const subject =
      typeof req.body.subject === 'string' && req.body.subject.trim()
        ? req.body.subject.trim()
        : 'Portfolio Inquiry';
    const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';

    // Basic validation before hitting the database
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Please fill in all required fields (name, email, and message).'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address.'
      });
    }

    if (message.length < 5) {
      return res.status(400).json({
        success: false,
        error: 'Message must be at least 5 characters long.'
      });
    }

    // Verify MongoDB Atlas is connected before attempting a write
    if (mongoose.connection.readyState !== 1) {
      const dbStatus = getDBStatus();
      const errorMessage = !dbStatus.configured
        ? 'MongoDB Atlas is not configured yet. Add your MONGODB_URI in the .env file and restart the server.'
        : 'Database is currently unavailable. Please verify your MongoDB Atlas connection string and IP whitelist.';

      return res.status(503).json({
        success: false,
        code: !dbStatus.configured ? 'DB_NOT_CONFIGURED' : 'DB_DISCONNECTED',
        error: errorMessage
      });
    }

    const saved = await Message.create({
      name,
      email,
      subject,
      message,
      ipAddress: req.ip || '',
      userAgent: (req.get('user-agent') || '').slice(0, 300)
    });

    return res.status(201).json({
      success: true,
      message: `Thank you, ${saved.name}! Your message has been saved and received.`,
      data: {
        id: saved._id,
        createdAt: saved.createdAt
      }
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const firstError = Object.values(error.errors)[0]?.message || 'Invalid form input.';
      return res.status(400).json({
        success: false,
        error: firstError
      });
    }
    return next(error);
  }
});

/**
 * GET /api/messages
 * Protected endpoint for Vikas to retrieve stored messages from MongoDB Atlas.
 * Requires header: x-admin-key matching ADMIN_API_KEY in .env
 */
router.get('/messages', async (req, res, next) => {
  try {
    const expectedKey = process.env.ADMIN_API_KEY;
    const providedKey = req.get('x-admin-key');

    if (!expectedKey || expectedKey === 'change-this-to-a-strong-secret-key') {
      return res.status(503).json({
        success: false,
        error: 'Set a custom ADMIN_API_KEY in .env to enable reading messages.'
      });
    }

    if (!providedKey || providedKey !== expectedKey) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized: invalid or missing x-admin-key header.'
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        error: 'MongoDB Atlas is not connected.'
      });
    }

    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 25, 1), 100);
    const messages = await Message.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .select('name email subject message status createdAt');

    return res.json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
