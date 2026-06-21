const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    usertype: { type: String, enum: ['Admin', 'Customer'], default: 'Customer' },
    role: { type: String, default: 'user' },
    isAdmin: { type: Boolean, default: false }
  },
  { timestamps: true }
);

// Pre-save hook to ensure role and isAdmin are synchronized with usertype
userSchema.pre('save', function (next) {
  this.role = this.usertype === 'Admin' ? 'admin' : 'user';
  this.isAdmin = this.usertype === 'Admin';
  next();
});

module.exports = mongoose.model('User', userSchema);
