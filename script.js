// ================= CUSTOMIZE YOUR INVITATION HERE =================
const wedding = {
  partnerOne: "Adil Chodu",
  partnerTwo: "SabaNoor Mahood",
  // Date format: YYYY-MM-DDTHH:MM:SS (local time)
  date: "2027-01-27T10:30:00",
  displayDate: "27 January 2027",
  time: "10:30 AM onwards",
  venue: "The Grand Celebration Hall",
  address: "Your venue address, City",
  mapUrl: "https://maps.google.com/?q=Grand+Palace+Hall"
};
// ==================================================================

const $ = (id) => document.getElementById(id);
function setText(id, value){ const el=$(id); if(el) el.textContent=value; }

["partnerOne","partnerTwo"].forEach(k=>setText(k,wedding[k]));
setText("gatePartnerOne", wedding.partnerOne);
setText("gatePartnerTwo", wedding.partnerTwo);
setText("gateWeddingDate", wedding.displayDate);
setText("scratchDate", wedding.displayDate);
setText("signatureNames", `${wedding.partnerOne} & ${wedding.partnerTwo}`);
setText("footerNames", `${wedding.partnerOne} & ${wedding.partnerTwo}`);
setText("heroDate", wedding.displayDate);
setText("heroTime", wedding.time);
setText("fullDate", new Date(wedding.date).toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"}));
setText("fullTime", wedding.time);
setText("venueName", wedding.venue);
setText("venueAddress", wedding.address);
$("mapLink").href = wedding.mapUrl;

$("openInvite").addEventListener("click",()=>{
  // Curtains drop into view, then automatically sweep to the left and right.
  $("gate").classList.add("open");
});
$("continueInvite").addEventListener("click",()=>{
  $("home").scrollIntoView({behavior:"smooth"});
});

// Countdown
function updateCountdown(){
  const diff = new Date(wedding.date).getTime() - Date.now();
  if(diff<=0){["days","hours","minutes","seconds"].forEach(id=>setText(id,"00"));setText("countdownCaption","The celebration has begun!");return;}
  const values={days:Math.floor(diff/86400000),hours:Math.floor(diff/3600000)%24,minutes:Math.floor(diff/60000)%60,seconds:Math.floor(diff/1000)%60};
  Object.entries(values).forEach(([id,v])=>setText(id,String(v).padStart(2,"0")));
}
updateCountdown(); setInterval(updateCountdown,1000);

// Scratch-to-reveal canvas. Canvas overlay is removed once most of it is scratched.
const canvas=$("scratchCanvas"), ctx=canvas.getContext("2d");
let drawing=false, scratched=0, lastPoint=null;
function setupScratch(){
  const rect=canvas.getBoundingClientRect(), dpr=window.devicePixelRatio||1;
  canvas.width=rect.width*dpr; canvas.height=rect.height*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.globalCompositeOperation="source-over";
  const grad=ctx.createLinearGradient(0,0,rect.width,rect.height);
  grad.addColorStop(0,"#7b876d");grad.addColorStop(.5,"#aab397");grad.addColorStop(1,"#53674e");
  ctx.fillStyle=grad;ctx.fillRect(0,0,rect.width,rect.height);
  ctx.fillStyle="#f1e7d3";ctx.textAlign="center";
  ctx.font="11px Montserrat";ctx.fillText("SCRATCH HERE",rect.width/2,rect.height/2-10);
  ctx.font="42px Georgia";ctx.fillText("♥",rect.width/2,rect.height/2+45);
  ctx.globalCompositeOperation="destination-out";
}
function point(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
function scratch(e){
  if(!drawing)return;const p=point(e);
  ctx.beginPath();ctx.lineWidth=38;ctx.lineCap="round";ctx.lineJoin="round";
  if(lastPoint){ctx.moveTo(lastPoint.x,lastPoint.y);ctx.lineTo(p.x,p.y);}else{ctx.arc(p.x,p.y,19,0,Math.PI*2);}
  ctx.stroke();lastPoint=p;scratched++;
  if(scratched>45){canvas.style.transition="opacity .5s";canvas.style.opacity="0";setTimeout(()=>canvas.remove(),550);}
}
canvas.addEventListener("pointerdown",e=>{drawing=true;lastPoint=point(e);canvas.setPointerCapture(e.pointerId);scratch(e);});
canvas.addEventListener("pointermove",scratch);
["pointerup","pointercancel","pointerleave"].forEach(ev=>canvas.addEventListener(ev,()=>{drawing=false;lastPoint=null;}));
setupScratch();window.addEventListener("resize",()=>{if(document.body.contains(canvas))setupScratch();});

// Save-to-calendar (.ics)
$("saveDate").addEventListener("click",()=>{
  const start=new Date(wedding.date), end=new Date(start.getTime()+3*60*60*1000);
  const stamp=d=>d.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Wedding Invitation//EN","BEGIN:VEVENT",
    `DTSTART:${stamp(start)}`,`DTEND:${stamp(end)}`,
    `SUMMARY:${wedding.partnerOne} & ${wedding.partnerTwo} - Wedding`,
    `LOCATION:${wedding.venue}, ${wedding.address}`,
    "DESCRIPTION:We would love to celebrate with you.","END:VEVENT","END:VCALENDAR"].join("\r\n");
  const blob=new Blob([ics],{type:"text/calendar;charset=utf-8"}),url=URL.createObjectURL(blob);
  const a=document.createElement("a");a.href=url;a.download="wedding-invitation.ics";a.click();URL.revokeObjectURL(url);
});

// Music button: add music.mp3 and uncomment the audio element in index.html.
const audio=$("weddingMusic");
$("musicToggle").addEventListener("click",async()=>{
  if(!audio){alert("To enable music, add music.mp3 to this folder and uncomment the audio element in index.html.");return;}
  if(audio.paused){try{await audio.play();$("musicToggle").innerHTML="♫ <span>Pause</span>";}catch(e){alert("Tap again to allow music playback.");}}
  else{audio.pause();$("musicToggle").innerHTML="♫ <span>Music</span>";}
});
