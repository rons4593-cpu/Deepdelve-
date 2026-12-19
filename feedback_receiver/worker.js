// Deepdelve direct-feedback receiver (Cloudflare Worker template).
// Deploy only after Meta authorizes a host/account. Secrets stay server-side:
// FEEDBACK_WEBHOOK_URL (optional forward to Muse Mail/inbox webhook),
// FEEDBACK_KV (optional KV binding for storage + rate limiting).
const MAX_BYTES = 32768;
export default {
  async fetch(request, env) {
    if (request.method !== "POST") return json({ok:false,error:"POST only"},405);
    const text = await request.text();
    if (text.length > MAX_BYTES) return json({ok:false,error:"too large"},413);
    let p; try { p = JSON.parse(text); } catch { return json({ok:false,error:"bad json"},400); }
    if (p.kind !== "deepdelve-3d-feedback" || p.schema !== 2) return json({ok:false,error:"bad schema"},400);
    if (p.consent !== "explicit_tester_tap" || p.honeypot) return json({ok:false,error:"consent/spam check"},400);
    for (const k of ["tester","what_works","what_to_change","bugs"])
      if (String(p[k]||"").length > 4000) return json({ok:false,error:"field too long"},400);
    const ip = request.headers.get("cf-connecting-ip") || "unknown";
    if (env.FEEDBACK_KV) {
      const key = `rate:${ip}:${Math.floor(Date.now()/60000)}`;
      const count = Number(await env.FEEDBACK_KV.get(key) || 0);
      if (count >= 5) return json({ok:false,error:"rate limited"},429);
      await env.FEEDBACK_KV.put(key, String(count+1), {expirationTtl:120});
      const id = p.id || crypto.randomUUID();
      await env.FEEDBACK_KV.put(`feedback:${id}`, JSON.stringify(p));
    }
    if (env.FEEDBACK_WEBHOOK_URL) {
      const r = await fetch(env.FEEDBACK_WEBHOOK_URL,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(p)});
      if (!r.ok) return json({ok:false,error:"forward failed"},502);
    }
    return json({ok:true,id:p.id||"received"},201);
  }
};
function json(obj,status){return new Response(JSON.stringify(obj),{status,headers:{"content-type":"application/json"}});}
