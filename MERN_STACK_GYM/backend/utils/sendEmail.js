import nodeMailer from "nodemailer";

export const sendEmail = async (options) => {
  console.log("SMTP_USER:", process.env.SMTP_MAIL); // Debug
  console.log("SMTP_HOST:", process.env.SMTP_HOST);

  try {
    const transporter = nodeMailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      service: process.env.SMTP_SERVICE,
      auth: {
        user: process.env.SMTP_MAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.SMTP_MAIL,
      to: process.env.SMTP_MAIL, // ✅ send to yourself
      subject: options.subject,
      text: `${options.message}\n\nSender Email: ${options.userEmail}`,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.response);
  } catch (err) {
    console.error("❌ sendEmail error:", err);
    throw new Error(err.message || "SMTP failed");
  }
};
