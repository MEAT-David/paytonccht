import { r as getSql } from "./db-BCigAIZQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/progress.server-813M05uU.js
async function readProgress(userId) {
	return (await (await getSql())`
    select payload from ccht_progress where user_id = ${userId}
  `)[0]?.payload ?? null;
}
async function writeProgress(userId, payload) {
	await (await getSql())`
    insert into ccht_progress (user_id, payload, updated_at)
    values (${userId}, ${payload}, now())
    on conflict (user_id) do update
      set payload = excluded.payload, updated_at = now()
  `;
}
//#endregion
export { readProgress, writeProgress };
