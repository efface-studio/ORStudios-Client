import { NextResponse } from 'next/server';

export type ContactPayload = {
  name: string;
  email: string;
  category: string;
  message: string;
};

export async function POST(req: Request) {
  const body = (await req.json()) as ContactPayload;

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  // ─────────────────────────────────────────────────────────────
  // TODO: Resend 연결
  //
  // import { Resend } from 'resend';
  // const resend = new Resend(process.env.RESEND_API_KEY);
  //
  // await resend.emails.send({
  //   from: 'no-reply@orstudios.net',
  //   to: 'gpffps2000@orstudios.net',
  //   replyTo: body.email,
  //   subject: `[문의] ${body.category} — ${body.name}`,
  //   text: body.message,
  // });
  // ─────────────────────────────────────────────────────────────

  console.log('[contact]', body);

  return NextResponse.json({ ok: true });
}
