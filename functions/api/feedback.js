export async function onRequestPost({ request, env }) {
  if (!env.DB) return Response.json({ error: "Database is not configured." }, { status: 503 });
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (message.length < 3 || message.length > 2000) {
    return Response.json({ error: "Message must be between 3 and 2000 characters." }, { status: 400 });
  }
  const category = typeof body.category === "string" ? body.category.slice(0, 40) : "general";
  await env.DB.prepare("INSERT INTO feedback (category, message, created_at) VALUES (?, ?, ?)")
    .bind(category, message, new Date().toISOString()).run();
  return Response.json({ ok: true }, { status: 201 });
}