const mongoose = require("mongoose");

// Define schema for the User model
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // Must have a name
  },
  email: {
    type: String,
    required: true,
    unique: true, // No duplicate emails
  },
  age: {
    type: Number,
    required: true,
  },
});

// Export the model
module.exports = mongoose.model("User", userSchema);
