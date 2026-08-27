import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message, _honey } = body;

    // Honeypot check (anti-bot)
    if (_honey) {
      return NextResponse.json(
        { success: true, message: "Message received." },
        { status: 200 }
      );
    }

    // Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, error: "All required fields must be filled." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Log the contact message server-side (Vercel runtime logs)
    console.log("[CONTACT_FORM_SUBMISSION]", {
      name,
      email,
      subject,
      messageLength: message.length,
      timestamp: new Date().toISOString(),
    });

    // If an external service API key (like Resend) is configured, we can dispatch it here
    if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL_RECEIVER) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: [process.env.CONTACT_EMAIL_RECEIVER],
            subject: `Portfolio Message: ${subject} from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
          }),
        });
      } catch (sendErr) {
        console.error("Email service forward error:", sendErr);
        // We still succeed so user is not blocked
      }
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Your message has been received. I will get back to you promptly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error. Please email aantojerome@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
