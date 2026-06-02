import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validation";

const leadForwardError = "Khong gui duoc du lieu dang ky.";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = leadSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const lead = {
    ...parsed.data,
    source: "landing-page",
    createdAt: new Date().toISOString(),
  };

  if (webhookUrl) {
    let response: Response;

    try {
      response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(process.env.LEAD_API_SECRET ? { authorization: `Bearer ${process.env.LEAD_API_SECRET}` } : {}),
        },
        body: JSON.stringify(lead),
        cache: "no-store",
      });
    } catch {
      return NextResponse.json({ ok: false, message: leadForwardError }, { status: 502 });
    }

    if (!response.ok) {
      return NextResponse.json({ ok: false, message: leadForwardError }, { status: 502 });
    }
  }

  return NextResponse.json({ ok: true, lead });
}
