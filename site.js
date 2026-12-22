/* shared: rotating announcement bar, menu drawer, image zoom */
(function(){
  var NEWS=/index\.html$|\/$/.test(location.pathname)||location.pathname===""?"#news":"index.html#news";
  var msgs=[{t:"Get a soft serve machine at no charge with our consignment deal"},{t:"Canel\u00e9's Christmas edition, topped with TipTop soft serve",n:1},{t:"Willy's \u00d7 Nutella: a first for the region",n:1},{t:"Buy a machine and get 100% maintenance and spare parts coverage"},{t:"Drip by Tortina is now open in District 5",n:1},{t:"1 pack + 2 liters of water = 30 scoops of soft serve"},{t:"New One Hand machines arrive at the end of February",n:1},{t:"Training and monthly maintenance by the TipTop team"}],a=0,t=document.getElementById("aText");
  function render(m){t.textContent="";if(m.n){var l=document.createElement("a");l.className="anews";l.href=NEWS;var b=document.createElement("b");b.textContent="News";l.appendChild(b);l.appendChild(document.createTextNode(m.t));t.appendChild(l)}else t.textContent=m.t}
  function show(d){a=(a+d+msgs.length)%msgs.length;t.style.opacity=0;setTimeout(function(){render(msgs[a]);t.style.opacity=1},200)}
  document.getElementById("aPrev").onclick=function(){show(-1)};document.getElementById("aNext").onclick=function(){show(1)};
  setInterval(function(){show(1)},5000);
  var dr=document.getElementById("drawer");
  function open(o){dr.classList.toggle("open",o);dr.setAttribute("aria-hidden",o?"false":"true");document.body.style.overflow=o?"hidden":""}
  document.getElementById("menuOpen").onclick=function(){open(true)};
  dr.addEventListener("click",function(e){if(e.target.hasAttribute("data-close")||e.target.tagName==="A")open(false)});
  var lb=document.getElementById("lb");
  if(lb){var li=lb.querySelector("img");
    var zoom=function(z){var zi=z.querySelector("img");li.src=z.getAttribute("data-zoom");li.alt=z.getAttribute("data-alt")||(zi&&zi.alt)||"";lb.classList.add("open")};window.ttZoom=zoom;
    document.addEventListener("click",function(e){var z=e.target.closest("[data-zoom]");if(!z)return;e.preventDefault();zoom(z)});
    lb.addEventListener("click",function(e){if(e.target!==li){lb.classList.remove("open");li.removeAttribute("src")}})}
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){open(false);if(lb)lb.classList.remove("open")}});
})();
document.addEventListener("click",function(e){var c=e.target.closest("[data-m]");if(c)try{sessionStorage.setItem("tt-m",c.getAttribute("data-m"))}catch(x){}});

/* share button: opens the phone's share sheet, or copies the website link */
(function(){
  var b=document.createElement("button");b.type="button";b.className="share-float";b.setAttribute("aria-label","Share website");
  b.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.7l6.8-4.2M8.6 13.3l6.8 4.2"/></svg><span class="share-tip" role="status" aria-live="polite"></span>';
  document.body.appendChild(b);
  var tip=b.querySelector(".share-tip"),t;
  function ar(){return document.documentElement.lang==="ar"}
  function link(){return "https://tiptopegy.com/"+(ar()?"ar/":"")}
  function say(en,a){tip.textContent=ar()?a:en;b.classList.add("show");clearTimeout(t);t=setTimeout(function(){b.classList.remove("show")},2200)}
  function copy(u){
    if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(u);
    return new Promise(function(ok,no){var i=document.createElement("input");i.value=u;i.setAttribute("readonly","");i.style.cssText="position:fixed;opacity:0;top:0;left:0";document.body.appendChild(i);i.select();i.setSelectionRange(0,999);var d=false;try{d=document.execCommand("copy")}catch(e){}i.remove();d?ok():no()})}
  b.addEventListener("click",function(){var u=link();
    var touch=window.matchMedia&&window.matchMedia("(pointer:coarse)").matches;
    if(navigator.share&&touch){navigator.share({title:"TipTop",text:ar()?"تيب توب · حلول السوفت آيس كريم":"TipTop · Soft ice cream solutions",url:u}).catch(function(){});return}
    copy(u).then(function(){say("Link copied","تم نسخ الرابط")},function(){say(u,u)})});
})();

