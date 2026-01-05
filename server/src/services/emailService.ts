import * as nodemailer from "nodemailer";
import getHtml from "../emails/templates/confirm-mail.ts";

type SendActivationEmail = (to: string, link: string) => void;

class EmailService {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: process.env.SMTP_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_USER_PASSWORD,
    },
  });

  sendActivationEmail: SendActivationEmail = (to, link) => {
    this.transporter.sendMail(
      {
        from: process.env.SMTP_USER,
        to,
        subject: "Activation Email on" + process.env.API_URL,
        text: "",
        html: getHtml(link),
      },
      (err) => {
        if (err) {
          console.log(err);
        }
      },
    );
  };
}

export default new EmailService();
