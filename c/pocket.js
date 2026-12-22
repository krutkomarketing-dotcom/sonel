(()=>{var y=matchMedia("(prefers-reduced-motion:reduce)"),m=document.createElement("canvas"),t=m.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!t||!window.DecompressionStream)throw document.body.classList.remove("motion"),Error("3D unavailable");var b=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in vec2 params;
uniform vec3 angle;
uniform vec4 state;
out vec3 N,C;
out float metallic;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 vec3 p=pos/4096.,n=normal;
 int id=int(params.x);
 if(id==1||id>=8){
 float w=id==1?1.:float(id-8)/247.;
 vec2 pivot=vec2(0.,1.25);
 p.xy=mix(p.xy,rot(state.y)*(p.xy-pivot)+pivot+vec2(0.,state.x*.61),w);
 n.xy=rot(state.y*w)*n.xy;
 }else if(id==2){
 vec3 axis=vec3(0.,.88,.475);float a=state.z;
 vec3 q=p-vec3(0.,-.085,.18);
 p+=cross(axis,q)*sin(a)+(q-axis*dot(q,axis))*(cos(a)-1.);
 }else if(id==3){p.x-=state.x*.72;}
 else if(id==4){p.z+=state.x*.23;}
 else if(id>=5){p.y=(p.y+1.97)*(1.-.52*state.x)-1.97;}
 p.xy=rot(angle.z)*p.xy;n.xy=rot(angle.z)*n.xy;
 p.xz=rot(-angle.y)*p.xz;n.xz=rot(-angle.y)*n.xz;
 p.yz=rot(angle.x)*p.yz;n.yz=rot(angle.x)*n.yz;
 N=n;C=color;metallic=params.y/255.;
 gl_Position=vec4(p.x*abs(state.w),p.y*abs(state.w)-.035,-p.z*.125,1.);
}`,A=`#version 300 es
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
}`,d=t.createProgram();for(let[e,n]of[[t.VERTEX_SHADER,b],[t.FRAGMENT_SHADER,A]]){let a=t.createShader(e);if(t.shaderSource(a,n),t.compileShader(a),!t.getShaderParameter(a,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(a));t.attachShader(d,a)}t.linkProgram(d);t.useProgram(d);t.enable(t.DEPTH_TEST);var R=t.getUniformLocation(d,"angle"),S=t.getUniformLocation(d,"state"),z=[[-.4,.31,-.23,.326],[-.19,-.32,.12,.33],[.19,.04,-.06,.335],[-.1,-.32,0,.35],[-.07,.22,-.12,.39],[.43,-.62,.015,-.309]],l=[...document.querySelectorAll("main section")].map((e,n)=>{let a=document.createElement("canvas");a.className="mobile-model",a.setAttribute("aria-hidden","true"),e.append(a);let o=e.querySelector(n===0?".copy>p":n===4?".team":"h2");return{canvas:a,anchor:o,section:e,i:n,ctx:a.getContext("2d"),busy:0,value:0,rotation:0,dial:0}});function h(e,n=!1){if(!e.vao||document.hidden)return;let a=e.canvas.getBoundingClientRect();if(a.bottom<0||a.top>innerHeight)return;let o=y.matches?0:Math.min(.054,Math.max(-.054,(a.top+a.height/2-innerHeight/2)/innerHeight*.14));if(!n&&Math.abs(o-e.last)<.006)return;e.last=o;let[i,c,r,u]=z[e.i],s=e.canvas.width;m.width!==s&&(m.width=m.height=s),t.viewport(0,0,s,s),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.bindVertexArray(e.vao),t.uniform3f(R,i+o,c+o*.75,r),t.uniform4f(S,e.value,e.rotation,e.dial,u),t.drawElements(t.TRIANGLES,e.count,t.UNSIGNED_SHORT,0),e.ctx.clearRect(0,0,s,s),e.ctx.drawImage(m,0,0)}window.loadSonel=async(e,n)=>{let a=Uint8Array.from(atob(n),r=>r.charCodeAt(0)),o=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=l[e],c=4+new DataView(o).getUint32(0,!0)*14;i.vao=t.createVertexArray(),t.bindVertexArray(i.vao);for(let[r,u]of[[t.ARRAY_BUFFER,new Uint8Array(o,4,c-4)],[t.ELEMENT_ARRAY_BUFFER,new Uint16Array(o,c)]])t.bindBuffer(r,t.createBuffer()),t.bufferData(r,u,t.STATIC_DRAW);i.count=(o.byteLength-c)/2,[[3,t.SHORT,!1,0],[3,t.BYTE,!0,6],[3,t.UNSIGNED_BYTE,!0,9],[2,t.UNSIGNED_BYTE,!1,12]].forEach(([r,u,s,v],f)=>{t.enableVertexAttribArray(f),t.vertexAttribPointer(f,r,u,s,14,v)}),h(i,!0),e===5&&p()};function x(){for(let e of l){let{anchor:n,canvas:a,section:o,i}=e,c=n.getBoundingClientRect(),r=o.getBoundingClientRect(),u=o.querySelector(".copy").getBoundingClientRect(),s=u.width*[.51,.395,.398,.383,.231,.42][i],v=i===4?c.left+c.width*.15:u.right-u.width*(i===0?.213:.177),f=Math.min(460,Math.round(s*Math.min(Math.max(devicePixelRatio,1.5),2)));Object.assign(a.style,{width:s+"px",height:s+"px",left:v-r.left-s/2+"px",top:c.top-r.top+c.height*(i===4?.82:.5)-s/2+"px"}),a.width!==f&&(a.width=a.height=f),h(e,!0)}}var T=new IntersectionObserver(e=>{for(let n of e)if(n.isIntersecting){let a=l.find(o=>o.canvas===n.target);if(!a.started){a.started=!0;let o=document.createElement("script");o.src="part"+a.i+".js?v=9",document.head.append(o)}a.i===5&&p()}},{rootMargin:navigator.connection?.saveData?"0px":"280px"});x();l.forEach(e=>T.observe(e.canvas));var M=new ResizeObserver(x);l.forEach(e=>M.observe(e.section));document.fonts.ready.then(x);var g=!1;addEventListener("scroll",()=>{g||(g=!0,requestAnimationFrame(()=>{g=!1,l.forEach(e=>h(e)),p()}))},{passive:!0});function E(e,n,a){cancelAnimationFrame(e.busy);let o=performance.now();function i(c){let r=y.matches?1:Math.min(1,(c-o)/n);a(r),h(e,!0),r<1&&(e.busy=requestAnimationFrame(i))}e.busy=requestAnimationFrame(i)}var w=!1;function p(e=!1){let n=l[5],a=n.canvas.getBoundingClientRect().top;w&&!e||!n.vao||y.matches||a>innerHeight*.8||a<0||(w=!0,E(n,1100,o=>{n.value=Math.sin(Math.PI*o)**2,n.rotation=Math.sin(o*6*Math.PI)*.072*n.value,n.dial=-1.18*n.value}))}l[5].section.querySelectorAll("a,button").forEach(e=>e.addEventListener("pointerdown",()=>p(!0)));for(let[e,n]of[[1,"summary"],[2,"[data-price]"],[3,"summary"]])l[e].section.querySelectorAll(n).forEach((a,o)=>a.addEventListener("click",()=>{let i=l[e],c=i.value;E(i,340,r=>i.value=e===3?Math.sin(r*Math.PI):c+(o/3-c)*r*r*(3-2*r))}));})();
