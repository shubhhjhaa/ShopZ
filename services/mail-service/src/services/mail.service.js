import { transporter } from "../config/mail.js";
import config from "../config/config.js";

// data = { email, subject, from, body }
export async function sendMailService(data) {
      // mail bhejne k logic likho yha pe
    let info =   await transporter.sendMail({
        from: `${data.from} <${config.MAIL_USER}>`,
        to:data.email,
        subject:data.subject,
        html:data.body
      })
      return info;
}
