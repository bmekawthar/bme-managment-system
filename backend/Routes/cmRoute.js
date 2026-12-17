const express = require("express");
const router = express.Router();

const {
    addCMController,
    getCMsController,
    updateCMController
} = require("../Controllers/cmController");

const {
    addCMValidation,
    updateCMValidation
} = require("../Validators/cmValidate");

const authMiddleware = require("../Middleware/authMiddleware");

// Add CM
router.post(
    "/createCM",
    authMiddleware,
    addCMValidation,
    addCMController
);

// Get CMs
router.get(
    "/getCMs",
    authMiddleware,
    getCMsController
);

// Update CM
router.put(
    "/updateCM/:id",
    authMiddleware,
    updateCMValidation,
    updateCMController
);

module.exports = router;