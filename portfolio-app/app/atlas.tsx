"use client";
import { useEffect, useState, type PointerEvent } from "react";
import s from "./atlas.module.css";

const chapters = [
  { id:"qatar", no:"01", place:"Qatar", label:"Site operations", fact:"14 months in site supervision and construction operations in Qatar." },
  { id:"indonesia", no:"02", place:"Indonesia", label:"Engineering", fact:"Studying Electrical Engineering at President University, Indonesia." },
  { id:"aurvellen", no:"03", place:"AURVELLEN", label:"Applied AI", fact:"Founder of AURVELLEN, helping businesses save time and grow with AI." },
];
const work = [{id:"aurvellen",name:"AURVELLEN"},{id:"qbd",name:"QBD Power"}];

function useIndex(param: string, items: {id:string}[]) {
  const [index,setIndex] = useState(0);
  useEffect(() => {
    const sync = () => {
      const value = new URLSearchParams(location.search).get(param);
      setIndex(Math.max(0,items.findIndex(item => item.id === value)));
    };
    sync();
    window.addEventListener("popstate",sync);
    return () => window.removeEventListener("popstate",sync);
  },[param,items]);
  return [index,(next:number) => {
    const url = new URL(location.href);
    url.searchParams.set(param,items[next].id);
    history.replaceState(history.state,"",url);
    setIndex(next);
  }] as const;
}

function tilt(e: PointerEvent<HTMLDivElement>) {
  if(e.pointerType !== "mouse" || !matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;
  const box = e.currentTarget.getBoundingClientRect();
  const angle = (t:number) => `${Math.max(-2,Math.min(2,t*4))}deg`;
  e.currentTarget.style.setProperty("--rx",angle(.5-(e.clientY-box.top)/box.height));
  e.currentTarget.style.setProperty("--ry",angle((e.clientX-box.left)/box.width-.5));
}

function reset(e: PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.removeProperty("--rx");
  e.currentTarget.style.removeProperty("--ry");
}

function Hero() {
  const [chapter,select] = useIndex("chapter",chapters);
  const current = chapters[chapter];
  return <section id="home" className={s.hero} aria-labelledby="atlas-title">
    <div className={s.copy}>
      <div className={s.kicker}><b translate="no">01 / Forhad Hossain</b><span>Founder · AURVELLEN</span></div>
      <h1 id="atlas-title">Real problems. <em>Practical solutions.</em></h1>
      <p>I'm Forhad Hossain, founder of AURVELLEN, Electrical Engineering student and former site supervisor in Qatar. I help businesses save time &amp; grow with AI by building practical solutions.</p>
      <div className={s.actions}>
        <a href="#work">Explore my work <span aria-hidden="true">→</span></a>
        <a href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <div className={s.plate} onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      <div className={s.print}>
        <img src="/forhad-master.webp" width="800" height="800" alt="Forhad Hossain, founder of AURVELLEN" fetchPriority="high"/>
      </div>
      <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M8 0V400M392 0V400M0 8H400M0 392H400" strokeWidth=".8"/>
        <path d="M0 80H15M0 200H15M0 320H15M200 0V15M200 385V400M80 388V396M320 388V396" strokeWidth="1.5"/>
        {chapters.map((c,i)=><circle key={c.id} cx="392" cy={80+i*120} r={i===chapter?6:3} fill={i===chapter?"currentColor":"#F1EBE1"}/>)}
      </svg>
    </div>
    <div className={s.chapters} role="group" aria-label="Explore my background">
      {chapters.map((item,i) =>
        <button type="button" key={item.id} onClick={()=>select(i)} aria-controls="chapter-note"
          aria-pressed={i===chapter} aria-label={`${item.no} ${item.place} / ${item.label}`}>
          <span>{item.no}</span><strong translate="no">{item.place}</strong><small>{item.label}</small>
        </button>)}
    </div>
    <div className={s.note} id="chapter-note" role="status" aria-atomic="true">
      <span aria-hidden="true">{current.no}</span>
      <p key={current.id}>{current.fact}</p>
    </div>
  </section>;
}

function Evidence() {
  const [index,select] = useIndex("proof",work);
  return <section id="work" className={s.work} aria-labelledby="work-title">
    <div className={s.kicker}>02 / Selected work</div>
    <div className={s.heading}><h2 id="work-title">Work that speaks <em>for itself.</em></h2>
      <p>A live venture and real field experience. The foundation for building better solutions.</p></div>
    <div className={s.picker} role="group" aria-label="Select work to explore">
      {work.map((item,i)=><button type="button" key={item.id} onClick={()=>select(i)}
        aria-pressed={index===i} aria-controls="work-evidence">
        <span>0{i+1}</span> {item.name} <span aria-hidden="true">{index===i?"↓":"↘"}</span>
      </button>)}
    </div>
    <div id="work-evidence" aria-live="polite" aria-atomic="true">
      <article className={s.record} hidden={index!==0}>
        <div className={s.details}><span className={s.kicker}>01 / Active venture</span><h3 translate="no">AURVELLEN</h3>
          <p>AI-assisted digital solutions for businesses, with a current focus on Qatar’s HVAC and technical services market. Websites, enquiry systems and automation designed around real operational needs.</p>
          <a href="https://aurvellen.dev" target="_blank" rel="noreferrer">Visit website <span aria-hidden="true">↗</span></a>
        </div>
        <a className={s.screen} href="https://aurvellen.dev" target="_blank" rel="noreferrer" aria-label="Visit AURVELLEN website">
          <span><img src="/aurvellen-mark.svg" alt="" width="28" height="28" loading="lazy"/>aurvellen.dev <b aria-hidden="true">↗</b></span>
          <img src="/aurvellen-screen.webp" alt="Actual AURVELLEN website screenshot" width="1150" height="719" loading="lazy"/>
        </a>
      </article>
      <article className={s.record} hidden={index!==1}>
        <div className={s.details}><span className={s.kicker}>02 / Field experience</span><h3 translate="no">QBD Power</h3>
          <p>Practical exposure to site supervision, team coordination and construction operations in Qatar. The foundation of my problem-first approach.</p>
          <a href="https://qbdpower.com" target="_blank" rel="noreferrer">Company website <span aria-hidden="true">↗</span></a>
        </div>
        <div className={s.months}>
          <strong>14 <small>months</small></strong>
          <div aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i}/>)}</div>
          <span>Qatar · Site operations</span>
        </div>
      </article>
    </div>
  </section>;
}

export default function Atlas() {
  return <div className={s.atlas}><Hero/><Evidence/></div>;
}