/* visitor statistics: count taps on the contact, share, language and details buttons */
(function(){
  function ev(n,p){try{if(window.gtag)gtag("event",n,p||{})}catch(e){}}
  document.addEventListener("click",function(e){
    var a=e.target.closest("a,button");if(!a)return;var h=a.getAttribute("href")||"";
    if(h.indexOf("tel:")===0)ev("contact_call",{number:h.slice(4)});
    else if(h.indexOf("wa.me")>-1)ev("contact_whatsapp");
    else if(h.indexOf("mailto:")===0)ev("contact_email");
    else if(h.indexOf("instagram.com")>-1)ev("open_instagram");
    else if(h.indexOf("facebook.com")>-1)ev("open_facebook");
    else if(h.indexOf("youtube.com")>-1)ev("open_youtube");
    else if(h.indexOf("maps.app.goo.gl")>-1||h.indexOf("google.com/maps")>-1)ev("open_factory_map");
    else if(h.indexOf("#contact")>-1)ev("partner_with_us");
    else if(a.classList.contains("share-float"))ev("share_website");
    else if(a.classList.contains("lang-btn"))ev("switch_language",{to:a.lang});
    else if(a.classList.contains("mdet-open"))ev("machine_full_details",{machine:a.getAttribute("data-key")||""});
    else if(a.id==="mdetails")ev("machine_full_details",{machine:(document.getElementById("card")||{getAttribute:function(){}}).getAttribute("data-key")});
  },true);
  try{ev("site_language",{language:document.documentElement.lang||"en"})}catch(e){}
})();

/* visitor statistics: the partners video (it plays only when the visitor presses play) */
(function(){
  var v=document.getElementById("brandsVideo");if(!v)return;var w=v.parentNode,tap=w&&w.querySelector(".vtap");
  function ev(n,p){try{if(window.gtag)gtag("event",n,p||{})}catch(e){}}
  var on=false,half=false,done=false,sent=false,sec=0,last=null;
  if(tap)tap.addEventListener("click",function(){if(!on){on=true;ev("video_play")}});
  v.addEventListener("timeupdate",function(){if(!on)return;var t=v.currentTime,d=v.duration;
    if(last!=null&&t>last&&t-last<2)sec+=t-last;
    if(d&&isFinite(d)){if(!half&&sec>=d/2){half=true;ev("video_half")}if(!done&&(sec>=d*0.95||(last!=null&&last>d*0.9&&t<d*0.1&&sec>=d*0.5))){done=true;ev("video_complete")}}
    last=t});
  v.addEventListener("seeking",function(){last=null});
  function bye(){if(!on||sent||sec<1)return;sent=true;ev("video_watched",{value:Math.round(sec)})}
  document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")bye()});
  window.addEventListener("pagehide",bye);
})();

