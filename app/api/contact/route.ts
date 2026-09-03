import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// A látogató által beírt szöveg HTML-ként kerülne a levélbe, ezért a HTML-ben
// jelentéssel bíró karaktereket ártalmatlanítjuk, mielőtt beillesztjük.
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("RESEND_API_KEY is not set");
      return NextResponse.json({ error: "Szerverhiba." }, { status: 500 });
    }

    const resend = new Resend(apiKey);

    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Minden mező kitöltése kötelező." },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3b82f6; border-bottom: 2px solid #3b82f6; padding-bottom: 8px;">
          Új üzenet a weboldalról
        </h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569; width: 120px;">Feladó neve:</td>
            <td style="padding: 8px 0; color: #1e293b;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Email cím:</td>
            <td style="padding: 8px 0; color: #1e293b;"><a href="mailto:${encodeURIComponent(email)}" style="color: #3b82f6;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Tárgy:</td>
            <td style="padding: 8px 0; color: #1e293b;">${safeSubject}</td>
          </tr>
        </table>
        <div style="margin-top: 16px; padding: 16px; background: #f8fafc; border-radius: 8px; border-left: 4px solid #3b82f6;">
          <p style="margin: 0; font-weight: bold; color: #475569; margin-bottom: 8px;">Üzenet:</p>
          <p style="margin: 0; color: #1e293b; line-height: 1.6;">${safeMessage}</p>
        </div>
        <p style="margin-top: 24px; font-size: 12px; color: #94a3b8;">
          Ez az email a DevDuo Studio weboldalának kapcsolatfelvételi űrlapján keresztül érkezett.
        </p>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: "DevDuo Studio <info@devduo.eu>",
      to: ["hajnalka@devduo.eu"],
      subject: `[DevDuo] ${subject} – ${name}`,
      replyTo:email,
      html,
    });

    if (error) {
      // A részletes hiba a szerver logjába megy, a látogató csak általános üzenetet kap.
      console.error("Resend error details:", JSON.stringify(error));
      return NextResponse.json(
        { error: "Az üzenetet nem sikerült elküldeni. Kérjük, próbáld újra, vagy írj közvetlenül: hajnalka@devduo.eu" },
        { status: 500 }
      );
    }

    console.log("Email sent successfully:", data?.id);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Szerverhiba." }, { status: 500 });
  }
}
