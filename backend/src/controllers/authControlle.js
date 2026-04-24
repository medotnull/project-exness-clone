//const User = require('../models/userModel');
const crypto = require('crypto');
const { z } = require('zod');


const emailSchema = z.string().email().toLowerCase();

const signupController = async function initiateMagicLink(email) {
  try {
    const validatedEmail = emailSchema.parse(email);
  } catch (error) {
    throw new ValidationError('Invalid email format');
  }
  
  // Check if user exists (create if needed for new signups)
  const user = await getUserByEmail(validatedEmail) || 
               await createUser(validatedEmail);
  
  const token = crypto.randomBytes(32).toString('base64url');
  
  const tokenData = {
    token: token,
    userId: user.id,
    email: validatedEmail,
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 15 * 60 * 1000),
    used: false,
    ipAddress: request.ip,
    userAgent: request.headers['user-agent']
  };
  
  return { token, tokenData, user };
}





module.exports = { signupController, signinController };