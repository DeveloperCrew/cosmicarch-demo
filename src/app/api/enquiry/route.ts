import { NextResponse } from "next/server";

const text = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (text(body.company)) return NextResponse.json({ ok: true }); // honeypot: silently ignore bots

  const name = text(body.name, 200);
  const email = text(body.email, 200);
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Name and a valid email are required." }, { status: 422 });
  }

  const enquiry = {
    name, email,
    phone: text(body.phone, 60),
    types: Array.isArray(body.types) ? body.types.map((t) => text(t, 60)).filter(Boolean) : [],
    location: text(body.location, 200),
    size: text(body.size, 60), stage: text(body.stage, 80),
    budget: text(body.budget, 60), timing: text(body.timing, 60),
    message: text(body.message),
    receivedAt: new Date().toISOString(),
  };

  // TODO: deliver the enquiry. For now it is only logged in the server terminal.
  // Plug in an email service here (for example Resend, SendGrid or Nodemailer),
  // or save it to a database or Google Sheet.
  console.log("New project enquiry:", enquiry);

  return NextResponse.json({ ok: true });
}
