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
