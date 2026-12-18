//#region node_modules/.nitro/vite/services/ssr/assets/questions-Z52fK9AV.js
var clinicalQuestions = [
	{
		id: "c-uf-1",
		section: "clinical",
		concept: "uf-goal",
		stem: "Pre-weight is 82.0 kg. Ordered target weight is 79.0 kg. No extra intake is being added to the goal. What ultrafiltration goal do you set?",
		choices: [
			"300 mL",
			"3,000 mL",
			"3,500 mL",
			"1,500 mL"
		],
		answer: 1,
		explain: "A kilogram of fluid is 1,000 mL. 82.0 minus 79.0 is 3.0 kg, which is 3,000 mL. That is the volume to remove to reach the ordered target when nothing else is added.",
		closer: "Three liters is not “about three hundred.”"
	},
	{
		id: "c-uf-2",
		section: "clinical",
		concept: "uf-goal",
		stem: "Pre-weight 76.5 kg, target 74.0 kg. The nurse says the patient may drink 200 mL and that volume should come off too. No other additions. What UF goal is correct?",
		choices: [
			"2,500 mL",
			"2,700 mL",
			"200 mL",
			"4,500 mL"
		],
		answer: 1,
		explain: "Weight above target is 2.5 kg, or 2,500 mL. Add the 200 mL they will drink if that fluid is supposed to come off. The goal is 2,700 mL.",
		closer: "The cup counts. The machine cannot see it."
	},
	{
		id: "c-uf-3",
		section: "clinical",
		concept: "uf-goal",
		stem: "Which number is the ultrafiltration goal meant to represent?",
		choices: [
			"The pre-weight alone, converted into milliliters, without subtracting the ordered target",
			"The fluid volume that has to come off to reach the ordered target",
			"The ordered blood flow, because a faster pump is treated as the same thing as fluid removal",
			"The saline still in the prime bag, counted as the goal instead of the ordered weight difference"
		],
		answer: 1,
		explain: "UF goal is a volume, in milliliters, for this treatment. It starts from pre-weight minus the ordered target, then adds fluids your policy says must also come off. It is not the blood flow and it is not a guess."
	},
	{
		id: "c-idwg-1",
		section: "clinical",
		concept: "idwg",
		stem: "Last post-weight was 73.2 kg. Today’s pre-weight is 76.8 kg. Which statement is the one worth reporting?",
		choices: [
			"Interdialytic gain is 3.6 kg.",
			"Raise the ordered target weight by 3.6 kg.",
			"The patient is 3.6 kg under the target.",
			"That 3.6 kg cannot be reported as a gain until today’s post-weight is recorded."
		],
		answer: 0,
		explain: "Interdialytic weight gain is today’s pre-weight minus the last post-weight: 76.8 − 73.2 = 3.6 kg. You report that number. You do not rewrite the target weight. That is an order."
	},
	{
		id: "c-overload-1",
		section: "clinical",
		concept: "overload-position",
		stem: "Before treatment the patient is short of breath, has crackles, and is 4 kg over target. Oxygen saturation is 88% on room air. What do you do first?",
		choices: [
			"Lay the patient flat with the legs up and start a large saline bolus, treating 88% saturation as fluid the patient still needs.",
			"Sit the patient upright, give oxygen per protocol, and notify the nurse before you start.",
			"Start treatment at a higher blood flow so the extra fluid comes off faster than the ordered rate.",
			"Wait an hour and reweigh before you tell the nurse. Shortness of breath in a heavy patient often settles in the chair."
		],
		answer: 1,
		explain: "This is fluid overload with respiratory distress, not volume depletion. Flat or Trendelenburg makes the breathing worse. Sit the patient up, support oxygen per protocol, and get the nurse. Do not freelance a bigger blood flow.",
		closer: "Legs up is the wrong direction when the fluid is already in the lungs."
	},
	{
		id: "c-overload-2",
		section: "clinical",
		concept: "overload-position",
		stem: "Which cluster fits fluid overload you should report before programming a routine start?",
		choices: [
			"Weight under target, cramps, a dry mouth, and a request to take more fluid off",
			"Weight well over target, edema, shortness of breath, and a higher-than-usual blood pressure",
			"A cold painful hand with a weak pulse below the access",
			"Cherry-red translucent blood in the venous line"
		],
		answer: 1,
		explain: "Extra salt and water show up as weight above target, swelling, hypertension, and trouble breathing. A dry, cramping, under-target patient is the opposite problem. A cold painful hand is steal. Cherry-red blood is hemolysis."
	},
	{
		id: "c-hypo-1",
		section: "clinical",
		concept: "hypotension-first",
		stem: "Ninety minutes in, the patient is dizzy and nauseated. Blood pressure is 82/48, down from 146/84. The access looks fine and there is no chest pain. What is the first move?",
		choices: [
			"Turn ultrafiltration off or to minimum and place the patient supine, legs up if breathing allows.",
			"Increase the ultrafiltration rate so the low pressure resolves faster and the rest of the ordered time stays on schedule.",
			"Sit the patient fully upright and have them drink water, the same steps used when fluid is in the lungs.",
			"Take them off as soon as the dizziness eases and send them home without a nurse assessment of the pressure."
		],
		answer: 0,
		explain: "Symptomatic hypotension means fluid is leaving faster than the patient can refill. Stop or cut ultrafiltration and lay the patient back so more blood returns to the core. Tell the nurse. Saline, if it is used, follows the protocol. Sitting upright is the overload move, not this one.",
		closer: "Trendelenburg is a position, not a personality. Use it for the right problem."
	},
	{
		id: "c-hypo-2",
		section: "clinical",
		concept: "hypotension-first",
		stem: "The patient cramps and looks uneasy. Blood pressure is 90/56. They ask you to stretch the leg and keep going. Best response?",
		choices: [
			"Stretch the leg only. Cramps are expected on dialysis, and this blood pressure can wait until the next check.",
			"Reduce or stop ultrafiltration, keep the patient reclined, and tell the nurse.",
			"Increase ultrafiltration. Cramps mean too much fluid is still on board.",
			"Give hypertonic saline for the cramp and leave the ultrafiltration on."
		],
		answer: 1,
		explain: "Cramps on dialysis often travel with rapid fluid removal and a falling pressure. Turn ultrafiltration down and call the nurse. Stretching a hypotensive patient while the machine keeps pulling does not fix the cause. Hypertonic saline is an ordered intervention, not a personal recipe. Stretching can wait until the pressure recovers.",
		closer: "The cramp is a message. Don’t argue with the calf."
	},
	{
		id: "c-prelow-1",
		section: "clinical",
		concept: "pre-hypotension",
		stem: "Pre-treatment blood pressure is 84/50. The patient’s usual pressure is in the 150s and they are lightheaded sitting up. You have not cannulated. What now?",
		choices: [
			"Cannulate quickly to “stabilize” them before the pressure is rechecked.",
			"Help them lie back, repeat the pressure, and notify the nurse before any needles.",
			"Give the heparin bolus now so the access does not clot while you decide.",
			"Start at the full ultrafiltration goal. The target weight did not change."
		],
		answer: 1,
		explain: "A symptomatic drop from the patient’s baseline, before treatment, is a stop-and-report finding. Lay them back so they do not faint, recheck the pressure, and let the nurse decide if dialysis starts. Heparin and needles are not the first move.",
		closer: "Starting faster is not the same thing as starting safely."
	},
	{
		id: "c-bruit-1",
		section: "clinical",
		concept: "bruit-thrill",
		stem: "You are about to cannulate an AV fistula. Which assessment is required first?",
		choices: [
			"Feel for a thrill and listen for a bruit, and look for infection or thin shiny skin.",
			"Cannulate last treatment’s sites without touching the arm, so the skin stays sterile and the thrill check can be skipped.",
			"Take the blood pressure on that arm so you know the fistula pressure.",
			"If the patient says it feels normal, needles can go in without a check."
		],
		answer: 0,
		explain: "A fistula or graft should have a palpable thrill and an audible bruit. You also look for redness, drainage, swelling, and skin too thin to stick. No blood pressure cuff on that arm. The patient’s feeling does not replace your hands and the stethoscope.",
		closer: "If you did not feel it and hear it, you do not know it."
	},
	{
		id: "c-bruit-2",
		section: "clinical",
		concept: "bruit-thrill",
		stem: "Which pairing is correct?",
		choices: [
			"Thrill is heard with a stethoscope. Bruit is felt with the fingers. Either finding, by itself, is enough to cannulate.",
			"Thrill is felt. Bruit is heard. Both should be present on a fistula or graft.",
			"Neither thrill nor bruit is expected on a graft, only on a catheter.",
			"A catheter should have a strong thrill at the hub."
		],
		answer: 1,
		explain: "Thrill is palpated. Bruit is auscultated. Fistulas and grafts need both. A dialysis catheter is not supposed to have a thrill or bruit. Loss of either finding on a fistula or graft is a reason not to stick and to call the nurse."
	},
	{
		id: "c-bruit-3",
		section: "clinical",
		concept: "bruit-thrill",
		stem: "Yesterday the fistula had a continuous thrill. Today the thrill is gone and you hear no bruit. The patient asks you to try a small needle. What do you do?",
		choices: [
			"Try a 17-gauge.",
			"Do not cannulate.",
			"Cannulate closer to the anastomosis, where flow is always better.",
			"Warm the arm for several minutes and cannulate if the color matches last treatment, even with no thrill."
		],
		answer: 1,
		explain: "No thrill and no bruit means you cannot confirm flow. Sticking a clotted access wastes the site and delays the real fix. This is a same-minute report, not a creative cannulation problem. Notify the nurse now.",
		closer: "“Just try” is how accesses get stabbed for no reason."
	},
	{
		id: "c-arm-1",
		section: "clinical",
		concept: "access-arm",
		stem: "The patient has a left AV graft. The right arm has an IV the nurse is using. You still need a blood pressure. What is acceptable?",
		choices: [
			"Cuff the graft arm. A graft is synthetic, so it is fine.",
			"Do not cuff the graft arm.",
			"Treat the arterial machine pressure as the blood pressure.",
			"Cuff the graft arm below the needles."
		],
		answer: 1,
		explain: "Never put a blood pressure cuff on an access arm. An arm with a running IV is also a bad default. Some units allow a leg cuff when both arms are out and there is no contraindication. Machine arterial pressure is not a blood pressure. Ask the nurse before you use a leg.",
		closer: "The cuff does not get a vote."
	},
	{
		id: "c-infil-1",
		section: "clinical",
		concept: "infiltration",
		stem: "Ten minutes after blood flow starts, tissue around the venous needle swells, the patient reports sharp pain, and venous pressure is climbing. What do you do?",
		choices: [
			"Turn the blood pump up to push through the resistance, finish the ordered time, and ice the arm after the blood is returned.",
			"Stop the blood pump, control bleeding, notify the nurse, and ice the fresh infiltrate.",
			"Apply a heating pad so the fluid disperses, and continue.",
			"Pull the needle and immediately restick the same hole deeper."
		],
		answer: 1,
		explain: "Swelling, pain, and a rising venous pressure mean the return is going into tissue. Stop the pump so the hematoma stops growing. Ice a fresh infiltrate, hold pressure, and get the nurse before any restick. Heat increases swelling.",
		closer: "The tissue was not on the prescription."
	},
	{
		id: "c-infil-2",
		section: "clinical",
		concept: "infiltration",
		stem: "Which finding set is an infiltration, not a normal stick?",
		choices: [
			"A palpable thrill above the needles, a quiet patient, and unchanged pressures",
			"Pain, firm swelling at the needle, and a pressure change in that limb of the circuit",
			"A bruit that sounds the same as last week",
			"A small drop of blood on the gauze after a clean taping"
		],
		answer: 1,
		explain: "Infiltration is blood leaving the vessel into the tissue: pain, swelling, firmness, and usually a venous-pressure rise if the return needle is the one that blew. A stable thrill and bruit are what you wanted before the needles went in."
	},
	{
		id: "c-steal-1",
		section: "clinical",
		concept: "steal",
		stem: "During treatment the hand below the fistula becomes cold, pale, and painful, and the radial pulse is hard to feel. The access still has a thrill. What does this suggest?",
		choices: [
			"A normal cold hand from the cool treatment room when the fistula still has a thrill.",
			"Possible steal syndrome: the fistula is taking blood the hand still needs.",
			"A venous infiltration lower in the arm. Ice the hand and raise the blood flow until the color returns.",
			"The blood flow is too low for the hand, so raise it until the color returns."
		],
		answer: 1,
		explain: "Steal means the access is borrowing arterial blood the hand still needed. Pain, pallor, cold, and a weak distal pulse are the clues, even when the fistula still buzzes. It can worsen while dialysis is running. Notify the nurse. Do not dismiss a painful pale hand.",
		closer: "A buzzing access does not prove the fingers are getting paid."
	},
	{
		id: "c-stenosis-1",
		section: "clinical",
		concept: "stenosis",
		stem: "Which cluster should be reported as possible outflow stenosis?",
		choices: [
			"Prolonged bleeding after the needles come out, a high-pitched bruit, and rising venous pressures",
			"A stronger thrill than usual, shorter bleeding times, and an easier stick than last month, so this pattern does not need a report",
			"A warm hand with a good pulse and an unchanged bruit",
			"One mild cramp in the first five minutes of a gentle run"
		],
		answer: 0,
		explain: "Venous stenosis resists blood leaving the access: higher venous pressures, a changed high-pitched or discontinuous bruit, arm swelling, hard sticks, and bleeding that will not stop. Quicker hemostasis and a warm well-perfused hand are not that pattern."
	},
	{
		id: "c-needle-1",
		section: "clinical",
		concept: "needle-direction",
		stem: "Which setup matches a standard two-needle cannulation and limits recirculation?",
		choices: [
			"Venous needle pointing toward the hand, arterial needle toward the heart, tips an inch apart",
			"Arterial needle closer to the anastomosis, venous needle downstream of it, tip toward the heart",
			"Both needles in the aneurysm because the target is large",
			"One needle doing both pull and return, to save sites"
		],
		answer: 1,
		explain: "Blood in the access flows from the anastomosis toward the heart. The arterial needle pulls from closer to the anastomosis. The venous needle returns farther downstream, tip toward the heart, so cleaned blood is not pulled straight back in. Reversed lines and needles stacked on each other raise recirculation.",
		closer: "Reversed lines dialyze the same cup of blood. Very tidy. Very useless."
	},
	{
		id: "c-needle-2",
		section: "clinical",
		concept: "needle-direction",
		stem: "Clearance has been poor. You realize the arterial line was on the downstream needle and the venous line on the upstream needle. What did that create?",
		choices: [
			"Air embolism",
			"Recirculation",
			"A pyrogen reaction",
			"Hemolysis from high dialysate temperature"
		],
		answer: 1,
		explain: "The lines are reversed. Cleaned blood goes into the upstream needle and the downstream needle pulls it straight back. Most of the blood volume is under-treated. That is recirculation, not air, endotoxin, or a hot bath."
	},
	{
		id: "c-gauge-1",
		section: "clinical",
		concept: "needle-gauge",
		stem: "A new fistula is ordered for a 17-gauge needle. The blood flow is modest. A coworker says a 15-gauge will “get a better number.” What is true?",
		choices: [
			"15-gauge is the smaller needle.",
			"17-gauge is the smaller needle.",
			"Gauge does not change the size of the hole in the vessel.",
			"New fistulas should always be started with the largest needle on the cart."
		],
		answer: 1,
		explain: "Higher gauge means a smaller needle. A 17-gauge makes a smaller hole than a 15-gauge. New or fragile accesses are often ordered that way on purpose. Changing the needle to chase blood flow is a plan you do not make alone."
	},
	{
		id: "c-rope-1",
		section: "clinical",
		concept: "site-rotation",
		stem: "Rope-ladder rotation is the order. One pair of sites is wide, thin-skinned, and getting easier to hit every week. What do you do?",
		choices: [
			"Stay in the thin pouches. They are broken in, so they are safer.",
			"Move the punctures along usable vessel and stay off shiny stretched skin.",
			"Switch to buttonhole today. It uses one site, so it matches the habit.",
			"Stay with the easy sites and chart that rope-ladder rotation was done."
		],
		answer: 1,
		explain: "Rope-ladder means moving sticks so one spot does not become a thin-walled aneurysm. Do not cannulate shiny taut skin. Buttonhole is a tracked technique with its own training and infection risk, not a same-day improvisation. Tell the nurse about the aneurysmal areas.",
		closer: "A favorite site is how aneurysms get their start."
	},
	{
		id: "c-newfist-1",
		section: "clinical",
		concept: "new-fistula",
		stem: "A fistula was created 9 days ago. There is a thrill, and there is no order clearing it for use. The patient wants the catheter out today. What do you do?",
		choices: [
			"Use 17-gauge needles. Nine days is enough if you feel a thrill.",
			"Leave the new fistula alone and tell the nurse.",
			"Stick once with a small needle and hold if it infiltrates.",
			"Take a blood pressure on it to measure how strong it is."
		],
		answer: 1,
		explain: "A new fistula needs time and an explicit clearance. A thrill at day 9 does not authorize a stick. Early cannulation infiltrates easily and can wreck the access. The catheter stays until someone qualified says otherwise.",
		closer: "Enthusiasm is not a maturation criterion."
	},
	{
		id: "c-cvc-1",
		section: "clinical",
		concept: "catheter-asepsis",
		stem: "You are opening a tunneled dialysis catheter. Which practice belongs in the connection?",
		choices: [
			"Clean technique is enough for a tunneled catheter. The hubs can rest on the gown after a quick wipe.",
			"You and the patient wear masks, the hubs are scrubbed and kept sterile, and the clamps stay shut until you are aspirating or flushing.",
			"Scrub the hubs, then set the open ends on the outside of the wrapper while you straighten the bloodlines.",
			"If the dressing is damp, pile on more tape and connect anyway. The dressing can wait until the blood is already running."
		],
		answer: 1,
		explain: "Catheter hubs are a direct road into the bloodstream. Masks for the patient and the person accessing the catheter, a real hub scrub, and a sterile hookup are the standard. Clamps stay shut when the hub should not be open. A wet dressing is reported and changed by the person whose scope that is, not buried under tape.",
		closer: "“Clean enough” is a bloodstream infection with extra steps."
	},
	{
		id: "c-cvc-2",
		section: "clinical",
		concept: "catheter-bleed",
		stem: "After a catheter is connected, blood soaks the exit-site dressing quickly. The machine has not alarmed. First action?",
		choices: [
			"Cover the soaked dressing with gauze and keep the blood pump at full speed.",
			"Gloves on, pressure at the exit site per policy, and get the nurse.",
			"Flush both catheter ports firmly to see whether the exit-site bleeding slows.",
			"Peel the dressing off, leave the exit site uncovered so you can watch it, and keep the ordered blood-pump speed."
		],
		answer: 1,
		explain: "A catheter exit can bleed under a dressing while the circuit looks perfect. Look at the patient, not only the alarms. Pressure and the nurse. You do not pull a tunneled catheter, and you do not power-flush a bleeding site.",
		closer: "The machine is not assigned to watch the pillow."
	},
	{
		id: "c-fever-1",
		section: "clinical",
		concept: "fever-access",
		stem: "Pre-treatment temperature is 101.4°F. The patient feels chilled and a recent fistula puncture site is red. What is the priority?",
		choices: [
			"Cool the fever with dialysate.",
			"Do not cannulate the red area.",
			"Cannulate the red area and start on time. Chart the fever so the nurse can look once blood flow is established.",
			"Offer acetaminophen from a personal pack and recheck in an hour."
		],
		answer: 1,
		explain: "Fever plus a red access is infection until a nurse says otherwise. You do not stick infected skin, and you do not hand out pocket medication. Notify the nurse with the temperature and what the site looks like, then wait for them before you stick.",
		closer: "Cool dialysate is not an antibiotic."
	},
	{
		id: "c-infect-1",
		section: "clinical",
		concept: "fever-access",
		stem: "A graft is warm, red, and has a little drainage. There is no fever yet. The patient asks for needles a few centimeters away from “the bad spot.” What is the call?",
		choices: [
			"Cannulate the clean-looking skin nearby. No fever means no infection.",
			"Do not cannulate.",
			"Scrub the drainage away and stick through the red area so the vessel is not wasted.",
			"Give antibiotics."
		],
		answer: 1,
		explain: "Warmth, redness, and drainage are infection signs with or without a fever on the sheet. Sticking next door can still seed tissue. Antibiotics are not yours to start. Report it and wait.",
		closer: "A few centimeters over is still the same access."
	},
	{
		id: "c-air-1",
		section: "clinical",
		concept: "air-embolism",
		stem: "The venous line separates, the patient suddenly coughs and is short of breath, and you saw air in the line. What is the immediate sequence?",
		choices: [
			"Clamp the venous line, stop the pump, call for help, and place the patient on the left side, head down.",
			"Sit the patient upright, return the blood quickly, and restart once the cough eases.",
			"Raise the blood pump speed to push the air through the lungs.",
			"Continue if the air detector is quiet. Detectors catch every bubble that already passed."
		],
		answer: 0,
		explain: "Venous air can lodge in the right heart and block flow to the lungs. Clamp the venous line, stop the pump, and get help. Left-side, head-down positioning is meant to hold that air in the right ventricle. Give oxygen. Do not return that blood.",
		closer: "This is one of the few times you move fast and say very little."
	},
	{
		id: "c-air-2",
		section: "clinical",
		concept: "air-embolism",
		stem: "Why is a patient with suspected venous air embolism placed on the left side, head down, instead of sitting up?",
		choices: [
			"Sitting upright is preferred, so venous air rises into the lungs and is absorbed there.",
			"The position uses buoyancy to trap air in the right ventricle and keep it out of the pulmonary artery.",
			"The position replaces the need to clamp the line.",
			"The position is for comfort only, and the cough can be reassessed at the next blood-pressure check."
		],
		answer: 1,
		explain: "Venous air heads for the right heart. Left lateral Trendelenburg is intended to park it in the right ventricle instead of sending it into the lungs. The clamp and the stopped pump still come first. Position is not a substitute for stopping more air."
	},
	{
		id: "c-hemo-1",
		section: "clinical",
		concept: "hemolysis",
		stem: "Mid-treatment the venous blood looks translucent cherry-red. The patient has back pain, chest tightness, and shortness of breath. What do you do?",
		choices: [
			"Return the blood promptly, then call the nurse.",
			"Stop the pump, clamp the lines, do not return the blood, and notify the nurse.",
			"Slow the pump to 50 mL/min. Cherry-red blood means good oxygenation.",
			"Give saline and raise ultrafiltration. This is ordinary hypotension."
		],
		answer: 1,
		explain: "Cherry-red translucent blood with pain and dyspnea is hemolysis until proven otherwise. Overheated dialysate, a hypotonic bath, chloramine, and mechanical trauma can all do it. Broken cells dump potassium. Returning that blood is dangerous. Stop, clamp, do not reinfuse, get the nurse. Check dialysate temperature and the concentrate.",
		closer: "If you would not want it in your own vein, do not give it back."
	},
	{
		id: "c-hemo-2",
		section: "clinical",
		concept: "hemolysis",
		stem: "Which setup is most likely to hemolyze blood?",
		choices: [
			"Dialysate at the prescribed 36.5°C with a verified conductivity and pH",
			"A kinked line with the blood pump running hard against it",
			"Countercurrent dialysate flow at the prescribed 600 mL/min rate",
			"A venous needle aimed toward the heart, the way a normal return needle is placed"
		],
		answer: 1,
		explain: "A pump grinding blood against a kink shears red cells. So do excessive dialysate heat, hypotonic dialysate, and chlorine or chloramine. Normal temperature, correct bath checks, countercurrent flow, and a properly aimed venous needle are supposed to be there.",
		closer: "The roller pump will win against red cells. That is not a victory."
	},
	{
		id: "c-leak-1",
		section: "clinical",
		concept: "blood-leak",
		stem: "The blood-leak alarm sounds and the effluent looks faintly pink. What is the safe first response?",
		choices: [
			"Silence the alarm and finish. A faint pink effluent can still be returned with the rest of the blood.",
			"Stop the blood pump and do not return that blood until the leak is checked.",
			"Override the alarm and finish the treatment. Dust in the detector usually sets it off.",
			"Raise the dialysate flow to wash the color out, then keep running if the pink tint fades."
		],
		answer: 1,
		explain: "A true blood leak means the membrane failed and blood is crossing into used dialysate. Stop the pump. The technician runs the confirmatory strip when that is the unit’s procedure. The nurse decides whether any blood can be returned. Do not override the alarm and keep going.",
		closer: "“Usually dust” is not a lab method."
	},
	{
		id: "c-venousdrop-1",
		section: "clinical",
		concept: "disconnection",
		stem: "Venous pressure falls suddenly toward zero. The patient is under a blanket watching a show. What do you check first?",
		choices: [
			"The access and the connections.",
			"The level in the bicarbonate jug.",
			"The ultrafiltration goal. A large fluid goal is what pulls venous pressure down to zero.",
			"The heparin line. A venous pressure near zero is read first as clotting in the chamber."
		],
		answer: 0,
		explain: "A sudden venous-pressure drop is a disconnection until you prove it is not. Look at the access. Blankets hide a lot of blood. Keep the access visible. Bicarb and temperature set off other alarms. Hunger does not drop venous pressure.",
		closer: "The blanket is not a monitoring plan."
	},
	{
		id: "c-diseq-1",
		section: "clinical",
		concept: "disequilibrium",
		stem: "It is a patient’s first dialysis. The BUN was very high. Forty minutes in they have a bad headache, nausea, and restlessness. Blood pressure is not low. What are you worried about?",
		choices: [
			"Disequilibrium. Notify the nurse and be ready to slow or stop. Do not write it off as nerves.",
			"Ordinary thirst from the high BUN. Give a large water and raise the ultrafiltration rate.",
			"Air embolism. Clamp the venous line and place the head down.",
			"A routine first-treatment headache. Reassure them and leave the blood flow and time."
		],
		answer: 0,
		explain: "Disequilibrium is a fast urea drop with brain swelling: headache, nausea, restlessness, confusion, sometimes seizures. It shows up in new or very uremic patients when the first run is too hard. Your job is to recognize it and get the nurse, not to add free water and pull harder.",
		closer: "Nerves do not usually arrive with a rising headache and a huge BUN."
	},
	{
		id: "c-chest-1",
		section: "clinical",
		concept: "chest-pain",
		stem: "The patient grabs their chest, is sweaty, and describes pressure. Blood pressure fell from 150/88 to 98/60. What do you do?",
		choices: [
			"Turn ultrafiltration off, slow the blood flow, give oxygen, and get the nurse.",
			"Offer an antacid and recheck at the next vital-sign time, because chest pressure in the chair is usually reflux.",
			"Increase the ultrafiltration rate. Chest pressure on dialysis is only fluid overload.",
			"Walk them to the lobby so the other patients are not disturbed, then recheck the pressure once they are away from the chair."
		],
		answer: 0,
		explain: "Chest pressure, sweat, and a falling pressure can be cardiac ischemia, and hypotension can provoke it. Stop pulling fluid, reduce blood flow as the protocol says, put oxygen on, and get the nurse without leaving the patient. This is not an antacid visit and not a privacy problem.",
		closer: "You do not walk a sweaty chest-pain patient to the lobby."
	},
	{
		id: "c-pyro-1",
		section: "clinical",
		concept: "pyrogen",
		stem: "An hour into a routine treatment the patient starts hard chills. Temperature is 102°F and the pressure is slipping. The access looks unchanged. What is the likely class of reaction?",
		choices: [
			"A pyrogen reaction from endotoxin, with chills and fever during the run.",
			"A first-use reaction. It is expected about an hour into a routine run, so raise the blood flow and keep that dialyzer.",
			"A normal rise from the blanket. Recheck the temperature at the next vitals.",
			"Hypotension from fluid removal. Turn ultrafiltration down, give a saline bolus, and recheck the temperature after rinse-back."
		],
		answer: 0,
		explain: "Chills, fever, and hypotension partway through treatment point to endotoxin in dialysate or water. Notify the nurse. Do not decide it can wait until rinse-back. First-use reactions are early, often with back and chest symptoms, on a new dialyzer. Steal is a cold painful hand. Expect to stop. That machine should not quietly treat the next person.",
		closer: "Chills at minute sixty are not ambiance."
	},
	{
		id: "c-seizure-1",
		section: "clinical",
		concept: "seizure",
		stem: "The patient stiffens and begins a seizure in the chair. What is the priority set?",
		choices: [
			"Force the mouth open and insert a tongue blade so they cannot bite the tongue.",
			"Call for help, protect the head, and do not restrain or put anything in the mouth.",
			"Leave to find a nurse before doing anything.",
			"Pin the arms down so the needles cannot move."
		],
		answer: 1,
		explain: "Protect the head, do not restrain, nothing in the mouth, get help, time it, and stop ultrafiltration. You shout for help. You do not vanish and you do not pin the arms. A tongue blade makes a bleeding airway.",
		closer: "The jaw does not need your fingers in it."
	},
	{
		id: "c-arrest-1",
		section: "clinical",
		concept: "arrest",
		stem: "The patient is unresponsive. You cannot find a pulse or normal breathing. Which order fits the chair?",
		choices: [
			"Rinse the blood back completely before anyone starts compressions, so the circuit is empty and the lines are out of the way.",
			"Call the code, start CPR, stop the blood pump, and clamp the lines so the patient can be laid flat.",
			"Slow the blood flow and watch for a minute. Brief spells of unresponsiveness often recover without compressions.",
			"Keep the blood pump running so the access does not clot, and start compressions only after the code team is in the room."
		],
		answer: 1,
		explain: "No pulse and no normal breathing is a code. Compressions and the team come before the circuit. Stop the pump and clamp so the patient can get flat and off the machine. Returning blood is not a prerequisite for CPR. Do not delay compressions for a rinse-back.",
		closer: "The blood in the lines can wait. The brain cannot."
	},
	{
		id: "c-hep-1",
		section: "clinical",
		concept: "heparin-scope",
		stem: "The heparin order is a 2,000 unit bolus. The patient mentions black stools since yesterday, which is new. What do you do with the heparin?",
		choices: [
			"Give the full 2,000 unit bolus. A change in stool color does not change a written heparin order.",
			"Hold the bolus and tell the nurse about the black stools before any heparin is given.",
			"Give half the bolus. Black stools suggest some bleeding, so a smaller dose is the safer adjustment.",
			"Give the heparin bolus now and bring up the black stools when the treatment is finished."
		],
		answer: 1,
		explain: "New black stools can be gastrointestinal bleeding. Heparin then is a nurse decision. You do not change the dose and you do not quietly omit an ordered medication. Report, hold until directed, then give exactly what is ordered.",
		closer: "“I adjusted it” is not a heparin order."
	},
	{
		id: "c-hep-2",
		section: "clinical",
		concept: "heparin-scope",
		stem: "The venous chamber is clotting and transmembrane pressure is rising. You think the patient needs more heparin. What is in scope?",
		choices: [
			"Increase the hourly heparin rate until the chamber clears, since new clotting means the ordered dose was not enough.",
			"Flush to look if policy allows, notify the nurse, and give only the ordered dose.",
			"Turn anticoagulation off and see if the clot dissolves.",
			"Chart the rise as normal and leave the ordered heparin unchanged."
		],
		answer: 1,
		explain: "Clotting shows up as dark blood, strings in the chamber, and a climbing transmembrane pressure. Causes include low flow, high ultrafiltration, access trouble, or not enough anticoagulation. You can look, per policy, and you tell the nurse. Turning the heparin up is a prescription change."
	},
	{
		id: "c-bath-1",
		section: "clinical",
		concept: "bath-match",
		stem: "The order is a 2K bath. The acid jug on the machine is 3K. Conductivity will probably still look acceptable. What do you do?",
		choices: [
			"Run the 3K jug. An in-range conductivity reading means the potassium matches the order.",
			"Do not start until the jug matches the order, then recheck conductivity and pH.",
			"Spike the 3K jug now and change to the 2K jug after the first half hour if the patient feels well.",
			"Hang a 1K jug instead. When the jug on the machine is wrong, a lower potassium bath is the safer substitute."
		],
		answer: 1,
		explain: "Conductivity is total ion strength, not a potassium assay. A 3K bath can conduct like a 2K bath and still be the wrong order. Too much potassium removes too little. Too little can drop the serum potassium too far. Match the label. If you already started, stop and tell the nurse.",
		closer: "The meter is not a mind reader. The label is the label."
	},
	{
		id: "c-early-1",
		section: "clinical",
		concept: "end-early",
		stem: "The patient feels fine and wants off forty minutes early for a ride. Prescribed time is not done. What is your role?",
		choices: [
			"Come off forty minutes early for the ride.",
			"Keep blood circulating the extra forty minutes and chart a full treatment.",
			"Tell the nurse before you rinse back.",
			"Raise the blood flow for ten minutes so clearance catches up, then come off."
		],
		answer: 2,
		explain: "Patients may refuse treatment. They may not be quietly shortened to catch a ride, and you may not invent blood flow to counterfeit adequacy. The nurse owns that decision. Chart what actually happened. If they still refuse, document the refusal.",
		closer: "The ride is real. So is the prescription."
	},
	{
		id: "c-bleed-1",
		section: "clinical",
		concept: "post-bleed",
		stem: "You have held both sites for the time your unit requires and one is still bleeding steadily. The patient wants to leave with a clamp on. What now?",
		choices: [
			"Send them out with the clamp still on. They know this access and they have left that way before.",
			"Keep holding, get the nurse, and do not discharge a site that is still bleeding.",
			"Wrap the whole arm tightly from wrist to shoulder and walk them out with the clamp still on.",
			"Have them hold gauze, walk them to the scale with the clamp on, and call the nurse only if it is still bleeding in the lobby."
		],
		answer: 1,
		explain: "Hemostasis comes before they leave. A clamp is a tool while someone is still responsible for the arm, not a take-home plan. Bleeding after a proper hold can be anticoagulation or outflow stenosis. Get the nurse. More heparin is the wrong direction.",
		closer: "“I always bleed” is not a discharge criterion."
	},
	{
		id: "c-id-1",
		section: "clinical",
		concept: "two-identifiers",
		stem: "Two patients answer to the same first name. You have a 2K bath in your hand. What has to be true before you program the machine or touch an access?",
		choices: [
			"A first-name match is enough if the chair looks right and the patient agrees.",
			"Two identifiers match this person to this prescription, including bath, dialyzer, time, and target.",
			"The patient points at a machine. That is identification.",
			"Set up first. Sort the name out if the potassium seems off."
		],
		answer: 1,
		explain: "Wrong person plus wrong bath is a serious event, and a shared first name is how it happens. Use two identifiers and match the written order before you program or cannulate. A chair is not an identifier.",
		closer: "“They looked sure” will not read well later."
	},
	{
		id: "c-iron-1",
		section: "clinical",
		concept: "iron-reaction",
		stem: "During an ordered IV iron dose the patient flushes, feels chest tightness, and the blood pressure drops. What do you do?",
		choices: [
			"Speed the IV iron so the reaction window is shorter.",
			"Stop the iron, stay with them, and call the nurse.",
			"Chart “tolerated well” if they can still speak. Iron always does this.",
			"Give next week’s iron now, since today’s dose was interrupted."
		],
		answer: 1,
		explain: "IV iron can cause flushing, chest or back tightness, and hypotension. Stop it. The nurse manages the reaction and any future dose. You do not push faster, and you do not document tolerance you did not see. Do not restart it to avoid wasting the vial.",
		closer: "Half a vial is not a reason to finish a bad idea."
	},
	{
		id: "c-esa-1",
		section: "clinical",
		concept: "esa-scope",
		stem: "This morning’s hemoglobin is higher than usual and the blood pressure is 188/102. An ESA is on the standing list. What is your move?",
		choices: [
			"Give it. A standing ESA order means today’s blood pressure and the higher hemoglobin do not change the dose.",
			"Hold it and tell the nurse the pressure and the hemoglobin before it is given.",
			"Cut the dose in half for the high blood pressure. That compromise is inside technician scope.",
			"Give the full dose subcutaneously in the access arm, because absorption is better there than in the other arm."
		],
		answer: 1,
		explain: "ESAs are sometimes held for high blood pressure or a hemoglobin above target. That call belongs to the nurse and the order. Your part is to put today’s numbers in front of them before the dose goes in. You do not halve doses or invent injection sites.",
		closer: "Standing does not mean regardless of the person in front of you."
	},
	{
		id: "c-k-1",
		section: "clinical",
		concept: "hyperkalemia",
		stem: "The patient missed two treatments, feels weak, and says their heart is skipping. The prescribed bath is 2K. They ask you to hang 0K “to catch up.” What do you do?",
		choices: [
			"Hang 0K. Missed runs rewrite the bath, and weakness with a skipping heartbeat proves the potassium is high.",
			"Report the missed runs, the weakness, and the palpitations before you start, and set only the prescribed 2K.",
			"Wait to report until you have a post-weight.",
			"Hang 3K. Weakness is usually low potassium, so a higher bath is gentler."
		],
		answer: 1,
		explain: "Missed dialysis plus weakness and palpitations can be hyperkalemia. The nurse and the nephrologist decide if the bath changes. You report before the run and you hang the ordered concentrate. A 0K bath without an order can drop potassium too far. A higher-K bath removes even less.",
		closer: "Catch-up is an order. It is not a jug you liked better."
	},
	{
		id: "c-rate-1",
		section: "clinical",
		concept: "uf-rate",
		stem: "The math says 5,000 mL off in 3 hours. That rate is very high for this patient’s size, and they cramp on milder days. What fits your role?",
		choices: [
			"Set the 5,000 mL goal. The arithmetic matches the weights, so that rate is the one to run.",
			"Tell the nurse the rate is high before you start, then follow the order they actually give you.",
			"Add an hour so the hourly rate is easier on a patient who cramps.",
			"Set 2,000 mL so the hourly rate stays in a range this patient usually tolerates."
		],
		answer: 1,
		explain: "You do not secretly lengthen, shorten, or shrink a prescription, and you do not chart a goal you did not run. You also do not walk someone into a miserable rate without a word. Flag it. Then do the order you have.",
		closer: "The chart and the machine should describe the same afternoon."
	},
	{
		id: "c-vs-1",
		section: "clinical",
		concept: "monitoring",
		stem: "Policy is blood pressure every 30 minutes. Twenty minutes after a normal check the patient is yawning, restless, and pale. What do you do?",
		choices: [
			"Wait the last ten minutes. The schedule is the standard of care.",
			"Check the blood pressure now and act on what you find.",
			"Increase the ultrafiltration. Yawning means extra fluid.",
			"Document “resting comfortably” so the flow sheet stays even."
		],
		answer: 1,
		explain: "Yawning, restlessness, pallor, and nausea are early hypotension clues. You recheck when the patient changes, not when the clock gives permission. Then you treat the finding: usually less ultrafiltration, a position change, and the nurse. A schedule is the minimum, not a lockout.",
		closer: "The half-hour timer is not a vital sign."
	},
	{
		id: "c-access-type-1",
		section: "clinical",
		concept: "access-type",
		stem: "Which statement about access types is accurate?",
		choices: [
			"A catheter has the lowest infection risk, can stay in for good, and is the first choice when surgery would delay treatment.",
			"A fistula uses the patient’s own vessels. It needs time to mature and usually has fewer infections than a graft or a catheter.",
			"A graft can be used the same day it is placed and rarely develops outflow stenosis after that.",
			"Fistula, graft, and catheter are cannulated the same way."
		],
		answer: 1,
		explain: "A fistula is preferred when it can be created: lower infection and thrombosis risk, but it must mature. A graft is a bridge, usable sooner, with more stenosis and infection than a fistula. A catheter works immediately and carries the highest bloodstream-infection risk. You do not cannulate a catheter with fistula needles."
	},
	{
		id: "c-return-1",
		section: "clinical",
		concept: "return-blood",
		stem: "Treatment is over and you are returning blood. Which practice is the safe one?",
		choices: [
			"Chase the blood with air so none is left behind in the dialyzer or the lines.",
			"Return with saline, watch the line go clear, and keep the air detector on.",
			"Turn the air detector off for rinse-back. It always false-alarms at the end.",
			"If the dialyzer is dark and clotted, force the rinse so the numbers look better."
		],
		answer: 1,
		explain: "Saline pushes blood back. Air is not a rinse. The air detector stays armed because rinse-back is exactly when air gets pushed. A clotted, hemolyzed, or contaminated circuit is not forced back into the patient to improve a blood-loss note.",
		closer: "An empty dialyzer is not worth an air embolism."
	},
	{
		id: "c-bh-1",
		section: "clinical",
		concept: "buttonhole",
		stem: "A fistula has an established buttonhole track. Which cannulation matches that method?",
		choices: [
			"A sharp needle in a new site each time, so the old tunnel does not matter and the scab can stay.",
			"Scab removed with aseptic technique immediately before the stick, then a blunt needle in that same track.",
			"Leave the scab. The blunt needle should push it into the vessel.",
			"Buttonhole tracks are created in grafts, not fistulas."
		],
		answer: 1,
		explain: "Buttonhole means one constant site. The scab comes off with aseptic technique right before cannulation, not hours earlier, and not by driving it in with the needle. Once the track is formed, the needle is blunt. A new sharp site is rope-ladder cannulation, not buttonhole. Grafts are not buttonholed."
	},
	{
		id: "c-bh-2",
		section: "clinical",
		concept: "buttonhole",
		stem: "The blunt needle will not follow the buttonhole track. The patient says it hurts. What do you do?",
		choices: [
			"Stop forcing it. A missed track is not fixed by ramming a blunt needle through.",
			"Push until it pops through. Resistance means the tunnel is just tight today and steady pressure will open it.",
			"Twist the blunt needle in a circle until a new tunnel appears.",
			"Remove the scab the night before so the morning stick is faster."
		],
		answer: 0,
		explain: "A blunt needle that misses the track gets stopped, not forced. Forcing it, or drilling a new path, causes trauma and can start a second track. If a sharp needle is needed, that is a new stick under the usual rules, not a way to punch the tunnel open. Scabs are removed immediately before cannulation."
	},
	{
		id: "c-lab-1",
		section: "clinical",
		concept: "access-labs",
		stem: "The order includes a pre-dialysis BUN. The needles are in. Saline and heparin have not been given, and the blood pump is still off. When is that sample drawn?",
		choices: [
			"After thirty minutes, from the venous line, once the treatment has had time to mix.",
			"Now, from the arterial needle, before any saline, heparin, or blood flow.",
			"At the end, with the slow-flow steps. Pre and post BUN use the same method.",
			"From a new stick just downstream of the venous needle after blood is returning."
		],
		answer: 1,
		explain: "A pre-dialysis BUN is drawn before treatment starts, before saline or heparin can dilute it. The venous line is post-dialyzer, so it is the wrong blood. Slowing the pump and waiting is the post-dialysis draw, used so recirculated blood does not make that later number look too low."
	},
	{
		id: "c-lab-2",
		section: "clinical",
		concept: "access-labs",
		stem: "A coworker wants a routine chemistry from the fistula with a vacutainer, between treatments, because the arm veins are hard to see. What is the problem?",
		choices: [
			"None. A fistula is just a large vein and is the preferred lab site.",
			"The access is not a routine venipuncture site. A stick there is for dialysis cannulation under the access rules, not a convenience draw.",
			"It is fine if the tourniquet stays on the access arm for the whole draw.",
			"Monthly labs are supposed to come from the fistula between treatments, so any needle and any tourniquet are acceptable."
		],
		answer: 1,
		explain: "Fistulas and grafts are preserved for dialysis. A casual venipuncture can infiltrate, damage the vessel, or infect it. If a lab truly has to come from the access, it follows the unit’s cannulation and lab procedure, not whoever has a butterfly handy."
	},
	{
		id: "c-fall-1",
		section: "clinical",
		concept: "fall-risk",
		stem: "The patient is dizzy after sitting up at the end of treatment and still needs to reach the wheelchair. What is the safe move?",
		choices: [
			"Have them stand and walk it off. Dizziness after dialysis is expected.",
			"Sit them back, lock the brakes, and get help. Do not walk a dizzy patient alone.",
			"Pull them up by the access arm. It is the closest handle.",
			"Leave them perched on the edge of the chair while you start the next setup."
		],
		answer: 1,
		explain: "A drop in pressure and a fluid shift make the end of treatment a fall. Sitting back, locked brakes, a gait belt, and a second person beat a solo walk. The access arm is not a handle, and a patient left on the edge of the chair is already halfway to the floor."
	},
	{
		id: "c-fall-2",
		section: "clinical",
		concept: "fall-risk",
		stem: "This patient fell twice this month. Treatment is over. They feel fine and want to walk to the scale alone while you strip the machine. What do you do?",
		choices: [
			"Let them go. A fall history only counts if they feel dizzy at that moment.",
			"The post-weight is optional when the next patient is already waiting.",
			"Go with them, or send someone who can. A recent fall means you do not leave them for the machine.",
			"They walked in without help, so a fall this month does not change the unsupervised walk."
		],
		answer: 2,
		explain: "The post-weight still happens. A fall in the last month is a reason to stay with the walk, even when the person feels fine sitting down. The machine can wait. Feeling steady in the chair is not a balance test."
	},
	{
		id: "c-gluc-1",
		section: "clinical",
		concept: "glucose-meter",
		stem: "You are checking a finger-stick glucose on the second patient of the shift. What has to be true of the meter and the lancet?",
		choices: [
			"The lancet from the last patient is fine if wiped. The meter never touches blood.",
			"A new lancet for this patient, and the meter cleaned and disinfected after every use.",
			"One lancet per shift is the infection-control standard.",
			"A patient who feels well does not need the meter. Symptoms are the glucose check."
		],
		answer: 1,
		explain: "Lancets are single-patient. A shared lancet is a blood exposure. A meter used on more than one person is cleaned and disinfected after every use. The number still gets reported."
	},
	{
		id: "c-gluc-2",
		section: "clinical",
		concept: "glucose-meter",
		stem: "The meter reads 42 mg/dL. The patient says they feel normal and asks you to give the insulin they brought so they stay on schedule. What do you do?",
		choices: [
			"Give the insulin. The patient knows their dose better than the meter.",
			"Call it a bad strip. Recheck later if they still feel normal.",
			"Tell the nurse the result before any insulin. Do not give or hold a dose on your own.",
			"Have them drink orange juice and take the insulin they brought, so the low result and the scheduled dose cancel each other out."
		],
		answer: 2,
		explain: "A critical glucose goes to the nurse before anyone treats it or decides the meter is wrong. Insulin is not a technician adjustment, and a low reading is a reason to stop and report, not a reason to give the scheduled dose. Chart the number you actually got."
	},
	{
		id: "c-prot-1",
		section: "clinical",
		concept: "protein-supplement",
		stem: "The patient’s dialysis order includes an oral protein supplement during treatment. They ate breakfast and ask you to skip it. What do you do?",
		choices: [
			"Breakfast covers the ordered supplement, so there is nothing further to give or chart.",
			"Give it as ordered. If they refuse, tell the nurse and chart the refusal instead of a dose you did not give.",
			"Double the bottle next treatment so the week’s protein still adds up.",
			"Replace the supplement with a protein snack from the unit fridge. Any protein source meets the order."
		],
		answer: 1,
		explain: "An ordered supplement is part of the treatment, not a snack you cancel because they ate. A refusal is told to the nurse and written as a refusal. You do not invent a makeup dose, and you do not substitute food that ignores phosphorus, potassium, and fluid."
	},
	{
		id: "c-prot-2",
		section: "clinical",
		concept: "protein-supplement",
		stem: "The supplement is a full cup of liquid. The patient is already past the fluid they were told they could drink at the chair. What matters?",
		choices: [
			"Nutrition does not count as fluid, so the cup is outside the allowance.",
			"The volume still counts as intake. Ask the nurse before you add it on top of fluid they have already passed.",
			"Give half the cup and leave it off the intake total, because a partial supplement is too small.",
			"Hold this cup and the later ones too. Once the chair fluid limit is passed, oral protein supplements stop."
		],
		answer: 1,
		explain: "A liquid supplement is fluid. Calling it nutrition does not make the volume disappear. If the patient is already past what they can safely take, the nurse decides whether this dose is given, delayed, or held. It does not go into the saline."
	},
	{
		id: "c-ctrl-1",
		section: "clinical",
		concept: "meter-control",
		stem: "You open a new bottle of glucose strips. What is the control solution actually for?",
		choices: [
			"It disinfects the meter after each finger-stick.",
			"It checks that this meter and these strips read inside a known range before you trust a patient result.",
			"It resets the meter to the last charted glucose so the next finger-stick will match that result.",
			"It replaces the finger-stick when the patient does not want one."
		],
		answer: 1,
		explain: "Control solution has a known range printed for those strips. It is not a cleaner and not a patient sample. Run it when the manufacturer or the unit requires it: a new bottle, a dropped meter, a result that does not fit the patient, or the scheduled check. A failed control means that setup is not ready for a person."
	},
	{
		id: "c-ctrl-2",
		section: "clinical",
		concept: "meter-control",
		stem: "The control result is outside the range on the strip bottle. The next patient is already waiting. What do you do?",
		choices: [
			"The control is only slightly outside the bottle range, so chart the waiting patient’s finger-stick from this meter.",
			"Do not chart a patient result from that meter and those strips. Repeat the control the way the procedure says, or use a meter that passes.",
			"Repeat the control once. If it is still outside the range, run the waiting patient’s finger-stick on that same meter and chart the number.",
			"Open a new bottle of strips on that meter. A new bottle is its own check, so chart the patient’s finger-stick."
		],
		answer: 1,
		explain: "A control outside its range means the meter or the strips are not trustworthy. You do not fix that by testing a person or by diluting the control. Check expiration, repeat as the procedure says, and use a setup that passes before a number goes in the chart."
	},
	{
		id: "c-urr-1",
		section: "clinical",
		concept: "adequacy-urr",
		stem: "Pre-dialysis BUN is 72 mg/dL. Post-dialysis BUN is 21 mg/dL. About what is the urea reduction ratio?",
		choices: [
			"29%. That is the post-BUN divided by the pre-BUN.",
			"51%. That is the drop in the BUN number, written as a percent without dividing.",
			"71%. Subtract the post-BUN from the pre-BUN, divide by the pre-BUN, then times 100.",
			"79%. That subtracts the post-BUN from 100 instead of dividing by the pre-BUN."
		],
		answer: 2,
		explain: "URR is (pre minus post) divided by pre, then times 100. (72 − 21) / 72 is about 71%. It estimates urea removal. It is not the percent of fluid you took off.",
		closer: "Subtract, divide by the starting BUN, then times 100."
	},
	{
		id: "c-adeq-1",
		section: "clinical",
		concept: "inadequate-dialysis",
		stem: "URR fell from 72% to 58% over two months. Several runs ended early, and the blood flow on the machine was often below the order. What do you do?",
		choices: [
			"Add 45 minutes on your own so the next URR has a chance to recover.",
			"Chart the treatments that actually happened and tell the nurse the delivered dose has fallen.",
			"Tell the patient URR is only a fluid number and this drop can be ignored until the next lab.",
			"Chart the ordered blood flow even when the machine ran slower."
		],
		answer: 1,
		explain: "Shortened time and a blood flow below the order can cut urea removal. You record what was delivered, not what was wished for, and you hand the pattern to the nurse. The prescription change is not yours.",
		closer: "The treatment that counts is the one that was delivered."
	},
	{
		id: "c-ktv-1",
		section: "clinical",
		concept: "ktv-meaning",
		stem: "Monthly Kt/V is under the target. Which statement says what Kt/V actually is?",
		choices: [
			"An estimate of urea clearance for the time run, compared with the patient’s body water.",
			"Ultrafiltration per hour, which is why a low Kt/V means fluid came off too slowly.",
			"Treatment time divided by body weight, with no clearance term in the formula.",
			"The kilograms of fluid ultrafiltration removed."
		],
		answer: 0,
		explain: "K is urea clearance, t is time, and V is the volume of body water urea is dissolved in. Kt/V estimates the delivered dose. It is not a fluid-removal total.",
		closer: "Kt/V is about solute, not liters off."
	},
	{
		id: "c-ufhour-1",
		section: "clinical",
		concept: "ultrafiltration-math",
		stem: "The ordered ultrafiltration goal is 2,400 mL over four hours. What average removal rate is that?",
		choices: [
			"800 mL/hour, which divides 2,400 by three hours instead of by four.",
			"400 mL/hour, which assumes a six-hour treatment instead of the four hours ordered.",
			"2,400 mL/hour, which enters the whole goal as the hourly rate and does not divide by the four hours.",
			"600 mL/hour. That is 2,400 mL divided by the four hours ordered."
		],
		answer: 3,
		explain: "2,400 mL divided by 4 hours is 600 mL/hour. You still set the machine from the order and the unit’s limits. The average is not permission to ignore a rate the nurse needs to see.",
		closer: "Volume divided by hours is the rate."
	},
	{
		id: "c-binder-1",
		section: "clinical",
		concept: "phosphate-binder",
		stem: "A patient asks when a phosphate binder actually does its job. Which answer matches the way these drugs work?",
		choices: [
			"On an empty stomach, so it never meets the phosphorus in a meal.",
			"Only on the days the phosphorus lab is already high.",
			"With meals and snacks, as prescribed, because it binds phosphorus in the food.",
			"At bedtime only, whether or not they ate."
		],
		answer: 2,
		explain: "Binders act in the gut on phosphorus from what the person just ate. The usual direction is with meals or snacks. You can repeat the teaching the clinic already approved. Dose changes go to the nurse or the dietitian.",
		closer: "A binder needs food phosphorus in front of it."
	},
	{
		id: "c-bone-1",
		section: "clinical",
		concept: "mineral-bone-disease",
		stem: "Phosphorus stays high. The patient itches and says their bones ache. What should you recognize?",
		choices: [
			"A high phosphorus mainly means the blood flow has been too low, so the next run should be faster than ordered.",
			"Poor phosphorus control can feed mineral and bone disease. Report it and send them toward the nurse and the dietitian.",
			"Itching and bone pain are expected on dialysis, so a high phosphorus can wait until the next scheduled lab review.",
			"You should raise the dialysate calcium today, without an order, to balance the phosphorus before the next set of labs."
		],
		answer: 1,
		explain: "Ongoing high phosphorus can contribute to secondary hyperparathyroidism and bone disease. Itching and bone pain get reported. You do not rewrite the calcium bath to chase a lab.",
		closer: "A bad phosphorus trend is not fixed from the pump setting."
	},
	{
		id: "c-sodium-1",
		section: "clinical",
		concept: "sodium-thirst",
		stem: "The same patient keeps coming in heavy and says they are thirsty all the time. Which dietary habit most often drives both?",
		choices: [
			"A high sodium intake.",
			"Eating less protein than the dietitian asked for.",
			"Avoiding phosphates.",
			"Taking the prescribed renal vitamin."
		],
		answer: 0,
		explain: "Extra sodium pulls thirst with it. Thirst is how a lot of fluid ends up as weight gain. Repeat the clinic’s sodium teaching. A personal meal plan belongs to the dietitian.",
		closer: "Salt often writes the fluid gain."
	},
	{
		id: "c-saltsub-1",
		section: "clinical",
		concept: "potassium-diet",
		stem: "Potassium keeps coming back high. The patient switched to a salt substitute labeled sodium-free. What is the useful next step?",
		choices: [
			"Approve it. Anything without sodium is safe with a high potassium, and a salt substitute cannot raise that lab.",
			"Tell them a sodium-free salt substitute is the right swap for table salt while the serum potassium is high.",
			"Tell them to cut out fruit and vegetables for now, and keep the substitute if the front of the label says sodium-free.",
			"Ask them to read whether it is potassium chloride, and hand that product to the dietitian or the nurse."
		],
		answer: 3,
		explain: "A lot of sodium-free salt substitutes are potassium chloride. That can raise the potassium you are already worried about. You do not write a diet. You flag the product.",
		closer: "Sodium-free on the label is not a potassium clearance."
	},
	{
		id: "c-anemia-1",
		section: "clinical",
		concept: "anemia-recognition",
		stem: "Hemoglobin is well below this patient’s recent numbers. They look pale and get short of breath walking to the scale. What comes first?",
		choices: [
			"Raise the blood flow so more blood is moving and the shortness of breath eases.",
			"Tell the nurse the symptoms and the hemoglobin change before you treat this as a routine start.",
			"Call it ordinary dialysis fatigue and start on time.",
			"Give an extra ESA from the cart so today’s hemoglobin comes up, then start treatment on time."
		],
		answer: 1,
		explain: "A falling hemoglobin with new pallor and shortness of breath needs a licensed look. Bleeding and other causes are on the list. You report. You do not add an ESA.",
		closer: "A new symptom plus a lower lab is not background noise."
	},
	{
		id: "c-albumin-1",
		section: "clinical",
		concept: "nutrition-albumin",
		stem: "Albumin has stayed low, and the patient has been losing weight without trying. What fits your role?",
		choices: [
			"Read the albumin as proof of too much fluid, and take more fluid off until the number looks better.",
			"Have them cut out protein until the number moves.",
			"Tell the nurse and get the renal dietitian involved. Do not chase albumin with more ultrafiltration.",
			"Pick extra protein shakes and set a smaller ultrafiltration goal until the albumin number comes up."
		],
		answer: 2,
		explain: "A low albumin can mean poor intake, illness, or inflammation. Unplanned weight loss needs that assessment. Pulling more fluid does not repair it.",
		closer: "Albumin is not a dry-weight error."
	},
	{
		id: "c-acid-1",
		section: "clinical",
		concept: "metabolic-acidosis",
		stem: "A predialysis serum bicarbonate is 16 mEq/L. What does that number generally mean?",
		choices: [
			"A metabolic acidosis for the care team to evaluate. You do not remix the concentrate because of it.",
			"Metabolic alkalosis from too much base. Shorten today’s treatment on your own.",
			"A normal acid-base result for every person on dialysis.",
			"A reason to hang a lower-bicarbonate bath yourself before the nurse has seen the 16 mEq/L result."
		],
		answer: 0,
		explain: "A bicarbonate that low usually means metabolic acidosis. The nurse and the prescriber decide what the trend means for the bath. You do not rebuild the jugs at the chair.",
		closer: "A lab bicarbonate is not a mixing instruction."
	},
	{
		id: "c-calcium-1",
		section: "clinical",
		concept: "hypocalcemia-symptoms",
		stem: "Mid-treatment the patient gets tingling around the mouth and painful spasms in the hands. Which problem has to be reported now?",
		choices: [
			"A sodium that is too high. Tingling and hand spasms are treated by raising the ultrafiltration goal.",
			"Anxiety from a long run. Reassure them and recheck the hand spasms later.",
			"A high phosphorus. Mouth tingling and hand spasms mean more fluid should come off before the next set of labs.",
			"Possible low calcium. Do not change the calcium bath on your own."
		],
		answer: 3,
		explain: "Tingling around the mouth and hand spasms can be hypocalcemia. Other causes exist, so this is a report, not a bath you rewrite.",
		closer: "New spasms are not a quirk of the chair."
	},
	{
		id: "c-cathflow-1",
		section: "clinical",
		concept: "catheter-dysfunction",
		stem: "The arterial lumen of a dialysis catheter will not aspirate. The patient is connected and the blood pump is still off. What next?",
		choices: [
			"Reposition the clamps and flush the arterial lumen with a firm push before you tell the nurse.",
			"Reverse the limbs for the run.",
			"Do not force it. Tell the nurse and follow the catheter protocol.",
			"Use a small syringe and flush harder until the resistance gives, then start the blood pump if blood returns."
		],
		answer: 2,
		explain: "A lumen that will not draw can be kinked, malpositioned, or clotted. Forcing a flush can do harm. Line reversal, if it is allowed at all, belongs to the protocol and the nurse.",
		closer: "A stubborn catheter is not a strength test."
	},
	{
		id: "c-hit-1",
		section: "clinical",
		concept: "heparin-hit",
		stem: "This patient is on heparin. The platelet count has dropped sharply from their last result, and the circuit is clotting. What do you take to the nurse?",
		choices: [
			"Nothing urgent. Platelet counts wander on dialysis, and new circuit clotting is handled by raising the heparin.",
			"A sharp platelet drop plus new clotting on heparin. That can be heparin-induced thrombocytopenia or another urgent cause.",
			"Heparin is too low. Double the infusion and recheck the platelets next month.",
			"An expected lab swing. Keep today’s heparin and wait for the next platelet count before you mention the clotting."
		],
		answer: 1,
		explain: "Falling platelets and new clotting while someone is getting heparin can be heparin-induced thrombocytopenia, among other causes. You bring it to the nurse. You do not raise the heparin.",
		closer: "More clot is not an automatic vote for more heparin."
	},
	{
		id: "c-accesshome-1",
		section: "clinical",
		concept: "access-preservation",
		stem: "Which statement shows the patient understands how to live with a fistula arm?",
		choices: [
			"“I will keep tight jewelry and long pressure off that arm.”",
			"“Anyone can use that arm for a routine IV.”",
			"“I can sleep on the fistula all night.”",
			"“If the thrill is gone I can wait for the next treatment.”"
		],
		answer: 0,
		explain: "The access stays free of tight pressure and casual sticks. A thrill that disappears is a same-day call, not a note for the next treatment.",
		closer: "The fistula has a life between treatments."
	},
	{
		id: "c-hemorrhage-1",
		section: "clinical",
		concept: "access-emergency-home",
		stem: "A patient asks what to do at home if the fistula is bleeding hard and pressure is not stopping it. What do you teach?",
		choices: [
			"Wait for the next dialysis appointment and keep a towel on it.",
			"Drive themselves to the clinic once the bleeding arm is wrapped.",
			"Lift the gauze every minute to see if it stopped, and call the clinic in the morning if the site is still bleeding.",
			"Keep firm pressure on the site and call emergency services."
		],
		answer: 3,
		explain: "Access bleeding that will not stop can become life-threatening. Pressure stays on, and emergency services get called. Match the clinic’s written teaching if it adds a step. Do not send them to wait in a car.",
		closer: "That bleed is an emergency, not a scheduling problem."
	},
	{
		id: "c-dialrxn-1",
		section: "clinical",
		concept: "dialyzer-hypersensitivity",
		stem: "Minutes after blood reaches a new dialyzer, the patient wheezes, itches all over, and the blood pressure falls fast. What is this until proven otherwise?",
		choices: [
			"Itching from the blanket. Finish on this dialyzer and recheck later.",
			"A severe dialyzer reaction. Stop, do not return that blood, and get the nurse and the emergency response.",
			"A reaction to the 2K bath. Slow the blood flow, return that blood, and restart on the same dialyzer once the itching fades.",
			"Mild fluid overload. Turn ultrafiltration up, leave the new dialyzer running, and call the nurse only if the wheeze is still there at the next check."
		],
		answer: 1,
		explain: "Wheezing, widespread itching, and a crashing pressure at the start can be anaphylaxis or another dialyzer reaction. That circuit does not go back into the patient. You do not “fix” it by pulling more fluid.",
		closer: "The first minutes are when this reaction shows up."
	},
	{
		id: "c-irreg-1",
		section: "clinical",
		concept: "arrhythmia-recognition",
		stem: "Before you cannulate, the patient is lightheaded and feels their heart racing. The pulse is 132 and irregular. What do you do?",
		choices: [
			"Cannulate as planned and wait for the first blood pressure.",
			"Raise the planned ultrafiltration so the rate will come down.",
			"Have them lie back and get the nurse before any needles.",
			"Have them take the beta blocker from their own bottle now, without waiting for the nurse, so the rate falls before any needles go in."
		],
		answer: 2,
		explain: "A new fast irregular pulse with symptoms can be a real arrhythmia. Protect them from a fall and get the nurse before this becomes a routine start. A pill from their own bottle is not a dose you start.",
		closer: "That pulse is a reason to pause the setup."
	},
	{
		id: "c-needlesec-1",
		section: "clinical",
		concept: "needle-security",
		stem: "The patient shifts. Tape on the venous needle is peeling, and the needle is moving. What do you do?",
		choices: [
			"Stop the blood pump, hold the access, and get help before you trust that needle.",
			"Cover the peeling tape with the blanket and leave the blood pump running at the set speed.",
			"Wait for a venous-pressure alarm. It catches every needle that comes out, so loose tape can wait.",
			"Leave the pump running, advance the needle back along the path it slipped, and add tape over the site."
		],
		answer: 0,
		explain: "A venous needle that is coming out can empty the circuit onto the chair, and the venous-pressure alarm does not catch every one. If you cannot swear the needle is still in the vessel, stop the pump and follow the unit’s access emergency steps.",
		closer: "Seeing the needles is part of the treatment."
	},
	{
		id: "c-hypox-1",
		section: "clinical",
		concept: "hypoxemia",
		stem: "The patient is newly confused and short of breath. Oxygen saturation is 84% and the pulse-ox waveform looks real. What is the priority?",
		choices: [
			"The pump has not alarmed, so recheck the saturation at the next vital signs.",
			"Raise the blood flow so the dialyzer oxygenates more blood.",
			"Sit them upright, increase the ultrafiltration rate, and recheck the saturation.",
			"Get the nurse, support oxygen and breathing the way the protocol allows, and stay with them."
		],
		answer: 3,
		explain: "New confusion, dyspnea, and a real saturation of 84% can be a respiratory or cardiac problem. The machine not alarming does not clear it. Oxygen and the urgent response come before the rest of the checklist.",
		closer: "The person is the display that matters."
	}
];
var environmentQuestions = [
	{
		id: "e-hand-1",
		section: "environment",
		concept: "hand-hygiene",
		stem: "You just removed gloves after taping a needle. The next thing you need is a clean syringe from the supply cart. What has to happen first?",
		choices: [
			"Nothing else. Once the gloves are off, you can go straight to the clean syringe on the supply cart.",
			"Hand hygiene before you touch the clean supplies.",
			"Put on a clean pair of gloves, then go straight to the supply cart for the syringe.",
			"Wash only if blood is visible on your hands."
		],
		answer: 1,
		explain: "Hand hygiene is before and after gloves, and whenever you move from a dirty task to a clean one. Gloves tear, leak, and make people careless. A supply cart that rolls from chair to chair is how one station becomes the whole room.",
		closer: "The glove is a tool. It is not a personality."
	},
	{
		id: "e-hand-2",
		section: "environment",
		concept: "hand-hygiene",
		stem: "Your hands are visibly soiled with blood after holding a site. Which cleaning is appropriate before anything else?",
		choices: [
			"Alcohol rub first.",
			"Soap and water first.",
			"Wipe the visible blood off with a paper towel, then cannulate the next patient without washing.",
			"Rinse with water only, dry the hands, and put on gloves for the next cannulation."
		],
		answer: 1,
		explain: "Visible blood or dirt gets soap and water. Alcohol-based rubs are for hands that look clean, at the moments hygiene is required. Dialysate is not a skin antiseptic, and a dry towel just moves the mess around."
	},
	{
		id: "e-ppe-1",
		section: "environment",
		concept: "ppe-splash",
		stem: "You are about to connect a patient and start blood. Which protective setup matches the splash risk?",
		choices: [
			"Gloves only. Save the gown and the face shield for a bloody disconnect, not a routine treatment start.",
			"Gloves, a gown, and a face shield or mask with eye protection.",
			"A mask on the patient is enough. You do not need eye coverage.",
			"Gloves and a gown, but no eye protection, because the bloodlines stay clamped until the pump is started."
		],
		answer: 1,
		explain: "Connecting and disconnecting the extracorporeal circuit is a splash exposure. Standard dialysis practice is gloves, a gown, and face protection. Speed is not a barrier. The patient’s mask does not cover your eyes."
	},
	{
		id: "e-hbv-1",
		section: "environment",
		concept: "hep-b",
		stem: "A patient is hepatitis B surface-antigen positive. How is that station different?",
		choices: [
			"Standard precautions in the open bay are enough, and the machine can be shared after a 1:100 wipe, because a separate room is only for hepatitis B patients who also have active tuberculosis.",
			"A separate area and a dedicated machine, supplies that stay there, and staff who do not also care for susceptible patients on that shift.",
			"A dedicated machine in the open bay is enough. Supplies may return to the common cart after a 1:100 wipe, and the same staff may still care for susceptible patients on that shift.",
			"Hepatitis B shares a machine with the rest of the bay if the chairs are six feet apart and gloves are changed between patients."
		],
		answer: 1,
		explain: "Hepatitis B virus survives on surfaces for days and has been transmitted in dialysis units. Surface-antigen positive patients are isolated with a dedicated machine and supplies. Staff who care for them should not also care for susceptible patients during that shift. Immune staff are preferred. The vaccine exists.",
		closer: "Six feet of linoleum is not isolation."
	},
	{
		id: "e-hbv-2",
		section: "environment",
		concept: "hep-b",
		stem: "Which patient is “susceptible” when you are assigning hepatitis B station coverage?",
		choices: [
			"A patient with a documented protective antibody response",
			"A patient with no protective hepatitis B surface antibody",
			"A patient with HCV and a protective hepatitis B antibody",
			"A patient with surface antibody at or above 10 mIU/mL"
		],
		answer: 1,
		explain: "For station assignment, susceptible means a patient who is not immune: no protective anti-HBs. A documented immune response is what lets someone be treated as immune. Access type does not decide hepatitis B status. Staff immunity is a separate assignment rule."
	},
	{
		id: "e-hcv-1",
		section: "environment",
		concept: "hep-c",
		stem: "Current standard precautions are being followed. What is true about hepatitis C in a dialysis unit?",
		choices: [
			"CDC requires a separate room and a dedicated machine for hepatitis C.",
			"Hepatitis C does not require hepatitis B–style isolation when precautions actually hold.",
			"A dedicated machine is still required for every hepatitis C patient. The separate room is only for hepatitis B.",
			"Hepatitis C patients belong in the hepatitis B isolation room with the surface-antigen positive patients, because both viruses are bloodborne."
		],
		answer: 1,
		explain: "Hepatitis C is bloodborne. It does not get the dedicated-room rule that hepatitis B gets, if standard and dialysis precautions are real. It also does not get casual practice. Most unit outbreaks trace to breaches: supplies returning to a common cart, contaminated hands in the med area, unclean surfaces. Outbreaks still happen when they don’t: shared carts, shared meds, dirty hands."
	},
	{
		id: "e-hiv-1",
		section: "environment",
		concept: "hiv",
		stem: "A patient is HIV positive. Which isolation plan is correct?",
		choices: [
			"Standard precautions. HIV alone does not get a hepatitis B room or a dedicated machine.",
			"Use the hepatitis B isolation room and a dedicated machine.",
			"A dedicated machine, separate supply box in the bay, and a gown for the whole shift.",
			"Contact isolation in a private room, with gown and gloves, as for a draining wound."
		],
		answer: 0,
		explain: "HIV is bloodborne and is handled with standard precautions. It is not assigned a hepatitis B isolation room, and it is not airborne. Refusing to dialyze someone because of HIV status is not infection control. No dedicated machine is required because of HIV alone."
	},
	{
		id: "e-clean-1",
		section: "environment",
		concept: "station-clean",
		stem: "A patient has just left. Before the next person sits down, what gets disinfected?",
		choices: [
			"The bloodline clamps and the prime bucket only. The chair, cuff, and machine exterior are wiped once, at the end of the day.",
			"The chair, machine exterior, blood-pressure cuff, and anything else that lived at the station.",
			"A quick look is enough if you see no blood.",
			"The machine exterior only. The chair and the blood-pressure cuff are cleaned at the end of the shift unless blood is obvious."
		],
		answer: 1,
		explain: "The station is a used patient-care surface. Exterior machine, chair, cuff, table, and prime bucket area get an appropriate disinfectant and the labeled contact time. Then you change gloves. “I don’t see blood” is not a cleaning method. New gloves after the cleaning, before the next setup."
	},
	{
		id: "e-bleach-1",
		section: "environment",
		concept: "bleach",
		stem: "A cup of blood spills on the floor between chairs. What is the cleaning approach?",
		choices: [
			"Glove up and wipe the spill with the routine 1:100 surface bleach until the floor looks dry.",
			"Gloves and face protection, contain it, then 1:10 household bleach or an EPA product labeled for blood.",
			"Add bleach to the ammonia cleaner already poured in the mop bucket and use that on the spill.",
			"Blot it with paper towels, discard them in regular trash, and finish with routine 1:100 solution."
		],
		answer: 1,
		explain: "A blood spill is a higher-level job than a routine between-patient wipe. Household bleach at about 1:10 is the spill dilution. Routine surfaces are closer to 1:100. An EPA product labeled for blood is the other route, and it has to stay wet for the time on the label. Bleach plus ammonia makes chloramine gas. The hand sink is not a hopper.",
		closer: "Faster is not the same thing as mixed."
	},
	{
		id: "e-chem-1",
		section: "environment",
		concept: "chemical-mix",
		stem: "Why is mixing bleach with ammonia, or with a random second cleaner, a hard no?",
		choices: [
			"It is safe if both products are already diluted 1:100 and they are mixed in one bucket at the chair.",
			"The mixture can release toxic gas.",
			"It only matters in the water room.",
			"The only problem is a strong odor, so the mix can be used on the floor when the bay is empty and the fans are on."
		],
		answer: 1,
		explain: "Bleach plus ammonia or acids can release irritating or toxic gas. Disinfectants are used one at a time, at the dilution on the label, with the contact time on the label. The chairside is not a safer place to experiment than the water room."
	},
	{
		id: "e-sharp-1",
		section: "environment",
		concept: "sharps",
		stem: "You missed the safety on a used fistula needle. What is the acceptable correction?",
		choices: [
			"Recap one-handed, then use the sharps box.",
			"Activate the safety one-handed if you can.",
			"Hold the needle and push the safety closed with your other hand, then use the chairside container.",
			"The chairside container is already at the fill line, so put the needle in and snap the lid shut."
		],
		answer: 1,
		explain: "Used needles go into a puncture-proof container at the chair, not into a pocket, a tray, or a red bag. Two-handed recapping is how people get stuck. Containers close before they are full and before they are moved. The machine is not a pin cushion. Do not pass an uncapped needle."
	},
	{
		id: "e-cart-1",
		section: "environment",
		concept: "clean-supplies",
		stem: "A roll of tape went to the station and was not used. It sat at the chair while you cannulated. Where does it go?",
		choices: [
			"Return it to the common supply cart.",
			"It stays at the station or it is discarded.",
			"Into a clean sleeve, then back on the common cart at the end of the shift, because it never touched the patient.",
			"Onto the hepatitis B supply cart. That cart is kept separate, and an unopened roll can be added to its stock."
		],
		answer: 1,
		explain: "Dialysis precautions treat the station as contaminated once care starts. Unused supplies that lived there are not “still clean” for the next person, and they never migrate onto an isolation cart. Take only what you need, and leave it there.",
		closer: "The cart is not a round trip."
	},
	{
		id: "e-disinfect-1",
		section: "environment",
		concept: "machine-disinfect",
		stem: "The schedule says this machine is due for an internal chemical disinfection. The chair is empty and the lobby is full. What is the shortcut that is actually allowed?",
		choices: [
			"Wipe the outside with 1:100 bleach, record the internal disinfection as done, and seat the next patient.",
			"There isn’t one. Run the required disinfection and prove any required residual test is negative before the next patient.",
			"Run a saline rinse instead of the chemical disinfectant and seat the next patient while the lobby is full.",
			"Put the next patient on and disinfect tonight no matter what the log says."
		],
		answer: 1,
		explain: "Exterior wiping between patients does not replace the internal disinfect the manufacturer and your schedule call for. A skipped cycle is how biofilm gets a vote. Residual disinfectant still has to test negative before blood is anywhere near that circuit."
	},
	{
		id: "e-transfer-1",
		section: "environment",
		concept: "transfer",
		stem: "A patient needs to move from wheelchair to dialysis chair. They can bear some weight. Which setup is the safe one?",
		choices: [
			"Pull the patient up by the access arm and pivot them into the chair.",
			"Lock both sets of brakes, use a gait belt, and keep the access arm out of the lift.",
			"Leave the wheelchair brakes off so the chair can be rolled under the patient if balance is lost during the turn.",
			"Transfer the patient alone even when you are not sure you can control the weight, rather than wait for a second person."
		],
		answer: 1,
		explain: "Brakes, a belt, a wide base, and knees that bend. The patient does the part they can do. You never yank an access arm, and you do not hero-lift someone who needs a second person. A rolling unlocked chair is a fall with extra steps.",
		closer: "The access arm is not a handle."
	},
	{
		id: "e-eye-1",
		section: "environment",
		concept: "eyewash",
		stem: "Acid concentrate splashes into your eye while you are changing a jug. What is the first move?",
		choices: [
			"Rinse the eye at the hand sink for a few seconds, then finish changing the acid jug.",
			"Get to the eyewash and flush for the full time on the plan, usually a long continuous rinse, and report it.",
			"Neutralize the eye with a splash of bicarbonate concentrate.",
			"Wipe the eye with the station towel, finish the jug change, and continue the turnover if the sting starts to fade."
		],
		answer: 1,
		explain: "Concentrate in the eye is an emergency rinse, not a wipe. Eyewash stations exist so you can flush for many minutes, classically around 15, while someone helps and the safety data sheet is pulled. Do not neutralize chemistry inside an eye with a second concentrate. Know where that eyewash is before you need it."
	},
	{
		id: "e-sds-1",
		section: "environment",
		concept: "sds",
		stem: "A new disinfectant shows up in the water room without a label you recognize. Where do the hazards and first-aid steps live?",
		choices: [
			"In the safety data sheet, which the unit has to be able to produce.",
			"In the charge nurse’s note about a similar clear product.",
			"In the dialysis machine service manual. Its disinfection chapter is used as the hazard and first-aid sheet for every chemical in the water room.",
			"On the posted bleach-spill steps by the hand sink. Those steps are used as the first-aid plan for every chemical stored in the unit."
		],
		answer: 0,
		explain: "Every hazardous chemical has a safety data sheet: what it does to eyes, skin, and lungs, and what to do about a spill. Secondary containers get labels. Mystery jugs do not get hooked to a machine because the color looks familiar. Unlabeled bottles do not go into service."
	},
	{
		id: "e-fire-1",
		section: "environment",
		concept: "fire",
		stem: "The smoke alarm is real and you can see haze in the bay. What is the order hidden in RACE?",
		choices: [
			"Rescue, then alarm, then contain, then extinguish or evacuate.",
			"Extinguish, then alarm, then rescue, then contain.",
			"Contain the smoke, then extinguish, then rescue patients who are still in the bay, then pull the alarm.",
			"Alarm first, then extinguish or evacuate, then rescue anyone left in the chairs, then contain the smoke."
		],
		answer: 0,
		explain: "RACE is Rescue, Alarm, Contain, Extinguish or Evacuate. People come before the fire extinguisher. PASS (pull, aim, squeeze, sweep) is how you use an extinguisher if the fire is small and you are not trapping yourself. Doors contain smoke. They are not all thrown open."
	},
	{
		id: "e-food-1",
		section: "environment",
		concept: "no-food",
		stem: "Where is a technician’s drink allowed during the shift?",
		choices: [
			"On the machine, as long as the cup has a lid.",
			"Not at the station and not in the water room.",
			"On the clean supply cart so it is off the floor.",
			"In the isolation room between patients, as long as the cup has a lid and the door stays shut."
		],
		answer: 1,
		explain: "Eating and drinking at the station puts your mouth next to bloodborne work and puts a cup on a dirty surface. The water room is chemicals, tanks, and samples. Drinks live in the break area. A lid does not change the room."
	},
	{
		id: "e-waste-1",
		section: "environment",
		concept: "waste",
		stem: "Which item is always a sharps-container item, never a regular trash experiment?",
		choices: [
			"A used fistula needle",
			"An empty saline bag",
			"A blood-soaked gauze pad with no needle or other sharp in it",
			"An empty plastic medication vial after the needle has been removed"
		],
		answer: 0,
		explain: "Needles and other sharps go in the sharps container, full stop. An empty saline bag and ordinary paper follow your unit’s trash rules. Blood-soaked dripping material is regulated medical waste. When you are unsure, ask. Do not shop for the cheaper bin."
	},
	{
		id: "e-noise-1",
		section: "environment",
		concept: "environment-care",
		stem: "The blueprint’s “environment” includes the room the patient has to lie in for four hours. Which behavior fits that, besides infection control?",
		choices: [
			"Discuss one patient’s dry weight, laboratory results, and home situation loudly enough that the other patients in the bay can hear it.",
			"Keep voices, alarms you can answer, and traffic down, and give the patient a way to be covered.",
			"Leave every alarm silenced for the whole treatment, including blood-leak and bath alarms, so the bay stays quiet for people who are trying to rest.",
			"Prop the isolation-room doors open so you can watch those patients from the bay."
		],
		answer: 1,
		explain: "A therapeutic environment is an actual test topic: noise, temperature, privacy, dignity. You still answer real alarms. You do not entertain the room with someone else’s chart. Isolation doors stay closed because they are doing a job. The room is part of the treatment."
	},
	{
		id: "e-tb-1",
		section: "environment",
		concept: "airborne",
		stem: "A patient is known to have active tuberculosis and is still infectious. Where do they dialyze?",
		choices: [
			"In the open bay with the curtain pulled.",
			"A negative-pressure room, not the open bay.",
			"In the hepatitis B room, because all isolation is the same.",
			"In a regular private room with the door closed and a surgical mask on the patient, because negative pressure is only a hospital rule."
		],
		answer: 1,
		explain: "Active tuberculosis is airborne, not a bloodborne-isolation problem, and the hepatitis B room does not become a TB room by sympathy. These patients need airborne precautions, which an open bay cannot provide. A curtain is not a negative-pressure room. You do not improvise that with a surgical mask on the technician alone."
	},
	{
		id: "e-stick-1",
		section: "environment",
		concept: "needlestick",
		stem: "You just dropped a used needle in the sharps box and realized it punctured your finger. What is the first response?",
		choices: [
			"Squeeze the puncture until the bleeding stops, go back to the chair, and report the stick only if a fever shows up later in the shift.",
			"Wash with soap and water, then report it and follow the exposure process the same day.",
			"Finish the shift and report only if you get a fever.",
			"Pour machine disinfectant into the puncture."
		],
		answer: 1,
		explain: "A needlestick is washed and reported now. Occupational health decides what evaluation and prophylaxis are due. Surface chemicals do not belong in the wound, and waiting for a fever wastes the window.",
		closer: "The clock starts when the needle does."
	},
	{
		id: "e-medprep-1",
		section: "environment",
		concept: "med-prep",
		stem: "Where do you prepare an injectable medication for a dialysis patient?",
		choices: [
			"On a clean medication surface that is kept away from the used chair and the blood work.",
			"On the chair the last patient just left, if the vinyl looks dry.",
			"On the supply cart, still wearing the gloves from the last cannulation, as long as you see no blood on them.",
			"Next to the open prime bucket so you can see the syringe."
		],
		answer: 0,
		explain: "Injections are drawn up in a designated clean area, not where blood, used equipment, or a sink can contaminate the vial and the syringe. The chair is a care surface. It is not a pharmacy.",
		closer: "Clean medication starts on a clean surface."
	},
	{
		id: "e-vial-1",
		section: "environment",
		concept: "single-dose-vial",
		stem: "A single-dose vial still has drug in it after one patient’s dose. What is the ordinary rule?",
		choices: [
			"Park it on the machine for the next patient.",
			"Pour the leftover into another opened vial so nothing is wasted.",
			"Throw out the rest. Do not pool it for someone else.",
			"Leave the needle in the stopper and save the vial for tomorrow."
		],
		answer: 2,
		explain: "A single-dose vial is for one patient and one procedure. What is left is not a supply for the next chair. Any real exception is a pharmacy process, not a bay habit.",
		closer: "Leftover drug is not a favor for the next patient."
	},
	{
		id: "e-saline-1",
		section: "environment",
		concept: "saline-single-patient",
		stem: "A saline bag was spiked to one patient’s circuit and still has fluid when they come off. Can the next patient use it?",
		choices: [
			"Yes, if both patients are on the same bath.",
			"Yes, if you change the administration set and the fluid looks clear, because the bag itself never touches blood.",
			"Yes, if a new administration set is spiked, the port is wiped with alcohol, and the fluid is still inside its use-by time.",
			"No. A bag that has been in one patient’s circuit does not move to the next."
		],
		answer: 3,
		explain: "Once that bag has been on a blood circuit it is that patient’s. Sharing it has started bloodstream infections in dialysis units. The next person gets a new bag.",
		closer: "Clear is not the same as unused."
	},
	{
		id: "e-antisepsis-1",
		section: "environment",
		concept: "access-antisepsis",
		stem: "You have applied the skin antiseptic the unit uses on a fistula. What has to happen before the needle goes in?",
		choices: [
			"Blow on the site so it dries before the patient gets impatient.",
			"Let it dry for the time the product requires, and do not touch the prepped skin.",
			"Feel the thrill again with a bare finger on the spot you just cleaned, then needle it while the antiseptic is still wet.",
			"Wipe the antiseptic off with the towel from the chair."
		],
		answer: 1,
		explain: "The antiseptic needs its contact and dry time. Blowing on it or touching it puts the skin back where you started. Follow the cannulation steps after that, not instead of it.",
		closer: "Wet antiseptic is not finished antiseptic."
	},
	{
		id: "e-glovechg-1",
		section: "environment",
		concept: "glove-change",
		stem: "You finish disinfecting a used station in those gloves. Next you need to set up clean supplies. What changes?",
		choices: [
			"Those gloves come off, you wash or gel, and you put on a fresh pair for the clean setup.",
			"The same gloves stay. Disinfectant makes them sterile.",
			"Spray the gloves with the machine disinfectant and keep going, since that makes them safe for a clean setup.",
			"Leave those gloves on, wipe them with an alcohol pad, and set up clean supplies without hand hygiene."
		],
		answer: 0,
		explain: "Gloves that cleaned a used station are dirty, even if they look wet with disinfectant. The move to a clean setup is glove removal, hand hygiene, then the gloves that task actually needs.",
		closer: "Dirty work does not graduate into a clean pair."
	}
];
var roleQuestions = [
	{
		id: "r-scope-1",
		section: "role",
		concept: "scope-rx",
		stem: "Halfway through, the patient feels great and asks you to take an hour off the treatment time. No nurse has written that. What can you change?",
		choices: [
			"Only the treatment time.",
			"Nothing on the prescription.",
			"The target weight, because you weighed them.",
			"The heparin rate, as a courtesy, since the hour is shorter."
		],
		answer: 1,
		explain: "The technician delivers the prescription. The technician does not edit it. A request is real, and it goes to the nurse, who can get an order or document a refusal. Quiet edits do not become legal because the patient smiled. Time, bath, dialyzer, blood flow, heparin, and target weight change only with an order, through the nurse.",
		closer: "Courtesy is not a scope of practice."
	},
	{
		id: "r-scope-2",
		section: "role",
		concept: "scope-rx",
		stem: "The nephrologist walks past and says, “Make that a 1K today,” and keeps walking. No one else heard it. What do you do with the jug?",
		choices: [
			"Swap to 1K. The physician said it in the hall, so that verbal order is enough to change the jug.",
			"Do not change the bath on a drive-by comment.",
			"Change the jug and enter the order yourself.",
			"Hang 1K now so the patient is not waiting, and ask the nurse to enter the order after treatment starts."
		],
		answer: 1,
		explain: "Verbal orders have a path: they are heard by the licensed person who can take them, read back, and written down. A fragment in a hallway is how the wrong jug gets hung with confidence. You are not refusing the physician. You are refusing an unrecorded prescription change. Ask the nurse to confirm and enter the order, then match the machine to what is written."
	},
	{
		id: "r-report-1",
		section: "role",
		concept: "report-first",
		stem: "Pre-treatment pressure is 198/110 and the patient has a new headache. They do not want “a big deal.” What is your responsibility?",
		choices: [
			"Start the treatment. They do not want a delay, and the pressure is on the screen.",
			"Tell the nurse before you start.",
			"Document the pressure as their usual reading and start treatment.",
			"Wait until the headache worsens."
		],
		answer: 1,
		explain: "Abnormal vitals and a new symptom are reported before initiation, not after you see how hour one goes. The nurse may still start treatment. That is their decision, made with the information. Charting a calmer number is falsification. Patients can decline a fuss. They cannot waive your duty to report an abnormal finding."
	},
	{
		id: "r-doc-1",
		section: "role",
		concept: "documentation",
		stem: "You are behind. A coworker offers to chart your mid-treatment blood pressures “close enough” so the row is full. What is the professional answer?",
		choices: [
			"Accept it. The row matters more than who was in the room.",
			"Decline. You chart what you saw, under your own login, at the time you did it.",
			"Chart the whole treatment at the start of the shift so you cannot fall behind.",
			"Copy the previous treatment’s pressures. This patient is stable."
		],
		answer: 1,
		explain: "The record is a legal account of this treatment. Charting ahead, copying, or letting someone else invent your numbers is falsification even when nobody feels harmed. If you are late, you write a late entry the way policy allows. You do not decorate the flow sheet.",
		closer: "Charting it does not make it true. Doing it does."
	},
	{
		id: "r-chlor-log-1",
		section: "role",
		concept: "documentation",
		stem: "The chlorine test for this shift was not done. The log has a blank. Your shift is ending. What belongs in that blank?",
		choices: [
			"Use yesterday’s result.",
			"Nothing you did not test.",
			"Another technician’s initials. They had been in the water room, so the blank can carry their name.",
			"“Not applicable,” because the patients are already on."
		],
		answer: 1,
		explain: "Water-room logs are part of the treatment record. Inventing a chlorine result hides whether the water was safe. The correct ugly version is: the test did not happen, here is who knows, here is what will happen before more patients are exposed. Do the test or hand the gap to the charge nurse as a gap. A made-up 0.0 is a false record about patient safety.",
		closer: "A skipped log is still a skipped test."
	},
	{
		id: "r-error-1",
		section: "role",
		concept: "disclose-error",
		stem: "You realize twenty minutes in that the dialyzer on the machine is not the one on the prescription. The patient feels fine. What now?",
		choices: [
			"Finish the treatment on this dialyzer. They feel fine, and it is close enough to the one on the prescription.",
			"Tell the nurse now, follow what they say about stopping or continuing, and document the fact.",
			"Change the prescription so it matches the dialyzer you hung.",
			"Ask the patient if finishing on this dialyzer is all right, and continue if they agree."
		],
		answer: 1,
		explain: "A wrong dialyzer is a prescription error. Feeling fine does not measure clearance, reactions, or potassium. You report it when you see it. Rewriting the order to match your setup, or asking the patient to conspire, makes a mistake into misconduct.",
		closer: "Fine is not a lab test."
	},
	{
		id: "r-refusal-1",
		section: "role",
		concept: "refusal",
		stem: "A competent patient says, “No treatment today,” after you have explained what skipping does. They are not confused. What is the next professional step?",
		choices: [
			"Start anyway. They always say this and then tolerate it, and the schedule cannot absorb a refusal.",
			"Stop. Tell the nurse. Document the refusal and the teaching that actually happened. No bargains, no threats.",
			"Tell them they will be discharged for noncompliance if they do not sit down and start this treatment right now.",
			"Document the missed treatment as a machine problem so the absence is not held against the patient."
		],
		answer: 1,
		explain: "A capable patient can refuse. Coercion and a fake chart are not how you love someone into dialysis. The nurse needs to know, the risks need to be real and not theatrical, and the note needs to say what the patient decided."
	},
	{
		id: "r-hipaa-1",
		section: "role",
		concept: "privacy",
		stem: "In the elevator a family member you do not know asks how “the man in chair four” is doing, and uses his full name. What do you say?",
		choices: [
			"A brief clinical update. They knew the chair, so they are involved.",
			"Nothing about the patient.",
			"The weight and the bath.",
			"How treatment is going and what his pressures have been, if you keep your voice down."
		],
		answer: 1,
		explain: "Knowing a name or a chair is not authorization. Treatment details are protected health information. Whispering in an elevator is still a disclosure. Families get information through the process your clinic already has, not through whoever is wearing scrubs. Point them to the nurse and a proper permission."
	},
	{
		id: "r-hipaa-2",
		section: "role",
		concept: "privacy",
		stem: "Which habit actually protects privacy on a routine shift?",
		choices: [
			"Logging out of a screen you walk away from, and saving stories about work for a place with no names attached",
			"A group text to friends that uses initials and the clinic’s name",
			"Calling across the bay with a full name and today’s potassium result so the nurse hears you without walking over",
			"Leaving the flow sheet face-up on the machine while you walk a patient to the scale"
		],
		answer: 0,
		explain: "Privacy is ordinary behavior: locked screens, papers turned over, voices down, no photos, no social posts that a neighbor could decode. Initials plus the clinic are often still identifiable. A shouted potassium is a lab result with an audience."
	},
	{
		id: "r-sbar-1",
		section: "role",
		concept: "sbar",
		stem: "You need the nurse for a pressure of 78/46 at 90 minutes. Which report gives them what they need?",
		choices: [
			"“Come by chair four when you can. He has seemed a little off.”",
			"“Mr. Alvarez, 90 minutes in, pressure 78/46 from 148/80, dizzy, UF is off, he is supine. I need you now.”",
			"“He lives alone, his daughter drives him, and he was admitted in June for fluid. I will get to the blood pressure after that.”",
			"“I am going to cannulate the next chair. His numbers are on the screen if you want them, and he said he feels a little funny.”"
		],
		answer: 1,
		explain: "Situation, a scrap of background, what you found, and what you need. That is the whole point of a tight handoff. “Weird” wastes the walk over. A novel wastes the hypotension. A glove note with no sender is not a report."
	},
	{
		id: "r-precept-1",
		section: "role",
		concept: "precept",
		stem: "You are precepting. It is your orientee’s second day and they want to cannulate a new fistula alone so you can start the next chair. What do you allow?",
		choices: [
			"They go alone. Second day is enough if they watched once.",
			"You stay. New accesses and unsigned skills are not solo work. Your name is on what they do.",
			"They cannulate the new fistula while you start the next patient, and you come back only if they call for help.",
			"Let them do the stick alone. Standing over them will hurt the orientation evaluation you still have to sign."
		],
		answer: 1,
		explain: "A preceptor does not lend a beginner an access. Skills are demonstrated, watched, and signed off. If they are about to do something unsafe, you stop it. An evaluation is not a reason to leave a new fistula with someone who cannot yet own the complication."
	},
	{
		id: "r-qapi-1",
		section: "role",
		concept: "qapi",
		stem: "Your clinic’s quality meeting is discussing a rise in access infections. What is a technician’s part?",
		choices: [
			"Stay on the floor with your chairs. A quality meeting does not change how you set up a chair or tape a needle.",
			"Show up, tell the truth about practice at the chair, and carry the change back to the way you actually set up.",
			"Tell the meeting the rise is from patients not washing their accesses at home.",
			"Sit out the infection review. That number is a nursing metric."
		],
		answer: 1,
		explain: "Technicians are in the QAPI process because they touch the steps infections come from: hubs, sites, supplies, cleaning. The useful contribution is specific and honest. It is not a place to build a story that protects the monthly number."
	},
	{
		id: "r-abuse-1",
		section: "role",
		concept: "abuse-report",
		stem: "A patient has new bruises, flinches when a certain family member helps them into the chair, and quietly says they are afraid to go home. What do you do?",
		choices: [
			"Confront the family member in the lobby.",
			"Tell the nurse now and follow the reporting path.",
			"Wait until you see the family member hurt them. Bruises and a scared comment are not enough to report.",
			"Leave the bruises and the comment out of the chart. That stays private unless the patient asks you to write it."
		],
		answer: 1,
		explain: "You are not the detective and you are not the confrontational hero. You are a mandated reporter’s eyes. The nurse and the clinic’s reporting process take it from a credible concern. Promising “I won’t tell anyone” is a promise you are not allowed to make."
	},
	{
		id: "r-impaired-1",
		section: "role",
		concept: "impairment",
		stem: "You are sick, medicated, and not safe to cannulate. The board is full. What is the professional move?",
		choices: [
			"Work anyway. Leaving makes you disloyal.",
			"Say so before you start, and do not run treatments impaired.",
			"Cannulate only the easy fistulas.",
			"Clock in, take a full assignment, and tell the charge nurse only if a cannulation goes badly."
		],
		answer: 1,
		explain: "Impairment is a patient-safety problem, whether it is illness, medication, or anything else. You step out of tasks you cannot do safely. Covering for a coworker who is unsafe is not loyalty. The charge nurse can reassign. The access cannot."
	},
	{
		id: "r-boundary-1",
		section: "role",
		concept: "boundaries",
		stem: "A patient offers you cash “for taking such good care of me,” and later sends a social-media request. What fits a professional boundary?",
		choices: [
			"Take the cash if it is under a certain amount, and accept the request so they feel supported.",
			"Decline the cash and the social-media connection.",
			"Take the cash and document it as a tip, which dialysis allows.",
			"Accept the request and decline the cash."
		],
		answer: 1,
		explain: "Patients are dependent on the people who needle them. Cash and a social-media friendship exploit that even when the feeling is genuine. Unit food that policy explicitly allows is a different, narrower thing. Your default is no money and no private online access to each other. A thank-you is enough."
	},
	{
		id: "r-interpret-1",
		section: "role",
		concept: "interpreter",
		stem: "You need to explain a refusal and the risks. The patient does not speak your language. Their grandchild is eight and bilingual. What do you use?",
		choices: [
			"Let the grandchild interpret.",
			"A qualified interpreter, the way your clinic provides one.",
			"Use gestures and a few shared words, then chart that the risks of refusal were explained.",
			"Chart the refusal now. The risk review can wait until the next treatment."
		],
		answer: 1,
		explain: "Consent, refusal, and teaching go through a qualified interpreter when you do not share a language. Children should not carry clinical bad news or a treatment decision. Gestures are not informed refusal. If they cannot understand the risk, you do not yet have a refusal you can document as informed."
	},
	{
		id: "r-chain-1",
		section: "role",
		concept: "chain",
		stem: "Total chlorine fails after both carbon tanks. Who needs to know, and what happens to the chairs?",
		choices: [
			"Patients already on can finish, and the rest of the shift can start.",
			"The charge nurse and biomed, now. Treatments stop until that water passes.",
			"Call biomed and keep every chair running until they arrive. The charge nurse does not take water-room calls.",
			"Keep using the water, and tell the charge nurse after the last patient is off that the chlorine test failed."
		],
		answer: 1,
		explain: "Failed total chlorine after the carbon system is a stop. The charge nurse owns the floor. Biomed owns the tanks. There is no patient waiver for chloramine. Document what you tested, who you told, and when the water was taken out of service."
	},
	{
		id: "r-unsafe-machine-1",
		section: "role",
		concept: "chain",
		stem: "A machine failed its alarm test. The next shift texts “just run it, we’re short.” What do you leave them?",
		choices: [
			"An unlabeled machine for the next shift.",
			"A tagged-out machine and a person who already knows.",
			"A note that says the test was skipped because the night was busy.",
			"The machine left in service, with a text that the alarm test failed but they should run it and watch it closely."
		],
		answer: 1,
		explain: "Taking a machine out of service means it stays out until it is repaired and retested. You tag it and you tell the charge nurse and biomed. A text from a short-staffed friend is not a biomedical clearance. Short staffing does not resurrect a failed safety test.",
		closer: "Short-staffed is a staffing problem. It is not a new alarm test."
	},
	{
		id: "r-dignity-1",
		section: "role",
		concept: "dignity",
		stem: "You need to examine an access that sits high on the thigh. The bay is busy. What still has to be true?",
		choices: [
			"Check the access with the thigh uncovered while you and a coworker discuss another patient’s labs.",
			"You explain what you are doing, cover everything you do not need, and keep the conversation clinical.",
			"Check the thigh access in the open bay while you chat with the patient in the next chair about how the shift is going.",
			"Ask whether the access feels normal and leave the thigh covered."
		],
		answer: 1,
		explain: "Privacy and an actual assessment are both in the job. You tell the patient what you are about to do, expose only the access, and you do not turn their body into bay conversation. Skipping the look is not respectful. It is incomplete. Speed is not a substitute for privacy."
	},
	{
		id: "r-competence-1",
		section: "role",
		concept: "competence",
		stem: "You are assigned a buttonhole cannulation. You were never trained and you have not been signed off. Refusing the stick will slow the clinic down. What is the competent choice?",
		choices: [
			"Try it. You are signed off on rope-ladder fistulas, and buttonhole is just those same two sites.",
			"Say you are not signed off and let a competent person do it or teach it.",
			"Do it this once and get signed off afterward if it goes well.",
			"Have the patient place the needles while you set up the machine, even though they are not trained to self-cannulate."
		],
		answer: 1,
		explain: "You do not practice an unsigned skill on a live access because the board is full. Buttonhole has its own tract, blunt needles, and infection risk. Asking for the person who has the skill is the job. Heroics that happen to succeed are still out of bounds. That is not insubordination."
	},
	{
		id: "r-angry-1",
		section: "role",
		concept: "communication",
		stem: "A patient is angry about the wait and starts insulting you. They are not threatening anyone. What belongs in your response and in the chart?",
		choices: [
			"Raise your voice until they lower theirs, and chart that the patient was abusive and staff were not at fault.",
			"Stay factual, get the nurse if it continues, and chart what was said and what you did.",
			"Shorten their treatment as a consequence.",
			"Describe the insults by name where nearby patients can hear, and chart only that the patient had an attitude."
		],
		answer: 1,
		explain: "You can be direct without a fight. The nurse handles escalation. The note says what was said and what you did, not who you have decided they are. Punishing someone with a shorter treatment, or recruiting the bay, is not a de-escalation plan."
	},
	{
		id: "r-teach-1",
		section: "role",
		concept: "teach-back",
		stem: "You finish the fluid teaching. The patient nods, then says they have no idea what counts as fluid. What do you do?",
		choices: [
			"Chart that they understood, because they nodded.",
			"End it and tell them to look it up at home.",
			"Say it in plain language, ask them to explain it back, and bring the nurse or dietitian in for the parts that are theirs.",
			"Change their daily fluid limit to a round number they can remember, and chart the new limit as if that teaching created it."
		],
		answer: 2,
		explain: "A nod is not understanding. Teach-back is hearing the idea in their words. You can repeat the approved teaching. You cannot rewrite the allowance to make the conversation shorter.",
		closer: "Understanding is what they can say back."
	},
	{
		id: "r-nearmiss-1",
		section: "role",
		concept: "near-miss",
		stem: "You catch the wrong patient’s concentrate before it is spiked. Nothing was given. What is the professional move?",
		choices: [
			"Put the right jug up and continue. The wrong one never reached the patient.",
			"Report the near miss the way the unit tracks safety events, so the mix-up can be fixed.",
			"Mark the first bath check as passed and continue with the right jug.",
			"Hang the right concentrate and tell the tech beside you. A report is for a bath that reached the patient."
		],
		answer: 1,
		explain: "A near miss is how a wrong bath gets prevented the next time, if someone records what almost happened. You do not invent a treatment error that did not occur, and you do not pin it on the person in the chair.",
		closer: "Caught in time still belongs in the safety process."
	},
	{
		id: "r-escalate-1",
		section: "role",
		concept: "re-escalation",
		stem: "You already told the assigned nurse about a worrying finding. The patient is worse, and nobody has come back. What is your responsibility?",
		choices: [
			"Stay at the chair and wait. The assigned nurse already has the report.",
			"Shorten the remaining time yourself so the low pressure stops, and do not call anyone else until that nurse returns.",
			"Hold the rest of it for the next shift’s report.",
			"Escalate now, through the charge nurse or the emergency path, and stay with the patient."
		],
		answer: 3,
		explain: "One report does not retire you. If the patient is deteriorating and the first call did not produce an assessment, you go up the chain or call the emergency response. You still do not rewrite the prescription to make the point.",
		closer: "Worse than before means the report is not finished."
	},
	{
		id: "r-social-1",
		section: "role",
		concept: "transport-barrier",
		stem: "A patient missed treatment because they could not pay for a ride, and they expect to miss the next one too. What do you do?",
		choices: [
			"Tell them missed rides get people discharged for noncompliance.",
			"Offer to cut them back to twice a week so the rides are cheaper, and chart the new schedule as their request.",
			"Tell the nurse and get the social worker or the care team on the transportation barrier.",
			"Tell them it is fine to wait until a ride is easier to get, and do not involve the nurse or the social worker."
		],
		answer: 2,
		explain: "A ride they cannot afford is a reason treatments get missed, and it is often solvable. You pass it to the nurse and the social worker without a lecture. You do not shrink the prescription or threaten the chair.",
		closer: "Name the barrier. Do not rename the person."
	}
];
var technicalQuestions = [
	{
		id: "t-ind-1",
		section: "technical",
		concept: "independent-meter",
		stem: "The machine’s conductivity is in range. Your independent meter does not agree. The patient is waiting. What do you do?",
		choices: [
			"Trust the machine. A handheld meter often sits a little off the display.",
			"Do not start. Tag the machine, tell the nurse and biomed, and use a machine that passes both checks.",
			"Recalibrate the handheld meter until it matches the machine, then start the treatment.",
			"Start, then recheck the meter halfway through."
		],
		answer: 1,
		explain: "The independent conductivity and pH check exists because the machine can be wrong about its own bath. If the meter and the machine disagree, you do not compromise. That machine stays empty until someone qualified says why.",
		closer: "A waiting patient is not a reason to skip the meter."
	},
	{
		id: "t-ph-1",
		section: "technical",
		concept: "ph",
		stem: "Independent pH is 6.2. Conductivity is inside the machine’s window. What does that mean for starting treatment?",
		choices: [
			"Start. Conductivity is in range, so this low pH will not hemolyze blood even if bicarbonate is low.",
			"Do not start. A low pH means the bath is too acid, and an acid bath can hemolyze blood.",
			"Turn the bicarbonate adjustment up until the independent pH rises, then start without repeating the meter check.",
			"pH 6.2 is still inside the limit. The bath is acceptable down to 6.0, and conductivity in range means you can start."
		],
		answer: 1,
		explain: "Dialysate pH has its own acceptable range, commonly about 6.9 to 7.6. Conductivity can look fine while bicarbonate is not proportioning and the bath is acid. An acid bath is a hemolysis risk, so treatment does not start.",
		closer: "Two different tests exist because they catch two different failures."
	},
	{
		id: "t-ph-2",
		section: "technical",
		concept: "ph",
		stem: "Which pair has to be confirmed with an independent device before you connect a patient?",
		choices: [
			"Dialysate conductivity and pH",
			"The machine’s conductivity display and the prescribed blood-pump speed",
			"Arterial pressure and venous pressure, before there is any blood in the line",
			"Dialysate temperature and the prescribed run time"
		],
		answer: 0,
		explain: "Before each treatment the bath is checked with a meter that is not the machine: conductivity and pH. Venous pressure means nothing until the circuit is filled and running. Blood-pump speed is set to the order. It is not a safety assay."
	},
	{
		id: "t-cl-1",
		section: "technical",
		concept: "chlorine",
		stem: "Where do you test total chlorine, and what do you do if it is above 0.1 mg/L?",
		choices: [
			"Test tap water before the carbon tanks. If chlorine is high, keep treating and order carbon.",
			"Test after the first tank. If the second tank also fails, stop treatment.",
			"Test the product water after the second carbon tank once a month. Above 0.1 mg/L is logged, and patients stay on treatment.",
			"Test free chlorine after the first tank. A negative free-chlorine result means total chlorine is also at or below 0.1 mg/L."
		],
		answer: 1,
		explain: "Test total chlorine after the first carbon tank and before the second, every patient shift. The limit is 0.1 mg/L. A fail on the first tank sends you to the second tank. A fail on the second tank stops dialysis. Chloramine hemolyzes red cells. A free-chlorine-only test misses it.",
		closer: "Chloramine does not respect the schedule."
	},
	{
		id: "t-cl-2",
		section: "technical",
		concept: "chlorine",
		stem: "Carbon tanks in the water room are mainly there to remove which contaminant?",
		choices: [
			"Calcium and magnesium",
			"Chlorine and chloramine",
			"Bacteria, the contaminant an ultraviolet lamp is meant to kill",
			"Endotoxin, the contaminant an ultrafilter is meant to hold back"
		],
		answer: 1,
		explain: "Granular activated carbon adsorbs chlorine and chloramine. It does not soften water. Hardness is the softener’s job. Ultraviolet light and endotoxin filters are different steps, later in a typical chain."
	},
	{
		id: "t-soft-1",
		section: "technical",
		concept: "softener",
		stem: "The water softener fails and hardness breaks through. What is the immediate equipment problem?",
		choices: [
			"Chlorine removal fails, because the softener is what takes out chloramine before the water reaches the RO.",
			"Calcium and magnesium scale the RO membrane and can throw off later dialysate quality.",
			"Hardness left in the feed is rejected by the RO, so breakthrough is a softener note and the membrane does not need a check today.",
			"Nothing that has to stop today’s treatments. Log the breakthrough and regenerate the softener on the next night shift."
		],
		answer: 1,
		explain: "A softener exchanges calcium and magnesium for sodium. If it exhausts, hard water scales the reverse-osmosis membrane and ruins performance. It is not the chlorine step. You test hardness after the softener and you do not ignore breakthrough."
	},
	{
		id: "t-order-1",
		section: "technical",
		concept: "water-order",
		stem: "Which order matches a typical pretreatment chain, from the tap toward the product water?",
		choices: [
			"RO, then carbon, then the softener, then a 5-micron sediment filter",
			"Sediment filtration, softener, carbon tanks, then reverse osmosis",
			"Sediment filtration, softener, reverse osmosis, then the carbon tanks",
			"Softener, carbon tanks, sediment filtration, then reverse osmosis"
		],
		answer: 1,
		explain: "Big debris comes out first, then hardness, then chlorine and chloramine, then the RO sees water that will not scale it or destroy the membrane with oxidant. Carbon before RO also protects the membrane from chlorine. Ultraviolet and deionization do not replace those steps."
	},
	{
		id: "t-ro-1",
		section: "technical",
		concept: "ro",
		stem: "Percent rejection on the RO has been falling all week. Product-water conductivity is creeping up. What does that mean?",
		choices: [
			"Falling rejection means the membrane is holding more ions back. The rising product conductivity is meter drift and can wait for the next log review.",
			"The membrane is letting more dissolved solids through.",
			"The carbon is spent. A backwash brings rejection back.",
			"The softener was just regenerated. A higher product conductivity after regeneration is expected and can be ignored."
		],
		answer: 1,
		explain: "Percent rejection compares feed water to product water. Falling rejection and rising product conductivity mean the RO is no longer holding ions back the way it should. That is a biomed and charge-nurse problem before patients are exposed to it. Report it."
	},
	{
		id: "t-di-1",
		section: "technical",
		concept: "di",
		stem: "A deionization polisher is in the loop. Which statement is the dangerous one to get wrong?",
		choices: [
			"An exhausted DI tank can dump the ions it captured back into the water. The resistivity alarm has to be working.",
			"DI replaces carbon tanks for chloramine removal.",
			"DI kills bacteria and removes endotoxin, so cultures can stop.",
			"A DI tank that was installed this year cannot exhaust yet, so a falling resistivity can wait."
		],
		answer: 0,
		explain: "Deionization polishes ions. When the resin is exhausted it can release what it was holding. That is why resistivity is monitored and alarmed. DI is not the chlorine step, and it does not make water microbiologically safe by itself.",
		closer: "A quiet meter with the plug pulled is not a normal reading."
	},
	{
		id: "t-uv-1",
		section: "technical",
		concept: "uv",
		stem: "What does an ultraviolet lamp in the water system actually do?",
		choices: [
			"It kills many bacteria at that point.",
			"It removes chlorine and chloramine more completely than the carbon tanks do.",
			"It takes out calcium and magnesium, so the softener can be left in bypass.",
			"It replaces monthly water cultures and endotoxin tests."
		],
		answer: 0,
		explain: "UV damages bacteria so they cannot reproduce. Dead organisms still shed endotoxin, so UV is an adjunct, not a purification miracle. The sleeve has to be clean and the lamp has to be inside its hour limit. Cultures and endotoxin tests still happen."
	},
	{
		id: "t-lim-1",
		section: "technical",
		concept: "water-limits",
		stem: "A water culture is above the current ISO action level of 50 CFU/mL and under the ISO maximum of 100 CFU/mL. What is an action level for?",
		choices: [
			"It means the laboratory repeats the test. The clinic does not disinfect unless that repeat also crosses the maximum.",
			"No intervention is required yet. The action level means watch the trend, and the maximum is when you must act.",
			"It is the point where you already intervene, before the count reaches the maximum.",
			"It is only an endotoxin cutoff, so a bacteria count between the limits needs no action."
		],
		answer: 2,
		explain: "Current ISO dialysis-water numbers use an action level of 50 CFU/mL and a maximum of 100 CFU/mL. Endotoxin is tighter: action 0.125 EU/mL, maximum 0.25 EU/mL. CMS still enforces the older AAMI ceiling as the legal floor, and that ceiling is looser: 200 CFU/mL and 2 EU/mL. Action level means you intervene now: retest, disinfect, and find the cause before the count is allowed to reach the maximum."
	},
	{
		id: "t-bypass-1",
		section: "technical",
		concept: "conductivity-alarm",
		stem: "The conductivity alarm is on and the machine has gone into bypass. What is the right next move?",
		choices: [
			"Reset the conductivity alarm and take the machine out of bypass to save the clock.",
			"Leave the alarm and the bypass alone until conductivity is back in range.",
			"Confirm the acid jug is the ordered potassium, then clear the alarm and take the machine out of bypass before conductivity is read again.",
			"Take the machine out of bypass and turn the ultrafiltration rate down. A conductivity alarm means fluid removal is ahead of the ordered goal."
		],
		answer: 1,
		explain: "Bypass keeps an out-of-range bath away from the dialyzer. Blood can keep moving, but the patient is not being dialyzed correctly, and the alarm is telling you the proportioning failed. Check the jugs, the wands, and the connections. Overriding it exposes blood to a bad bath.",
		closer: "The alarm is not a suggestion."
	},
	{
		id: "t-temp-1",
		section: "technical",
		concept: "temperature",
		stem: "The dialysate temperature alarm trips high and the machine bypasses. Why is that alarm worth respecting?",
		choices: [
			"The patient feels cold, so a high temperature alarm in the low 40s is only a comfort limit.",
			"Overheated dialysate hemolyzes blood, so that bypass stays on until the cause is found.",
			"Temperature does not hemolyze red cells. Hemolysis is a hypotonic-bath problem, so reset the alarm and keep running if conductivity is in range.",
			"Treat the high-temperature alarm as a high-conductivity alarm. Check the jugs, and take the machine out of bypass if conductivity is in range."
		],
		answer: 1,
		explain: "Dialysate is usually set around 35 to 37°C. Temperatures up around the low 40s damage red cells. The machine should divert that bath. You find the cause. You do not defeat the bypass because the patient feels cold."
	},
	{
		id: "t-airdet-1",
		section: "technical",
		concept: "air-detector",
		stem: "The air detector alarms and clamps the venous line. You do not see an obvious bubble. What is acceptable?",
		choices: [
			"Reset the alarm and keep going. A chamber with no visible bubble means the detector is wrong and the circuit is safe.",
			"Stop, find the air or the cause, and only continue if the circuit is clear and the detector is working.",
			"Restart the blood pump after one reset. If the chamber looks full, a repeat alarm can be watched from the chair and biomed can check the detector after rinseback.",
			"Tap the venous chamber, reset the alarm, and restart the blood pump."
		],
		answer: 1,
		explain: "The air detector and venous clamp are there because air embolism kills. A repeat nuisance alarm is a machine problem, which means the machine comes out of service. It does not mean the detector gets disabled. Look at the chamber, the connections, and the patient. If air may have reached the patient, treat it as an air embolism."
	},
	{
		id: "t-art-1",
		section: "technical",
		concept: "arterial-pressure",
		stem: "Arterial pressure is becoming sharply more negative. The patient looks uncomfortable. What is the useful first check?",
		choices: [
			"Look at the arterial needle, kinks, and the access, and lower the blood flow if the access cannot support it.",
			"Raise the blood flow so the ordered clearance stays on schedule, and tell the patient the arterial pressure will settle.",
			"Leave it. Pre-pump arterial pressure should read near positive 250 mmHg, like venous pressure after the dialyzer.",
			"Check the venous needle and the venous chamber first. A more negative arterial pressure starts as resistance on the way back to the patient."
		],
		answer: 0,
		explain: "A more negative arterial pressure means the pump is sucking against resistance: a poorly placed needle, a kink, a hypotensive patient, a stenosed inflow, or a blood flow the access cannot feed. Drop the blood flow, fix what you can see, and tell the nurse. Do not outrun the access."
	},
	{
		id: "t-ven-1",
		section: "technical",
		concept: "venous-pressure",
		stem: "Venous pressure has been climbing for twenty minutes. The access is visible and still needled. Which causes belong on the list?",
		choices: [
			"A kink in the venous line, a clot in the chamber or dialyzer",
			"An arterial needle against the wall, or a pre-pump pressure that is more negative than it was at the start",
			"A lower blood flow, with the venous needle still patent and the venous chamber clear",
			"A heparin dose above the order, taken as the reason the venous pressure is high"
		],
		answer: 0,
		explain: "High venous pressure is resistance on the way back to the patient. Kinks, clamps, clots, needle position, infiltration, and venous stenosis all do it. Walk the line with your eyes. An empty acid jug is a bath problem. Extra heparin does not raise venous pressure."
	},
	{
		id: "t-tmp-1",
		section: "technical",
		concept: "tmp",
		stem: "Transmembrane pressure is climbing and the blood in the dialyzer is dark. What is the likely circuit problem?",
		choices: [
			"The dialyzer is clotting, which is why the pressure across it is climbing.",
			"Rising TMP means clearance is better, so the heparin can stay as ordered.",
			"The ultrafiltration is behind the goal. Raise the UF rate so the higher TMP clears the dark blood from the dialyzer.",
			"Venous pressure has fallen, so the TMP number climbs on the formula. Raise the blood flow until the venous pressure catches up."
		],
		answer: 0,
		explain: "TMP is the pressure pushing fluid across the membrane. It also rises when fibers clog with clot. Dark blood plus a rising TMP is clotting until proven otherwise. A saline rinse lets you see it. The nurse decides about heparin. A clotted circuit is not power-rinsed into a vein."
	},
	{
		id: "t-diff-1",
		section: "technical",
		concept: "diffusion-uf",
		stem: "Which statement separates the two main jobs of the dialyzer?",
		choices: [
			"Diffusion moves dissolved wastes down a concentration gradient. Ultrafiltration removes fluid by pressure across the membrane.",
			"Ultrafiltration removes potassium. Diffusion removes only water.",
			"Osmosis is how the machine pulls off several liters. A pressure gradient across the membrane does not move fluid or waste.",
			"Diffusion removes the dissolved wastes and the fluid together. The pressure across the membrane is only the TMP alarm limit, not the force that pulls fluid off."
		],
		answer: 0,
		explain: "Urea, creatinine, and potassium diffuse from blood toward dialysate because the bath is mixed to keep that gradient. Fluid is pulled by transmembrane pressure, which is ultrafiltration. Osmosis is not how the machine pulls off liters. The blood pump has to be running for either job."
	},
	{
		id: "t-counter-1",
		section: "technical",
		concept: "countercurrent",
		stem: "Why is dialysate run countercurrent to blood?",
		choices: [
			"So both streams run the same way, and that holds the gradient",
			"Opposite flow keeps a concentration gradient along the fibers",
			"Clearance stays the same if blood and dialysate run the same way, because direction does not change the gradient",
			"It keeps dialysate pressure above the blood-side pressure, which is what allows diffusion"
		],
		answer: 1,
		explain: "When dialysate and blood move in opposite directions, blood keeps meeting fresher dialysate. That preserves the gradient diffusion needs. Same-direction flow wastes part of the membrane. It has nothing to do with the carbon tanks."
	},
	{
		id: "t-prime-1",
		section: "technical",
		concept: "prime",
		stem: "What is the prime actually for, before a patient is connected?",
		choices: [
			"To fill the circuit with saline, clear air, and rinse residual sterilant.",
			"To confirm acid and bicarbonate proportioning before the bath checks.",
			"To give the patient that saline and see if the volume is tolerated.",
			"To fill the lines and connect, even with air in the dialyzer header."
		],
		answer: 0,
		explain: "Priming fills the blood side, pushes out air, and flushes leftover disinfectant from some dialyzers. You recirculate until the circuit is clear and the bath checks pass. Residual-sterilant tests have to be negative when your process requires them. The prime is not a stealth fluid bolus. A foamy dialyzer is not ready."
	},
	{
		id: "t-resid-1",
		section: "technical",
		concept: "residual",
		stem: "After chemical disinfection the residual test on a machine is still positive. What now?",
		choices: [
			"The rinse was enough.",
			"Keep rinsing and retest.",
			"Rinse for one more minute, document the positive result, and connect if a second test would make the start late.",
			"Switch the machine to dialyze so fresh dialysate dilutes the residual, then connect without a repeat test."
		],
		answer: 1,
		explain: "Peracetic acid, bleach, and formaldehyde leftovers injure blood. A positive residual means more rinse and another test. There is no “close enough.” The patient is not a final rinse. Do not put a patient on a machine with residual disinfectant.",
		closer: "Hope is not a disinfectant test."
	},
	{
		id: "t-conc-1",
		section: "technical",
		concept: "concentrates",
		stem: "Acid concentrate and bicarbonate got swapped on the wands. The machine alarms. Why is “they are both just salt” a bad theory?",
		choices: [
			"It is not a bad theory. Either jug can go on either wand.",
			"Acid and bicarbonate are proportioned differently and carry different solutes.",
			"Potassium is in the bicarbonate jug, so the swap only changes which wand delivers the buffer.",
			"The alarm only means a wand is loose. Crossed concentrates still make the ordered bath when conductivity is nearly in range."
		],
		answer: 1,
		explain: "Potassium, calcium, magnesium, and acid live in the acid concentrate. Bicarbonate is the buffer. The machine meters them in different ratios. Crossed wands should alarm. Believe the alarm, rehang the right jugs, and recheck pH and conductivity before anyone is connected."
	},
	{
		id: "t-kjug-1",
		section: "technical",
		concept: "concentrates",
		stem: "Where is the prescribed potassium, and who is allowed to change it?",
		choices: [
			"It is in the acid concentrate, and it changes only with an order.",
			"It is in the bicarbonate jug. Lower it if the patient cramps.",
			"It is set on the machine’s sodium variation screen. The acid-jug number is the calcium, and the technician can lower it if the patient cramps.",
			"It follows the blood-pump speed. The nurse lowers a high potassium by raising the blood-flow order, not by changing jugs."
		],
		answer: 0,
		explain: "Dialysate potassium comes from the acid jug: 0K, 1K, 2K, 3K, and so on. The order picks it. Symptoms may be a reason to call the nurse. They are not a reason to freelance a different jug."
	},
	{
		id: "t-occl-1",
		section: "technical",
		concept: "occlusion",
		stem: "A blood-pump segment is under-occluded. What can that do?",
		choices: [
			"Deliver less blood than the set rate, with backflow and a clearance you only think you achieved",
			"Hemolyze red cells while the displayed flow still equals delivered flow",
			"Show the set blood flow and the ordered clearance, because the pump already corrects stroke volume when the segment is loose",
			"Nothing you have to correct before connecting. The displayed blood flow is the delivered rate, and a loose segment only shortens tubing life"
		],
		answer: 0,
		explain: "The rollers have to squeeze the segment enough to move a known stroke volume. Too loose and the real blood flow is lower than the display, and blood can slip backward. Too tight and you hemolyze. Set occlusion the way the machine’s procedure says, especially after a new segment."
	},
	{
		id: "t-alarmtest-1",
		section: "technical",
		concept: "alarm-test",
		stem: "The automated alarm test fails before the patient is brought to the chair. What is the machine’s status?",
		choices: [
			"Usable if you stay at the chair and watch the venous pressure yourself.",
			"Out of service. Tag it, tell biomed and the charge nurse, and do not put a patient on it.",
			"Usable if you stay at the machine and chart that the alarm test did not pass.",
			"Usable when conductivity and pH are in range, because the alarm test only repeats them."
		],
		answer: 1,
		explain: "The pre-treatment test is how you know the air clamp, pressure holding, and other safeties work today. A failed test is a down machine. Watching harder is not a safety system.",
		closer: "“I’ll keep an eye on it” is not an alarm test."
	},
	{
		id: "t-power-1",
		section: "technical",
		concept: "power-failure",
		stem: "The power fails. The blood pump stops. Your machine has a hand crank. What is the technician’s job?",
		choices: [
			"Leave the blood pump stopped and the lines clamped until power returns. Hand-cranking is a biomed task, and a short outage will not clot the circuit.",
			"Know where the crank is and use it per policy to keep blood moving and return it if the outage holds.",
			"Open the clamps and return the blood by gravity, even if a chamber has air.",
			"Clamp both lines and pull the needles so the access is protected, then discard the blood left in the circuit once power is back."
		],
		answer: 1,
		explain: "A stopped circuit clots, and a careless return introduces air. The hand crank is the manual blood pump. You should be able to find it before the lights go out. Follow the return steps, keep air out, and stay in touch with the nurse about whether treatment is over."
	},
	{
		id: "t-dfr-1",
		section: "technical",
		concept: "flows",
		stem: "The prescription blood flow is 400 mL/min and the dialysate flow is 600 mL/min. A coworker drops the dialysate flow to 200 to “save concentrate,” without an order. What is wrong with that?",
		choices: [
			"Nothing. Dialysate flow does not affect clearance, so the cut saves concentrate.",
			"Clearance falls when dialysate flow is cut far below what the order and the blood flow expect.",
			"Fluid removal stays on the ordered goal, and that is the only outcome a lower dialysate flow changes. Solute clearance does not.",
			"Potassium comes off faster at a lower dialysate flow, so 200 mL/min is safer than 600 when the serum potassium is high."
		],
		answer: 1,
		explain: "Dialysate flow is part of the delivered treatment. Running it far below the order, or far below blood flow, shrinks the gradient and the clearance. You do not economize a prescription at the flow meter."
	},
	{
		id: "t-recirc-1",
		section: "technical",
		concept: "recirculation",
		stem: "Which technical setup produces recirculation even if the access itself is healthy?",
		choices: [
			"Arterial and venous lines attached to the wrong needles",
			"Countercurrent dialysate at the prescribed flow",
			"A verified 2K bath with a normal pH",
			"Needles far apart, arterial nearer the anastomosis"
		],
		answer: 0,
		explain: "Line reversal makes the dialyzer clean a small loop of blood over and over. Stenosis and needles placed too close do it too. Correct direction, correct connections, and enough distance between needles are the prevention."
	},
	{
		id: "t-empty-1",
		section: "technical",
		concept: "empty-jug",
		stem: "Mid-treatment the bicarbonate jug runs dry and conductivity alarms. What should already be true about how you respond?",
		choices: [
			"Reset the conductivity alarm and take the machine out of bypass. Treated water already in the line is close enough to finish the treatment.",
			"Let the machine stay in bypass, hang the correct bicarbonate, and recheck the bath before you trust it again.",
			"Put the acid wand in the bicarbonate jug, finish the treatment, and recheck conductivity only at rinseback.",
			"Hang a new bicarbonate jug and take the machine out of bypass as soon as the wand is in, before conductivity and pH are checked again."
		],
		answer: 1,
		explain: "An empty bicarbonate container is a proportioning failure. Bypass is the machine protecting the patient. Replace the right jug, confirm conductivity and pH, and do not defeat the alarm to keep a number moving. The patient is not dialyzed on straight treated water."
	},
	{
		id: "t-waterout-1",
		section: "technical",
		concept: "water-outage",
		stem: "Incoming water pressure fails and the machines cannot make dialysate. What is the priority?",
		choices: [
			"Reset the conductivity alarms and keep the treatment clocks running. Dialysate already in the lines will hold until incoming pressure returns.",
			"Tell the charge nurse and biomed, stop making dialysate, and return blood if the outage will outlast the treatment.",
			"Rinse back only the patients whose bath alarm is already on, and leave the others at a lower dialysate flow so the water still in the loop lasts.",
			"Finish the treatments already running. Pressure usually returns before the clocks end."
		],
		answer: 1,
		explain: "No proper water means no proper dialysate. You do not improvise a bath and you do not override bath alarms. The charge nurse and biomed own the outage. Patients get their blood back safely if treatment cannot continue."
	},
	{
		id: "t-reuse-1",
		section: "technical",
		concept: "reprocessed-dialyzer",
		stem: "A reprocessed dialyzer is in the setup. What has to be true before the patient is connected?",
		choices: [
			"A capped dialyzer off the reuse shelf is fine if the header looks clean.",
			"It is labeled for this patient, and the germicide residual test is negative.",
			"A reprocessed dialyzer does not need a residual test when it has been rinsed until the fluid coming out looks clear.",
			"A dialyzer labeled for someone else can be used if it is the same model and that patient’s last residual test was negative."
		],
		answer: 1,
		explain: "A reprocessed dialyzer belongs to one patient. The name on the label has to match, and the residual-disinfectant test has to be negative before that blood path is used. A fail means you do not connect them. Someone else’s dialyzer is never the backup."
	},
	{
		id: "t-reuse-2",
		section: "technical",
		concept: "reprocessed-dialyzer",
		stem: "The residual germicide test on a reprocessed dialyzer is positive. What is the acceptable next step?",
		choices: [
			"Do not use it. Rinse and retest per procedure, or set up a different dialyzer.",
			"Rinse it once more by hand and connect. A slow blood pump for the first fifteen minutes is enough to dilute a faint residual before it matters.",
			"Accept a faint positive. The strip runs high on a later reuse.",
			"Treat the saline prime as the extra rinse and connect. Repeat the residual test only if the positive line is very dark."
		],
		answer: 0,
		explain: "A positive residual test means disinfectant is still in the dialyzer. That blood path stays off the patient. The usual recovery is a further rinse and a repeat test, or a different dialyzer. Diluting it with the patient’s blood is not a rinse."
	},
	{
		id: "t-mix-1",
		section: "technical",
		concept: "mix-concentrate",
		stem: "You are mixing bicarbonate for the day. Which practice is acceptable?",
		choices: [
			"Estimate the powder by eye and pour yesterday’s leftover into the fresh jug.",
			"Follow the label ratio, date the jug, and do not top an old mix off with a new one.",
			"Mix acid and bicarbonate in the same jug so there is only one concentrate to hang.",
			"If the jug looks full, the ratio is close enough."
		],
		answer: 1,
		explain: "Concentrate is mixed to the manufacturer’s ratio, not by eye. Acid and bicarbonate stay separate. An old jug is not stretched by pouring it into a fresh mix. The jug gets a date, and the bath is still checked with conductivity and pH before anyone is connected."
	},
	{
		id: "t-mix-2",
		section: "technical",
		concept: "mix-concentrate",
		stem: "Both jugs are low. A coworker wants to combine acid and bicarbonate into one container for the trip back. Why not?",
		choices: [
			"They are mixed and hung separately. One jug cannot hold both.",
			"They can share one jug if you label it bicarbonate.",
			"They only need separate jugs when you mix a full batch. What is left of each can be combined for one treatment.",
			"Putting them in one jug is how you handle two low containers. The proportioning pump separates the mixture later."
		],
		answer: 0,
		explain: "Acid concentrate and bicarbonate are proportioned by the machine from separate jugs. Pre-mixing them in a bucket is not a dialysate, and it is not a shortcut the label allows. Each is mixed, labeled, and hung on its own."
	},
	{
		id: "t-cx-1",
		section: "technical",
		concept: "fluid-cultures",
		stem: "Which statement about water and dialysate cultures is right?",
		choices: [
			"Only incoming city water is cultured. Dialysate is sterile once it has gone through the heater and the ultrafilter.",
			"Cultures are optional once chlorine reads negative.",
			"Water and dialysate are both cultured on a schedule.",
			"A result over the limit is saved for the next quarterly review. Patients who are already on treatment are not affected."
		],
		answer: 2,
		explain: "Dialysis water and dialysate are sampled on the unit’s schedule, commonly at least monthly. Dialysate is not sterile. Bacteria and endotoxin results are compared with the action level and the maximum, and a bad result is a reason to disinfect and retest, not a note for next year."
	},
	{
		id: "t-cx-2",
		section: "technical",
		concept: "fluid-cultures",
		stem: "A dialysate culture comes back over the action level. The machine has been running all week. What is the response?",
		choices: [
			"Intervene now. Find the source, disinfect, and retest. Do not wait for the next routine draw.",
			"Nothing, until the count also exceeds the maximum allowable level.",
			"Repeat the chlorine test before you change anything. A passing chlorine result means this culture does not alter the water room or the machine.",
			"Draw it again at the next monthly culture. A single result over the action level is recorded as a likely laboratory error."
		],
		answer: 0,
		explain: "An action level is the point where you already intervene: retest, disinfect, and look for the cause. Waiting for the maximum, or for next month’s calendar, is how a loop stays dirty. One machine’s dialysate does not get a free pass because the chlorine reading was fine."
	},
	{
		id: "t-dlim-1",
		section: "technical",
		concept: "dialysate-limits",
		stem: "A dialysate culture is 80 CFU/mL. The current ISO action level is 50 and the maximum is 100. What does 80 mean?",
		choices: [
			"Nothing. Dialysate is sterile, so colonies on the culture are a contaminated sample and can be ignored.",
			"Above the action level and still under the maximum. Intervene now: find the source, disinfect, and retest.",
			"Over the maximum. The 50 CFU/mL action level is the highest bacteria count dialysate is allowed to reach.",
			"Acceptable. Only water cultures have numeric limits. Dialysate does not."
		],
		answer: 1,
		explain: "Bacteria limits for standard dialysate match dialysis water: act at 50 CFU/mL, maximum 100. Endotoxin does not match. For dialysate the action level is 0.25 EU/mL and the maximum is under 0.5. Water is tighter, at 0.125 and 0.25. Dialysate is not sterile. Eighty CFU/mL is already past the action level."
	},
	{
		id: "t-dlim-2",
		section: "technical",
		concept: "dialysate-limits",
		stem: "Where does a dialysate culture sample come from, and what result are you comparing it with?",
		choices: [
			"From the RO product-water sample port, compared with drinking-water colony limits rather than the dialysate limits.",
			"From the dialysate line at the machine, compared with the action level and the maximum, not with a sterile standard.",
			"From the acid concentrate jug only. Bicarbonate is too alkaline to grow bacteria.",
			"From the arterial bloodline, compared with a blood-culture standard that calls for no growth."
		],
		answer: 1,
		explain: "The sample is dialysate, taken where the procedure names, usually the Hansen connectors or the dialysate port. Compare the bacteria count and the endotoxin level with the dialysate limits. A zero is not required. A result over the action level is the point where you act."
	},
	{
		id: "t-xpdr-1",
		section: "technical",
		concept: "transducer-protector",
		stem: "The external venous-pressure transducer protector is wet with blood. What do you do?",
		choices: [
			"Blot it and leave it for the next patient on this machine.",
			"Remove the wet protector and leave the machine’s pressure port open so the venous reading does not stop updating.",
			"Replace it now and look at the machine side. Take the machine out of service only if that side shows contamination.",
			"Leave the wet protector in place until rinseback. It is still transmitting pressure, so changing it can wait."
		],
		answer: 2,
		explain: "A wet external protector is replaced right away, then the side facing the machine is inspected. Fluid on that side means qualified staff open the machine and check the internal line and the sensor. The machine comes out of service only if that inspection finds contamination, not merely because the outer filter got wet.",
		closer: "A soaked filter is no longer a filter."
	},
	{
		id: "t-vnd-1",
		section: "technical",
		concept: "venous-dislodgement",
		stem: "Why can a venous needle come out without the venous-pressure alarm always firing?",
		choices: [
			"Because the cuff shares that channel, and the alarm pauses while it inflates.",
			"Because the pressure after the needle comes out can still sit inside the alarm window.",
			"Because a needle that falls out is the air detector’s alarm. Venous pressure only tells you the circuit is clotting.",
			"Because the venous alarm is a high-pressure alarm only. A drop in pressure is displayed, but a drop does not meet an alarm condition."
		],
		answer: 1,
		explain: "The alarm compares pressure with limits. A needle lying on the chair can still read inside those limits while blood is running out. Tape, a visible access, and your eyes are the actual protection.",
		closer: "The alarm is not a substitute for looking."
	},
	{
		id: "t-surface-1",
		section: "technical",
		concept: "dialyzer-surface",
		stem: "All else equal, why can a larger dialyzer membrane clear more solute?",
		choices: [
			"More membrane area gives blood and dialysate more place to exchange.",
			"A larger dialyzer meets the order if bath flow is well below it.",
			"A larger membrane makes a first-use reaction unlikely, so the rinse before connection can be shortened or skipped.",
			"A larger dialyzer does not clot as readily, so the heparin dose in the order can be cut without a new order."
		],
		answer: 0,
		explain: "Clearance depends in part on how much membrane is actually available. Flow rates and the membrane itself still matter. Bigger is not automatically the right prescription.",
		closer: "Area helps. The order still picks the dialyzer."
	},
	{
		id: "t-convect-1",
		section: "technical",
		concept: "convection",
		stem: "In dialysis, what is convective removal of a solute?",
		choices: [
			"Solute moving from a higher concentration to a lower one.",
			"Solute binding onto the membrane, the way carbon binds chlorine.",
			"Water moving across while the dissolved solute stays behind.",
			"Dissolved solute riding with the water that crosses the membrane."
		],
		answer: 3,
		explain: "Convection, or solvent drag, carries solute along with fluid. Diffusion is the other path, driven by a concentration difference. Both show up in the treatments you run.",
		closer: "The water can take solute with it."
	},
	{
		id: "t-kgrad-1",
		section: "technical",
		concept: "potassium-gradient",
		stem: "The patient’s potassium is higher than the potassium in the ordered bath. What mainly moves potassium out during dialysis?",
		choices: [
			"Active transport across the membrane, which keeps moving potassium out even when the bath potassium is higher than the blood.",
			"The blood-pump speed alone. A faster pump removes the potassium, not the bath.",
			"Diffusion from the higher concentration in the blood toward the lower one in the dialysate.",
			"The ultrafiltration pump. Most of the potassium leaves with the fluid that is pulled off, and the bath level matters only when that bath is zero."
		],
		answer: 2,
		explain: "Potassium leaves mostly by diffusion when blood is higher than the bath. How wide that gap is changes how fast it leaves. You still hang the potassium that was ordered.",
		closer: "The gradient does the work. You do not freelance the jug."
	},
	{
		id: "t-meterqc-1",
		section: "technical",
		concept: "meter-quality-control",
		stem: "Before the independent conductivity checks, the handheld meter fails its own quality-control test. What now?",
		choices: [
			"Do not clear any bath with that meter until it is fixed or you have one that passes.",
			"Copy the previous shift’s in-range control results and use the meter anyway.",
			"Use it anyway if today’s readings resemble yesterday’s.",
			"Use the machine display as the bath check for the rest of the shift."
		],
		answer: 0,
		explain: "An independent check is only as good as the meter. A failed control means those readings are not evidence. Recalibrate, repair, or replace it the way the unit requires before anyone is cleared to start.",
		closer: "A broken checker does not get to bless a bath."
	},
	{
		id: "t-romath-1",
		section: "technical",
		concept: "ro-rejection",
		stem: "RO feed conductivity is 500 µS/cm. Product water is 10 µS/cm. About what percent rejection is that?",
		choices: [
			"2%, which is the product divided by the feed, times 100, and leaves out the rest of the formula.",
			"96%. Divide the conductivity difference by the sum of the two.",
			"90%, which subtracts the product conductivity from 100 and does not use the feed.",
			"98%. Subtract 10 from 500, divide by 500, and multiply by 100."
		],
		answer: 3,
		explain: "Percent rejection is (feed minus product) divided by feed, times 100. (500 − 10) / 500 is 98%. That estimate still has to meet the unit’s limit, and it does not replace cultures or the chemical panel.",
		closer: "High rejection means most of the dissolved load stayed behind."
	},
	{
		id: "t-primeair-1",
		section: "technical",
		concept: "priming-air",
		stem: "Saline prime is done the usual way and a cluster of air is still sitting in the dialyzer header. What do you do?",
		choices: [
			"Connect the patient. Air left in the header is small enough for the venous chamber to catch once blood is moving.",
			"Keep to the de-airing steps and do not connect until that circuit is clear.",
			"Turn it over, tap the header, and connect while air is still visible.",
			"Leave the header air. It rises into the arterial chamber once blood flow starts, and that chamber is where leftover air is supposed to be caught."
		],
		answer: 1,
		explain: "The blood path is primed until the air is out. Bubbles that stay put get handled the way the dialyzer and machine instructions say. They do not get a head start into the patient, and you do not open the casing.",
		closer: "Air is a priming problem, not a patient problem."
	},
	{
		id: "t-clotfib-1",
		section: "technical",
		concept: "dialyzer-clotting",
		stem: "Fibers in the dialyzer are dark and streaked, and the clearance you are actually delivering looks low. What is the likely link?",
		choices: [
			"Clot has narrowed the fibers that are still open, so diffusion is faster and clearance should beat the order.",
			"Dark streaks are a color change from blood flow, not lost membrane. Clearance falls here only when the dialysate temperature is low.",
			"Clot has taken membrane out of service, so less solute can cross.",
			"Clotting raises Kt/V, since higher TMP means more solute crossed."
		],
		answer: 2,
		explain: "Clotted fibers are membrane you no longer have. Clearance can fall with them. Tell the nurse, check the circuit the way policy allows, and leave any heparin change to an order.",
		closer: "A blocked fiber is not clearing anything."
	},
	{
		id: "t-expiry-1",
		section: "technical",
		concept: "concentrate-expiry",
		stem: "The potassium jug matches the order and the label, and it is past the manufacturer’s date. Conductivity on the machine is normal. What do you do?",
		choices: [
			"Use it. A normal conductivity overrules the date.",
			"Combine it half and half with a fresh jug of the same potassium. The fresh jug’s date then applies to the mixture.",
			"Use it for this treatment if the independent pH is in range as well. The date matters for a sealed jug, not one already open.",
			"Do not use it. Get an in-date jug that matches the order."
		],
		answer: 3,
		explain: "Conductivity does not prove the concentrate is still the product on the label, or that it is inside its dating. Identity and the date are both part of the setup. An expired jug stays on the shelf.",
		closer: "A pretty conductivity does not extend a date."
	}
];
var QUESTIONS = [
	...clinicalQuestions,
	...technicalQuestions,
	...environmentQuestions,
	...roleQuestions
];
var ids = /* @__PURE__ */ new Set();
for (const question of QUESTIONS) {
	if (ids.has(question.id)) throw new Error(`Duplicate question id: ${question.id}`);
	ids.add(question.id);
	if (question.choices.length !== 4) throw new Error(`Question ${question.id} needs 4 choices`);
}
var QUESTION_MAP = new Map(QUESTIONS.map((question) => [question.id, question]));
function questionsFor(section) {
	return QUESTIONS.filter((question) => question.section === section);
}
function bankCount(section) {
	return questionsFor(section).length;
}
function shuffle(items) {
	const next = [...items];
	for (let index = next.length - 1; index > 0; index -= 1) {
		const swap = Math.floor(Math.random() * (index + 1));
		const current = next[index];
		next[index] = next[swap];
		next[swap] = current;
	}
	return next;
}
/** Spread concepts so one idea is not repeated until others have been used. */
function drawQuestions(pool, count) {
	const want = Math.min(count, pool.length);
	if (want <= 0) return [];
	const groups = /* @__PURE__ */ new Map();
	for (const question of pool) {
		const list = groups.get(question.concept);
		if (list) list.push(question);
		else groups.set(question.concept, [question]);
	}
	const buckets = [...groups.values()].map((list) => shuffle(list));
	const picked = [];
	while (picked.length < want) {
		let progressed = false;
		for (const bucket of shuffle(buckets)) {
			const next = bucket.pop();
			if (!next) continue;
			picked.push(next);
			progressed = true;
			if (picked.length >= want) break;
		}
		if (!progressed) break;
	}
	return shuffle(picked);
}
function choiceOrder() {
	return shuffle([
		0,
		1,
		2,
		3
	]);
}
//#endregion
export { QUESTION_MAP, bankCount, choiceOrder, drawQuestions, questionsFor };
