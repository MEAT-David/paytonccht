import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-D3CQQPeB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-CVjBLq_c.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var SECTIONS = /* @__PURE__ */ new Set([
	"clinical",
	"technical",
	"environment",
	"role",
	"mix"
]);
var MODES = /* @__PURE__ */ new Set([
	"full",
	"retest",
	"drill",
	"mix",
	"quest"
]);
function asTutorCall(input) {
	if (!input || typeof input.id !== "string" || !MODES.has(input.mode) || !SECTIONS.has(input.setSection)) throw new Error("Bad tutor request");
	const order = input.order;
	if (!Array.isArray(order) || order.length !== 4) throw new Error("Bad tutor request");
	if (new Set(order).size !== 4 || order.some((n) => n !== 0 && n !== 1 && n !== 2 && n !== 3)) throw new Error("Bad tutor request");
	const picked = input.picked == null ? null : Number(input.picked);
	if (picked != null && (picked < 0 || picked > 3 || !Number.isInteger(picked))) throw new Error("Bad tutor request");
	const index = Math.max(1, Math.min(40, Math.round(Number(input.index)) || 1));
	const total = Math.max(1, Math.min(40, Math.round(Number(input.total)) || 1));
	return {
		id: input.id.slice(0, 80),
		order: [
			order[0],
			order[1],
			order[2],
			order[3]
		],
		picked,
		mode: input.mode,
		setSection: input.setSection,
		index,
		total
	};
}
var accessCheck_createServerFn_handler = createServerRpc({
	id: "304881b7d893eaa833c0f5c13e5df87d883a58a57c3bcc0beb837c2feae1a7af",
	name: "accessCheck",
	filename: "src/lib/ccht/api.ts"
}, (opts) => accessCheck.__executeServer(opts));
var accessCheck = createServerFn({ method: "GET" }).handler(accessCheck_createServerFn_handler, async () => {
	const { resolveAccess } = await import("./access.server-DRgZ7rqK.mjs");
	return resolveAccess();
});
var claimBot_createServerFn_handler = createServerRpc({
	id: "85750ad70d6268a5c9e9f47a95467a28e7b9059a073083b75ef3f5c40c01d872",
	name: "claimBot",
	filename: "src/lib/ccht/api.ts"
}, (opts) => claimBot.__executeServer(opts));
var claimBot = createServerFn({ method: "POST" }).validator((key) => typeof key === "string" ? key : "").handler(claimBot_createServerFn_handler, async ({ data }) => {
	const { allowedResult, claimBotKey } = await import("./access.server-DRgZ7rqK.mjs");
	if (!await claimBotKey(data)) return { status: "denied" };
	return allowedResult(false);
});
var drawSet_createServerFn_handler = createServerRpc({
	id: "437f27d289036ae2b2ff25c8d96111cd4d102407bc500f2d4569d47ae0ae3f50",
	name: "drawSet",
	filename: "src/lib/ccht/api.ts"
}, (opts) => drawSet.__executeServer(opts));
var drawSet = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || !SECTIONS.has(input.section) || !MODES.has(input.mode)) throw new Error("Bad set");
	const missedIds = Array.isArray(input.missedIds) ? input.missedIds.filter((id) => typeof id === "string").slice(0, 30) : [];
	return {
		section: input.section,
		mode: input.mode,
		missedIds
	};
}).handler(drawSet_createServerFn_handler, async ({ data }) => {
	const { resolveAccess } = await import("./access.server-DRgZ7rqK.mjs");
	if ((await resolveAccess()).status !== "ok") return null;
	const { buildSet } = await import("./draw.server-BjxFLQRS.mjs");
	return buildSet(data);
});
var gradePick_createServerFn_handler = createServerRpc({
	id: "2e7f71cb623656f5ef3c512cb90ac1a282ac43d119e486f7533eacbee9435291",
	name: "gradePick",
	filename: "src/lib/ccht/api.ts"
}, (opts) => gradePick.__executeServer(opts));
var gradePick = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input.id !== "string" || typeof input.choice !== "number") throw new Error("Bad answer");
	return {
		id: input.id,
		choice: input.choice
	};
}).handler(gradePick_createServerFn_handler, async ({ data }) => {
	const { resolveAccess } = await import("./access.server-DRgZ7rqK.mjs");
	if ((await resolveAccess()).status !== "ok") return null;
	const { revealQuestion } = await import("./draw.server-BjxFLQRS.mjs");
	return revealQuestion(data.id, data.choice);
});
var loadProgress_createServerFn_handler = createServerRpc({
	id: "d862f68b87a0f6efaa938dcf0c6acade7042991ecf54e4e942a231db1edcfe9d",
	name: "loadProgress",
	filename: "src/lib/ccht/api.ts"
}, (opts) => loadProgress.__executeServer(opts));
var loadProgress = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(loadProgress_createServerFn_handler, async ({ context }) => {
	const { readProgress } = await import("./progress.server-813M05uU.mjs");
	return readProgress(context.userId);
});
var saveProgress_createServerFn_handler = createServerRpc({
	id: "7d5bf5e37ded759dce3106a7b3b9b086918863156cd684e3129296727f5881dd",
	name: "saveProgress",
	filename: "src/lib/ccht/api.ts"
}, (opts) => saveProgress.__executeServer(opts));
var saveProgress = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((payload) => typeof payload === "string" ? payload.slice(0, 2e5) : "").handler(saveProgress_createServerFn_handler, async ({ context, data }) => {
	if (!data) return false;
	const { writeProgress } = await import("./progress.server-813M05uU.mjs");
	await writeProgress(context.userId, data);
	return true;
});
var tutorBrief_createServerFn_handler = createServerRpc({
	id: "cb8fc47e1378af1e9ff382492ab5dd574950a3843febf351d928f686e324bba3",
	name: "tutorBrief",
	filename: "src/lib/ccht/api.ts"
}, (opts) => tutorBrief.__executeServer(opts));
var tutorBrief = createServerFn({ method: "POST" }).validator((input) => asTutorCall(input)).handler(tutorBrief_createServerFn_handler, async ({ data }) => {
	const { resolveAccess } = await import("./access.server-DRgZ7rqK.mjs");
	if ((await resolveAccess()).status !== "ok") return {
		ok: false,
		error: "Sign in first."
	};
	const { tutorInstructions } = await import("./tutor.server-DCH_pU9a.mjs");
	const instructions = tutorInstructions(data);
	if (!instructions) return {
		ok: false,
		error: "That question isn't in the bank."
	};
	return {
		ok: true,
		instructions
	};
});
var tutorStart_createServerFn_handler = createServerRpc({
	id: "36e0c690e2331e27a073d6e1ebd4859669aa727eec16eb325d88c97912df228e",
	name: "tutorStart",
	filename: "src/lib/ccht/api.ts"
}, (opts) => tutorStart.__executeServer(opts));
var tutorStart = createServerFn({ method: "POST" }).validator((input) => asTutorCall(input)).handler(tutorStart_createServerFn_handler, async ({ data }) => {
	const { resolveAccess } = await import("./access.server-DRgZ7rqK.mjs");
	if ((await resolveAccess()).status !== "ok") return {
		ok: false,
		error: "Sign in first."
	};
	const { startTutorSession } = await import("./tutor.server-DCH_pU9a.mjs");
	return startTutorSession(data);
});
var tutorReply_createServerFn_handler = createServerRpc({
	id: "3198bcbbe8c7619ad6d3b61fcc2209fe07ec0c96838450dfdfd0c3f48f9b5d3c",
	name: "tutorReply",
	filename: "src/lib/ccht/api.ts"
}, (opts) => tutorReply.__executeServer(opts));
var tutorReply = createServerFn({ method: "POST" }).validator((input) => {
	return {
		call: asTutorCall(input?.call),
		turns: (Array.isArray(input?.turns) ? input.turns : []).filter((turn) => turn && (turn.role === "user" || turn.role === "assistant") && typeof turn.text === "string").slice(-12).map((turn) => ({
			role: turn.role,
			text: turn.text.slice(0, 2e3)
		}))
	};
}).handler(tutorReply_createServerFn_handler, async ({ data }) => {
	const { resolveAccess } = await import("./access.server-DRgZ7rqK.mjs");
	if ((await resolveAccess()).status !== "ok") return {
		ok: false,
		error: "Sign in first."
	};
	const { replyAsTutor } = await import("./tutor.server-DCH_pU9a.mjs");
	return replyAsTutor(data.call, data.turns);
});
//#endregion
export { accessCheck_createServerFn_handler, claimBot_createServerFn_handler, drawSet_createServerFn_handler, gradePick_createServerFn_handler, loadProgress_createServerFn_handler, saveProgress_createServerFn_handler, tutorBrief_createServerFn_handler, tutorReply_createServerFn_handler, tutorStart_createServerFn_handler };
