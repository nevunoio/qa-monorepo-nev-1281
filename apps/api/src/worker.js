import pg from "pg";
import { createClient } from "redis";

const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const queue = await createClient({ url: process.env.REDIS_URL }).connect();
let running = true;
process.on("SIGTERM", () => { running = false; });

while (running) {
  const job = await queue.brPop("pedidos", 5);
  if (job) await db.query("select $1::text", [job.element]);
}
await queue.quit();
await db.end();
