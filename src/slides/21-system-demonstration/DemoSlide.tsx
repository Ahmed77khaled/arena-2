import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent } from "react";

const movie = import.meta.env.BASE_URL + "evidence/s21-recorded-demo.webm";
const still = import.meta.env.BASE_URL + "evidence/s20-projector.png";
const at = (s: number) => ({"--demo-at": s+"s"}) as CSSProperties;
const phases = [
  { label:"INPUT", detail:"Network flow CSV", n:"01", path:"M12 5h17l9 9v28H12z M29 5v10h9 M18 24h14 M18 30h14 M18 36h9" },
  { label:"ANALYZE", detail:"XGBoost V4", n:"02", path:"M16 12h20v28H12V12h4 M8 18h4 M8 26h4 M8 34h4 M36 18h4 M36 26h4 M36 34h4 M19 19h10v14H19z" },
  { label:"PREDICTION", detail:"Label + confidence", n:"03", path:"M9 36V10 M9 36h32 M15 30l9-10 7 5 9-12 M34 13h6v6" }
];
export function validateDemoUrl(value:string):string | null {
  try { const u = new URL(value.trim());
    if(u.username || u.password) return null;
    if(u.protocol === "https:" || (u.protocol === "http:" && ["localhost","127.0.0.1","[::1]"].includes(u.hostname))) return u.href;
  } catch { /* invalid input */ }
  return null;
}
export function DemoSlide({active}:{active:boolean}) {
  const [mode,setMode] = useState<"ready"|"launch"|"recorded">("ready");
  const [address,setAddress] = useState("");
  const [message,setMessage] = useState("");
  const [failed,setFailed] = useState(false);
  const [playing,setPlaying] = useState(false);
  const [elapsed,setElapsed] = useState(0);
  const video=useRef<HTMLVideoElement>(null);
  function resetVideo(){ const v=video.current; if(v){v.pause();if(v.readyState>0)v.currentTime=0;}setPlaying(false);setElapsed(0); }
  useEffect(()=>{if(!active){resetVideo();setMode("ready");setFailed(false);setMessage("");}},[active]);
  function back(){resetVideo();setMode("ready");setMessage("");setFailed(false);}
  function playRecord(){setMode("recorded");setMessage("");setFailed(false);const v=video.current;if(v){v.currentTime=0;void v.play().catch(()=>{setMessage("Playback unavailable. Use the recorded still or offline copy.");setFailed(true);});}}
  function toggle(){const v=video.current;if(!v)return;if(v.paused){void v.play().catch(()=>setMessage("Playback unavailable. Use the offline copy."));}else v.pause();}
  function launch(e:FormEvent){e.preventDefault();const url=validateDemoUrl(address);if(!url){setMessage("Enter the rehearsed HTTPS or local HTTP app address.");return;}
    window.open(url,"_blank","noopener,noreferrer");setMessage("If the app did not open, switch to your pre-opened app. Return here after the demo.");}
  return <section className="demo-slide" data-playing={active} data-mode={mode} aria-labelledby="demo-heading">
    <div className="deck-title reveal" style={{"--at":".15s"} as CSSProperties}><div className="eyebrow"><em/> SYSTEM IMPLEMENTATION</div><h2 id="demo-heading">System Demonstration</h2><p className="deck-subtitle">From network flows to predictions</p></div>
    <div className="slide-figure reveal" style={{"--at":".3s"} as CSSProperties}><span>FIG. 21</span></div>
    <div className="demo-body">
      <div className="demo-ready" hidden={mode!=="ready"}>
        <div className="demo-gateway demo-stage" style={at(.5)}>
          <svg className="demo-orbit" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="demo-rail"><stop stopColor="#317b99" stopOpacity="0"/><stop offset=".5" stopColor="#80edff"/><stop offset="1" stopColor="#317b99" stopOpacity="0"/></linearGradient></defs><g fill="none" stroke="url(#demo-rail)"><path d="M0 130h110l70-75h640l70 75h110 M0 130h110l70 75h640l70-75h110"/><ellipse cx="500" cy="130" rx="365" ry="119" strokeDasharray="8 14"/><path d="M105 130h790" strokeWidth="2"/></g></svg>
          <div className="demo-kicker"><i/> END-TO-END INFERENCE</div>
          <div className="demo-phases">{phases.map((p,i)=><div className="demo-phase demo-stage" key={p.n} style={at(1.6+i*.7)}><span className="demo-num">{p.n}</span><svg viewBox="0 0 48 48" aria-hidden="true"><path d={p.path} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg><strong>{p.label}</strong><small>{p.detail}</small></div>)}</div>
          <span className="demo-sample demo-stage" style={at(3.6)}>50 sampled flows · CSV-based inference</span>
        </div>
        <div className="demo-actions demo-stage" style={at(4.2)}><button className="demo-primary" onClick={()=>{setMode("launch");setMessage("");}}>Launch Live Demo</button><button onClick={playRecord}>Play Recorded Demo</button></div>
        <p className="demo-caption demo-stage" style={at(4.5)}>Live application or authentic recording · Model predictions, not confirmed incidents.</p>
      </div>
      {mode==="launch" && <div className="demo-launch" onTouchStart={e=>e.stopPropagation()} onTouchEnd={e=>e.stopPropagation()}>
        <div className="demo-kicker">PRESENTER HANDOFF</div><h3>Switch to the real application</h3><p>Use the pre-opened, rehearsed local app. Return to this slide when finished.</p>
        <form onSubmit={launch}><label htmlFor="demo-address">Optional verified app address</label><input id="demo-address" type="text" inputMode="url" value={address} onChange={e=>setAddress(e.target.value)} placeholder="Enter the rehearsed app URL" autoComplete="off"/><button type="submit">Open in new tab</button></form>
        <div className="demo-actions"><button onClick={back}>Back to demo</button><button className="demo-primary" onClick={playRecord}>Play Recorded Demo</button></div><p role="status" className="demo-caption">{message}</p>
      </div>}
      <div className="demo-recording" hidden={mode!=="recorded"} onTouchStart={e=>e.stopPropagation()} onTouchEnd={e=>e.stopPropagation()}>
        <div className="demo-record-top"><strong>RECORDED DEMO</strong><span>Actual 50-flow sample · XGBoost V4 · 26.68 s</span></div>
        <div className="demo-video-frame"><video ref={video} src={active?movie:undefined} preload="metadata" playsInline muted hidden={failed} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onTimeUpdate={()=>setElapsed(video.current?.currentTime??0)} onError={()=>{if(active&&mode==="recorded"){setFailed(true);setMessage("Recording unavailable. Showing the original dashboard still.");}}}/>{failed&&<img src={still} alt="Actual recorded dashboard: 50 analyzed flows, 10 benign and 40 non-BENIGN predictions."/>}</div>
        <div className="demo-record-controls"><button onClick={toggle} disabled={failed}>{playing?"Pause":"Play"}</button><button onClick={playRecord}>Replay</button><span aria-label="Playback position">{Math.floor(elapsed)} / 26 s</span><button onClick={back}>Back to demo</button></div>
        <p className="demo-caption" role="status">{message || "Recorded evidence · sample output, not model accuracy."}</p>
      </div>
    </div>
  </section>;
}
