const authService = require('../services/authService');
const { validationResult } = require('../utils/validator');

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    const errors = validationResult(req.body, ['name', 'email', 'password']);
    if (errors.length > 0) {
      return res.status(400).json({ message: 'Please provide all required fields', errors });
    }

    const result = await authService.registerUser({ name, email, password });
    
    res.status(201).json({
      message: 'User registered successfully',
      token: result.token,
      user: result.user
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(error.statusCode || 500).json({ message: error.message || 'Server error' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    const errors = validationResult(req.body, ['email', 'password']);
    if (errors.length > 0) {
      return res.status(400).json({ message: 'Please provide email and password', errors });
    }

    const result = await authService.loginUser({ email, password });

    res.json({
      message: 'Login successful',
      token: result.token,
      user: result.user
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(error.statusCode || 500).json({ message: error.message || 'Server error' });
  }
};

module.exports = {
  register,
  login
};
