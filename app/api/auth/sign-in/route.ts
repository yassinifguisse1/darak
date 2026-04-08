export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) return Response.json({ error: "Requête invalide." }, { status: 400 });

    const website = typeof body.website === "string" ? body.website.trim() : "";
    if (website) return Response.json({ ok: true }, { status: 200 });

    // Placeholder endpoint: hook into Clerk/Supabase later.
    return Response.json({ ok: true }, { status: 200 });
  } catch {
    return Response.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

