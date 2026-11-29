/* =====================================================================
   Jaouhara, your Face Bestie: WHAT TO IMPROVE → WHICH PROGRAMS
   Jaouhara's rules. To rename a program or add a new one, change PROGRAMS.
   ===================================================================== */
window.FB_PLAN = {

  // program names exactly as in the community (key: name)
  PROGRAMS: {
    daily:    "Your daily practice (7 sessions a week)",
    full:     "The 28 Days Full Face Lift Challenge",
    lower:    "The Lower Face Lift Challenge",
    neck:     "The No-Surgery Neck Lift Challenge",
    eyes:     "The Eye Rejuvenation Challenge",
    posture:  "Full Body Posture Fix Challenge",
    forehead: "No Botox Forehead Lift Challenge",
    midface:  "The Midface & Smile Lines Lift Challenge",
    bust:     "The Bombshell Bust Challenge",
    hands:    "The Velvet Hands Challenge",
  },

  // what's inside each program (shown under the name)
  INSIDE: {
    full:     "Full face, neck and posture: scalp, temples, forehead, eyes, midface, lower face and neck, with facial osteotherapy, intraoral work, posture and breathing.",
    lower:    "Mouth corners, chin and jawline, with tongue placement, tongue exercises and intraoral techniques.",
    neck:     "Front, sides and back of the neck, collarbones, neck hump and jawline, with chest opening and rounded-shoulder work.",
    eyes:     "Upper eyelids, brows and outer corners of the eyes, with temple, scalp and forehead practices.",
    posture:  "From your feet to your head: hips, pelvis, rib cage, chest, shoulders, upper back, neck and head position, with breathing.",
    forehead: "Forehead lines and 11 lines, with cranial osteotherapy, scalp practices and letting go of frowning habits.",
    midface:  "Cheeks, cheekbones, smile lines and the area around the lips, with maxilla work and intraoral techniques.",
    bust:     "A fuller, more lifted bust and a smoother décolleté.",
    hands:    "Soft, supple, smoother-looking hands.",
  },

  // programs not open yet: shown with this note
  SOON: { bust: "Coming January 2027", hands: "Coming January 2027" },

  // what members can choose (as many as they want)
  GROUPS: [
    { title: "Forehead & brows", items: [
      ["forehead-lines", "Forehead lines"], ["frown-lines", "11 lines (frown lines)"], ["low-brows", "Droopy or low brows"], ["uneven-brows", "Uneven brows"] ] },
    { title: "Eyes", items: [
      ["hooded", "Hooded eyelids"], ["bags", "Under-eye bags or puffiness"], ["dark-circles", "Dark circles"], ["crows-feet", "Crow's feet"], ["hollow-eyes", "Hollow under the eyes"], ["uneven-eyes", "Uneven eyes"] ] },
    { title: "Cheeks & mid face", items: [
      ["flat-cheeks", "Flat or sagging cheeks"], ["naso", "Nasolabial folds"], ["puffy", "Puffy face in the morning"], ["uneven-cheeks", "Uneven cheeks"] ] },
    { title: "Mouth & lower face", items: [
      ["jowls", "Jowls"], ["marionette", "Marionette lines"], ["mouth-corners", "Down-turned mouth corners"], ["lip-lines", "Lines around the lips"], ["lower-sagging", "Sagging lower face"] ] },
    { title: "Jaw & chin", items: [
      ["jawline", "Undefined jawline"], ["double-chin", "Double chin"], ["clenching", "Jaw clenching or tension"], ["asymmetry", "Face asymmetry (one side lower)"] ] },
    { title: "Neck", items: [
      ["neck-lines", "Neck lines (tech neck)"], ["neck-skin", "Sagging neck skin"], ["neck-tension", "Neck tension or stiffness"] ] },
    { title: "Shoulders & upper posture", items: [
      ["forward-head", "Head forward"], ["neck-hump", "Neck hump"], ["rounded-shoulders", "Rounded shoulders"], ["uneven-shoulders", "Uneven shoulders"], ["shoulder-tension", "Shoulder tension"], ["tight-chest", "Tight or closed chest"] ] },
    { title: "Chest & décolleté", items: [
      ["chest-wrinkles", "Chest wrinkles (décolleté)"], ["bust-lift", "A fuller, more lifted bust"] ] },
    { title: "Hands", items: [
      ["hands", "Hands that look older or dry"] ] },
    { title: "Whole face", items: [
      ["overall-sagging", "Overall sagging"], ["face-tension", "Face tension or stress"], ["expression-habits", "Frowning or squinting habits"] ] },
  ],

  // the daily practice is for everyone
  DAILY_WHY: "Every day, 10 minutes. The 7 weekly sessions work your posture, neck and face, so you don't have to overthink it.",

  // Jaouhara's rules: if she chose one of these → these programs, and why (in Jaouhara's voice)
  RULES: [
    { when: ["jowls", "marionette", "mouth-corners", "lower-sagging"], programs: ["lower", "neck", "posture"],
      why: "The pull on your lower face often comes from your neck, chest and shoulders, so we work all of them." },
    { when: ["hooded", "bags", "dark-circles", "crows-feet", "hollow-eyes", "uneven-eyes", "low-brows"], programs: ["eyes", "forehead"],
      why: "Your eyes and your forehead work together: when the forehead releases, the eye area opens and lifts." },
    { when: ["neck-lines", "neck-skin", "neck-tension", "forward-head", "neck-hump", "rounded-shoulders", "uneven-shoulders", "shoulder-tension", "tight-chest"], programs: ["posture", "neck"],
      why: "Everything is connected: your neck and shoulders depend on your posture and your chest." },
    // the rules below are suggestions, to confirm with Jaouhara
    { when: ["forehead-lines", "frown-lines", "uneven-brows", "expression-habits"], programs: ["forehead"],
      why: "We release the forehead so it stops pulling and creasing." },
    { when: ["naso", "flat-cheeks", "uneven-cheeks", "lip-lines"], programs: ["midface"],
      why: "When the cheeks and the upper jaw lift, the smile lines and the lines around the lips soften." },
    { when: ["double-chin", "jawline", "clenching"], programs: ["lower", "neck"],
      why: "A defined jawline and chin start with a relaxed jaw and a free neck." },
    { when: ["overall-sagging", "puffy", "face-tension", "asymmetry"], programs: ["full", "neck", "posture"],
      why: "We work the whole face and free what holds it: your neck and posture." },
    { when: ["chest-wrinkles", "bust-lift"], programs: ["bust"],
      why: "Your bust and décolleté have their own program." },
    { when: ["hands"], programs: ["hands"],
      why: "Soft, smoother-looking hands have their own program." },
  ],

  // from her photos: a clear head or shoulder tilt adds the posture programs
  PHOTO_RULE: { programs: ["posture", "neck"],
    why: "Your photo shows your head or shoulders tilting, and your face sits on them." },

  // build the plan: [{ key, name, why, for:[labels] }]
  build(goals, photoTilt) {
    const label = {}; this.GROUPS.forEach(g => g.items.forEach(([k, t]) => label[k] = t));
    const out = [{ key: "daily", name: this.PROGRAMS.daily, why: this.DAILY_WHY, for: [] }], seen = { daily: out[0] };
    const add = (keys, why, forLabels) => keys.forEach(k => {
      if (!this.PROGRAMS[k]) return;
      if (seen[k]) { forLabels.forEach(f => seen[k].for.includes(f) || seen[k].for.push(f)); return; }
      seen[k] = { key: k, name: this.PROGRAMS[k], soon: this.SOON[k] || "", inside: this.INSIDE[k] || "", why, for: forLabels.slice() }; out.push(seen[k]);
    });
    this.RULES.forEach(r => { const hit = r.when.filter(w => (goals || []).includes(w)); if (hit.length) add(r.programs, r.why, hit.map(h => label[h])); });
    if (photoTilt) add(this.PHOTO_RULE.programs, this.PHOTO_RULE.why, ["your photo"]);
    return out;
  },
};
