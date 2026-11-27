/* machine carousel: flips left or right with the arrows, the buttons below, the keyboard or a swipe */
(function(){
  var M=[
    {img:"img/machine-floor.webp?v=10",w:550,h:1200,name:"Floor Machine",alt:"TipTop floor soft serve machine",dim:"555 × 760 × 1350 mm",spec:"Model AH-25LR · 25–28 L/hour · 2150 W · 220 V · 110 kg",key:"floor"},
    {img:"img/machine-counter.webp?v=10",w:905,h:1200,name:"Over Counter Machine",alt:"TipTop over counter soft serve machine",dim:"555 × 760 × 780 mm",spec:"Model AH-25TR · 25–28 L/hour · 2150 W · 220 V · 100 kg",key:"counter"},
    {img:"img/machine-onehand.webp?v=10",w:447,h:1200,name:"One Hand Machine",alt:"TipTop one hand soft serve machine",dim:"650 × 230 × 720 mm",spec:"Model AH-M12 · 12–16 L/hour · 1200 W · 220 V · 50 kg",key:"onehand"}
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

/* full details of each machine: dimensions, specifications, and features */
(function(){
  var big=[["Capacity","25–28 L/hour"],["Flavors","3 flavors (2 + 1 mixed)"],["Mixture hoppers","2 × 6 L"],["Rated power","2150 W"],["Voltage","220 V / 50 Hz or 220 V / 60 Hz"],["Refrigerant","R404a / R22"],["Cooling","Air cooling"],["Control panel","LED screen"],["Housing","Stainless steel"],["Certification","CE"]];
  var bigFeat=["three-flavors","pre-cooling","expansion-valve","material-alarm","one-click-cleaning","smart-display","evaporator-foaming","intelligent-alarm"];
  var bigMech=["Brand-new compressor.","Cone counter: shows how many cones of ice cream have been sold.","Digital display shows the progress of making the ice cream and its hardness.","Automatic wash system, easy to operate.","2 + 1 mixed flavors with fast cooling for high production.","CE approved."];
  var D={
    floor:{name:"Floor Machine",dim:"img/dim-floor.webp?v=1",dimTxt:"555 × 760 × 1350 mm",feat:bigFeat,
      specs:big.concat([["Dimensions","555 × 760 × 1350 mm"],["Weight","110 kg"]]),mech:bigMech},
    counter:{name:"Over Counter Machine",dim:"img/dim-counter.webp?v=1",dimTxt:"555 × 760 × 780 mm",feat:bigFeat,
      specs:big.concat([["Dimensions","555 × 760 × 780 mm"],["Weight","100 kg"]]),mech:bigMech},
    onehand:{name:"One Hand Machine",dim:"img/dim-onehand.webp?v=1",dimTxt:"650 × 230 × 720 mm",feat:["onehand-features"],
      specs:[["Capacity","12–16 L/hour"],["Flavors","1 flavor"],["Rated power","1200 W"],["Voltage","220 V or 110 V"],["Refrigerant","R290 / R404a"],["Cooling","Air cooling"],["Control panel","LED screen"],["Housing","Stainless steel"],["Certification","CE"],["Dimensions","650 × 230 × 720 mm"],["Weight","50 kg"]],
      mech:["Brand-new compressor.","7-inch LCD touch screen.","One-touch defrost function.","Small size.","304 stainless steel hopper and cylinder made as one piece.","No residue left in the feed.","Cone counting and clear-up system."]}
  };
  var btn=document.getElementById("mdetails");if(!btn)return;
  var box=document.createElement("div");box.className="mdet";box.id="mdet";box.setAttribute("aria-hidden","true");
  box.innerHTML='<div class="mdet-shade" data-x></div><div class="mdet-panel" role="dialog" aria-modal="true" aria-labelledby="mdetTitle"><button class="mdet-x" type="button" data-x aria-label="Close">×</button><h3 id="mdetTitle"></h3><div class="mdet-tabs" role="tablist"><button type="button" role="tab" data-t="dim">Dimensions</button><button type="button" role="tab" data-t="spec">Specifications</button><button type="button" role="tab" data-t="mech">Features &amp; mechanism</button></div><div class="mdet-body"></div></div>';
  document.body.appendChild(box);
  var cur=null,tab="dim";
  function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
  function draw(){var m=D[cur],b=box.querySelector(".mdet-body"),h="";
    box.querySelectorAll("[data-t]").forEach(function(x){x.setAttribute("aria-selected",x.dataset.t===tab?"true":"false")});
    if(tab==="dim")h='<figure class="mdet-dim"><img src="'+m.dim+'" alt="'+esc(m.name)+' dimensions"><figcaption>'+m.dimTxt+'</figcaption></figure>';
    else if(tab==="spec")h='<table class="mdet-table"><tbody>'+m.specs.map(function(r){return '<tr><th>'+esc(r[0])+'</th><td>'+esc(r[1])+'</td></tr>'}).join("")+'</tbody></table>';
    else h='<div class="mdet-feat">'+m.feat.map(function(f){return '<img src="img/feat/'+f+'.webp?v=1" alt="'+esc(m.name)+': '+f.replace(/-/g," ")+'" loading="lazy">'}).join("")+'</div>';
    b.innerHTML=h;}
  function open(){var name=document.getElementById("mname").textContent;cur=Object.keys(D).filter(function(k){return D[k].name===name})[0]||"floor";tab="dim";
    box.querySelector("#mdetTitle").textContent=D[cur].name;draw();box.classList.add("open");box.setAttribute("aria-hidden","false");document.documentElement.style.overflow="hidden";box.querySelector(".mdet-x").focus()}
  function close(){box.classList.remove("open");box.setAttribute("aria-hidden","true");document.documentElement.style.overflow="";box.querySelector(".mdet-body").innerHTML="";btn.focus()}
  btn.addEventListener("click",open);
  box.addEventListener("click",function(e){if(e.target.closest("[data-x]")){close();return}var t=e.target.closest("[data-t]");if(t){tab=t.dataset.t;draw()}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&box.classList.contains("open"))close()},true);
})();
