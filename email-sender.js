const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "YOUR_EMAIL@gmail.com",
    pass: "YOUR_APP_PASSWORD",
  },
});

const mailOptions = {
  from: "YOUR_EMAIL@gmail.com",
  to: "RECIPIENT_EMAIL@gmail.com",
  subject: "Hello from Node.js!",
  text: "This email was sent using Node.js and Nodemailer!",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("Error:", error.message);
  } else {
    console.log("Email sent successfully:", info.response);
  }
});
