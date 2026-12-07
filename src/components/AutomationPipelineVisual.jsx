"use client";

/*
 * AutomationPipelineVisual — a pure-CSS isometric animation showing how every
 * automation on the platform works: work arrives (trigger), the AI agent
 * processes it under the AI Bridge arch, everything pauses at the human
 * approval gate, approved work leaves as an external action, and outcomes
 * accumulate on the results board. No video files, no dependencies — the whole
 * scene is divs and keyframes. Self-contained: styles inject with the component
 * and every class/keyframe is abv- prefixed against collisions.
 */
import { useEffect, useRef } from "react";

const CSS = `

/* ============ AI Bridge — automation pipeline isometric visual ============
   Pure CSS 3D. Scene space: x = flow direction, y = depth, z = up.
   Camera fixed: scale then rotateX(60) rotateZ(-45) — orthographic isometric.
   Visible cuboid faces in this projection: top, south (+y), west (-x).
   Loop: 12s, three work items offset by 4s; cyclic props run 4s cycles. */

.abv-root {
  --navy: #050d2e;
  --cyan: #00d4ff;
  --blue: #0066ff;
  --purple: #7c3aed;
  --amber: #f5b53f;
  --paper: #eef2fa;
  --loop: 12s;
  --step: 4s;
}

.abv-root * { margin: 0; padding: 0; box-sizing: border-box; }


.abv { position: relative; width: 980px; height: 620px; }

.abv::before {
  content: "";
  position: absolute;
  inset: 8% 4%;
  background: radial-gradient(ellipse at 50% 62%, rgba(0,102,255,.16), rgba(0,212,255,.05) 55%, transparent 75%);
  pointer-events: none;
}

.abv-abv-stage {
  position: absolute;
  left: 50%;
  top: 46%;
  width: 0;
  height: 0;
  transform-style: preserve-3d;
  transform: scale(1.26) rotateX(60deg) rotateZ(-45deg);
}
.abv-abv-stage * { transform-style: preserve-3d; position: absolute; }

/* ---------- floor slab ---------- */
.abv-floor {
  width: 880px; height: 480px;
  left: -440px; top: -240px;
  transform: translateZ(-2px);
  background:
    repeating-linear-gradient(0deg, rgba(0,212,255,.05) 0 1px, transparent 1px 40px),
    repeating-linear-gradient(90deg, rgba(0,212,255,.05) 0 1px, transparent 1px 40px),
    linear-gradient(135deg, #071131, #04091f);
  border-radius: 18px;
  box-shadow: 0 0 0 1px rgba(0,212,255,.14), inset 0 0 60px rgba(0,0,0,.5);
}
.abv-floor-edge {
  width: 880px; height: 480px;
  left: -440px; top: -240px;
  transform: translateZ(-14px);
  background: #02061a;
  border-radius: 18px;
}

/* ---------- conveyor deck ---------- */
.abv-deck {
  width: 700px; height: 64px;
  left: -350px; top: -32px;
  transform: translateZ(10px);
  background: linear-gradient(180deg, #0d1c44, #081231);
  border-radius: 8px;
  box-shadow: 0 0 0 1px rgba(0,212,255,.18);
}
.abv-deck-line {
  width: 700px; height: 3px;
  left: -350px;
  transform: translateZ(11px);
  background: linear-gradient(90deg, transparent, rgba(0,212,255,.5), transparent);
}
.abv-deck-line.abv-l1 { top: -24px; }
.abv-deck-line.abv-l2 { top: 21px; }

/* intake / dispatch pads */
.abv-pad {
  width: 90px; height: 90px;
  transform: translateZ(8px);
  border-radius: 50%;
}
.abv-pad.abv-intake {
  left: -420px; top: 30px;
  background: radial-gradient(circle, rgba(0,212,255,.12), rgba(0,212,255,.02) 70%);
  box-shadow: 0 0 0 1px rgba(0,212,255,.25);
}
.abv-pad.abv-dispatch {
  left: 285px; top: -45px;
  background: radial-gradient(circle, rgba(124,58,237,.14), rgba(124,58,237,.02) 70%);
  box-shadow: 0 0 0 1px rgba(124,58,237,.35);
}
.abv-ripple {
  width: 90px; height: 90px;
  left: -420px; top: 30px;
  transform: translateZ(9px);
  border-radius: 50%;
  border: 2px solid rgba(0,212,255,.5);
  animation: abvkf-rippleOut var(--step) linear infinite;
}
.abv-flash {
  width: 90px; height: 90px;
  left: 285px; top: -45px;
  transform: translateZ(9px);
  border-radius: 50%;
  border: 2px solid rgba(124,58,237,.6);
  animation: abvkf-flashOut var(--step) linear infinite;
}

/* ---------- generic cuboid (faces: top, south, west — the visible three) ---------- */
.abv-cub { position: absolute; }
.abv-cub .abv-f { position: absolute; }
.abv-cub .abv-top  { width: var(--w); height: var(--d); left: calc(var(--w) / -2); top: calc(var(--d) / -2); transform: translateZ(var(--h)); background: var(--ct); }
.abv-cub .abv-left { width: var(--w); height: var(--h); left: calc(var(--w) / -2); top: calc(var(--d) / 2); transform-origin: top center; transform: rotateX(90deg); background: var(--cl); }
.abv-cub .abv-right{ width: var(--h); height: var(--d); left: calc(var(--w) / -2); top: calc(var(--d) / -2); transform-origin: left center; transform: rotateY(-90deg); background: var(--cr); }

/* ---------- AI core arch ---------- */
.abv-arch-pillar {
  --w: 26px; --d: 26px; --h: 118px;
  --ct: #2c4d94; --cl: #1d3a76; --cr: #122452;
  left: -110px;
}
.abv-arch-pillar.abv-p1 { top: -64px; transform: translateZ(10px); }
.abv-arch-pillar.abv-p2 { top: 50px;  transform: translateZ(10px); }
.abv-beam {
  --w: 30px; --d: 146px; --h: 24px;
  --ct: #2c4d94; --cl: #22408a; --cr: #16305f;
  left: -110px; top: -7px;
  transform: translateZ(126px);
}
/* AI Bridge logo on the beam's west face — vertical plane facing -x.
   Construction mirrors .abv-cub .abv-right: hinge on left, rotateY(-90). */
.abv-beam-logo {
  width: 20px; height: 128px;
  left: -125px; top: -71px;
  transform-origin: left center;
  transform: translateZ(127px) rotateY(-90deg);
  background-image: url("data:image/png;base64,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");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  filter: drop-shadow(0 0 5px rgba(0,212,255,.75));
}
/* glow curtain inside the arch */
.abv-core-curtain {
  width: 8px; height: 118px;
  left: -114px; top: -59px;
  transform: translateZ(64px);
  background: linear-gradient(180deg, rgba(0,212,255,0), rgba(0,212,255,.3), rgba(0,212,255,0));
  animation: abvkf-curtainPulse var(--step) linear infinite;
}
/* floating particles inside the core */
.abv-spark {
  width: 5px; height: 5px;
  border-radius: 50%;
  background: var(--cyan);
  box-shadow: 0 0 8px 2px rgba(0,212,255,.8);
  left: -112px;
}
.abv-spark.abv-s1 { animation: abvkf-sparkFloat1 var(--step) linear infinite; }
.abv-spark.abv-s2 { animation: abvkf-sparkFloat2 var(--step) linear infinite; }

/* ---------- approval checkpoint: boom gate across the belt ---------- */
.abv-gate-post {
  --w: 18px; --d: 18px; --h: 56px;
  --ct: #8a6820; --cl: #6b4f16; --cr: #45330e;
  left: 40px; top: -58px;
  transform: translateZ(10px);
}
/* pivot cap */
.abv-gate-cap {
  --w: 24px; --d: 24px; --h: 8px;
  --ct: #a67c28; --cl: #7a5c1d; --cr: #4a3a12;
  left: 40px; top: -58px;
  transform: translateZ(62px);
}
/* the portcullis: a striped vertical panel spanning the belt, raised on approval.
   Vertical plane facing +y, built like a cuboid south face (hinge top, rotateX(90)). */
.abv-portcullis {
  animation: abvkf-gateLift var(--step) cubic-bezier(.5,0,.3,1) infinite;
}
.abv-portcullis .abv-panel {
  width: 42px; height: 86px;
  left: 40px; top: -43px;
  transform-origin: left center;
  transform: rotateY(-90deg);
  background: repeating-linear-gradient(180deg, var(--amber) 0 7px, #14204a 7px 14px);
  box-shadow: 0 0 8px rgba(0,0,0,.45);
}
/* hologram check over the paused item */
.abv-holo-wrap {
  width: 46px; height: 46px;
  left: 17px; top: -23px;
  transform: translateZ(92px) rotateZ(45deg) rotateX(-60deg);
}
.abv-holo {
  width: 46px; height: 46px;
  border-radius: 50%;
  animation: abvkf-holoPop var(--step) linear infinite;
}
.abv-holo::after {
  content: "";
  position: absolute; inset: 5px;
  border-radius: 50%;
  background: rgba(0,255,157,.12);
  border: 2px solid rgba(0,255,157,.7);
  box-shadow: 0 0 14px rgba(0,255,157,.35);
}
.abv-holo .abv-tick {
  position: absolute;
  left: 14px; top: 21px;
  width: 17px; height: 10px;
  border-left: 3.5px solid #00ff9d;
  border-bottom: 3.5px solid #00ff9d;
  transform: rotate(-45deg);
  filter: drop-shadow(0 0 4px rgba(0,255,157,.9));
}

/* ---------- results monolith ---------- */
.abv-mono {
  --w: 112px; --d: 30px; --h: 118px;
  --ct: #22408a; --cl: #1a3168; --cr: #0e1e48;
  left: 290px; top: 128px;
  transform: translateZ(2px);
}
/* bars drawn on the south face: plane hinged at the face's top edge */
.abv-mono-bars {
  width: 112px; height: 118px;
  left: 234px; top: 143px;
  transform-origin: top center;
  transform: rotateX(90deg);
}
.abv-mbar {
  position: absolute;
  top: 0;
  width: 13px;
  background: linear-gradient(180deg, var(--cyan), var(--blue));
  border-radius: 0 0 2px 2px;
  box-shadow: 0 0 8px rgba(0,212,255,.5);
}
.abv-mbar.abv-b1 { left: 17px; animation: abvkf-barGrow1 var(--loop) ease-in-out infinite; }
.abv-mbar.abv-b2 { left: 40px; animation: abvkf-barGrow2 var(--loop) ease-in-out infinite; }
.abv-mbar.abv-b3 { left: 63px; animation: abvkf-barGrow3 var(--loop) ease-in-out infinite; }
.abv-mbar.abv-b4 { left: 86px; animation: abvkf-barGrow4 var(--loop) ease-in-out infinite; }
/* result particle: a copy of every outcome streams into the monolith */
.abv-rec {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: #4be1ff;
  box-shadow: 0 0 10px 3px rgba(0,212,255,.8);
  animation: abvkf-recFly var(--step) linear infinite;
  opacity: 0;
}

/* ---------- work items ---------- */
.abv-item {
  left: 0; top: 0;
  animation: abvkf-itemTravelDoc var(--loop) linear infinite;
}
.abv-env { animation-name: abvkf-itemTravelEnv; }
.abv-cube { animation-name: abvkf-itemTravelCube; }
.abv-item .abv-body {
  --w: 34px; --d: 24px; --h: 22px;
  --ct: var(--paper); --cl: #c3cddd; --cr: #97a3b8;
  animation: abvkf-itemRock var(--loop) linear infinite;
}
.abv-item .abv-shell {
  --w: 36px; --d: 26px; --h: 24px;
  --ct: rgba(0,212,255,.85); --cl: rgba(0,170,220,.85); --cr: rgba(0,120,180,.85);
  opacity: 0;
  filter: drop-shadow(0 0 6px rgba(0,212,255,.7));
  animation: abvkf-shellIn var(--loop) linear infinite;
}
.abv-item.abv-i1 { animation-delay: 0s; }
.abv-item.abv-i2 { animation-delay: -4s; }
.abv-item.abv-i3 { animation-delay: -8s; }
.abv-item.abv-i2 .abv-body, .abv-item.abv-i2 .abv-shell, .abv-item.abv-i2 .abv-doc { animation-delay: -4s; }
.abv-item.abv-i3 .abv-body, .abv-item.abv-i3 .abv-shell, .abv-item.abv-i3 .abv-doc { animation-delay: -8s; }
.abv-item .abv-doc {
  width: 22px; height: 14px;
  left: -11px; top: -7px;
  transform: translateZ(23px);
  background: repeating-linear-gradient(180deg, rgba(5,13,46,.65) 0 1.5px, transparent 1.5px 3.5px);
  animation: abvkf-docFade var(--loop) linear infinite;
}

/* ---------- keyframes ---------- */
@keyframes abvkf-itemTravelDoc {
  0%    { transform: translate3d(-375px, 75px, 12px) scale(0); opacity: 0; }
  3%    { transform: translate3d(-375px, 75px, 12px) scale(1.15); opacity: 1; }
  5%    { transform: translate3d(-375px, 75px, 12px) scale(1); }
  8%    { transform: translate3d(-375px, 75px, 12px); }
  14%   { transform: translate3d(-318px, 0px, 12px); }
  44%   { transform: translate3d(6px, 0px, 12px); }
  56%   { transform: translate3d(6px, 0px, 12px); }
  66%   { transform: translate3d(322px, 0px, 12px); }
  70%   { transform: translate3d(330px, 30px, 90px); opacity: 1; }
  77%   { transform: translate3d(298px, 108px, 135px) scale(.85); opacity: 1; }
  82%   { transform: translate3d(290px, 122px, 128px) scale(.5); opacity: 0; }
  100%  { transform: translate3d(290px, 122px, 128px) scale(0); opacity: 0; }
}
@keyframes abvkf-itemTravelEnv {
  0%    { transform: translate3d(-375px, 75px, 12px) scale(0); opacity: 0; }
  3%    { transform: translate3d(-375px, 75px, 12px) scale(1.15); opacity: 1; }
  5%    { transform: translate3d(-375px, 75px, 12px) scale(1); }
  8%    { transform: translate3d(-375px, 75px, 12px); }
  14%   { transform: translate3d(-318px, 0px, 12px); }
  44%   { transform: translate3d(6px, 0px, 12px); }
  56%   { transform: translate3d(6px, 0px, 12px); }
  66%   { transform: translate3d(322px, 0px, 12px); }
  70%   { transform: translate3d(352px, -14px, 60px); }
  78%   { transform: translate3d(430px, -60px, 190px) scale(.7); opacity: 1; }
  82%   { transform: translate3d(470px, -90px, 260px) scale(.4); opacity: 0; }
  100%  { transform: translate3d(470px, -90px, 260px) scale(0); opacity: 0; }
}
@keyframes abvkf-itemTravelCube {
  0%    { transform: translate3d(-375px, 75px, 12px) scale(0); opacity: 0; }
  3%    { transform: translate3d(-375px, 75px, 12px) scale(1.15); opacity: 1; }
  5%    { transform: translate3d(-375px, 75px, 12px) scale(1); }
  8%    { transform: translate3d(-375px, 75px, 12px); }
  14%   { transform: translate3d(-318px, 0px, 12px); }
  44%   { transform: translate3d(6px, 0px, 12px); }
  56%   { transform: translate3d(6px, 0px, 12px); }
  66%   { transform: translate3d(322px, 0px, 12px); }
  70%   { transform: translate3d(318px, -40px, 70px); opacity: 1; }
  76%   { transform: translate3d(268px, -122px, 46px) scale(.9); opacity: 1; }
  80%   { transform: translate3d(252px, -124px, 24px) scale(.85); opacity: 0; }
  100%  { transform: translate3d(252px, -124px, 24px) scale(0); opacity: 0; }
}
@keyframes abvkf-itemRock {
  0%, 100% { transform: rotateZ(0deg); }
  70%   { transform: rotateZ(0deg); }
  78%   { transform: rotateZ(24deg); }
  82%   { transform: rotateZ(30deg); }
}
@keyframes abvkf-shellIn {
  0%, 26%  { opacity: 0; }
  32%, 82% { opacity: 1; }
  86%, 100%{ opacity: 0; }
}
@keyframes abvkf-docFade {
  0%, 26%  { opacity: 1; }
  32%, 100%{ opacity: 0; }
}

/* items pass the AI core at ~30% of 12s = 3.6s → mod 4 = 3.6/4 = 90% of step */
@keyframes abvkf-curtainPulse {
  0%, 68%  { opacity: .25; }
  86%      { opacity: 1; }
  100%     { opacity: .25; }
}
@keyframes abvkf-sparkFloat1 {
  0%   { transform: translate3d(0, -30px, 30px); opacity: 0; }
  74%  { opacity: 0; }
  82%  { opacity: 1; }
  100% { transform: translate3d(0, 30px, 90px); opacity: 0; }
}
@keyframes abvkf-sparkFloat2 {
  0%   { transform: translate3d(0, 20px, 80px); opacity: 0; }
  76%  { opacity: 0; }
  84%  { opacity: 1; }
  100% { transform: translate3d(0, -25px, 35px); opacity: 0; }
}

/* gate pause: item holds 44–56% of 12s = 5.28–6.72s → mod 4 = 1.28–2.72s.
   In the 4s cycle: stay down to ~32%, open 36–62%, close by ~72%. */
@keyframes abvkf-gateLift {
  0%, 58%  { transform: translateZ(12px); }
  68%, 90% { transform: translateZ(56px); }
  100%     { transform: translateZ(12px); }
}
@keyframes abvkf-holoPop {
  0%, 36%  { opacity: 0; transform: scale(.4); }
  44%, 62% { opacity: 1; transform: scale(1); }
  70%, 100%{ opacity: 0; transform: scale(1.25); }
}

/* launch completes ~78% of 12s = 9.36s → mod 4 = 1.36s; result particle follows */
@keyframes abvkf-recFly {
  0%, 36%  { transform: translate3d(322px, 0px, 30px) scale(.6); opacity: 0; }
  42%      { opacity: 1; }
  62%      { transform: translate3d(300px, 100px, 130px) scale(1); opacity: 1; }
  72%, 100%{ transform: translate3d(290px, 122px, 130px) scale(.4); opacity: 0; }
}
@keyframes abvkf-barGrow1 { 0%,100% { height: 26px; } 50% { height: 34px; } }
@keyframes abvkf-barGrow2 { 0%,100% { height: 44px; } 50% { height: 52px; } }
@keyframes abvkf-barGrow3 { 0%,100% { height: 62px; } 50% { height: 74px; } }
@keyframes abvkf-barGrow4 { 0%,100% { height: 84px; } 50% { height: 96px; } }

@keyframes abvkf-rippleOut {
  0%   { transform: translateZ(9px) scale(.3); opacity: 0; }
  12%  { opacity: .8; }
  55%  { transform: translateZ(9px) scale(1.25); opacity: 0; }
  100% { transform: translateZ(9px) scale(1.25); opacity: 0; }
}
@keyframes abvkf-flashOut {
  0%, 55%  { transform: translateZ(9px) scale(.3); opacity: 0; }
  66%      { opacity: .9; }
  100%     { transform: translateZ(9px) scale(1.3); opacity: 0; }
}

/* ---------- legend ---------- */
.abv-legend {
  display: flex;
  gap: 26px;
  margin-top: 6px;
  color: #7f93c4;
  font-size: 11px;
  letter-spacing: .14em;
  text-transform: uppercase;
}
.abv-legend span { display: flex; align-items: center; gap: 7px; }
.abv-legend i { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }


/* ---------- enrichment: visible work, typed outputs, distinct destinations ---------- */



/* task pad north-east of the belt end: where actionable tasks land */
.abv-taskpad {
  width: 76px; height: 60px;
  left: 218px; top: -128px;
  transform: translateZ(9px);
  background: radial-gradient(circle, rgba(0, 255, 157, .1), rgba(0, 255, 157, .02) 70%);
  border-radius: 12px;
  box-shadow: 0 0 0 1px rgba(0, 255, 157, .3);
}
.abv-tc {
  --w: 15px; --d: 13px; --h: 13px;
  --ct: rgba(0,255,157,.75); --cl: rgba(0,200,120,.75); --cr: rgba(0,140,90,.75);
  filter: drop-shadow(0 0 4px rgba(0,255,157,.5));
}
.abv-tc1 { left: 234px; top: -114px; transform: translateZ(10px); }
.abv-tc2 { left: 254px; top: -104px; transform: translateZ(10px); }

/* typed items */
.abv-env .abv-body {
  --ct: #f2e3c2; --cl: #d4bc8f; --cr: #a88f63;
  --h: 15px;
}
.abv-env .abv-shell { --h: 17px; }
.abv-cube .abv-body {
  --w: 24px; --d: 20px; --h: 20px;
  --ct: #b99df5; --cl: #8f6de0; --cr: #6a4bbd;
}
.abv-cube .abv-shell { --w: 26px; --d: 22px; --h: 22px; }
/* envelope flap chevron on the top face */
.abv-flap {
  width: 30px; height: 20px;
  left: -15px; top: -10px;
  transform: translateZ(16px);
  background:
    linear-gradient(to top right, transparent 49.4%, rgba(120, 85, 40, .75) 49.4% 50.6%, transparent 50.6%),
    linear-gradient(to top left, transparent 49.4%, rgba(120, 85, 40, .75) 49.4% 50.6%, transparent 50.6%);
  animation: abvkf-docFade var(--loop) linear infinite;
}
.abv-env.abv-i2 .abv-flap { animation-delay: -4s; }


/* ---------- stations along the belt ---------- */

/* permanent billboarded station labels */
.abv-station {
  width: 0; height: 0;
  transform: translateZ(58px) rotateZ(45deg) rotateX(-60deg);
}
.abv-pill {
  position: absolute;
  left: 0; top: 0;
  transform: translate(-50%, -50%);
  display: flex; align-items: center; gap: 5px;
  padding: 4px 9px;
  background: rgba(4, 10, 32, .88);
  border: 1px solid rgba(0, 212, 255, .4);
  border-radius: 999px;
  box-shadow: 0 0 10px rgba(0, 212, 255, .15);
  font-size: 9.5px; font-weight: 700; letter-spacing: .12em;
  color: #9fdcff;
  white-space: nowrap;
}
.abv-pill b {
  display: flex; align-items: center; justify-content: center;
  width: 13px; height: 13px;
  border-radius: 50%;
  background: rgba(0, 212, 255, .18);
  color: #00d4ff;
  font-size: 8px;
}

/* READ station: scanner frame + beam + wisps (item passes ~55% of step) */
.abv-readpost {
  --w: 12px; --d: 12px; --h: 52px;
  --ct: #2c4d94; --cl: #1d3a76; --cr: #122452;
  left: -270px;
  transform: translateZ(10px);
}
.abv-rp1 { top: -46px; }
.abv-rp2 { top: 34px; }
.abv-readbeam {
  width: 4px; height: 80px;
  left: -272px; top: -40px;
  transform: translateZ(38px);
  background: linear-gradient(180deg, transparent, rgba(0,212,255,.55), transparent);
  box-shadow: 0 0 10px rgba(0,212,255,.35);
  animation: abvkf-readScan var(--step) linear infinite;
  opacity: 0;
}
@keyframes abvkf-readScan {
  0%, 50%  { opacity: 0; }
  55%      { opacity: 1; }
  66%, 100%{ opacity: 0; }
}
.abv-wisp {
  width: 4px; height: 4px;
  border-radius: 50%;
  background: #4be1ff;
  box-shadow: 0 0 6px 2px rgba(0,212,255,.7);
  left: -272px;
  opacity: 0;
}
.abv-w1 { animation: abvkf-wisp1 var(--step) linear infinite; }
.abv-w2 { animation: abvkf-wisp2 var(--step) linear infinite; }
@keyframes abvkf-wisp1 {
  0%, 54%  { transform: translate3d(0, -6px, 14px); opacity: 0; }
  58%      { opacity: 1; }
  72%, 100%{ transform: translate3d(0, -12px, 58px); opacity: 0; }
}
@keyframes abvkf-wisp2 {
  0%, 56%  { transform: translate3d(0, 8px, 14px); opacity: 0; }
  60%      { opacity: 1; }
  74%, 100%{ transform: translate3d(0, 14px, 52px); opacity: 0; }
}

/* WRITE station: drafting gantry + lines streaming onto the item (~21% of step) */
.abv-writepost {
  --w: 10px; --d: 10px; --h: 42px;
  --ct: #2c4d94; --cl: #1d3a76; --cr: #122452;
  left: -35px;
  transform: translateZ(10px);
}
.abv-wp1 { top: -46px; }
.abv-wp2 { top: 34px; }
.abv-stream {
  width: 12px; height: 2px;
  left: -41px;
  background: linear-gradient(90deg, #4be1ff, transparent);
  box-shadow: 0 0 5px rgba(0,212,255,.6);
  opacity: 0;
}
.abv-st1 { animation: abvkf-stream1 var(--step) linear infinite; }
.abv-st2 { animation: abvkf-stream2 var(--step) linear infinite; }
.abv-st3 { animation: abvkf-stream3 var(--step) linear infinite; }
@keyframes abvkf-stream1 {
  0%, 16%  { transform: translate3d(0, -14px, 74px); opacity: 0; }
  19%      { opacity: 1; }
  30%, 100%{ transform: translate3d(0, -8px, 26px); opacity: 0; }
}
@keyframes abvkf-stream2 {
  0%, 19%  { transform: translate3d(0, 0px, 74px); opacity: 0; }
  22%      { opacity: 1; }
  33%, 100%{ transform: translate3d(0, 2px, 26px); opacity: 0; }
}
@keyframes abvkf-stream3 {
  0%, 22%  { transform: translate3d(0, 12px, 74px); opacity: 0; }
  25%      { opacity: 1; }
  36%, 100%{ transform: translate3d(0, 10px, 26px); opacity: 0; }
}

.abv-root { width: 100%; overflow: hidden; }
.abv-scaler { transform-origin: top left; width: 980px; margin: 0 auto; }
@media (prefers-reduced-motion: reduce) {
  .abv-root .abv-stage *, .abv-root .abv-stage { animation-play-state: paused !important; }
}
`;

