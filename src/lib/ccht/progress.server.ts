import { getSql } from "@/lib/db";

export async function readProgress(userId: string): Promise<string | null> {
  const sql = await getSql();
  const rows = await sql<{ payload: string }>`
    select payload from ccht_progress where user_id = ${userId}
  `;
  return rows[0]?.payload ?? null;
}

export async function writeProgress(userId: string, payload: string): Promise<void> {
  const sql = await getSql();
  await sql`
    insert into ccht_progress (user_id, payload, updated_at)
    values (${userId}, ${payload}, now())
    on conflict (user_id) do update
      set payload = excluded.payload, updated_at = now()
  `;
}
