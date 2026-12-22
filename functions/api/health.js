export async function onRequestGet({ env }) {
  return Response.json({
    ok: true,
    name: "Nexora API",
    version: "1.0.0",
    database: Boolean(env.DB),
    timestamp: new Date().toISOString()
  }, { headers: { "Cache-Control": "no-store" } });
}