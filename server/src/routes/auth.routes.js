const { Router } = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");
const { authLimiter } = require("../middleware/rateLimiter");

const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user (rate-limited)
 * @access Public
 */
authRouter.post("/register", authLimiter, authController.registerUserController);

/**
 * @route POST /api/auth/login
 * @description login user with email and password (rate-limited)
 * @access Public
 */
authRouter.post("/login", authLimiter, authController.loginUserController);

/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
authRouter.get("/logout", authController.logoutUserController);

/**
 * @route GET /api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */
authRouter.get(
  "/get-me",
  authMiddleware.authUser,
  authController.getMeController,
);

/**
 * @route PUT /api/auth/profile
 * @description update user profile details
 * @access private
 */
authRouter.put(
  "/profile",
  authMiddleware.authUser,
  authController.updateProfileController,
);

/**
 * @route PUT /api/auth/password
 * @description update user password
 * @access private
 */
authRouter.put(
  "/password",
  authMiddleware.authUser,
  authController.updatePasswordController,
);

/**
 * @route PUT /api/auth/complete-onboarding
 * @description mark user's onboarding as completed
 * @access private
 */
authRouter.put(
  "/complete-onboarding",
  authMiddleware.authUser,
  authController.completeOnboardingController,
);

module.exports = authRouter;