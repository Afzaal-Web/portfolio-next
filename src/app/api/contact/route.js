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
            <meta charset="UTF-8">
            </head>

            <body style="margin:0;padding:40px;background:#f4f7fb;font-family:Arial,sans-serif;">

            <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
            <td align="center">

            <table width="650" cellpadding="0" cellspacing="0"
            style="background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 15px 40px rgba(0,0,0,.08);">

            <tr>
            <td style="background:#0B1026;padding:35px;text-align:center;">
            <h1 style="margin:0;color:#FFB347;font-size:28px;">
            New Contact Form Submission
            </h1>

            <p style="margin-top:10px;color:#ffffff;">
            Someone has contacted you through your portfolio.
            </p>
            </td>
            </tr>

            <tr>
            <td style="padding:40px;">

            <table width="100%" cellpadding="12">

            <tr>
            <td width="150"><strong>Name</strong></td>
            <td>${name}</td>
            </tr>

            <tr style="background:#fafafa;">
            <td><strong>Email</strong></td>
            <td>${email}</td>
            </tr>

            <tr>
            <td><strong>Subject</strong></td>
            <td>${subject}</td>
            </tr>

            </table>

            <div style="
            margin-top:30px;
            padding:25px;
            background:#f7f9fc;
            border-left:5px solid #FFB347;
            border-radius:10px;
            ">

            <h3 style="margin-top:0;">Message</h3>

            <p style="
            line-height:1.8;
            white-space:pre-wrap;
            margin-bottom:0;
            ">
            ${message}
            </p>

            </div>

            </td>
            </tr>

            <tr>
            <td
            style="
            background:#0B1026;
            padding:20px;
            text-align:center;
            color:#bbb;
            font-size:14px;
            ">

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
      subject: "Thank you for contacting Muhammad Afzaal",
      html: `
        <!DOCTYPE html>
        <html>

        <head>
        <meta charset="UTF-8">
        </head>

        <body style="margin:0;padding:40px;background:#f4f7fb;font-family:Arial,sans-serif;">

        <table width="100%" cellpadding="0" cellspacing="0">

        <tr>

        <td align="center">

        <table width="650"
        style="
        background:#ffffff;
        border-radius:14px;
        overflow:hidden;
        box-shadow:0 15px 40px rgba(0,0,0,.08);
        ">

        <tr>

        <td
        style="
        background:linear-gradient(135deg,#0B1026,#16213E);
        padding:45px;
        text-align:center;
        ">

        <h1
        style="
        margin:0;
        color:#FFB347;
        font-size:32px;
        ">
        Muhammad Afzaal
        </h1>

        <p
        style="
        margin-top:12px;
        color:#ffffff;
        font-size:18px;
        ">
        Software Engineer • Full-Stack Developer
        </p>

        </td>

        </tr>

        <tr>

        <td style="padding:45px;">

        <h2
        style="
        margin-top:0;
        color:#111827;
        ">
        Hi ${name},
        </h2>

        <p style="line-height:1.8;color:#555;font-size:16px;">

        Thank you for contacting me through my portfolio website.

        I have successfully received your message and truly appreciate your interest.

        </p>

        <div
        style="
        margin:35px 0;
        padding:25px;
        background:#FFF8EE;
        border-radius:10px;
        border-left:5px solid #FFB347;
        ">

        <strong>Your Message</strong>

        <p style="
        margin-top:15px;
        white-space:pre-wrap;
        line-height:1.8;
        color:#555;
        ">
        ${message}
        </p>

        </div>

        <p style="line-height:1.8;color:#555;">

        I'll review your inquiry and get back to you as soon as possible.

        Normally I respond within
        <strong>24 hours.</strong>

        </p>

        <div style="margin-top:40px;">

        <a
        href="https://yourportfolio.com"
        style="
        display:inline-block;
        padding:14px 34px;
        background:#FFB347;
        color:#111827;
        text-decoration:none;
        border-radius:8px;
        font-weight:bold;
        ">

        Visit My Portfolio

        </a>

        </div>

        <p
        style="
        margin-top:50px;
        line-height:1.8;
        color:#555;
        ">

        Best Regards,

        <br><br>

        <strong>Muhammad Afzaal</strong><br>

        Software Engineer<br>

        Full-Stack Developer

        </p>

        </td>

        </tr>

        <tr>

        <td
        style="
        background:#0B1026;
        padding:25px;
        text-align:center;
        color:#bbb;
        font-size:14px;
        ">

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