/* ===== Product showcase: floating product with colour blob; switch by picker, dots, swipe or every 6 s ===== */
(function(){
  var shows=document.querySelectorAll(".show");if(!shows.length)return;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  [].forEach.call(shows,function(sh){
    var stage=sh.querySelector(".stage"),pms=sh.querySelectorAll(".pm"),panes=sh.querySelectorAll(".pane"),picks=sh.querySelectorAll(".pick"),dots=sh.querySelectorAll(".dots i"),rps=sh.querySelectorAll(".rp"),
        big=sh.querySelector(".bigword .bw"),cnt=sh.querySelector(".bigword small"),n=pms.length,cur=0,busy=false,timer=null,idle=0;
    function meta(i){var d=(sh.getAttribute("data-c"+i)||"").split("|");return {c1:d[0],c2:d[1],ink:d[2],big:d[3],count:d[4]}}
    function go(i,user){
      i=(i+n)%n;if(i===cur||busy)return;busy=true;var from=cur;cur=i;var m=meta(i);
      stage.style.setProperty("--c1",m.c1);stage.style.setProperty("--c2",m.c2);stage.style.setProperty("--ink",m.ink);
      sh.classList.add("sw");
      setTimeout(function(){big.textContent=m.big;cnt.textContent=m.count;sh.classList.remove("sw")},reduce?0:330);
      pms[from].classList.remove("on","in");pms[from].classList.add("out");
      pms[i].classList.remove("out");pms[i].classList.add("on","in");
      setTimeout(function(){pms[from].classList.remove("out");busy=false},reduce?20:650);
      [].forEach.call(panes,function(p,k){p.classList.toggle("on",k===i)});
      [].forEach.call(picks,function(p,k){p.classList.toggle("on",k===i);p.setAttribute("aria-selected",k===i?"true":"false")});
      [].forEach.call(dots,function(d,k){d.classList.toggle("on",k===i)});
      [].forEach.call(rps,function(r,k){r.classList.toggle("on",k===i)});
      if(user)idle=Date.now()+20000;
    }
    [].forEach.call(picks,function(p,k){p.setAttribute("role","tab");p.addEventListener("click",function(){go(k,true)});if(sh.classList.contains("cshow"))p.addEventListener("mouseenter",function(){go(k,true)})});
    /* gentle 3D tilt that follows the pointer on the stage */
    stage.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;var r=stage.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      stage.style.setProperty("--ry",(-12+x*18).toFixed(1)+"deg");stage.style.setProperty("--rx",(4-y*10).toFixed(1)+"deg")});
    stage.addEventListener("pointerleave",function(){stage.style.setProperty("--ry","-12deg");stage.style.setProperty("--rx","4deg")});
    /* swipe on touch */
    var sx=null;stage.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
    stage.addEventListener("touchend",function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1),true)},{passive:true});
    stage.addEventListener("click",function(){go(cur+1,true)});
    [].forEach.call(stage.querySelectorAll("a"),function(a){a.addEventListener("click",function(e){e.stopPropagation();if(a.hasAttribute("data-zoom")&&window.ttZoom){e.preventDefault();window.ttZoom(a);idle=Date.now()+20000}})});
    /* auto-rotate while visible, pausing after the visitor interacts */
    var seen=false;
    if("IntersectionObserver" in window){new IntersectionObserver(function(es){seen=es[0].isIntersecting},{threshold:.35}).observe(sh)}else seen=true;
    timer=setInterval(function(){if(!seen||document.hidden||Date.now()<idle||sh.matches(":hover"))return;go(cur+1,false)},6000);
  });
})();

