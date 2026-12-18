import { o as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-D3CQQPeB.mjs";
import { S as statusLabel, _ as nextUp, b as percentOf, c as SECTION_ORDER, d as masteredCount, f as masteryFlavor, g as nextQuestStage, h as nextMilestone, l as dashLine, m as neededCorrect, n as EXAM_QUEST_LABEL, o as REWARDS, p as milestoneById, r as MILESTONES, s as SECTION_META, t as DINNER_CALLS, u as emptySection, v as passLine, x as recordAnswer, y as passedScore } from "./sections-CdWDTW_k.mjs";
import { n as UserButton, t as Lock } from "./lock-CyP53vmR.mjs";
import { a as HeartPulse, c as ClipboardList, i as IceCreamCone, l as BookOpen, o as Gauge, r as ShieldCheck, s as CupSoda, t as UtensilsCrossed } from "../_libs/lucide-react.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BjdAsk21.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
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
var accessCheck = createServerFn({ method: "GET" }).handler(createSsrRpc("304881b7d893eaa833c0f5c13e5df87d883a58a57c3bcc0beb837c2feae1a7af"));
var claimBot = createServerFn({ method: "POST" }).validator((key) => typeof key === "string" ? key : "").handler(createSsrRpc("85750ad70d6268a5c9e9f47a95467a28e7b9059a073083b75ef3f5c40c01d872"));
var drawSet = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || !SECTIONS.has(input.section) || !MODES.has(input.mode)) throw new Error("Bad set");
	const missedIds = Array.isArray(input.missedIds) ? input.missedIds.filter((id) => typeof id === "string").slice(0, 30) : [];
	return {
		section: input.section,
		mode: input.mode,
		missedIds
	};
}).handler(createSsrRpc("437f27d289036ae2b2ff25c8d96111cd4d102407bc500f2d4569d47ae0ae3f50"));
var gradePick = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input.id !== "string" || typeof input.choice !== "number") throw new Error("Bad answer");
	return {
		id: input.id,
		choice: input.choice
	};
}).handler(createSsrRpc("2e7f71cb623656f5ef3c512cb90ac1a282ac43d119e486f7533eacbee9435291"));
var loadProgress = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("d862f68b87a0f6efaa938dcf0c6acade7042991ecf54e4e942a231db1edcfe9d"));
var saveProgress = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((payload) => typeof payload === "string" ? payload.slice(0, 2e5) : "").handler(createSsrRpc("7d5bf5e37ded759dce3106a7b3b9b086918863156cd684e3129296727f5881dd"));
var tutorBrief = createServerFn({ method: "POST" }).validator((input) => asTutorCall(input)).handler(createSsrRpc("cb8fc47e1378af1e9ff382492ab5dd574950a3843febf351d928f686e324bba3"));
var tutorStart = createServerFn({ method: "POST" }).validator((input) => asTutorCall(input)).handler(createSsrRpc("36e0c690e2331e27a073d6e1ebd4859669aa727eec16eb325d88c97912df228e"));
var tutorReply = createServerFn({ method: "POST" }).validator((input) => {
	return {
		call: asTutorCall(input?.call),
		turns: (Array.isArray(input?.turns) ? input.turns : []).filter((turn) => turn && (turn.role === "user" || turn.role === "assistant") && typeof turn.text === "string").slice(-12).map((turn) => ({
			role: turn.role,
			text: turn.text.slice(0, 2e3)
		}))
	};
}).handler(createSsrRpc("3198bcbbe8c7619ad6d3b61fcc2209fe07ec0c96838450dfdfd0c3f48f9b5d3c"));
function progressOf(state) {
	return {
		streak: state.streak,
		bestStreak: state.bestStreak,
		answered: state.answered,
		correctTotal: state.correctTotal,
		dayStreak: state.dayStreak,
		lastStudyDay: state.lastStudyDay,
		milestones: state.milestones
	};
}
function blankSections() {
	return {
		clinical: emptySection(),
		technical: emptySection(),
		environment: emptySection(),
		role: emptySection()
	};
}
function memoryStorage() {
	const memory = /* @__PURE__ */ new Map();
	return {
		get length() {
			return memory.size;
		},
		clear: () => memory.clear(),
		getItem: (key) => memory.get(key) ?? null,
		key: (index) => [...memory.keys()][index] ?? null,
		removeItem: (key) => {
			memory.delete(key);
		},
		setItem: (key, value) => {
			memory.set(key, value);
		}
	};
}
var useCcht = create()(persist((set, get) => ({
	sections: blankSections(),
	history: [],
	session: null,
	reviewing: false,
	dinnerCall: null,
	dinnerSpins: 0,
	totalAttempts: 0,
	streak: 0,
	bestStreak: 0,
	answered: 0,
	correctTotal: 0,
	dayStreak: 0,
	lastStudyDay: null,
	milestones: [],
	questStage: 0,
	questDrinks: 0,
	soundOn: true,
	hapticOn: true,
	toast: null,
	banks: null,
	accountSignedIn: false,
	savedAt: 0,
	startError: null,
	checkError: null,
	start: (section, mode) => {
		const missedIds = section === "mix" ? [] : get().sections[section].missedIds;
		set({ startError: null });
		drawSet({ data: {
			section,
			mode,
			missedIds
		} }).then((session) => {
			if (!session) {
				set({ startError: "That set didn’t start. Try again." });
				return;
			}
			const stage = nextQuestStage(get().questStage);
			set({
				session: mode === "quest" ? {
					...session,
					questLimitMs: stage.limitMs,
					questRemainingMs: stage.limitMs,
					questExpired: false,
					questDrink: false
				} : session,
				reviewing: true,
				startError: null
			});
		}).catch(() => {
			set({ startError: "Couldn’t reach the question bank. Check the connection and try again." });
		});
	},
	pick: (choice) => {
		const session = get().session;
		if (!session || session.finished) return;
		const index = session.cursor;
		if (session.picks[index] != null) return;
		const id = session.items[index]?.id;
		if (!id) return;
		const picks = session.picks.slice();
		picks[index] = choice;
		set({
			session: {
				...session,
				picks
			},
			checkError: null
		});
		Promise.race([gradePick({ data: {
			id,
			choice
		} }), new Promise((_, reject) => {
			setTimeout(() => reject(/* @__PURE__ */ new Error("timeout")), 8e3);
		})]).then((result) => {
			if (!result) throw new Error("no result");
			const current = get().session;
			if (!current || current.finished || current.items[index]?.id !== id) return;
			const items = current.items.slice();
			items[index] = {
				...items[index],
				answer: result.answer,
				explain: result.explain,
				closer: result.closer ?? void 0
			};
			const hit = choice === result.answer;
			const recorded = recordAnswer(progressOf(get()), hit);
			const newest = recorded.fresh.at(-1);
			const milestone = newest ? milestoneById(newest) : void 0;
			set({
				session: {
					...current,
					items
				},
				checkError: null,
				streak: recorded.streak,
				bestStreak: recorded.bestStreak,
				answered: recorded.answered,
				correctTotal: recorded.correctTotal,
				dayStreak: recorded.dayStreak,
				lastStudyDay: recorded.lastStudyDay,
				milestones: recorded.milestones,
				toast: milestone ? {
					title: milestone.title,
					detail: milestone.detail
				} : get().toast
			});
		}).catch(() => {
			const current = get().session;
			if (!current) return;
			const nextPicks = current.picks.slice();
			if (nextPicks[index] === choice) nextPicks[index] = null;
			set({
				session: {
					...current,
					picks: nextPicks
				},
				checkError: "Couldn’t check that answer. Try again."
			});
		});
	},
	next: () => set((state) => {
		const session = state.session;
		if (!session || session.finished) return state;
		if (session.picks[session.cursor] == null) return state;
		if (session.cursor >= session.items.length - 1) return state;
		return { session: {
			...session,
			cursor: session.cursor + 1
		} };
	}),
	finish: (expired = false) => set((state) => {
		const session = state.session;
		if (!session || session.finished) return state;
		if (!expired) {
			if (session.picks.some((pick) => pick == null)) return state;
			if (session.items.some((item) => item.answer == null)) return state;
		}
		const total = session.items.length;
		let correct = 0;
		for (let index = 0; index < session.items.length; index += 1) {
			const item = session.items[index];
			if (session.picks[index] === item.answer) correct += 1;
		}
		const percent = percentOf(correct, total);
		const fullyAnswered = session.picks.every((pick) => pick != null) && session.items.every((item) => item.answer != null);
		const questPerfect = session.mode === "quest" && session.section === "mix" && total === 15 && correct === total && fullyAnswered;
		const pass = session.mode === "quest" ? questPerfect : passedScore(correct, total);
		const now = Date.now();
		const before = masteredCount(state.sections);
		const sections = {
			clinical: {
				...state.sections.clinical,
				missedIds: [...state.sections.clinical.missedIds]
			},
			technical: {
				...state.sections.technical,
				missedIds: [...state.sections.technical.missedIds]
			},
			environment: {
				...state.sections.environment,
				missedIds: [...state.sections.environment.missedIds]
			},
			role: {
				...state.sections.role,
				missedIds: [...state.sections.role.missedIds]
			}
		};
		for (let index = 0; index < session.items.length; index += 1) {
			const item = session.items[index];
			const bucket = sections[item.section];
			const hit = item.answer != null && session.picks[index] === item.answer;
			if (item.answer == null) continue;
			bucket.missedIds = hit ? bucket.missedIds.filter((id) => id !== item.id) : bucket.missedIds.includes(item.id) ? bucket.missedIds : [...bucket.missedIds, item.id].slice(-30);
		}
		let freshGate = false;
		let freshMastery = false;
		if (session.section !== "mix") {
			const bucket = sections[session.section];
			if (session.mode === "full" || session.mode === "retest" || session.mode === "drill") bucket.attempts += 1;
			if (session.mode === "full") {
				if (bucket.bestFullPercent == null || percent > bucket.bestFullPercent || percent === bucket.bestFullPercent && (bucket.bestFullCorrect == null || correct >= bucket.bestFullCorrect)) {
					bucket.bestFullPercent = percent;
					bucket.bestFullCorrect = correct;
					bucket.bestFullTotal = total;
				}
				if (pass && !bucket.qualifyingFullAt) {
					bucket.qualifyingFullAt = now;
					freshGate = true;
				}
			}
			if (session.mode === "retest" && pass && bucket.qualifyingFullAt && !bucket.masteredAt) {
				bucket.masteredAt = now;
				freshMastery = true;
			}
		}
		const after = masteredCount(sections);
		const reward = freshMastery && after > before ? REWARDS.find((item) => item.need === after) : void 0;
		const milestones = [...state.milestones];
		let toast = state.toast;
		let questStage = state.questStage;
		let questDrinks = state.questDrinks;
		if (questPerfect) {
			questDrinks += 1;
			if (questStage < 6) questStage += 1;
			const upcoming = nextQuestStage(questStage);
			toast = {
				title: "Fun drink",
				detail: upcoming.limitMs == null ? "Next run still has no clock." : upcoming.fasterThanExam ? `Next run is ${upcoming.label}. That is under the CCHT’s ${EXAM_QUEST_LABEL} for 15 questions.` : `Next run is ${upcoming.label}. The exam pace for 15 questions is ${EXAM_QUEST_LABEL}.`
			};
		}
		if (correct === total && total >= 8 && !milestones.includes("perfect") && session.mode !== "quest") {
			milestones.push("perfect");
			const milestone = milestoneById("perfect");
			if (milestone) toast = {
				title: milestone.title,
				detail: milestone.detail
			};
		}
		return {
			sections,
			history: [{
				id: `${now}-${Math.floor(Math.random() * 1e4)}`,
				section: session.section,
				mode: session.mode,
				correct,
				total,
				percent,
				passed: pass,
				at: now
			}, ...state.history].slice(0, 40),
			totalAttempts: state.totalAttempts + 1,
			milestones,
			toast,
			questStage,
			questDrinks,
			reviewing: true,
			session: {
				...session,
				finished: true,
				correct,
				freshGate,
				freshMastery,
				unlockedRewardId: reward?.id ?? null,
				questExpired: expired && !questPerfect,
				questDrink: questPerfect,
				questRemainingMs: expired ? 0 : session.questRemainingMs
			}
		};
	}),
	freezeQuest: (leftMs) => set((state) => {
		const session = state.session;
		if (!session || session.finished || session.questLimitMs == null) return state;
		return { session: {
			...session,
			questRemainingMs: Math.max(0, leftMs)
		} };
	}),
	pause: () => set({ reviewing: false }),
	resume: () => set({ reviewing: true }),
	drop: () => set({
		session: null,
		reviewing: false
	}),
	leaveResults: () => set({
		session: null,
		reviewing: false
	}),
	reset: () => set({
		sections: blankSections(),
		history: [],
		session: null,
		reviewing: false,
		totalAttempts: 0,
		dinnerCall: null,
		dinnerSpins: 0,
		streak: 0,
		bestStreak: 0,
		answered: 0,
		correctTotal: 0,
		dayStreak: 0,
		lastStudyDay: null,
		milestones: [],
		questStage: 0,
		questDrinks: 0,
		toast: null
	}),
	flipDinner: () => set((state) => {
		if (masteredCount(state.sections) < 4) return state;
		const call = Math.random() < .5 ? "heads" : "tails";
		const turns = 4 + Math.floor(Math.random() * 2);
		return {
			dinnerCall: call,
			dinnerSpins: state.dinnerSpins + turns
		};
	}),
	dismissToast: () => set({ toast: null }),
	toggleSound: () => set((state) => ({ soundOn: !state.soundOn })),
	toggleHaptic: () => set((state) => ({ hapticOn: !state.hapticOn })),
	noteAccess: (signedIn, banks) => set({
		accountSignedIn: signedIn,
		banks
	}),
	adoptRemote: (payload) => {
		let remote;
		try {
			remote = JSON.parse(payload);
		} catch {
			return "ignore";
		}
		if (!remote || typeof remote.savedAt !== "number" || !remote.sections) return "ignore";
		if (remote.savedAt <= get().savedAt) return "local";
		set({
			sections: remote.sections,
			history: remote.history ?? [],
			totalAttempts: remote.totalAttempts ?? 0,
			dinnerCall: remote.dinnerCall ?? null,
			dinnerSpins: remote.dinnerSpins ?? 0,
			streak: remote.streak ?? 0,
			bestStreak: remote.bestStreak ?? 0,
			answered: remote.answered ?? 0,
			correctTotal: remote.correctTotal ?? 0,
			dayStreak: remote.dayStreak ?? 0,
			lastStudyDay: remote.lastStudyDay ?? null,
			milestones: Array.isArray(remote.milestones) ? remote.milestones : [],
			questStage: typeof remote.questStage === "number" ? remote.questStage : get().questStage,
			questDrinks: typeof remote.questDrinks === "number" ? remote.questDrinks : get().questDrinks,
			session: remote.session ?? null,
			reviewing: Boolean(remote.reviewing),
			savedAt: remote.savedAt
		});
		return "remote";
	}
}), {
	name: "ccht-mastery-v1",
	version: 3,
	skipHydration: true,
	migrate: (persisted) => {
		const saved = { ...persisted };
		delete saved.scareEnabled;
		return saved;
	},
	partialize: (state) => ({
		sections: state.sections,
		history: state.history,
		session: state.session,
		reviewing: state.reviewing,
		dinnerCall: state.dinnerCall,
		dinnerSpins: state.dinnerSpins,
		totalAttempts: state.totalAttempts,
		savedAt: state.savedAt,
		streak: state.streak,
		bestStreak: state.bestStreak,
		answered: state.answered,
		correctTotal: state.correctTotal,
		dayStreak: state.dayStreak,
		lastStudyDay: state.lastStudyDay,
		milestones: state.milestones,
		questStage: state.questStage,
		questDrinks: state.questDrinks,
		soundOn: state.soundOn,
		hapticOn: state.hapticOn
	}),
	storage: createJSONStorage(() => typeof window === "undefined" ? memoryStorage() : window.localStorage)
}));
var progressTimer;
useCcht.subscribe((state, prev) => {
	if (!state.accountSignedIn) return;
	const changed = state.sections !== prev.sections || state.history !== prev.history || state.session !== prev.session || state.totalAttempts !== prev.totalAttempts || state.dinnerCall !== prev.dinnerCall || state.dinnerSpins !== prev.dinnerSpins || state.streak !== prev.streak || state.answered !== prev.answered || state.milestones !== prev.milestones || state.questStage !== prev.questStage || state.questDrinks !== prev.questDrinks || state.dayStreak !== prev.dayStreak || state.reviewing !== prev.reviewing;
	if (!changed && state.savedAt === prev.savedAt) return;
	if (changed && state.savedAt === prev.savedAt) {
		useCcht.setState({ savedAt: Date.now() });
		return;
	}
	if (progressTimer) clearTimeout(progressTimer);
	progressTimer = setTimeout(() => {
		const snap = useCcht.getState();
		saveProgress({ data: JSON.stringify({
			savedAt: snap.savedAt,
			sections: snap.sections,
			history: snap.history,
			totalAttempts: snap.totalAttempts,
			dinnerCall: snap.dinnerCall,
			dinnerSpins: snap.dinnerSpins,
			streak: snap.streak,
			bestStreak: snap.bestStreak,
			answered: snap.answered,
			correctTotal: snap.correctTotal,
			dayStreak: snap.dayStreak,
			lastStudyDay: snap.lastStudyDay,
			milestones: snap.milestones,
			questStage: snap.questStage,
			questDrinks: snap.questDrinks,
			session: snap.session,
			reviewing: snap.reviewing
		}) }).catch(() => {});
	}, 500);
});
var audio = null;
function context() {
	if (typeof window === "undefined") return null;
	const Ctx = window.AudioContext ?? window.webkitAudioContext;
	if (!Ctx) return null;
	if (!audio) audio = new Ctx();
	return audio;
}
/** Call from a tap so iOS will allow sound later, after the answer comes back. */
function primeAudio() {
	const ctx = context();
	if (ctx && ctx.state === "suspended") ctx.resume();
}
function tone(freq, when, duration, gainValue, type) {
	const ctx = context();
	if (!ctx) return;
	const start = ctx.currentTime + when;
	const osc = ctx.createOscillator();
	const gain = ctx.createGain();
	osc.type = type;
	osc.frequency.setValueAtTime(freq, start);
	gain.gain.setValueAtTime(1e-4, start);
	gain.gain.exponentialRampToValueAtTime(gainValue, start + .015);
	gain.gain.exponentialRampToValueAtTime(1e-4, start + duration);
	osc.connect(gain);
	gain.connect(ctx.destination);
	osc.start(start);
	osc.stop(start + duration + .02);
}
function playCue(cue, soundOn) {
	if (!soundOn) return;
	primeAudio();
	if (cue === "correct") {
		tone(523.25, 0, .12, .045, "sine");
		tone(659.25, .09, .16, .04, "sine");
		return;
	}
	if (cue === "wrong") {
		tone(196, 0, .16, .04, "triangle");
		return;
	}
	if (cue === "milestone") {
		tone(523.25, 0, .1, .04, "sine");
		tone(659.25, .08, .1, .04, "sine");
		tone(783.99, .16, .18, .04, "sine");
		return;
	}
	if (cue === "pass") {
		tone(392, 0, .12, .04, "sine");
		tone(523.25, .1, .12, .04, "sine");
		tone(659.25, .2, .22, .045, "sine");
		return;
	}
	tone(220, 0, .14, .035, "triangle");
	tone(174.61, .1, .18, .03, "triangle");
}
function buzz(cue, hapticOn) {
	if (!hapticOn || typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
	if (cue === "correct") navigator.vibrate(14);
	else if (cue === "wrong") navigator.vibrate([
		18,
		36,
		18
	]);
	else if (cue === "milestone" || cue === "pass") navigator.vibrate([
		12,
		28,
		12,
		28,
		20
	]);
	else navigator.vibrate(24);
}
function feedback(cue, soundOn, hapticOn) {
	playCue(cue, soundOn);
	buzz(cue, hapticOn);
}
function cn(...parts) {
	return parts.filter(Boolean).join(" ");
}
function usePrefersReducedMotion() {
	const [reduced, setReduced] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		const apply = () => setReduced(media.matches);
		apply();
		media.addEventListener("change", apply);
		return () => media.removeEventListener("change", apply);
	}, []);
	return reduced;
}
function CoinFlip() {
	const dinnerCall = useCcht((state) => state.dinnerCall);
	const spins = useCcht((state) => state.dinnerSpins);
	const flipDinner = useCcht((state) => state.flipDinner);
	const reduced = usePrefersReducedMotion();
	const [ready, setReady] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	(0, import_react.useEffect)(() => {
		if (!busy) return;
		const timer = window.setTimeout(() => setBusy(false), reduced ? 0 : 1200);
		return () => window.clearTimeout(timer);
	}, [
		busy,
		reduced,
		spins
	]);
	const rotation = spins * 360 + (dinnerCall === "tails" ? 180 : 0);
	const called = dinnerCall ? DINNER_CALLS[dinnerCall] : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 flex flex-col items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "coin-scene",
				"aria-hidden": true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: ready && !reduced ? "coin coin-spin" : "coin",
					style: { transform: `rotateY(${rotation}deg)` },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "coin-face",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex flex-col items-center px-3 text-center",
							children: dinnerCall ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-serif text-4xl leading-none",
								children: "H"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 text-xs font-semibold tracking-wide uppercase",
								children: "Red Robin"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-serif text-2xl",
								children: "Flip"
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "coin-face coin-face-tails",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex flex-col items-center px-3 text-center",
							children: dinnerCall ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-serif text-4xl leading-none",
								children: "T"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 text-xs font-semibold tracking-wide uppercase",
								children: "Shady Oak"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-serif text-2xl",
								children: "Flip"
							})
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-center font-serif text-2xl text-balance text-ink",
				"aria-live": "polite",
				children: called ? called.line : "Not called yet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-center text-sm text-muted",
				children: "Heads is Red Robin. Tails is Shady Oak’s BBQ."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					if (busy) return;
					if (!reduced) setBusy(true);
					flipDinner();
				},
				disabled: busy,
				className: "mt-4 flex min-h-12 items-center justify-center rounded-2xl bg-accent px-5 font-semibold text-accent-ink disabled:opacity-60",
				children: called ? "Flip again" : "Flip the coin"
			})
		]
	});
}
var ICONS = {
	clinical: HeartPulse,
	technical: Gauge,
	environment: ShieldCheck,
	role: ClipboardList
};
var REWARD_ICONS = {
	drink: CupSoda,
	dinner: UtensilsCrossed,
	ice: IceCreamCone,
	books: BookOpen
};
function modeName(mode) {
	if (mode === "full") return "full pass";
	if (mode === "retest") return "retest";
	if (mode === "drill") return "missed-item drill";
	if (mode === "quest") return "drink run";
	return "random mix";
}
function Dashboard() {
	const sections = useCcht((state) => state.sections);
	const session = useCcht((state) => state.session);
	const history = useCcht((state) => state.history);
	const totalAttempts = useCcht((state) => state.totalAttempts);
	const dinnerCall = useCcht((state) => state.dinnerCall);
	const accountSignedIn = useCcht((state) => state.accountSignedIn);
	const startError = useCcht((state) => state.startError);
	const start = useCcht((state) => state.start);
	const resume = useCcht((state) => state.resume);
	const drop = useCcht((state) => state.drop);
	const reset = useCcht((state) => state.reset);
	const streak = useCcht((state) => state.streak);
	const bestStreak = useCcht((state) => state.bestStreak);
	const answered = useCcht((state) => state.answered);
	const correctTotal = useCcht((state) => state.correctTotal);
	const dayStreak = useCcht((state) => state.dayStreak);
	const milestones = useCcht((state) => state.milestones);
	const soundOn = useCcht((state) => state.soundOn);
	const hapticOn = useCcht((state) => state.hapticOn);
	const toggleSound = useCcht((state) => state.toggleSound);
	const toggleHaptic = useCcht((state) => state.toggleHaptic);
	const questStage = useCcht((state) => state.questStage);
	const questDrinks = useCcht((state) => state.questDrinks);
	const [pending, setPending] = (0, import_react.useState)(null);
	const [confirmReset, setConfirmReset] = (0, import_react.useState)(false);
	const [confirmDrop, setConfirmDrop] = (0, import_react.useState)(false);
	const mastered = masteredCount(sections);
	const up = nextUp(sections);
	const paused = session && !session.finished ? session : null;
	const last = history[0];
	const lifetime = answered === 0 ? null : Math.round(correctTotal / answered * 100);
	const coming = nextMilestone({
		streak,
		bestStreak,
		answered,
		correctTotal,
		dayStreak,
		lastStudyDay: null,
		milestones
	});
	const earned = MILESTONES.filter((item) => milestones.includes(item.id));
	function requestStart(section, mode) {
		primeAudio();
		if (paused) setPending({
			section,
			mode
		});
		else start(section, mode);
	}
	const continueLabel = !up ? "Run a random mix" : up.mode === "retest" ? `Take the ${SECTION_META[up.section].title} retest` : sections[up.section].attempts > 0 ? `Another ${SECTION_META[up.section].title} full pass` : `Start ${SECTION_META[up.section].title}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-4 pt-5 pb-36",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold tracking-widest text-primary uppercase",
					children: "Payton’s trainer"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-serif text-5xl text-balance text-ink",
					children: "CCHT"
				})] }), accountSignedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-lg text-muted",
				children: "Full pass, then a shorter retest. 85%, rounded up."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 grid grid-cols-3 gap-2",
				"aria-label": "Progress",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-line bg-surface px-3 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-muted",
								children: "In a row"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-serif text-3xl text-ink tabular-nums",
								children: streak
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted tabular-nums",
								children: ["Best ", bestStreak]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-line bg-surface px-3 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-muted",
								children: "Days"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-serif text-3xl text-ink tabular-nums",
								children: dayStreak
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "In a row"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-line bg-surface px-3 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-muted",
								children: "Checked"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-serif text-3xl text-ink tabular-nums",
								children: answered
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted tabular-nums",
								children: lifetime == null ? "No score yet" : `${lifetime}% right`
							})
						]
					})
				]
			}),
			coming ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-lg text-ink",
				children: [
					"Next mark: ",
					coming.title,
					". ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted tabular-nums",
						children: [coming.line, "."]
					})
				]
			}) : earned.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg text-muted",
				children: "Every listed mark is already on the board."
			}) : null,
			earned.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 flex gap-2 overflow-x-auto pb-1",
				"aria-label": "Milestones",
				children: earned.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "shrink-0 rounded-full bg-primary-soft px-3 py-2 text-base font-semibold text-ink",
					children: item.title
				}, item.id))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5",
				"aria-label": "Rewards",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-semibold text-muted",
							children: "Rewards"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-base text-ink tabular-nums",
							children: [
								mastered,
								" of 4 · ",
								totalAttempts,
								" finished"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 flex gap-2 overflow-x-auto pb-1",
						children: REWARDS.map((reward) => {
							const unlocked = mastered >= reward.need;
							const Icon = REWARD_ICONS[reward.id];
							const place = reward.id === "dinner" && dinnerCall ? DINNER_CALLS[dinnerCall].place : reward.place;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: cn("flex min-w-40 shrink-0 items-center gap-2 rounded-2xl border px-3 py-3", unlocked ? "border-accent bg-accent-soft" : "border-line bg-surface"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: cn("size-6 shrink-0", unlocked ? "text-accent" : "text-muted"),
									"aria-hidden": true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("block text-base font-semibold", unlocked ? "text-ink" : "text-muted"),
										children: reward.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate text-sm text-muted",
										children: unlocked ? place : `${reward.need} of 4`
									})]
								})]
							}, reward.id);
						})
					}),
					mastered >= 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 rounded-2xl border border-accent bg-accent-soft p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-serif text-3xl text-ink",
							children: "Flip for dinner."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinFlip, {})]
					}) : null
				]
			}),
			paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-base text-muted tabular-nums",
				children: [
					paused.section === "mix" ? "Random mix" : SECTION_META[paused.section].title,
					" ",
					modeName(paused.mode),
					" is open · question ",
					paused.cursor + 1,
					" of ",
					paused.items.length,
					".",
					" ",
					accountSignedIn ? "Saved with this sign-in." : "Saved on this device."
				]
			}) : null,
			startError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-base text-accent",
				children: startError
			}) : null,
			last ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-base text-muted tabular-nums",
				children: [
					"Last finish: ",
					last.section === "mix" ? "Mix" : SECTION_META[last.section].title,
					" ",
					modeName(last.mode),
					" · ",
					last.percent,
					"%"
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-3",
				children: [
					SECTION_ORDER.map((id) => {
						const meta = SECTION_META[id];
						const state = sections[id];
						const Icon = ICONS[id];
						const label = paused?.section === id && !state.masteredAt && !state.qualifyingFullAt ? "In progress" : statusLabel(state);
						const primaryMode = state.masteredAt ? "full" : state.qualifyingFullAt ? "retest" : "full";
						const primaryText = state.masteredAt ? "Practice a full pass" : state.qualifyingFullAt ? "Take the retest" : state.attempts > 0 ? "Another full pass" : "Start a full pass";
						const isNext = up?.section === id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: cn("rounded-2xl border bg-surface p-4", isNext ? "border-primary" : "border-line"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex min-w-0 items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												className: "size-6",
												"aria-hidden": true
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "font-serif text-3xl text-ink",
												children: meta.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-base text-muted",
												children: meta.weight
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold", state.masteredAt ? "bg-primary text-primary-ink" : state.qualifyingFullAt ? "bg-accent-soft text-accent" : "bg-bg text-muted"),
										children: label
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FullPassMeter, {
									total: meta.full,
									state,
									live: paused && paused.section === id && paused.mode === "full" ? {
										answered: paused.picks.filter((pick) => pick != null).length,
										correct: paused.items.filter((item, index) => item.answer != null && paused.picks[index] === item.answer).length,
										total: paused.items.length
									} : null
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => requestStart(id, primaryMode),
									className: "mt-3 flex min-h-14 w-full items-center justify-center rounded-2xl border border-line bg-bg px-4 text-lg font-semibold text-ink",
									children: primaryText
								}),
								state.missedIds.length > 0 || state.masteredAt || state.qualifyingFullAt && !state.masteredAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex flex-wrap gap-x-3",
									children: [
										state.qualifyingFullAt && !state.masteredAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => requestStart(id, "full"),
											className: "min-h-12 text-base font-semibold text-muted",
											children: "Another full pass"
										}) : null,
										state.masteredAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => requestStart(id, "retest"),
											className: "min-h-12 text-base font-semibold text-muted",
											children: "Retest"
										}) : null,
										state.missedIds.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => requestStart(id, "drill"),
											className: "min-h-12 text-base font-semibold text-muted",
											children: [
												"Drill ",
												Math.min(10, state.missedIds.length),
												state.missedIds.length > 10 ? ` of ${state.missedIds.length}` : "",
												" misses"
											]
										}) : null
									]
								}) : null
							]
						}, id);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => requestStart("mix", "quest"),
						className: "rounded-2xl border border-accent bg-accent-soft p-4 text-left",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrinkRun, {
							stage: questStage,
							drinks: questDrinks
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => requestStart("mix", "mix"),
						className: "flex min-h-14 items-center justify-center rounded-2xl border border-line bg-surface px-4 text-lg font-semibold text-ink",
						children: "Random mix"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "mt-8 border-t border-line pt-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: toggleSound,
							className: "min-h-12 flex-1 rounded-2xl border border-line bg-surface text-base font-semibold text-ink",
							"aria-pressed": soundOn,
							children: ["Sound ", soundOn ? "on" : "off"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: toggleHaptic,
							className: "min-h-12 flex-1 rounded-2xl border border-line bg-surface text-base font-semibold text-ink",
							"aria-pressed": hapticOn,
							children: ["Buzz ", hapticOn ? "on" : "off"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base leading-relaxed text-muted",
						children: dashLine(totalAttempts + mastered)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-base leading-relaxed text-pretty text-muted",
						children: "Built around the NNCC CCHT outline: clinical, technical, environment, role. Not an official NNCC exam. If your clinic’s procedure disagrees with a question, follow the clinic and the nurse’s order. Buzz uses the phone’s vibration. iPhones ignore that, so sound is the feedback there."
					}),
					confirmReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 rounded-2xl border border-line bg-surface p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-base text-ink",
							children: ["This wipes mastery, streaks, the dinner call, and any open set", accountSignedIn ? " saved with this sign-in." : " stored on this device."]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									reset();
									setConfirmReset(false);
								},
								className: "min-h-14 rounded-xl bg-accent text-lg font-semibold text-accent-ink",
								children: "Clear it"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirmReset(false),
								className: "min-h-14 rounded-xl border border-line text-lg font-semibold text-ink",
								children: "Keep it"
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setConfirmReset(true),
						className: "mt-4 min-h-12 text-base font-semibold text-muted",
						children: accountSignedIn ? "Clear progress for this sign-in" : "Clear progress on this device"
					})
				]
			}),
			pending || confirmDrop || confirmReset ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 px-4 pt-3 backdrop-blur-sm pb-[max(0.75rem,env(safe-area-inset-bottom))]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto flex w-full max-w-3xl gap-2",
					children: paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: resume,
						className: "flex min-h-16 flex-1 items-center justify-center rounded-2xl bg-primary px-4 text-xl font-semibold text-primary-ink",
						children: "Resume"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setConfirmDrop(true),
						className: "flex min-h-16 items-center justify-center rounded-2xl border border-line bg-surface px-4 text-lg font-semibold text-ink",
						children: "Drop"
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							if (!up) requestStart("mix", "mix");
							else requestStart(up.section, up.mode);
						},
						className: "flex min-h-16 w-full items-center justify-center rounded-2xl bg-primary px-4 text-xl font-semibold text-primary-ink",
						children: continueLabel
					})
				})
			}),
			confirmDrop ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-lg text-ink",
					children: "Drop the open set? It will not count."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							drop();
							setConfirmDrop(false);
						},
						className: "min-h-14 rounded-xl bg-ink text-lg font-semibold text-bg",
						children: "Drop it"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setConfirmDrop(false),
						className: "min-h-14 rounded-xl border border-line text-lg font-semibold text-ink",
						children: "Keep going"
					})]
				})]
			}) : null,
			pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface px-4 pt-4 pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-lg text-ink",
					children: "Starting a new set drops the one that’s open. It will not count."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							start(pending.section, pending.mode);
							setPending(null);
						},
						className: "min-h-14 rounded-xl bg-ink text-lg font-semibold text-bg",
						children: "Drop and start"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPending(null),
						className: "min-h-14 rounded-xl border border-line text-lg font-semibold text-ink",
						children: "Stay here"
					})]
				})]
			}) : null
		]
	});
}
function FullPassMeter({ total, state, live }) {
	const gate = neededCorrect(live?.total ?? total);
	const length = live?.total ?? total;
	let line = `Full pass is ${length} questions. The gate is ${gate} correct.`;
	let width = 0;
	if (state.masteredAt) {
		line = "Full pass is done. This section is mastered.";
		width = 100;
	} else if (live) {
		const left = Math.max(0, live.total - live.answered);
		const need = neededCorrect(live.total);
		const short = Math.max(0, need - live.correct);
		line = short === 0 ? `${live.correct} correct in this full pass. The gate is ${need}. ${left} still to answer.` : `${live.correct} correct so far. Gate is ${need}. ${short} more needed, and ${left} left to answer.`;
		width = need === 0 ? 0 : Math.min(100, live.correct / need * 100);
	} else if (state.qualifyingFullAt) {
		line = `Full pass cleared. The gate was ${gate} of ${length}. The retest is what’s left.`;
		width = 100;
	} else if (state.bestFullCorrect != null && state.bestFullTotal) {
		const need = neededCorrect(state.bestFullTotal);
		const short = Math.max(0, need - state.bestFullCorrect);
		line = short === 0 ? `Best full pass: ${state.bestFullCorrect} of ${state.bestFullTotal}. That meets the gate.` : `Best full pass: ${state.bestFullCorrect} of ${state.bestFullTotal}. Gate is ${need}. ${short} short.`;
		width = Math.min(100, state.bestFullCorrect / need * 100);
	} else if (state.bestFullPercent != null) {
		line = `Best full pass: ${state.bestFullPercent}%. Gate is ${gate} of ${length}.`;
		width = Math.min(100, state.bestFullPercent / 85 * 100);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-2 overflow-hidden rounded-full bg-line",
			"aria-hidden": true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full bg-primary",
				style: { width: `${width}%` }
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-base leading-snug text-ink",
			children: line
		})]
	});
}
function DrinkRun({ stage, drinks }) {
	const next = nextQuestStage(stage);
	const beaten = stage >= 6;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block font-serif text-3xl text-ink",
			children: "Drink run"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "mt-1 block text-lg leading-snug text-ink",
			children: [
				15,
				" questions. All ",
				15,
				".",
				" ",
				next.limitMs == null ? "This first one has no clock." : beaten ? `Clock is ${next.label}, under the CCHT’s ${EXAM_QUEST_LABEL}.` : `Clock is ${next.label}. The CCHT pace for 15 questions is ${EXAM_QUEST_LABEL}.`
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "mt-1 block text-base text-muted",
			children: [
				drinks === 0 ? "No extra drinks yet." : `${drinks} extra fun drink${drinks === 1 ? "" : "s"}.`,
				" ",
				beaten ? "A perfect run still pays. The clock stays faster than the exam." : "A perfect run pays a drink, then the next clock gets tighter."
			]
		})
	] });
}
var LIVE_TUTOR = "live-tutor";
var LIVE_USER = "live-user";
var WORKLET = `
class CchtPcm extends AudioWorkletProcessor {
  constructor() {
    super();
    this.step = sampleRate / 24000;
    this.acc = 0;
    this.batch = [];
  }
  process(inputs) {
    const channel = inputs[0] && inputs[0][0];
    if (!channel) return true;
    for (let i = 0; i < channel.length; i++) {
      this.acc += 1;
      if (this.acc >= this.step) {
        this.acc -= this.step;
        const sample = Math.max(-1, Math.min(1, channel[i]));
        this.batch.push(sample < 0 ? sample * 0x8000 : sample * 0x7fff);
      }
    }
    if (this.batch.length >= 2400) {
      const pcm = new Int16Array(this.batch);
      this.port.postMessage(pcm.buffer, [pcm.buffer]);
      this.batch = [];
    }
    return true;
  }
}
registerProcessor("ccht-pcm", CchtPcm);
`;
var playCtx = null;
var micCtx = null;
var playGain = null;
/** Kept for the whole visit so the phone asks for the mic once, not on every tap. */
var heldMic = null;
function usableMic() {
	const track = heldMic?.getAudioTracks()[0];
	if (!track || track.readyState === "ended") {
		heldMic = null;
		return null;
	}
	return heldMic;
}
async function micStream() {
	const existing = usableMic();
	if (existing) return existing;
	const stream = await navigator.mediaDevices.getUserMedia({
		audio: {
			echoCancellation: true,
			noiseSuppression: true,
			channelCount: 1
		},
		video: false
	});
	heldMic = stream;
	return stream;
}
function audioCtor() {
	return window.AudioContext ?? window.webkitAudioContext ?? null;
}
function ensurePlay() {
	const Ctor = audioCtor();
	if (!Ctor) return null;
	if (!playCtx || playCtx.state === "closed") {
		playCtx = new Ctor();
		playGain = playCtx.createGain();
		playGain.gain.value = 2.6;
		playGain.connect(playCtx.destination);
	}
	if (playCtx.state === "suspended") playCtx.resume();
	return playCtx;
}
function ensureMic() {
	const Ctor = audioCtor();
	if (!Ctor) return null;
	if (!micCtx || micCtx.state === "closed") micCtx = new Ctor();
	if (micCtx.state === "suspended") micCtx.resume();
	return micCtx;
}
/** Call from the tap that opens the tutor so iOS will allow sound. */
function primeTutorAudio() {
	ensurePlay();
}
function sessionUpdate(instructions, transcribe) {
	return {
		type: "session.update",
		session: {
			instructions,
			voice: "eve",
			turn_detection: {
				type: "server_vad",
				silence_duration_ms: 2500,
				prefix_padding_ms: 400
			},
			audio: {
				input: {
					format: {
						type: "audio/pcm",
						rate: 24e3
					},
					transport: "json",
					...transcribe ? { transcription: { model: "grok-transcribe" } } : {}
				},
				output: {
					format: {
						type: "audio/pcm",
						rate: 24e3
					},
					transport: "json"
				}
			}
		}
	};
}
function toBase64(buffer) {
	const bytes = new Uint8Array(buffer);
	let binary = "";
	const size = 32768;
	for (let i = 0; i < bytes.length; i += size) binary += String.fromCharCode(...bytes.subarray(i, i + size));
	return btoa(binary);
}
function fromBase64(value) {
	const binary = atob(value);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
	return bytes;
}
/** Interim transcripts arrive as the same sentence growing. Keep one bubble. */
function applyUserTranscript(prev, incoming) {
	const text = incoming.trim();
	if (!text) return prev;
	let start = prev.length;
	while (start > 0 && prev[start - 1]?.role === "user") start -= 1;
	const prior = prev.slice(start).map((line) => line.text.trim()).filter(Boolean).reduce((longest, line) => line.length > longest.length ? line : longest, "");
	const chosen = !prior || text.length >= prior.length * .6 ? text : `${prior} ${text}`.trim();
	return [...prev.slice(0, start), {
		id: LIVE_USER,
		role: "user",
		text: chosen
	}];
}
function textOf(event, keys) {
	for (const key of keys) {
		const value = event[key];
		if (typeof value === "string" && value.trim()) return value;
	}
	return "";
}
function Tutor({ questionId, order, picked, revealed, stem, choices, answer, mode, setSection, index, total, timed, onClose }) {
	const call = {
		id: questionId,
		order: [
			order[0] ?? 0,
			order[1] ?? 1,
			order[2] ?? 2,
			order[3] ?? 3
		],
		picked: revealed ? picked : null,
		mode,
		setSection,
		index,
		total
	};
	const callRef = (0, import_react.useRef)(call);
	callRef.current = call;
	const [lines, setLines] = (0, import_react.useState)([]);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("connecting");
	const [listening, setListening] = (0, import_react.useState)(false);
	const [speaking, setSpeaking] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)(null);
	const linesRef = (0, import_react.useRef)(lines);
	linesRef.current = lines;
	const listRef = (0, import_react.useRef)(null);
	const wsRef = (0, import_react.useRef)(null);
	const modeRef = (0, import_react.useRef)("voice");
	const listeningRef = (0, import_react.useRef)(false);
	const assistantRef = (0, import_react.useRef)("");
	const sourcesRef = (0, import_react.useRef)([]);
	const nextTimeRef = (0, import_react.useRef)(0);
	const streamRef = (0, import_react.useRef)(null);
	const nodeRef = (0, import_react.useRef)(null);
	const workletReady = (0, import_react.useRef)(false);
	const transcribeRef = (0, import_react.useRef)(true);
	const instructionsRef = (0, import_react.useRef)("");
	function stopPlayback() {
		for (const source of sourcesRef.current) try {
			source.stop();
		} catch {}
		sourcesRef.current = [];
		nextTimeRef.current = 0;
		setSpeaking(false);
	}
	function playPcm(b64) {
		const ctx = playCtx;
		if (!ctx || ctx.state === "closed" || !playGain) return;
		const bytes = fromBase64(b64);
		const samples = Math.floor(bytes.byteLength / 2);
		if (!samples) return;
		const view = new DataView(bytes.buffer, bytes.byteOffset, samples * 2);
		const floats = new Float32Array(samples);
		for (let i = 0; i < samples; i++) floats[i] = view.getInt16(i * 2, true) / 32768;
		const buffer = ctx.createBuffer(1, samples, 24e3);
		buffer.copyToChannel(floats, 0);
		const source = ctx.createBufferSource();
		source.buffer = buffer;
		source.connect(playGain);
		const start = Math.max(ctx.currentTime + .04, nextTimeRef.current);
		source.start(start);
		nextTimeRef.current = start + buffer.duration;
		sourcesRef.current.push(source);
		setSpeaking(true);
		source.onended = () => {
			sourcesRef.current = sourcesRef.current.filter((item) => item !== source);
			if (sourcesRef.current.length === 0) setSpeaking(false);
		};
	}
	function stopMic() {
		listeningRef.current = false;
		nodeRef.current?.disconnect();
		nodeRef.current = null;
		heldMic?.getAudioTracks().forEach((track) => {
			track.enabled = false;
		});
		streamRef.current = null;
		setListening(false);
	}
	(0, import_react.useEffect)(() => {
		listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
	}, [
		lines,
		busy,
		note
	]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		primeTutorAudio();
		ensureMic();
		function onEvent(raw) {
			let event;
			try {
				event = JSON.parse(raw);
			} catch {
				return;
			}
			const type = typeof event.type === "string" ? event.type : "";
			if (type === "error") {
				const message = typeof event.message === "string" ? event.message : typeof event.error?.message === "string" ? event.error.message : "";
				if (/cancel|buffer|empty|commit|no audio/i.test(message)) return;
				if (transcribeRef.current && /transcri/i.test(message)) {
					transcribeRef.current = false;
					const ws = wsRef.current;
					if (ws && ws.readyState === WebSocket.OPEN && instructionsRef.current) ws.send(JSON.stringify(sessionUpdate(instructionsRef.current, false)));
					return;
				}
				if (message && message.length < 180) setNote(message);
				return;
			}
			if (type === "response.created") setLines((prev) => prev.map((line) => line.id === LIVE_USER ? {
				...line,
				id: crypto.randomUUID()
			} : line));
			if (type === "response.output_audio.delta" || type === "response.audio.delta") {
				const delta = textOf(event, ["delta", "audio"]);
				if (delta) playPcm(delta);
			}
			if (type === "response.output_audio_transcript.delta" || type === "response.audio_transcript.delta" || type === "response.output_text.delta" || type === "response.text.delta") {
				const delta = textOf(event, ["delta"]);
				if (!delta) return;
				assistantRef.current += delta;
				const text = assistantRef.current;
				setLines((prev) => {
					const last = prev[prev.length - 1];
					if (last?.id === LIVE_TUTOR) return [...prev.slice(0, -1), {
						...last,
						text
					}];
					return [...prev, {
						id: LIVE_TUTOR,
						role: "tutor",
						text
					}];
				});
			}
			if (type.includes("input_audio_transcription")) {
				const text = textOf(event, [
					"transcript",
					"delta",
					"text"
				]);
				if (!text) return;
				setLines((prev) => applyUserTranscript(prev, text));
			}
			if (type === "response.done") {
				assistantRef.current = "";
				setLines((prev) => prev.map((line) => line.id === LIVE_TUTOR ? {
					...line,
					id: crypto.randomUUID()
				} : line));
			}
		}
		let opened = false;
		(async () => {
			try {
				const started = await tutorStart({ data: callRef.current });
				if (cancelled) return;
				if (!started.ok) {
					modeRef.current = "typed";
					setStatus("typed");
					setNote(started.error);
					return;
				}
				if (!started.token) {
					modeRef.current = "typed";
					setStatus("typed");
					setNote("Voice didn't start. You can still type.");
					return;
				}
				instructionsRef.current = started.instructions;
				const ws = new WebSocket("wss://api.x.ai/v1/realtime?model=grok-voice-latest", [`xai-client-secret.${started.token}`]);
				wsRef.current = ws;
				ws.onopen = () => {
					if (cancelled) return;
					opened = true;
					modeRef.current = "voice";
					setNote(null);
					ws.send(JSON.stringify(sessionUpdate(started.instructions, transcribeRef.current)));
					setStatus("live");
				};
				ws.onmessage = (message) => {
					if (typeof message.data === "string") onEvent(message.data);
				};
				ws.onclose = () => {
					if (cancelled) return;
					modeRef.current = "typed";
					setStatus("typed");
					setNote(opened ? "Voice ended. You can still type." : "Voice didn't connect. You can still type.");
				};
			} catch {
				if (cancelled) return;
				modeRef.current = "typed";
				setStatus("typed");
				setNote("The tutor didn't connect. Close it and try again.");
			}
		})();
		return () => {
			cancelled = true;
			stopMic();
			stopPlayback();
			wsRef.current?.close();
			wsRef.current = null;
			if (playCtx && playCtx.state !== "closed") playCtx.close();
			if (micCtx && micCtx.state !== "closed") micCtx.close();
			playCtx = null;
			micCtx = null;
			playGain = null;
		};
	}, [questionId]);
	(0, import_react.useEffect)(() => {
		const ws = wsRef.current;
		if (!ws || ws.readyState !== WebSocket.OPEN) return;
		let cancelled = false;
		tutorBrief({ data: callRef.current }).then((result) => {
			if (cancelled || !result.ok || ws.readyState !== WebSocket.OPEN) return;
			ws.send(JSON.stringify(sessionUpdate(result.instructions, transcribeRef.current)));
		});
		return () => {
			cancelled = true;
		};
	}, [
		revealed,
		picked,
		questionId
	]);
	async function toggleMic() {
		const ws = wsRef.current;
		if (listeningRef.current) {
			stopMic();
			ws?.send(JSON.stringify({ type: "input_audio_buffer.clear" }));
			return;
		}
		const ctx = ensureMic();
		if (!ctx || !ws || ws.readyState !== WebSocket.OPEN) {
			setNote("Voice isn't up. Type the question instead.");
			return;
		}
		try {
			await ctx.resume();
			ensurePlay();
			ws.send(JSON.stringify({ type: "input_audio_buffer.clear" }));
			const stream = await micStream();
			stream.getAudioTracks().forEach((track) => {
				track.enabled = true;
			});
			streamRef.current = stream;
			if (!workletReady.current) {
				const url = URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
				await ctx.audioWorklet.addModule(url);
				URL.revokeObjectURL(url);
				workletReady.current = true;
			}
			const source = ctx.createMediaStreamSource(stream);
			const node = new AudioWorkletNode(ctx, "ccht-pcm");
			const sink = ctx.createGain();
			sink.gain.value = 0;
			source.connect(node);
			node.connect(sink);
			sink.connect(ctx.destination);
			node.port.onmessage = (event) => {
				if (!listeningRef.current) return;
				const socket = wsRef.current;
				if (!socket || socket.readyState !== WebSocket.OPEN) return;
				socket.send(JSON.stringify({
					type: "input_audio_buffer.append",
					audio: toBase64(event.data)
				}));
			};
			nodeRef.current = node;
			listeningRef.current = true;
			setListening(true);
			setNote(null);
		} catch {
			stopMic();
			setNote("The mic is blocked. You can still type.");
		}
	}
	async function sendText() {
		const text = draft.trim();
		if (!text || busy) return;
		primeTutorAudio();
		setDraft("");
		setNote(null);
		const next = [...linesRef.current.filter((line) => line.id !== LIVE_TUTOR && line.id !== LIVE_USER), {
			id: crypto.randomUUID(),
			role: "user",
			text
		}];
		setLines(next);
		stopPlayback();
		const ws = wsRef.current;
		if (modeRef.current === "voice" && ws && ws.readyState === WebSocket.OPEN) {
			assistantRef.current = "";
			ws.send(JSON.stringify({ type: "response.cancel" }));
			ws.send(JSON.stringify({
				type: "conversation.item.create",
				item: {
					type: "message",
					role: "user",
					content: [{
						type: "input_text",
						text
					}]
				}
			}));
			ws.send(JSON.stringify({ type: "response.create" }));
			return;
		}
		setBusy(true);
		const reply = await tutorReply({ data: {
			call: callRef.current,
			turns: next.map((line) => ({
				role: line.role === "tutor" ? "assistant" : "user",
				text: line.text
			}))
		} });
		setBusy(false);
		if (!reply.ok) {
			setNote(reply.error);
			return;
		}
		setLines((current) => [...current, {
			id: crypto.randomUUID(),
			role: "tutor",
			text: reply.text
		}]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-40 flex flex-col bg-bg",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Tutor",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base font-semibold text-primary",
					children: "Tutor"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base text-muted",
					children: listening ? "Your turn" : speaking ? "Speaking" : status === "connecting" ? "Connecting" : "Ready"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "min-h-12 shrink-0 rounded-full px-3 text-base font-semibold text-ink",
					children: "Back to question"
				})]
			}),
			timed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-4 pt-2 text-base font-semibold text-accent",
				children: "The drink-run clock does not stop."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-4 mt-3 max-h-[38vh] overflow-y-auto rounded-2xl border border-line bg-surface px-4 py-3",
				"aria-label": "This question",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-lg font-semibold leading-snug text-ink",
					children: stem
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 grid gap-2",
					children: order.map((choiceIndex, displayIndex) => {
						const isCorrect = revealed && answer === choiceIndex;
						const isPicked = revealed && picked === choiceIndex;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "text-base leading-snug text-ink",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold",
									children: [[
										"A",
										"B",
										"C",
										"D"
									][displayIndex], "."]
								}),
								" ",
								choices[choiceIndex],
								isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 font-semibold text-primary",
									children: "Correct"
								}) : null,
								isPicked && !isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 font-semibold text-accent",
									children: "Not this one"
								}) : null
							]
						}, choiceIndex);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: listRef,
				className: "mt-3 flex-1 space-y-3 overflow-y-auto px-4 pb-3",
				children: [
					lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg leading-relaxed text-muted",
						children: revealed ? "Ask why that answer is the one." : "It will not name the letter until you pick one."
					}) : null,
					lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: line.role === "user" ? "ml-8 rounded-2xl bg-primary-soft px-4 py-3 text-lg leading-relaxed text-ink" : "mr-6 text-lg leading-relaxed text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1 block text-base font-semibold text-muted",
							children: line.role === "user" ? "You" : "Grok"
						}), line.text]
					}, line.id)),
					busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg text-muted",
						children: "Thinking."
					}) : null,
					note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base text-accent",
						children: note
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-line px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex w-full max-w-lg flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: draft,
							rows: 2,
							onChange: (event) => setDraft(event.target.value),
							onKeyDown: (event) => {
								if (event.key === "Enter" && !event.shiftKey) {
									event.preventDefault();
									sendText();
								}
							},
							placeholder: "Ask about this question",
							className: "min-h-16 flex-1 resize-none rounded-2xl border border-line bg-surface px-4 py-3 text-lg text-ink"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void sendText(),
							disabled: busy || !draft.trim(),
							className: "min-h-16 shrink-0 rounded-2xl bg-primary px-4 text-lg font-semibold text-primary-ink disabled:opacity-40",
							children: "Send"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void toggleMic(),
						disabled: status !== "live",
						className: "flex min-h-16 w-full items-center justify-center rounded-2xl border border-line bg-surface text-lg font-semibold text-ink disabled:opacity-40",
						children: listening ? "Mute" : "Discuss"
					})]
				})
			})
		]
	});
}
function formatClock(ms) {
	const seconds = Math.max(0, Math.ceil(ms / 1e3));
	return `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, "0")}`;
}
var CLOCK_KEY = "ccht-quest-clock";
function readClock(questKey) {
	try {
		const raw = localStorage.getItem(CLOCK_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed.questKey !== questKey || typeof parsed.endsAt !== "number") return null;
		return parsed.endsAt;
	} catch {
		return null;
	}
}
function writeClock(questKey, endsAt) {
	try {
		localStorage.setItem(CLOCK_KEY, JSON.stringify({
			questKey,
			endsAt
		}));
	} catch {}
}
function clearClock() {
	try {
		localStorage.removeItem(CLOCK_KEY);
	} catch {}
}
var LETTERS = [
	"A",
	"B",
	"C",
	"D"
];
function modeLabel$1(mode) {
	if (mode === "full") return "Full pass";
	if (mode === "retest") return "Retest";
	if (mode === "drill") return "Missed items";
	if (mode === "quest") return "Drink run";
	return "Random mix";
}
function Quiz() {
	const session = useCcht((state) => state.session);
	const pick = useCcht((state) => state.pick);
	const next = useCcht((state) => state.next);
	const finish = useCcht((state) => state.finish);
	const pause = useCcht((state) => state.pause);
	const freezeQuest = useCcht((state) => state.freezeQuest);
	const checkError = useCcht((state) => state.checkError);
	const streak = useCcht((state) => state.streak);
	const bestStreak = useCcht((state) => state.bestStreak);
	const toast = useCcht((state) => state.toast);
	const dismissToast = useCcht((state) => state.dismissToast);
	const soundOn = useCcht((state) => state.soundOn);
	const hapticOn = useCcht((state) => state.hapticOn);
	const soundRef = (0, import_react.useRef)(soundOn);
	const hapticRef = (0, import_react.useRef)(hapticOn);
	soundRef.current = soundOn;
	hapticRef.current = hapticOn;
	const heard = (0, import_react.useRef)(null);
	const heardToast = (0, import_react.useRef)(null);
	const booted = (0, import_react.useRef)(false);
	const itemId = session && !session.finished ? session.items[session.cursor]?.id : null;
	const [tutorOpen, setTutorOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setTutorOpen(false);
	}, [itemId]);
	const revealedAnswer = session && !session.finished ? session.items[session.cursor]?.answer : void 0;
	const pickedNow = session && !session.finished ? session.picks[session.cursor] : null;
	(0, import_react.useEffect)(() => {
		const first = !booted.current;
		booted.current = true;
		if (!itemId || revealedAnswer == null || pickedNow == null) return;
		const key = `${itemId}:${pickedNow}`;
		if (first) {
			heard.current = key;
			return;
		}
		if (heard.current === key) return;
		heard.current = key;
		feedback(pickedNow === revealedAnswer ? "correct" : "wrong", soundOn, hapticOn);
	}, [
		itemId,
		revealedAnswer,
		pickedNow,
		soundOn,
		hapticOn
	]);
	(0, import_react.useEffect)(() => {
		if (!toast) return;
		if (heardToast.current !== toast.title) {
			heardToast.current = toast.title;
			feedback("milestone", soundOn, hapticOn);
		}
		const timer = window.setTimeout(dismissToast, 4200);
		return () => window.clearTimeout(timer);
	}, [
		toast,
		soundOn,
		hapticOn,
		dismissToast
	]);
	const timed = Boolean(session && !session.finished && session.questLimitMs != null);
	const questLimit = session?.questLimitMs ?? null;
	const questKey = session?.items.map((item) => item.id).join(",") ?? "";
	const [leftMs, setLeftMs] = (0, import_react.useState)(session?.questRemainingMs ?? session?.questLimitMs ?? 0);
	const expiredOnce = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!timed || questLimit == null || !session || session.finished) return;
		const storedEnds = readClock(questKey);
		const fromSession = Date.now() + (session.questRemainingMs ?? questLimit);
		const endsAt = storedEnds == null ? fromSession : Math.min(storedEnds, fromSession);
		writeClock(questKey, endsAt);
		expiredOnce.current = false;
		setLeftMs(Math.max(0, endsAt - Date.now()));
		const expire = () => {
			if (expiredOnce.current) return;
			expiredOnce.current = true;
			clearClock();
			feedback("miss", soundRef.current, hapticRef.current);
			finish(true);
		};
		const tick = window.setInterval(() => {
			const left = endsAt - Date.now();
			setLeftMs(Math.max(0, left));
			if (left <= 0) expire();
		}, 250);
		const remember = window.setInterval(() => writeClock(questKey, endsAt), 2e3);
		const onHide = () => writeClock(questKey, endsAt);
		document.addEventListener("visibilitychange", onHide);
		window.addEventListener("pagehide", onHide);
		return () => {
			window.clearInterval(tick);
			window.clearInterval(remember);
			document.removeEventListener("visibilitychange", onHide);
			window.removeEventListener("pagehide", onHide);
			if (!expiredOnce.current) {
				freezeQuest(Math.max(0, endsAt - Date.now()));
				clearClock();
			}
		};
	}, [
		timed,
		questLimit,
		questKey,
		finish,
		freezeQuest
	]);
	if (!session || session.finished) return null;
	const round = session;
	const item = round.items[round.cursor];
	if (!item?.stem) return null;
	const q = item;
	const picked = round.picks[round.cursor];
	const pending = picked != null && q.answer == null;
	const revealed = picked != null && q.answer != null;
	const last = round.cursor === round.items.length - 1;
	const title = round.mode === "quest" ? "Drink run" : round.section === "mix" ? "Random mix" : SECTION_META[round.section].title;
	const progress = (round.cursor + (picked != null ? 1 : 0)) / round.items.length * 100;
	function choose(index) {
		if (picked != null) return;
		primeAudio();
		pick(index);
	}
	function advance() {
		primeAudio();
		if (!last) {
			next();
			return;
		}
		const total = round.items.length;
		const correct = round.picks.filter((choice, index) => choice === round.items[index]?.answer).length;
		feedback((round.mode === "quest" ? correct === total : correct >= neededCorrect(total)) ? "pass" : "miss", soundOn, hapticOn);
		finish();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pt-4 pb-32",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-base font-semibold text-primary",
					children: [title, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-normal text-muted",
						children: [" · ", modeLabel$1(round.mode)]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: pause,
					className: "min-h-12 shrink-0 rounded-full px-3 text-base font-semibold text-muted",
					children: "Save and exit"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "shrink-0 text-base font-semibold text-ink tabular-nums",
						children: [
							round.cursor + 1,
							" of ",
							round.items.length
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 flex-1 overflow-hidden rounded-full bg-line",
						"aria-hidden": true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-primary",
							style: { width: `${progress}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "shrink-0 text-base font-semibold text-ink tabular-nums",
						children: streak > 0 ? `${streak} in a row` : `Best ${bestStreak}`
					})
				]
			}),
			timed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: `mt-3 font-serif text-4xl tabular-nums ${leftMs <= 6e4 ? "text-accent" : "text-ink"}`,
				"aria-live": "polite",
				children: [formatClock(leftMs), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "ml-3 font-sans text-base font-semibold text-muted",
					children: [
						round.items.length,
						" of ",
						round.items.length,
						". The CCHT pace for this length is ",
						EXAM_QUEST_LABEL,
						"."
					]
				})]
			}) : round.mode === "quest" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-lg text-muted",
				children: [
					"No clock on this one. Still ",
					round.items.length,
					" of ",
					round.items.length,
					"."
				]
			}) : round.mode === "full" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-lg text-ink tabular-nums",
				children: [
					round.items.filter((entry, index) => entry.answer != null && round.picks[index] === entry.answer).length,
					" ",
					"correct so far. This full pass needs ",
					neededCorrect(round.items.length),
					" of ",
					round.items.length,
					"."
				]
			}) : null,
			toast ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 rounded-2xl bg-primary-soft px-4 py-3 text-lg leading-snug text-ink",
				role: "status",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-semibold",
						children: [toast.title, "."]
					}),
					" ",
					toast.detail
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-5 text-[1.7rem] leading-snug font-semibold text-balance text-ink",
				children: q.stem
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					primeTutorAudio();
					primeAudio();
					setTutorOpen(true);
				},
				className: "mt-4 flex min-h-14 w-full items-center justify-center rounded-2xl border border-line bg-surface text-lg font-semibold text-primary",
				children: "Ask the tutor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid gap-3",
				role: "group",
				"aria-label": "Answers",
				children: item.order.map((choiceIndex, displayIndex) => {
					const isCorrect = choiceIndex === q.answer;
					const isPicked = picked === choiceIndex;
					const state = pending && isPicked ? "pending" : !revealed ? "idle" : isCorrect ? "correct" : isPicked ? "wrong" : "dim";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-disabled": picked != null,
						onClick: () => choose(choiceIndex),
						className: cn("flex min-h-20 items-start gap-3 rounded-2xl border px-4 py-4 text-left text-[1.2rem] leading-snug", state === "idle" && "border-line bg-surface text-ink", state === "pending" && "border-ink bg-surface text-ink", state === "correct" && "pop-correct border-primary bg-primary-soft text-ink", state === "wrong" && "shake-wrong border-accent bg-accent-soft text-ink", state === "dim" && "border-line bg-surface text-muted"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full text-base font-semibold", state === "correct" && "bg-primary text-primary-ink", state === "wrong" && "bg-accent text-accent-ink", state !== "correct" && state !== "wrong" && "bg-bg text-ink"),
							children: LETTERS[displayIndex]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							revealed && isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1 block text-base font-semibold text-primary",
								children: "Correct"
							}) : null,
							revealed && isPicked && !isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1 block text-base font-semibold text-accent",
								children: "Not this one"
							}) : null,
							q.choices[choiceIndex]
						] })]
					}, choiceIndex);
				})
			}),
			pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg text-muted",
				children: "Checking that answer."
			}) : null,
			checkError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg text-accent",
				children: checkError
			}) : null,
			revealed && q.explain ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 rounded-2xl border border-line bg-surface p-4",
				"aria-live": "polite",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[1.15rem] leading-relaxed text-pretty text-ink",
					children: q.explain
				}), q.closer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-lg text-muted",
					children: q.closer
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 px-4 pt-3 backdrop-blur-sm pb-[max(0.75rem,env(safe-area-inset-bottom))]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto w-full max-w-lg",
					children: revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: advance,
						className: "flex min-h-16 w-full items-center justify-center rounded-2xl bg-primary px-4 text-xl font-semibold text-primary-ink",
						children: last ? "See the score" : "Next question"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "flex min-h-16 items-center justify-center text-lg font-semibold text-muted",
						children: pending ? "Checking that answer." : "Tap one answer."
					})
				})
			})
		]
	}), tutorOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tutor, {
		questionId: q.id,
		order: item.order,
		picked,
		revealed,
		stem: q.stem,
		choices: q.choices,
		answer: revealed && q.answer != null ? q.answer : null,
		mode: round.mode,
		setSection: round.section,
		index: round.cursor + 1,
		total: round.items.length,
		timed,
		onClose: () => setTutorOpen(false)
	}, q.id) : null] });
}
function modeLabel(mode) {
	if (mode === "full") return "Full pass";
	if (mode === "retest") return "Retest";
	if (mode === "drill") return "Missed-item drill";
	if (mode === "quest") return "Drink run";
	return "Random mix";
}
function conceptLabel(concept) {
	return concept.replaceAll("-", " ");
}
function Results() {
	const session = useCcht((state) => state.session);
	const sections = useCcht((state) => state.sections);
	const leaveResults = useCcht((state) => state.leaveResults);
	const start = useCcht((state) => state.start);
	const startError = useCcht((state) => state.startError);
	const streak = useCcht((state) => state.streak);
	const bestStreak = useCcht((state) => state.bestStreak);
	if (!session?.finished) return null;
	const total = session.items.length;
	const correct = session.correct;
	const percent = total === 0 ? 0 : Math.round(correct / total * 100);
	const need = neededCorrect(total);
	const quest = session.mode === "quest";
	const passed = quest ? correct === total && !session.questExpired : correct >= need;
	const section = session.section;
	const reward = REWARDS.find((item) => item.id === session.unlockedRewardId);
	const missed = [...new Set(session.items.filter((item, index) => item.stem && session.picks[index] !== item.answer).map((item) => item.concept).filter((concept) => Boolean(concept)))];
	let headline = passed ? "Cleared this set." : "Under the line.";
	let detail = `This set needs ${passLine(total)}. The rule is still 85%, rounded up.`;
	if (quest && session.questDrink) {
		headline = "Fun drink.";
		detail = session.questLimitMs ? `${total} of ${total}, inside the clock. The next run is tighter. Swig or Dutch Bros. This one is extra. It does not come off the section ladder.` : `${total} of ${total}, and that one had no clock. The next run gets a clock. Swig or Dutch Bros.`;
	} else if (quest && session.questExpired) {
		headline = "The clock won.";
		detail = `A drink needs all ${total}, and it needs them before the clock hits zero. This stage does not move.`;
	} else if (quest) {
		headline = "Not a drink.";
		detail = `The bar on a drink run is ${total} of ${total}. Anything less stays on this clock.`;
	} else if (session.mode === "mix" || session.mode === "drill") {
		headline = passed ? "Cleared this set." : "Under the line.";
		detail = session.mode === "mix" ? "A mix does not move a section gate. It just tells you where you actually are." : "This drill does not open or close a gate. It only works the misses.";
	} else if (session.mode === "full" && passed && session.freshGate) {
		headline = "Full pass cleared.";
		detail = "The retest is open. Same section, shorter set, and the same 85% rule rounded up.";
	} else if (session.mode === "full" && passed && section !== "mix" && sections[section].masteredAt) {
		headline = "Full pass cleared.";
		detail = "Already mastered. A good pass does not get taken back.";
	} else if (session.mode === "full" && passed) {
		headline = "Full pass cleared.";
		detail = "The qualifying pass was already on the board. The retest is still the mastery gate.";
	} else if (session.mode === "full" && !passed) detail = `No gate opened. This set needed ${passLine(total)}.`;
	else if (session.mode === "retest" && session.freshMastery) {
		headline = "Section mastered.";
		detail = section === "mix" ? detail : masteryFlavor(section, countMastered(sections));
	} else if (session.mode === "retest" && passed) {
		headline = "Retest cleared.";
		detail = "The bar held. Mastery was already yours, or this pass did not need to open it.";
	} else if (session.mode === "retest" && !passed) detail = "The retest stays open. The full pass you already earned is still good.";
	const mastered = section !== "mix" && Boolean(sections[section].masteredAt);
	const canRetest = section !== "mix" && Boolean(sections[section].qualifyingFullAt);
	const title = session.mode === "quest" ? "Drink run" : section === "mix" ? "Random mix" : SECTION_META[section].title;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-lg font-semibold tracking-wide text-primary uppercase",
				children: [
					title,
					" · ",
					modeLabel(session.mode)
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 font-serif text-6xl text-ink tabular-nums",
				children: quest ? `${correct}/${total}` : `${percent}%`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 font-serif text-4xl text-balance text-ink",
				children: headline
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xl text-ink tabular-nums",
				children: quest ? `${correct} of ${total}. The bar was ${total}.` : `${correct} of ${total}. The bar was ${need}.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-lg leading-relaxed text-pretty text-muted",
				children: detail
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-lg text-ink tabular-nums",
				children: [
					"In a row now: ",
					streak,
					". Best: ",
					bestStreak,
					"."
				]
			}),
			reward ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 rounded-2xl border border-accent bg-accent-soft p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg font-semibold tracking-wide text-accent uppercase",
						children: "Reward unlocked"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-serif text-2xl text-ink",
						children: reward.title
					}),
					reward.id === "dinner" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinFlip, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-base text-ink",
						children: reward.place
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-base leading-relaxed text-muted",
						children: reward.note
					})] })
				]
			}) : null,
			missed.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold tracking-wide text-muted uppercase",
					children: "Missed"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 flex flex-wrap gap-2",
					children: missed.slice(0, 8).map((concept) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-full border border-line bg-surface px-3 py-1 text-base text-ink capitalize",
						children: conceptLabel(concept)
					}, concept))
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-base text-muted",
				children: "No misses in this set."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-3",
				children: [
					startError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg text-accent",
						children: startError
					}) : null,
					quest ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => start("mix", "quest"),
						className: "flex min-h-16 items-center justify-center rounded-2xl bg-primary px-4 text-lg font-semibold text-primary-ink",
						children: session.questDrink ? "Next drink run" : "Try this drink run again"
					}) : null,
					session.freshGate && section !== "mix" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => start(section, "retest"),
						className: "flex min-h-16 items-center justify-center rounded-2xl bg-primary px-4 text-lg font-semibold text-primary-ink",
						children: "Take the retest"
					}) : null,
					!passed && session.mode === "full" && section !== "mix" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => start(section, "full"),
						className: "flex min-h-16 items-center justify-center rounded-2xl bg-primary px-4 text-lg font-semibold text-primary-ink",
						children: "Run another full pass"
					}) : null,
					!passed && session.mode === "retest" && section !== "mix" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => start(section, "retest"),
						className: "flex min-h-16 items-center justify-center rounded-2xl bg-primary px-4 text-lg font-semibold text-primary-ink",
						children: "Retest again"
					}) : null,
					section !== "mix" && sections[section].missedIds.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => start(section, "drill"),
						className: "flex min-h-12 items-center justify-center rounded-2xl border border-line bg-surface px-4 text-lg font-semibold text-ink",
						children: "Drill the misses"
					}) : null,
					mastered && session.mode !== "full" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => start(section, "full"),
						className: "flex min-h-12 items-center justify-center rounded-2xl border border-line bg-surface px-4 text-lg font-semibold text-ink",
						children: "Practice a full pass"
					}) : null,
					canRetest && mastered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => start(section, "retest"),
						className: "flex min-h-12 items-center justify-center rounded-2xl border border-line bg-surface px-4 text-lg font-semibold text-ink",
						children: "Retest for the sake of it"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: leaveResults,
						className: "flex min-h-12 items-center justify-center rounded-2xl px-4 text-lg font-semibold text-muted",
						children: "Back to the board"
					})
				]
			})
		]
	});
}
function countMastered(sections) {
	return Object.values(sections).filter((section) => section.masteredAt).length;
}
function Home() {
	const [access, setAccess] = (0, import_react.useState)("loading");
	(0, import_react.useEffect)(() => {
		const pending = useCcht.persist.rehydrate();
		Promise.resolve(pending).then(() => {
			const state = useCcht.getState();
			const session = state.session;
			if (!session) return;
			if (session.items.some((item) => !item.stem)) {
				state.drop();
				return;
			}
			const picks = session.picks.slice();
			let changed = false;
			const items = session.items.map((item, index) => {
				const unanswered = item.answer == null;
				if (picks[index] != null && unanswered) {
					picks[index] = null;
					changed = true;
					return item;
				}
				if (picks[index] == null && (item.answer != null || item.explain)) {
					changed = true;
					return {
						...item,
						answer: void 0,
						explain: void 0,
						closer: void 0
					};
				}
				return item;
			});
			if (changed) useCcht.setState({
				session: {
					...session,
					items,
					picks
				},
				checkError: null
			});
		});
		const key = new URLSearchParams(window.location.search).get("k");
		const run = key ? claimBot({ data: key }).then((result) => {
			const url = new URL(window.location.href);
			url.searchParams.delete("k");
			window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
			return result;
		}) : accessCheck();
		let cancel = false;
		run.then((result) => {
			if (cancel) return;
			if (result.status === "ok") {
				useCcht.getState().noteAccess(result.signedIn, result.banks);
				setAccess("ok");
				if (result.signedIn) loadProgress().then((payload) => {
					const snap = useCcht.getState();
					if (!payload) return saveProgress({ data: JSON.stringify({
						savedAt: snap.savedAt || Date.now(),
						sections: snap.sections,
						history: snap.history,
						totalAttempts: snap.totalAttempts,
						dinnerCall: snap.dinnerCall,
						dinnerSpins: snap.dinnerSpins,
						streak: snap.streak,
						bestStreak: snap.bestStreak,
						answered: snap.answered,
						correctTotal: snap.correctTotal,
						dayStreak: snap.dayStreak,
						lastStudyDay: snap.lastStudyDay,
						milestones: snap.milestones,
						questStage: snap.questStage,
						questDrinks: snap.questDrinks,
						session: snap.session,
						reviewing: snap.reviewing
					}) });
					snap.adoptRemote(payload);
				}).catch(() => {});
				return;
			}
			setAccess(result.status);
		}).catch(() => {
			if (!cancel) setAccess("signed-out");
		});
		return () => {
			cancel = true;
		};
	}, []);
	if (access === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold tracking-widest text-primary uppercase",
			children: "Payton’s trainer"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-serif text-4xl text-ink",
			children: "CCHT Mastery"
		})]
	});
	if (access === "signed-out") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {});
	if (access === "denied") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { denied: true });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ready, {});
}
function Ready() {
	const session = useCcht((state) => state.session);
	const reviewing = useCcht((state) => state.reviewing);
	if (reviewing && session?.finished) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Results, {});
	if (reviewing && session && !session.finished) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiz, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dashboard, {});
}
//#endregion
export { Home as component };
