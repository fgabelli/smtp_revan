import express from "express";
import bodyParser from "body-parser";
import nodemailer from "nodemailer";

const app = express();
app.use(bodyParser.json());

// Configurazione SMTP (usa le tue credenziali TurboSMTP)
const transporter = nodemailer.createTransport({
  host: "pro.eu.turbo-smtp.com", // host europeo
  port: 587,                    // porta STARTTLS/TLS
  secure: false,
  auth: {
    user: process.env.TURBO_USER, // tuo username TurboSMTP (come variabile d’ambiente)
    pass: process.env.TURBO_PASS, // tua password TurboSMTP
  },
});

app.post("/send-recap", async (req, res) => {
  try {
    const { to, cc, subject, message, sender, replyTo } = req.body;
    await transporter.sendMail({
      from: sender || process.env.DEFAULT_SENDER,
      to,
      cc,
      subject: subject || "Revan — Recap",
      html: message,
      replyTo,
    });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default app;
