import { NextResponse } from 'next/server';

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

const recipientEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'screstha123@gmail.com';

export async function POST(request: Request) {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  if (!resendApiKey) {
    return NextResponse.json(
      { error: 'Direct email is not configured yet. Add RESEND_API_KEY to enable sending from the contact form.' },
      { status: 503 }
    );
  }

  const payload = (await request.json()) as ContactPayload;
  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const message = payload.message?.trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Please enter your name, email, and message.' }, { status: 400 });
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio <onboarding@resend.dev>',
      to: [recipientEmail],
      reply_to: email,
      subject: 'New Portfolio Inquiry',
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        '',
        'Message:',
        message,
      ].join('\n'),
    }),
  });

  if (!response.ok) {
    const providerError = await response.json().catch(() => null);
    const providerMessage =
      providerError?.message ||
      providerError?.error ||
      'Email service rejected the message. Please try again later.';
    const message = providerMessage.includes('verify a domain')
      ? `${providerMessage} For local testing, set CONTACT_TO_EMAIL to your Resend account email.`
      : providerMessage;

    return NextResponse.json({ error: message }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
