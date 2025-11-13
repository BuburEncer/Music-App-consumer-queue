const nodemailer = require("nodemailer");

class MailSender {
  constructor() {
    this._transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });
  }

  sendEmail(targetEmail, subject, body) {
    const message = {
      from: process.env.SMTP_USER,
      to: targetEmail,
      subject: subject,
      text: body,
      attachments: [
        {
          filename: "playlist.json",
          content: body,
        },
      ],
    };

    return this._transporter.sendMail(message);
  }
}

module.exports = MailSender;