/* ===== Request a call back: opens WhatsApp with the details filled in (no server) ===== */
(function(){
  var forms=document.querySelectorAll(".cbform");if(!forms.length)return;
  function sel(s){return s.options[s.selectedIndex].text}
  [].forEach.call(forms,function(f){f.addEventListener("submit",function(e){e.preventDefault();
    var ar=document.documentElement.classList.contains("ar"),name=f.name.value.trim(),biz=f.business.value.trim(),kind=sel(f.kind),place=sel(f.place),area=sel(f.area),mach=sel(f.machine);
    f.name.classList.toggle("err",!name);f.business.classList.toggle("err",!biz);
    if(!name||!biz){(name?f.business:f.name).focus();return}
    var di=f.deal.selectedIndex,dEn=di?"and I would like to buy the machine":"on the free machine (consignment) deal",dAr=di?"وأرغب في شراء الماكينة":"بنظام الماكينة المجانية (أمانة)";
    try{if(window.gtag)gtag("event","callback_request",{machine:["floor","counter","onehand","not_sure"][f.machine.selectedIndex]||"",deal:di?"buy":"free",
      business_type:["specialty_coffee","fast_food","restaurant","dessert_shop","cafe","gaming","other"][f.kind.selectedIndex]||"",place:["shop","kiosk"][f.place.selectedIndex]||"",
      area:["cairo","giza","alexandria","hurghada","sharm_el_sheikh","mansoura","ismailia","port_said","tanta","zagazig","assiut","luxor","aswan","other"][f.area.selectedIndex]||""})}catch(e2){}
    var msg=ar?"مرحبًا تيب توب، أنا "+name+" من "+biz+" ("+kind+" – "+place+") في "+area+". مهتم بـ "+mach+" "+dAr+".":
             "Hi TipTop, I'm "+name+" from "+biz+" ("+kind.toLowerCase()+", "+place.toLowerCase()+") in "+area+". I'm interested in the "+mach.toLowerCase()+" "+dEn+".";
    window.open("https://wa.me/201016323631?text="+encodeURIComponent(msg),"_blank","noopener");});});
})();

/* ===== News: "Read the story" drawer ===== */
(function(){
  var btns=document.querySelectorAll(".nread");if(!btns.length)return;
  var R=((document.currentScript||{}).src||"").replace(/[^\/]*$/,""); /* the site folder, also from the Arabic pages */
  var S={
    canele:{tag:"Christmas",date:"13 December 2026",title:"Canel\u00e9's Christmas edition, topped with TipTop soft serve",hero:R+"img/news-canele.webp",heroFit:"contain",
      body:["Canel\u00e9 P\u00e2tisserie has launched its Christmas edition: Brownies with Chocolate Fudge, crowned with a swirl of TipTop soft serve.",
            "Canel\u00e9 serves soft serve made with TipTop powders on TipTop machines.",
            "Congratulations to the Canel\u00e9 team on the new Christmas edition."],
      gal:[R+"img/news-canele.webp"],cta:["Partner with us","#contact"]},
    willys:{tag:"Partnership",date:"29 September 2026",title:"Willy's \u00d7 Nutella: a first for the region",hero:R+"img/news-willys-2.webp",heroFit:"",
      body:["Willy's has teamed up with Ferrero in Nutella's first official collaboration with a local brand in the Middle East and North Africa.",
            "The result is Nutella and Kinder Bueno soft serve, made with TipTop's recipe and materials: the same French-ingredient powders we supply to our partners across Egypt.",
            "Ask us how your place can serve it too."],
      gal:[R+"img/news-willys.webp?v=2",R+"img/news-willys-2.webp"],cta:["Partner with us","#contact"]},
    drip:{tag:"New opening",date:"25 November 2026",title:"Drip by Tortina is now open in District 5",hero:R+"img/news-drip.webp?v=2",heroFit:"",
      body:["After its first shop in O1, Drip has opened its second in District 5, and you can enjoy TipTop soft serve there.",
            "Both Drip shops serve soft serve made with TipTop powders on TipTop machines.",
            "Congratulations to the Drip team on the new opening."],
      gal:[R+"img/news-drip.webp?v=2"],cta:["Partner with us","#contact"]},
    onehand:{tag:"Coming soon",date:"End of February",title:"New One Hand machines arrive at the end of February",hero:R+"img/machine-onehand.webp?v=15",heroFit:"contain",
      body:["Our most compact machine is on its way: one flavor, 1200 W, 50 kg, 650 \u00d7 230 \u00d7 720 mm, made for caf\u00e9s, kiosks and small counters.",
            "Reserve yours now, before the new stock lands."],
      gal:[R+"img/machine-onehand.webp?v=15",R+"img/feat/onehand-features.webp?v=3"],cta:["Reserve yours","#contact"]}
  };
  var box=document.createElement("div");box.className="mdet nstory";box.setAttribute("aria-hidden","true");
  box.innerHTML='<div class="mdet-shade" data-x></div><div class="mdet-panel" role="dialog" aria-modal="true" aria-labelledby="nsTitle"><button class="mdet-x" type="button" data-x aria-label="Close">\u00d7</button><h3 id="nsTitle"></h3><div class="nsbody"></div></div>';
  document.body.appendChild(box);var last=null;
  function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
  function open(k,b){var s=S[k];if(!s)return;last=b;
    box.querySelector("#nsTitle").textContent=s.title;
    var h='<div class="nsmeta"><span class="ntag">'+esc(s.tag)+'</span>'+(s.date?'<span class="nsdate">'+esc(s.date)+'</span>':'')+'</div>';
    h+='<img class="nshero '+s.heroFit+'" src="'+s.hero+'" alt="">';
    h+=s.body.map(function(p){return '<p>'+esc(p)+'</p>'}).join("");
    if(s.gal.length>1)h+='<div class="nsgal">'+s.gal.map(function(g){return '<img src="'+g+'" alt="" loading="lazy" class="'+(g.indexOf("onehand")>-1?"contain":"")+'" data-zoom="'+g+'">'}).join("")+'</div>';
    h+='<div class="nscta"><a class="btn pink" href="'+s.cta[1]+'">'+esc(s.cta[0])+'</a></div>';
    box.querySelector(".nsbody").innerHTML=h;box.classList.add("open");box.setAttribute("aria-hidden","false");document.documentElement.style.overflow="hidden";box.querySelector(".mdet-x").focus();}
  function close(){box.classList.remove("open");box.setAttribute("aria-hidden","true");document.documentElement.style.overflow="";if(last)last.focus()}
  [].forEach.call(btns,function(b){b.addEventListener("click",function(){open(b.getAttribute("data-story"),b)})});
  box.addEventListener("click",function(e){if(e.target.closest("[data-x]")){close();return}if(e.target.closest(".nscta a"))close();});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&box.classList.contains("open"))close()},true);
})();

