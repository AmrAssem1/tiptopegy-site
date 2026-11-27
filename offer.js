/* machine carousel: flips left or right with the arrows, the buttons below, the keyboard or a swipe */
(function(){
  var M=[
    {img:"img/machine-floor.webp?v=10",w:550,h:1200,name:"Floor Machine",alt:"TipTop floor soft serve machine",dim:"560 × 760 × 1350 mm",spec:"Model AH-25LR · 25–28 L/hour · 2150 W · 220 V"},
    {img:"img/machine-counter.webp?v=10",w:905,h:1200,name:"Over Counter Machine",alt:"TipTop over counter soft serve machine",dim:"760 × 555 × 780 mm",spec:"Model AH-25TR · 25–28 L/hour · 2150 W · 220 V · 110 kg"},
    {img:"img/machine-onehand.webp?v=10",w:447,h:1200,name:"One Hand Machine",alt:"TipTop one hand soft serve machine",dim:"650 × 230 × 720 mm",spec:"Model AH-M12 · 12 L/hour · 1200 W · 220 V · 50 kg"}
  ],i=0,busy=false,card=document.getElementById("card"),dots=document.getElementById("dots");
  M.forEach(function(m){var p=new Image();p.src=m.img});
  function paint(){var m=M[i],im=document.getElementById("mimg");im.src=m.img;im.alt=m.alt;im.width=m.w;im.height=m.h;
    document.getElementById("mname").textContent=m.name;document.getElementById("mdim").textContent="Dimensions: "+m.dim;document.getElementById("mspec").textContent=m.spec;
    [].forEach.call(dots.children,function(b,k){b.setAttribute("aria-pressed",k===i?"true":"false")})}
  function go(to,dir){if(busy||to===i)return;busy=true;card.className="card3d out-"+(dir>0?"l":"r");
    setTimeout(function(){i=(to+M.length)%M.length;paint();card.className="card3d in-"+(dir>0?"r":"l");void card.offsetWidth;card.className="card3d";setTimeout(function(){busy=false},330)},320)}
  M.forEach(function(m,k){var b=document.createElement("button");b.type="button";b.textContent=m.name.replace(" Machine","");b.onclick=function(){go(k,k>i?1:-1)};dots.appendChild(b)});
  document.getElementById("next").onclick=function(){go(i+1,1)};document.getElementById("prev").onclick=function(){go(i-1,-1)};
  document.addEventListener("keydown",function(e){if(e.key==="ArrowRight")go(i+1,1);else if(e.key==="ArrowLeft")go(i-1,-1)});
  var x0=null;card.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});
  card.addEventListener("touchend",function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)go(i+(dx<0?1:-1),dx<0?1:-1)});
  try{var q=sessionStorage.getItem("tt-m");if(q!==null){i=+q;sessionStorage.removeItem("tt-m")}}catch(e){}
  paint();
})();
