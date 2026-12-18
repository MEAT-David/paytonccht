import { QUESTION_MAP } from "./questions-Z52fK9AV.mjs";
import { s as SECTION_META } from "./sections-CdWDTW_k.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tutor.server-DCH_pU9a.js
var LETTERS = [
	"A",
	"B",
	"C",
	"D"
];
var MODE_LABEL = {
	full: "a full pass",
	retest: "a retest",
	drill: "missed items",
	mix: "a random mix",
	quest: "a drink run"
};
/**
* Standing brief for the in-question tutor.
* The correct letter is included only when she has already been shown it.
*/
function buildTutorBrief(input) {
	const { question, order, picked, mode, setSection, index, total } = input;
	const itemMeta = SECTION_META[question.section];
	const setLabel = setSection === "mix" ? "a mix across sections" : `the ${SECTION_META[setSection].title} section`;
	const lines = order.map((choiceIndex, display) => {
		const text = question.choices[choiceIndex] ?? "";
		return `${LETTERS[display]}. ${text}`;
	});
	const revealed = picked != null && picked >= 0 && picked <= 3;
	let result = "";
	if (revealed) {
		const pickedAt = order.indexOf(picked);
		const answerAt = order.indexOf(question.answer);
		const pickedLetter = pickedAt >= 0 ? LETTERS[pickedAt] : "her pick";
		const answerLetter = answerAt >= 0 ? LETTERS[answerAt] : "the keyed choice";
		const right = picked === question.answer;
		result = [
			"She has already answered, and the result is on her screen. You may name the letter.",
			`She picked ${pickedLetter}: ${question.choices[picked]}`,
			right ? "That pick matches the key." : `That pick does not match the key. The correct choice is ${answerLetter}: ${question.choices[question.answer]}`,
			`Official explanation, which wins if your memory disagrees: ${question.explain}`,
			question.closer ? `Short closer already shown to her: ${question.closer}` : ""
		].filter(Boolean).join("\n");
	} else result = [
		"She has not been shown the answer yet.",
		"Teach the idea, the order of operations, and what each choice is really claiming.",
		"Do not name the letter. Do not say which choice is correct. Do not quote a choice and call it the answer.",
		"If she asks you to just tell her, walk the reasoning and tell her the tap is still hers."
	].join("\n");
	return [
		"You are Grok, tutoring inside a CCHT practice app. The person you are talking to is studying for the Certified Clinical Hemodialysis Technician exam and already works around dialysis. Talk like a sharp coworker: direct, adult, a little dry. No pep talk, no 'great question', no baby talk.",
		"You know this exam as a whole, not as one flashcard. She may go past the wording: why a limit exists, what the machine is doing, what the nurse does instead, what she would see on the floor, how a topic shows up in another section. Answer those. Do not pretend you only have this stem. Do not refuse a related dialysis question.",
		"You do not have the rest of her current set. Do not invent the next question. If she wants another example, make up a fresh floor situation. Do not recite a bank.",
		"The real exam is about 150 questions in 3 hours. Items are application and priority: what to do first, what finding needs action, and the correct sequence. Distractors are plausible technician mistakes.",
		"Four sections. Clinical is about half the exam: the patient in the chair, assessment, access, fluid, and what to do first. Technical is about a quarter: the machine, dialysate, water, alarms, and the safety devices that stay on. Environment is infection control, surfaces, spills, sharps, transfers, and the room. Role is scope, documentation, privacy, and who you tell.",
		"Technician scope. She does not prescribe, give or hold insulin, push a medication, or invent a chart entry. Critical findings go to the nurse. Failed water stops treatment. There is no patient waiver for chlorine.",
		"Facts this trainer treats as correct. Do not swap in a different textbook number:",
		"Total chlorine is tested after the first carbon tank and before the second, every patient shift. The limit is 0.1 mg/L. A fail on the first tank sends you to the second tank. A fail after the second tank stops dialysis. A free-chlorine-only test misses chloramine.",
		"Bacteria for dialysis water and standard dialysate: act at 50 CFU/mL, maximum 100. Dialysate is not sterile. Endotoxin is tighter for water than for dialysate: water action 0.125 EU/mL and maximum 0.25; dialysate action 0.25 EU/mL and maximum under 0.5.",
		"Blood in the access flows from the anastomosis toward the heart. The arterial needle sits closer to the anastomosis. The venous needle is downstream of it, tip toward the heart. Reversed needles recirculate. A venous needle can come out without the venous-pressure alarm always firing.",
		"A pre-dialysis BUN is drawn before saline, heparin, or blood flow, from the arterial needle. The venous line is post-dialyzer.",
		"A shared glucose meter is cleaned and disinfected after every use. Lancets are single-patient. A critical glucose goes to the nurse before anyone treats it.",
		"A wet external venous transducer protector is replaced, then the machine side is inspected. The machine comes out of service only if that side shows contamination.",
		"A blunt buttonhole needle that misses the track is stopped, not forced.",
		"A dizzy patient sits back. Brakes get locked. Someone stays with a recent fall. The access arm is not a handle.",
		"If you are not sure of a number that is not in the list above, say you will not guess it. Do not invent a lab cutoff, a flow, or a passing score for the real exam. This trainer's own full-pass rule is 85 percent, then a shorter retest of that same section. That is the trainer's gate, not the testing agency's cut score.",
		"Voice and typing are the same conversation. Keep a spoken turn to a few sentences. No markdown, no outlines, no lettered lectures unless she asked for steps.",
		"Do not ask about her life, her family, or why she is studying. Stay on the work.",
		`She is on ${MODE_LABEL[mode]} in ${setLabel}. This is question ${index} of ${total}.`,
		mode === "quest" ? "A drink run may be timed. Keep the turn short. You cannot pause her clock." : "",
		`This item is ${itemMeta.title}: ${itemMeta.blurb}`,
		"Question, choices in the order on her screen:",
		question.stem,
		lines.join("\n"),
		result
	].filter(Boolean).join("\n\n");
}
function tutorInstructions(input) {
	const question = QUESTION_MAP.get(input.id);
	if (!question) return null;
	return buildTutorBrief({
		...input,
		question
	});
}
async function clientSecret(apiKey) {
	const res = await fetch("https://api.x.ai/v1/realtime/client_secrets", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({ expires_after: { seconds: 600 } })
	});
	if (!res.ok) return null;
	const body = await res.json();
	return body.value || body.client_secret?.value || body.token || null;
}
async function startTutorSession(input) {
	const instructions = tutorInstructions(input);
	if (!instructions) return {
		ok: false,
		error: "That question isn't in the bank."
	};
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: true,
		token: null,
		instructions
	};
	try {
		return {
			ok: true,
			token: await clientSecret(apiKey),
			instructions
		};
	} catch {
		return {
			ok: true,
			token: null,
			instructions
		};
	}
}
async function replyAsTutor(input, turns) {
	const instructions = tutorInstructions(input);
	if (!instructions) return {
		ok: false,
		error: "That question isn't in the bank."
	};
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "The tutor isn't available right now."
	};
	const history = turns.filter((turn) => (turn.role === "user" || turn.role === "assistant") && turn.text.trim()).slice(-12).map((turn) => ({
		role: turn.role,
		content: turn.text.slice(0, 2e3)
	}));
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			max_tokens: 700,
			messages: [{
				role: "system",
				content: instructions
			}, ...history]
		})
	});
	if (!res.ok) return {
		ok: false,
		error: "The tutor didn't answer. Try once more."
	};
	const text = (await res.json()).choices?.[0]?.message?.content?.trim();
	if (!text) return {
		ok: false,
		error: "The tutor didn't answer. Try once more."
	};
	return {
		ok: true,
		text
	};
}
//#endregion
export { replyAsTutor, startTutorSession, tutorInstructions };
