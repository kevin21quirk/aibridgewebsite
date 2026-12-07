"use client";

/*
 * AutomationPipelineVisual — a pure-CSS isometric animation that follows ONE typical
 * job through an automation, end to end: an enquiry arrives, the agent reads it,
 * researches it, decides, drafts a response, stops for human approval, acts, and
 * records the outcome. Eight stations along a conveyor, one per step, and a step
 * strip underneath that lights up in sync so every stage is readable.
 *
 * No video, no dependencies: divs and keyframes. Every class and keyframe is
 * abv-prefixed and every rule is scoped under .abv-root.
 *
 * Scene space: x = flow direction, y = depth (+y is toward the camera), z = up.
 * One 24s loop, eight 3s steps; every animation shares that duration so the
 * scene and the step strip can never drift apart.
 */
import { useEffect, useRef } from "react";

const LOGO = "data:image/png;base64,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";

const STEPS = [
  { t: "Trigger", d: "A new enquiry lands in your inbox — or a schedule fires. The job starts itself." },
  { t: "Read", d: "The agent reads it and pulls out who is asking, for what, and by when." },
  { t: "Research", d: "It checks your knowledge base and the web for the facts it needs." },
  { t: "Decide", d: "It weighs the evidence and plans the right response." },
  { t: "Draft", d: "It writes the reply, quote or report — in your voice." },
  { t: "Approve", d: "Everything pauses. Nothing leaves the business until a person says yes." },
  { t: "Act", d: "The email sends, records update and follow-up tasks are created." },
  { t: "Record", d: "Every step is logged and the outcome lands on your dashboard." },
];

const P = 100 / STEPS.length;
/* where the job stops for each of the first seven steps (x along the belt) */
const SX = [-320, -225, -130, -35, 60, 135, 250];
const LABEL_X = [-320, -225, -130, -35, 60, 150, 250, 385];
const BELT_Z = 8;

const NAVY = ["#2a4b93", "#1c3876", "#132a5c"];
const DEEP = ["#17346e", "#11285a", "#0b1b42"];
const AMBER = ["#c9962f", "#8f6c21", "#5e4614"];
const CREAM = ["#f4e8cc", "#d9c59c", "#b39b6c"];
const CYAN = ["rgba(70,222,255,.96)", "rgba(0,172,226,.96)", "rgba(0,126,186,.96)"];
const GREEN = ["#3dffb5", "#12c784", "#0b8f5f"];
const PALE = ["#e3f1ff", "#b4cdea", "#8aa6c9"];
const SLAB = ["#071131", "#040b25", "#030819"];
const BELT = ["#0d1c44", "#0a1637", "#070f29"];

const pct = (n) => `${Math.round(n * 100) / 100}%`;
const at = (x, y, z, s) => `transform: translate3d(${x}px, ${y}px, ${z}px)${s === undefined ? "" : ` scale3d(${s}, ${s}, ${s})`};`;

/* a glowing dot that makes one trip per loop between two points */
const trip = (name, t0, t1, a, b) => `
@keyframes ${name} {
  0%, ${pct(t0)} { ${at(...a, 0.001)} }
  ${pct(t0 + 0.7)} { ${at(...a, 1)} }
  ${pct(t1 - 0.7)} { ${at(...b, 1)} }
  ${pct(t1)}, 100% { ${at(...b, 0.001)} }
}`;

/* highlight that is on only while step i is the active one */
const onKf = (i) => {
  const a = i * P;
  const b = a + P;
  return `
@keyframes abvkf-on-${i} {
  ${i > 0 ? `0%, ${pct(a)} { opacity: 0; }` : ""}
  ${pct(a + 1)}, ${pct(b - 0.5)} { opacity: 1; }
  ${i < STEPS.length - 1 ? `${pct(b + 0.5)}, 100% { opacity: 0; }` : ""}
}
.abv-root .abv-on-${i} { animation: abvkf-on-${i} var(--abv-loop) linear infinite; }`;
};

/* progress bar: fills during step i, stays full until the loop restarts */
const progKf = (i) => {
  const a = i * P;
  const b = Math.min(a + P, 99.6);
  return `
@keyframes abvkf-prog-${i} {
  0%, ${pct(a)} { transform: scaleX(0); }
  ${pct(b)}, 99.6% { transform: scaleX(1); }
  100% { transform: scaleX(0); }
}
.abv-root .abv-prog-${i} { animation: abvkf-prog-${i} var(--abv-loop) linear infinite; }`;
};

