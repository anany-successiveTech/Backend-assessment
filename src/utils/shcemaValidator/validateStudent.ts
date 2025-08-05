import Joi from "joi";

export const studentSignupSchema = Joi.object({
  name: Joi.string().required().min(4).max(30),
  email: Joi.string().email().required(),
  age: Joi.number().required().max(100),
  grade: Joi.string().required(),
});

export const studentLoginSchema = Joi.object({
  email: Joi.string().required().email(),
  password: Joi.string().required().min(4).max(12),
});
