const express= require("express");
const router= express.Router();
const authController = require("../controller/authController");

router.post("/registerss", authController.handleRegister)


module.exports= router;