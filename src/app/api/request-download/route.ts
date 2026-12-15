import { getCloudflareContext } from "@opennextjs/cloudflare";

type RequestData = {
  name?: unknown;
  organisation?: unknown;
  email?: unknown;
  message?: unknown;
};

type MailEnvironment = {
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
};

export async function POST(request: Request) {
  let body: RequestData;

  try {
    body = await request.json() as RequestData;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const organisation = typeof body.organisation === "string" ? body.organisation.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (
    !name || name.length > 120 ||
    !organisation || organisation.length > 160 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
    !message || message.length > 5000
  ) {
    return Response.json({ error: "Please check the form fields and try again." }, { status: 400 });
  }

  let cloudflareEnv: MailEnvironment = {};
  try {
    const context = await getCloudflareContext({ async: true });
    cloudflareEnv = context.env as typeof context.env & MailEnvironment;
  } catch {
    // Local development can use values from .env.local instead.
  }

  const apiKey = process.env.RESEND_API_KEY || cloudflareEnv.RESEND_API_KEY;
  const from =
    process.env.RESEND_FROM_EMAIL || cloudflareEnv.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    return Response.json({ error: "Email delivery is not configured." }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: ["quintin@sibko.co.nz"],
        reply_to: email,
        subject: "Drawing Automator download request",
        text: [
          `Name: ${name}`,
          `Organisation: ${organisation}`,
          `Email: ${email}`,
          "",
          "Message:",
          message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      console.error("Download request email failed:", await response.text());
      return Response.json({ error: "Unable to send your request right now." }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Download request email failed:", error);
    return Response.json({ error: "Unable to send your request right now." }, { status: 502 });
  }
}