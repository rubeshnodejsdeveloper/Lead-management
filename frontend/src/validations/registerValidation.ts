import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(3)
    .max(50)
    .pattern(/^[A-Za-z ]+$/)
    .required()
    .messages({
      "string.empty": "Name is required",
      "string.min": "Name must be at least 3 characters",
      "string.pattern.base":
        "Name should contain only letters"
    }),

  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.email":
        "Enter a valid email address",
      "string.empty":
        "Email is required"
    }),

  password: Joi.string()
    .min(6)
    .max(20)
    .required()
    .messages({
      "string.empty":
        "Password is required",
      "string.min":
        "Password must be at least 6 characters"
    })
});