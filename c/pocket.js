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
}`,h=t.createProgram();for(let[e,o]of[[t.VERTEX_SHADER,b],[t.FRAGMENT_SHADER,A]]){let n=t.createShader(e);if(t.shaderSource(n,o),t.compileShader(n),!t.getShaderParameter(n,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(n));t.attachShader(h,n)}t.linkProgram(h);t.useProgram(h);t.enable(t.DEPTH_TEST);var R=t.getUniformLocation(h,"angle"),S=t.getUniformLocation(h,"state"),z=[[-.4,.31,-.23,.326],[-.19,-.32,.12,.33],[.19,.04,-.06,.335],[-.1,-.32,0,.35],[-.07,.22,-.12,.39],[.43,-.62,.015,-.309]],f=[...document.querySelectorAll("main section")].map((e,o)=>{let n=document.createElement("canvas");n.className="mobile-model",n.setAttribute("aria-hidden","true"),e.append(n);let a=e.querySelector(o===0?".copy>p":o===4?".team":"h2");return{canvas:n,anchor:a,section:e,i:o,ctx:n.getContext("2d"),busy:0,value:0,rotation:0,dial:0}});function p(e,o=!1){if(!e.vao||document.hidden)return;let n=e.canvas.getBoundingClientRect();if(n.bottom<0||n.top>innerHeight)return;let a=y.matches?0:Math.min(.054,Math.max(-.054,(n.top+n.height/2-innerHeight/2)/innerHeight*.14));if(!o&&Math.abs(a-e.last)<.006)return;e.last=a;let[c,s,r,l]=z[e.i],i=e.canvas.width;m.width!==i&&(m.width=m.height=i),t.viewport(0,0,i,i),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.bindVertexArray(e.vao),t.uniform3f(R,c+a,s+a*.75,r),t.uniform4f(S,e.value,e.rotation,e.dial,l),t.drawElements(t.TRIANGLES,e.count,t.UNSIGNED_SHORT,0),e.ctx.clearRect(0,0,i,i),e.ctx.drawImage(m,0,0)}window.loadSonel=async(e,o)=>{let n=Uint8Array.from(atob(o),r=>r.charCodeAt(0)),a=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),c=f[e],s=4+new DataView(a).getUint32(0,!0)*14;if(e===0){let r=new Uint8Array(a,4,s-4),l=new Uint16Array(a,s);for(let i=0;i<l.length;i++){let u=r[l[i]*14+12];u>=32&&!window.sonelYears.includes(u)&&(l[i]=0)}for(let i=12;i<r.length;i+=14)r[i]>=32&&(r[i]=0)}c.vao=t.createVertexArray(),t.bindVertexArray(c.vao);for(let[r,l]of[[t.ARRAY_BUFFER,new Uint8Array(a,4,s-4)],[t.ELEMENT_ARRAY_BUFFER,new Uint16Array(a,s)]])t.bindBuffer(r,t.createBuffer()),t.bufferData(r,l,t.STATIC_DRAW);c.count=(a.byteLength-s)/2,[[3,t.SHORT,!1,0],[3,t.BYTE,!0,6],[3,t.UNSIGNED_BYTE,!0,9],[2,t.UNSIGNED_BYTE,!1,12]].forEach(([r,l,i,u],d)=>{t.enableVertexAttribArray(d),t.vertexAttribPointer(d,r,l,i,14,u)}),p(c,!0),e===5&&v()};function x(){for(let e of f){let{anchor:o,canvas:n,section:a,i:c}=e,s=o.getBoundingClientRect(),r=a.getBoundingClientRect(),l=a.querySelector(".copy").getBoundingClientRect(),i=l.width*[.51,.395,.398,.383,.231,.42][c],u=c===4?s.left+s.width*.15:l.right-l.width*(c===0?.213:.177),d=Math.min(460,Math.round(i*Math.min(Math.max(devicePixelRatio,1.5),2)));Object.assign(n.style,{width:i+"px",height:i+"px",left:u-r.left-i/2+"px",top:s.top-r.top+s.height*(c===4?.82:.5)-i/2+"px"}),n.width!==d&&(n.width=n.height=d),p(e,!0)}}var T=new IntersectionObserver(e=>{for(let o of e)if(o.isIntersecting){let n=f.find(a=>a.canvas===o.target);if(!n.started){n.started=!0;let a=document.createElement("script");a.src="part"+n.i+".js?v=11",document.head.append(a)}n.i===5&&v()}},{rootMargin:navigator.connection?.saveData?"0px":"280px"});x();f.forEach(e=>T.observe(e.canvas));var M=new ResizeObserver(x);f.forEach(e=>M.observe(e.section));document.fonts.ready.then(x);var g=!1;addEventListener("scroll",()=>{g||(g=!0,requestAnimationFrame(()=>{g=!1,f.forEach(e=>p(e)),v()}))},{passive:!0});function E(e,o,n){cancelAnimationFrame(e.busy);let a=performance.now();function c(s){let r=y.matches?1:Math.min(1,(s-a)/o);n(r),p(e,!0),r<1&&(e.busy=requestAnimationFrame(c))}e.busy=requestAnimationFrame(c)}var w=!1;function v(e=!1){let o=f[5],n=o.canvas.getBoundingClientRect().top;w&&!e||!o.vao||y.matches||n>innerHeight*.8||n<0||(w=!0,E(o,1100,a=>{o.value=Math.sin(Math.PI*a)**2,o.rotation=Math.sin(a*6*Math.PI)*.072*o.value,o.dial=-1.18*o.value}))}f[5].section.querySelectorAll("a,button").forEach(e=>e.addEventListener("pointerdown",()=>v(!0)));for(let[e,o]of[[1,"summary"],[2,"[data-price]"],[3,"summary"]])f[e].section.querySelectorAll(o).forEach((n,a)=>n.addEventListener("click",()=>{let c=f[e],s=c.value;E(c,340,r=>c.value=e===3?Math.sin(r*Math.PI):s+(a/3-s)*r*r*(3-2*r))}));})();
