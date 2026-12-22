(()=>{var B=e=>.71-.57*e,F=[[.51,.01],[.65,-.115],[.93,.17]],h=[1.29,-1.89,.18,-.095,0],A=(e,a,n)=>e.map((o,c)=>o+(a[c]-o)*n),q=e=>e*e*(3-2*e);function C(e){let a=Array.from(document.querySelectorAll("#services details")),n=()=>a.findIndex(f=>f.open),o=n(),c=h,l=0,i=matchMedia("(prefers-reduced-motion: reduce)");function s(f,u){c=f,e(f,B(o),Math.min(1,u),Math.max(0,u-1))}function r(){let f=n();if(f===o)return;if(o=f,cancelAnimationFrame(l),i.matches||document.hidden){s(h,o<0?0:2);return}let u=c,I=B(o),_=performance.now(),y=F.map(([g,m])=>[g,I+m,.088,-.72,1.07]);function E(g,m,p){let T=A(g,m,q(p));return T[2]+=.34*Math.sin(Math.PI*p),T}function M(g){let m=Math.max(0,g-_);if(o<0){if(m>=255||u===h){s(h,0);return}s(E(u,h,m/255),0)}else if(m<245)s(E(u,y[0],m/245),0);else if(m<350){let p=(m-245)/105;s(A(y[0],y[1],p),p)}else if(m<510){let p=(m-350)/160;s(A(y[1],y[2],p),1+p)}else if(m<820)s(E(y[2],h,(m-510)/310),2);else{s(h,2);return}l=requestAnimationFrame(M)}l=requestAnimationFrame(M)}s(h,o<0?0:2);for(let f of a)f.addEventListener("toggle",r)}var S=matchMedia("(prefers-reduced-motion:reduce)"),x=document.createElement("canvas"),t=x.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!t||!window.DecompressionStream)throw document.body.classList.remove("motion"),Error("3D unavailable");var L=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in vec2 params;
uniform vec3 angle;
uniform vec4 state,nib,ink;
out vec3 N,C;
out float metallic;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 vec3 p=pos/4096.,n=normal;
 int id=int(params.x);
 if(state.w>0.&&id>=8){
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
 else if(id>=5){p.y=(p.y+1.97)*(1.-.52*state.x)-1.97;}
 p.xy=rot(angle.z)*p.xy;n.xy=rot(angle.z)*n.xy;
 p.xz=rot(-angle.y)*p.xz;n.xz=rot(-angle.y)*n.xz;
 p.yz=rot(angle.x)*p.yz;n.yz=rot(angle.x)*n.yz;
 N=n;C=color;metallic=params.y/255.;
 gl_Position=vec4(p.x*abs(state.w),p.y*abs(state.w)-.035,-p.z*.125,1.);
}`,k=`#version 300 es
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
}`,v=t.createProgram();for(let[e,a]of[[t.VERTEX_SHADER,L],[t.FRAGMENT_SHADER,k]]){let n=t.createShader(e);if(t.shaderSource(n,a),t.compileShader(n),!t.getShaderParameter(n,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(n));t.attachShader(v,n)}t.linkProgram(v);t.useProgram(v);t.enable(t.DEPTH_TEST);var D=t.getUniformLocation(v,"angle"),N=t.getUniformLocation(v,"state"),H=t.getUniformLocation(v,"nib"),O=t.getUniformLocation(v,"ink"),Y=[[-.4,.31,-.23,.326],[-.19,-.32,.12,.33],[.19,.04,-.06,.335],[-.1,-.32,0,.35],[-.07,.22,-.12,.39],[.43,-.62,.015,-.309]],d=[...document.querySelectorAll("main section")].map((e,a)=>{let n=document.createElement("canvas");n.className="mobile-model",n.setAttribute("aria-hidden","true"),e.append(n);let o=e.querySelector(a===0?".copy>p":a===4?".team":"h2");return{canvas:n,anchor:o,section:e,i:a,ctx:n.getContext("2d"),busy:0,value:0,rotation:0,dial:0}});function w(e,a=!1){if(!e.vao||document.hidden)return;let n=e.canvas.getBoundingClientRect();if(n.bottom<0||n.top>innerHeight)return;let o=S.matches?0:Math.min(.054,Math.max(-.054,(n.top+n.height/2-innerHeight/2)/innerHeight*.14));if(!a&&Math.abs(o-e.last)<.006)return;e.last=o;let[c,l,i,s]=Y[e.i],r=e.canvas.width;x.width!==r&&(x.width=x.height=r),t.viewport(0,0,r,r),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.bindVertexArray(e.vao),t.uniform3f(D,c+o,l+o*.75,i),t.uniform4f(N,e.value,e.rotation,e.dial,s),t.drawElements(t.TRIANGLES,e.count,t.UNSIGNED_SHORT,0),e.ctx.clearRect(0,0,r,r),e.ctx.drawImage(x,0,0)}window.loadSonel=async(e,a)=>{let n=Uint8Array.from(atob(a),i=>i.charCodeAt(0)),o=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),c=d[e],l=4+new DataView(o).getUint32(0,!0)*14;if(e===0){let i=new Uint8Array(o,4,l-4),s=new Uint16Array(o,l);for(let r=0;r<s.length;r++){let f=i[s[r]*14+12];f>=32&&!window.sonelYears.includes(f)&&(s[r]=0)}for(let r=12;r<i.length;r+=14)i[r]>=32&&(i[r]=0)}c.vao=t.createVertexArray(),t.bindVertexArray(c.vao);for(let[i,s]of[[t.ARRAY_BUFFER,new Uint8Array(o,4,l-4)],[t.ELEMENT_ARRAY_BUFFER,new Uint16Array(o,l)]])t.bindBuffer(i,t.createBuffer()),t.bufferData(i,s,t.STATIC_DRAW);c.count=(o.byteLength-l)/2,[[3,t.SHORT,!1,0],[3,t.BYTE,!0,6],[3,t.UNSIGNED_BYTE,!0,9],[2,t.UNSIGNED_BYTE,!1,12]].forEach(([i,s,r,f],u)=>{t.enableVertexAttribArray(u),t.vertexAttribPointer(u,i,s,r,14,f)}),w(c,!0),e===5&&b()};function R(){for(let e of d){let{anchor:a,canvas:n,section:o,i:c}=e,l=a.getBoundingClientRect(),i=o.getBoundingClientRect(),s=o.querySelector(".copy").getBoundingClientRect(),r=s.width*[.51,.395,.398,.383,.231,.42][c],f=c===4?l.left+l.width*.15:s.right-s.width*(c===0?.213:.177),u=Math.min(460,Math.round(r*Math.min(Math.max(devicePixelRatio,1.5),2)));Object.assign(n.style,{width:r+"px",height:r+"px",left:f-i.left-r/2+"px",top:l.top-i.top+l.height*(c===4?.82:.5)-r/2+"px"}),n.width!==u&&(n.width=n.height=u),w(e,!0)}}var V=new IntersectionObserver(e=>{for(let a of e)if(a.isIntersecting){let n=d.find(o=>o.canvas===a.target);if(!n.started){n.started=!0;let o=document.createElement("script");o.src="part"+n.i+".js?v=12",document.head.append(o)}n.i===5&&b()}},{rootMargin:navigator.connection?.saveData?"0px":"280px"});R();d.forEach(e=>V.observe(e.canvas));var G=new ResizeObserver(R);d.forEach(e=>G.observe(e.section));document.fonts.ready.then(R);var z=!1;addEventListener("scroll",()=>{z||(z=!0,requestAnimationFrame(()=>{z=!1,d.forEach(e=>w(e)),b()}))},{passive:!0});function U(e,a,n){cancelAnimationFrame(e.busy);let o=performance.now();function c(l){let i=S.matches?1:Math.min(1,(l-o)/a);n(i),w(e,!0),i<1&&(e.busy=requestAnimationFrame(c))}e.busy=requestAnimationFrame(c)}C(([e,a,n,o,c],l,i,s)=>{t.uniform4f(H,e,a,n,o),t.uniform4f(O,c,l,i,s),w(d[1],!0)});var P=!1;function b(e=!1){let a=d[5],n=a.canvas.getBoundingClientRect().top;P&&!e||!a.vao||S.matches||n>innerHeight*.8||n<0||(P=!0,U(a,1100,o=>{a.value=Math.sin(Math.PI*o)**2,a.rotation=Math.sin(o*6*Math.PI)*.072*a.value,a.dial=-1.18*a.value}))}d[5].section.querySelectorAll("a,button").forEach(e=>e.addEventListener("pointerdown",()=>b(!0)));for(let[e,a]of[[2,"[data-price]"],[3,"summary"]])d[e].section.querySelectorAll(a).forEach((n,o)=>n.addEventListener("click",()=>{let c=d[e],l=c.value;U(c,340,i=>c.value=e===3?Math.sin(i*Math.PI):l+(o/3-l)*i*i*(3-2*i))}));})();
