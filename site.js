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
