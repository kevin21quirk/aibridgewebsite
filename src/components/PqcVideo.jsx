import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react'
import { VOICE_ENVELOPE, VOICE_FPS } from './pqcVoiceEnvelope'
import { PRESENTER_SRC, PRESENTER_SIZE, captureJaw, drawJaw } from './presenterMouth'

const SRC = '/ai_bridge_post_quantum_promo.mp4?v=3'
const LABEL = "AI Bridge Solutions video: why RSA and ECC encryption must evolve, the NIST post-quantum standards, and the five-step migration workflow from today's cryptography to post-quantum cryptography alongside the NCSC 2028, 2031 and 2035 milestones"

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export default function PqcVideo() {
  const videoRef = useRef(null)
  const frameRef = useRef(null)
  const faceRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  /* The presenter: the photo's mouth follows the narration, with a slight natural head movement. */
  useEffect(() => {
    const video = videoRef.current, canvas = faceRef.current
    if (!video || !canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf, jaw = null, open = 0, drawn = -1
    const photo = new Image()
    photo.onload = () => { ctx.drawImage(photo, 0, 0, PRESENTER_SIZE, PRESENTER_SIZE); jaw = captureJaw(ctx) }
    photo.src = PRESENTER_SRC
    const tick = (now) => {
      const t = now / 1000
      const speaking = !video.paused && !video.ended
      const i = Math.floor(video.currentTime * VOICE_FPS)
      const target = speaking ? (Number(VOICE_ENVELOPE[i]) || 0) / 9 : 0
      // Open quickly, close a little slower — closer to how a jaw moves than raw loudness.
      open += (target - open) * (target > open ? 0.55 : 0.3)
      if (jaw && Math.abs(open - drawn) > 0.01) { drawJaw(ctx, jaw, open); drawn = open }
      if (!calm) canvas.style.transform = `rotate(${Math.sin(t * 0.8) * 1.2 + open * 0.8}deg) translateY(${open * 1.2}px) scale(1.04)`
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
        .pqv-btn:focus-visible, .pqv-avatar:focus-visible { outline:2px solid #38bdf8; outline-offset:3px; }
        .pqv-seek { flex:1 1 auto; min-width:40px; accent-color:#38bdf8; height:4px; }
        .pqv-time { flex:none; font-family:var(--mono); font-size:0.72rem; color:var(--text-dimmer); }
        .pqv-talk { flex:none; display:flex; align-items:flex-start; gap:10px; margin-top:-46px; margin-right:-26px; position:relative; z-index:2; }
        .pqv-bubble { margin-top:52px; max-width:250px; padding:10px 14px; border-radius:14px 14px 4px 14px; background:#f4f9ff; color:#06163a; font-size:0.82rem; font-weight:600; line-height:1.4; box-shadow:0 8px 26px rgba(0,0,0,0.4); border:0; text-align:left; font-family:inherit; }
        .pqv-bubble.attn { animation:pqvNudge 2.6s ease-in-out infinite; }
        @keyframes pqvNudge { 0%, 70%, 100% { transform:translateY(0); } 80% { transform:translateY(-4px); } 90% { transform:translateY(0); } }
        .pqv-avatar { flex:none; width:104px; height:104px; padding:0; border-radius:50%; border:0; background:none; position:relative; filter:drop-shadow(0 8px 22px rgba(0,0,0,0.55)); }
        .pqv-face { display:block; width:100%; height:100%; border-radius:50%; overflow:hidden; padding:4px; background:linear-gradient(135deg,#38d6ff,#00ffa3); }
        .pqv-face canvas { display:block; width:100%; height:100%; border-radius:50%; background:#051230; transform-origin:50% 90%; }
        .pqv-badge { position:absolute; right:0; bottom:2px; width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:#0ea5e9; color:#fff; border:2px solid #02060f; }
        .pqv-badge.off { background:#f59e0b; color:#1c1300; }
        @media (max-width: 720px) {
          .pqv-row { flex-wrap:wrap; }
          .pqv-talk { order:-1; width:100%; justify-content:flex-end; margin-top:-36px; margin-right:-6px; }
          .pqv-avatar { width:76px; height:76px; }
          .pqv-bubble { margin-top:42px; font-size:0.78rem; max-width:none; flex:0 1 auto; }
          .pqv-badge { width:26px; height:26px; }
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
        </div>

        <div className="pqv-talk">
          <button type="button" className={`pqv-bubble${playing && muted ? ' attn' : ''}`} onClick={playing ? toggleSound : togglePlay} aria-live="polite">
            {says}
          </button>
          <button type="button" className="pqv-avatar" onClick={playing ? toggleSound : togglePlay}
            aria-label={!playing ? 'AI Bridge Solutions assistant: play the video' : muted ? 'AI Bridge Solutions assistant: turn the narration sound on' : 'AI Bridge Solutions assistant: mute the narration'}>
            <span className="pqv-face"><canvas ref={faceRef} width={PRESENTER_SIZE} height={PRESENTER_SIZE} aria-hidden="true" /></span>
            <span className={`pqv-badge${muted ? ' off' : ''}`}>{muted ? <VolumeX size={15} /> : <Volume2 size={15} />}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
