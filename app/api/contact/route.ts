import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Champs manquants." },
        { status: 400 }
      );
    }

    // ─── Intégration email ────────────────────────────────────────────
    // Option A — Resend (recommandé pour Vercel) :
    //   npm install resend
    //   import { Resend } from "resend";
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: "noreply@lucasdanet.fr",
    //     to: "lucas@lucasdanet.fr",
    //     subject: `[Portfolio] ${subject} — ${name}`,
    //     text: `De : ${name} <${email}>\n\n${message}`,
    //   });
    //
    // Option B — Nodemailer (SMTP) :
    //   npm install nodemailer
    //   import nodemailer from "nodemailer";
    //   const transporter = nodemailer.createTransport({ ... });
    //   await transporter.sendMail({ ... });
    // ─────────────────────────────────────────────────────────────────

    console.log("Contact form submission:", { name, email, subject, message });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur." },
      { status: 500 }
    );
  }
}
