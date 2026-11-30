/* shared: rotating announcement bar, menu drawer, image zoom */
(function(){
  var msgs=["Get a soft serve machine at no charge with our consignment deal","Buy a machine and get 100% maintenance and spare parts coverage","1 pack + 2 liters of water = 30 scoops of soft serve","Training and monthly maintenance by the TipTop team"],a=0,t=document.getElementById("aText");
  function show(d){a=(a+d+msgs.length)%msgs.length;t.style.opacity=0;setTimeout(function(){t.textContent=msgs[a];t.style.opacity=1},200)}
  document.getElementById("aPrev").onclick=function(){show(-1)};document.getElementById("aNext").onclick=function(){show(1)};
  setInterval(function(){show(1)},5000);
  var dr=document.getElementById("drawer");
  function open(o){dr.classList.toggle("open",o);dr.setAttribute("aria-hidden",o?"false":"true");document.body.style.overflow=o?"hidden":""}
  document.getElementById("menuOpen").onclick=function(){open(true)};
  dr.addEventListener("click",function(e){if(e.target.hasAttribute("data-close")||e.target.tagName==="A")open(false)});
  var lb=document.getElementById("lb");
  if(lb){var li=lb.querySelector("img");
    document.addEventListener("click",function(e){var z=e.target.closest("[data-zoom]");if(!z)return;e.preventDefault();li.src=z.getAttribute("data-zoom");li.alt=z.getAttribute("data-alt")||"";lb.classList.add("open")});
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
  function link(){return "https://tiptopegy.com/"+(ar()?"?lang=ar":"")}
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
    else if(h.indexOf("maps.app.goo.gl")>-1||h.indexOf("google.com/maps")>-1)ev("open_factory_map");
    else if(h.indexOf("#contact")>-1)ev("partner_with_us");
    else if(a.classList.contains("share-float"))ev("share_website");
    else if(a.classList.contains("lang-btn"))ev("switch_language",{to:a.lang});
    else if(a.id==="mdetails")ev("machine_full_details",{machine:(document.getElementById("card")||{getAttribute:function(){}}).getAttribute("data-key")});
  },true);
  try{ev("site_language",{language:document.documentElement.lang||"en"})}catch(e){}
})();

/* ===== Product showcase: floating product with colour blob; switch by picker, dots, swipe or every 6 s ===== */
(function(){
  var shows=document.querySelectorAll(".show");if(!shows.length)return;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  [].forEach.call(shows,function(sh){
    var stage=sh.querySelector(".stage"),pms=sh.querySelectorAll(".pm"),panes=sh.querySelectorAll(".pane"),picks=sh.querySelectorAll(".pick"),dots=sh.querySelectorAll(".dots i"),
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
    [].forEach.call(stage.querySelectorAll("a"),function(a){a.addEventListener("click",function(e){e.stopPropagation()})});
    /* auto-rotate while visible, pausing after the visitor interacts */
    var seen=false;
    if("IntersectionObserver" in window){new IntersectionObserver(function(es){seen=es[0].isIntersecting},{threshold:.35}).observe(sh)}else seen=true;
    timer=setInterval(function(){if(!seen||document.hidden||Date.now()<idle||sh.matches(":hover"))return;go(cur+1,false)},6000);
  });
})();

/* ===== Request a call back: opens WhatsApp with the details filled in (no server) ===== */
(function(){
  var forms=document.querySelectorAll(".cbform");if(!forms.length)return;
  [].forEach.call(forms,function(f){f.addEventListener("submit",function(e){e.preventDefault();
    var ar=document.documentElement.classList.contains("ar"),name=f.name.value.trim(),phone=f.phone.value.trim(),place=f.place.options[f.place.selectedIndex].text,mach=f.machine.options[f.machine.selectedIndex].text;
    f.name.classList.toggle("err",!name);f.phone.classList.toggle("err",!phone);if(!name||!phone){(name?f.phone:f.name).focus();return}
    var msg=ar?"مرحبًا تيب توب، أنا "+name+" من "+place+". مهتم بـ"+mach+". من فضلكم اتصلوا بي على "+phone+".":"Hi TipTop, I'm "+name+" from a "+place.toLowerCase()+". I'm interested in the "+mach.toLowerCase()+". Please call me back on "+phone+".";
    window.open("https://wa.me/201016323631?text="+encodeURIComponent(msg),"_blank","noopener");});});
})();
