import nodemailer from 'nodemailer'
import Contact    from '../models/Contact.js'

export const submitContact = async (req, res) => {
  const { name, email, service, message } = req.body

  // Validate
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ success: false, message: 'Name, email and message are required.' })
  }

  // 1. Save to MongoDB
  try {
    await Contact.create({ name, email, service, message })
  } catch (err) {
    console.warn('DB save skipped:', err.message)
  }

  // 2. Send email (only if SMTP is configured)
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      })
      await transporter.sendMail({
        from: `"DREXUMI Website" <${process.env.SMTP_USER}>`,
        to:   process.env.CONTACT_TO || process.env.SMTP_USER,
        subject: `New Inquiry — ${name}`,
        html: `
          <div style="font-family:sans-serif;max-width:560px;">
            <h2 style="color:#4F8CFF;">New Contact Form Submission</h2>
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px 0;color:#999;width:100px;">Name</td><td style="padding:8px 0;font-weight:600;">${name}</td></tr>
              <tr><td style="padding:8px 0;color:#999;">Email</td><td style="padding:8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="padding:8px 0;color:#999;">Service</td><td style="padding:8px 0;">${service || '—'}</td></tr>
              <tr><td style="padding:8px 0;color:#999;vertical-align:top;">Message</td><td style="padding:8px 0;">${message.replace(/\n/g,'<br>')}</td></tr>
            </table>
          </div>
        `,
      })
    } catch (err) {
      console.warn('Email send skipped:', err.message)
    }
  }

  return res.status(200).json({
    success: true,
    message: "Thanks for reaching out! We'll get back to you within 24 hours.",
  })
}
