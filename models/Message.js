const mongoose = require('mongoose');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const messageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters.'],
      maxlength: [100, 'Name must not exceed 100 characters.']
    },
    email: {
      type: String,
      required: [true, 'Email address is required.'],
      trim: true,
      lowercase: true,
      maxlength: [160, 'Email must not exceed 160 characters.'],
      match: [EMAIL_REGEX, 'Please provide a valid email address.']
    },
    subject: {
      type: String,
      trim: true,
      maxlength: [180, 'Subject must not exceed 180 characters.'],
      default: 'Portfolio Inquiry'
    },
    message: {
      type: String,
      required: [true, 'Message content is required.'],
      trim: true,
      minlength: [5, 'Message must be at least 5 characters.'],
      maxlength: [5000, 'Message must not exceed 5000 characters.']
    },
    status: {
      type: String,
      enum: ['new', 'read', 'replied'],
      default: 'new'
    },
    ipAddress: {
      type: String,
      default: ''
    },
    userAgent: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true,
    collection: 'contact_messages'
  }
);

messageSchema.index({ createdAt: -1 });
messageSchema.index({ email: 1 });

module.exports = mongoose.model('Message', messageSchema);
