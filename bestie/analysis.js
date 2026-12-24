/* =========================================================
   Face Bestie · analysis engine (free, runs on the member's phone)
   Face lines, cheek/jowl fullness, resting expression, photo-quality
   checks, and posture from the side and full-body photos.
   ========================================================= */
import { FilesetResolver, FaceLandmarker, PoseLandmarker } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs";

/* ---------------------------------------------------------
   LEVELS · Jaouhara's calibration, all in one place.
   [slight, focus]: below the first number = "Balanced",
   between = "Slight", from the second number = "Focus".
   To match her eye: she marks real photos balanced / slight /
   needs work, and these numbers are adjusted to agree.
   --------------------------------------------------------- */
export const LEVELS = {
  line:    [1.5, 3],   // brow, eye, cheek, lip, jaw lines · head tilt · shoulder, hip, knee lines (degrees)
  lower:   [3, 6],     // lower face, left vs right (%)
  volume:  [4, 8],     // cheek and jowl fullness, left vs right (%)
  expr:    [25, 45],   // resting frown / uneven mouth corners (score out of 100)
  fwdHead: [12, 20],   // head in front of the shoulders, side photo (degrees from vertical)
  roundSh: [6, 12],    // shoulders in front of the hips, side photo (degrees from vertical)
  shift:   [2, 4],     // body leaning to one side, front or back photo (% of height)
};

/* Photo-quality limits (when a photo is refused and why) */
export const QUALITY = {
  maxYaw: 8,          // face turned to the side (degrees)
  maxPitch: 14,       // chin up or down (degrees)
  minFace: 0.2,       // face height / photo height (front face photo)
  dark: 70, bright: 225,   // average light on the face (0–255)
  smile: 0.3, jawOpen: 0.2, blink: 0.55, browsUp: 0.5,
};

export const MET = {
  brows:"Brow line", eyes:"Eye line", cheeks:"Cheek line", lips:"Lip line", jaw:"Jaw line",
  head:"Head tilt", shoulders:"Shoulder line", lower:"Lower face, left vs right",
  cheekVol:"Cheek fullness, left vs right", jowlVol:"Jowl area, left vs right",
  frown:"Frown at rest", mouthPull:"Mouth corners at rest",
  fwdHead:"Head forward", roundSh:"Shoulders forward", bodySh:"Shoulder line (body)",
  hips:"Hip line", knees:"Knee line", shift:"Weight to one side",
};
export const FACE_ORDER = ["brows","eyes","cheeks","lips","jaw","head","shoulders","lower","cheekVol","jowlVol","frown","mouthPull"];
export const POSTURE_ORDER = ["fwdHead","roundSh","bodySh","hips","knees","shift"];
export const ORDER = [...FACE_ORDER, ...POSTURE_ORDER];
const KIND = { lower:"lower", cheekVol:"volume", jowlVol:"volume", frown:"expr", mouthPull:"expr", fwdHead:"fwdHead", roundSh:"roundSh", shift:"shift" };
export const unit = k => ["lower","cheekVol","jowlVol","shift"].includes(k) ? "%" : KIND[k] === "expr" ? "/100" : "°";
export const fmtV = (k, v) => KIND[k] === "expr" ? Math.abs(v).toFixed(0) : Math.abs(v).toFixed(1);
export function level(k, d){
  const [t1, t2] = LEVELS[KIND[k] || "line"], a = Math.abs(d);
  return a < t1 ? ["ok","Balanced"] : a < t2 ? ["mid","Slight"] : ["hi","Focus"];
}

/* ---------------------------------------------------------
   Models
   --------------------------------------------------------- */
let face, pose;
export const ready = (async () => {
  const files = await FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm");
  const opts = path => ({ baseOptions:{ modelAssetPath:path, delegate:"CPU" }, runningMode:"IMAGE" });
  face = await FaceLandmarker.createFromOptions(files, { ...opts("https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"),
    numFaces:1, outputFaceBlendshapes:true, outputFacialTransformationMatrixes:true });
  pose = await PoseLandmarker.createFromOptions(files, { ...opts("https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task"), numPoses:1 });
})();

