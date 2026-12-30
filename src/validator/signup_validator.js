import { body } from "express-validator";

const signupValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("name cannot be empty")
    .isLength({ max: 50 })
    .withMessage("name is too long")
    .matches(/^[\p{L}][\p{L}' -]*$/u)
    .withMessage("name contains invalid characters"),
  body("email").isEmail().withMessage("valid email is required"),
  body("username")
    .trim()
    .notEmpty()
    .withMessage("username cannot be empty")
    .isLength({ min: 3, max: 30 })
    .withMessage("username must be between 3 and 30 characters")
    .matches(/^[A-Za-z0-9_]+$/)
    .withMessage("username may only contain letters, numbers, and underscores"),
  body("password")
    .isLength({ min: 8, max: 72 })
    .withMessage("password must be between 8 and 72 characters"),
  body("confirmpassword")
    .custom((value, { req }) => value === req.body.password)
    .withMessage("passwords must match"),
];

export default signupValidator;
