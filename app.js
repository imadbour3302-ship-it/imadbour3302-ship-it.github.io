// ── i18n ──────────────────────────────────────────────
const I18N = {
  en: {
    nav_home:"Home", nav_projects:"Projects", nav_services:"Services", nav_radar:"Live Radar", nav_demo:"Bot Demo", nav_contact:"Contact",
    kicker:"Algeria · developer",
    hero_t:"I build systems that <span class='g'>work while you sleep.</span>",
    hero_p:"Automation end-to-end — pipelines that find and pitch clients, bots that run bookings for local businesses, and tools that hunt open-source bounties before the crowd sees them.",
    cta_projects:"View projects", cta_radar:"Live bounty radar",
    st_repos:"public repos", st_followers:"followers", st_langs:"languages", st_uptime:"live demos",
    sec_feat:"Featured work", sec_feat_s:"Real tools I actually run — every one of them.",
    sec_live:"Live, in your browser", sec_live_s:"No screenshots — click and use them.",
    live_radar_t:"Bounty Radar", live_radar_p:"Fresh GitHub bounties with real rewards — scanned live, newest first.",
    live_demo_t:"Business Bot", live_demo_p:"A working Telegram-style booking bot for a local clinic — try the full flow.",
    foot_l:"Built by Imad B.", foot_r:"Open to automation work & bounties",
  },
  fr: {
    nav_home:"Accueil", nav_projects:"Projets", nav_services:"Services", nav_radar:"Radar live", nav_demo:"Démo bot", nav_contact:"Contact",
    kicker:"Algérie · développeur",
    hero_t:"Je construis des systèmes qui <span class='g'>bossent pendant que vous dormez.</span>",
    hero_p:"De l'automatisation de bout en bout — pipelines qui trouvent et démarchent des clients, bots qui gèrent les réservations, outils qui traquent les bounties open-source avant tout le monde.",
    cta_projects:"Voir les projets", cta_radar:"Radar de bounties",
    st_repos:"repos publics", st_followers:"abonnés", st_langs:"langages", st_uptime:"démos live",
    sec_feat:"Projets phares", sec_feat_s:"De vrais outils que j'utilise — chacun d'eux.",
    sec_live:"En direct, dans votre navigateur", sec_live_s:"Pas de captures — cliquez et utilisez.",
    live_radar_t:"Radar de bounties", live_radar_p:"Bounties GitHub fraîches avec vraies récompenses — scannées en direct.",
    live_demo_t:"Business Bot", live_demo_p:"Un bot de réservation façon Telegram pour un commerce local — testez le flux complet.",
    foot_l:"Construit par Imad B.", foot_r:"Ouvert aux missions & bounties",
  },
  ar: {
    nav_home:"الرئيسية", nav_projects:"المشاريع", nav_services:"الخدمات", nav_radar:"الرادار الحي", nav_demo:"ديمو البوت", nav_contact:"تواصل",
    kicker:"الجزائر · مطوّر",
    hero_t:"أبني أنظمة <span class='g'>تشتغل وأنت نائم.</span>",
    hero_p:"أتمتة من البداية للنهاية — خطوط تجد الزبائن وتبيع لهم، بوتات تدير الحجوزات للمحلات المحلية، وأدوات تصطاد الباونتيز مفتوحة المصدر قبل أن يراها الجميع.",
    cta_projects:"شاهد المشاريع", cta_radar:"رادار الباونتيز",
    st_repos:"مستودعات عامة", st_followers:"متابِعون", st_langs:"لغات برمجة", st_uptime:"ديموهات حية",
    sec_feat:"أبرز الأعمال", sec_feat_s:"أدوات حقيقية أستعملها فعلاً — كل واحدة منها.",
    sec_live:"حيّ، في متصفحك", sec_live_s:"لقطات؟ لا — اضغط وجرب بنفسك.",
    live_radar_t:"رادار الباونتيز", live_radar_p:"باونتيز GitHub طازجة بمكافآت حقيقية — تُمسح مباشرة، الأحدث أولاً.",
    live_demo_t:"بوت الأعمال", live_demo_p:"بوت حجز بأسلوب تيليغرام لمحل محلي — جرّب المسار كاملاً.",
    foot_l:"بناه عماد ب.", foot_r:"متاح لأعمال الأتمتة والباونتيز",
  },
};
function setLang(l){
  localStorage.setItem("lang",l);
  document.documentElement.lang=l;
  document.documentElement.dir=l==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const k=el.dataset.i18n; if(I18N[l][k]!==undefined) el.innerHTML=I18N[l][k];
  });
  document.querySelectorAll(".langs button").forEach(b=>b.classList.toggle("on",b.dataset.l===l));
}
window._setLang=setLang;
setLang(localStorage.getItem("lang")||"en");

// ── mobile nav ────────────────────────────────────────
const bg=document.querySelector(".burger");
if(bg)bg.onclick=()=>document.querySelector(".nav-links").classList.toggle("open");

// ── particle canvas ───────────────────────────────────
const cv=document.getElementById("fx");
if(cv){
  const ctx=cv.getContext("2d");let W,H,P=[];
  const size=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};
  size();addEventListener("resize",size);
  for(let i=0;i<70;i++)P.push({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.0006,vy:(Math.random()-.5)*.0006});
  (function draw(){
    ctx.clearRect(0,0,W,H);
    for(const p of P){
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>1)p.vx*=-1; if(p.y<0||p.y>1)p.vy*=-1;
      ctx.fillStyle="rgba(88,166,255,.55)";
      ctx.beginPath();ctx.arc(p.x*W,p.y*H,1.4,0,7);ctx.fill();
    }
    for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
      const dx=(P[i].x-P[j].x)*W,dy=(P[i].y-P[j].y)*H,d=Math.hypot(dx,dy);
      if(d<130){ctx.strokeStyle=`rgba(88,166,255,${(1-d/130)*.16})`;ctx.beginPath();ctx.moveTo(P[i].x*W,P[i].y*H);ctx.lineTo(P[j].x*W,P[j].y*H);ctx.stroke()}
    }
    requestAnimationFrame(draw);
  })();
}

// ── live GitHub stats (real API, real numbers) ────────
fetch("https://api.github.com/users/imadbour3302-ship-it")
  .then(r=>r.json()).then(u=>{
    const el=document.getElementById("ghRepos");if(el)el.textContent=u.public_repos??"—";
    const f=document.getElementById("ghFollow");if(f)f.textContent=u.followers??"—";
  }).catch(()=>{});
