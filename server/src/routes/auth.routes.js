const express = require("express");
const {
    registerUserController,
    loginUserController,
    logoutUserController,
    getProfileController,
} = require("../controllers/auth.controller");
const authRouter = express.Router();
const authMiddleware = require("../middleware/auth.middleware");

// JSDoc comment for registration, login route

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
authRouter.post("/register", registerUserController);

/**
 * @route POST /api/auth/login
 * @desc Login an existing user
 * @access Public
 */
authRouter.post("/login", loginUserController);

/**
 * @route POST /api/auth/logout
 * @desc Logout a user by blacklisting their token
 * @access Public
 */
authRouter.post("/logout", logoutUserController);

/**
 * @route GET /api/auth/get-me
 * @desc Get the profile of the logged-in user
 * @access Private
 */
authRouter.get("/get-me", authMiddleware, getProfileController);

module.exports = authRouter;