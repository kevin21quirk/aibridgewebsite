import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize, Download } from 'lucide-react'
import { VOICE_ENVELOPE, VOICE_FPS } from './pqcVoiceEnvelope'

const SRC = '/ai_bridge_post_quantum_promo.mp4?v=4'
const LABEL = "AI Bridge Solutions video: why RSA and ECC encryption must evolve, the NIST post-quantum standards, and the five-step migration workflow from today's cryptography to post-quantum cryptography alongside the NCSC 2028, 2031 and 2035 milestones"

/* Mouth shape for an openness of 0 (closed) to 1 (wide). */
const lipsPath = (o) => {
  const w = 11 - o * 1.5, top = 79.5 - o * 1.2, bottom = 80.5 + o * 9
  return `M${60 - w} 80 Q60 ${top} ${60 + w} 80 Q60 ${bottom} ${60 - w} 80 Z`
}

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export default function PqcVideo() {
  const videoRef = useRef(null)
  const frameRef = useRef(null)
  const mouthRef = useRef(null)
  const teethRef = useRef(null)
  const headRef = useRef(null)
  const browsRef = useRef(null)
  const lidsRef = useRef(null)
  const eyesRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  /* The presenter: mouth follows the narration, plus blinks, glances and a slight nod. */
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf, open = 0, blinkAt = 1.5, blinkUntil = 0, glanceAt = 3, glance = 0, glanceTo = 0
    const tick = (now) => {
      const t = now / 1000
      const speaking = !video.paused && !video.ended
      const i = Math.floor(video.currentTime * VOICE_FPS)
      const target = speaking ? (Number(VOICE_ENVELOPE[i]) || 0) / 9 : 0
      // Open quickly, close a little slower — closer to how a jaw moves than raw loudness.
      open += (target - open) * (target > open ? 0.55 : 0.3)
      if (mouthRef.current) mouthRef.current.setAttribute('d', lipsPath(open))
      if (teethRef.current) teethRef.current.setAttribute('opacity', open > 0.3 ? Math.min(1, (open - 0.3) * 3) : 0)
      if (!calm) {
        if (t > blinkAt) { blinkUntil = t + 0.13; blinkAt = t + 2.2 + Math.random() * 3.5 }
        if (lidsRef.current) lidsRef.current.style.transform = `scaleY(${t < blinkUntil ? 1 : 0})`
        if (t > glanceAt) { glanceTo = glanceTo ? 0 : 1; glanceAt = t + (glanceTo ? 1.2 + Math.random() : 3 + Math.random() * 4) }
        glance += (glanceTo - glance) * 0.12
        // Glances up and to the left — towards what is on screen.
        if (eyesRef.current) eyesRef.current.style.transform = `translate(${-1.6 * glance}px, ${-1.1 * glance}px)`
        if (headRef.current) headRef.current.style.transform = `rotate(${Math.sin(t * 0.9) * 1.4 + open * 1.2}deg) translateY(${open * 0.8}px)`
        if (browsRef.current) browsRef.current.style.transform = `translateY(${-open * 1.6}px)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const sync = () => { setMuted(v.muted); setPlaying(!v.paused); setTime(v.currentTime); setDuration(v.duration || 0) }
    const events = ['play', 'pause', 'volumechange', 'timeupdate', 'loadedmetadata']
    events.forEach((e) => v.addEventListener(e, sync))
    sync()
    return () => events.forEach((e) => v.removeEventListener(e, sync))
  }, [])

  const togglePlay = () => { const v = videoRef.current; if (v.paused) v.play(); else v.pause() }
  const toggleSound = () => {
    const v = videoRef.current
    v.muted = !v.muted
    if (!v.muted && v.paused) v.play()
  }
  const seek = (e) => { videoRef.current.currentTime = Number(e.target.value) }
  const fullscreen = () => { const f = frameRef.current; (f.requestFullscreen || f.webkitRequestFullscreen)?.call(f) }

  const says = !playing
    ? 'Press play and I\u2019ll walk you through it.'
    : muted
      ? 'Hi \u2014 I\u2019m talking you through this. Tap me to turn the sound on.'
      : 'I\u2019m explaining what\u2019s on screen. Tap me to mute.'

  return (
    <div className="pqv">
      <style>{`
        .pqv { margin-top:36px; max-width:980px; position:relative; }
        .pqv-frame { position:relative; border-radius:20px; overflow:hidden; border:1px solid rgba(14,165,233,0.35); box-shadow:0 0 60px rgba(14,165,233,0.15), 0 24px 60px rgba(0,0,0,0.5); background:#02060f; }
        .pqv-frame video { display:block; width:100%; height:auto; }
        .pqv-row { display:flex; align-items:flex-start; gap:12px; margin-top:12px; }
        .pqv-controls { display:flex; align-items:center; gap:8px; flex:1 1 auto; min-width:0; padding-top:4px; }
        .pqv-btn { flex:none; display:inline-flex; align-items:center; justify-content:center; width:38px; height:38px; border-radius:10px; border:1px solid rgba(255,255,255,0.16); background:rgba(255,255,255,0.05); color:#e6f0ff; }
        .pqv-btn:hover { border-color:rgba(56,189,248,0.7); background:rgba(14,165,233,0.14); }
        .pqv-btn.pqv-dl { width:auto; padding:0 14px; gap:7px; font-size:0.78rem; font-weight:700; color:#E0F4FF; text-decoration:none; border-color:rgba(14,165,233,0.45); background:rgba(14,165,233,0.1); }
        .pqv-btn.pqv-dl:hover { background:rgba(14,165,233,0.22); }
        .pqv-btn:focus-visible, .pqv-avatar:focus-visible { outline:2px solid #38bdf8; outline-offset:3px; }
        .pqv-seek { flex:1 1 auto; min-width:40px; accent-color:#38bdf8; height:4px; }
        .pqv-time { flex:none; font-family:var(--mono); font-size:0.72rem; color:var(--text-dimmer); }
        .pqv-talk { flex:none; display:flex; align-items:flex-start; gap:10px; margin-top:-46px; margin-right:-26px; position:relative; z-index:2; }
        .pqv-bubble { margin-top:52px; max-width:250px; padding:10px 14px; border-radius:14px 14px 4px 14px; background:#f4f9ff; color:#06163a; font-size:0.82rem; font-weight:600; line-height:1.4; box-shadow:0 8px 26px rgba(0,0,0,0.4); border:0; text-align:left; font-family:inherit; }
        .pqv-bubble.attn { animation:pqvNudge 2.6s ease-in-out infinite; }
        @keyframes pqvNudge { 0%, 70%, 100% { transform:translateY(0); } 80% { transform:translateY(-4px); } 90% { transform:translateY(0); } }
        .pqv-avatar { flex:none; width:104px; height:104px; padding:0; border-radius:50%; border:0; background:none; position:relative; filter:drop-shadow(0 8px 22px rgba(0,0,0,0.55)); }
        .pqv-avatar svg { display:block; width:100%; height:100%; overflow:visible; }
        .pqv-badge { position:absolute; right:0; bottom:2px; width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:#0ea5e9; color:#fff; border:2px solid #02060f; }
        .pqv-badge.off { background:#E0F4FF; color:#06163a; }
        .pqv-head { transform-origin:60px 96px; }
        .pqv-lids { transform-origin:60px 60px; transform:scaleY(0); }
        @media (max-width: 720px) {
          .pqv-row { flex-wrap:wrap; }
          .pqv-talk { order:-1; width:100%; justify-content:flex-end; margin-top:-36px; margin-right:-6px; }
          .pqv-avatar { width:76px; height:76px; }
          .pqv-bubble { margin-top:42px; font-size:0.78rem; max-width:none; flex:0 1 auto; }
          .pqv-badge { width:26px; height:26px; }
          .pqv-btn.pqv-dl span { display:none; }
        }
        @media (prefers-reduced-motion: reduce) { .pqv-bubble.attn { animation:none; } }
      `}</style>

      <div className="pqv-frame" ref={frameRef}>
        <video ref={videoRef} src={SRC} autoPlay muted loop playsInline preload="metadata" aria-label={LABEL} onClick={togglePlay} />
      </div>

      <div className="pqv-row">
        <div className="pqv-controls">
          <button type="button" className="pqv-btn" onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}>
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>
          <button type="button" className="pqv-btn" onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Mute'}>
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
          <input className="pqv-seek" type="range" min="0" max={duration || 0} step="0.1" value={time} onChange={seek} aria-label="Video position" />
          <span className="pqv-time">{fmt(time)} / {fmt(duration)}</span>
          <button type="button" className="pqv-btn" onClick={fullscreen} aria-label="Full screen">
            <Maximize size={16} />
          </button>
          <a className="pqv-btn pqv-dl" href={SRC} download="ai-bridge-post-quantum-security.mp4" aria-label="Download the video">
            <Download size={15} /><span>Download video</span>
          </a>
        </div>

        <div className="pqv-talk">
          <button type="button" className={`pqv-bubble${playing && muted ? ' attn' : ''}`} onClick={playing ? toggleSound : togglePlay} aria-live="polite">
            {says}
          </button>
          <button type="button" className="pqv-avatar" onClick={playing ? toggleSound : togglePlay}
            aria-label={!playing ? 'AI Bridge Solutions assistant: play the video' : muted ? 'AI Bridge Solutions assistant: turn the narration sound on' : 'AI Bridge Solutions assistant: mute the narration'}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <radialGradient id="pqvBg" cx="50%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="#12356f" /><stop offset="100%" stopColor="#051230" />
                </radialGradient>
                <linearGradient id="pqvRing" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0EA5E9" /><stop offset="100%" stopColor="#E0F4FF" />
                </linearGradient>
                <clipPath id="pqvClip"><circle cx="60" cy="60" r="55" /></clipPath>
              </defs>
              <circle cx="60" cy="60" r="57" fill="url(#pqvBg)" stroke="url(#pqvRing)" strokeWidth="3" />
              <g clipPath="url(#pqvClip)">
                {/* shoulders and collar */}
                <path d="M14 122 Q16 96 42 92 L60 100 L78 92 Q104 96 106 122 Z" fill="#0b2a5e" />
                <path d="M46 91 L60 104 L74 91 L70 88 L60 96 L50 88 Z" fill="#e8f3ff" />
                <circle cx="84" cy="106" r="5" fill="#38d6ff" />
                <path d="M81.5 108 L84 102.8 L86.5 108 M82.6 106.4 H85.4" stroke="#051230" strokeWidth="1.1" fill="none" strokeLinecap="round" />
                <g className="pqv-head" ref={headRef}>
                  <rect x="52" y="82" width="16" height="14" rx="6" fill="#d9a583" />
                  {/* ears */}
                  <ellipse cx="35.5" cy="62" rx="4" ry="6.5" fill="#dca88a" />
                  <ellipse cx="84.5" cy="62" rx="4" ry="6.5" fill="#dca88a" />
                  {/* face */}
                  <path d="M37 54 Q37 30 60 30 Q83 30 83 54 L83 66 Q83 90 60 92 Q37 90 37 66 Z" fill="#edbf9e" />
                  {/* hair */}
                  <path d="M35.5 56 Q32 26 60 24 Q88 26 84.5 56 Q82 44 74 40 Q62 44 46 40 Q38 44 35.5 56 Z" fill="#2b2118" />
                  {/* headset */}
                  <path d="M33 62 Q30 22 60 20 Q90 22 87 62" fill="none" stroke="#16335f" strokeWidth="3.4" strokeLinecap="round" />
                  <rect x="28.5" y="54" width="8" height="16" rx="4" fill="#38d6ff" />
                  <rect x="83.5" y="54" width="8" height="16" rx="4" fill="#38d6ff" />
                  <path d="M33 70 Q33 87 44 87.5" fill="none" stroke="#16335f" strokeWidth="2.2" strokeLinecap="round" />
                  <circle cx="45" cy="87.5" r="2.6" fill="#16335f" />
                  {/* brows */}
                  <g ref={browsRef}>
                    <path d="M44 51.5 Q49 48.5 54.5 51" fill="none" stroke="#2b2118" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M65.5 51 Q71 48.5 76 51.5" fill="none" stroke="#2b2118" strokeWidth="2.2" strokeLinecap="round" />
                  </g>
                  {/* eyes */}
                  <ellipse cx="49.5" cy="60" rx="5.4" ry="4.4" fill="#fff" />
                  <ellipse cx="70.5" cy="60" rx="5.4" ry="4.4" fill="#fff" />
                  <g ref={eyesRef}>
                    <circle cx="49.5" cy="60.3" r="3" fill="#2f6fb0" /><circle cx="49.5" cy="60.3" r="1.5" fill="#0a1626" /><circle cx="50.6" cy="59.2" r="0.8" fill="#fff" />
                    <circle cx="70.5" cy="60.3" r="3" fill="#2f6fb0" /><circle cx="70.5" cy="60.3" r="1.5" fill="#0a1626" /><circle cx="71.6" cy="59.2" r="0.8" fill="#fff" />
                  </g>
                  <g className="pqv-lids" ref={lidsRef}>
                    <ellipse cx="49.5" cy="60" rx="6" ry="5" fill="#edbf9e" />
                    <ellipse cx="70.5" cy="60" rx="6" ry="5" fill="#edbf9e" />
                    <path d="M44.5 61 Q49.5 63 54.5 61 M65.5 61 Q70.5 63 75.5 61" fill="none" stroke="#7a5a45" strokeWidth="1" strokeLinecap="round" />
                  </g>
                  {/* nose */}
                  <path d="M60 62 Q57.8 70 60.8 71.5" fill="none" stroke="#c98f6e" strokeWidth="1.6" strokeLinecap="round" />
                  {/* mouth */}
                  <path ref={mouthRef} d={lipsPath(0)} fill="#5a1f24" stroke="#b8615a" strokeWidth="1.6" strokeLinejoin="round" />
                  <path ref={teethRef} d="M53.5 80.6 Q60 79.6 66.5 80.6 L65.5 82.8 Q60 83.4 54.5 82.8 Z" fill="#fff" opacity="0" />
                </g>
              </g>
            </svg>
            <span className={`pqv-badge${muted ? ' off' : ''}`}>{muted ? <VolumeX size={15} /> : <Volume2 size={15} />}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
