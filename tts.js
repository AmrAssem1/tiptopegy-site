/* TipTop scroll story. Two pinned scenes on the home page, driven by the scroll position, that also play by themselves:
   the machines, and the flavors (each flavor, then its mixing: pour, mix, pull, serve).
   Every picture has a depth map, so it moves in 3D while the camera travels; labels, size lines, counters and particles are drawn on top.
   Without WebGL the same scenes show as flat pictures. */
(function(){
  'use strict';
  var d=document,MM=window.matchMedia,RM=!!(MM&&MM('(prefers-reduced-motion: reduce)').matches),SMALL=!!(MM&&MM('(max-width:820px)').matches);
  var CS=d.currentScript,X=((CS&&CS.src)||'').replace(/[^\/]*$/,'')+((CS&&CS.getAttribute('data-dir'))||'x/');
  /* Arabic page: the same story with Arabic words */
  var AR=/^ar/i.test(d.documentElement.lang||'');function L(e,a){return AR?a:e}
  function TR(t){return AR?t.replace('1 flavor','نكهة واحدة').replace(' flavors',' نكهات').replace(/ W$/,' واط').replace(/ kg$/,' كجم').replace(/ mm$/,' مم'):t}
  function cl(x){return x<0?0:x>1?1:x}
  function sm(x){x=cl(x);return x*x*(3-2*x)}
  function camAt(a,p){
    var i,t,u,v;
    if(p<=a[0][0])return a[0];
    for(i=1;i<a.length;i++)if(p<=a[i][0]){u=a[i-1];v=a[i];t=sm((p-u[0])/(v[0]-u[0]));return[p,Math.exp(Math.log(u[1])+(Math.log(v[1])-Math.log(u[1]))*t),u[2]+(v[2]-u[2])*t,u[3]+(v[3]-u[3])*t]}
    return a[a.length-1];
  }

  /* ---------- WebGL: a picture, its depth map, moving liquid, and (for the machine close-up) the cup filling up ---------- */
  var VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  var FS='precision mediump float;uniform sampler2D uI,uD,uE;uniform vec3 uC;uniform vec2 uT,uG0,uG1;uniform vec4 uF0,uF1,uQ;uniform float uA,uP,uR;varying vec2 v;'+
    'void main(){vec2 q=uC.xy+(v-.5)/uC.z;float z=texture2D(uD,q).r;vec2 p=q+(z-.4)*uT;z=texture2D(uD,p).r;p=q+(z-.4)*uT;'+
    'vec2 e=smoothstep(vec2(0.),vec2(.06,.05),p)*smoothstep(vec2(0.),vec2(.06,.05),1.-p);'+
    'vec2 f=uG0*(1.-smoothstep(.4,1.,length((p-uF0.xy)/uF0.zw)))+uG1*(1.-smoothstep(.4,1.,length((p-uF1.xy)/uF1.zw)));'+
    'float h=fract(uP+.5);vec4 c=mix(texture2D(uI,p-f*(uP-.5)),texture2D(uI,p-f*(h-.5)),abs(1.-2.*uP));'+
    'vec2 k=abs((p-uQ.xy)/uQ.zw);float w=step(0.,uR)*(1.-smoothstep(.8,1.,max(k.x,k.y)))*(1.-smoothstep(uR-.012,uR+.012,p.y));'+
    'c=mix(c,texture2D(uE,p),w);gl_FragColor=c*(uA*e.x*e.y);}';
  function GL(cv){
    var g=null,o={alpha:true,premultipliedAlpha:true,antialias:false};
    try{g=cv.getContext('webgl2',o)||cv.getContext('webgl',o)||cv.getContext('experimental-webgl',o)}catch(e){}
    if(!g)return null;
    var two=typeof WebGL2RenderingContext!=='undefined'&&g instanceof WebGL2RenderingContext;
    function sh(t,s){var x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return g.getShaderParameter(x,g.COMPILE_STATUS)?x:null}
    var a=sh(g.VERTEX_SHADER,VS),b=sh(g.FRAGMENT_SHADER,FS);if(!a||!b)return null;
    var pr=g.createProgram();g.attachShader(pr,a);g.attachShader(pr,b);g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return null;
    g.useProgram(pr);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.clearColor(0,0,0,0);
    var buf=g.createBuffer(),l=g.getAttribLocation(pr,'a'),u={};g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);
    g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
    function U(n){return u[n]||(u[n]=g.getUniformLocation(pr,n))}
    g.uniform1i(U('uI'),0);g.uniform1i(U('uD'),1);g.uniform1i(U('uE'),2);
    function pot(n){return(n&(n-1))===0}
    return{g:g,two:two,U:U,
      tex:function(im,mip){
        var t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mip?1:0);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);
        g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
        if(mip&&(two||(pot(im.width)&&pot(im.height)))){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}
        else g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
        return t;
      }};
  }
  var NOFLOW=[.5,.5,1,1,0,0,.5,.5,1,1,0,0];

  /* ---------- one pinned stage ---------- */
  var stages=[],raf=0,auto={on:!RM,hold:0,acc:0,last:0,user:0};
  function kick(){if(!raf)raf=requestAnimationFrame(tick)}
  function used(){auto.user=performance.now()}
  function Stage(o){
    var S=this;S.o=o;S.root=o.root;S.frame=o.root.querySelector('.ts-frame');S.cv=S.frame.querySelector('canvas.ts-gl');S.fx=S.frame.querySelector('canvas.ts-fx');S.ctx=S.fx&&S.fx.getContext('2d');
    S.imgs=[].slice.call(S.frame.querySelectorAll('img'));S.caps=[].slice.call(o.root.querySelectorAll('.ts-cap'));S.rail=[].slice.call(o.root.querySelectorAll('.ts-rail button'));
    S.picks=[].slice.call(o.root.querySelectorAll('.ts-pick .ts-dk'));S.rings=S.picks.map(function(b){return b.querySelector('circle')});
    S.n=S.imgs.length;S.cur=-1;S.lt=.5;S.cams=[];S.op=[];S.tx=[];S.txu=[];S.ptr=[0,0];S.ptrT=[0,0];S.seen=true;S.glOn=false;S.G=null;S.W=1;S.DPR=1;S.f=1;S.want=false;S.top=0;S.set=o.set;S.tok=0;S.rev=-1;
    S.hot=null;S.fz=0;S.fk=0;S.fa=[.5,.5];S.onReady=null;S.mt=6;S.mr=6;
    S.rail.forEach(function(b,k){b.addEventListener('click',function(){used();S.hot=null;S.go(o.JUMP[k])})});
    if(o.pick)S.picks.forEach(function(b,k){b.addEventListener('click',function(){used();o.pick(S,k)})});
    /* labels and size lines are plain elements laid over the picture */
    S.ov=[];(o.co||[]).forEach(function(list,k){var nc=0,nd=0;list.forEach(function(c){
      var el=d.createElement('div');
      if(c.b){el.className='ts-dl';el.innerHTML='<i></i><span></span>';S.ov.push({el:el,k:k,c:c,j:nd++,line:true,w:0,h:0})}
      else{el.className='ts-co';el.innerHTML='<b></b><i></i><span></span>';S.ov.push({el:el,k:k,c:c,j:nc++,w:0,h:0})}
      el.lastChild.textContent=TR(c.t);el.setAttribute('aria-hidden','true');S.frame.appendChild(el);
    })});
    S.specs=S.caps.map(function(c){return[].slice.call(c.querySelectorAll('.ts-spec'))});
    if(o.spec)S.specs.forEach(function(l,k){l.forEach(function(el,j){if(el.tagName==='BUTTON')el.addEventListener('click',function(){used();o.spec(S,k,j,el)})})});
    stages.push(S);
    if('IntersectionObserver'in window){
      new IntersectionObserver(function(e){S.seen=e[0].isIntersecting;if(S.seen)kick()}).observe(S.root);
      new IntersectionObserver(function(e,io){if(e[0].isIntersecting){io.disconnect();S.want=true;S.load()}},{rootMargin:'120% 0px'}).observe(S.root);
    }else{S.want=true;S.load()}
  }
  Stage.prototype.at=function(p){var r=this.root.getBoundingClientRect();return(window.pageYOffset||d.documentElement.scrollTop)+r.top+p*(r.height-window.innerHeight)};
  /* travel to a point of the story (the camera moves there), or jump to it at once */
  Stage.prototype.go=function(p,hold){auto.hold=performance.now()+(hold||2400);window.scrollTo({top:this.at(p),behavior:RM?'auto':'smooth'})};
  Stage.prototype.jump=function(p){var t=this.at(p);try{window.scrollTo({top:t,left:0,behavior:'instant'})}catch(e){window.scrollTo(0,t)}this.cur=-1;kick()};
  /* go straight to one detail of the picture: the camera closes in on it and the others step back */
  Stage.prototype.focus=function(k,j){var S=this,o=S.o,w=j<3?o.win[k]:o.win2[k];S.hot={k:k,j:j,until:performance.now()+7000};S.go(w[0]+(w[1]-w[0])*.5,7000);kick()};
  Stage.prototype.target=function(){var r=this.root.getBoundingClientRect(),h=r.height-window.innerHeight;return h>0?cl(-r.top/h):0};
  Stage.prototype.ready=function(){var f=this.onReady;this.onReady=null;if(f)f()};
  Stage.prototype.setSet=function(set){var S=this;S.set=set;S.imgs.forEach(function(el,k){el.src=X+set[k].c+'.webp'});if(S.want)S.load();else S.ready()};
  Stage.prototype.load=function(){
    var S=this,G=S.G,tok=++S.tok,im=[],left=0,bad=false,big,seen={};
    if(!S.dead&&!G){G=S.cv&&GL(S.cv);if(!G)S.dead=true;else{S.G=G;
      S.cv.addEventListener('webglcontextlost',function(e){e.preventDefault();S.glOn=false;S.dead=true;S.tx=[];S.txu=[];S.frame.classList.remove('ts-glon');S.cur=-1;kick()})}}
    if(S.dead){setTimeout(function(){if(tok===S.tok)S.ready()},380);return}
    big=S.big=G.two&&!SMALL;
    function build(){
      try{var old=S.txu,made={},uniq=[],nt=[],k;
        var T=function(a,mip){var key=a.src+(mip?'|m':'');if(!made[key]){made[key]=G.tex(a,mip);uniq.push(made[key])}return made[key]};
        for(k=0;k<S.n;k++)nt[k]=[T(im[k][0],true),T(im[k][1],false),im[k][2]?T(im[k][2],true):null];
        S.tx=nt;S.txu=uniq;old.forEach(function(x){G.g.deleteTexture(x)});S.glOn=true;S.frame.classList.add('ts-glon');S.resize();S.cur=-1;kick()
      }catch(e){S.glOn=false;S.dead=true;S.frame.classList.remove('ts-glon')}
      S.ready();
    }
    function one(u){if(seen[u])return seen[u];var a=new Image();seen[u]=a;left++;
      a.onload=function(){if(--left||bad||tok!==S.tok)return;build()};a.onerror=function(){bad=true;if(tok===S.tok)S.ready()};a.src=X+u;return a}
    S.set.forEach(function(s,k){im[k]=[one(((big&&s.l)||s.c)+'.webp'),one(s.d+'.png'),s.e?one(s.e+'.webp'):null]});
  };
  Stage.prototype.resize=function(){
    var S=this,st=S.root.querySelector('.ts-stage'),vw=window.innerWidth,H,cap,a,b,w,r,n;
    /* phone layout: the dock goes down the left of the picture or in a row under it, whichever leaves the bigger picture */
    if(MM&&MM('(max-width:820px)').matches){H=st.clientHeight-((d.querySelector('header.top')||{}).offsetHeight||76)-8;cap=parseFloat(getComputedStyle(st).getPropertyValue('--ts-cap'))||336;
      a=Math.min(vw-124,H-cap);b=Math.min(vw,H-44-cap);S.root.classList.toggle('ts-side',a>=b);st.style.setProperty('--ts-fw',Math.max(140,Math.max(a,b)).toFixed(0)+'px')}
    else{S.root.classList.remove('ts-side');st.style.removeProperty('--ts-fw')}
    w=S.frame.clientWidth;r=Math.min(2,window.devicePixelRatio||1);n=Math.max(1,Math.round(w*r));S.W=w;S.DPR=r;S.f=Math.max(.46,Math.min(1.08,w/660));
    S.ov.forEach(function(q){q.w=0});
    var pk=S.root.querySelector('.ts-pick'),ra,rb;S.mt=6;      /* on a phone the tabs lie over the top of the picture: labels stay below them */
    if(pk){ra=pk.getBoundingClientRect();rb=S.frame.getBoundingClientRect();if(ra.bottom>rb.top&&ra.top<rb.top+rb.height*.3&&ra.left<rb.right&&ra.right>rb.left)S.mt=Math.max(6,ra.bottom-rb.top+5)}
    pk=S.root.querySelector('.ts-rail');S.mr=6;                    /* and clear of the story bar when it lies over the picture's right side */
    if(pk){ra=pk.getBoundingClientRect();rb=S.frame.getBoundingClientRect();if(ra.left<rb.right&&ra.right>rb.left&&ra.left>rb.left+rb.width*.6&&ra.top<rb.bottom&&ra.bottom>rb.top)S.mr=Math.max(6,rb.right-ra.left+4)}
    if(S.fx&&S.fx.width!==n)S.fx.width=S.fx.height=n;
    if(S.glOn&&S.cv.width!==n){S.cv.width=S.cv.height=n;S.G.g.viewport(0,0,n,n)}
  };
  Stage.prototype.apply=function(p){
    var S=this,o=S.o,k,i,op,c,im,a,b,vin,vout,last=S.caps.length-1,best=0;
    for(i=0;i<S.n;i++){
      op=Math.min(o.IN[i]?sm((p-o.IN[i][0])/(o.IN[i][1]-o.IN[i][0])):1,o.OUT[i]?1-sm((p-o.OUT[i][0])/(o.OUT[i][1]-o.OUT[i][0])):1);
      S.op[i]=op;c=S.cams[i]=camAt(o.K[i],p);if(op>S.op[best])best=i;
      if(S.glOn)continue;
      im=S.imgs[i];
      if(op<=0){if(im.style.visibility!=='hidden')im.style.visibility='hidden';continue}
      im.style.visibility='visible';im.style.opacity=op;
      im.style.transform='translate('+(-c[1]*(c[2]-.5)*100).toFixed(3)+'%,'+(-c[1]*(c[3]-.5)*100).toFixed(3)+'%) scale('+c[1].toFixed(4)+')';
    }
    S.top=best;
    for(k=0;k<=last;k++){
      a=o.CH[k][0];b=o.CH[k][1];if(p>=a&&p<b)S.lt=(p-a)/(b-a);
      vin=k?sm((p-a-.006)/.03):1;vout=k<last?sm((b-.006-p)/.03):1;op=Math.min(vin,vout);
      S.caps[k].style.opacity=op;S.caps[k].style.visibility=op>.01?'visible':'hidden';
      S.caps[k].style.transform='translateY('+((1-vin)*26-(1-vout)*18).toFixed(1)+'px)';
      S.rail[k].querySelector('i').style.setProperty('--f',cl((p-a)/(b-a)).toFixed(3));
      S.rail[k].setAttribute('aria-current',String(p>=a&&p<b));
      if(p>=a&&p<b&&S.act!==k){S.act=k;if(o.tabs)S.picks.forEach(function(x,n){x.setAttribute('aria-pressed',String(n===k))});if(o.onK)o.onK(k,S)}
    }
    /* the ring round the chosen picture in the dock fills as its story plays */
    i=o.tabs?S.act:(o.which?o.which():0);if(S.rings[i])S.rings[i].style.strokeDashoffset=(100*(1-(o.tabs?S.lt:p))).toFixed(1);
    if(o.onP)o.onP(p,S);
  };
  Stage.prototype.cam=function(k){var S=this,c=S.cams[k],z=S.fz,a=S.fa;if(!c||z<=0||k!==S.fk)return c;return[c[0],c[1]*(1+.2*z),c[2]+(a[0]-c[2])*.72*z,c[3]+(a[1]-c[3])*.72*z]};
  Stage.prototype.render=function(now){
    var S=this,G=S.G,o=S.o,p=S.cur,W=S.W,H=S.hot,g,k,c,tx=0,ty=0,i,q,e,w,x,y,x1,y1,L,gr,vis,z,f,t,lx,ly,hc,m=6,hot=[];
    S.ptr[0]+=(S.ptrT[0]-S.ptr[0])*.07;S.ptr[1]+=(S.ptrT[1]-S.ptr[1])*.07;
    if(H&&(now>H.until||H.k!==S.act))S.hot=H=null;
    if(H){S.fk=H.k;if(H.j<3)S.fa=o.co[H.k][H.j].at}
    S.fz+=((H&&H.j<3?1:0)-S.fz)*(RM?1:.07);if(S.fz<.002)S.fz=0;
    if(S.glOn){
      g=G.g;tx=(RM?0:Math.sin(now*.00052)*(o.sway||.017))+S.ptr[0]*.02+(S.lt-.5)*.024;ty=(RM?0:Math.cos(now*.00039)*.01)+S.ptr[1]*.014;
      g.clear(g.COLOR_BUFFER_BIT);g.uniform1f(G.U('uP'),RM?.5:(now/2600)%1);
      for(k=0;k<S.n;k++){
        if(!(S.op[k]>0)||!S.tx[k])continue;c=S.cam(k);f=(o.FLOW&&o.FLOW[k])||NOFLOW;t=S.tx[k];
        g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t[0]);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,t[1]);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,t[2]||t[0]);
        g.uniform3f(G.U('uC'),c[2],c[3],c[1]);g.uniform2f(G.U('uT'),tx/c[1],ty/c[1]);g.uniform1f(G.U('uA'),S.op[k]);
        g.uniform4f(G.U('uF0'),f[0],f[1],f[2],f[3]);g.uniform2f(G.U('uG0'),f[4],f[5]);g.uniform4f(G.U('uF1'),f[6],f[7],f[8],f[9]);g.uniform2f(G.U('uG1'),f[10],f[11]);
        g.uniform1f(G.U('uR'),t[2]&&o.CUP?S.rev:-1);if(o.CUP)g.uniform4f(G.U('uQ'),o.CUP[0],o.CUP[1],o.CUP[2],o.CUP[3]);
        g.drawArrays(g.TRIANGLE_STRIP,0,4);
      }
    }
    function P(pt,zz){return[(.5+c[1]*(pt[0]-(zz-.4)*tx/c[1]-c[2]))*W,(.5+c[1]*(pt[1]-(zz-.4)*ty/c[1]-c[3]))*W]}
    for(i=0;i<S.ov.length;i++){
      q=S.ov[i];k=q.k;e=q.el;w=q.line?o.win2[k]:o.win[k];c=S.glOn?S.cam(k):S.cams[k];
      gr=sm((p-w[0]-q.j*.014)/.02);vis=c?S.op[k]*gr*(1-sm((p-w[1])/.012)):0;
      hc=false;if(H&&H.k===k){if(H.j<3){if(q.line)vis=0;else if(q.j===H.j)hc=true;else vis*=.3}else if(q.line)hc=true;else vis=0}
      if(q.hc!==hc){q.hc=hc;e.classList.toggle('ts-hot',hc)}
      if(vis>.01){z=q.c.z||.7;x=P(q.c.at,z);if(x[0]<-.03*W||x[0]>1.03*W||x[1]<-.03*W||x[1]>1.03*W)vis=0}
      if(vis<=.01){if(e.style.opacity!=='0')e.style.opacity='0';continue}
      e.style.opacity=vis.toFixed(3);if(vis>.5)hot[k*4+(q.line?3:q.j)]=1;
      if(!q.w){q.w=e.lastChild.offsetWidth;q.h=e.lastChild.offsetHeight}
      e.style.transform='translate('+x[0].toFixed(1)+'px,'+x[1].toFixed(1)+'px)';
      if(q.line){y=P(q.c.b,z);x1=y[0]-x[0];y1=y[1]-x[1];L=Math.sqrt(x1*x1+y1*y1);
        e.firstChild.style.width=(L*gr).toFixed(1)+'px';e.firstChild.style.transform='rotate('+Math.atan2(y1,x1).toFixed(4)+'rad)';
        lx=x[0]+x1/2;ly=x[1]+y1/2;
      }else{lx=x[0]+q.c.dx*S.f;ly=x[1]+q.c.dy*S.f}
      /* the label always stays whole inside the picture */
      lx=Math.max(m+q.w/2,Math.min(W-S.mr-q.w/2,lx));ly=Math.max(S.mt+q.h/2,Math.min(W-m-q.h/2,ly));
      if(!q.line){x1=lx-x[0];y1=ly-x[1];e.children[1].style.width=Math.sqrt(x1*x1+y1*y1).toFixed(1)+'px';e.children[1].style.transform='rotate('+Math.atan2(y1,x1).toFixed(4)+'rad)'}
      e.lastChild.style.transform='translate('+(lx-x[0]).toFixed(1)+'px,'+(ly-x[1]).toFixed(1)+'px) translate(-50%,-50%)';
    }
    if(S.ov.length)S.specs.forEach(function(l,kk){l.forEach(function(el,j){var h=H&&H.k===kk?j===H.j:!!hot[kk*4+j];if(el._h!==h){el._h=h;el.classList.toggle('ts-on',h)}})});
    if(o.draw&&S.ctx)o.draw(S,now);
  };
  function plan(n,keys,o){
    var i;o.K=[];o.IN=[];o.OUT=[];o.CH=[];o.JUMP=[];o.TAB=[];o.win=[];o.win2=[];
    for(i=0;i<n;i++)(function(i){var a=i/n,b=(i+1)/n;function U(t){return a+(b-a)*t}
      o.K.push(keys(i,a,b,U));o.IN.push(i?[a-.012,a+.022]:null);o.OUT.push(i<n-1?[b-.022,b+.012]:null);o.CH.push([a,i<n-1?b:1.0001]);o.JUMP.push(U(.3));o.TAB.push(U(i?.1:.02));
      o.win.push([U(.17),U(.47)]);o.win2.push([U(.6),U(.94)]);
    })(i);return o;
  }
  function dots(S,cam,alpha,cols,dust,now,dt){
    var x=S.ctx,W=S.W,n,q,px,py;
    for(n=dust.length;n--;){
      q=dust[n];if(!RM){q.y-=q.v*dt;if(q.y<-.05)q.y=1.05}
      px=(.5+cam[1]*(q.x+Math.sin(now/1700+q.ph)*.012-cam[2]))*W;py=(.5+cam[1]*(q.y-cam[3]))*W;
      x.globalAlpha=alpha*(q.dark?.5:.85)*(.55+.45*Math.sin(now/900+q.ph*3));x.fillStyle=cols[q.dark?0:1];
      x.beginPath();x.arc(px,py,(q.dark?q.r*.45:q.r)*W/620,0,6.283);x.fill();
    }
    x.globalAlpha=1;
  }
  function mkDust(){var a=[],i;for(i=0;i<34;i++)a.push({x:.12+Math.random()*.76,y:Math.random(),r:.6+Math.random()*2.6,v:.012+Math.random()*.03,ph:Math.random()*6.28,dark:Math.random()<.35});return a}
  var DUST=[['#5B3A22','#FFFFFF'],['#4A2A17','#8A5A3C'],['#FFFFFF','#FFFFFF']];

  /* ---------- 1. the machines: the camera moves in for the details, then back for the three sizes ---------- */
  var mroot=d.getElementById('tsMachines'),FOC=[[.47,.43],[.5,.45],[.5,.42]],OV=[[.89,.5,.522],[.93,.5,.52],[.91,.5,.512]],MGLOW=['#5a3fd6','#6f52ec','#8b6cff'];
  if(mroot)new Stage(plan(3,function(i,a,b,U){var k=[],f=FOC[i],v=OV[i];
      if(i)k.push([a-.025,.66,.5,.5]);
      k.push([U(i?.06:0),v[0],v[1],v[2]],[U(.24),1.14,f[0],f[1]],[U(.44),1.18,f[0],f[1]],[U(.57),v[0]*.97,v[1],v[2]],[U(.93),v[0],v[1],v[2]]);
      if(i<2)k.push([b+.025,1.3,.5,.5]);return k},
    {root:mroot,sway:.012,tabs:true,onK:function(k){mroot.style.setProperty('--c2',MGLOW[k])},
     pick:function(S,k){S.hot=null;S.go(S.o.TAB[k])},             /* a machine tab */
     spec:function(S,k,j){S.focus(k,j)},                           /* a detail box: flavors, power, weight, size */
     set:[{c:'plate-floor-m',l:'plate-floor',d:'story-3-p'},{c:'plate-counter-m',l:'plate-counter',d:'plate-counter-p'},{c:'plate-onehand-m',l:'plate-onehand',d:'plate-onehand-p'}],
     co:[[{at:[.43,.265],t:'3 flavors',dx:-104,dy:-44,z:.74},{at:[.56,.2],t:'2150 W',dx:112,dy:-48,z:.78},{at:[.42,.74],t:'110 kg',dx:-150,dy:26,z:.63},
          {at:[.25,.925],b:[.633,.98],t:'555 mm',z:.62},{at:[.68,.955],b:[.78,.795],t:'760 mm',z:.53},{at:[.2,.89],b:[.2,.07],t:'1350 mm',z:.63}],
         [{at:[.395,.285],t:'3 flavors',dx:-104,dy:-56,z:.75},{at:[.56,.254],t:'2150 W',dx:112,dy:-56,z:.78},{at:[.36,.62],t:'100 kg',dx:-150,dy:24,z:.73},
          {at:[.18,.89],b:[.71,.94],t:'555 mm',z:.7},{at:[.76,.89],b:[.87,.785],t:'760 mm',z:.6},{at:[.13,.85],b:[.13,.1],t:'780 mm',z:.68}],
         [{at:[.33,.26],t:'1 flavor',dx:-104,dy:-34,z:.7},{at:[.39,.165],t:'1200 W',dx:118,dy:-54,z:.72},{at:[.66,.5],t:'50 kg',dx:120,dy:6,z:.6},
          {at:[.275,.895],b:[.515,.945],t:'230 mm',z:.74},{at:[.6,.915],b:[.785,.705],t:'650 mm',z:.6},{at:[.185,.87],b:[.185,.075],t:'720 mm',z:.66}]]}));

  /* ---------- 2. the flavors: the chosen flavor, then its mixing (pour, mix, pull, serve) ---------- */
  var sroot=d.getElementById('tsStory'),story=null,flav=0,A0=.17,B0=1-A0,FGLOW=['#6a4fe6','#5a3fd6','#8b6cff'],NAME=AR?['فانيليا','شوكولاتة','حليب']:['Vanilla','Chocolate','Milk'];
  function T(p){return A0+B0*p}
  var FL=[{pow:['#E2C98C','#FFFDF4'],px:[.452,.018,.03,.672],soft:'#F4EDD8',desc:L('The classic creamy vanilla soft serve. Net weight 960 g.','الفانيليا الكريمية الكلاسيكية. الوزن الصافي 960 جم.'),
       set:[{c:'story-4-m',l:'story-4',d:'story-4-d'},{c:'story-1-m',l:'story-1',d:'story-1-d'},{c:'story-2',d:'story-2-d'},{c:'story-3-m',l:'story-3',d:'story-3-p',e:'story-3-e-m'},{c:'story-4-m',l:'story-4',d:'story-4-d'}],
       flow:[[.475,.53,.05,.12,0,.028,.47,.73,.13,.1,.012,.006],[.5,.39,.16,.15,.03,0,.5,.5,1,1,0,0]]},
      {pow:['#7B4A2E','#A8744F'],px:[.495,0,.022,.64],soft:'#8A5A3C',desc:L('Rich chocolate soft serve. Net weight 900 g.','سوفت آيس كريم شوكولاتة غني. الوزن الصافي 900 جم.'),
       set:[{c:'story-4-choc',l:'story-4-choc-l',d:'story-4-choc-d'},{c:'story-1-choc',d:'story-1-choc-d'},{c:'story-2-choc',d:'story-2-d'},{c:'story-3-choc-m',l:'story-3-choc',d:'story-3-p',e:'story-3-e-m'},{c:'story-4-choc',l:'story-4-choc-l',d:'story-4-choc-d'}],
       flow:[[.5,.54,.045,.11,0,.028,.5,.74,.13,.1,.012,.006],[.5,.39,.16,.15,.03,0,.5,.5,1,1,0,0]]},
      {pow:['#FFFFFF','#EFE9DC'],px:[.478,.012,.03,.64],soft:'#FBF8F0',desc:L('A milk base: add your own ingredients to make your own flavor. Net weight 960 g.','قاعدة حليب: أضف مكوناتك لتصنع نكهتك الخاصة. الوزن الصافي 960 جم.'),
       set:[{c:'story-4-milk',l:'story-4-milk-l',d:'story-4-milk-d'},{c:'story-1-milk',d:'story-1-milk-d'},{c:'story-2-milk',d:'story-2-d'},{c:'story-3-m',l:'story-3',d:'story-3-p',e:'story-3-e-m'},{c:'story-4-milk',l:'story-4-milk-l',d:'story-4-milk-d'}],
       flow:[[.49,.54,.045,.11,0,.028,.49,.73,.13,.1,.012,.006],[.5,.39,.16,.15,.03,0,.5,.5,1,1,0,0]]}];
  if(sroot)(function(){
    var ring=d.getElementById('tsRing'),mins=d.getElementById('tsMins'),scoops=d.getElementById('tsScoops'),rays=sroot.querySelector('.ts-rays'),
        fk=d.getElementById('tsFk'),fn=d.getElementById('tsFn'),fd=d.getElementById('tsFd'),powder=[],sdust=mkDust(),last=0,fill=0,busy=false,pre={};
    var o={root:sroot,set:FL[0].set,FLOW:[null].concat(FL[0].flow),CUP:[.447,.47,.085,.125],
      K:[ /* per picture: [scroll position, zoom, picture point held at the centre x, y] */
        [[0,1,.5,.5],[A0*.55,1.07,.5,.48],[A0-.025,1.1,.5,.47],[A0+.02,1.7,.5,.45]],
        [[A0-.025,.72,.5,.5],[A0+.02,1,.5,.5],[T(.20),1.2,.5,.58],[T(.27),2.7,.53,.77]],
        [[T(.20),.72,.5,.58],[T(.27),.96,.5,.5],[T(.47),1.2,.5,.4],[T(.54),3,.48,.36]],
        [[T(.47),3,.43,.36],[T(.54),2.3,.43,.38],[T(.66),.9,.5,.522],[T(.76),.94,.5,.522],[T(.83),3.4,.4375,.47]],
        [[T(.76),.62,.51,.64],[T(.83),1,.5,.5],[1,1.08,.5,.52]]],
      IN:[null,[A0-.012,A0+.022],[T(.242),T(.272)],[T(.512),T(.542)],[T(.802),T(.832)]],
      OUT:[[A0-.022,A0+.012],[T(.222),T(.254)],[T(.492),T(.524)],[T(.782),T(.814)],null],
      CH:[[0,A0],[A0,T(.238)],[T(.238),T(.508)],[T(.508),T(.798)],[T(.798),1.0001]],JUMP:[.03,T(.09),T(.3),T(.66),T(.93)],
      pick:function(S,f){swap(f)},which:function(){return flav},                                              /* a flavor tab */
      spec:function(S,k,j,el){var n=+el.getAttribute('data-go');if(n)S.go(o.JUMP[n])},   /* a detail box goes to its step */
      onP:function(p,S){
        var t2=sm((p-T(.275))/(.18*B0)),t4=cl((p-T(.835))/(.13*B0)),nx=flav+1,big;
        ring.style.strokeDashoffset=(276.46*(1-t2)).toFixed(2);mins.textContent=Math.round(10*t2);scoops.textContent=Math.round(30*(1-(1-t4)*(1-t4)));
        rays.style.opacity=Math.max(.5*(S.op[0]||0),.55*sm((p-T(.84))/(.08*B0))).toFixed(3);
        fill=cl((p-T(.552))/(.115*B0));S.rev=fill<1?.545-fill*.178:-1;   /* the line the soft serve has reached in the cup */
        if(p>.5&&nx<3&&!pre[nx]&&S.glOn){pre[nx]=1;big=S.big;FL[nx].set.forEach(function(s){(new Image()).src=X+((big&&s.l)||s.c)+'.webp'})}   /* have the next flavor ready */
      },
      draw:function(S,now){
        var dt=Math.min(.05,(now-last)/1000||0),x=S.ctx,W=S.W,F=FL[flav],w1=S.op[1]||0,w3=S.op[3]||0,n,q,c,px,py,y0,y1,ww;last=now;
        x.setTransform(S.DPR,0,0,S.DPR,0,0);x.clearRect(0,0,W,W);
        if(w1>0&&(c=S.cams[1])){
          n=RM?0:(Math.random()<.9?3:2);
          while(n--&&powder.length<220)powder.push({x:F.px[0]+Math.random()*.014,y:.452+Math.random()*.01,vx:F.px[1]+Math.random()*F.px[2],vy:.07+Math.random()*.07,r:.5+Math.random()*1.5,a:.5+Math.random()*.5,t:0});
          for(n=powder.length;n--;){
            q=powder[n];q.t+=dt;q.vy+=.26*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;
            if(q.y>F.px[3]||q.t>2){powder.splice(n,1);continue}
            px=(.5+c[1]*(q.x-c[2]))*W;py=(.5+c[1]*(q.y-c[3]))*W;
            x.globalAlpha=q.a*w1*Math.min(1,q.t*6);x.fillStyle=F.pow[n%3?0:1];
            x.beginPath();x.arc(px,py,q.r*c[1]*W/620,0,6.283);x.fill();
          }
        }else if(powder.length)powder.length=0;
        if(w3>0&&S.glOn&&fill>0&&fill<1&&(c=S.cams[3])){          /* the stream from the nozzle into the cup */
          y0=(.5+c[1]*(.372-c[3]))*W;y1=(.5+c[1]*(S.rev+.004-c[3]))*W;ww=c[1]*W*.0125*(1+.12*Math.sin(now/90));px=(.5+c[1]*(.447+Math.sin(now/140)*.0012-c[2]))*W;
          x.globalAlpha=w3*Math.min(1,fill*14)*Math.min(1,(1-fill)*10);x.fillStyle=F.soft;x.beginPath();
          if(x.roundRect)x.roundRect(px-ww/2,y0,ww,Math.max(0,y1-y0),ww/2);else x.rect(px-ww/2,y0,ww,Math.max(0,y1-y0));x.fill();
        }
        x.globalAlpha=1;
        if(S.op[0]>0&&S.cams[0])dots(S,S.cams[0],S.op[0],DUST[flav],sdust,now,dt);
        else if(S.op[4]>0&&S.cams[4])dots(S,S.cams[4],S.op[4],DUST[flav],sdust,now,dt);
      }};
    story=new Stage(o);
    function setFlavor(f){
      flav=f;o.FLOW=[null].concat(FL[f].flow);story.setSet(FL[f].set);powder.length=0;
      fk.textContent=L('Flavor '+(f+1)+' of 3','النكهة '+(f+1)+' من 3');fn.textContent=NAME[f];fd.textContent=FL[f].desc;sroot.style.setProperty('--c2',FGLOW[f]);
      story.picks.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===f))});kick();
    }
    /* choosing a flavor: the scene dips out, changes to that flavor, and starts again from its cup */
    function swap(f){
      if(busy)return;
      if(f===flav){story.go(o.JUMP[0]);return}
      busy=true;sroot.classList.add('ts-sw');auto.hold=performance.now()+3200;
      setTimeout(function(){
        var done=false;function show(){if(done)return;done=true;sroot.classList.remove('ts-sw');busy=false;auto.hold=performance.now()+700;kick()}
        story.onReady=show;setFlavor(f);story.jump(0);setTimeout(show,2600);
      },RM?0:330);
    }
    /* playing by itself: after one flavor has been served, the next flavor starts */
    story.cycle=function(now){if(busy||flav>=2||!story.seen||now<auto.hold||now-auto.user<3500)return;if(story.target()>=.994)swap(flav+1)};
    sroot.style.setProperty('--c2',FGLOW[0]);
    window.__ttFlavor=swap;
  })();

  /* ---------- one loop for everything; it also plays a scene by itself while that scene is on screen ---------- */
  var pps=[].slice.call(d.querySelectorAll('.ts-pp')),pts=[].slice.call(d.querySelectorAll('.ts-pt')),hdr=d.querySelector('header.top'),isOn=false;
  function label(){pps.forEach(function(b){b.setAttribute('aria-pressed',String(auto.on));b.setAttribute('aria-label',auto.on?L('Pause','إيقاف مؤقت'):L('Play','تشغيل'))});pts.forEach(function(t){t.textContent=auto.on?L('Playing. Scroll to go faster','يعمل تلقائيًا. مرّر للإسراع'):L('Paused','متوقف')})}
  function bar(){if(hdr)d.documentElement.style.setProperty('--tsbar',hdr.offsetHeight+'px')}
  function tick(now){
    raf=0;var live=false,dt=Math.min(.05,(now-auto.last)/1000||0),ih=window.innerHeight,act=false,n;auto.last=now;
    stages.forEach(function(S){var r=S.root.getBoundingClientRect();if(r.top<=ih*.35&&r.bottom>ih+2)act=true});
    if(act!==isOn){isOn=act;d.documentElement.classList.toggle('ts-live',act)}
    if(auto.on&&act){live=true;if(story&&story.cycle)story.cycle(now);
      if(now>auto.hold){auto.acc+=ih*.17*dt;n=auto.acc|0;if(n>0){auto.acc-=n;try{window.scrollBy({top:n,left:0,behavior:'instant'})}catch(e){window.scrollBy(0,n)}}}}
    stages.forEach(function(S){
      if(!S.seen&&S.cur>=0)return;
      live=live||S.seen;
      var t=S.target(),p=S.cur<0||RM?t:S.cur+(t-S.cur)*.14;
      if(Math.abs(t-p)<.0004)p=t;
      if(p!==S.cur){S.cur=p;S.apply(p)}
      S.render(now);
    });
    if(live)raf=requestAnimationFrame(tick);
  }
  if(!stages.length)return;
  function mine(){used();stages.forEach(function(S){S.hot=null})}
  bar();stages.forEach(function(S){S.resize();S.apply(S.target())});label();kick();
  addEventListener('resize',function(){bar();stages.forEach(function(S){S.resize();S.cur=-1});kick()});
  addEventListener('scroll',kick,{passive:true});
  addEventListener('wheel',function(e){mine();auto.hold=performance.now()+(e.deltaY<0?2600:650)},{passive:true});
  addEventListener('touchstart',function(e){if(e.target&&e.target.closest&&e.target.closest('.ts-pick,.ts-spec,.ts-rail'))return;mine();auto.hold=1e15},{passive:true});
  function tend(){if(auto.hold>=1e15)auto.hold=performance.now()+1300;kick()}
  addEventListener('touchend',tend,{passive:true});addEventListener('touchcancel',tend,{passive:true});
  addEventListener('keydown',function(e){if(/^(Arrow|Page|Home|End)/.test(e.key)){mine();auto.hold=performance.now()+1800}});
  pps.forEach(function(b){b.addEventListener('click',function(){auto.on=!auto.on;auto.hold=0;label();kick()})});
  if(!RM)addEventListener('pointermove',function(e){
    if(e.pointerType&&e.pointerType!=='mouse')return;
    stages.forEach(function(S){
      if(!S.seen)return;var r=S.frame.getBoundingClientRect();
      S.ptrT[0]=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(window.innerWidth*.5)));
      S.ptrT[1]=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/(window.innerHeight*.5)));
    });
  },{passive:true});
  window.__tt={stages:stages,auto:auto,story:story};
})();
