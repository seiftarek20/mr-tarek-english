// بيتأكد إن قاعدة البيانات شغالة. القيم دي هي نفسها الظاهرة في public/config.js.
export async function pingDatabase() {
  const r = await fetch('https://isxgeebsbtqhcauhsvhg.supabase.co/rest/v1/rpc/ping', {
    method: 'POST',
    headers: { apikey: 'sb_publishable_Tzxx7qUIaQmOXVTy4zmDNQ_p6wfnN9H', 'Content-Type': 'application/json' },
    body: '{}'
  });
  return r.ok && (await r.json()) === 1;
}

export async function GET() {
  const db = await pingDatabase().catch(() => false);
  return Response.json({ db }, { status: db ? 200 : 503, headers: { 'Cache-Control': 'no-store' } });
}
