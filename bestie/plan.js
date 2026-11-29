/* =====================================================================
   Jaouhara, your Face Bestie: WHAT SHE WANTS TO IMPROVE → WHICH PROGRAMS, AND WHY
   Jaouhara's rules, in her voice. Program list: brand-kit/face-bestie/programs.md
   To rename a program: change PROGRAMS. To change a reason: change the text in GROUPS.
   ===================================================================== */
(function () {
const PROGRAMS = {
  daily:    "Your Daily Practice · Today's Practice",
  full:     "The 28 Days Full Face Lift Challenge",
  lower:    "The Lower Face Lift Challenge",
  neck:     "The No-Surgery Neck Lift Challenge",
  eyes:     "The Eye Rejuvenation Challenge",
  posture:  "Full Body Posture Fix Challenge",
  asym:     "Fixing Facial Asymmetry",
  forehead: "No Botox Forehead Lift Challenge",
  midface:  "The Midface & Smile Lines Lift Challenge",
  bust:     "The Bombshell Bust Challenge",
  hands:    "The Velvet Hands Challenge",
  puffy:    "Bye-Bye Puffiness",
  express:  "Reprogram Your Facial Expressions",
};
const SOON = { puffy: "Coming soon", express: "Coming soon", asym: "Coming end of December 2026", bust: "Coming January 2027", hands: "Coming January 2027" };

// for everyone, first: balance the face and the posture, then the specific areas
const FOUNDATION = ["daily", "asym", "posture", "full"];
const FOUNDATION_INTRO = "Start here. These are for everyone: first we balance your face and your posture, then we work on specific areas. Don't want to overthink? Just follow Your Daily Practice: every week it takes you through all the exercises, in the order I planned, so every area is covered.";
const INSIDE = {
  daily:    "7 sessions a week. Every week we go through all the exercises in the order I planned: posture, neck, face and every area, so you don't have to overthink it.",
  full:     "Full face, neck and posture: scalp, temples, forehead, eyes, midface, lower face and neck, with facial osteotherapy, intraoral work, posture, breathing, one lymphatic drainage and one blood flow session.",
  lower:    "Mouth corners, chin and jawline, with tongue placement, tongue exercises and intraoral techniques.",
  neck:     "Front, sides and back of the neck, collarbones, neck hump and jawline, with chest opening and rounded-shoulder work.",
  eyes:     "Upper eyelids, brows and outer corners of the eyes, with temple, scalp and forehead practices.",
  posture:  "From your feet to your head: hips, pelvis, rib cage, chest, shoulders, upper back, neck and head position, with breathing.",
  asym:     "Balance both sides of your face: skull, tongue, intraoral massage, neck and ears.",
  forehead: "Forehead lines and 11 lines, with cranial osteotherapy, scalp practices and letting go of frowning habits.",
  midface:  "Cheeks, cheekbones, smile lines and the area around the lips, with maxilla work and intraoral techniques.",
  bust:     "A fuller, more lifted bust and a smoother décolleté.",
  hands:    "Soft, supple, smoother-looking hands.",
  puffy:    "Lymphatic drainage with massage, gua sha and gems, so the puffiness can leave.",
  express:  "Face yoga poses and breathing to let go of the expressions and tension you repeat every day.",
};

// shared reasons (Jaouhara's "everything is connected" explanations)
const W = {
  platysma: "Everything is connected: the platysma, a thin muscle, goes from your chest and neck up to your jawline and lower face. When it's tight, it pulls your lower face down.",
  headForward: "When your head goes forward, the front of your neck shortens and pulls your lower face down. Your face sits on your posture.",
  masseter: "When you smile or clench your teeth, the masseter (your jaw muscle) shortens and gets tense. It's connected to the eye muscle and to the temples, so it pulls them down.",
  foreheadEyes: "Sometimes the eyes look droopy because the forehead muscles are tense and press down on them.",
  heavyEyesForehead: "When your eyes feel heavy, your forehead lifts them all day without you noticing. That's how forehead lines form.",
  drainage: "Your face drains down through your neck. When your neck and collarbones are tight, puffiness and shadows stay.",
  tilt: "When your head tilts, one side of your face works harder than the other.",
  tongue: "Your tongue position supports your upper jaw, cheeks and chin. Tongue placement is part of this challenge.",
  oneSide: "Chewing on one side makes one jaw muscle stronger and tighter than the other.",
  underEye: "Your under-eye sits on your cheekbone and upper jaw: when the midface lifts, the under-eye smooths and fills.",
  liftCheeks: "We lift your cheeks and work the maxilla, the bone your cheeks sit on.",
  topHolds: "When your cheeks are lifted, the top holds the bottom: the down-turned mouth corners don't show anymore.",
  temporalis: "When the temporalis muscle at your temples is lifted, the mouth corners show less.",
  chestNeck: "Your neck is connected to your chest: an open chest and a good posture stop the pull down on your mouth.",
  puffy: "Lymphatic drainage with massage, gua sha and gems helps the puffiness leave.",
  express: "These lines come from expressions you repeat every day without noticing. Face yoga poses and breathing help you let them go.",
  liftAll: "When your cheeks are lifted, the top holds the bottom: your lower face lifts with them.",
  maxillaSide: "Sometimes one side is deeper than the other. Working the maxilla and both sides of the skull brings them back into balance.",
};

// key: [label, [[program, why], ...]]
const GROUPS = [
  { title: "Forehead & brows", items: {
    "forehead-lines": ["Forehead lines", [["forehead", "Your forehead lines come from a forehead muscle that works too much. We release it, and the scalp it's attached to."], ["eyes", W.heavyEyesForehead], ["express", W.express]]],
    "frown-lines":    ["11 lines (between the brows)", [["forehead", "The 11 lines come from small muscles between your brows that frown without you knowing. We release them and let go of the habit."], ["eyes", "Squinting tightens the same muscles, so we relax the eye area too."], ["express", W.express]]],
    "low-brows":      ["Droopy or heavy brows", [["forehead", "Heavy brows often come from tension in the forehead and scalp that pulls them down."], ["eyes", "Your brows and upper eyelids move together: when one lifts, the other lifts."]]],
    "uneven-brows":   ["Uneven brows", [["forehead", "One side of your forehead works harder than the other. We balance both sides."], ["asym", W.maxillaSide], ["posture", W.tilt]]],
    "tense-forehead": ["Tense forehead or headaches", [["forehead", "Cranial osteotherapy and scalp practices release the tension that holds your forehead."], ["posture", "Forehead tension is often connected to the back of your neck and the way you hold your head."], ["asym", "The skull work releases the tension that holds your forehead on one side or both."]]],
    "brow-raising":   ["Eyebrow raising habit", [["forehead", "We become aware of the habit so your forehead can rest."], ["eyes", W.heavyEyesForehead], ["express", W.express]]],
    "temples":        ["Hollow or tense temples", [["eyes", "Temple practices are part of the eye program, because your temples hold the outer corners of your eyes."], ["midface", W.masseter]]],
  }},
  { title: "Eyes", items: {
    "hooded":         ["Hooded eyelids", [["eyes", "We work your upper eyelids and brows directly."], ["forehead", W.foreheadEyes]]],
    "heavy-eyes":     ["Droopy or tired eyes", [["eyes", "We lift your upper eyelids and the outer corners of your eyes."], ["forehead", W.foreheadEyes]]],
    "bags":           ["Under-eye bags or puffy eyes", [["eyes", "We drain and tone the area around your eyes."], ["neck", W.drainage], ["full", "It includes a lymphatic drainage session, so the puffiness can leave."], ["puffy", W.puffy]]],
    "dark-circles":   ["Dark circles", [["eyes", "We bring blood flow back around your eyes."], ["neck", W.drainage], ["puffy", W.puffy]]],
    "crows-feet":     ["Crow's feet", [["eyes", "Crow's feet mean the eye muscle is tense. We release it."], ["midface", W.masseter + " That's why crow's feet show when you smile."], ["forehead", W.foreheadEyes], ["express", W.express]]],
    "under-eye-lines":["Lines under the eyes", [["eyes", "We release the muscle around your eyes and smooth the area."], ["midface", W.underEye]]],
    "hollow-eyes":    ["Hollow under the eyes", [["eyes", "We bring blood flow and tone back under your eyes."], ["midface", W.underEye], ["puffy", W.puffy]]],
    "outer-corners":  ["Droopy outer corners", [["eyes", "We work the outer corners of your eyes and your temples."], ["midface", W.masseter], ["forehead", W.foreheadEyes]]],
    "uneven-eyes":    ["Uneven eyes", [["eyes", "We balance both eyes."], ["asym", W.maxillaSide], ["posture", W.tilt]]],
    "squinting":      ["Squinting habit", [["eyes", "We relax the eye muscle that squints."], ["forehead", "Squinting and frowning go together, so we release your forehead too."], ["express", W.express]]],
  }},
  { title: "Cheeks & midface", items: {
    "flat-cheeks":    ["Flat cheeks", [["midface", W.liftCheeks]]],
    "sagging-cheeks": ["Sagging cheeks", [["midface", W.liftCheeks], ["neck", W.platysma]]],
    "hollow-cheeks":  ["Hollow cheeks", [["midface", "We bring tone and volume back to your midface."], ["full", "It includes a blood flow session to wake up your skin and muscles."]]],
    "naso":           ["Nasolabial folds (smile lines)", [["midface", "Your folds deepen when your cheeks drop and the area around your upper jaw is tight. We lift and release, also from the inside."], ["lower", W.tongue], ["asym", "Sometimes one nasolabial fold is deeper than the other. The maxilla is the key for your folds and your cheeks, and we balance both sides."], ["express", W.express]]],
    "uneven-cheeks":  ["Uneven cheeks", [["midface", "We balance both sides of your midface."], ["asym", W.maxillaSide], ["lower", W.oneSide]]],
  }},
  { title: "Mouth & lips", items: {
    "mouth-corners":  ["Down-turned mouth corners", [["lower", "We release the small muscles that pull your mouth corners down."], ["neck", W.platysma], ["midface", W.topHolds], ["eyes", W.temporalis], ["posture", W.chestNeck], ["express", W.express]]],
    "marionette":     ["Marionette lines", [["lower", "We work your mouth corners, chin and jawline, also from the inside."], ["neck", W.platysma], ["midface", W.topHolds], ["eyes", W.temporalis], ["posture", W.headForward + " " + W.chestNeck], ["asym", "Often one marionette line is deeper than the other: we balance both sides."], ["express", W.express]]],
    "lip-lines":      ["Lines around the lips", [["midface", "We work the area around your lips and release it from the inside."], ["lower", "Your lips sit on your mouth corners and chin: we work them from the inside too."]]],
    "thin-lips":      ["Thinner lips", [["midface", "We bring blood flow and tone back to the area around your lips."], ["lower", "Your lips sit on your mouth corners and chin: we work them from the inside too."]]],
    "uneven-smile":   ["Uneven smile", [["midface", "We balance both sides of your smile."], ["asym", W.maxillaSide], ["lower", "One tighter jaw muscle can pull your smile to one side."]]],
  }},
  { title: "Jaw, chin & lower face", items: {
    "jowls":          ["Jowls", [["lower", "We lift your jawline and the area around your mouth."], ["midface", W.liftAll], ["neck", W.platysma], ["posture", W.headForward]]],
    "lower-sagging":  ["Sagging lower face", [["lower", "We lift your jawline and the area around your mouth."], ["midface", W.liftAll], ["neck", W.platysma], ["posture", W.headForward]]],
    "jawline":        ["Undefined jawline", [["lower", "We define your jawline, with tongue placement and intraoral work."], ["midface", W.liftAll], ["neck", W.platysma], ["posture", W.headForward]]],
    "double-chin":    ["Double chin", [["lower", W.tongue], ["neck", "We work the front of your neck and the area under your chin."], ["posture", "A double chin shows more when your head goes forward."]]],
    "clenching":      ["Jaw clenching or teeth grinding", [["lower", "We release your jaw, also from the inside of the mouth."], ["midface", W.masseter], ["neck", "Your jaw and your neck share muscles: freeing the neck frees the jaw."], ["asym", "We often clench more on one side: the skull and intraoral work bring both sides back into balance."]]],
    "wide-jaw":       ["Wide or square jaw", [["lower", "A wide jaw often comes from a tense masseter. We release it."], ["midface", W.masseter]]],
    "weak-chin":      ["Weak chin", [["lower", W.tongue], ["neck", "We work the front of your neck and the area under your chin."], ["posture", "Your chin follows your head: when your head goes forward, your chin goes back."]]],
  }},
  { title: "Neck", items: {
    "neck-lines":     ["Neck lines (tech neck)", [["neck", "We work the front and sides of your neck."], ["posture", "Neck lines deepen when your head goes forward over your phone."]]],
    "neck-skin":      ["Sagging neck skin", [["neck", "We tone the front of your neck, down to the collarbones."], ["posture", W.headForward]]],
    "neck-bands":     ["Neck bands", [["neck", "Neck bands are a tense platysma. We release it."], ["lower", W.platysma]]],
    "neck-tension":   ["Neck tension or stiffness", [["neck", "We stretch and release the front, sides and back of your neck."], ["posture", "Your neck carries your head all day: when your posture changes, your neck can let go."]]],
    "neck-hump":      ["Neck hump", [["posture", "The neck hump comes from your head going forward and your upper back rounding. We fix it from your feet up."], ["neck", "We work the back of your neck and the neck hump area."]]],
  }},
  { title: "Shoulders & upper posture", items: {
    "forward-head":   ["Head forward", [["posture", "We bring your head back above your shoulders, from your feet up."], ["neck", W.headForward]]],
    "rounded-shoulders": ["Rounded shoulders", [["posture", "We open your chest and bring your shoulders back."], ["neck", "Rounded shoulders pull your neck forward: we open your chest and free your neck."]]],
    "uneven-shoulders": ["Uneven shoulders", [["posture", "Uneven shoulders often start lower, in your pelvis and feet. We work from your feet up."]]],
    "shoulder-tension": ["Shoulder tension", [["posture", "We release your shoulders and shoulder blades."], ["neck", "Your shoulders and your neck are connected: tense shoulders keep your neck tight."]]],
    "tight-chest":    ["Tight or closed chest", [["posture", "We open your chest and rib cage."], ["neck", "A closed chest pulls on the front of your neck and your jawline."], ["bust", "Your chest has its own program: we open and lift it."]]],
    "upper-back":     ["Upper back tension", [["posture", "We release your upper back and shoulder blades."], ["neck", "Your upper back and your neck work together: when one is tight, the other is too."], ["asym", "Sometimes upper back tension comes from the skull: the skull work releases it."]]],
    "breathing":      ["Shallow breathing", [["posture", "Diaphragmatic breathing is part of this challenge: breathing well changes your posture."], ["bust", "An open chest lets your breath go deeper."]]],
  }},
  { title: "Chest & décolleté", items: {
    "chest-wrinkles": ["Chest wrinkles (décolleté)", [["bust", "Your décolleté has its own program."], ["neck", "The neck program works down to your collarbones and upper chest."], ["posture", "An open chest and shoulders back smooth your décolleté."]]],
    "bust-lift":      ["Bust lift", [["bust", "Your bust has its own program."], ["posture", "An open chest and shoulders back lift your bust too."], ["neck", "Your neck, collarbones and upper chest are connected: we open them together."]]],
  }},
  { title: "Hands", items: {
    "hands-older":    ["Older-looking hands", [["hands", "Your hands have their own program."]]],
    "hands-dry":      ["Dry or rough hands", [["hands", "Your hands have their own program."]]],
  }},
  { title: "Whole face", items: {
    "overall-sagging":["Overall sagging", [["full", "We work your whole face, from your scalp to your neck."], ["neck", W.platysma], ["posture", "Your face sits on your neck and your posture."]]],
    "puffy":          ["Puffy face in the morning", [["puffy", W.puffy], ["neck", W.drainage], ["full", "It includes a lymphatic drainage session, so the puffiness can leave."]]],
    "dull":           ["Dull or tired-looking face", [["full", "It includes a blood flow session to wake up your face."], ["puffy", "Draining your face brings its glow back."]]],
    "face-tension":   ["Face tension or stress", [["posture", "Breathing well and an open chest calm the tension in your face."], ["full", "Facial osteotherapy and breathing release the tension in your whole face."], ["asym", "The skull work releases deep tension in your face."], ["puffy", "Gentle lymphatic drainage relaxes your face."]]],
    "asymmetry":      ["Face asymmetry (one side lower)", [["asym", "This program is made for it: skull, tongue, intraoral massage, neck and ears, to balance both sides of your face."], ["full", "We work both sides of your whole face."], ["posture", W.tilt], ["lower", W.oneSide]]],
  }},
];

const PHOTO = [["posture", "Your photo shows your head or shoulders tilting. " + W.tilt], ["neck", "Your neck holds your head: when it's balanced, your face is too."]];

window.FB_PLAN = {
  PROGRAMS, SOON, INSIDE, FOUNDATION, FOUNDATION_INTRO,
  GROUPS: GROUPS.map(g => ({ title: g.title, items: Object.entries(g.items).map(([k, v]) => [k, v[0]]) })),
  label(k) { for (const g of GROUPS) if (g.items[k]) return g.items[k][0]; return k; },
  // → [{ key, name, soon, inside, found, reasons:[{ for, why }] }]: the 4 programs for everyone first, then her areas
  build(goals, photoTilt) {
    const out = [], seen = {};
    const make = prog => (seen[prog] = { key: prog, name: PROGRAMS[prog], soon: SOON[prog] || "", inside: INSIDE[prog] || "", found: FOUNDATION.includes(prog), reasons: [] });
    FOUNDATION.forEach(p => out.push(make(p)));
    const add = (prog, forLabel, why) => {
      if (!PROGRAMS[prog]) return;
      if (!seen[prog]) out.push(make(prog));
      seen[prog].reasons.push({ for: forLabel, why });
    };
    (goals || []).forEach(k => { for (const g of GROUPS) if (g.items[k]) g.items[k][1].forEach(([p, why]) => add(p, g.items[k][0], why)); });
    if (photoTilt) PHOTO.forEach(([p, why]) => add(p, "head or shoulder tilt (on your photo)", why));
    return out;
  },
};
})();
