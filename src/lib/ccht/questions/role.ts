import type { Question } from "../types";

export const roleQuestions: Question[] = [
  {
    id: "r-scope-1",
    section: "role",
    concept: "scope-rx",
    stem: "Halfway through, the patient feels great and asks you to take an hour off the treatment time. No nurse has written that. What can you change?",
    choices: [
      "Only the treatment time.",
      "Nothing on the prescription.",
      "The target weight, because you weighed them.",
      "The heparin rate, as a courtesy, since the hour is shorter.",
    ],
    answer: 1,
    explain:
      "The technician delivers the prescription. The technician does not edit it. A request is real, and it goes to the nurse, who can get an order or document a refusal. Quiet edits do not become legal because the patient smiled. Time, bath, dialyzer, blood flow, heparin, and target weight change only with an order, through the nurse.",
    closer: "Courtesy is not a scope of practice.",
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
      "Hang 1K now so the patient is not waiting, and ask the nurse to enter the order after treatment starts.",
    ],
    answer: 1,
    explain:
      "Verbal orders have a path: they are heard by the licensed person who can take them, read back, and written down. A fragment in a hallway is how the wrong jug gets hung with confidence. You are not refusing the physician. You are refusing an unrecorded prescription change. Ask the nurse to confirm and enter the order, then match the machine to what is written.",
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
      "Wait until the headache worsens.",
    ],
    answer: 1,
    explain:
      "Abnormal vitals and a new symptom are reported before initiation, not after you see how hour one goes. The nurse may still start treatment. That is their decision, made with the information. Charting a calmer number is falsification. Patients can decline a fuss. They cannot waive your duty to report an abnormal finding.",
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
      "Copy the previous treatment’s pressures. This patient is stable.",
    ],
    answer: 1,
    explain:
      "The record is a legal account of this treatment. Charting ahead, copying, or letting someone else invent your numbers is falsification even when nobody feels harmed. If you are late, you write a late entry the way policy allows. You do not decorate the flow sheet.",
    closer: "Charting it does not make it true. Doing it does.",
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
      "“Not applicable,” because the patients are already on.",
    ],
    answer: 1,
    explain:
      "Water-room logs are part of the treatment record. Inventing a chlorine result hides whether the water was safe. The correct ugly version is: the test did not happen, here is who knows, here is what will happen before more patients are exposed. Do the test or hand the gap to the charge nurse as a gap. A made-up 0.0 is a false record about patient safety.",
    closer: "A skipped log is still a skipped test.",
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
      "Ask the patient if finishing on this dialyzer is all right, and continue if they agree.",
    ],
    answer: 1,
    explain:
      "A wrong dialyzer is a prescription error. Feeling fine does not measure clearance, reactions, or potassium. You report it when you see it. Rewriting the order to match your setup, or asking the patient to conspire, makes a mistake into misconduct.",
    closer: "Fine is not a lab test.",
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
      "Document the missed treatment as a machine problem so the absence is not held against the patient.",
    ],
    answer: 1,
    explain:
      "A capable patient can refuse. Coercion and a fake chart are not how you love someone into dialysis. The nurse needs to know, the risks need to be real and not theatrical, and the note needs to say what the patient decided.",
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
      "How treatment is going and what his pressures have been, if you keep your voice down.",
    ],
    answer: 1,
    explain:
      "Knowing a name or a chair is not authorization. Treatment details are protected health information. Whispering in an elevator is still a disclosure. Families get information through the process your clinic already has, not through whoever is wearing scrubs. Point them to the nurse and a proper permission.",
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
      "Leaving the flow sheet face-up on the machine while you walk a patient to the scale",
    ],
    answer: 0,
    explain:
      "Privacy is ordinary behavior: locked screens, papers turned over, voices down, no photos, no social posts that a neighbor could decode. Initials plus the clinic are often still identifiable. A shouted potassium is a lab result with an audience.",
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
      "“I am going to cannulate the next chair. His numbers are on the screen if you want them, and he said he feels a little funny.”",
    ],
    answer: 1,
    explain:
      "Situation, a scrap of background, what you found, and what you need. That is the whole point of a tight handoff. “Weird” wastes the walk over. A novel wastes the hypotension. A glove note with no sender is not a report.",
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
      "Let them do the stick alone. Standing over them will hurt the orientation evaluation you still have to sign.",
    ],
    answer: 1,
    explain:
      "A preceptor does not lend a beginner an access. Skills are demonstrated, watched, and signed off. If they are about to do something unsafe, you stop it. An evaluation is not a reason to leave a new fistula with someone who cannot yet own the complication.",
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
      "Sit out the infection review. That number is a nursing metric.",
    ],
    answer: 1,
    explain:
      "Technicians are in the QAPI process because they touch the steps infections come from: hubs, sites, supplies, cleaning. The useful contribution is specific and honest. It is not a place to build a story that protects the monthly number.",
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
      "Leave the bruises and the comment out of the chart. That stays private unless the patient asks you to write it.",
    ],
    answer: 1,
    explain:
      "You are not the detective and you are not the confrontational hero. You are a mandated reporter’s eyes. The nurse and the clinic’s reporting process take it from a credible concern. Promising “I won’t tell anyone” is a promise you are not allowed to make.",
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
      "Clock in, take a full assignment, and tell the charge nurse only if a cannulation goes badly.",
    ],
    answer: 1,
    explain:
      "Impairment is a patient-safety problem, whether it is illness, medication, or anything else. You step out of tasks you cannot do safely. Covering for a coworker who is unsafe is not loyalty. The charge nurse can reassign. The access cannot.",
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
      "Accept the request and decline the cash.",
    ],
    answer: 1,
    explain:
      "Patients are dependent on the people who needle them. Cash and a social-media friendship exploit that even when the feeling is genuine. Unit food that policy explicitly allows is a different, narrower thing. Your default is no money and no private online access to each other. A thank-you is enough.",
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
      "Chart the refusal now. The risk review can wait until the next treatment.",
    ],
    answer: 1,
    explain:
      "Consent, refusal, and teaching go through a qualified interpreter when you do not share a language. Children should not carry clinical bad news or a treatment decision. Gestures are not informed refusal. If they cannot understand the risk, you do not yet have a refusal you can document as informed.",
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
      "Keep using the water, and tell the charge nurse after the last patient is off that the chlorine test failed.",
    ],
    answer: 1,
    explain:
      "Failed total chlorine after the carbon system is a stop. The charge nurse owns the floor. Biomed owns the tanks. There is no patient waiver for chloramine. Document what you tested, who you told, and when the water was taken out of service.",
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
      "The machine left in service, with a text that the alarm test failed but they should run it and watch it closely.",
    ],
    answer: 1,
    explain:
      "Taking a machine out of service means it stays out until it is repaired and retested. You tag it and you tell the charge nurse and biomed. A text from a short-staffed friend is not a biomedical clearance. Short staffing does not resurrect a failed safety test.",
    closer: "Short-staffed is a staffing problem. It is not a new alarm test.",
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
      "Ask whether the access feels normal and leave the thigh covered.",
    ],
    answer: 1,
    explain:
      "Privacy and an actual assessment are both in the job. You tell the patient what you are about to do, expose only the access, and you do not turn their body into bay conversation. Skipping the look is not respectful. It is incomplete. Speed is not a substitute for privacy.",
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
      "Have the patient place the needles while you set up the machine, even though they are not trained to self-cannulate.",
    ],
    answer: 1,
    explain:
      "You do not practice an unsigned skill on a live access because the board is full. Buttonhole has its own tract, blunt needles, and infection risk. Asking for the person who has the skill is the job. Heroics that happen to succeed are still out of bounds. That is not insubordination.",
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
      "Describe the insults by name where nearby patients can hear, and chart only that the patient had an attitude.",
    ],
    answer: 1,
    explain:
      "You can be direct without a fight. The nurse handles escalation. The note says what was said and what you did, not who you have decided they are. Punishing someone with a shorter treatment, or recruiting the bay, is not a de-escalation plan.",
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
      "Change their daily fluid limit to a round number they can remember, and chart the new limit as if that teaching created it.",
    ],
    answer: 2,
    explain:
      "A nod is not understanding. Teach-back is hearing the idea in their words. You can repeat the approved teaching. You cannot rewrite the allowance to make the conversation shorter.",
    closer: "Understanding is what they can say back.",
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
      "Hang the right concentrate and tell the tech beside you. A report is for a bath that reached the patient.",
    ],
    answer: 1,
    explain:
      "A near miss is how a wrong bath gets prevented the next time, if someone records what almost happened. You do not invent a treatment error that did not occur, and you do not pin it on the person in the chair.",
    closer: "Caught in time still belongs in the safety process.",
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
      "Escalate now, through the charge nurse or the emergency path, and stay with the patient.",
    ],
    answer: 3,
    explain:
      "One report does not retire you. If the patient is deteriorating and the first call did not produce an assessment, you go up the chain or call the emergency response. You still do not rewrite the prescription to make the point.",
    closer: "Worse than before means the report is not finished.",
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
      "Tell them it is fine to wait until a ride is easier to get, and do not involve the nurse or the social worker.",
    ],
    answer: 2,
    explain:
      "A ride they cannot afford is a reason treatments get missed, and it is often solvable. You pass it to the nurse and the social worker without a lecture. You do not shrink the prescription or threaten the chair.",
    closer: "Name the barrier. Do not rename the person.",
  },
];
