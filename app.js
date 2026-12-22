const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(m){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3800)}
async function hash(s){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("goldenyears-care:"+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
const user=()=>store.get("gy_session",null);
const tk=n=>"৳"+Number(n).toLocaleString("en-IN");
const fmt=s=>new Date(s+"T12:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
const today=()=>new Date().toISOString().slice(0,10);

/* ---------- data ---------- */
const CARE={
 independent:{name:"Independent Living",from:28000,desc:"Your own suite, meals, housekeeping and community life — for parents who manage their own day and want company, safety and no household burden.",includes:["Private suite with attached bath","3 meals + evening tea, dietitian-planned","Daily housekeeping & laundry","24-hour security & emergency bell","All activities, library & garden","Weekly nurse check-in"]},
 assisted:{name:"Assisted Living",from:42000,desc:"A helping hand through the day: bathing, dressing, medicines and mobility support from trained caregivers, with a nurse on every floor.",includes:["Everything in Independent Living","Personal caregiver support daily","Medicine management & reminders","Bathing, dressing & mobility help","Nurse on floor, doctor visits weekly","Physiotherapy twice a week"]},
 memory:{name:"Memory Care",from:58000,desc:"A calm, secure neighbourhood for parents living with dementia or Alzheimer's, with specialist staff, familiar routines and gentle orientation cues.",includes:["Everything in Assisted Living","Secure memory-care wing & garden","Dementia-trained staff, 1:4 ratio","Structured daily routine & reminiscence therapy","Family video calls arranged daily","Monthly specialist review"]},
 respite:{name:"Respite & Recovery",from:1800,desc:"Short stays from 7 nights — after hospital discharge, while family travels, or to try GoldenYears before deciding. Priced per night, all-inclusive.",includes:["Furnished recovery suite","Post-hospital nursing & physio","All meals & medicine management","Doctor review on arrival","Family updates every evening","From 7 nights, extend anytime"]}};
const HOMES=[
 {id:"dhanmondi",name:"GoldenYears Dhanmondi",city:"Dhaka",area:"Dhanmondi, Road 27",img:"couple.jpg",rating:4.9,reviews:412,rooms:86,free:6,care:["independent","assisted","memory"],from:34000,opened:2016,desc:"Our flagship home beside the lake — a shaded garden, prayer room, physiotherapy gym and a dining hall families join every Friday.",features:["Lakeside garden","Physio gym","Prayer room","Family dining hall","In-house clinic"]},
 {id:"uttara",name:"GoldenYears Uttara",city:"Dhaka",area:"Uttara, Sector 11",img:"window.jpg",rating:4.8,reviews:356,rooms:72,free:9,care:["independent","assisted","respite"],from:30000,opened:2018,desc:"Bright corner suites near the park, a rooftop vegetable garden residents tend themselves, and the city's warmest adda room.",features:["Rooftop garden","Adda & games room","Library","Salon","Guest suites"]},
 {id:"mirpur",name:"GoldenYears Mirpur",city:"Dhaka",area:"Mirpur DOHS",img:"meal.jpg",rating:4.8,reviews:298,rooms:64,free:4,care:["assisted","memory","respite"],from:32000,opened:2019,desc:"A quiet, secure home specialising in memory care, with a circular walking garden designed so no one ever meets a dead end.",features:["Memory-care garden","Secure wing","Music therapy room","Clinic","Family lounge"]},
 {id:"gulshan",name:"GoldenYears Gulshan",city:"Dhaka",area:"Gulshan-2",img:"hands.jpg",rating:5.0,reviews:187,rooms:40,free:3,care:["independent","assisted"],from:56000,opened:2021,desc:"Our smallest, most personal home: forty suites, a chef-led kitchen, private family dining and a concierge for everything else.",features:["Chef-led kitchen","Private dining","Concierge","Spa & salon","Chauffeur service"]},
 {id:"chattogram",name:"GoldenYears Chattogram",city:"Chattogram",area:"Khulshi",img:"walk.jpg",rating:4.7,reviews:264,rooms:78,free:11,care:["independent","assisted","respite"],from:27000,opened:2017,desc:"Sea-breeze verandas, morning walks by the hill, and a kitchen famous for its mezban Fridays — Chattogram the way parents remember it.",features:["Hill-view veranda","Walking club","Mezban Fridays","Physio centre","Guest rooms"]},
 {id:"sylhet",name:"GoldenYears Sylhet",city:"Sylhet",area:"Uposhohor",img:"child.jpg",rating:4.8,reviews:203,rooms:58,free:8,care:["independent","assisted","memory"],from:26000,opened:2020,desc:"Tea-garden green all around, grandchildren welcome every afternoon, and video-call booths so London and Toronto feel next door.",features:["Tea-garden views","Video-call booths","Grandchildren's corner","Prayer hall","Garden pavilion"]},
 {id:"khulna",name:"GoldenYears Khulna",city:"Khulna",area:"Sonadanga",img:"table.jpg",rating:4.7,reviews:176,rooms:52,free:7,care:["independent","respite"],from:24000,opened:2022,desc:"A calm riverside home where the day runs on adda, carrom and fresh fish from the morning market.",features:["Riverside deck","Carrom & chess club","Fresh-fish kitchen","Library","Clinic"]},
 {id:"rajshahi",name:"GoldenYears Rajshahi",city:"Rajshahi",area:"Padma Residential Area",img:"comfort.jpg",rating:4.8,reviews:159,rooms:48,free:5,care:["assisted","memory"],from:25000,opened:2021,desc:"Mango trees, Padma air and our most experienced nursing team — Rajshahi families have trusted this home since 2021.",features:["Mango orchard","Nursing team 24/7","Physio room","Prayer room","Family suites"]},
 {id:"narayanganj",name:"GoldenYears Narayanganj",city:"Narayanganj",area:"Chashara",img:"hold.jpg",rating:4.6,reviews:141,rooms:60,free:12,care:["independent","assisted","respite"],from:23000,opened:2023,desc:"Our newest home, twenty minutes from Dhaka, with large family rooms and the lowest starting price in the GoldenYears family.",features:["Large family rooms","Courtyard garden","Games room","Clinic","Guest parking"]}];
const ACTIVITIES=[
 {id:"a1",name:"Morning Yoga & Breathing",cat:"Wellness",day:"Daily",time:"7:00 AM",place:"Garden pavilion",img:"walk.jpg",seats:24,desc:"Gentle chair and mat yoga led by our physiotherapist — balance, breathing and a good start to the day."},
 {id:"a2",name:"Rabindra Sangeet Circle",cat:"Music",day:"Saturday",time:"5:00 PM",place:"Adda room",img:"couple.jpg",seats:30,desc:"Sing along or simply listen; harmonium provided, requests always honoured."},
 {id:"a3",name:"Carrom & Chess League",cat:"Games",day:"Sunday",time:"4:00 PM",place:"Games room",img:"table.jpg",seats:16,desc:"Our fiercest competition. Trophies monthly, bragging rights forever."},
 {id:"a4",name:"Garden & Rooftop Farming",cat:"Outdoors",day:"Monday",time:"8:00 AM",place:"Rooftop garden",img:"window.jpg",seats:18,desc:"Grow lau, begun and herbs for our own kitchen — raised beds, no bending needed."},
 {id:"a5",name:"Health Talk: Diabetes Care",cat:"Health",day:"Wednesday",time:"11:00 AM",place:"Clinic hall",img:"bp.jpg",seats:40,desc:"Our visiting endocrinologist answers questions in plain Bangla, families welcome."},
 {id:"a6",name:"Story & Poetry Adda",cat:"Culture",day:"Thursday",time:"5:30 PM",place:"Library",img:"child.jpg",seats:26,desc:"Humayun Ahmed to Jibanananda — read aloud, remembered, argued over with tea."},
 {id:"a7",name:"Physiotherapy Group Class",cat:"Wellness",day:"Tuesday",time:"10:00 AM",place:"Physio gym",img:"massage.jpg",seats:14,desc:"Strength and mobility circuits tailored by our physio team for every level."},
 {id:"a8",name:"Family Movie Night",cat:"Culture",day:"Friday",time:"7:00 PM",place:"Cinema room",img:"hands.jpg",seats:50,desc:"Classic Bangla cinema on the big screen; grandchildren get the front row and the popcorn."},
 {id:"a9",name:"Cooking Together: Pitha Day",cat:"Food",day:"Saturday",time:"10:30 AM",place:"Teaching kitchen",img:"meal.jpg",seats:20,desc:"Residents teach our chefs their family pitha recipes — then everyone eats the lesson."}];
const PLANS=[
 {id:"family",name:"Family Portal",price:0,per:"forever",desc:"For families exploring GoldenYears.",features:["Book tours & video tours","Save favourite homes","Care cost calculator","Activity bookings for visits"]},
 {id:"familyplus",name:"Family Plus",price:499,per:"month",desc:"For families with a resident parent.",features:["Daily care updates & photos","Medicine & health reports","Message the care team anytime","Monthly bill & payment history","Priority tour & guest-room booking"],hot:true},
 {id:"familypro",name:"Family Pro",price:999,per:"month",desc:"For siblings sharing care from abroad.",features:["Everything in Family Plus","Up to 6 family members","Weekly video-call scheduling","Quarterly care-plan reviews","Dedicated family coordinator"]}];
const REVIEWS=[
 {n:"Farhana Rahman",r:"Daughter, Dhanmondi",t:"Amma moved in after her hip surgery. Within a month she had friends, a carrom rival and better blood sugar than at home. The daily updates mean I never wonder how she is."},
 {n:"Tanvir Chowdhury",r:"Son in Toronto, Sylhet",t:"I video-call Abba from the booths every Sunday and read his health report on Family Plus. Living abroad used to mean guilt; now it means I still know his day."},
 {n:"Mrs. Rokeya Sultana",r:"Resident, Uttara, age 78",t:"I came for a two-week respite stay and refused to leave. My rooftop lau plants need me — and honestly, so does the adda room."}];

/* ---------- chrome ---------- */
function chrome(){
 const u=user(),ub=$("#userBtn");
 if(ub){ub.textContent=u?("👤 "+u.name.split(" ")[0]):"Log in";ub.href=u?"dashboard.html":"login.html"}
 const page=document.body.dataset.page;
 $$("nav a").forEach(a=>{if(a.dataset.p===page)a.classList.add("active")});
 const mb=$("#menuBtn");if(mb)mb.onclick=()=>$("nav").classList.toggle("open");
 const tb=$("#themeBtn");
 const setT=t=>{document.documentElement.dataset.theme=t;store.set("gy_theme",t)};
 setT(store.get("gy_theme","light"));
 if(tb)tb.onclick=()=>setT(document.documentElement.dataset.theme==="dark"?"light":"dark");
 $$(".acc button").forEach(b=>b.onclick=()=>b.parentElement.classList.toggle("open"));
}
const favs=()=>store.get("gy_favs",[]);
function toggleFav(id){let f=favs();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];store.set("gy_favs",f);toast(f.includes(id)?"Saved to your favourite homes ♥":"Removed from favourites");return f.includes(id)}
function homeCard(h){const f=favs().includes(h.id);
 return `<article class="card"><img src="images/${h.img}" alt="${esc(h.name)}"><div class="pad">
 <button class="fav ${f?"on":""}" data-fav="${h.id}" aria-label="Save favourite">${f?"♥":"♡"}</button>
 <h3>${esc(h.name)}</h3><p class="muted">📍 ${esc(h.area)}, ${esc(h.city)} · since ${h.opened}</p>
 <p><span class="stars">★★★★★</span> <b>${h.rating.toFixed(1)}</b> (${h.reviews} family reviews)</p>
 <p>${h.care.map(c=>`<span class="tag green">${CARE[c].name}</span>`).join("")}</p>
 <p class="muted">${h.rooms} suites · <b>${h.free} available now</b></p>
 <p class="price">${tk(h.from)}<span class="muted" style="font-size:1rem"> /month from</span></p>
 <p><button class="btn small" data-home="${h.id}">See this home</button> <a class="btn small gold" href="tour.html?home=${h.id}">Book a tour</a></p>
 </div></article>`}
function bindHomeCards(root=document){
 root.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const on=toggleFav(b.dataset.fav);b.textContent=on?"♥":"♡";b.classList.toggle("on",on)});
 root.querySelectorAll("[data-home]").forEach(b=>b.onclick=()=>showHome(b.dataset.home));
}
function showHome(id){const h=HOMES.find(x=>x.id===id);if(!h)return;
 let m=$("#modal");if(!m){m=document.createElement("div");m.id="modal";m.className="modal";document.body.appendChild(m)}
 m.innerHTML=`<div class="modalbox"><button class="iconbtn" style="float:right" onclick="document.querySelector('#modal').classList.remove('open')">✕</button>
 <img src="images/${h.img}" alt="${esc(h.name)}"><h2>${esc(h.name)}</h2>
 <p class="muted">📍 ${esc(h.area)}, ${esc(h.city)} · opened ${h.opened} · ${h.rooms} suites, ${h.free} available now</p>
 <p><span class="stars">★★★★★</span> <b>${h.rating.toFixed(1)}</b> from ${h.reviews} family reviews</p>
 <p class="big">${esc(h.desc)}</p>
 <h3>Care offered here</h3><p>${h.care.map(c=>`<span class="tag green">${CARE[c].name} · from ${c==="respite"?tk(CARE[c].from)+"/night":tk(CARE[c].from)+"/month"}</span>`).join("")}</p>
 <h3>At this home</h3><p>${h.features.map(f=>`<span class="tag">${esc(f)}</span>`).join("")}</p>
 <p class="price">${tk(h.from)}<span class="muted" style="font-size:1rem"> /month from, all-inclusive</span></p>
 <p><a class="btn gold" href="tour.html?home=${h.id}">Book a tour here</a> <a class="btn ghost" href="care.html">Estimate care cost</a></p></div>`;
 m.classList.add("open");m.onclick=e=>{if(e.target===m)m.classList.remove("open")}}