const R2D = 180 / Math.PI;
const deg = (a,b) => Math.atan2(b.y-a.y, b.x-a.x) * R2D;   // + = image-right lower = person's LEFT lower (photo not mirrored)
const px = (p,img) => ({ x:p.x*img.naturalWidth, y:p.y*img.naturalHeight, v:p.visibility });
const mean = a => a.reduce((s,x) => s+x, 0) / a.length;
const median = a => { const s = [...a].sort((x,y) => x-y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m-1]+s[m]) / 2; };

/* Lines are measured with several point pairs and averaged (steadier than one pair).
   First index = person's RIGHT side, second = person's LEFT side. */
const MULTI = {
  brows:  [[70,300],[105,334],[66,296]],
  eyes:   [[33,263],[133,362],[468,473]],      // outer corners, inner corners, pupils
  cheeks: [[50,280],[116,345],[123,352]],
  lips:   [[61,291],[78,308]],
  jaw:    [[172,397],[136,365],[150,379]],
};
export const PAIRS = { brows:[105,334], eyes:[33,263], cheeks:[50,280], lips:[61,291], jaw:[172,397] };   // the lines drawn on the photo
const CHEEK_R = [234,93,132], CHEEK_L = [454,323,361];
const JOWL_R  = [172,136,150], JOWL_L = [397,365,379];

function faceLight(img, L){
  const xs = L.map(p => p.x), ys = L.map(p => p.y);
  const x0 = Math.max(0, Math.min(...xs)), y0 = Math.max(0, Math.min(...ys));
  const w = Math.min(img.naturalWidth, Math.max(...xs)) - x0, h = Math.min(img.naturalHeight, Math.max(...ys)) - y0;
  if(w < 4 || h < 4) return null;
  const c = document.createElement("canvas"); c.width = c.height = 48;
  const g = c.getContext("2d", { willReadFrequently:true });
  g.drawImage(img, x0, y0, w, h, 0, 0, 48, 48);
  try{
    const d = g.getImageData(0, 0, 48, 48).data; let s = 0;
    for(let i = 0; i < d.length; i += 4) s += .299*d[i] + .587*d[i+1] + .114*d[i+2];
    return s / (d.length/4);
  }catch(e){ return null; }        // image from another site without permission: skip the light check
}

