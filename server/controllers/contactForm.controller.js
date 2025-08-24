import ContactForm from "../models/ContactForm.model.js";

export const submitContactForm = async (req, res) => {
  try {
    const { fullname, email, phone, subject, message } = req.body;
    if (!fullname || !email || !phone || !subject || !message) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }
    const contactForm = await ContactForm.create({
      fullname,
      email,
      phone,
      subject,
      message,
    });

    if (!contactForm) {
      return res.status(400).json({
        success: false,
        message: "Contact Form Not Submited",
      });
    }

    res.status(201).json({
      success: true,
      message: "Contact form is submited successfully",
    });
  } catch (error) {
    console.log("Server Internal Error: ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Internal Error",
      error: error,
    });
  }
};
