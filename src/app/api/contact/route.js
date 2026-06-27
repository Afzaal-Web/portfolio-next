import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return Response.json(
        { success: false, message: "All fields are required" },
        { status: 400 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email to you
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: `📩 New Portfolio Inquiry - ${subject}`,
      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    @media only screen and (max-width: 600px) {
      .email-body {
        padding: 16px !important;
      }
      .email-container {
        width: 100% !important;
        border-radius: 12px !important;
      }
      .email-header {
        padding: 28px 20px !important;
      }
      .email-header h1 {
        font-size: 23px !important;
      }
      .email-content {
        padding: 24px 18px !important;
      }
      .info-label,
      .info-value {
        display: block !important;
        width: 100% !important;
        padding: 8px 0 !important;
      }
      .message-box {
        padding: 18px !important;
      }
    }
  </style>
</head>

<body class="email-body" style="margin:0;padding:40px;background:#f4f7fb;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table class="email-container" width="650" cellpadding="0" cellspacing="0" style="width:650px;max-width:100%;background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 15px 40px rgba(0,0,0,.08);">
          
          <tr>
            <td class="email-header" style="background:#0B1026;padding:35px;text-align:center;">
              <h1 style="margin:0;color:#FFB347;font-size:28px;">New Contact Form Submission</h1>
              <p style="margin:10px 0 0;color:#ffffff;">Someone has contacted you through your portfolio.</p>
            </td>
          </tr>

          <tr>
            <td class="email-content" style="padding:40px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td class="info-label" width="150" style="padding:12px;font-weight:bold;color:#111827;">Name</td>
                  <td class="info-value" style="padding:12px;color:#555;">${name}</td>
                </tr>
                <tr style="background:#fafafa;">
                  <td class="info-label" width="150" style="padding:12px;font-weight:bold;color:#111827;">Email</td>
                  <td class="info-value" style="padding:12px;color:#555;word-break:break-word;">${email}</td>
                </tr>
                <tr>
                  <td class="info-label" width="150" style="padding:12px;font-weight:bold;color:#111827;">Subject</td>
                  <td class="info-value" style="padding:12px;color:#555;">${subject}</td>
                </tr>
              </table>

              <div class="message-box" style="margin-top:30px;padding:25px;background:#f7f9fc;border-left:5px solid #FFB347;border-radius:10px;">
                <h3 style="margin-top:0;color:#111827;">Message</h3>
                <p style="line-height:1.8;white-space:pre-wrap;margin-bottom:0;color:#555;">${message}</p>
              </div>
            </td>
          </tr>

          <tr>
            <td style="background:#0B1026;padding:20px;text-align:center;color:#bbb;font-size:14px;">
              Portfolio Contact Form
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`,
    });

    // Confirmation email to submitter
    await transporter.sendMail({
      from: `"Muhammad Afzaal" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Thank you for contacting me",
      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    @media only screen and (max-width: 600px) {
      .email-body {
        padding: 16px !important;
      }
      .email-container {
        width: 100% !important;
        border-radius: 12px !important;
      }
      .email-header {
        padding: 32px 20px !important;
      }
      .email-header h1 {
        font-size: 26px !important;
      }
      .email-header p {
        font-size: 15px !important;
      }
      .email-content {
        padding: 26px 18px !important;
      }
      .email-content h2 {
        font-size: 22px !important;
      }
      .message-box {
        padding: 18px !important;
      }
      .portfolio-btn {
        display:block !important;
        text-align:center !important;
        padding:14px 20px !important;
      }
    }
  </style>
</head>

<body class="email-body" style="margin:0;padding:40px;background:#f4f7fb;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table class="email-container" width="650" cellpadding="0" cellspacing="0" style="width:650px;max-width:100%;background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 15px 40px rgba(0,0,0,.08);">
          
          <tr>
            <td class="email-header" style="background:linear-gradient(135deg,#0B1026,#16213E);padding:45px;text-align:center;">
              <h1 style="margin:0;color:#FFB347;font-size:32px;">Muhammad Afzaal</h1>
              <p style="margin:12px 0 0;color:#ffffff;font-size:18px;">Software Engineer • Full-Stack Developer</p>
            </td>
          </tr>

          <tr>
            <td class="email-content" style="padding:45px;">
              <h2 style="margin-top:0;color:#111827;">Hi ${name},</h2>

              <p style="line-height:1.8;color:#555;font-size:16px;">
                Thank you for contacting me through my portfolio website.
                I have successfully received your message and truly appreciate your interest.
              </p>

              <div class="message-box" style="margin:35px 0;padding:25px;background:#FFF8EE;border-radius:10px;border-left:5px solid #FFB347;">
                <strong style="color:#111827;">Your Message</strong>
                <p style="margin-top:15px;white-space:pre-wrap;line-height:1.8;color:#555;">${message}</p>
              </div>

              <p style="line-height:1.8;color:#555;font-size:16px;">
                I'll review your inquiry and get back to you as soon as possible.
                Normally I respond within <strong>24 hours.</strong>
              </p>

              <div style="margin-top:35px;">
                <a class="portfolio-btn" href="https://portfolio-afzaal.vercel.app/" style="display:inline-block;padding:14px 34px;background:#FFB347;color:#111827;text-decoration:none;border-radius:8px;font-weight:bold;">
                  Visit My Portfolio
                </a>
              </div>

              <p style="margin-top:45px;line-height:1.8;color:#555;">
                Best Regards,<br><br>
                <strong>Muhammad Afzaal</strong><br>
                Software Engineer<br>
                Full-Stack Developer
              </p>
            </td>
          </tr>

          <tr>
            <td style="background:#0B1026;padding:25px;text-align:center;color:#bbb;font-size:14px;">
              © 2026 Muhammad Afzaal
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`,
    });

    return Response.json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    console.error("Email error:", error);

    return Response.json(
      { success: false, message: "Failed to send email" },
      { status: 500 },
    );
  }
}
