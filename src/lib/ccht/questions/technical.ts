import type { Question } from "../types";

export const technicalQuestions: Question[] = [
  {
    id: "t-ind-1",
    section: "technical",
    concept: "independent-meter",
    stem: "The machine’s conductivity is in range. Your independent meter does not agree. The patient is waiting. What do you do?",
    choices: [
      "Trust the machine. A handheld meter often sits a little off the display.",
      "Do not start. Tag the machine, tell the nurse and biomed, and use a machine that passes both checks.",
      "Recalibrate the handheld meter until it matches the machine, then start the treatment.",
      "Start, then recheck the meter halfway through.",
    ],
    answer: 1,
    explain:
      "The independent conductivity and pH check exists because the machine can be wrong about its own bath. If the meter and the machine disagree, you do not compromise. That machine stays empty until someone qualified says why.",
    closer: "A waiting patient is not a reason to skip the meter.",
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
      "pH 6.2 is still inside the limit. The bath is acceptable down to 6.0, and conductivity in range means you can start.",
    ],
    answer: 1,
    explain:
      "Dialysate pH has its own acceptable range, commonly about 6.9 to 7.6. Conductivity can look fine while bicarbonate is not proportioning and the bath is acid. An acid bath is a hemolysis risk, so treatment does not start.",
    closer: "Two different tests exist because they catch two different failures.",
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
      "Dialysate temperature and the prescribed run time",
    ],
    answer: 0,
    explain:
      "Before each treatment the bath is checked with a meter that is not the machine: conductivity and pH. Venous pressure means nothing until the circuit is filled and running. Blood-pump speed is set to the order. It is not a safety assay.",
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
      "Test free chlorine after the first tank. A negative free-chlorine result means total chlorine is also at or below 0.1 mg/L.",
    ],
    answer: 1,
    explain:
      "Test total chlorine after the first carbon tank and before the second, every patient shift. The limit is 0.1 mg/L. A fail on the first tank sends you to the second tank. A fail on the second tank stops dialysis. Chloramine hemolyzes red cells. A free-chlorine-only test misses it.",
    closer: "Chloramine does not respect the schedule.",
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
      "Endotoxin, the contaminant an ultrafilter is meant to hold back",
    ],
    answer: 1,
    explain:
      "Granular activated carbon adsorbs chlorine and chloramine. It does not soften water. Hardness is the softener’s job. Ultraviolet light and endotoxin filters are different steps, later in a typical chain.",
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
      "Nothing that has to stop today’s treatments. Log the breakthrough and regenerate the softener on the next night shift.",
    ],
    answer: 1,
    explain:
      "A softener exchanges calcium and magnesium for sodium. If it exhausts, hard water scales the reverse-osmosis membrane and ruins performance. It is not the chlorine step. You test hardness after the softener and you do not ignore breakthrough.",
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
      "Softener, carbon tanks, sediment filtration, then reverse osmosis",
    ],
    answer: 1,
    explain:
      "Big debris comes out first, then hardness, then chlorine and chloramine, then the RO sees water that will not scale it or destroy the membrane with oxidant. Carbon before RO also protects the membrane from chlorine. Ultraviolet and deionization do not replace those steps.",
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
      "The softener was just regenerated. A higher product conductivity after regeneration is expected and can be ignored.",
    ],
    answer: 1,
    explain:
      "Percent rejection compares feed water to product water. Falling rejection and rising product conductivity mean the RO is no longer holding ions back the way it should. That is a biomed and charge-nurse problem before patients are exposed to it. Report it.",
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
      "A DI tank that was installed this year cannot exhaust yet, so a falling resistivity can wait.",
    ],
    answer: 0,
    explain:
      "Deionization polishes ions. When the resin is exhausted it can release what it was holding. That is why resistivity is monitored and alarmed. DI is not the chlorine step, and it does not make water microbiologically safe by itself.",
    closer: "A quiet meter with the plug pulled is not a normal reading.",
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
      "It replaces monthly water cultures and endotoxin tests.",
    ],
    answer: 0,
    explain:
      "UV damages bacteria so they cannot reproduce. Dead organisms still shed endotoxin, so UV is an adjunct, not a purification miracle. The sleeve has to be clean and the lamp has to be inside its hour limit. Cultures and endotoxin tests still happen.",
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
      "It is only an endotoxin cutoff, so a bacteria count between the limits needs no action.",
    ],
    answer: 2,
    explain:
      "Current ISO dialysis-water numbers use an action level of 50 CFU/mL and a maximum of 100 CFU/mL. Endotoxin is tighter: action 0.125 EU/mL, maximum 0.25 EU/mL. CMS still enforces the older AAMI ceiling as the legal floor, and that ceiling is looser: 200 CFU/mL and 2 EU/mL. Action level means you intervene now: retest, disinfect, and find the cause before the count is allowed to reach the maximum.",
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
      "Take the machine out of bypass and turn the ultrafiltration rate down. A conductivity alarm means fluid removal is ahead of the ordered goal.",
    ],
    answer: 1,
    explain:
      "Bypass keeps an out-of-range bath away from the dialyzer. Blood can keep moving, but the patient is not being dialyzed correctly, and the alarm is telling you the proportioning failed. Check the jugs, the wands, and the connections. Overriding it exposes blood to a bad bath.",
    closer: "The alarm is not a suggestion.",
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
      "Treat the high-temperature alarm as a high-conductivity alarm. Check the jugs, and take the machine out of bypass if conductivity is in range.",
    ],
    answer: 1,
    explain:
      "Dialysate is usually set around 35 to 37°C. Temperatures up around the low 40s damage red cells. The machine should divert that bath. You find the cause. You do not defeat the bypass because the patient feels cold.",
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
      "Tap the venous chamber, reset the alarm, and restart the blood pump.",
    ],
    answer: 1,
    explain:
      "The air detector and venous clamp are there because air embolism kills. A repeat nuisance alarm is a machine problem, which means the machine comes out of service. It does not mean the detector gets disabled. Look at the chamber, the connections, and the patient. If air may have reached the patient, treat it as an air embolism.",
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
      "Check the venous needle and the venous chamber first. A more negative arterial pressure starts as resistance on the way back to the patient.",
    ],
    answer: 0,
    explain:
      "A more negative arterial pressure means the pump is sucking against resistance: a poorly placed needle, a kink, a hypotensive patient, a stenosed inflow, or a blood flow the access cannot feed. Drop the blood flow, fix what you can see, and tell the nurse. Do not outrun the access.",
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
      "A heparin dose above the order, taken as the reason the venous pressure is high",
    ],
    answer: 0,
    explain:
      "High venous pressure is resistance on the way back to the patient. Kinks, clamps, clots, needle position, infiltration, and venous stenosis all do it. Walk the line with your eyes. An empty acid jug is a bath problem. Extra heparin does not raise venous pressure.",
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
      "Venous pressure has fallen, so the TMP number climbs on the formula. Raise the blood flow until the venous pressure catches up.",
    ],
    answer: 0,
    explain:
      "TMP is the pressure pushing fluid across the membrane. It also rises when fibers clog with clot. Dark blood plus a rising TMP is clotting until proven otherwise. A saline rinse lets you see it. The nurse decides about heparin. A clotted circuit is not power-rinsed into a vein.",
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
      "Diffusion removes the dissolved wastes and the fluid together. The pressure across the membrane is only the TMP alarm limit, not the force that pulls fluid off.",
    ],
    answer: 0,
    explain:
      "Urea, creatinine, and potassium diffuse from blood toward dialysate because the bath is mixed to keep that gradient. Fluid is pulled by transmembrane pressure, which is ultrafiltration. Osmosis is not how the machine pulls off liters. The blood pump has to be running for either job.",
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
      "It keeps dialysate pressure above the blood-side pressure, which is what allows diffusion",
    ],
    answer: 1,
    explain:
      "When dialysate and blood move in opposite directions, blood keeps meeting fresher dialysate. That preserves the gradient diffusion needs. Same-direction flow wastes part of the membrane. It has nothing to do with the carbon tanks.",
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
      "To fill the lines and connect, even with air in the dialyzer header.",
    ],
    answer: 0,
    explain:
      "Priming fills the blood side, pushes out air, and flushes leftover disinfectant from some dialyzers. You recirculate until the circuit is clear and the bath checks pass. Residual-sterilant tests have to be negative when your process requires them. The prime is not a stealth fluid bolus. A foamy dialyzer is not ready.",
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
      "Switch the machine to dialyze so fresh dialysate dilutes the residual, then connect without a repeat test.",
    ],
    answer: 1,
    explain:
      "Peracetic acid, bleach, and formaldehyde leftovers injure blood. A positive residual means more rinse and another test. There is no “close enough.” The patient is not a final rinse. Do not put a patient on a machine with residual disinfectant.",
    closer: "Hope is not a disinfectant test.",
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
      "The alarm only means a wand is loose. Crossed concentrates still make the ordered bath when conductivity is nearly in range.",
    ],
    answer: 1,
    explain:
      "Potassium, calcium, magnesium, and acid live in the acid concentrate. Bicarbonate is the buffer. The machine meters them in different ratios. Crossed wands should alarm. Believe the alarm, rehang the right jugs, and recheck pH and conductivity before anyone is connected.",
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
      "It follows the blood-pump speed. The nurse lowers a high potassium by raising the blood-flow order, not by changing jugs.",
    ],
    answer: 0,
    explain:
      "Dialysate potassium comes from the acid jug: 0K, 1K, 2K, 3K, and so on. The order picks it. Symptoms may be a reason to call the nurse. They are not a reason to freelance a different jug.",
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
      "Nothing you have to correct before connecting. The displayed blood flow is the delivered rate, and a loose segment only shortens tubing life",
    ],
    answer: 0,
    explain:
      "The rollers have to squeeze the segment enough to move a known stroke volume. Too loose and the real blood flow is lower than the display, and blood can slip backward. Too tight and you hemolyze. Set occlusion the way the machine’s procedure says, especially after a new segment.",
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
      "Usable when conductivity and pH are in range, because the alarm test only repeats them.",
    ],
    answer: 1,
    explain:
      "The pre-treatment test is how you know the air clamp, pressure holding, and other safeties work today. A failed test is a down machine. Watching harder is not a safety system.",
    closer: "“I’ll keep an eye on it” is not an alarm test.",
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
      "Clamp both lines and pull the needles so the access is protected, then discard the blood left in the circuit once power is back.",
    ],
    answer: 1,
    explain:
      "A stopped circuit clots, and a careless return introduces air. The hand crank is the manual blood pump. You should be able to find it before the lights go out. Follow the return steps, keep air out, and stay in touch with the nurse about whether treatment is over.",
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
      "Potassium comes off faster at a lower dialysate flow, so 200 mL/min is safer than 600 when the serum potassium is high.",
    ],
    answer: 1,
    explain:
      "Dialysate flow is part of the delivered treatment. Running it far below the order, or far below blood flow, shrinks the gradient and the clearance. You do not economize a prescription at the flow meter.",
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
      "Needles far apart, arterial nearer the anastomosis",
    ],
    answer: 0,
    explain:
      "Line reversal makes the dialyzer clean a small loop of blood over and over. Stenosis and needles placed too close do it too. Correct direction, correct connections, and enough distance between needles are the prevention.",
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
      "Hang a new bicarbonate jug and take the machine out of bypass as soon as the wand is in, before conductivity and pH are checked again.",
    ],
    answer: 1,
    explain:
      "An empty bicarbonate container is a proportioning failure. Bypass is the machine protecting the patient. Replace the right jug, confirm conductivity and pH, and do not defeat the alarm to keep a number moving. The patient is not dialyzed on straight treated water.",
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
      "Finish the treatments already running. Pressure usually returns before the clocks end.",
    ],
    answer: 1,
    explain:
      "No proper water means no proper dialysate. You do not improvise a bath and you do not override bath alarms. The charge nurse and biomed own the outage. Patients get their blood back safely if treatment cannot continue.",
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
      "A dialyzer labeled for someone else can be used if it is the same model and that patient’s last residual test was negative.",
    ],
    answer: 1,
    explain:
      "A reprocessed dialyzer belongs to one patient. The name on the label has to match, and the residual-disinfectant test has to be negative before that blood path is used. A fail means you do not connect them. Someone else’s dialyzer is never the backup.",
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
      "Treat the saline prime as the extra rinse and connect. Repeat the residual test only if the positive line is very dark.",
    ],
    answer: 0,
    explain:
      "A positive residual test means disinfectant is still in the dialyzer. That blood path stays off the patient. The usual recovery is a further rinse and a repeat test, or a different dialyzer. Diluting it with the patient’s blood is not a rinse.",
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
      "If the jug looks full, the ratio is close enough.",
    ],
    answer: 1,
    explain:
      "Concentrate is mixed to the manufacturer’s ratio, not by eye. Acid and bicarbonate stay separate. An old jug is not stretched by pouring it into a fresh mix. The jug gets a date, and the bath is still checked with conductivity and pH before anyone is connected.",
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
      "Putting them in one jug is how you handle two low containers. The proportioning pump separates the mixture later.",
    ],
    answer: 0,
    explain:
      "Acid concentrate and bicarbonate are proportioned by the machine from separate jugs. Pre-mixing them in a bucket is not a dialysate, and it is not a shortcut the label allows. Each is mixed, labeled, and hung on its own.",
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
      "A result over the limit is saved for the next quarterly review. Patients who are already on treatment are not affected.",
    ],
    answer: 2,
    explain:
      "Dialysis water and dialysate are sampled on the unit’s schedule, commonly at least monthly. Dialysate is not sterile. Bacteria and endotoxin results are compared with the action level and the maximum, and a bad result is a reason to disinfect and retest, not a note for next year.",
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
      "Draw it again at the next monthly culture. A single result over the action level is recorded as a likely laboratory error.",
    ],
    answer: 0,
    explain:
      "An action level is the point where you already intervene: retest, disinfect, and look for the cause. Waiting for the maximum, or for next month’s calendar, is how a loop stays dirty. One machine’s dialysate does not get a free pass because the chlorine reading was fine.",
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
      "Acceptable. Only water cultures have numeric limits. Dialysate does not.",
    ],
    answer: 1,
    explain:
      "Bacteria limits for standard dialysate match dialysis water: act at 50 CFU/mL, maximum 100. Endotoxin does not match. For dialysate the action level is 0.25 EU/mL and the maximum is under 0.5. Water is tighter, at 0.125 and 0.25. Dialysate is not sterile. Eighty CFU/mL is already past the action level.",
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
      "From the arterial bloodline, compared with a blood-culture standard that calls for no growth.",
    ],
    answer: 1,
    explain:
      "The sample is dialysate, taken where the procedure names, usually the Hansen connectors or the dialysate port. Compare the bacteria count and the endotoxin level with the dialysate limits. A zero is not required. A result over the action level is the point where you act.",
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
      "Leave the wet protector in place until rinseback. It is still transmitting pressure, so changing it can wait.",
    ],
    answer: 2,
    explain:
      "A wet external protector is replaced right away, then the side facing the machine is inspected. Fluid on that side means qualified staff open the machine and check the internal line and the sensor. The machine comes out of service only if that inspection finds contamination, not merely because the outer filter got wet.",
    closer: "A soaked filter is no longer a filter.",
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
      "Because the venous alarm is a high-pressure alarm only. A drop in pressure is displayed, but a drop does not meet an alarm condition.",
    ],
    answer: 1,
    explain:
      "The alarm compares pressure with limits. A needle lying on the chair can still read inside those limits while blood is running out. Tape, a visible access, and your eyes are the actual protection.",
    closer: "The alarm is not a substitute for looking.",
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
      "A larger dialyzer does not clot as readily, so the heparin dose in the order can be cut without a new order.",
    ],
    answer: 0,
    explain:
      "Clearance depends in part on how much membrane is actually available. Flow rates and the membrane itself still matter. Bigger is not automatically the right prescription.",
    closer: "Area helps. The order still picks the dialyzer.",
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
      "Dissolved solute riding with the water that crosses the membrane.",
    ],
    answer: 3,
    explain:
      "Convection, or solvent drag, carries solute along with fluid. Diffusion is the other path, driven by a concentration difference. Both show up in the treatments you run.",
    closer: "The water can take solute with it.",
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
      "The ultrafiltration pump. Most of the potassium leaves with the fluid that is pulled off, and the bath level matters only when that bath is zero.",
    ],
    answer: 2,
    explain:
      "Potassium leaves mostly by diffusion when blood is higher than the bath. How wide that gap is changes how fast it leaves. You still hang the potassium that was ordered.",
    closer: "The gradient does the work. You do not freelance the jug.",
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
      "Use the machine display as the bath check for the rest of the shift.",
    ],
    answer: 0,
    explain:
      "An independent check is only as good as the meter. A failed control means those readings are not evidence. Recalibrate, repair, or replace it the way the unit requires before anyone is cleared to start.",
    closer: "A broken checker does not get to bless a bath.",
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
      "98%. Subtract 10 from 500, divide by 500, and multiply by 100.",
    ],
    answer: 3,
    explain:
      "Percent rejection is (feed minus product) divided by feed, times 100. (500 − 10) / 500 is 98%. That estimate still has to meet the unit’s limit, and it does not replace cultures or the chemical panel.",
    closer: "High rejection means most of the dissolved load stayed behind.",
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
      "Leave the header air. It rises into the arterial chamber once blood flow starts, and that chamber is where leftover air is supposed to be caught.",
    ],
    answer: 1,
    explain:
      "The blood path is primed until the air is out. Bubbles that stay put get handled the way the dialyzer and machine instructions say. They do not get a head start into the patient, and you do not open the casing.",
    closer: "Air is a priming problem, not a patient problem.",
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
      "Clotting raises Kt/V, since higher TMP means more solute crossed.",
    ],
    answer: 2,
    explain:
      "Clotted fibers are membrane you no longer have. Clearance can fall with them. Tell the nurse, check the circuit the way policy allows, and leave any heparin change to an order.",
    closer: "A blocked fiber is not clearing anything.",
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
      "Do not use it. Get an in-date jug that matches the order.",
    ],
    answer: 3,
    explain:
      "Conductivity does not prove the concentrate is still the product on the label, or that it is inside its dating. Identity and the date are both part of the setup. An expired jug stays on the shelf.",
    closer: "A pretty conductivity does not extend a date.",
  },
];
