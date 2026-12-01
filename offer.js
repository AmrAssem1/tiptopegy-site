/* machine showcase lives in site.js; this file holds the full-details drawer */
/* full details of each machine: dimensions, specifications, and features */
(function(){
  var R=((document.currentScript||{}).src||"").replace(/[^\/]*$/,""); /* the site folder, also from the Arabic pages */
  var big=[["Capacity","25–28 L/hour"],["Flavors","3 flavors (2 + 1 mixed)"],["Mixture hoppers","2 × 6 L"],["Rated power","2150 W"],["Voltage","220 V / 50 Hz or 220 V / 60 Hz"],["Refrigerant","R404a / R22"],["Cooling","Air cooling"],["Control panel","LED screen"],["Housing","Stainless steel"],["Certification","CE"]];
  var bigFeat=["three-flavors","pre-cooling","expansion-valve","material-alarm","one-click-cleaning","smart-display","evaporator-foaming","intelligent-alarm"];
  var bigMech=["Brand-new compressor.","Cone counter: shows how many cones of ice cream have been sold.","Digital display shows the progress of making the ice cream and its hardness.","Automatic wash system, easy to operate.","2 + 1 mixed flavors with fast cooling for high production.","CE approved."];
  var D={
    floor:{name:"Floor Machine",dim:R+"img/dim-floor.webp?v=2",dimTxt:"555 × 760 × 1350 mm",feat:bigFeat,
      specs:big.concat([["Dimensions","555 × 760 × 1350 mm"],["Weight","110 kg"]]),mech:bigMech},
    counter:{name:"Over Counter Machine",dim:R+"img/dim-counter.webp?v=2",dimTxt:"555 × 760 × 780 mm",feat:bigFeat,
      specs:big.concat([["Dimensions","555 × 760 × 780 mm"],["Weight","100 kg"]]),mech:bigMech},
    onehand:{name:"One Hand Machine",dim:R+"img/dim-onehand.webp?v=1",dimTxt:"650 × 230 × 720 mm",feat:["onehand-features"],
      specs:[["Capacity","12–16 L/hour"],["Flavors","1 flavor"],["Rated power","1200 W"],["Voltage","220 V or 110 V"],["Refrigerant","R290 / R404a"],["Cooling","Air cooling"],["Control panel","LED screen"],["Housing","Stainless steel"],["Certification","CE"],["Dimensions","650 × 230 × 720 mm"],["Weight","50 kg"]],
      mech:["Brand-new compressor.","7-inch LCD touch screen.","One-touch defrost function.","Small size.","304 stainless steel hopper and cylinder made as one piece.","No residue left in the feed.","Cone counting and clear-up system."]}
  };
  var btns=document.querySelectorAll(".mdet-open");if(!btns.length)return;var btn=btns[0];
  var box=document.createElement("div");box.className="mdet";box.id="mdet";box.setAttribute("aria-hidden","true");
  box.innerHTML='<div class="mdet-shade" data-x></div><div class="mdet-panel" role="dialog" aria-modal="true" aria-labelledby="mdetTitle"><button class="mdet-x" type="button" data-x aria-label="Close">×</button><h3 id="mdetTitle"></h3><div class="mdet-tabs" role="tablist"><button type="button" role="tab" data-t="dim">Dimensions</button><button type="button" role="tab" data-t="spec">Specifications</button><button type="button" role="tab" data-t="mech">Features &amp; mechanism</button></div><div class="mdet-body"></div></div>';
  document.body.appendChild(box);
  var cur=null,tab="dim";
  function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
  function draw(){var m=D[cur],b=box.querySelector(".mdet-body"),h="";
    box.querySelectorAll("[data-t]").forEach(function(x){x.setAttribute("aria-selected",x.dataset.t===tab?"true":"false")});
    if(tab==="dim")h='<figure class="mdet-dim"><img src="'+m.dim+'" alt="'+esc(m.name)+' dimensions"><figcaption>'+m.dimTxt+'</figcaption></figure>';
    else if(tab==="spec")h='<table class="mdet-table"><tbody>'+m.specs.map(function(r){return '<tr><th>'+esc(r[0])+'</th><td>'+esc(r[1])+'</td></tr>'}).join("")+'</tbody></table>';
    else h='<div class="mdet-feat">'+m.feat.map(function(f){return '<img src="'+R+'img/feat/'+f+'.webp?v=3" alt="'+esc(m.name)+': '+f.replace(/-/g," ")+'" loading="lazy">'}).join("")+'</div>';
    b.innerHTML=h;}
  function open(e){cur=(e&&e.currentTarget&&e.currentTarget.getAttribute("data-key"))||"floor";btn=(e&&e.currentTarget)||btn;tab="dim";
    box.querySelector("#mdetTitle").textContent=D[cur].name;draw();box.classList.add("open");box.setAttribute("aria-hidden","false");document.documentElement.style.overflow="hidden";box.querySelector(".mdet-x").focus()}
  function close(){box.classList.remove("open");box.setAttribute("aria-hidden","true");document.documentElement.style.overflow="";box.querySelector(".mdet-body").innerHTML="";btn.focus()}
  [].forEach.call(btns,function(b){b.addEventListener("click",open)});
  box.addEventListener("click",function(e){if(e.target.closest("[data-x]")){close();return}var t=e.target.closest("[data-t]");if(t){tab=t.dataset.t;draw()}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&box.classList.contains("open"))close()},true);
  function deep(){var m=/#machine-(floor|counter|onehand)\b/.exec(location.hash);if(!m)return;var k=m[1],idx={floor:0,counter:1,onehand:2}[k];
    var sh=document.querySelector('.show[data-show="machines"]');if(sh){var p=sh.querySelectorAll(".pick")[idx];if(p&&!p.classList.contains("on"))p.click();sh.scrollIntoView({block:"start"});}
    var b=document.querySelector('.mdet-open[data-key="'+k+'"]');setTimeout(function(){open({currentTarget:b||btns[0]})},350);}
  deep();window.addEventListener("hashchange",deep);
})();
