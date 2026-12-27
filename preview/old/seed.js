(function(){
const mem={};const LS={getItem:k=>k in mem?mem[k]:null,setItem:(k,v)=>{mem[k]=String(v)},removeItem:k=>{delete mem[k]},clear:()=>{for(const k in mem)delete mem[k]},key:i=>Object.keys(mem)[i]||null,get length(){return Object.keys(mem).length}};
Object.defineProperty(window,"localStorage",{value:LS,configurable:true});
const q=new URLSearchParams(location.search);
const day = k => { const d = new Date(Date.now() + k * 86400000); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const it = (id, title, more) => ({ id, title, created: new Date(Date.now() - 3 * 86400000).toISOString(), projectId: "", context: "@anywhere",
  dueDate: "", dueTime: "", startDate: "", waitingFor: "", energy: "", time: "", _updatedAt: 1, ...more });
const seed = () => ({
  schemaVersion: 2,
  inbox: [it(101, "Ask about the gym membership renewal"), it(102, "Idea: a reading list for the holidays"), it(103, "Tyre pressure warning on the car")],
  next: [
    it(201, "Draft the outline of the quarterly report", { projectId: 301, context: "@computer", energy: "High", time: ">1h" }),
    it(202, "Call the dentist to move the appointment", { context: "@calls", time: "<15m", dueDate: day(-2) }),
    it(203, "Buy printer paper", { context: "@errands", time: "<15m" }),
    it(204, "Read chapter 4 of the statistics book", { focusDate: day(0), time: "<1h", energy: "Med", pomos: { [day(-3)]: 2 } }),
    it(205, "Book train tickets for the trip", { projectId: 302, dueDate: day(5) }),
    it(206, "Renew the library card", { startDate: day(9) }),
  ],
  projects: [it(301, "Quarterly report delivered"), it(302, "Family trip in December planned", { dueDate: day(20) }), it(303, "Home office reorganised")],
  waiting: [it(401, "Signed contract back from the landlord", { waitingFor: "Mr Tran", waitingSince: day(-9), projectId: 302 }),
            it(402, "Quote for the new desk", { waitingFor: "Furniture shop", waitingSince: day(-1) })],
  someday: [it(501, "Learn to sail"), it(502, "Write a short story")],
  reference: [it(601, "Wi-Fi details for the office", { note: "Network: guest-5G\nAsk reception for this month's password." }), it(602, "Insurance policy number")],
  done: [it(701, "Send the birthday card", { doneAt: new Date().toISOString(), doneFrom: "next" }),
         it(702, "Garden shed repaired", { doneAt: new Date(Date.now() - 86400000).toISOString() })],
  contexts: ["@anywhere", "@calls", "@computer", "@errands", "@home", "@office"],
  pomoConfig: { work: 25, short: 5, long: 15, every: 4, atWork: false },
  tombstones: {}, agentContext: "", _reviewedAt: 0, _reviewDay: 6, _metaUpdatedAt: 1, _updatedAt: 1,
});


const s=seed();
const w=(d,t2,ex)=>({id:900+d,title:"🏋️ "+t2,created:new Date(Date.now()-d*864e5).toISOString(),doneAt:new Date(Date.now()-d*864e5).toISOString(),context:"",note:"",_updatedAt:1,workout:{ex}});
s.done.push(w(1,"Push day",[{n:"Bench press",sets:[{w:95,r:10},{w:95,r:9}]},{n:"Overhead press",sets:[{w:55,r:10}]}]),w(3,"Football",[{n:"Football",sets:[{min:90}]}]),w(4,"Run",[{n:"Run",sets:[{min:32,km:5.2}]}]));
if(q.has("many"))for(let k=0;k<+q.get("many");k++)s.next.push(it(2000+k,"Another thing to do, number "+(k+1),{context:"@office",time:"<1h"}));
if(q.get("empty")){s.next=[];s.inbox=[];}
LS.setItem("gtd_state_v1",JSON.stringify(s));
if(q.has("pomo"))LS.setItem("gtd_pomo_v1",JSON.stringify({phase:q.get("pomo")||"work",itemId:204,title:"Read chapter 4 of the statistics book",done:1,marks:0,span:15e5,endsAt:Date.now()+1111e3,at:Date.now()}));
if(q.has("draft"))LS.setItem("gtd_workout_draft_v1",JSON.stringify({title:"Push day",date:day(0),ex:[{n:"Bench press",sets:[{w:95,r:10,ok:true},{w:95,r:10,ok:false},{w:95,r:10,ok:false}]},{n:"Overhead press",sets:[{w:55,r:10,ok:false}]}],rest:q.get("draft")==="rest"?{endsAt:Date.now()+94e3,k:0,j:0}:null}));
if(q.has("solid"))LS.setItem("gtd_solid_v1","1");
if(q.has("float"))window.GTDDesktop={float(){},expand(){},flash(){},icon(){},onMode(cb){cb("float")},onCapture(){}};
if(q.has("ai"))LS.setItem("gtd_anthropic_key","sk-ant-example");
if(q.has("phone"))document.addEventListener("DOMContentLoaded",()=>{const e=document.createElement("style");e.textContent="::-webkit-scrollbar{display:none}";document.head.append(e)});
if(q.has("perf")){const t0=performance.now();window.addEventListener("load",()=>setTimeout(async()=>{const raf=()=>new Promise(r=>requestAnimationFrame(r));const m=document.querySelector(".main-body");const d=[];let p=await raf();const end=p+4000;let y=0,dir=9;while(p<end){y+=dir;if(y>m.scrollHeight-m.clientHeight||y<0)dir=-dir;m.scrollTop=y;const n=await raf();d.push(n-p);p=n;}d.sort((a,b)=>a-b);
 const tabs=[...document.querySelectorAll(".tabbar button")].filter(b=>/Today|Tasks|Calendar|Training/.test(b.textContent));const v=[];for(let k=0;k<12;k++){const a=performance.now();tabs[k%tabs.length].click();document.body.offsetHeight;v.push(performance.now()-a);await raf();}v.sort((a,b)=>a-b);
 const o=document.createElement("div");o.style.cssText="position:fixed;z-index:999;left:8px;right:8px;top:200px;background:#fff;color:#000;font:16px monospace;padding:12px";o.textContent="frames "+d.length+" in 4s; median "+d[d.length>>1].toFixed(1)+"ms; p95 "+d[Math.floor(d.length*.95)].toFixed(1)+"ms; max "+d[d.length-1].toFixed(0)+"ms; switch median "+v[6].toFixed(1)+"ms, max "+v[11].toFixed(1)+"ms";document.body.append(o);},800));}
const acts=(q.get("do")||"").split("|").filter(Boolean);
const clickable=x=>[...document.querySelectorAll("button,summary")].filter(b=>b.offsetParent&&((b.textContent||"").includes(x)||(b.getAttribute("aria-label")||"").includes(x))).pop();
window.addEventListener("load",()=>setTimeout(async()=>{for(const a of acts){if(a.startsWith("scroll:")){const m=document.querySelector(a.includes(":s")?".sheet-b":".main-body");m.scrollTop=+a.replace(/\D/g,"");}else{const b=clickable(a);if(b)b.click();else console.error("no button "+a)}await new Promise(r=>setTimeout(r,250));}},400));
})();