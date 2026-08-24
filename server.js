const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors()); // Allow frontend to access backend

// Configure Nodemailer transporter
const transporter = nodemailer.createTransport({
    service: "gmail", // You can use "hotmail", "yahoo", "outlook", etc.
    auth: {
        user: process.env.EMAIL, // Your email (stored in .env)
        pass: process.env.PASSWORD // Your email password (stored in .env)
    }
});

// API endpoint to send email
app.post("/send-email", async (req, res) => {
    const { fullName, email, phone, address, message } = req.body;

    try {
        await transporter.sendMail({
            from: `"${fullName}" <${process.env.EMAIL}>`,  // Use your own email here
            to: "dormabhu@gmail.com", // Change this to the email where you receive messages
            subject: "New Contact Form Submission",
            text: `Name: ${fullName}
                   Email: ${email}
                   Phone: ${phone}
                   Address: ${address}
                   Message: ${message}`,
            replyTo: email  // Now replies go to the sender's email
        });
        

        res.status(200).json({ success: true, message: "Email sent successfully!" });
    } catch (error) {
        console.error("Error sending email:", error);
        res.status(500).json({ success: false, message: "Email sending failed!" });
    }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