/* Front face photo → lines, fullness, resting expression, quality */
export function analyseFace(img){
  const f = face.detect(img);
  if(!f.faceLandmarks || !f.faceLandmarks.length)
    return { found:false, issues:[{ code:"noface", msg:"I can't find your face. Face the camera in good light, with your whole face in the photo." }] };
  const L = f.faceLandmarks[0].map(p => px(p,img));
  const out = { found:true, L, tilts:{}, issues:[] };

  // head position from the 3D face model
  const m = f.facialTransformationMatrixes && f.facialTransformationMatrixes[0] && f.facialTransformationMatrixes[0].data;
  if(m){ out.yaw = Math.asin(Math.max(-1, Math.min(1, -m[2]))) * R2D; out.pitch = Math.atan2(m[6], m[10]) * R2D; }

  // lines (relative to the head's own axis, so a tilted head doesn't tilt every line)
  out.headTilt = deg(L[10], L[152]) - 90;
  for(const k in MULTI) out.tilts[k] = mean(MULTI[k].map(([a,b]) => deg(L[a], L[b]))) - out.headTilt;
  out.tilts.head = out.headTilt;

  // lower face, left vs right (eye corner → jaw, along the face axis)
  const faceH = Math.hypot(L[152].x-L[10].x, L[152].y-L[10].y);
  const ux = (L[152].x-L[10].x)/faceH, uy = (L[152].y-L[10].y)/faceH;
  const along = (p,q) => ((q.x-p.x)*ux + (q.y-p.y)*uy) / faceH;
  const right = along(L[33], L[172]), left = along(L[263], L[397]);
  out.lowerDiff = (left - right) / ((left + right)/2) * 100;

  // cheek and jowl fullness: distance from the face's midline, left vs right.
  // The face is first turned back to straight in 3D, so a small head turn doesn't fake a fuller side
  // (tested on her before/after photos: a 13° turn showed 60% without this, 13% with it).
  const t = (out.yaw || 0) / R2D, ct = Math.cos(t), st = Math.sin(t), W = img.naturalWidth;
  const S = f.faceLandmarks[0].map(q => ({ x:q.x*W*ct + q.z*W*st, y:q.y*img.naturalHeight }));
  const sl = Math.hypot(S[152].x-S[10].x, S[152].y-S[10].y), sx = (S[152].x-S[10].x)/sl, sy = (S[152].y-S[10].y)/sl;
  const across = i => Math.abs((S[i].x-S[10].x)*sy - (S[i].y-S[10].y)*sx);
  const side = (R, Lft) => { const r = mean(R.map(across)), l = mean(Lft.map(across)); return (l - r) / ((l + r)/2) * 100; };
  out.cheekVol = side(CHEEK_R, CHEEK_L);
  out.jowlVol  = side(JOWL_R, JOWL_L);

  // resting expression (52 facial muscle readings)
  const B = {}; ((f.faceBlendshapes && f.faceBlendshapes[0] && f.faceBlendshapes[0].categories) || []).forEach(c => B[c.categoryName] = c.score);
  if(Object.keys(B).length){
    out.frown = ((B.browDownLeft||0) + (B.browDownRight||0)) / 2 * 100;
    out.mouthPull = Math.max(Math.abs((B.mouthSmileLeft||0) - (B.mouthSmileRight||0)), Math.abs((B.mouthFrownLeft||0) - (B.mouthFrownRight||0)), Math.abs((B.mouthPressLeft||0) - (B.mouthPressRight||0))) * 100;
  }

  // shoulders, from the same photo
  const p = pose.detect(img);
  if(p.landmarks && p.landmarks.length){
    const P = p.landmarks[0];
    if(P[11].visibility > .5 && P[12].visibility > .5){ out.sh = [px(P[12],img), px(P[11],img)]; out.tilts.shoulders = deg(out.sh[0], out.sh[1]); }
  }

  // photo-quality checks
  const Q = QUALITY, iss = out.issues;
  if(out.yaw !== undefined && Math.abs(out.yaw) > Q.maxYaw) iss.push({ code:"turned", msg:"Your face is turned a little to the side. Look straight at the camera, with your nose in the middle." });
  if(out.pitch !== undefined && Math.abs(out.pitch) > Q.maxPitch) iss.push({ code:"pitch", msg:"Your chin is a little up or down. Keep your chin level and the phone at eye height." });
  if(Object.keys(B).length && (Math.max(B.mouthSmileLeft||0, B.mouthSmileRight||0) > Q.smile || (B.jawOpen||0) > Q.jawOpen || Math.max(B.eyeBlinkLeft||0, B.eyeBlinkRight||0) > Q.blink || (B.browInnerUp||0) > Q.browsUp))
    iss.push({ code:"expr", msg:"Relax your face: no smile, mouth closed, eyes open, brows soft." });
  if(faceH / img.naturalHeight < Q.minFace) iss.push({ code:"far", msg:"You're a little far. Come closer so your face fills about a third of the photo." });
  const light = faceLight(img, L);
  if(light !== null && light < Q.dark) iss.push({ code:"dark", msg:"The photo is too dark. Face a window or a soft light." });
  if(light !== null && light > Q.bright) iss.push({ code:"bright", msg:"There's too much light on your face. Move away from direct light." });
  return out;
}

/* The numbers saved for a front face photo */
export function faceMetrics(r){
  if(!r || !r.found) return null;
  const o = { ...r.tilts, lower:r.lowerDiff, cheekVol:r.cheekVol, jowlVol:r.jowlVol };
  if(r.frown !== undefined){ o.frown = r.frown; o.mouthPull = r.mouthPull; }
  return o;
}

