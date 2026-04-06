export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;

    if (!body || typeof body !== "object") {
      return Response.json({ error: "Requête invalide." }, { status: 400 });
    }

    // Basic, dependency-free validation (server-side) to back up client checks.
    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const website = typeof body.website === "string" ? body.website.trim() : "";

    if (website) {
      // Honeypot hit — pretend it worked.
      return Response.json({ ok: true }, { status: 200 });
    }

    if (!fullName || !email || !message) {
      return Response.json({ error: "Champs requis manquants." }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "E-mail invalide." }, { status: 400 });
    }

    if (message.length < 20) {
      return Response.json(
        { error: "Message trop court (20 caractères minimum)." },
        { status: 400 },
      );
    }

    // TODO: Connect to your CRM / email / Supabase here.
    // For now we acknowledge the request to keep UX smooth.
    console.log("[contact] new message", {
      fullName,
      email,
      phone: typeof body.phone === "string" ? body.phone.trim() : undefined,
      cityInterest:
        typeof body.cityInterest === "string" ? body.cityInterest.trim() : undefined,
      intent: typeof body.intent === "string" ? body.intent : undefined,
      budget: typeof body.budget === "string" ? body.budget.trim() : undefined,
      message,
    });

    return Response.json({ ok: true }, { status: 200 });
  } catch {
    return Response.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

