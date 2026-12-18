import type { Question } from "../types";

export const environmentQuestions: Question[] = [
  {
    id: "e-hand-1",
    section: "environment",
    concept: "hand-hygiene",
    stem: "You just removed gloves after taping a needle. The next thing you need is a clean syringe from the supply cart. What has to happen first?",
    choices: [
      "Nothing else. Once the gloves are off, you can go straight to the clean syringe on the supply cart.",
      "Hand hygiene before you touch the clean supplies.",
      "Put on a clean pair of gloves, then go straight to the supply cart for the syringe.",
      "Wash only if blood is visible on your hands.",
    ],
    answer: 1,
    explain:
      "Hand hygiene is before and after gloves, and whenever you move from a dirty task to a clean one. Gloves tear, leak, and make people careless. A supply cart that rolls from chair to chair is how one station becomes the whole room.",
    closer: "The glove is a tool. It is not a personality.",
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
      "Rinse with water only, dry the hands, and put on gloves for the next cannulation.",
    ],
    answer: 1,
    explain:
      "Visible blood or dirt gets soap and water. Alcohol-based rubs are for hands that look clean, at the moments hygiene is required. Dialysate is not a skin antiseptic, and a dry towel just moves the mess around.",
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
      "Gloves and a gown, but no eye protection, because the bloodlines stay clamped until the pump is started.",
    ],
    answer: 1,
    explain:
      "Connecting and disconnecting the extracorporeal circuit is a splash exposure. Standard dialysis practice is gloves, a gown, and face protection. Speed is not a barrier. The patient’s mask does not cover your eyes.",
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
      "Hepatitis B shares a machine with the rest of the bay if the chairs are six feet apart and gloves are changed between patients.",
    ],
    answer: 1,
    explain:
      "Hepatitis B virus survives on surfaces for days and has been transmitted in dialysis units. Surface-antigen positive patients are isolated with a dedicated machine and supplies. Staff who care for them should not also care for susceptible patients during that shift. Immune staff are preferred. The vaccine exists.",
    closer: "Six feet of linoleum is not isolation.",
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
      "A patient with surface antibody at or above 10 mIU/mL",
    ],
    answer: 1,
    explain:
      "For station assignment, susceptible means a patient who is not immune: no protective anti-HBs. A documented immune response is what lets someone be treated as immune. Access type does not decide hepatitis B status. Staff immunity is a separate assignment rule.",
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
      "Hepatitis C patients belong in the hepatitis B isolation room with the surface-antigen positive patients, because both viruses are bloodborne.",
    ],
    answer: 1,
    explain:
      "Hepatitis C is bloodborne. It does not get the dedicated-room rule that hepatitis B gets, if standard and dialysis precautions are real. It also does not get casual practice. Most unit outbreaks trace to breaches: supplies returning to a common cart, contaminated hands in the med area, unclean surfaces. Outbreaks still happen when they don’t: shared carts, shared meds, dirty hands.",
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
      "Contact isolation in a private room, with gown and gloves, as for a draining wound.",
    ],
    answer: 0,
    explain:
      "HIV is bloodborne and is handled with standard precautions. It is not assigned a hepatitis B isolation room, and it is not airborne. Refusing to dialyze someone because of HIV status is not infection control. No dedicated machine is required because of HIV alone.",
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
      "The machine exterior only. The chair and the blood-pressure cuff are cleaned at the end of the shift unless blood is obvious.",
    ],
    answer: 1,
    explain:
      "The station is a used patient-care surface. Exterior machine, chair, cuff, table, and prime bucket area get an appropriate disinfectant and the labeled contact time. Then you change gloves. “I don’t see blood” is not a cleaning method. New gloves after the cleaning, before the next setup.",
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
      "Blot it with paper towels, discard them in regular trash, and finish with routine 1:100 solution.",
    ],
    answer: 1,
    explain:
      "A blood spill is a higher-level job than a routine between-patient wipe. Household bleach at about 1:10 is the spill dilution. Routine surfaces are closer to 1:100. An EPA product labeled for blood is the other route, and it has to stay wet for the time on the label. Bleach plus ammonia makes chloramine gas. The hand sink is not a hopper.",
    closer: "Faster is not the same thing as mixed.",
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
      "The only problem is a strong odor, so the mix can be used on the floor when the bay is empty and the fans are on.",
    ],
    answer: 1,
    explain:
      "Bleach plus ammonia or acids can release irritating or toxic gas. Disinfectants are used one at a time, at the dilution on the label, with the contact time on the label. The chairside is not a safer place to experiment than the water room.",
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
      "The chairside container is already at the fill line, so put the needle in and snap the lid shut.",
    ],
    answer: 1,
    explain:
      "Used needles go into a puncture-proof container at the chair, not into a pocket, a tray, or a red bag. Two-handed recapping is how people get stuck. Containers close before they are full and before they are moved. The machine is not a pin cushion. Do not pass an uncapped needle.",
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
      "Onto the hepatitis B supply cart. That cart is kept separate, and an unopened roll can be added to its stock.",
    ],
    answer: 1,
    explain:
      "Dialysis precautions treat the station as contaminated once care starts. Unused supplies that lived there are not “still clean” for the next person, and they never migrate onto an isolation cart. Take only what you need, and leave it there.",
    closer: "The cart is not a round trip.",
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
      "Put the next patient on and disinfect tonight no matter what the log says.",
    ],
    answer: 1,
    explain:
      "Exterior wiping between patients does not replace the internal disinfect the manufacturer and your schedule call for. A skipped cycle is how biofilm gets a vote. Residual disinfectant still has to test negative before blood is anywhere near that circuit.",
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
      "Transfer the patient alone even when you are not sure you can control the weight, rather than wait for a second person.",
    ],
    answer: 1,
    explain:
      "Brakes, a belt, a wide base, and knees that bend. The patient does the part they can do. You never yank an access arm, and you do not hero-lift someone who needs a second person. A rolling unlocked chair is a fall with extra steps.",
    closer: "The access arm is not a handle.",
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
      "Wipe the eye with the station towel, finish the jug change, and continue the turnover if the sting starts to fade.",
    ],
    answer: 1,
    explain:
      "Concentrate in the eye is an emergency rinse, not a wipe. Eyewash stations exist so you can flush for many minutes, classically around 15, while someone helps and the safety data sheet is pulled. Do not neutralize chemistry inside an eye with a second concentrate. Know where that eyewash is before you need it.",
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
      "On the posted bleach-spill steps by the hand sink. Those steps are used as the first-aid plan for every chemical stored in the unit.",
    ],
    answer: 0,
    explain:
      "Every hazardous chemical has a safety data sheet: what it does to eyes, skin, and lungs, and what to do about a spill. Secondary containers get labels. Mystery jugs do not get hooked to a machine because the color looks familiar. Unlabeled bottles do not go into service.",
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
      "Alarm first, then extinguish or evacuate, then rescue anyone left in the chairs, then contain the smoke.",
    ],
    answer: 0,
    explain:
      "RACE is Rescue, Alarm, Contain, Extinguish or Evacuate. People come before the fire extinguisher. PASS (pull, aim, squeeze, sweep) is how you use an extinguisher if the fire is small and you are not trapping yourself. Doors contain smoke. They are not all thrown open.",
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
      "In the isolation room between patients, as long as the cup has a lid and the door stays shut.",
    ],
    answer: 1,
    explain:
      "Eating and drinking at the station puts your mouth next to bloodborne work and puts a cup on a dirty surface. The water room is chemicals, tanks, and samples. Drinks live in the break area. A lid does not change the room.",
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
      "An empty plastic medication vial after the needle has been removed",
    ],
    answer: 0,
    explain:
      "Needles and other sharps go in the sharps container, full stop. An empty saline bag and ordinary paper follow your unit’s trash rules. Blood-soaked dripping material is regulated medical waste. When you are unsure, ask. Do not shop for the cheaper bin.",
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
      "Prop the isolation-room doors open so you can watch those patients from the bay.",
    ],
    answer: 1,
    explain:
      "A therapeutic environment is an actual test topic: noise, temperature, privacy, dignity. You still answer real alarms. You do not entertain the room with someone else’s chart. Isolation doors stay closed because they are doing a job. The room is part of the treatment.",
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
      "In a regular private room with the door closed and a surgical mask on the patient, because negative pressure is only a hospital rule.",
    ],
    answer: 1,
    explain:
      "Active tuberculosis is airborne, not a bloodborne-isolation problem, and the hepatitis B room does not become a TB room by sympathy. These patients need airborne precautions, which an open bay cannot provide. A curtain is not a negative-pressure room. You do not improvise that with a surgical mask on the technician alone.",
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
      "Pour machine disinfectant into the puncture.",
    ],
    answer: 1,
    explain:
      "A needlestick is washed and reported now. Occupational health decides what evaluation and prophylaxis are due. Surface chemicals do not belong in the wound, and waiting for a fever wastes the window.",
    closer: "The clock starts when the needle does.",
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
      "Next to the open prime bucket so you can see the syringe.",
    ],
    answer: 0,
    explain:
      "Injections are drawn up in a designated clean area, not where blood, used equipment, or a sink can contaminate the vial and the syringe. The chair is a care surface. It is not a pharmacy.",
    closer: "Clean medication starts on a clean surface.",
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
      "Leave the needle in the stopper and save the vial for tomorrow.",
    ],
    answer: 2,
    explain:
      "A single-dose vial is for one patient and one procedure. What is left is not a supply for the next chair. Any real exception is a pharmacy process, not a bay habit.",
    closer: "Leftover drug is not a favor for the next patient.",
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
      "No. A bag that has been in one patient’s circuit does not move to the next.",
    ],
    answer: 3,
    explain:
      "Once that bag has been on a blood circuit it is that patient’s. Sharing it has started bloodstream infections in dialysis units. The next person gets a new bag.",
    closer: "Clear is not the same as unused.",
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
      "Wipe the antiseptic off with the towel from the chair.",
    ],
    answer: 1,
    explain:
      "The antiseptic needs its contact and dry time. Blowing on it or touching it puts the skin back where you started. Follow the cannulation steps after that, not instead of it.",
    closer: "Wet antiseptic is not finished antiseptic.",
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
      "Leave those gloves on, wipe them with an alcohol pad, and set up clean supplies without hand hygiene.",
    ],
    answer: 0,
    explain:
      "Gloves that cleaned a used station are dirty, even if they look wet with disinfectant. The move to a clean setup is glove removal, hand hygiene, then the gloves that task actually needs.",
    closer: "Dirty work does not graduate into a clean pair.",
  },
];
