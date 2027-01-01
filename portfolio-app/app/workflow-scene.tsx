"use client";
import {useEffect,useRef} from "react";
import type * as THREE from "three";

export default function WorkflowScene({phase,labels,stages}:{phase:number;labels:string[];stages:{n:string;title:string}[]}){
 const host=useRef<HTMLDivElement>(null),selected=useRef(phase);
 const redraw=useRef<(()=>void)|null>(null);
 useEffect(()=>{selected.current=phase;redraw.current?.();},[phase]);
 useEffect(()=>{
  const el=host.current;
  if(!el||typeof IntersectionObserver==="undefined"||typeof ResizeObserver==="undefined")return;
  let disposed=false;
  let cleanup:(()=>void)|undefined;
  const near=new IntersectionObserver(entries=>{
   if(disposed||!entries[entries.length-1].isIntersecting)return;
   near.disconnect();
   void import("three").then(three=>{
    if(!disposed)cleanup=mountScene(el,three);
   },()=>{/* Keep the static fallback if the chunk fails to load. */});
  },{rootMargin:"200px 0px"});
  near.observe(el);
  return ()=>{disposed=true;near.disconnect();cleanup?.();};

  function mountScene(el:HTMLDivElement,THREE:typeof import("three")){
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"});}
  catch{return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setClearColor(0,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  renderer.domElement.setAttribute("aria-hidden","true");el.appendChild(renderer.domElement);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,100);
  camera.position.set(7,5.8,9.8);camera.lookAt(0,.1,0);camera.zoom=1.6;camera.updateProjectionMatrix();
  scene.add(new THREE.HemisphereLight(0xf1ebe1,0x23201f,3));
  const key=new THREE.DirectionalLight(0xffe5c8,4);key.position.set(1,8,5);scene.add(key);
  const rim=new THREE.PointLight(0xb78565,47,16,2);rim.position.set(-4,3,-3);scene.add(rim);
  const world=new THREE.Group();scene.add(world);
  const dark=new THREE.MeshStandardMaterial({color:0x332b26,metalness:.72,roughness:.34});
  const brass=new THREE.MeshStandardMaterial({color:0xb78565,metalness:.8,roughness:.28});
  const edges=new THREE.LineBasicMaterial({color:0xb78565,transparent:true,opacity:.65});
  const light=new THREE.MeshStandardMaterial({color:0xd9ad89,metalness:.65,roughness:.26,emissive:0x6f3f22,emissiveIntensity:.28});
  const floor=new THREE.GridHelper(12,24,0x6d4d3b,0x40352c);floor.position.y=-1.13;(floor.material as THREE.Material).transparent=true;(floor.material as THREE.Material).opacity=.27;world.add(floor);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(1.42,1.52,.34,64),dark);base.position.y=-.85;world.add(base);
  const baseRing=new THREE.Mesh(new THREE.TorusGeometry(1.45,.035,10,80),brass);baseRing.rotation.x=Math.PI/2;baseRing.position.y=-.64;world.add(baseRing);
  const core=new THREE.Group();core.position.y=.25;world.add(core);
  const inner=new THREE.Mesh(new THREE.IcosahedronGeometry(.76,1),light);core.add(inner);
  const cageGeo=new THREE.IcosahedronGeometry(1.02,0);
  const cage=new THREE.LineSegments(new THREE.EdgesGeometry(cageGeo),new THREE.LineBasicMaterial({color:0xd7ac8c,transparent:true,opacity:.85}));core.add(cage);cageGeo.dispose();
  const ringMaterial=new THREE.MeshStandardMaterial({color:0xa77758,metalness:.66,roughness:.32,transparent:true,opacity:.72});
  const loops:THREE.Mesh[]=[];
  for(let i=0;i<2;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(1.37,.022,8,80),ringMaterial);ring.rotation.set(i===0?Math.PI/2.5:Math.PI/3,i===0?.38:1.8,i===0?.2:1.2);core.add(ring);loops.push(ring);}
  const platforms:THREE.Group[]=[];const indicators:THREE.Mesh<THREE.SphereGeometry,THREE.MeshStandardMaterial>[]=[];
  const wireMaterials:THREE.LineBasicMaterial[]=[];
  for(let i=0;i<4;i++){
   const a=i*Math.PI/2+Math.PI/4,rad=2.65,x=Math.cos(a)*rad,z=Math.sin(a)*rad;
   const g=new THREE.Group();g.position.set(x,-.83,z);g.rotation.y=-a+Math.PI/2;world.add(g);platforms.push(g);
   const foot=new THREE.Mesh(new THREE.BoxGeometry(1.15,.22,.91),dark);g.add(foot);
   const trim=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.16,.23,.92)),edges);g.add(trim);
   const tiles=new THREE.Group();tiles.position.y=.2;g.add(tiles);
   for(let j=0;j<3;j++){const tile=new THREE.Mesh(new THREE.BoxGeometry(.64,.105,.51),j===2?brass:dark);tile.position.set(j*.065,.15+j*.15,0);tiles.add(tile);}
   const mat=new THREE.MeshStandardMaterial({color:0xd2a27d,emissive:0xb78565,emissiveIntensity:.18,metalness:.3,roughness:.45});
   const led=new THREE.Mesh(new THREE.SphereGeometry(.095,14,10),mat);led.position.set(0,.18,.35);g.add(led);indicators.push(led);
   const points=[new THREE.Vector3(x,-.69,z),new THREE.Vector3(x*.68,-.69,z*.68),new THREE.Vector3(x*.47,-.58,z*.47),new THREE.Vector3(x*.28,-.58,z*.28)];
   const wireMat=new THREE.LineBasicMaterial({color:0xb78565,transparent:true,opacity:.35});wireMaterials.push(wireMat);world.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),wireMat));
  }
  const dustGeo=new THREE.BufferGeometry(),dustPos=[];
  for(let i=0;i<70;i++){const a=i*2.399963,rad=1.65+((i*17)%29)/30*2;dustPos.push(Math.cos(a)*rad,-.5+((i*11)%31)/30*1.8,Math.sin(a)*rad);}
  dustGeo.setAttribute("position",new THREE.Float32BufferAttribute(dustPos,3));
  const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xd5a77f,size:.025,transparent:true,opacity:.5,sizeAttenuation:true}));world.add(dust);
  let px=0,py=0,raf=0,visible=false,start:number|undefined;
  function draw(){if(!disposed&&visible&&!document.hidden&&!raf)raf=requestAnimationFrame(tick);}
  redraw.current=draw;
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.zoom=Math.min(1.6,1.3*camera.aspect);camera.updateProjectionMatrix();draw();}};
  const ro=new ResizeObserver(resize);ro.observe(el);resize();
  const pointer=(e:PointerEvent)=>{if(reduce.matches||!visible)return;const b=el.getBoundingClientRect();px=(e.clientX-b.left)/b.width-.5;py=(e.clientY-b.top)/b.height-.5;draw();};
  const leave=()=>{px=py=0;draw();};el.addEventListener("pointermove",pointer);el.addEventListener("pointerleave",leave);
  function sync(){
   cancelAnimationFrame(raf);raf=0;
   if(!visible||document.hidden||reduce.matches){px=py=0;if(start!==undefined)start=-Infinity;}
   draw();
  }
  const observer=new IntersectionObserver(entries=>{visible=entries[entries.length-1].isIntersecting;sync();});observer.observe(el);
  reduce.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);
  function tick(now:number){
   raf=0;if(disposed||!visible||document.hidden)return;
   start??=reduce.matches?-Infinity:now;
   const u=reduce.matches?1:Math.min(1,(now-start)/3600),t=1.2*(1-(1-u)**3);
   world.rotation.y=px*.38;world.rotation.x=-py*.17;
   core.rotation.y=t*.43;core.rotation.x=Math.sin(t*.55)*.13;core.position.y=.18+Math.sin(t*1.2)*.1;dust.rotation.y=t*.045;
   platforms.forEach((p,i)=>{const active=i===selected.current;p.position.y=active?-.56:-.83;indicators[i].material.emissiveIntensity=active?2.4:.12;wireMaterials[i].opacity=active?1:.22;});
   renderer.render(scene,camera);
   if(!el.dataset.rendered)el.dataset.rendered="true";
   if(u<1)draw();
  }
  return ()=>{
   cancelAnimationFrame(raf);
   redraw.current=null;reduce.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync);
   ro.disconnect();observer.disconnect();
   el.removeEventListener("pointermove",pointer);el.removeEventListener("pointerleave",leave);
   scene.traverse(obj=>{if(obj instanceof THREE.Mesh||obj instanceof THREE.Line||obj instanceof THREE.Points){obj.geometry.dispose();const mats=Array.isArray(obj.material)?obj.material:[obj.material];mats.forEach(m=>m.dispose());}});
   renderer.dispose();renderer.domElement.remove();delete el.dataset.rendered;
  };
  }
 },[]);
 return <div className="scene-3d" aria-label="Interactive 3D concept showing the four stages of my AI-assisted solution workflow">
   <div className="scene-heading"><span className="scene-live"><i/> INTERACTIVE MODEL</span><small>AI-ASSISTED WORKFLOW</small></div>
   <div className="scene-canvas" ref={host}>
    <svg className="scene-fallback" viewBox="0 0 320 244" aria-hidden="true" fill="none" strokeLinejoin="round">
     <g stroke="#b78565" strokeWidth="1.5">
      <path opacity=".22" d="M12 116 160 30 308 116 160 202Z M49 94 197 180 M86 73 234 159 M123 51 271 137 M49 138 197 52 M86 159 234 73 M123 181 271 95"/>
      <path d="M56 116 160 56 264 116 160 176" strokeWidth="2"/>
      <path d="m101 84 9 1-4 8m105-14 4 9-10-1m10 52-4 9-10-1" stroke="#e0b99b" strokeLinecap="round"/>
     </g>
     {stages.map((stage,i)=>{
      const active=i===phase,ink=active?"#f1d0ac":"#b78565";
      return <g key={stage.n} transform={`translate(${[56,160,264,160][i]} ${[110,50,110,170][i]})`} textAnchor="middle" fontWeight="700">
       <path d="M-35 0 0 20 35 0V10L0 30-35 10Z M0 20V30" fill="#211c19" stroke={ink}/>
       <path d="M0-20 35 0 0 20-35 0Z" fill={active?"#e0b99b":"#382d27"} stroke={ink} strokeWidth={active?2:1}/>
       <text y="6" fontSize="17" fill={active?"#1c1a19":"#f1ebe1"}>{stage.n}</text>
       <text y="50" fontSize="16" fill={active?"#f1d0ac":"#d6c7b9"}>{stage.title}</text>
      </g>;})}
    </svg></div>
   <div className="scene-steps">{labels.map((v,i)=><span key={v}><i/>{i+1}. {v}</span>)}</div>
   <span className="scene-hint">ILLUSTRATIVE CONCEPT · MOVE TO EXPLORE</span>
 </div>;
}