/* Full-body photos → posture */
export function analysePose(img, slot){
  const p = pose.detect(img);
  const fail = msg => ({ found:false, issues:[{ code:"nobody", msg }] });
  if(!p.landmarks || !p.landmarks.length) return fail("I can't find your body. Step back so your whole body fits, from your head to your feet, in good light.");
  const P = p.landmarks[0].map(q => px(q,img)), vis = i => (P[i].v ?? 0) > .5;
  const out = { found:true, P, metrics:{}, issues:[] };
  const side = slot.endsWith("left") || slot.endsWith("right");
  const feet = side ? (vis(27) || vis(28)) : (vis(27) && vis(28));
  if(!vis(0) && !vis(7) && !vis(8) || !feet) out.issues.push({ code:"crop", msg:"Step back so your whole body fits, from the top of your head to your feet." });
  const shW = Math.abs(P[11].x - P[12].x), torso = Math.abs((P[11].y+P[12].y)/2 - (P[23].y+P[24].y)/2) || 1;
  if(side && shW / torso > .45) out.issues.push({ code:"notside", msg:"Turn fully to the side, so the camera sees your profile." });
  if(!side && shW / torso < .35) out.issues.push({ code:"notfront", msg:slot === "body-back" ? "Turn your back fully to the camera." : "Face the camera, shoulders square." });

  if(side){
    const pick = (a,b) => (P[a].v ?? 0) >= (P[b].v ?? 0) ? P[a] : P[b];
    const ear = pick(7,8), sh = pick(11,12), hip = pick(23,24);
    const dir = Math.sign(P[0].x - ear.x) || 1;          // which way she faces in the photo
    out.metrics.fwdHead = Math.atan2((ear.x - sh.x)*dir, sh.y - ear.y) * R2D;
    out.metrics.roundSh = Math.atan2((sh.x - hip.x)*dir, hip.y - sh.y) * R2D;
    out.lines = [[hip, sh], [sh, ear]];
  } else {
    // + = person's LEFT lower. Front photo: her left is on the image's right; back photo: the opposite.
    const flip = slot === "body-back" ? -1 : 1;
    const tilt = (a,b) => { const [l,r] = P[a].x < P[b].x ? [P[a],P[b]] : [P[b],P[a]]; return deg(l, r) * flip; };
    if(vis(11) && vis(12)) out.metrics.bodySh = tilt(11,12);
    if(vis(23) && vis(24)) out.metrics.hips = tilt(23,24);
    if(vis(25) && vis(26)) out.metrics.knees = tilt(25,26);
    if(vis(27) && vis(28)){
      const top = Math.min(P[0].y, P[11].y), bot = Math.max(P[27].y, P[28].y), H = bot - top || 1;
      out.metrics.shift = (((P[11].x+P[12].x)/2) - ((P[27].x+P[28].x)/2)) / H * 100 * flip;
    }
    out.lines = [[P[12],P[11]], [P[24],P[23]], [P[26],P[25]]];
  }
  return out;
}

/* Several photos taken in a row → keep the best one, average the numbers of the good ones */
export function pickBest(shots, kind){
  const ok = shots.filter(s => s.r && s.r.found);
  if(!ok.length) return { index:0, metrics:null, issues:(shots[0] && shots[0].r && shots[0].r.issues) || [] };
  const minIss = Math.min(...ok.map(s => s.r.issues.length));
  const good = ok.filter(s => s.r.issues.length === minIss);
  const best = good[good.length >> 1];
  const mOf = s => kind === "face" ? faceMetrics(s.r) : s.r.metrics;
  const all = good.map(mOf).filter(Boolean), metrics = {};
  for(const k of new Set(all.flatMap(o => Object.keys(o)))){
    const v = all.map(o => o[k]).filter(x => typeof x === "number" && isFinite(x));
    if(v.length) metrics[k] = median(v);
  }
  return { index:shots.indexOf(best), metrics, issues:best.r.issues };
}

/* A check-in's numbers: one part per photo (front face, body front/back/sides), combined.
   Older check-ins without parts are read as their front face photo. */
export function mergePart(metrics, slot, part){
  const parts = { ...((metrics && metrics.parts) || {}) };
  if(metrics && !metrics.parts){ const legacy = { ...metrics }; if(Object.keys(legacy).length) parts["face-front"] = legacy; }
  if(part) parts[slot] = part; else delete parts[slot];
  const acc = {};
  for(const m of Object.values(parts)) for(const [k,v] of Object.entries(m)) if(typeof v === "number" && isFinite(v)) (acc[k] ||= []).push(v);
  if(!Object.keys(acc).length) return null;
  const out = { parts };
  for(const k in acc) out[k] = mean(acc[k]);
  return out;
}
