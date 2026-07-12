const DEFAULT_RECIPIENT = "santiagoacosta1013@gmail.com";
const MAX_MESSAGE_LENGTH = 4000;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = await request.json() as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (payload.company) {
    return Response.json({ ok: true });
  }

  if (!name || !isValidEmail(email) || !message || message.length > MAX_MESSAGE_LENGTH) {
    return Response.json({ error: "Please check the form fields." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "Email service is not configured." }, { status: 503 });
  }

  const recipient = process.env.CONTACT_TO_EMAIL ?? DEFAULT_RECIPIENT;
  const sender = process.env.CONTACT_FROM_EMAIL ?? "Portfolio contact <onboarding@resend.dev>";
  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "User-Agent": "daniel-santiago-portfolio/1.0",
    },
    body: JSON.stringify({
      from: sender,
      to: [recipient],
      reply_to: email,
      subject: `Portfolio contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!resendResponse.ok) {
    return Response.json({ error: "Email provider rejected the message." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
