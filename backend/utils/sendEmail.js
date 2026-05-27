const nodemailer = require("nodemailer");

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendEmail = async (to,subject,html) => {
  try {
    const info = await transporter.sendMail({
      from: '"Which ToDo Team" <noreply@whichtodo.com>',
      to: to,
      subject: subject,
      html: html,
    });
  } catch (err) {
    console.error("Error while sending mail:", err);
  }
};

module.exports = sendEmail;