import { type NextRequest, NextResponse } from "next/server";

interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  city?: string;
  country?: string;
  phone?: string;
  building?: string;
  stage?: string;
  outcome?: string;
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const data: ContactFormData = await request.json();

    // Validate required fields
    if (!data.name || !data.email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Validate email format
    if (!validateEmail(data.email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // In production, you would:
    // 1. Send email notification (e.g., via Resend, SendGrid, AWS SES)
    // 2. Store in database
    // 3. Add to CRM
    // 4. Send Slack/Discord notification
    // 5. Trigger webhook

    // For now, log the submission and return success
    console.log("Contact form submission:", {
      timestamp: new Date().toISOString(),
      ...data,
    });

    // Example: Send to webhook (uncomment and configure for production)
    // await fetch(process.env.CONTACT_WEBHOOK_URL!, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({
    //     ...data,
    //     timestamp: new Date().toISOString(),
    //     source: "website-contact-form"
    //   }),
    // });

    return NextResponse.json(
      { 
        success: true, 
        message: "Thank you for your submission. We will get back to you soon!" 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to process your request. Please try again." },
      { status: 500 }
    );
  }
}