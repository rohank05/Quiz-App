import Joi from "joi";
const registerSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/).required(),
    name: Joi.string().min(3).max(30).required(),
    phoneNumber: Joi.string().pattern(/^\d{10}$/).required()
})

export { registerSchema };