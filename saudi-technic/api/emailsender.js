import nodemailer from "nodemailer";

const DEFAULT_TO_EMAIL = "fawzi@saudi-technic.com";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, phone, company, inquiryType, subject, message } = req.body ?? {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.error("Email delivery is not configured: missing Gmail credentials");
      return res.status(500).json({ error: "Email delivery is not configured" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    const recipientEmail = process.env.TO_EMAIL || DEFAULT_TO_EMAIL;

    await transporter.sendMail({
      from: `"STI Website" <${process.env.GMAIL_USER}>`,
      to: recipientEmail,
      replyTo: email,
      subject: subject || `${inquiryType} inquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Industry / Company: ${company || "Not provided"}`,
        `Inquiry type: ${inquiryType || "Not provided"}`,
        `Subject: ${subject || "Not provided"}`,
        "",
        message,
      ].join("\n"),
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Email send failed:", err);
    return res.status(500).json({ error: "Failed to send email" });
  }
}