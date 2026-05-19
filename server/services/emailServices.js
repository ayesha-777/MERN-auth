import transporter from "../config/nodemailer.js";

export const mailOptions= async (email, name) => {
  try {
    const response = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Welcome 🎉",
      html: `
        <h2>Hello ${name} 👋</h2>
        <p>Welcome to our website 🚀</p>
      `,
    });

    console.log("EMAIL SENT:", response.messageId);
  } catch (error) {
    console.log("EMAIL ERROR:", error.message);
  }
};

export default mailOptions