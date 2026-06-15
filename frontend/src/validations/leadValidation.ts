import Joi from "joi";

export const leadSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(3)
    .max(50)
    .required()
    .messages({
      "string.empty": "Name is required",
      "string.min":
        "Name must be at least 3 characters",
      "string.max":
        "Name cannot exceed 50 characters",
    }),

  company: Joi.string()
    .trim()
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.empty": "Company is required",
      "string.min":
        "Company must be at least 2 characters",
    }),

  email: Joi.string()
    .trim()
    .email({
      tlds: {
        allow: false,
      },
    })
    .required()
    .messages({
      "string.email":
        "Enter a valid email address",
      "string.empty":
        "Email is required",
    }),

  phone: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .required()
    .messages({
      "string.pattern.base":
        "Phone number must be exactly 10 digits",
      "string.empty":
        "Phone number is required",
    }),

  source: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty":
        "Source is required",
    }),

  status: Joi.string()
    .valid(
      "New",
      "Contacted",
      "Qualified",
      "Won",
      "Lost"
    )
    .required()
    .messages({
      "any.only":
        "Invalid lead status",
    }),
});