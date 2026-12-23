(()=>{var L=e=>.71-.57*e,C=[[.51,.01],[.65,-.115],[.93,.17]],b=[1.29,-1.89,.18,-.095,0],T=(e,o,n)=>e.map((a,r)=>a+(o[r]-a)*n),B=e=>e*e*(3-2*e);function I(e){let o=Array.from(document.querySelectorAll("#services details")),n=()=>o.findIndex(f=>f.open),a=n(),r=b,i=0,s=matchMedia("(prefers-reduced-motion: reduce)");function c(f,p){r=f,e(f,L(a),Math.min(1,p),Math.max(0,p-1))}function u(){let f=n();if(f===a)return;if(a=f,cancelAnimationFrame(i),s.matches||document.hidden){c(b,a<0?0:2);return}let p=r,d=L(a),h=performance.now(),l=C.map(([v,m])=>[v,d+m,.088,-.72,1.07]);function x(v,m,g){let S=T(v,m,B(g));return S[2]+=.34*Math.sin(Math.PI*g),S}function w(v){let m=Math.max(0,v-h);if(a<0){if(m>=255||p===b){c(b,0);return}c(x(p,b,m/255),0)}else if(m<245)c(x(p,l[0],m/245),0);else if(m<350){let g=(m-245)/105;c(T(l[0],l[1],g),g)}else if(m<510){let g=(m-350)/160;c(T(l[1],l[2],g),1+g)}else if(m<820)c(x(l[2],b,(m-510)/310),2);else{c(b,2);return}i=requestAnimationFrame(w)}i=requestAnimationFrame(w)}c(b,a<0?0:2);for(let f of o)f.addEventListener("toggle",u)}var R=matchMedia("(prefers-reduced-motion:reduce)"),z=document.createElement("canvas"),t=z.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!t||!window.DecompressionStream)throw document.body.classList.remove("motion"),Error("3D unavailable");var F=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in vec2 params;
uniform vec3 angle;
uniform float transit;
uniform vec4 state,nib,ink;
out vec3 N,C;
out float metallic;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 vec3 p=pos/4096.,n=normal;
 int id=int(params.x);
 if(state.w>0.&&id>=30&&id<54){
  int stack=(id-30)/8;
  float row=float((id-30)%8);
  float removed=min(state.x,stack==2?2.:3.);
  float h=clamp(row+1.-removed,0.,1.);
  if(h<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
  p.y=-1.968+.148*max(0.,row-removed)+(p.y+1.968-.148*row)*h;
 }else if(state.w>0.&&id>=20&&id<28){
  bool page=id<24;
  float row=float(id-(page?20:24));
  float progress=page?-transit:1.-transit;
  float t=clamp((progress-.06*row)/.78,0.,1.);
  if((page?transit>=0.:transit<=0.)||t<=0.||t>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
  p*=smoothstep(0.,.21,t)*(1.-smoothstep(.81,1.,t));
  p.xz=rot(t*5.+row)*p.xz;n.xz=rot(t*5.+row)*n.xz;
  if(page)p+=vec3(.71-t*(1.4+row*.32),.71-.57*row+t*2.2,.46+t);
  else p+=vec3((row-1.5)*1.1*(1.-t),4.-2.42*t*t,.22);
 }else if(state.w>0.&&id>=8){
  vec2 origin=id==8?vec2(.51,.01):vec2(.65,-.115);
  float amount=id==8?ink.z:ink.w;
  if(amount<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
  p.xy=mix(origin,p.xy,amount)+vec2(0.,ink.y);
 }else if(id==1||id>=8){
 float w=id==1?1.:float(id-8)/247.;
 vec2 pivot=vec2(0.,1.25);
 p.xy=mix(p.xy,rot(state.y)*(p.xy-pivot)+pivot+vec2(0.,state.x*.61),w);
 n.xy=rot(state.y*w)*n.xy;
 }else if(id==2){
 vec3 axis=vec3(0.,.88,.475);float a=state.z;
 vec3 q=p-vec3(0.,-.085,.18);
 p+=cross(axis,q)*sin(a)+(q-axis*dot(q,axis))*(cos(a)-1.);
 }else if(id==3){
  p.z-=.25;
  p.yz=rot(ink.x)*p.yz;n.yz=rot(ink.x)*n.yz;
  p.xy=rot(nib.w)*p.xy;n.xy=rot(nib.w)*n.xy;
  p+=nib.xyz+vec3(0.,0.,.25);
 }
 else if(id==4){p.z+=state.x*.23;}

 p.xy=rot(angle.z)*p.xy;n.xy=rot(angle.z)*n.xy;
 p.xz=rot(-angle.y)*p.xz;n.xz=rot(-angle.y)*n.xz;
 p.yz=rot(angle.x)*p.yz;n.yz=rot(angle.x)*n.yz;
 N=n;C=color;metallic=params.y/255.;
 gl_Position=vec4(p.x*abs(state.w),p.y*abs(state.w)-.035,-p.z*.125,1.);
}`,D=`#version 300 es
precision highp float;
in vec3 N,C;
in float metallic;
out vec4 outColor;
void main(){
 vec3 n=normalize(N);if(n.z<0.)n=-n;
 vec3 l=normalize(vec3(-.65,.86,1.05)),h=normalize(l+vec3(0.,0.,1.));
 float shine=pow(max(0.,dot(h,n)),mix(38.,72.,metallic));
 float edge=pow(1.-max(0.,n.z),3.);
 vec3 col=C*(.65+.39*max(dot(n,l),0.)+.11*n.y);
 col+=mix(vec3(.12),C*.66,metallic)*shine+vec3(.12,.18,.145)*edge;
 outColor=vec4(col,1.);
}`,E=t.createProgram();for(let[e,o]of[[t.VERTEX_SHADER,F],[t.FRAGMENT_SHADER,D]]){let n=t.createShader(e);if(t.shaderSource(n,o),t.compileShader(n),!t.getShaderParameter(n,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(n));t.attachShader(E,n)}t.linkProgram(E);t.useProgram(E);t.enable(t.DEPTH_TEST);var N=t.getUniformLocation(E,"transit"),Y=t.getUniformLocation(E,"angle"),H=t.getUniformLocation(E,"state"),O=t.getUniformLocation(E,"nib"),V=t.getUniformLocation(E,"ink"),G=[[-.4,.31,-.23,.326],[-.19,-.32,.12,.33],[.19,.04,-.06,.335],[-.1,-.32,0,.35],[-.07,.22,-.12,.39],[.43,-.62,.015,-.309]],y=[...document.querySelectorAll("main section")].map((e,o)=>{let n=document.createElement("canvas");n.className="mobile-model",n.setAttribute("aria-hidden","true"),e.append(n);let a=e.querySelector(o===0?".calc-slot":o===4?".team":"h2");return{canvas:n,anchor:a,section:e,i:o,ctx:n.getContext("2d"),busy:0,value:o===2?+e.querySelector("[aria-pressed=true][data-coins]").dataset.coins:0,rotation:0,dial:0}});function A(e,o=!1){if(!e.vao||document.hidden)return;let n=e.centerY-scrollY,a=e.size/2,r=innerHeight;if(n+a<0||n-a>r){e.stale=!0;return}let i=S=>Math.max(0,Math.min(1,S)),s=e.i===0?0:i((n-r*.73)/(r*.27)),c=e.i===5?0:i((Math.min(158,r*.22)-n)/(Math.min(158,r*.22)-24)),u=R.matches?0:Math.max(s,c),f=u*u*(3-2*u),p=e.i===0?-1:1;if(!o&&!e.stale&&Math.abs(f-e.last)<.006&&!(f===0&&e.last!==0))return;e.stale=!1,e.last=f;let d=p*e.exit*u*u;e.canvas.style.transform=f?"translate3d("+d+"px,0,0)":"none";let h=1/(1+1.12*f),l=(s>c?1:-1)*f;if(f===1)return;let[x,w,v,m]=G[e.i],g=e.canvas.width;z.width!==g&&(z.width=z.height=g),t.viewport(0,0,g,g),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.bindVertexArray(e.vao),t.uniform1f(N,l),t.uniform3f(Y,x+l*.29,w+p*f*.82,v+l*.23),t.uniform4f(H,e.value,e.rotation,e.dial,m*h),t.drawElements(t.TRIANGLES,e.count,t.UNSIGNED_SHORT,0),e.ctx.clearRect(0,0,g,g),e.ctx.drawImage(z,0,0)}window.loadSonel=async(e,o)=>{let n=Uint8Array.from(atob(o),d=>d.charCodeAt(0)),a=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=y[e],i=new DataView(a).getUint32(0,!0),s=4+i*14,c=new ArrayBuffer(a.byteLength),u=new Uint8Array(a),f=new Uint8Array(c);function p(d,h,l){let x=d;for(let w=0;w<l;w++){let v=0;for(let m=0;m<h;m++)f[d+m*l+w]=v+=u[x++]}}if(p(4,i,14),p(s,(a.byteLength-s)/2,2),e===0){let d=new Uint8Array(c,4,s-4),h=new Uint16Array(c,s);for(let l=0;l<h.length;l++){let x=d[h[l]*14+12];x>=32&&!window.sonelYears.includes(x)&&(h[l]=0)}for(let l=12;l<d.length;l+=14)d[l]>=32&&(d[l]=0)}r.vao=t.createVertexArray(),t.bindVertexArray(r.vao);for(let[d,h]of[[t.ARRAY_BUFFER,new Uint8Array(c,4,s-4)],[t.ELEMENT_ARRAY_BUFFER,new Uint16Array(c,s)]])t.bindBuffer(d,t.createBuffer()),t.bufferData(d,h,t.STATIC_DRAW);if(r.count=(c.byteLength-s)/2,[[3,t.SHORT,!1,0],[3,t.BYTE,!0,6],[3,t.UNSIGNED_BYTE,!0,9],[2,t.UNSIGNED_BYTE,!1,12]].forEach(([d,h,l,x],w)=>{t.enableVertexAttribArray(w),t.vertexAttribPointer(w,d,h,l,14,x)}),A(r,!0),e===5&&P(),e===0&&!navigator.connection?.saveData){let d=()=>y.slice(1).forEach(h=>k(h,"low"));window.requestIdleCallback?requestIdleCallback(d,{timeout:600}):setTimeout(d,120)}};function M(){for(let e of y){let{anchor:o,canvas:n,section:a,i:r}=e,i=o.getBoundingClientRect(),s=a.getBoundingClientRect(),c=a.querySelector(".copy").getBoundingClientRect(),u=r===0?i.height:c.width*[.51,.395,.398,.383,.231,.42][r],f=r===0?i.left+i.width/2:r===4?i.left+i.width*.15:c.right-c.width*(r===0?.213:.177);e.size=u,e.centerY=i.top+scrollY+i.height*(r===4?.82:.5),e.exit=(r===0?f:innerWidth-f)+u*.38;let p=Math.min(460,Math.round(u*Math.min(Math.max(devicePixelRatio,1.5),2)));Object.assign(n.style,{width:u+"px",height:u+"px",left:f-s.left-u/2+"px",top:i.top-s.top+i.height*(r===4?.82:.5)-u/2+"px"}),n.width!==p&&(n.width=n.height=p),A(e,!0)}}function k(e,o="auto"){if(e.i===4||e.started)return;e.started=!0;let n=document.createElement("script");n.fetchPriority=o,n.src="part"+e.i+".js?v="+(e.i===2?19:e.i===1?18:13),n.onerror=()=>{e.started=!1},document.head.append(n)}k(y[0],"high");var j=new IntersectionObserver(e=>{for(let o of e)if(o.isIntersecting){let n=y.find(a=>a.canvas===o.target);k(n),n.i===5&&P()}},{rootMargin:navigator.connection?.saveData?"200px":"850px"});M();y.forEach(e=>j.observe(e.canvas));var W=new ResizeObserver(M);y.forEach(e=>W.observe(e.section));document.fonts.ready.then(M);R.addEventListener("change",M);document.addEventListener("visibilitychange",()=>{document.hidden||M()});var U=!1;addEventListener("scroll",()=>{U||(U=!0,requestAnimationFrame(()=>{U=!1,y.forEach(e=>A(e)),P()}))},{passive:!0});function q(e,o,n){cancelAnimationFrame(e.busy);let a=performance.now();function r(i){let s=R.matches?1:Math.min(1,(i-a)/o);n(s),A(e,!0),s<1&&(e.busy=requestAnimationFrame(r))}e.busy=requestAnimationFrame(r)}I(([e,o,n,a,r],i,s,c)=>{t.uniform4f(O,e,o,n,a),t.uniform4f(V,r,i,s,c),A(y[1],!0)});var _=!1;function P(e=!1){let o=y[5],n=o.centerY-scrollY-o.size/2;_&&!e||!o.vao||R.matches||n>innerHeight*.8||n<0||(_=!0,q(o,1100,a=>{o.value=Math.sin(Math.PI*a)**2,o.rotation=Math.sin(a*6*Math.PI)*.072*o.value,o.dial=-1.18*o.value}))}y[5].section.querySelectorAll("a,button").forEach(e=>e.addEventListener("pointerdown",()=>P(!0)));for(let[e,o]of[[2,"[data-price]"],[3,"summary"]])y[e].section.querySelectorAll(o).forEach((n,a)=>n.addEventListener("click",()=>{let r=y[e],i=r.value;q(r,340,s=>r.value=e===3?Math.sin(s*Math.PI):i+(Number(n.dataset.coins)-i)*s*s*(3-2*s))}));})();