/* ===== v71: company profile video. Plays silently while it is on screen; where a device blocks autoplay or asks for
   reduced motion, the cover (the profile's first slide) stays with a play button; a pause button while it plays ===== */
(function(){
  var v=document.querySelector('.dl-video'); if(!v) return;
  var box=v.parentNode, b=box.querySelector('.dl-play'), ar=document.documentElement.lang==='ar';
  var L=ar?{play:'شغّل الفيديو',pause:'أوقف الفيديو مؤقتًا'}:{play:'Play video',pause:'Pause video'};
  var still=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches), held=still, seen=false, wait=null;
  v.muted=true; v.defaultMuted=true; v.playsInline=true;
  function show(st){ if(!b) return; box.classList.toggle('is-playing',st==='playing'); box.classList.toggle('is-paused',st==='paused'); b.hidden=false; b.setAttribute('aria-label',st==='playing'?L.pause:L.play); }
  function stop(){ held=true; clearTimeout(wait); show('paused'); }
  function play(){ if(v.preload!=='auto') v.preload='auto'; var p=v.play(); if(p&&p.then) p.then(null,function(){ if(v.paused) stop(); });
    clearTimeout(wait); wait=setTimeout(function(){ if(v.paused&&seen&&!held) stop(); },4000); }  /* blocked without a word: offer the button */
  v.addEventListener('playing',function(){ held=false; clearTimeout(wait); show('playing'); });
  if(b) b.addEventListener('click',function(){ if(v.paused){ held=false; play(); } else { v.pause(); stop(); } });
  if(still) show('paused');
  if(!('IntersectionObserver' in window)){ seen=true; if(!held) play(); return; }
  new IntersectionObserver(function(es){ es.forEach(function(e){ seen=e.isIntersecting; if(seen){ if(!held) play(); } else if(!v.paused) v.pause(); }); },{threshold:0.35}).observe(v);
})();
