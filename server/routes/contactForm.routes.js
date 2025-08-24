import express from "express";
import { submitContactForm } from "../controllers/contactForm.controller.js";

const router = express.Router();
router.post("/contact-form", submitContactForm);

export default router;
