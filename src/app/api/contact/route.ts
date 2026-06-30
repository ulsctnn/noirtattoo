import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

const resend = new Resend(process.env.RESEND_API_KEY);
const TO_EMAIL = process.env.CONTACT_EMAIL_TO || "thevoidink@gmail.com";

export async function POST(req: NextRequest) {
  let body: FormData;
  try {
    body = await req.formData();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const hcaptchaToken = (body.get("hcaptcha_token") as string | null)?.trim() ?? "";

  if (!hcaptchaToken) {
    return NextResponse.json({ error: "Captcha doğrulaması gerekli." }, { status: 400 });
  }

  const captchaVerify = await fetch("https://api.hcaptcha.com/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret: process.env.HCAPTCHA_SECRET ?? "",
      response: hcaptchaToken,
    }),
  });
  const captchaResult = await captchaVerify.json() as { success: boolean };
  if (!captchaResult.success) {
    return NextResponse.json({ error: "Captcha doğrulaması başarısız." }, { status: 400 });
  }

  const name        = (body.get("name") as string | null)?.trim() ?? "";
  const email       = (body.get("email") as string | null)?.trim() ?? "";
  const phoneRaw    = (body.get("phone") as string | null)?.trim() ?? "";
  const countryCode = (body.get("countryCode") as string | null)?.trim() ?? "";
  const phone       = phoneRaw ? `${countryCode} ${phoneRaw}` : "";
  const message     = (body.get("message") as string | null)?.trim() ?? "";

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Ad, e-posta ve mesaj zorunludur." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Geçersiz e-posta adresi." }, { status: 400 });
  }
  if (name.length > 100 || email.length > 200 || phone.length > 30 || message.length > 2000) {
    return NextResponse.json({ error: "Alan çok uzun." }, { status: 400 });
  }

  // dosyaları oku
  const photoEntries = body.getAll("photos") as File[];
  const attachments: { filename: string; content: string }[] = [];

  for (const file of photoEntries) {
    if (!(file instanceof File) || file.size === 0) continue;
    if (file.size > 5 * 1024 * 1024) continue;
    const arrayBuf = await file.arrayBuffer();
    const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuf)));
    attachments.push({ filename: file.name, content: base64 });
  }

  try {
    const result = await resend.emails.send({
      from: "Noir Tattoo İletişim <onboarding@resend.dev>",
      to: TO_EMAIL,
      replyTo: email,
      subject: `Yeni Dövme Talebi — ${name}`,
      attachments,
      html: `
        <div style="font-family: monospace; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #ffffff; padding: 32px; border-radius: 12px;">
          <h2 style="color: #ccff00; letter-spacing: 0.1em; margin: 0 0 24px;">YENİ RANDEVU TALEBİ</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
              <td style="padding: 12px 0; color: rgba(255,255,255,0.5); width: 120px;">Ad Soyad</td>
              <td style="padding: 12px 0;">${name}</td>
            </tr>
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
              <td style="padding: 12px 0; color: rgba(255,255,255,0.5);">E-posta</td>
              <td style="padding: 12px 0;"><a href="mailto:${email}" style="color: #ccff00;">${email}</a></td>
            </tr>
            ${phone ? `
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
              <td style="padding: 12px 0; color: rgba(255,255,255,0.5);">Telefon</td>
              <td style="padding: 12px 0;"><a href="tel:${phone}" style="color: #ccff00;">${phone}</a></td>
            </tr>` : ""}
            <tr>
              <td style="padding: 12px 0; color: rgba(255,255,255,0.5); vertical-align: top;">Mesaj</td>
              <td style="padding: 12px 0; line-height: 1.6;">${message.replace(/\n/g, "<br>")}</td>
            </tr>
            ${attachments.length > 0 ? `
            <tr style="border-top: 1px solid rgba(255,255,255,0.1);">
              <td style="padding: 12px 0; color: rgba(255,255,255,0.5);">Fotoğraf</td>
              <td style="padding: 12px 0; color: rgba(204,255,0,0.8);">${attachments.length} dosya eklendi</td>
            </tr>` : ""}
          </table>
          <p style="margin: 24px 0 0; color: rgba(255,255,255,0.3); font-size: 12px;">
            Noir Tattoo İletişim Formu — ${new Date().toLocaleString("tr-TR")}
          </p>
        </div>
      `,
    });

    if (result.error) {
      return NextResponse.json({ error: result.error.message }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Resend exception:", err);
    return NextResponse.json({ error: "E-posta gönderilemedi." }, { status: 500 });
  }
}
