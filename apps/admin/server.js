import http from "node:http";

http.createServer(async (_req, res) => {
  const api = await fetch(process.env.API_URL).then((r) => r.text()).catch(() => "API fora do ar");
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.end(`<h1>Loja: painel</h1><pre>${api}</pre>`);
}).listen(process.env.PORT ?? 3000, "0.0.0.0");
