//#region node_modules/.nitro/vite/services/ssr/assets/sections-CdWDTW_k.js
var SECTION_ORDER = [
	"clinical",
	"technical",
	"environment",
	"role"
];
var SECTION_META = {
	clinical: {
		id: "clinical",
		title: "Clinical",
		weight: "48–52% of the exam",
		blurb: "The patient in the chair. Assessment, access, fluid, and what to do first.",
		full: 24,
		retest: 12
	},
	technical: {
		id: "technical",
		title: "Technical",
		weight: "21–25% of the exam",
		blurb: "Machine, dialysate, water, and alarms. The safety devices stay on.",
		full: 16,
		retest: 10
	},
	environment: {
		id: "environment",
		title: "Environment",
		weight: "13–17% of the exam",
		blurb: "Infection control, surfaces, spills, transfers, and the room itself.",
		full: 12,
		retest: 8
	},
	role: {
		id: "role",
		title: "Role",
		weight: "10–14% of the exam",
		blurb: "Scope, documentation, privacy, and who you tell.",
		full: 12,
		retest: 8
	}
};
var MIX_COUNTS = {
	clinical: 10,
	technical: 5,
	environment: 3,
	role: 2
};
var DINNER_CALLS = {
	heads: {
		place: "Red Robin",
		line: "Heads. Red Robin."
	},
	tails: {
		place: "Shady Oak’s BBQ",
		line: "Tails. Shady Oak’s BBQ."
	}
};
var REWARDS = [
	{
		id: "ice",
		need: 1,
		title: "Ice cream",
		place: "Your pick",
		note: "One section mastered. Get the ice cream. Skip the speech."
	},
	{
		id: "drink",
		need: 2,
		title: "Fun drink",
		place: "Swig or Dutch Bros",
		note: "Two down. The drink is unlocked. The next section did not get easier."
	},
	{
		id: "books",
		need: 3,
		title: "Book from B&N",
		place: "Barnes & Noble",
		note: "Three mastered. A book from Barnes & Noble. A receipt is enough."
	},
	{
		id: "dinner",
		need: 4,
		title: "Dinner",
		place: "Flip the coin",
		note: "All four. Dinner is a coin flip. Heads is Red Robin. Tails is Shady Oak’s BBQ."
	}
];
function emptySection() {
	return {
		attempts: 0,
		bestFullPercent: null,
		qualifyingFullAt: null,
		masteredAt: null,
		missedIds: [],
		bestFullCorrect: null,
		bestFullTotal: null
	};
}
function neededCorrect(total) {
	if (total <= 0) return 0;
	return Math.ceil(total * 85 / 100 - 1e-9);
}
function percentOf(correct, total) {
	if (total <= 0) return 0;
	return Math.round(correct / total * 100);
}
function passLine(total) {
	const need = neededCorrect(total);
	const shown = percentOf(need, total);
	if (shown === 85) return `${need} of ${total}`;
	return `${need} of ${total}, which is ${shown}% once it has to be a whole number`;
}
function passedScore(correct, total) {
	return correct >= neededCorrect(total);
}
function statusLabel(state) {
	if (state.masteredAt) return "Mastered";
	if (state.qualifyingFullAt) return "Retest open";
	if (state.attempts > 0) return "In progress";
	return "Not started";
}
function nextUp(sections) {
	const retest = SECTION_ORDER.find((id) => sections[id].qualifyingFullAt && !sections[id].masteredAt);
	if (retest) return {
		section: retest,
		mode: "retest"
	};
	const open = SECTION_ORDER.filter((id) => !sections[id].masteredAt);
	if (open.length === 0) return null;
	open.sort((a, b) => {
		const ap = sections[a].bestFullPercent ?? -1;
		const bp = sections[b].bestFullPercent ?? -1;
		if (ap !== bp) return ap - bp;
		return SECTION_ORDER.indexOf(a) - SECTION_ORDER.indexOf(b);
	});
	return {
		section: open[0],
		mode: "full"
	};
}
var QUEST_COUNTS = {
	clinical: 8,
	technical: 3,
	environment: 2,
	role: 2
};
var EXAM_QUEST_LABEL = "18:00";
var QUEST_STAGES = [
	{
		limitMs: null,
		label: "No clock"
	},
	{
		limitMs: 162e4,
		label: "27:00"
	},
	{
		limitMs: 138e4,
		label: "23:00"
	},
	{
		limitMs: 12e5,
		label: "20:00"
	},
	{
		limitMs: 108e4,
		label: "18:00"
	},
	{
		limitMs: 96e4,
		label: "16:00"
	}
];
function nextQuestStage(clears) {
	const last = QUEST_STAGES.length - 1;
	const index = Math.min(Math.max(clears, 0), last);
	const stage = QUEST_STAGES[index];
	return {
		index,
		limitMs: stage.limitMs,
		label: stage.label,
		fasterThanExam: stage.limitMs != null && stage.limitMs < 108e4
	};
}
function masteredCount(sections) {
	return SECTION_ORDER.filter((id) => sections[id].masteredAt).length;
}
var DASH_LINES = [
	"Four gates. Eighty-five percent. No confetti.",
	"Max glanced at the tally and went back to sleep.",
	"The exam’s raw bar is about 74%. This trainer stays at 85% on purpose.",
	"Misses stay in the bank. They come back in different clothes.",
	"Max is not on the care team. Sox stayed in the enclosure."
];
function dashLine(seed) {
	return DASH_LINES[(seed % DASH_LINES.length + DASH_LINES.length) % DASH_LINES.length];
}
function masteryFlavor(section, count) {
	return count % 2 === 0 ? {
		clinical: "Clinical is mastered. Max acknowledges this by not knocking anything over.",
		technical: "Technical is mastered. Max does not read conductivity. You do.",
		environment: "Environment is mastered. Max does not do hand hygiene. You do.",
		role: "Role is mastered. Max has no scope of practice. You do."
	}[section] : {
		clinical: "Clinical is mastered. The chair does not clap.",
		technical: "Technical is mastered. The water room remains undefeated, but you cleared the bar.",
		environment: "Environment is mastered. Contact time still means contact time.",
		role: "Role is mastered. Scope did not get wider. You just know where it ends."
	}[section];
}
var MILESTONES = [
	{
		id: "streak-5",
		title: "Five in a row",
		detail: "Five correct without a miss."
	},
	{
		id: "streak-10",
		title: "Ten in a row",
		detail: "Ten correct. One miss still resets it."
	},
	{
		id: "streak-25",
		title: "Twenty-five in a row",
		detail: "A long run. The bank is still bigger."
	},
	{
		id: "seen-50",
		title: "50 checked",
		detail: "Fifty answers in. Volume is the work."
	},
	{
		id: "seen-100",
		title: "100 checked",
		detail: "A hundred answers checked."
	},
	{
		id: "seen-250",
		title: "250 checked",
		detail: "That is a real pass through the material."
	},
	{
		id: "days-3",
		title: "Three-day streak",
		detail: "Three days in a row with at least one answer."
	},
	{
		id: "days-7",
		title: "Seven-day streak",
		detail: "A week of showing up."
	},
	{
		id: "perfect",
		title: "Clean set",
		detail: "Every question in a finished set was right."
	}
];
function milestoneById(id) {
	return MILESTONES.find((item) => item.id === id);
}
function chicagoToday(now = /* @__PURE__ */ new Date()) {
	return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(now);
}
function previousCalendarDay(iso) {
	const [year, month, day] = iso.split("-").map(Number);
	return new Date(Date.UTC(year, month - 1, day - 1)).toISOString().slice(0, 10);
}
function nextMilestone(snap) {
	const open = [
		{
			id: "streak-5",
			title: "Five in a row",
			have: snap.streak,
			need: 5
		},
		{
			id: "streak-10",
			title: "Ten in a row",
			have: snap.streak,
			need: 10
		},
		{
			id: "streak-25",
			title: "Twenty-five in a row",
			have: snap.bestStreak,
			need: 25
		},
		{
			id: "seen-50",
			title: "50 checked",
			have: snap.answered,
			need: 50
		},
		{
			id: "seen-100",
			title: "100 checked",
			have: snap.answered,
			need: 100
		},
		{
			id: "seen-250",
			title: "250 checked",
			have: snap.answered,
			need: 250
		},
		{
			id: "days-3",
			title: "Three-day streak",
			have: snap.dayStreak,
			need: 3
		},
		{
			id: "days-7",
			title: "Seven-day streak",
			have: snap.dayStreak,
			need: 7
		}
	].find((goal) => !snap.milestones.includes(goal.id));
	if (!open) return null;
	return {
		title: open.title,
		line: `${Math.min(open.have, open.need)} of ${open.need}`
	};
}
function recordAnswer(snap, hit, today = chicagoToday()) {
	let dayStreak = snap.dayStreak;
	let lastStudyDay = snap.lastStudyDay;
	if (lastStudyDay !== today) {
		dayStreak = lastStudyDay === previousCalendarDay(today) ? dayStreak + 1 : 1;
		lastStudyDay = today;
	}
	const streak = hit ? snap.streak + 1 : 0;
	const bestStreak = Math.max(snap.bestStreak, streak);
	const answered = snap.answered + 1;
	const correctTotal = snap.correctTotal + (hit ? 1 : 0);
	const milestones = [...snap.milestones];
	const fresh = [];
	const earn = (id, when) => {
		if (when && !milestones.includes(id)) {
			milestones.push(id);
			fresh.push(id);
		}
	};
	earn("streak-5", streak >= 5);
	earn("streak-10", streak >= 10);
	earn("streak-25", streak >= 25);
	earn("seen-50", answered >= 50);
	earn("seen-100", answered >= 100);
	earn("seen-250", answered >= 250);
	earn("days-3", dayStreak >= 3);
	earn("days-7", dayStreak >= 7);
	return {
		streak,
		bestStreak,
		answered,
		correctTotal,
		dayStreak,
		lastStudyDay,
		milestones,
		fresh
	};
}
//#endregion
export { statusLabel as S, nextUp as _, QUEST_COUNTS as a, percentOf as b, SECTION_ORDER as c, masteredCount as d, masteryFlavor as f, nextQuestStage as g, nextMilestone as h, MIX_COUNTS as i, dashLine as l, neededCorrect as m, EXAM_QUEST_LABEL as n, REWARDS as o, milestoneById as p, MILESTONES as r, SECTION_META as s, DINNER_CALLS as t, emptySection as u, passLine as v, recordAnswer as x, passedScore as y };
