import { NextResponse } from "next/server";

const GOOGLE_SHEETS_WEBHOOK_URL =
  process.env.GOOGLE_SHEETS_WEBHOOK_URL ||
  "https://script.google.com/macros/s/AKfycbxr24OMBvAWrwS7nO0ahvYkv9QrqH1vJk5Q9Ekc1oXjQUAnxaQPvnZi5Eh6SfM-xuyJ/exec";

interface RsvpPayload {
  name?: string;
  attendance?: string;
  guests?: number;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RsvpPayload;
    const name = (body.name ?? "").trim();
    const attendance = (body.attendance ?? "").trim();
    const message = (body.message ?? "").trim().slice(0, 500);

    if (!name) {
      return NextResponse.json(
        { ok: false, error: "Por favor escribe tu nombre." },
        { status: 400 }
      );
    }

    if (attendance !== "Sí asistiré" && attendance !== "No podré asistir") {
      return NextResponse.json(
        { ok: false, error: "Selecciona si podrás asistir." },
        { status: 400 }
      );
    }

    const parsedGuests =
      attendance === "Sí asistiré"
        ? Math.min(10, Math.max(1, Number(body.guests) || 1))
        : 0;

    const response = await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        attendance,
        guests: parsedGuests,
        message,
      }),
      redirect: "follow",
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "No se pudo guardar en la lista. Intenta de nuevo o confirma por WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error submitting RSVP:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Ocurrió un error al enviar tu confirmación. Puedes avisar directo por WhatsApp.",
      },
      { status: 500 }
    );
  }
}
