const Joi = require('joi');

const registerSchema = Joi.object({
    name: Joi.string().trim().required().messages({
        'string.empty': 'Name cannot be empty',
        'any.required': 'Name is required'
    }),
    email: Joi.string().trim().email().lowercase().required().messages({
        'string.email': 'Please provide a valid email address',
        'string.empty': 'Email cannot be empty',
        'any.required': 'Email is required'
    }),
    password: Joi.string().min(8).required().messages({
        'string.min': 'Password must be at least 8 characters long',
        'string.empty': 'Password cannot be empty',
        'any.required': 'Password is required'
    }),
    role: Joi.string().valid('USER', 'ADMIN', 'VENDOR').default('USER').messages({
        'any.only': 'Role must be one of: USER, ADMIN, VENDOR'
    })
});

const loginSchema = Joi.object({
    email: Joi.string().trim().email().lowercase().required().messages({
        'string.email': 'Please provide a valid email address',
        'string.empty': 'Email cannot be empty',
        'any.required': 'Email is required'
    }),
    password: Joi.string().required().messages({
        'string.empty': 'Password cannot be empty',
        'any.required': 'Password is required'
    })
});

module.exports = {
    registerSchema,
    loginSchema
};