const lineKf = (j) => {
  const a = 55.5 + j * 1.2;
  return `
@keyframes abvkf-line-${j} {
  0%, ${pct(a)} { transform: scaleX(0); }
  ${pct(a + 1.2)}, 100% { transform: scaleX(1); }
}
.abv-root .abv-line-${j} { animation: abvkf-line-${j} var(--abv-loop) linear infinite; }`;
};

const CSS = `
.abv-root { --abv-loop: 24s; width: 100%; font-family: inherit; }
.abv-root *, .abv-root *::before, .abv-root *::after { box-sizing: border-box; }

.abv-root .abv-scene { position: relative; width: 100%; overflow: hidden; }
.abv-root .abv-scaler { position: absolute; left: 0; top: 0; transform-origin: top left; }
.abv-root .abv-canvas { position: relative; width: 980px; height: 560px; }
.abv-root .abv-canvas::before {
  content: ""; position: absolute; inset: 10% 6%;
  background: radial-gradient(ellipse at 50% 58%, rgba(0,102,255,.18), rgba(0,212,255,.05) 55%, transparent 75%);
  pointer-events: none;
}

.abv-root .abv-3d, .abv-root .abv-box, .abv-root .abv-box > div { position: absolute; transform-style: preserve-3d; }
.abv-root .abv-3d, .abv-root .abv-box { left: 0; top: 0; }
.abv-root .abv-stage { left: 50%; top: 52%; width: 0; height: 0; transform: scale(1.06) rotateX(60deg) rotateZ(-45deg); }

/* cuboid: the three faces this camera can see — top, south (+y), west (-x) */
.abv-root .abv-ft { width: var(--w); height: var(--d); left: calc(var(--w) / -2); top: calc(var(--d) / -2); transform: translateZ(var(--h)); background: var(--ct); }
.abv-root .abv-fs { width: var(--w); height: var(--h); left: calc(var(--w) / -2); top: calc(var(--d) / 2); transform-origin: top center; transform: rotateX(90deg); background: var(--cs); }
.abv-root .abv-fw { width: var(--h); height: var(--d); left: calc(var(--w) / -2); top: calc(var(--d) / -2); transform-origin: left center; transform: rotateY(-90deg); background: var(--cw); }

.abv-root .abv-floor {
  background:
    repeating-linear-gradient(0deg, rgba(0,212,255,.05) 0 1px, transparent 1px 40px),
    repeating-linear-gradient(90deg, rgba(0,212,255,.05) 0 1px, transparent 1px 40px),
    linear-gradient(135deg, #081437, #040a22);
  box-shadow: inset 0 0 0 1px rgba(0,212,255,.16), inset 0 0 80px rgba(0,0,0,.45);
}
.abv-root .abv-belt {
  background:
    repeating-linear-gradient(90deg, rgba(0,212,255,.10) 0 2px, transparent 2px 22px),
    linear-gradient(180deg, #10224f, #0a1637);
  box-shadow: inset 0 0 0 1px rgba(0,212,255,.28);
}
.abv-root .abv-slabtop { box-shadow: inset 0 0 0 1px rgba(0,212,255,.45); }

/* flat things lying on the floor */
.abv-root .abv-lead { width: 1px; background: linear-gradient(180deg, rgba(0,212,255,.45), rgba(0,212,255,.08)); }
.abv-root .abv-ring { width: 88px; height: 88px; margin: -44px 0 0 -44px; border-radius: 50%; }
.abv-root .abv-ring-in { border: 1px solid rgba(0,212,255,.35); background: radial-gradient(circle, rgba(0,212,255,.10), transparent 70%); }
.abv-root .abv-ring-out { border: 1px solid rgba(124,58,237,.5); background: radial-gradient(circle, rgba(124,58,237,.14), transparent 70%); }
.abv-root .abv-pulse-in { border: 2px solid rgba(0,212,255,.7); animation: abvkf-pulse-in var(--abv-loop) linear infinite; }
.abv-root .abv-pulse-out { border: 2px solid rgba(160,110,255,.8); animation: abvkf-pulse-out var(--abv-loop) linear infinite; }
.abv-root .abv-taskpad {
  width: 74px; height: 60px; margin: -30px 0 0 -37px; border-radius: 10px;
  border: 1px solid rgba(0,255,157,.4); background: rgba(0,255,157,.06);
}
@keyframes abvkf-pulse-in {
  0% { transform: translate3d(${SX[0]}px, 0, 1px) scale(.5); opacity: .9; }
  6% { transform: translate3d(${SX[0]}px, 0, 1px) scale(1.4); opacity: 0; }
  6.1% { transform: translate3d(${SX[0]}px, 0, 1px) scale(.5); opacity: .9; }
  12%, 100% { transform: translate3d(${SX[0]}px, 0, 1px) scale(1.4); opacity: 0; }
}
@keyframes abvkf-pulse-out {
  0%, 79% { transform: translate3d(${SX[6]}px, 0, 1px) scale(.5); opacity: 0; }
  79.5% { opacity: .95; }
  84%, 100% { transform: translate3d(${SX[6]}px, 0, 1px) scale(1.45); opacity: 0; }
}

/* billboards: flat elements turned to face the camera */
.abv-root .abv-bb { width: 0; height: 0; }
.abv-root .abv-bbr { position: absolute; left: 0; top: 0; width: 0; height: 0; transform: rotateZ(45deg) rotateX(-60deg); }
.abv-root .abv-c { position: absolute; left: 0; top: 0; transform: translate(-50%, -50%); }

/* station labels */
.abv-root .abv-pill {
  position: relative; display: flex; align-items: center; gap: 6px;
  padding: 4px 11px 4px 5px; border-radius: 999px;
  background: rgba(5,12,36,.94); border: 1px solid rgba(120,150,210,.38);
  color: #d3e0f8; font-size: 10.5px; font-weight: 700; letter-spacing: .13em; line-height: 1; white-space: nowrap;
}
.abv-root .abv-pill-n {
  display: flex; align-items: center; justify-content: center; flex: none;
  width: 16px; height: 16px; border-radius: 50%;
  background: rgba(0,212,255,.18); color: #00d4ff; font-size: 9px; letter-spacing: 0;
}
.abv-root .abv-pill-glow {
  position: absolute; inset: -1px; border-radius: 999px; border: 1px solid #00d4ff;
  box-shadow: 0 0 14px rgba(0,212,255,.6), inset 0 0 10px rgba(0,212,255,.2); opacity: 0;
}
.abv-root .abv-gate .abv-pill-n { background: rgba(245,181,63,.2); color: #f5b53f; }
.abv-root .abv-gate .abv-pill-glow { border-color: #f5b53f; box-shadow: 0 0 14px rgba(245,181,63,.6), inset 0 0 10px rgba(245,181,63,.2); }

/* glowing dots */
.abv-root .abv-dot { display: block; width: 7px; height: 7px; border-radius: 50%; background: #7fe9ff; box-shadow: 0 0 10px 3px rgba(0,212,255,.8); }
.abv-root .abv-dot-w { background: #fff; box-shadow: 0 0 9px 3px rgba(190,225,255,.8); }

/* the job itself */
.abv-root .abv-item { animation: abvkf-item var(--abv-loop) cubic-bezier(.45,0,.3,1) infinite; }
@keyframes abvkf-item {
  0% { ${at(SX[0], 0, BELT_Z, 0.001)} }
  2.5% { ${at(SX[0], 0, BELT_Z, 1.14)} }
  4%, 12.5% { ${at(SX[0], 0, BELT_Z, 1)} }
  16.5%, 25% { ${at(SX[1], 0, BELT_Z, 1)} }
  29%, 37.5% { ${at(SX[2], 0, BELT_Z, 1)} }
  41.5%, 50% { ${at(SX[3], 0, BELT_Z, 1)} }
  54%, 62.5% { ${at(SX[4], 0, BELT_Z, 1)} }
  66.5%, 75% { ${at(SX[5], 0, BELT_Z, 1)} }
  79%, 87.5% { ${at(SX[6], 0, BELT_Z, 1)} }
  92% { ${at(366, 0, 56, 0.3)} }
  93.5%, 100% { ${at(372, 0, 56, 0.001)} }
}
.abv-root .abv-flap {
  width: 30px; height: 22px; left: -15px; top: -11px; transform: translateZ(14.5px);
  background:
    linear-gradient(to top right, transparent 48.6%, rgba(120,85,40,.8) 48.6% 51.4%, transparent 51.4%),
    linear-gradient(to top left, transparent 48.6%, rgba(120,85,40,.8) 48.6% 51.4%, transparent 51.4%);
  animation: abvkf-flap var(--abv-loop) linear infinite;
}
@keyframes abvkf-flap { 0%, 43% { opacity: 1; } 47%, 100% { opacity: 0; } }
.abv-root .abv-shell > div { opacity: 0; animation: abvkf-shell var(--abv-loop) linear infinite; }
@keyframes abvkf-shell { 0%, 43% { opacity: 0; } 47%, 100% { opacity: 1; } }
.abv-root .abv-sheet {
  width: 24px; height: 18px; left: -12px; top: -9px; padding: 3px;
  background: #fff; border-radius: 1px; box-shadow: 0 0 8px rgba(255,255,255,.45);
  animation: abvkf-sheet var(--abv-loop) linear infinite;
}
.abv-root .abv-sheet span { display: block; height: 2px; margin-bottom: 1.6px; background: #17346e; transform-origin: left center; }
@keyframes abvkf-sheet {
  0%, 54% { transform: translateZ(34px); opacity: 0; }
  55.5%, 60.5% { transform: translateZ(34px); opacity: 1; }
  62%, 100% { transform: translateZ(16.5px); opacity: 1; }
}

/* 2 — read: scanner beam */
.abv-root .abv-beam {
  width: 36px; height: 60px; top: -30px; transform-origin: left center;
  background: linear-gradient(90deg, rgba(0,212,255,.05), rgba(0,212,255,.6));
  box-shadow: 0 0 12px rgba(0,212,255,.45);
  animation: abvkf-beam var(--abv-loop) linear infinite;
}
@keyframes abvkf-beam {
  0%, 16.5% { transform: translate3d(${SX[1] - 18}px, 0, ${BELT_Z}px) rotateY(-90deg); opacity: 0; }
  17.5% { transform: translate3d(${SX[1] - 18}px, 0, ${BELT_Z}px) rotateY(-90deg); opacity: 1; }
  20.5% { transform: translate3d(${SX[1] + 18}px, 0, ${BELT_Z}px) rotateY(-90deg); opacity: 1; }
  23.5% { transform: translate3d(${SX[1] - 18}px, 0, ${BELT_Z}px) rotateY(-90deg); opacity: 1; }
  24.5%, 100% { transform: translate3d(${SX[1] - 18}px, 0, ${BELT_Z}px) rotateY(-90deg); opacity: 0; }
}

/* 3 — research: knowledge base + web */
.abv-root .abv-globe {
  position: relative; width: 30px; height: 30px; border-radius: 50%;
  border: 1.5px solid #00d4ff; box-shadow: 0 0 10px rgba(0,212,255,.45);
  animation: abvkf-globe var(--abv-loop) linear infinite;
}
.abv-root .abv-globe::before { content: ""; position: absolute; inset: -1.5px 7px; border-radius: 50%; border: 1.5px solid #00d4ff; }
.abv-root .abv-globe::after { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 1.5px; margin-top: -.75px; background: #00d4ff; }
@keyframes abvkf-globe { 0%, 28% { opacity: .35; } 30%, 37% { opacity: 1; } 39%, 100% { opacity: .35; } }

/* 4 — decide: the AI Bridge arch */
.abv-root .abv-logo {
  width: 24px; height: 108px; left: -13px; top: -54px; transform-origin: left center;
  transform: translateX(-.6px) rotateY(-90deg);
  background: url("${LOGO}") center / contain no-repeat;
}
.abv-root .abv-curtain {
  width: 92px; height: 70px; top: -35px; transform-origin: left center;
  transform: translate3d(${SX[3]}px, 0, ${BELT_Z}px) rotateY(-90deg);
  background: linear-gradient(180deg, rgba(0,212,255,0), rgba(0,212,255,.55), rgba(0,212,255,0));
  animation: abvkf-curtain var(--abv-loop) linear infinite;
}
@keyframes abvkf-curtain { 0%, 41% { opacity: .14; } 44%, 47% { opacity: 1; } 50%, 100% { opacity: .14; } }

/* 5 — draft: plotter head */
.abv-root .abv-head { animation: abvkf-head var(--abv-loop) ease-in-out infinite; }
@keyframes abvkf-head {
  0%, 55% { ${at(SX[4], 0, 52)} }
  56.5% { ${at(SX[4], -22, 52)} }
  58% { ${at(SX[4], 22, 52)} }
  59.5% { ${at(SX[4], -22, 52)} }
  61%, 100% { ${at(SX[4], 0, 52)} }
}

/* 6 — approve: the gate */
.abv-root .abv-panel {
  width: 38px; height: 74px; top: -37px; transform-origin: left center;
  background: repeating-linear-gradient(180deg, #f5b53f 0 8px, #14204a 8px 16px);
  box-shadow: 0 0 8px rgba(0,0,0,.45);
  animation: abvkf-panel var(--abv-loop) cubic-bezier(.5,0,.3,1) infinite;
}
@keyframes abvkf-panel {
  0%, 72% { transform: translate3d(168px, 0, 10px) rotateY(-90deg); }
  74%, 80% { transform: translate3d(168px, 0, 58px) rotateY(-90deg); }
  83%, 100% { transform: translate3d(168px, 0, 10px) rotateY(-90deg); }
}
.abv-root .abv-icon { position: relative; width: 36px; height: 36px; border-radius: 50%; opacity: 0; }
.abv-root .abv-pause { border: 2px solid #f5b53f; background: rgba(245,181,63,.14); box-shadow: 0 0 14px rgba(245,181,63,.4); animation: abvkf-pause var(--abv-loop) linear infinite; }
.abv-root .abv-pause::before, .abv-root .abv-pause::after { content: ""; position: absolute; top: 10px; width: 4px; height: 12px; border-radius: 1px; background: #f5b53f; }
.abv-root .abv-pause::before { left: 10px; }
.abv-root .abv-pause::after { right: 10px; }
.abv-root .abv-check { border: 2px solid #00ff9d; background: rgba(0,255,157,.14); box-shadow: 0 0 16px rgba(0,255,157,.45); animation: abvkf-check var(--abv-loop) linear infinite; }
.abv-root .abv-check::after { content: ""; position: absolute; left: 9px; top: 9px; width: 14px; height: 8px; border-left: 3px solid #00ff9d; border-bottom: 3px solid #00ff9d; transform: rotate(-45deg); }
@keyframes abvkf-pause {
  0%, 66% { opacity: 0; transform: scale(.5); }
  67.5%, 69.5% { opacity: 1; transform: scale(1); }
  70.5%, 100% { opacity: 0; transform: scale(.5); }
}
@keyframes abvkf-check {
  0%, 70% { opacity: 0; transform: scale(.5); }
  71%, 74% { opacity: 1; transform: scale(1); }
  75.5%, 100% { opacity: 0; transform: scale(1.3); }
}

/* 7 — act: the email leaves, tasks are created */
.abv-root .abv-mail { animation: abvkf-mail var(--abv-loop) cubic-bezier(.4,0,.6,1) infinite; }
@keyframes abvkf-mail {
  0%, 79.5% { ${at(SX[6], 0, 30, 0.001)} }
  80.5% { ${at(SX[6], 0, 34, 1)} }
  86% { ${at(SX[6], -150, 108, 0.85)} }
  87.5%, 100% { ${at(SX[6], -170, 120, 0.001)} }
}
.abv-root .abv-mailflap {
  width: 22px; height: 16px; left: -11px; top: -8px; transform: translateZ(6.5px);
  background:
    linear-gradient(to top right, transparent 48%, rgba(120,85,40,.8) 48% 52%, transparent 52%),
    linear-gradient(to top left, transparent 48%, rgba(120,85,40,.8) 48% 52%, transparent 52%);
}
.abv-root .abv-task1 { animation: abvkf-task1 var(--abv-loop) cubic-bezier(.4,0,.6,1) infinite; }
.abv-root .abv-task2 { animation: abvkf-task2 var(--abv-loop) cubic-bezier(.4,0,.6,1) infinite; }
@keyframes abvkf-task1 {
  0%, 80.5% { ${at(SX[6], 0, 30, 0.001)} }
  81.5% { ${at(SX[6], -8, 40, 1)} }
  83% { ${at(SX[6] - 6, -48, 58, 1)} }
  85%, 97% { ${at(SX[6] - 12, -88, 1, 1)} }
  99%, 100% { ${at(SX[6] - 12, -88, 1, 0.001)} }
}
@keyframes abvkf-task2 {
  0%, 81.8% { ${at(SX[6], 0, 30, 0.001)} }
  82.8% { ${at(SX[6], -8, 40, 1)} }
  84.3% { ${at(SX[6] + 6, -44, 58, 1)} }
  86.3%, 97% { ${at(SX[6] + 12, -76, 1, 1)} }
  99%, 100% { ${at(SX[6] + 12, -76, 1, 0.001)} }
}

/* 8 — record: results board */
.abv-root .abv-board { width: 112px; height: 124px; transform-origin: left center; transform: translate3d(372px, -62px, 0) rotateY(-90deg); }
.abv-root .abv-bar {
  position: absolute; left: 8px; height: 15px; border-radius: 0 2px 2px 0;
  background: linear-gradient(90deg, #0066ff, #00d4ff); box-shadow: 0 0 8px rgba(0,212,255,.5);
  transform-origin: left center; animation: abvkf-bar var(--abv-loop) ease-in-out infinite;
}
@keyframes abvkf-bar {
  0% { transform: scaleX(1.18); }
  5%, 90% { transform: scaleX(1); }
  94%, 100% { transform: scaleX(1.18); }
}

/* ---------- the step strip ---------- */
.abv-root .abv-steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 14px 0 0; padding: 0; list-style: none; }
.abv-root .abv-step {
  position: relative; margin: 0; padding: 13px 14px 16px; border-radius: 12px; overflow: hidden;
  background: rgba(8,16,44,.6); border: 1px solid rgba(127,147,196,.2); text-align: left;
}
.abv-root .abv-step-glow {
  position: absolute; inset: 0; border-radius: 12px; border: 1px solid #00d4ff;
  background: rgba(0,212,255,.08); box-shadow: inset 0 0 24px rgba(0,212,255,.14); opacity: 0; pointer-events: none;
}
.abv-root .abv-step-head { position: relative; display: flex; align-items: center; gap: 8px; margin: 0 0 7px; }
.abv-root .abv-step-n {
  display: flex; align-items: center; justify-content: center; flex: none;
  width: 20px; height: 20px; border-radius: 50%;
  background: rgba(0,212,255,.16); color: #00d4ff; font-size: 11px; font-weight: 700; line-height: 1;
}
.abv-root .abv-step-t { color: #eef3ff; font-size: 12.5px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; line-height: 1.2; }
.abv-root .abv-step-d { position: relative; margin: 0; padding: 0; color: #9aabd0; font-size: 12.5px; line-height: 1.5; max-width: none; }
.abv-root .abv-step-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: rgba(127,147,196,.16); }
.abv-root .abv-step-fill { width: 100%; height: 100%; background: linear-gradient(90deg, #0066ff, #00d4ff); transform: scaleX(0); transform-origin: left center; }
.abv-root .abv-step-gate .abv-step-n { background: rgba(245,181,63,.18); color: #f5b53f; }
.abv-root .abv-step-gate .abv-step-glow { border-color: #f5b53f; background: rgba(245,181,63,.08); box-shadow: inset 0 0 24px rgba(245,181,63,.14); }
.abv-root .abv-step-gate .abv-step-fill { background: linear-gradient(90deg, #c9962f, #f5b53f); }
.abv-root .abv-dl-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin-top: 16px; }
.abv-root .abv-dl {
  display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; border-radius: 999px;
  border: 1px solid rgba(0,212,255,.5); background: rgba(0,212,255,.08);
  color: #7fe9ff; font-size: 13px; font-weight: 600; line-height: 1; text-decoration: none; cursor: pointer;
  transition: background .2s, border-color .2s, color .2s;
}
.abv-root .abv-dl:hover { background: rgba(0,212,255,.18); border-color: #00d4ff; color: #fff; }
.abv-root .abv-dl-note { color: #7f93c4; font-size: 12px; }
@media (max-width: 860px) { .abv-root .abv-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 460px) { .abv-root .abv-steps { grid-template-columns: minmax(0, 1fr); } }

@media (prefers-reduced-motion: reduce) {
  .abv-root *, .abv-root *::before, .abv-root *::after { animation-play-state: paused !important; }
}

${trip("abvkf-wisp-0", 18, 21.2, [SX[1], -8, 26], [SX[1], -8, 78])}
${trip("abvkf-wisp-1", 19.5, 22.7, [SX[1], 2, 26], [SX[1], 2, 82])}
${trip("abvkf-wisp-2", 21, 24.2, [SX[1], 10, 26], [SX[1], 10, 74])}
${[0, 1, 2, 3].map((j) => trip(`abvkf-fact-${j}`, 29.5 + j * 1.5, 32.7 + j * 1.5, [SX[2], -84, 44], [SX[2], -4, 26])).join("")}
${[0, 1, 2].map((j) => `.abv-root .abv-wisp-${j} { animation: abvkf-wisp-${j} var(--abv-loop) linear infinite; }`).join("\n")}
${[0, 1, 2, 3].map((j) => `.abv-root .abv-fact-${j} { animation: abvkf-fact-${j} var(--abv-loop) linear infinite; }`).join("\n")}
${[0, 1, 2, 3].map(lineKf).join("")}
${STEPS.map((_, i) => onKf(i) + progKf(i)).join("")}
`;

