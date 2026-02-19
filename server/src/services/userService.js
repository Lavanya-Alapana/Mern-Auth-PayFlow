const User = require('../models/User');

const getUserById = async (userId) => {
  const user = await User.findById(userId).select('-password');
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }
  return user;
};

const updateUser = async (userId, updateData) => {
  const { name, email } = updateData;

  // Check if email already exists
  if (email) {
    const existingUser = await User.findOne({
      _id: { $ne: userId },
      email: email
    });

    if (existingUser) {
      const error = new Error('Email already taken');
      error.statusCode = 400;
      throw error;
    }
  }

  const updatedUser = await User.findByIdAndUpdate(
    userId,
    { $set: updateData },
    { new: true, runValidators: true }
  ).select('-password');

  if (!updatedUser) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  return updatedUser;
};

module.exports = {
  getUserById,
  updateUser
};
