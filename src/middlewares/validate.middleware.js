import { body, validationResult } from "express-validator";

// validate input
export const validateClassifyInput = [
  body("text")
    .exists({ checkNull: true })
    .withMessage("Text is required")
    .isString()
    .withMessage("Text must be a string")
    .trim()
    .notEmpty()
    .withMessage("Text cannot be empty")
    .isLength({ min: 3, max: 1000 })
    .withMessage("Text must be between 3 and 1000 characters long"),

  // calback to handle validation errors
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: "Validation Error",
        details: errors.array().map((err) => ({
          field: err.path,
          message: err.msg,
        })),
      });
    }
    next();
  },
];
