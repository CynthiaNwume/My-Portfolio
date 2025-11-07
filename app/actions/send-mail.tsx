"use server"

import { Resend } from "resend"

// Initialize Resend with API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY)

// Server action to handle contact form submissions
// Sends email notifications when someone reaches out through the portfolio
export async function sendEmail(formData: { name: string; email: string; message: string }) {
  try {
    // Validate form data
    if (!formData.name || !formData.email || !formData.message) {
      return { success: false, error: "All fields are required" }
    }

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      return { success: false, error: "Invalid email address" }
    }

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev", // Resend's verified test domain
      to: "chi.nwume@gmail.com", // My email where I receive contact form messages
      subject: `Portfolio Contact: ${formData.name}`,
      replyTo: formData.email, // Allows me to reply directly to the sender
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #ec4899; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;">
              <strong style="color: #555;">Name:</strong> 
              <span style="color: #333;">${formData.name}</span>
            </p>
            <p style="margin: 10px 0;">
              <strong style="color: #555;">Email:</strong> 
              <span style="color: #333;">${formData.email}</span>
            </p>
          </div>
          <div style="margin: 20px 0;">
            <h3 style="color: #555; margin-bottom: 10px;">Message:</h3>
            <p style="color: #333; line-height: 1.6; white-space: pre-wrap;">${formData.message}</p>
          </div>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          <p style="color: #999; font-size: 12px;">
            This email was sent from your portfolio contact form at ekenenwume.com
          </p>
        </div>
      `,
    })

    // Check if email sending failed
    if (error) {
      console.error("Resend error:", error)
      return {
        success: false,
        error: "Failed to send message. Please try again or email me directly at chi.nwume@gmail.com",
      }
    }

    // Email sent successfully
    console.log("Email sent successfully:", data)
    return {
      success: true,
      message: "Thank you for reaching out! I will get back to you soon.",
    }
  } catch (error) {
    console.error("Error sending email:", error)
    return {
      success: false,
      error: "Failed to send message. Please try again or email me directly at chi.nwume@gmail.com",
    }
  }
}