export function AutomationPipelineVisual({ showLegend = true }) {
  const outerRef = useRef(null);
  const scalerRef = useRef(null);

  useEffect(() => {
    const outer = outerRef.current;
    const scaler = scalerRef.current;
    if (!outer || !scaler) return;
    const fit = () => {
      const s = Math.min(1, outer.clientWidth / 980);
      scaler.style.transform = `scale(${s})`;
      outer.style.height = `${Math.round((showLegend ? 680 : 620) * s)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(outer);
    return () => ro.disconnect();
  }, [showLegend]);

  return (
    <div className="abv-root" ref={outerRef} role="img"
      aria-label="Animation of an automation pipeline: work arrives, the AI agent processes it, a human approves it at a gate, and the finished action leaves while results accumulate.">
      <style>{CSS}</style>
      <div className="abv-scaler" ref={scalerRef}>
        <div className="abv" style={{ margin: "0 auto" }}>
        <div className="abv-abv-stage">
            <div className="abv-floor-edge"></div>
            <div className="abv-floor"></div>

            <div className="abv-deck"></div>
            <div className="abv-deck-line abv-l1"></div>
            <div className="abv-deck-line abv-l2"></div>

            <div className="abv-pad abv-intake"></div>
            <div className="abv-ripple"></div>
            <div className="abv-pad abv-dispatch"></div>
            <div className="abv-flash"></div>

            {/* AI core arch */}
            <div className="abv-cub abv-arch-pillar abv-p1"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div>
            <div className="abv-cub abv-arch-pillar abv-p2"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div>
            <div className="abv-cub abv-beam"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div>
            <div className="abv-beam-logo"></div>
            <div className="abv-core-curtain"></div>
            <div className="abv-spark abv-s1"></div>
            <div className="abv-spark abv-s2"></div>

            {/* approval boom gate */}
            <div className="abv-cub abv-gate-post"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div>
            <div className="abv-cub abv-gate-cap"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div>
            <div className="abv-cub abv-gate-post" style={{ top: "46px" }}><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div>
            <div className="abv-portcullis"><div className="abv-panel"></div></div>
            <div className="abv-holo-wrap"><div className="abv-holo"><div className="abv-tick"></div></div></div>

            {/* results monolith */}
            <div className="abv-cub abv-mono"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div>
            <div className="abv-mono-bars">
              <div className="abv-mbar abv-b1"></div><div className="abv-mbar abv-b2"></div><div className="abv-mbar abv-b3"></div><div className="abv-mbar abv-b4"></div>
            </div>
                    <div className="abv-taskpad"></div>
            <div className="abv-tcubes"><div className="abv-cub abv-tc abv-tc1"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div><div className="abv-cub abv-tc abv-tc2"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div></div>
    <div className="abv-rec"></div>

                    {/* station labels — permanent billboarded signs along the belt */}
            <div className="abv-station" style={{ left: "-390px", top: "118px" }}><div className="abv-pill"><b>1</b>TRIGGER</div></div>
            <div className="abv-station" style={{ left: "-276px", top: "58px" }}><div className="abv-pill"><b>2</b>READ</div></div>
            <div className="abv-station" style={{ left: "-110px", top: "92px" }}><div className="abv-pill"><b>3</b>THINK</div></div>
            <div className="abv-station" style={{ left: "-45px", top: "58px" }}><div className="abv-pill"><b>4</b>WRITE</div></div>
            <div className="abv-station" style={{ left: "40px", top: "92px" }}><div className="abv-pill"><b>5</b>APPROVE</div></div>
            <div className="abv-station" style={{ left: "292px", top: "-70px" }}><div className="abv-pill"><b>6</b>ACT</div></div>

            {/* READ station: scanner frame, sweeping beam, data wisps */}
            <div className="abv-cub abv-readpost abv-rp1"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div>
            <div className="abv-cub abv-readpost abv-rp2"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div>
            <div className="abv-readbeam"></div>
            <div className="abv-wisp abv-w1"></div>
            <div className="abv-wisp abv-w2"></div>

            {/* WRITE station: drafting gantry, lines streaming onto the item */}
            <div className="abv-cub abv-writepost abv-wp1"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div>
            <div className="abv-cub abv-writepost abv-wp2"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div>
            <div className="abv-stream abv-st1"></div>
            <div className="abv-stream abv-st2"></div>
            <div className="abv-stream abv-st3"></div>

    {/* work items */}
            <div className="abv-item abv-i1"><div className="abv-cub abv-body"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div><div className="abv-cub abv-shell"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div><div className="abv-doc"></div></div>
            <div className="abv-item abv-i2 abv-env"><div className="abv-cub abv-body"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div><div className="abv-cub abv-shell"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div><div className="abv-flap"></div></div>
            <div className="abv-item abv-i3 abv-cube"><div className="abv-cub abv-body"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div><div className="abv-cub abv-shell"><div className="abv-f abv-top"></div><div className="abv-f abv-left"></div><div className="abv-f abv-right"></div></div></div>
          </div>
        </div>
        {showLegend && (
        <div className="abv-legend">
          <span><i style={{ background: "#eef2fa" }}></i>Trigger</span>
          <span><i style={{ background: "#00d4ff" }}></i>AI agent</span>
          <span><i style={{ background: "#f5b53f" }}></i>Human approval</span>
          <span><i style={{ background: "#7c3aed" }}></i>Action</span>
          <span><i style={{ background: "#00ff9d" }}></i>Results</span>
        </div>
        )}
      </div>
    </div>
  );
}

export default AutomationPipelineVisual;
