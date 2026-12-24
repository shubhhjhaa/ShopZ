// ShopZ OTP email template
// Email clients (Gmail, Outlook) only support simple HTML, so this uses tables + inline styles.

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function otpTemplate(name, otp) {
  const safeName = escapeHtml(name);
  const year = new Date().getFullYear();

  const otpBoxes = String(otp)
    .split("")
    .map(
      (digit) => `
        <td style="padding:0 6px;">
          <div style="width:54px;height:64px;line-height:64px;background:#ffffff;border:2px solid #e4ddff;border-radius:12px;font-family:'Segoe UI',Arial,sans-serif;font-size:30px;font-weight:700;color:#4f2bd9;text-align:center;">${digit}</div>
        </td>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your ShopZ verification code</title>
</head>
<body style="margin:0;padding:0;background:#f3f1fb;">
  <!-- preview text shown in the inbox list -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">Your ShopZ verification code is ${otp}. It expires in 5 minutes.</div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f3f1fb;padding:40px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 8px 30px rgba(79,43,217,0.10);">

          <!-- Header -->
          <tr>
            <td align="center" bgcolor="#4f2bd9" style="background:#4f2bd9;background-image:linear-gradient(135deg,#6a3df0 0%,#4f2bd9 55%,#3a1fb0 100%);padding:36px 24px 32px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width:44px;height:44px;background:#ffffff;border-radius:12px;text-align:center;vertical-align:middle;font-family:'Segoe UI',Arial,sans-serif;font-size:24px;font-weight:800;color:#4f2bd9;">Z</td>
                  <td style="padding-left:12px;font-family:'Segoe UI',Arial,sans-serif;font-size:26px;font-weight:800;color:#ffffff;letter-spacing:0.5px;">ShopZ</td>
                </tr>
              </table>
              <p style="margin:14px 0 0;font-family:'Segoe UI',Arial,sans-serif;font-size:14px;color:#d9d0ff;">Shop smarter. Live better.</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 36px 12px;font-family:'Segoe UI',Arial,sans-serif;color:#2b2540;">
              <h1 style="margin:0 0 12px;font-size:22px;font-weight:700;color:#1d1733;">Verify your email</h1>
              <p style="margin:0 0 8px;font-size:15px;line-height:24px;color:#5b5570;">Hi ${safeName},</p>
              <p style="margin:0;font-size:15px;line-height:24px;color:#5b5570;">Welcome to ShopZ! Use the code below to finish creating your account.</p>
            </td>
          </tr>

          <!-- OTP -->
          <tr>
            <td align="center" style="padding:24px 24px 8px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="background:#f7f5ff;border-radius:16px;padding:22px 16px;">
                <tr>${otpBoxes}
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:10px 36px 0;font-family:'Segoe UI',Arial,sans-serif;">
              <p style="margin:0;font-size:14px;color:#5b5570;">This code expires in <b style="color:#4f2bd9;">5 minutes</b>.</p>
            </td>
          </tr>

          <!-- Security note -->
          <tr>
            <td style="padding:28px 36px 36px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fff8ec;border-left:4px solid #f5a623;border-radius:8px;">
                <tr>
                  <td style="padding:14px 16px;font-family:'Segoe UI',Arial,sans-serif;font-size:13px;line-height:20px;color:#7a5a1e;">
                    <b>Never share this code.</b> ShopZ will never ask for your OTP by phone, chat or email. If you didn't try to sign up, you can safely ignore this email.
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="background:#faf9fe;border-top:1px solid #eeebf7;padding:22px 24px;font-family:'Segoe UI',Arial,sans-serif;">
              <p style="margin:0 0 4px;font-size:12px;color:#9a94ad;">You're receiving this because someone signed up for ShopZ with this email.</p>
              <p style="margin:0;font-size:12px;color:#9a94ad;">&copy; ${year} ShopZ. All rights reserved.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
