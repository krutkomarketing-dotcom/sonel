(()=>{var B=e=>.71-.57*e,L=[[.51,.01],[.65,-.115],[.93,.17]],w=[1.29,-1.89,.18,-.095,0],R=(e,o,t)=>e.map((a,r)=>a+(o[r]-a)*t),_=e=>e*e*(3-2*e);function I(e){let o=Array.from(document.querySelectorAll("#services details")),t=()=>o.findIndex(d=>d.open),a=t(),r=w,s=0,i=matchMedia("(prefers-reduced-motion: reduce)");function c(d,y){r=d,e(d,B(a),Math.min(1,y),Math.max(0,y-1))}function m(){let d=t();if(d===a)return;if(a=d,cancelAnimationFrame(s),i.matches||document.hidden){c(w,a<0?0:2);return}let y=r,f=B(a),h=performance.now(),l=L.map(([b,u])=>[b,f+u,.088,-.72,1.07]);function g(b,u,x){let U=R(b,u,_(x));return U[2]+=.34*Math.sin(Math.PI*x),U}function v(b){let u=Math.max(0,b-h);if(a<0){if(u>=255||y===w){c(w,0);return}c(g(y,w,u/255),0)}else if(u<245)c(g(y,l[0],u/245),0);else if(u<350){let x=(u-245)/105;c(R(l[0],l[1],x),x)}else if(u<510){let x=(u-350)/160;c(R(l[1],l[2],x),1+x)}else if(u<820)c(g(l[2],w,(u-510)/310),2);else{c(w,2);return}s=requestAnimationFrame(v)}s=requestAnimationFrame(v)}c(w,a<0?0:2);for(let d of o)d.addEventListener("toggle",m)}var T=matchMedia("(prefers-reduced-motion:reduce)"),A=document.createElement("canvas"),n=A.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!n||!window.DecompressionStream)throw document.body.classList.remove("motion"),Error("3D unavailable");var F=`#version 300 es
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
}`,E=n.createProgram();for(let[e,o]of[[n.VERTEX_SHADER,F],[n.FRAGMENT_SHADER,D]]){let t=n.createShader(e);if(n.shaderSource(t,o),n.compileShader(t),!n.getShaderParameter(t,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(t));n.attachShader(E,t)}n.linkProgram(E);n.useProgram(E);n.enable(n.DEPTH_TEST);var N=n.getUniformLocation(E,"angle"),H=n.getUniformLocation(E,"state"),O=n.getUniformLocation(E,"nib"),Y=n.getUniformLocation(E,"ink"),V=[[-.4,.31,-.23,.326],[-.19,-.32,.12,.33],[.19,.04,-.06,.335],[-.1,-.32,0,.35],[-.07,.22,-.12,.39],[.43,-.62,.015,-.309]],p=[...document.querySelectorAll("main section")].map((e,o)=>{let t=document.createElement("canvas");t.className="mobile-model",t.setAttribute("aria-hidden","true"),e.append(t);let a=e.querySelector(o===0?".calc-slot":o===4?".team":"h2");return{canvas:t,anchor:a,section:e,i:o,ctx:t.getContext("2d"),busy:0,value:0,rotation:0,dial:0}});function z(e,o=!1){if(!e.vao||document.hidden)return;let t=e.canvas.getBoundingClientRect();if(t.bottom<0||t.top>innerHeight)return;let a=T.matches?0:Math.min(.054,Math.max(-.054,(t.top+t.height/2-innerHeight/2)/innerHeight*.14));if(!o&&Math.abs(a-e.last)<.006)return;e.last=a;let[r,s,i,c]=V[e.i],m=e.canvas.width;A.width!==m&&(A.width=A.height=m),n.viewport(0,0,m,m),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.bindVertexArray(e.vao),n.uniform3f(N,r+a,s+a*.75,i),n.uniform4f(H,e.value,e.rotation,e.dial,c),n.drawElements(n.TRIANGLES,e.count,n.UNSIGNED_SHORT,0),e.ctx.clearRect(0,0,m,m),e.ctx.drawImage(A,0,0)}window.loadSonel=async(e,o)=>{let t=Uint8Array.from(atob(o),f=>f.charCodeAt(0)),a=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=p[e],s=new DataView(a).getUint32(0,!0),i=4+s*14,c=new ArrayBuffer(a.byteLength),m=new Uint8Array(a),d=new Uint8Array(c);function y(f,h,l){let g=f;for(let v=0;v<l;v++){let b=0;for(let u=0;u<h;u++)d[f+u*l+v]=b+=m[g++]}}if(y(4,s,14),y(i,(a.byteLength-i)/2,2),e===0){let f=new Uint8Array(c,4,i-4),h=new Uint16Array(c,i);for(let l=0;l<h.length;l++){let g=f[h[l]*14+12];g>=32&&!window.sonelYears.includes(g)&&(h[l]=0)}for(let l=12;l<f.length;l+=14)f[l]>=32&&(f[l]=0)}r.vao=n.createVertexArray(),n.bindVertexArray(r.vao);for(let[f,h]of[[n.ARRAY_BUFFER,new Uint8Array(c,4,i-4)],[n.ELEMENT_ARRAY_BUFFER,new Uint16Array(c,i)]])n.bindBuffer(f,n.createBuffer()),n.bufferData(f,h,n.STATIC_DRAW);if(r.count=(c.byteLength-i)/2,[[3,n.SHORT,!1,0],[3,n.BYTE,!0,6],[3,n.UNSIGNED_BYTE,!0,9],[2,n.UNSIGNED_BYTE,!1,12]].forEach(([f,h,l,g],v)=>{n.enableVertexAttribArray(v),n.vertexAttribPointer(v,f,h,l,14,g)}),z(r,!0),e===5&&S(),e===0&&!navigator.connection?.saveData){let f=()=>p.slice(1).forEach(h=>P(h,"low"));window.requestIdleCallback?requestIdleCallback(f,{timeout:600}):setTimeout(f,120)}};function C(){for(let e of p){let{anchor:o,canvas:t,section:a,i:r}=e,s=o.getBoundingClientRect(),i=a.getBoundingClientRect(),c=a.querySelector(".copy").getBoundingClientRect(),m=r===0?s.height:c.width*[.51,.395,.398,.383,.231,.42][r],d=r===0?s.left+s.width/2:r===4?s.left+s.width*.15:c.right-c.width*(r===0?.213:.177),y=Math.min(460,Math.round(m*Math.min(Math.max(devicePixelRatio,1.5),2)));Object.assign(t.style,{width:m+"px",height:m+"px",left:d-i.left-m/2+"px",top:s.top-i.top+s.height*(r===4?.82:.5)-m/2+"px"}),t.width!==y&&(t.width=t.height=y),z(e,!0)}}function P(e,o="auto"){if(e.i===4||e.started)return;e.started=!0;let t=document.createElement("script");t.fetchPriority=o,t.src="part"+e.i+".js?v=13",t.onerror=()=>{e.started=!1},document.head.append(t)}P(p[0],"high");var G=new IntersectionObserver(e=>{for(let o of e)if(o.isIntersecting){let t=p.find(a=>a.canvas===o.target);P(t),t.i===5&&S()}},{rootMargin:navigator.connection?.saveData?"200px":"850px"});C();p.forEach(e=>G.observe(e.canvas));var j=new ResizeObserver(C);p.forEach(e=>j.observe(e.section));document.fonts.ready.then(C);var M=!1;addEventListener("scroll",()=>{M||(M=!0,requestAnimationFrame(()=>{M=!1,p.forEach(e=>z(e)),S()}))},{passive:!0});function q(e,o,t){cancelAnimationFrame(e.busy);let a=performance.now();function r(s){let i=T.matches?1:Math.min(1,(s-a)/o);t(i),z(e,!0),i<1&&(e.busy=requestAnimationFrame(r))}e.busy=requestAnimationFrame(r)}I(([e,o,t,a,r],s,i,c)=>{n.uniform4f(O,e,o,t,a),n.uniform4f(Y,r,s,i,c),z(p[1],!0)});var k=!1;function S(e=!1){let o=p[5],t=o.canvas.getBoundingClientRect().top;k&&!e||!o.vao||T.matches||t>innerHeight*.8||t<0||(k=!0,q(o,1100,a=>{o.value=Math.sin(Math.PI*a)**2,o.rotation=Math.sin(a*6*Math.PI)*.072*o.value,o.dial=-1.18*o.value}))}p[5].section.querySelectorAll("a,button").forEach(e=>e.addEventListener("pointerdown",()=>S(!0)));for(let[e,o]of[[2,"[data-price]"],[3,"summary"]])p[e].section.querySelectorAll(o).forEach((t,a)=>t.addEventListener("click",()=>{let r=p[e],s=r.value;q(r,340,i=>r.value=e===3?Math.sin(i*Math.PI):s+(a/3-s)*i*i*(3-2*i))}));})();
