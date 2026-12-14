import { mkdirSync, writeFileSync } from "node:fs";

const formula = `1 REF:front/3-4/profile/back+3 expressions,grey,flat light.Paste always:"MIA28,oval face,amber eyes,left-cheek mole,chin black bob,scarlet crop jacket,indigo jeans,white sneakers,1:6.5 head:body,#C0392B/#1B2A4A/#F5F0E6"
2 SHOT:"MIA+anchors,[1 action],[CU/MS/WS 35mm eye-level],[place+3 props],key-left 5600K,photoreal" Neg:new person,face-morph,age-change,extra fingers,text,logo
3 LOCK:seed42137;REF char-ref .85-1(--cw100);LoRA/adapter if any:15-20 REF crops,w.7,trigger MIA;same clothes/props/set;5-8s,1 action;last-frame→next first;match-cut motion;reject if frame1 hair/mole/outfit≠REF
4 VOICE:clone60-90s dry;lock ID,stability.55/similarity.85/style0;≤150wpm,≤12w/line,.3s pauses;VO first→lip-sync,check plosives;ambience-30dB,music-22dB under VO,SFX on action;master-14LUFS/-1dBTP
5 QC:max 16:9,upscale×2,48fps interp if smooth else24,denoise/deflicker;1080p H.264 16Mbps,AAC320k
6 FIX:drift↑cw/LoRA.8+shorten;fingers:hide hands/regen;voice:relock ID/settings;flicker:motion↓+deflicker
`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", formula, "utf8");
} catch {
  writeFileSync("./entry.txt", formula, "utf8");
}
console.log([...formula].length);
