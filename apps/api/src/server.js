import http from "node:http";
import pg from "pg";
import { createClient } from "redis";

const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const queue = await createClient({ url: process.env.REDIS_URL }).connect();

http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/pedidos") {
    await queue.lPush("pedidos", JSON.stringify({ criado: Date.now() }));
    return res.writeHead(202).end();
  }
  const { rows } = await db.query("select now() as agora");
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(rows[0]));
}).listen(process.env.PORT ?? 3000, "0.0.0.0");