/* ---------- pages ---------- */
function pageHome(){
 const el=$("#featuredHomes");if(el){el.innerHTML=[...HOMES].sort((a,b)=>b.rating-a.rating).slice(0,3).map(homeCard).join("");bindHomeCards(el)}
 const rv=$("#reviews");if(rv)rv.innerHTML=REVIEWS.map(r=>`<div class="card"><div class="pad"><p class="stars">★★★★★</p><p class="quote">“${esc(r.t)}”</p><p><b>${esc(r.n)}</b><br><span class="muted">${esc(r.r)}</span></p></div></div>`).join("");
 const ck=$("#careCards");if(ck)ck.innerHTML=Object.entries(CARE).map(([k,c])=>`<div class="card"><div class="pad"><h3>${c.name}</h3><p class="muted">${esc(c.desc)}</p><p class="price">${tk(c.from)}<span class="muted" style="font-size:1rem"> ${k==="respite"?"/night":"/month"} from</span></p><a class="btn small" href="care.html#${k}">What's included</a></div></div>`).join("");
}
function pageHomes(){
 const q=$("#q"),city=$("#city"),care=$("#careF"),sort=$("#sort"),out=$("#homeGrid"),count=$("#count");
 const draw=()=>{let list=HOMES.filter(h=>(!q.value||(h.name+h.area+h.city).toLowerCase().includes(q.value.toLowerCase()))&&(!city.value||h.city===city.value)&&(!care.value||h.care.includes(care.value)));
  if(sort.value==="low")list.sort((a,b)=>a.from-b.from);else if(sort.value==="high")list.sort((a,b)=>b.from-a.from);
  else if(sort.value==="rating")list.sort((a,b)=>b.rating-a.rating);else if(sort.value==="free")list.sort((a,b)=>b.free-a.free);
  count.textContent=list.length+" of "+HOMES.length+" homes";
  out.innerHTML=list.length?list.map(homeCard).join(""):`<p class="big">No home matches that search yet. <button class="btn small" id="resetF">Show all homes</button></p>`;
  bindHomeCards(out);const r=$("#resetF");if(r)r.onclick=()=>{q.value=city.value=care.value="";sort.value="rating";draw()}};
 [q,city,care,sort].forEach(e=>e.addEventListener("input",draw));draw();
}
function pageCare(){
 const el=$("#careDetail");
 if(el)el.innerHTML=Object.entries(CARE).map(([k,c])=>`<div class="card" id="${k}"><div class="pad"><h3>${c.name}</h3><p>${esc(c.desc)}</p><ul>${c.includes.map(i=>`<li>${esc(i)}</li>`).join("")}</ul><p class="price">${tk(c.from)}<span class="muted" style="font-size:1rem"> ${k==="respite"?"/night":"/month"} from</span></p><a class="btn small gold" href="tour.html?care=${k}">Book a tour</a></div></div>`).join("");
 const calc=()=>{const level=$("#cLevel").value,room=+$("#cRoom").value;
  let extras=0;$$(".extra:checked").forEach(x=>extras+=+x.value);
  const base=CARE[level].from;const total=level==="respite"?(base+room+extras):(base+room+extras);
  $("#cOut").innerHTML=`<div class="kv"><span>${CARE[level].name} care</span><b>${tk(base)}</b></div>
  <div class="kv"><span>Suite choice</span><b>${room?tk(room):"Included"}</b></div>
  <div class="kv"><span>Extras</span><b>${extras?tk(extras):"None"}</b></div>
  <div class="kv big"><span>Estimated total</span><span class="price">${tk(total)}<span class="muted" style="font-size:1rem"> ${level==="respite"?"/night":"/month"}</span></span></div>
  <p class="muted">All-inclusive: meals, housekeeping, laundry, activities and 24-hour staff. A nurse assessment confirms the exact care level before move-in — the price never changes without your agreement.</p>
  <p><a class="btn gold" href="tour.html?care=${level}">Book a free tour & assessment</a></p>`};
 ["cLevel","cRoom"].forEach(id=>$("#"+id).addEventListener("input",calc));
 $$(".extra").forEach(x=>x.addEventListener("input",calc));calc();
}
function pageActivities(){
 const cat=$("#aCat"),out=$("#actGrid"),booked=()=>store.get("gy_acts",[]);
 const draw=()=>{const list=ACTIVITIES.filter(a=>!cat.value||a.cat===cat.value);const b=booked();
  out.innerHTML=list.map(a=>{const mine=b.find(x=>x.id===a.id);const left=a.seats-b.filter(x=>x.id===a.id).length;
  return `<article class="card"><img src="images/${a.img}" alt="${esc(a.name)}"><div class="pad">
  <span class="tag gold">${a.cat}</span><h3>${esc(a.name)}</h3>
  <p class="muted">🗓 ${a.day} · ${a.time}<br>📍 ${esc(a.place)} · ${left} seats left</p><p>${esc(a.desc)}</p>
  ${mine?`<p><span class="tag green">✓ You're booked for ${fmt(mine.date)}</span></p><button class="btn small danger" data-cancel="${a.id}">Cancel booking</button>`
        :`<label>Join on <input type="date" id="d-${a.id}" min="${today()}"></label><p><button class="btn small" data-book="${a.id}">Book a seat</button></p>`}
  </div></article>`}).join("");
  out.querySelectorAll("[data-book]").forEach(btn=>btn.onclick=()=>{const a=ACTIVITIES.find(x=>x.id===btn.dataset.book);const d=$("#d-"+a.id).value;
   if(!d){toast("Please choose a date first 📅");return}
   const b2=booked();b2.push({id:a.id,name:a.name,date:d,at:Date.now()});store.set("gy_acts",b2);
   toast("Booked: "+a.name+" on "+fmt(d)+" ✓");draw()});
  out.querySelectorAll("[data-cancel]").forEach(btn=>btn.onclick=()=>{store.set("gy_acts",booked().filter(x=>x.id!==btn.dataset.cancel));toast("Booking cancelled");draw()})};
 cat.addEventListener("input",draw);draw();
}
function pageTour(){
 const params=new URLSearchParams(location.search);
 const homeSel=$("#tHome");homeSel.innerHTML=HOMES.map(h=>`<option value="${h.id}">${esc(h.name)} — ${esc(h.area)}</option>`).join("");
 if(params.get("home"))homeSel.value=params.get("home");
 if(params.get("care"))$("#tCare").value=params.get("care");
 const d=$("#tDate");d.min=today();
 const u=user();if(u){$("#tName").value=u.name;$("#tPhone").value=u.phone||"";$("#tEmail").value=u.email}
 $("#tourForm").onsubmit=e=>{e.preventDefault();const err=$("#tErr");
  const name=$("#tName").value.trim(),phone=$("#tPhone").value.trim(),email=$("#tEmail").value.trim(),date=d.value,time=$("#tTime").value;
  if(name.length<3){err.textContent="Please tell us your name.";return}
  if(!/^01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g,""))){err.textContent="Please enter a valid Bangladeshi mobile number (01XXXXXXXXX).";return}
  if(email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent="That email address doesn't look right.";return}
  if(!date){err.textContent="Please choose a tour date.";return}
  err.textContent="";
  const home=HOMES.find(h=>h.id===homeSel.value);
  const tours=store.get("gy_tours",[]);
  const ref="GY-"+Math.random().toString(36).slice(2,8).toUpperCase();
  tours.push({ref,home:home.name,homeId:home.id,care:$("#tCare").value,type:$("#tType").value,date,time,name,phone,guests:$("#tGuests").value,notes:$("#tNotes").value.trim(),at:Date.now()});
  store.set("gy_tours",tours);
  $("#tourForm").innerHTML=`<h2>Tour booked ✓</h2><p class="big">Thank you, ${esc(name.split(" ")[0])}. Your ${$("#tType")?esc(tours[tours.length-1].type):"tour"} at <b>${esc(home.name)}</b> is set for <b>${fmt(date)}</b> at <b>${esc(time)}</b>.</p>
  <p>Booking reference: <b>${ref}</b>. We will call ${esc(phone)} the day before to confirm, and a reminder will arrive by SMS.</p>
  <p class="muted">Bring your parent if they wish — lunch is on us, and there is no obligation at all.</p>
  <p><a class="btn" href="dashboard.html">See it in my dashboard</a> <a class="btn ghost" href="homes.html">Browse more homes</a></p>`;
  toast("Tour booked ✓ Reference "+ref)};
}
function pagePricing(){
 const el=$("#plans");if(!el)return;
 el.innerHTML=PLANS.map(p=>`<div class="card"><div class="pad">${p.hot?'<span class="tag gold">Most families choose this</span>':""}
 <h3>${p.name}</h3><p class="muted">${esc(p.desc)}</p>
 <p class="price">${p.price?tk(p.price):"Free"}<span class="muted" style="font-size:1rem"> /${p.per}</span></p>
 <ul>${p.features.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
 ${p.price?`<a class="btn ${p.hot?"gold":""}" href="checkout.html?plan=${p.id}">Choose ${p.name}</a>`:`<a class="btn ghost" href="signup.html">Create free account</a>`}
 </div></div>`).join("");
}
function pageCheckout(){
 const params=new URLSearchParams(location.search);
 const plan=PLANS.find(p=>p.id===params.get("plan"))||PLANS[1];
 let discount=0;
 const draw=()=>{const total=Math.round(plan.price*(1-discount));
  $("#sum").innerHTML=`<div class="kv"><span>${plan.name} (monthly)</span><b>${tk(plan.price)}</b></div>
  ${discount?`<div class="kv"><span>Promo discount (${discount*100}%)</span><b>−${tk(plan.price-total)}</b></div>`:""}
  <div class="kv big"><span>Total today</span><span class="price">${tk(total)}</span></div>
  <p class="muted">Renews monthly. Cancel anytime from your dashboard — care itself is billed separately by your home.</p>`;return total};
 let total=draw();
 $("#promoBtn").onclick=()=>{const code=$("#promo").value.trim().toUpperCase();
  if(code==="GOLDEN10"){discount=.10;toast("Promo applied: 10% off ✓")}
  else if(code==="FAMILY20"){discount=.20;toast("Promo applied: 20% off ✓")}
  else{discount=0;toast("That promo code isn't valid")}
  total=draw()};
 $$("input[name=pay]").forEach(r=>r.onchange=()=>{$$(".paybox").forEach(b=>b.style.display="none");$("#pay-"+r.value).style.display="block"});
 $("#payForm").onsubmit=e=>{e.preventDefault();const err=$("#pErr");const method=$("input[name=pay]:checked").value;
  if(method!=="card"){const num=$("#num-"+method).value.replace(/[\s-]/g,"");
   if(!/^01[3-9]\d{8}$/.test(num)){err.textContent="Enter a valid "+(method==="bkash"?"bKash":"Nagad")+" number (01XXXXXXXXX).";return}}
  else{const cn=$("#cardNum").value.replace(/\s/g,"");
   if(!/^\d{16}$/.test(cn)){err.textContent="Enter the 16-digit card number.";return}
   if(!/^\d{2}\/\d{2}$/.test($("#cardExp").value)){err.textContent="Expiry as MM/YY.";return}
   if(!/^\d{3}$/.test($("#cardCvc").value)){err.textContent="Enter the 3-digit CVC.";return}}
  err.textContent="";
  const orders=store.get("gy_orders",[]);
  const ref="GY-PAY-"+Math.random().toString(36).slice(2,8).toUpperCase();
  orders.push({ref,plan:plan.name,total,method,at:Date.now()});store.set("gy_orders",orders);
  store.set("gy_plan",{id:plan.id,name:plan.name,since:today()});
  $("#payWrap").innerHTML=`<h2>Welcome to ${plan.name} ✓</h2><p class="big">Payment of <b>${tk(total)}</b> received via ${method==="card"?"card":method==="bkash"?"bKash":"Nagad"}.</p>
  <p>Receipt reference: <b>${ref}</b>. Your family portal is active now.</p>
  <p><a class="btn" href="dashboard.html">Open my dashboard</a></p>`;toast("Payment successful ✓")};
}
/* ---------- account ---------- */
function pageSignup(){
 $("#suForm").onsubmit=async e=>{e.preventDefault();const err=$("#suErr");
  const name=$("#suName").value.trim(),email=$("#suEmail").value.trim().toLowerCase(),phone=$("#suPhone").value.trim(),pw=$("#suPw").value,pw2=$("#suPw2").value;
  if(name.length<3){err.textContent="Please enter your full name.";return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent="Enter a valid email address.";return}
  if(phone&&!/^01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g,""))){err.textContent="Enter a valid mobile number or leave it blank.";return}
  if(pw.length<8){err.textContent="Password needs at least 8 characters.";return}
  if(pw!==pw2){err.textContent="Passwords don't match.";return}
  const users=store.get("gy_users",[]);
  if(users.find(x=>x.email===email)){err.textContent="An account with this email already exists — please log in.";return}
  const acct={name,email,phone,pw:await hash(email+":"+pw),joined:today()};
  users.push(acct);store.set("gy_users",users);
  store.set("gy_session",{name,email,phone});
  toast("Welcome to GoldenYears, "+name.split(" ")[0]+" ✓");location.href="dashboard.html"};
}
function pageLogin(){
 $("#liForm").onsubmit=async e=>{e.preventDefault();const err=$("#liErr");
  const email=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPw").value;
  const acct=store.get("gy_users",[]).find(x=>x.email===email);
  if(!acct||acct.pw!==await hash(email+":"+pw)){err.textContent="Email or password doesn't match our records.";return}
  store.set("gy_session",{name:acct.name,email:acct.email,phone:acct.phone});
  toast("Welcome back, "+acct.name.split(" ")[0]+" ✓");location.href="dashboard.html"};
}
function pageForgot(){
 $("#fgForm").onsubmit=async e=>{e.preventDefault();const err=$("#fgErr");
  const email=$("#fgEmail").value.trim().toLowerCase(),pw=$("#fgPw").value;
  const users=store.get("gy_users",[]);const acct=users.find(x=>x.email===email);
  if(!acct){err.textContent="No account uses that email yet — create one free.";return}
  if(pw.length<8){err.textContent="New password needs at least 8 characters.";return}
  acct.pw=await hash(email+":"+pw);store.set("gy_users",users);
  toast("Password updated — please log in ✓");location.href="login.html"};
}
function pageDashboard(){
 const u=user();const el=$("#dash");
 if(!u){el.innerHTML=`<div class="formcard" style="text-align:center"><h2>Your family dashboard</h2><p class="muted">Log in to see your tours, activity bookings, favourite homes, messages and plan.</p><p><a class="btn" href="login.html">Log in</a> <a class="btn gold" href="signup.html">Create free account</a></p></div>`;return}
 const tours=store.get("gy_tours",[]),acts=store.get("gy_acts",[]),orders=store.get("gy_orders",[]),plan=store.get("gy_plan",null),msgs=store.get("gy_msgs",[]);
 const favHomes=HOMES.filter(h=>favs().includes(h.id));
 el.innerHTML=`
 <h1>Assalamu alaikum, ${esc(u.name.split(" ")[0])}</h1>
 <p class="lead">${esc(u.email)}${u.phone?" · "+esc(u.phone):""} · Plan: <b>${plan?esc(plan.name):"Family Portal (free)"}</b>${plan?" since "+fmt(plan.since):""}</p>
 <div class="stats">
  <div class="stat"><b>${tours.length}</b>Tours booked</div>
  <div class="stat"><b>${acts.length}</b>Activities booked</div>
  <div class="stat"><b>${favHomes.length}</b>Favourite homes</div>
  <div class="stat"><b>${orders.length}</b>Payments</div></div>
 <div class="grid2">
 <div class="card"><div class="pad"><h3>🗓 My tours</h3>
  ${tours.length?tours.map((t,i)=>`<div class="kv"><span><b>${esc(t.home)}</b><br><span class="muted">${fmt(t.date)} · ${esc(t.time)} · ${esc(t.type)} · ref ${t.ref}</span></span><button class="btn small danger" data-deltour="${i}">Cancel</button></div>`).join(""):`<p class="muted">No tours yet.</p><a class="btn small gold" href="tour.html">Book a free tour</a>`}
 </div></div>
 <div class="card"><div class="pad"><h3>🎨 My activities</h3>
  ${acts.length?acts.map((a,i)=>`<div class="kv"><span><b>${esc(a.name)}</b><br><span class="muted">${fmt(a.date)}</span></span><button class="btn small danger" data-delact="${i}">Cancel</button></div>`).join(""):`<p class="muted">Nothing booked yet.</p><a class="btn small" href="activities.html">See activities</a>`}
 </div></div>
 <div class="card"><div class="pad"><h3>♥ Favourite homes</h3>
  ${favHomes.length?favHomes.map(h=>`<div class="kv"><span><b>${esc(h.name)}</b><br><span class="muted">${esc(h.area)}, ${esc(h.city)} · from ${tk(h.from)}/month</span></span><a class="btn small" href="tour.html?home=${h.id}">Book tour</a></div>`).join(""):`<p class="muted">Tap ♥ on any home to save it here.</p><a class="btn small" href="homes.html">Browse homes</a>`}
 </div></div>
 <div class="card"><div class="pad"><h3>🧾 Payments</h3>
  ${orders.length?orders.map(o=>`<div class="kv"><span><b>${esc(o.plan)}</b><br><span class="muted">${o.ref} · ${esc(o.method)}</span></span><b>${tk(o.total)}</b></div>`).join(""):`<p class="muted">No payments yet.</p><a class="btn small" href="pricing.html">See family plans</a>`}
 </div></div></div>
 <div class="card"><div class="pad"><h3>💬 Message the care team</h3>
  <div id="msgList">${msgs.length?msgs.map(m=>`<p><b>You:</b> ${esc(m.text)}<br><span class="muted">${new Date(m.at).toLocaleString("en-GB")}</span></p><p><b>GoldenYears care team:</b> Thank you — we have received your message and will reply here and by phone within one working day. For anything urgent, call <a href="tel:+8801700000000">01700-000000</a> any time.</p>`).join(""):`<p class="muted">Questions about a parent, a home or a bill? Write to us here.</p>`}</div>
  <div class="field"><label for="msgText">Your message</label><textarea id="msgText" rows="3" placeholder="e.g. Can Amma bring her own furniture to Dhanmondi?"></textarea></div>
  <button class="btn" id="msgSend">Send message</button></div></div>
 <p style="margin-top:26px"><button class="btn ghost" id="logout">Log out</button>
 <button class="btn danger" id="wipe">Delete my data</button></p>`;
 el.querySelectorAll("[data-deltour]").forEach(b=>b.onclick=()=>{const t=store.get("gy_tours",[]);t.splice(+b.dataset.deltour,1);store.set("gy_tours",t);toast("Tour cancelled");pageDashboard()});
 el.querySelectorAll("[data-delact]").forEach(b=>b.onclick=()=>{const t=store.get("gy_acts",[]);t.splice(+b.dataset.delact,1);store.set("gy_acts",t);toast("Activity cancelled");pageDashboard()});
 $("#msgSend").onclick=()=>{const v=$("#msgText").value.trim();if(v.length<4){toast("Please write a little more");return}
  const m=store.get("gy_msgs",[]);m.push({text:v,at:Date.now()});store.set("gy_msgs",m);toast("Message sent to the care team ✓");pageDashboard()};
 $("#logout").onclick=()=>{localStorage.removeItem("gy_session");toast("Logged out — take care");location.href="index.html"};
 $("#wipe").onclick=()=>{if(confirm("Delete your GoldenYears account data from this browser?")){["gy_session","gy_tours","gy_acts","gy_orders","gy_plan","gy_msgs","gy_favs"].forEach(k=>localStorage.removeItem(k));toast("Your data has been deleted");location.href="index.html"}};
}
function pageContact(){
 const f=$("#contactForm");if(!f)return;
 f.onsubmit=e=>{e.preventDefault();const err=$("#ctErr");
  if($("#ctName").value.trim().length<3){err.textContent="Please tell us your name.";return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($("#ctEmail").value.trim())){err.textContent="Enter a valid email so we can reply.";return}
  if($("#ctMsg").value.trim().length<10){err.textContent="Please write a little more so we can help.";return}
  const m=store.get("gy_msgs",[]);m.push({text:$("#ctMsg").value.trim(),at:Date.now()});store.set("gy_msgs",m);
  f.innerHTML=`<h2>Message received ✓</h2><p class="big">Thank you. A family coordinator will reply within one working day. For anything urgent, call us any time on <a href="tel:+8801700000000">01700-000000</a>.</p><p><a class="btn" href="tour.html">Book a tour instead</a></p>`;
  toast("Message sent ✓")};
}
document.addEventListener("DOMContentLoaded",()=>{chrome();
 const p=document.body.dataset.page;
 ({home:pageHome,homes:pageHomes,care:pageCare,activities:pageActivities,tour:pageTour,pricing:pagePricing,checkout:pageCheckout,signup:pageSignup,login:pageLogin,forgot:pageForgot,dashboard:pageDashboard,contact:pageContact}[p]||(()=>{}))();
});
