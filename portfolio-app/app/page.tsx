"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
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
  const root=useRef<HTMLElement>(null),hero=useRef<HTMLElement>(null),portrait=useRef<HTMLImageElement>(null),progress=useRef<HTMLDivElement>(null);
  const [phase,setPhase]=useState(0),[menu,setMenu]=useState(false);
  const toggle=useRef<HTMLButtonElement>(null);
  useLayoutEffect(()=>{
    const mm=gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)",()=>{
      gsap.from(".hero-copy",{y:12,duration:.65,ease:"power3.out"});
    },root);
    return ()=>mm.revert();
  },[]);
  useEffect(()=>{
    const image=portrait.current,h=hero.current;if(!image||!h)return;
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf=0;
    const update=()=>{
      raf=0;
      const y=window.scrollY;
      const heroProgress=Math.min(1,Math.max(0,y/Math.max(innerHeight*.2,h.offsetHeight-innerHeight)));
      const pageProgress=Math.min(1,Math.max(0,y/Math.max(1,document.documentElement.scrollHeight-innerHeight)));
      // One approved portrait at every scroll position. Motion changes only its scale, never its pixels/source.
      if(reduce.matches)image.style.removeProperty("transform");
      else image.style.transform=`scale(${1+heroProgress*.015})`;
      if(progress.current)progress.current.style.transform=`scaleX(${pageProgress})`;
    };
    const schedule=()=>{if(!raf)raf=requestAnimationFrame(update);};
    addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule);
    reduce.addEventListener("change",schedule);update();
    return()=>{removeEventListener("scroll",schedule);removeEventListener("resize",schedule);reduce.removeEventListener("change",schedule);cancelAnimationFrame(raf);};
  },[]);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"ProfilePage","@id":"https://forhadhossain.me/#profile","url":"https://forhadhossain.me/","name":"Forhad Hossain — Founder of AURVELLEN and Electrical Engineering student","mainEntity":{"@id":"https://forhadhossain.me/#forhad-hossain"},"isPartOf":{"@id":"https://forhadhossain.me/#website"}})}}/>
    <a className="skip-link" href="#main">Skip to main content</a>
    <header className="topbar" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setMenu(false);}}
      onKeyDown={e=>{if(menu&&e.key==="Escape"){setMenu(false);toggle.current?.focus();}}}>
      <a href="#home" className="wordmark" onClick={()=>setMenu(false)}><img src="/forhad-master.webp" alt="" width="36" height="36"/><span>Forhad Hossain<small>FOUNDER · AURVELLEN</small></span></a>
      <button ref={toggle} type="button" className="mobile-menu" aria-controls="main-nav" aria-label={menu?"Close menu":"Open menu"} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?"×":"☰"}</button>
      <nav id="main-nav" aria-label="Main navigation" className={menu?"open":""}>{links.map(([label,id])=><a key={id} href={id.startsWith("/")?id:"#"+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <a className="nav-cta" href="#contact" onClick={()=>setMenu(false)}>Let's talk <Arrow diag/></a>
      <div className="progress" ref={progress} aria-hidden="true"/>
    </header>
    <main id="main" ref={root} tabIndex={-1}>
    <section id="home" ref={hero} className="hero-track">
      <div className="hero-sticky">
        <div className="portrait-wrap"><img ref={portrait} className="portrait-fallback" src="/forhad-master.webp" alt="Forhad Hossain, founder of AURVELLEN" fetchPriority="high"/></div>
        <div className="hero-gradient"/>
        <div className="hero-copy"><div className="overline"><span className="status-dot"/> FOUNDER OF AURVELLEN · APPLIED AI</div><h1>Real problems.<br/><em>Practical</em><br/>solutions.</h1><p>I'm Forhad Hossain, founder of AURVELLEN, Electrical Engineering student and former site supervisor in Qatar. I help businesses save time &amp; grow with AI by building practical solutions.</p><div className="hero-actions"><a className="button primary" href="#work">Explore my work <Arrow/></a><a className="textlink" href="#contact">Get in touch <Arrow diag/></a></div></div>
        <div className="hero-index"><span>01 / INTRODUCTION</span><span>SCROLL TO EXPLORE <b>↓</b></span></div>
        <div className="portrait-credit">FORHAD HOSSAIN <span> / </span> AURVELLEN</div>
      </div>
    </section>
    <section id="work" className="section work-section">
      <div className="section-top" data-reveal><span className="eyebrow">02 / SELECTED WORK</span><h2>Work that<br/>speaks <em>for itself.</em></h2><p>A live venture and real field experience. The foundation for building better solutions.</p></div>
      <article className="feature" data-reveal><div className="feature-info"><span className="chip">01 · ACTIVE VENTURE</span><img className="agency-logo" src="/aurvellen-mark.svg" alt="AURVELLEN"/><h3>AURVELLEN</h3><p>AI-assisted digital solutions for businesses, with a current focus on Qatar’s HVAC and technical services market. Websites, enquiry systems and automation designed around real operational needs.</p><a className="circle-link" href="https://aurvellen.dev" target="_blank" rel="noreferrer">Visit website <Arrow diag/></a></div><a className="feature-screen" href="https://aurvellen.dev" target="_blank" rel="noreferrer" aria-label="Visit AURVELLEN website"><div className="browserbar"><i/><i/><i/><span>aurvellen.dev</span></div><img src="/aurvellen-screen.webp" alt="Actual AURVELLEN website screenshot" loading="lazy"/></a></article>
      <article className="field-work" data-reveal><div><span className="chip">02 · FIELD EXPERIENCE</span><h3>QBD Power</h3><p>Practical exposure to site supervision, team coordination and construction operations in Qatar. The foundation of my problem-first approach.</p><a className="textlink" href="https://qbdpower.com" target="_blank" rel="noreferrer">Company website <Arrow diag/></a></div><div className="field-stat"><span>FIELD EXPERIENCE</span><strong>14<span>mo.</span></strong><small>Qatar · Site operations</small></div></article>
    </section>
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
    <section id="contact" className="section contact-section"><div data-reveal><span className="eyebrow">05 / LET'S CONNECT</span><h2>Have a problem<br/>worth <em>solving?</em></h2><p>Tell me what is holding your business back. Let's find a practical way forward.</p><a className="contact-cta" href="https://aurvellen.dev/contact?utm_source=founder_portfolio&amp;utm_medium=organic&amp;utm_campaign=founder_inbound&amp;utm_content=contact_section">Start a conversation <Arrow diag/></a><p><a className="textlink" href="mailto:forhad@aurvellen.dev">Email me directly <Arrow diag/></a></p></div><footer><span>© 2027 Forhad Hossain</span><div><a href="https://www.linkedin.com/in/forhadhossain-ee/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://aurvellen.dev" target="_blank" rel="noreferrer">AURVELLEN ↗</a><a href="https://github.com/forhadhossain-ee" target="_blank" rel="noreferrer">GitHub ↗</a><a href="/blog/">Field Notes ↗</a><a href="#home">Back to top ↑</a></div><span className="built-with">This portfolio: Next.js · React · TypeScript · Tailwind CSS · GSAP · Three.js</span></footer></section>
    </main></>;
}
