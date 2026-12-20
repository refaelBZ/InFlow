const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true, 
    unique: true,
    trim: true,
  },
  password: { 
    type: String, 
    required: true,

  },
  name: { 
    type: String, 
    required: true,
    trim: true
  },
  role: { 
    type: String, 
    enum: ['admin', 'user'],
    default: 'user'
  },
  createdAt: { 
    type: Date, 
    default: Date.now
  }
});

userSchema.pre('save', async function (next) {
  try {
    //if the password has not been modified - defer
    if (!this.isModified('password')) return next();
    
    // encrypted password with salt
    const hashedPassword = await bcrypt.hash(this.password, 10);
    this.password = hashedPassword;
    
    next();
  } catch (err) {
    next(err);
  }
});

const User = mongoose.model('User', userSchema);

module.exports = User;