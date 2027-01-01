"use client";
import { useEffect, useRef, useState } from "react";
import Atlas from "./atlas";
import styles from "./atlas.module.css";
import WorkflowScene from "./workflow-scene";

const phases = [
  {n:"01",title:"Understand",label:"Discover the problem",description:"Start with the business, not the technology. Identify where customers drop off, where work is repeated, and what the owner needs to improve.",result:"A clear problem to solve",visual:["Customer enquiry","Missed follow-up","Business need"]},
  {n:"02",title:"Design",label:"Design the right solution",description:"Map a simple customer journey, choose the right tools, and turn the problem into a practical plan.",result:"A focused solution",visual:["Customer journey","Solution design","Clear scope"]},
  {n:"03",title:"Build",label:"Build with AI-assisted execution",description:"Orchestrate AI tools and development workflows to build websites, applications and automations around the actual need.",result:"A working prototype",visual:["AI orchestration","Web application","Connected workflow"]},
  {n:"04",title:"Verify",label:"Test before delivery",description:"Review the result, test the user experience and validate that the solution meets the original requirements.",result:"A usable, tested solution",visual:["Mobile check","Functional testing","Delivery review"]},
];
const links=[["Work","work"],["Approach","approach"],["About","about"],["Field Notes","/blog/"],["Contact","contact"]];
function Arrow({diag=false}:{diag?:boolean}){return <span aria-hidden="true">{diag?"↗":"→"}</span>}
export default function Home(){
  const progress=useRef<HTMLDivElement>(null);
  const [phase,setPhase]=useState(0),[menu,setMenu]=useState(false);
  const toggle=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    let raf=0;
    const update=()=>{
      raf=0;
      const y=window.scrollY;
      const pageProgress=Math.min(1,Math.max(0,y/Math.max(1,document.documentElement.scrollHeight-innerHeight)));
      if(progress.current)progress.current.style.transform=`scaleX(${pageProgress})`;
    };
    const schedule=()=>{if(!raf)raf=requestAnimationFrame(update);};
    addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule);
    update();
    return()=>{removeEventListener("scroll",schedule);removeEventListener("resize",schedule);cancelAnimationFrame(raf);};
  },[]);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"ProfilePage","@id":"https://forhadhossain.me/#profile","url":"https://forhadhossain.me/","name":"Forhad Hossain — Founder of AURVELLEN and Electrical Engineering student","mainEntity":{"@id":"https://forhadhossain.me/#forhad-hossain"},"isPartOf":{"@id":"https://forhadhossain.me/#website"}})}}/>
    <a className="skip-link" href="#main">Skip to main content</a>
    <header className={`topbar ${styles.mast}`} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setMenu(false);}}
      onKeyDown={e=>{if(menu&&e.key==="Escape"){setMenu(false);toggle.current?.focus();}}}>
      <a href="#home" className="wordmark" onClick={()=>setMenu(false)}><img src="/forhad-master.webp" alt="" width="36" height="36" fetchPriority="high"/><span>Forhad Hossain<small>FOUNDER · AURVELLEN</small></span></a>
      <button ref={toggle} type="button" className="mobile-menu" aria-controls="main-nav" aria-label={menu?"Close menu":"Open menu"} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?"×":"☰"}</button>
      <nav id="main-nav" aria-label="Main navigation" className={menu?"open":""}>{links.map(([label,id])=><a key={id} href={id.startsWith("/")?id:"#"+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <a className="nav-cta" href="#contact" onClick={()=>setMenu(false)}>Let's talk <Arrow diag/></a>
      <div className="progress" ref={progress} aria-hidden="true"/>
    </header>
    <main id="main" tabIndex={-1}>
    <Atlas/>
    <section id="approach" className="section approach-section">
      <div className="section-top" data-reveal><span className="eyebrow">03 / HOW I WORK</span><h2>First the problem.<br/><em>Then the technology.</em></h2><p>My method: understand, design, build and verify. Explore the process below.</p></div>
      <div className="workflow" data-reveal>
        <div className="workflow-nav" role="tablist" aria-label="Solution workflow">{phases.map((step,i)=>
          <button type="button" key={step.n} role="tab" id={"tab-"+i} aria-selected={i===phase} aria-controls="workflow-panel" tabIndex={i===phase?0:-1}
            className={i===phase?"active":""} onClick={()=>setPhase(i)} onKeyDown={e=>{
              const n=phases.length;
              const next=e.key==="Home"?0:e.key==="End"?n-1:e.key==="ArrowRight"?(i+1)%n:e.key==="ArrowLeft"?(i+n-1)%n:undefined;
              if(next===undefined)return;
              e.preventDefault();setPhase(next);document.getElementById("tab-"+next)?.focus();
            }}><span>{step.n}</span>{step.title}</button>)}</div>
        <div id="workflow-panel" role="tabpanel" tabIndex={0} aria-labelledby={"tab-"+phase} className="workflow-panel"><div className="workflow-copy" key={phase}><span className="eyebrow">STEP {phases[phase].n}</span><h3>{phases[phase].label}</h3><p>{phases[phase].description}</p><div className="outcome">OUTPUT <span>{phases[phase].result}</span></div></div><WorkflowScene phase={phase} labels={phases[phase].visual} stages={phases}/></div>
      </div>
      <div className="capabilities" data-reveal><span>WHAT I WORK WITH</span><div><b>AI orchestration</b><b>Web & application systems</b><b>Automation</b><b>APIs & cloud</b></div><p>AI-assisted development, with human direction, testing and review.</p></div>
    </section>
    <section id="about" className="section about-section"><div className="about-photo" data-reveal><img src="/forhad-master.webp" alt="Founder portrait" loading="lazy"/><span>FORHAD HOSSAIN / FOUNDER</span></div><div className="about-copy" data-reveal><span className="eyebrow">04 / THE PERSON BEHIND THE WORK</span><h2>Built from<br/>the <em>real world.</em></h2><p>I'm from Bangladesh and worked in site supervision in Qatar before university. Today I'm a second-year Electrical Engineering student at President University, Indonesia, helping businesses save time and grow through practical Applied AI solutions. I build for the Qatar market remotely through AURVELLEN.</p><div className="timeline"><div><span>01</span><b>Qatar</b><small>Field supervision & operations</small></div><div><span>02</span><b>Electrical Engineering</b><small>President University · Indonesia · 3.93 / 4.00 CGPA</small></div><div><span>03</span><b>AURVELLEN</b><small>Founder · Applied AI solutions</small></div></div><p>My engineering learning includes Arduino and embedded systems. <a className="textlink" href="https://github.com/forhadhossain-ee/Arduino-projects" target="_blank" rel="noreferrer">See my public Arduino project code ↗</a>. <a className="textlink" href="https://president.ac.id/academic/undergraduate/3/major/13" target="_blank" rel="noreferrer">Electrical Engineering program ↗</a>.</p><blockquote>“I find real problems. I build practical solutions. I create business value.”</blockquote></div></section>
    <section id="contact" className="section contact-section"><div data-reveal><span className="eyebrow">05 / LET'S CONNECT</span><h2>Have a problem<br/>worth <em>solving?</em></h2><p>Tell me what is holding your business back. Let's find a practical way forward.</p><a className="contact-cta" href="https://aurvellen.dev/contact?utm_source=founder_portfolio&amp;utm_medium=organic&amp;utm_campaign=founder_inbound&amp;utm_content=contact_section">Start a conversation <Arrow diag/></a><p><a className="textlink" href="mailto:forhad@aurvellen.dev">Email me directly <Arrow diag/></a></p></div><footer><span>© 2027 Forhad Hossain</span><div><a href="https://www.linkedin.com/in/forhadhossain-ee/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://aurvellen.dev" target="_blank" rel="noreferrer">AURVELLEN ↗</a><a href="https://github.com/forhadhossain-ee" target="_blank" rel="noreferrer">GitHub ↗</a><a href="/blog/">Field Notes ↗</a><a href="#home">Back to top ↑</a></div><span className="built-with">This portfolio: Next.js · React · TypeScript · Tailwind CSS · Three.js</span></footer></section>
    </main></>;
}