function Box({ x = 0, y = 0, z = 0, w, d, h, c, cls = "", topCls = "", children }) {
  return (
    <div
      className={`abv-box ${cls}`}
      style={{ transform: `translate3d(${x}px, ${y}px, ${z}px)`, "--w": `${w}px`, "--d": `${d}px`, "--h": `${h}px`, "--ct": c[0], "--cs": c[1], "--cw": c[2] }}
    >
      <div className={`abv-ft ${topCls}`} />
      <div className="abv-fs" />
      <div className="abv-fw" />
      {children}
    </div>
  );
}

/* a flat element standing at a point in the scene, turned to face the camera */
function Billboard({ x, y, z, children }) {
  return (
    <div className="abv-3d abv-bb" style={{ transform: `translate3d(${x}px, ${y}px, ${z}px) rotateZ(45deg) rotateX(-60deg)` }}>
      <div className="abv-c">{children}</div>
    </div>
  );
}

function Dot({ cls, white }) {
  return (
    <div className={`abv-3d ${cls}`}>
      <div className="abv-bbr">
        <div className="abv-c">
          <span className={`abv-dot${white ? " abv-dot-w" : ""}`} />
        </div>
      </div>
    </div>
  );
}

export function AutomationPipelineVisual({ showSteps = true, downloadHref }) {
  const sceneRef = useRef(null);
  const scalerRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const scaler = scalerRef.current;
    if (!scene || !scaler) return;
    const fit = () => {
      const s = Math.min(1, scene.clientWidth / 980);
      scaler.style.transform = `scale(${s})`;
      scaler.style.left = `${Math.max(0, (scene.clientWidth - 980 * s) / 2)}px`;
      scene.style.height = `${Math.round(560 * s)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(scene);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="abv-root">
      <style>{CSS}</style>
      <div
        className="abv-scene"
        ref={sceneRef}
        role="img"
        aria-label="Animation following one job through an automation: an enquiry arrives, the AI agent reads it, researches it, decides, drafts a response, pauses for human approval, then sends the email, creates tasks and records the result."
      >
        <div className="abv-scaler" ref={scalerRef}>
          <div className="abv-canvas">
            <div className="abv-3d abv-stage">
              <Box z={-14} w={880} d={400} h={14} c={SLAB} topCls="abv-floor" />
              <Box x={-25} w={650} d={56} h={BELT_Z} c={BELT} topCls="abv-belt" />

              {/* station labels, each tied to its station by a floor line */}
              {STEPS.map((s, i) => (
                <div key={`lead-${s.t}`} className="abv-3d abv-lead" style={{ left: `${LABEL_X[i]}px`, top: `${i === 7 ? 64 : 30}px`, height: `${i === 7 ? 30 : 64}px`, transform: "translateZ(1px)" }} />
              ))}
              {STEPS.map((s, i) => (
                <Billboard key={`pill-${s.t}`} x={LABEL_X[i]} y={106} z={16}>
                  <div className={`abv-pill${i === 5 ? " abv-gate" : ""}`}>
                    <div className={`abv-pill-glow abv-on-${i}`} />
                    <span className="abv-pill-n">{i + 1}</span>
                    <span>{s.t.toUpperCase()}</span>
                  </div>
                </Billboard>
              ))}

              {/* 1 — trigger: intake */}
              <div className="abv-3d abv-ring abv-ring-in" style={{ transform: `translate3d(${SX[0]}px, 0, 1px)` }} />
              <div className="abv-3d abv-ring abv-pulse-in" />

              {/* 2 — read: scanner */}
              <Box x={SX[1]} y={-40} w={10} d={10} h={52} c={NAVY} />
              <Box x={SX[1]} y={40} w={10} d={10} h={52} c={NAVY} />
              <Box x={SX[1]} z={52} w={10} d={90} h={6} c={NAVY} />
              <div className="abv-3d abv-beam" />
              <Dot cls="abv-wisp-0" />
              <Dot cls="abv-wisp-1" />
              <Dot cls="abv-wisp-2" />

              {/* 3 — research: knowledge base and the web */}
              <Box x={SX[2]} y={-84} z={0} w={50} d={50} h={9} c={DEEP} topCls="abv-slabtop" />
              <Box x={SX[2]} y={-84} z={13} w={50} d={50} h={9} c={DEEP} topCls="abv-slabtop" />
              <Box x={SX[2]} y={-84} z={26} w={50} d={50} h={9} c={DEEP} topCls="abv-slabtop" />
              <Billboard x={SX[2]} y={-84} z={70}>
                <div className="abv-globe" />
              </Billboard>
              <Dot cls="abv-fact-0" />
              <Dot cls="abv-fact-1" />
              <Dot cls="abv-fact-2" />
              <Dot cls="abv-fact-3" />

              {/* 4 — decide: the AI Bridge arch */}
              <Box x={SX[3]} y={-46} w={22} d={22} h={100} c={NAVY} />
              <Box x={SX[3]} y={46} w={22} d={22} h={100} c={NAVY} />
              <Box x={SX[3]} z={100} w={26} d={114} h={24} c={NAVY}>
                <div className="abv-logo" />
              </Box>
              <div className="abv-3d abv-curtain" />

              {/* 5 — draft: plotter */}
              <Box x={SX[4]} y={-40} w={8} d={8} h={62} c={NAVY} />
              <Box x={SX[4]} y={40} w={8} d={8} h={62} c={NAVY} />
              <Box x={SX[4]} z={62} w={8} d={88} h={6} c={NAVY} />
              <div className="abv-3d abv-head">
                <Box w={12} d={10} h={10} c={PALE} />
              </div>

              {/* 6 — approve: the human gate */}
              <Box x={168} y={-44} w={14} d={14} h={50} c={AMBER} />
              <Box x={168} y={44} w={14} d={14} h={50} c={AMBER} />
              <div className="abv-3d abv-panel" />
              <Billboard x={SX[5]} y={0} z={100}>
                <div className="abv-icon abv-pause" />
              </Billboard>
              <Billboard x={SX[5]} y={0} z={100}>
                <div className="abv-icon abv-check" />
              </Billboard>

              {/* 7 — act: email out, tasks created */}
              <div className="abv-3d abv-ring abv-ring-out" style={{ transform: `translate3d(${SX[6]}px, 0, 1px)` }} />
              <div className="abv-3d abv-ring abv-pulse-out" />
              <div className="abv-3d abv-taskpad" style={{ transform: `translate3d(${SX[6]}px, -82px, 1px)` }} />
              <div className="abv-3d abv-mail">
                <Box w={22} d={16} h={6} c={CREAM}>
                  <div className="abv-mailflap" />
                </Box>
              </div>
              <div className="abv-3d abv-task1">
                <Box w={13} d={13} h={12} c={GREEN} />
              </div>
              <div className="abv-3d abv-task2">
                <Box w={13} d={13} h={12} c={GREEN} />
              </div>

              {/* 8 — record: results board */}
              <Box x={385} w={24} d={124} h={112} c={NAVY} />
              <div className="abv-3d abv-board">
                {[34, 52, 70, 88].map((len, j) => (
                  <div key={len} className="abv-bar" style={{ top: `${15 + j * 26}px`, width: `${len}px` }} />
                ))}
              </div>

              {/* the job */}
              <div className="abv-3d abv-item">
                <Box w={30} d={22} h={14} c={CREAM} />
                <div className="abv-3d abv-flap" />
                <Box w={32} d={24} h={15} c={CYAN} cls="abv-shell" />
                <div className="abv-3d abv-sheet">
                  {[0, 1, 2, 3].map((j) => (
                    <span key={j} className={`abv-line-${j}`} style={{ width: j === 3 ? "60%" : "100%" }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showSteps && (
        <ol className="abv-steps">
          {STEPS.map((s, i) => (
            <li key={s.t} className={`abv-step${i === 5 ? " abv-step-gate" : ""}`}>
              <div className={`abv-step-glow abv-on-${i}`} />
              <div className="abv-step-head">
                <span className="abv-step-n">{i + 1}</span>
                <span className="abv-step-t">{s.t}</span>
              </div>
              <p className="abv-step-d">{s.d}</p>
              <div className="abv-step-bar">
                <div className={`abv-step-fill abv-prog-${i}`} />
              </div>
            </li>
          ))}
        </ol>
      )}

      {downloadHref && (
        <div className="abv-dl-row">
          <a className="abv-dl" href={downloadHref} download>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 21h14" />
            </svg>
            Download as video
          </a>
          <span className="abv-dl-note">MP4 · 24 seconds · the full workflow, step by step</span>
        </div>
      )}
    </div>
  );
}

export default AutomationPipelineVisual;
