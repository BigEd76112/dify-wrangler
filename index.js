export default {
  async fetch(request, env) {
    if (request.method === "POST") {
      const data = await request.json();
      if (data.point === "ping") {
        return new Response(JSON.stringify({ result: "pong" }), {
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ result: "Wrangler is live." }));
    }
    return new Response("Wrangler Online", { status: 200 });
  },
};
