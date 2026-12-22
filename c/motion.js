(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Hm=0,Gf=1,Wm=2;var Rs=1,Xm=2,Bo=3,Qr=0,mn=1,Zn=2,Ps=0,zo=1,Vf=2,Hf=3,Wf=4,qm=5;var Is=100,Ym=101,Zm=102,Jm=103,$m=104,Km=200,Qm=201,jm=202,tg=203,Xf=204,qf=205,eg=206,ng=207,ig=208,rg=209,sg=210,og=211,ag=212,lg=213,cg=214,Lc=0,Dc=1,Nc=2,Mo=3,Uc=4,Fc=5,Oc=6,Bc=7,du=0,ug=1,hg=2,nr=0,Yf=1,Zf=2,Jf=3,$f=4,Kf=5,Qf=6,jf=7;var td=300,Tr=301,jr=302,rl=303,sl=304,zc=1e3,Ji=1001,kc=1002,ze=1003,pu=1004;var ed=1005;var Fn=1006,fg=1007;var Ls=1008;var Jn=1009,nd=1010,id=1011,ko=1012,mu=1013,ki=1014,Bn=1015,Gi=1016,gu=1017,_u=1018,Ds=1020,rd=35902,sd=35899,od=1021,ad=1022,Vi=1023,Ki=1026,ir=1027,xu=1028,vu=1029,ts=1030,yu=1031;var Mu=1033,ol=33776,al=33777,ll=33778,cl=33779,Su=35840,bu=35841,Tu=35842,wu=35843,Au=36196,Eu=37492,Cu=37496,Ru=37488,Pu=37489,ul=37490,Iu=37491,Lu=37808,Du=37809,Nu=37810,Uu=37811,Fu=37812,Ou=37813,Bu=37814,zu=37815,ku=37816,Gu=37817,Vu=37818,Hu=37819,Wu=37820,Xu=37821,qu=36492,Yu=36494,Zu=36495,Ju=36283,$u=36284,hl=36285,Ku=36286;var Ra=2300,Gc=2301,Rc=2302,Pf=2303,If=2400,Lf=2401,Df=2402;var dg=3200;var fl=0,pg=1,wr="",Un="srgb",Pa="srgb-linear",Ia="linear",ve="srgb";var Pc=7680;var mg=519,gg=512,_g=513,xg=514,ld=515,vg=516,yg=517,cd=518,ud=519,Mg=35044;var hd="300 es",Mi=2e3,So=2001;function bx(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Tx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tx.Float16Array=Float16Array);function wx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function bo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Sg(){let r=bo("canvas");return r.style.display="block",r}var am={},To=null;function fd(...r){let t="THREE."+r.shift();To?To("log",t,...r):console.log(t,...r)}function bg(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Qt(...r){r=bg(r);let t="THREE."+r.shift();if(To)To("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Kt(...r){r=bg(r);let t="THREE."+r.shift();if(To)To("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function $i(...r){let t=r.join(" ");t in am||(am[t]=!0,Qt(...r))}function Tg(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var wg={[Lc]:Lc,[Nc]:Oc,[Uc]:Uc,[Mo]:Fc,[Dc]:Dc,[Oc]:Nc,[Bc]:Bc,[Fc]:Mo},Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lm=1234567,wa=Math.PI/180,wo=180/Math.PI;function Ns(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[r&255]+Sn[r>>8&255]+Sn[r>>16&255]+Sn[r>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function se(r,t,e){return Math.max(t,Math.min(e,r))}function dd(r,t){return(r%t+t)%t}function Ax(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Ex(r,t,e){return r!==t?(e-r)/(t-r):0}function Aa(r,t,e){return(1-e)*r+e*t}function Cx(r,t,e,n){return Aa(r,t,1-Math.exp(-e*n))}function Rx(r,t=1){return t-Math.abs(dd(r,t*2)-t)}function Px(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Ix(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Lx(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Dx(r,t){return r+Math.random()*(t-r)}function Nx(r){return r*(.5-Math.random())}function Ux(r){r!==void 0&&(lm=r);let t=lm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fx(r){return r*wa}function Ox(r){return r*wo}function Bx(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function zx(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function dl(r){return Math.pow(2,Math.floor(Math.log2(r)))}function kx(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),d=s((t-n)/2),f=o((t-n)/2),h=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*u,l*d,l*f,a*c);break;case"YZY":r.set(l*f,a*u,l*d,a*c);break;case"ZXZ":r.set(l*d,l*f,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*h,a*c);break;case"YXY":r.set(l*h,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*h,a*u,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pd(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ag(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=pd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Eg(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=pd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Qu={DEG2RAD:wa,RAD2DEG:wo,generateUUID:Ns,clamp:se,euclideanModulo:dd,mapLinear:Ax,inverseLerp:Ex,lerp:Aa,damp:Cx,pingpong:Rx,smoothstep:Px,smootherstep:Ix,randInt:Lx,randFloat:Dx,randFloatSpread:Nx,seededRandom:Ux,degToRad:Fx,radToDeg:Ox,isPowerOfTwo:Bx,ceilPowerOfTwo:zx,floorPowerOfTwo:dl,setQuaternionFromProperEuler:kx,normalize:Eg,denormalize:Ag},yd=class yd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yd.prototype.isVector2=!0;var At=yd,ji=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=s[o+0],h=s[o+1],p=s[o+2],_=s[o+3];if(d!==_||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*_;m<0&&(f=-f,h=-h,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);x=Math.sin(x*y)/b,a=Math.sin(a*y)/b,l=l*x+f*a,c=c*x+h*a,u=u*x+p*a,d=d*x+_*a}else{l=l*x+f*a,c=c*x+h*a,u=u*x+p*a,d=d*x+_*a;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],f=s[o+1],h=s[o+2],p=s[o+3];return t[e]=a*p+u*d+l*h-c*f,t[e+1]=l*p+u*f+c*d-a*h,t[e+2]=c*p+u*h+a*f-l*d,t[e+3]=u*p-a*d-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),f=l(n/2),h=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Md=class Md{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sf.copy(this).projectOnVector(t),this.sub(sf)}reflect(t){return this.sub(sf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Md.prototype.isVector3=!0;var k=Md,sf=new k,cm=new ji,Sd=class Sd{constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],p=n[8],_=i[0],m=i[3],x=i[6],y=i[1],b=i[4],v=i[7],A=i[2],S=i[5],g=i[8];return s[0]=o*_+a*y+l*A,s[3]=o*m+a*b+l*S,s[6]=o*x+a*v+l*g,s[1]=c*_+u*y+d*A,s[4]=c*m+u*b+d*S,s[7]=c*x+u*v+d*g,s[2]=f*_+h*y+p*A,s[5]=f*m+h*b+p*S,s[8]=f*x+h*v+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,p=e*d+n*f+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(u*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=h*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(of.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(of.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(of.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sd.prototype.isMatrix3=!0;var ne=Sd,of=new ne,um=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hm=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gx(){let r={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ve&&(i.r=vr(i.r),i.g=vr(i.g),i.b=vr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(i.r=yo(i.r),i.g=yo(i.g),i.b=yo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wr?Ia:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Pa]:{primaries:t,whitePoint:n,transfer:Ia,toXYZ:um,fromXYZ:hm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:um,fromXYZ:hm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),r}var pe=Gx();function vr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function yo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ro,Vc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ro===void 0&&(ro=bo("canvas")),ro.width=t.width,ro.height=t.height;let i=ro.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ro}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=vr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vr(e[n]/255)*255):e[n]=vr(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vx=0,Ao=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(af(i[o].image)):s.push(af(i[o]))}else s=af(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function af(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Vc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Hx=0,lf=new k,On=class r extends Qi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ji,i=Ji,s=Fn,o=Ls,a=Vi,l=Jn,c=r.DEFAULT_ANISOTROPY,u=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Ns(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lf).x}get height(){return this.source.getSize(lf).y}get depth(){return this.source.getSize(lf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zc:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zc:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=td;On.DEFAULT_ANISOTROPY=1;var bd=class bd{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(h+1)/2,A=(x+1)/2,S=(u+f)/4,g=(d+_)/4,M=(p+m)/4;return b>v&&b>A?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=S/n,s=g/n):v>A?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=S/i,s=M/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=g/s,i=M/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+h+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bd.prototype.isVector4=!0;var Re=bd,Hc=class extends Qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new On({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ao(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},La=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fu=class fu{constructor(t,e,n,i,s,o,a,l,c,u,d,f,h,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,d,f,h,p,_,m)}set(t,e,n,i,s,o,a,l,c,u,d,f,h,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=s,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=f,x[3]=h,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/so.setFromMatrixColumn(t,0).length(),s=1/so.setFromMatrixColumn(t,1).length(),o=1/so.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=o*u,h=o*d,p=a*u,_=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+h*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,h=l*d,p=c*u,_=c*d;e[0]=f+_*a,e[4]=p*a-h,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=h*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,h=l*d,p=c*u,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=p+h*a,e[1]=h+p*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,h=o*d,p=a*u,_=a*d;e[0]=l*u,e[4]=p*c-h,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=h*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,h=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=_-f*d,e[8]=p*d+h,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*d+p,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*l,h=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+_,e[5]=o*u,e[9]=h*d-p,e[2]=p*d-h,e[6]=a*u,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wx,t,Xx)}lookAt(t,e,n){let i=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Vr.crossVectors(n,ri),Vr.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Vr.crossVectors(n,ri)),Vr.normalize(),ec.crossVectors(ri,Vr),i[0]=Vr.x,i[4]=ec.x,i[8]=ri.x,i[1]=Vr.y,i[5]=ec.y,i[9]=ri.y,i[2]=Vr.z,i[6]=ec.z,i[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],p=n[2],_=n[6],m=n[10],x=n[14],y=n[3],b=n[7],v=n[11],A=n[15],S=i[0],g=i[4],M=i[8],P=i[12],E=i[1],U=i[5],N=i[9],D=i[13],F=i[2],V=i[6],q=i[10],z=i[14],H=i[3],O=i[7],R=i[11],K=i[15];return s[0]=o*S+a*E+l*F+c*H,s[4]=o*g+a*U+l*V+c*O,s[8]=o*M+a*N+l*q+c*R,s[12]=o*P+a*D+l*z+c*K,s[1]=u*S+d*E+f*F+h*H,s[5]=u*g+d*U+f*V+h*O,s[9]=u*M+d*N+f*q+h*R,s[13]=u*P+d*D+f*z+h*K,s[2]=p*S+_*E+m*F+x*H,s[6]=p*g+_*U+m*V+x*O,s[10]=p*M+_*N+m*q+x*R,s[14]=p*P+_*D+m*z+x*K,s[3]=y*S+b*E+v*F+A*H,s[7]=y*g+b*U+v*V+A*O,s[11]=y*M+b*N+v*q+A*R,s[15]=y*P+b*D+v*z+A*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],h=t[14],p=t[3],_=t[7],m=t[11],x=t[15],y=l*h-c*f,b=a*h-c*d,v=a*f-l*d,A=o*h-c*u,S=o*f-l*u,g=o*d-a*u;return e*(_*y-m*b+x*v)-n*(p*y-m*A+x*S)+i*(p*b-_*A+x*g)-s*(p*v-_*S+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],h=t[11],p=t[12],_=t[13],m=t[14],x=t[15],y=e*a-n*o,b=e*l-i*o,v=e*c-s*o,A=n*l-i*a,S=n*c-s*a,g=i*c-s*l,M=u*_-d*p,P=u*m-f*p,E=u*x-h*p,U=d*m-f*_,N=d*x-h*_,D=f*x-h*m,F=y*D-b*N+v*U+A*E-S*P+g*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return t[0]=(a*D-l*N+c*U)*V,t[1]=(i*N-n*D-s*U)*V,t[2]=(_*g-m*S+x*A)*V,t[3]=(f*S-d*g-h*A)*V,t[4]=(l*E-o*D-c*P)*V,t[5]=(e*D-i*E+s*P)*V,t[6]=(m*v-p*g-x*b)*V,t[7]=(u*g-f*v+h*b)*V,t[8]=(o*N-a*E+c*M)*V,t[9]=(n*E-e*N-s*M)*V,t[10]=(p*S-_*v+x*y)*V,t[11]=(d*v-u*S-h*y)*V,t[12]=(a*P-o*U-l*M)*V,t[13]=(e*U-n*P+i*M)*V,t[14]=(_*b-p*A-m*y)*V,t[15]=(u*A-d*b+f*y)*V,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,p=s*d,_=o*u,m=o*d,x=a*d,y=l*c,b=l*u,v=l*d,A=n.x,S=n.y,g=n.z;return i[0]=(1-(_+x))*A,i[1]=(h+v)*A,i[2]=(p-b)*A,i[3]=0,i[4]=(h-v)*S,i[5]=(1-(f+x))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(p+b)*g,i[9]=(m-y)*g,i[10]=(1-(f+_))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=so.set(i[0],i[1],i[2]).length(),a=so.set(i[4],i[5],i[6]).length(),l=so.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Di.copy(this);let c=1/o,u=1/a,d=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=d,Di.elements[9]*=d,Di.elements[10]*=d,e.setFromRotationMatrix(Di),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=Mi,l=!1){let c=this.elements,u=2*s/(e-t),d=2*s/(n-i),f=(e+t)/(e-t),h=(n+i)/(n-i),p,_;if(l)p=s/(o-s),_=o*s/(o-s);else if(a===Mi)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===So)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Mi,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),h=-(n+i)/(n-i),p,_;if(l)p=1/(o-s),_=o/(o-s);else if(a===Mi)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===So)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fu.prototype.isMatrix4=!0;var be=fu,so=new k,Di=new be,Wx=new k(0,0,0),Xx=new k(1,1,1),Vr=new k,ec=new k,ri=new k,fm=new be,dm=new ji,tr=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dm.setFromEuler(this),this.setFromQuaternion(dm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tr.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qx=0,pm=new k,oo=new ji,pr=new be,nc=new k,xa=new k,Yx=new k,Zx=new ji,mm=new k(1,0,0),gm=new k(0,1,0),_m=new k(0,0,1),xm={type:"added"},Jx={type:"removed"},ao={type:"childadded",child:null},cf={type:"childremoved",child:null},uf=!0,hf=!0,Tn=class r extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new k,e=new tr,n=new ji,i=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new be},normalMatrix:{value:new ne}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=uf,this.matrixWorldAutoUpdate=hf,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.multiply(oo),this}rotateOnWorldAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.premultiply(oo),this}rotateX(t){return this.rotateOnAxis(mm,t)}rotateY(t){return this.rotateOnAxis(gm,t)}rotateZ(t){return this.rotateOnAxis(_m,t)}translateOnAxis(t,e){return pm.copy(t).applyQuaternion(this.quaternion),this.position.add(pm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mm,t)}translateY(t){return this.translateOnAxis(gm,t)}translateZ(t){return this.translateOnAxis(_m,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nc.copy(t):nc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(xa,nc,this.up):pr.lookAt(nc,xa,this.up),this.quaternion.setFromRotationMatrix(pr),i&&(pr.extractRotation(i.matrixWorld),oo.setFromRotationMatrix(pr),this.quaternion.premultiply(oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xm),ao.child=t,this.dispatchEvent(ao),ao.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jx),cf.child=t,this.dispatchEvent(cf),cf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pr.multiply(t.parent.matrixWorld)),t.applyMatrix4(pr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xm),ao.child=t,this.dispatchEvent(ao),ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,Yx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Zx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),h=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hf=t}};Tn.DEFAULT_UP=new k(0,1,0);var hn=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$x={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($x)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},_s={h:0,s:0,l:0};function ff(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=dd(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ff(o,s,t+1/3),this.g=ff(o,s,t),this.b=ff(o,s,t-1/3)}return pe.colorSpaceToWorking(this,i),this}setStyle(t,e=Un){function n(s){s!==void 0&&parseFloat(s)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let n=Cg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}copyLinearToSRGB(t){return this.r=yo(t.r),this.g=yo(t.g),this.b=yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return pe.workingToColorSpace(bn.copy(this),t),Math.round(se(bn.r*255,0,255))*65536+Math.round(se(bn.g*255,0,255))*256+Math.round(se(bn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(bn.copy(this),e);let n=bn.r,i=bn.g,s=bn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Un){pe.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,i=bn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(_s),Ni.s===0&&(Ni.h=_s.h),_s.s===0&&(_s.h=Ni.h);let n=Aa(Ni.h,_s.h,e),i=Aa(Ni.s,_s.s,e),s=Aa(Ni.l,_s.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new ce;ce.NAMES=Cg;var bs=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tr,this.environmentIntensity=1,this.environmentRotation=new tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new k,mr=new k,df=new k,gr=new k,lo=new k,co=new k,vm=new k,pf=new k,mf=new k,gf=new k,_f=new Re,xf=new Re,vf=new Re,Na=class r{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ui.subVectors(t,e),i.cross(Ui);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ui.subVectors(i,e),mr.subVectors(n,e),df.subVectors(t,e);let o=Ui.dot(Ui),a=Ui.dot(mr),l=Ui.dot(df),c=mr.dot(mr),u=mr.dot(df),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,p=(o*u-a*l)*f;return s.set(1-h-p,p,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gr.x),l.addScaledVector(o,gr.y),l.addScaledVector(a,gr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return _f.setScalar(0),xf.setScalar(0),vf.setScalar(0),_f.fromBufferAttribute(t,e),xf.fromBufferAttribute(t,n),vf.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(_f,s.x),o.addScaledVector(xf,s.y),o.addScaledVector(vf,s.z),o}static isFrontFacing(t,e,n,i){return Ui.subVectors(n,e),mr.subVectors(t,e),Ui.cross(mr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Ui.cross(mr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;lo.subVectors(i,n),co.subVectors(s,n),pf.subVectors(t,n);let l=lo.dot(pf),c=co.dot(pf);if(l<=0&&c<=0)return e.copy(n);mf.subVectors(t,i);let u=lo.dot(mf),d=co.dot(mf);if(u>=0&&d<=u)return e.copy(i);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(lo,o);gf.subVectors(t,s);let h=lo.dot(gf),p=co.dot(gf);if(p>=0&&h<=p)return e.copy(s);let _=h*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(co,a);let m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return vm.subVectors(s,i),a=(d-u)/(d-u+(h-p)),e.copy(i).addScaledVector(vm,a);let x=1/(m+_+f);return o=_*x,a=f*x,e.copy(n).addScaledVector(lo,o).addScaledVector(co,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},er=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(s,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ic.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)),ic.applyMatrix4(t.matrixWorld),this.union(ic)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(va),rc.subVectors(this.max,va),uo.subVectors(t.a,va),ho.subVectors(t.b,va),fo.subVectors(t.c,va),!yf(Kx,uo,ho,fo,rc)))return!1;Hr.subVectors(ho,uo),Wr.subVectors(fo,ho),xs.subVectors(uo,fo);let e=[0,-Hr.z,Hr.y,0,-Wr.z,Wr.y,0,-xs.z,xs.y,Hr.z,0,-Hr.x,Wr.z,0,-Wr.x,xs.z,0,-xs.x,-Hr.y,Hr.x,0,-Wr.y,Wr.x,0,-xs.y,xs.x,0];return yf(e,uo,ho,fo,rc)?(sc.crossVectors(Hr,Wr),e=[sc.x,sc.y,sc.z],yf(e,uo,ho,fo,rc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_r),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_r=[new k,new k,new k,new k,new k,new k,new k,new k],Fi=new k,ic=new er,uo=new k,ho=new k,fo=new k,Hr=new k,Wr=new k,xs=new k,va=new k,rc=new k,sc=new k,vs=new k,Kx=[1,0,0,0,1,0,0,0,1];function yf(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){vs.fromArray(r,s);let a=i.x*Math.abs(vs.x)+i.y*Math.abs(vs.y)+i.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),u=n.dot(vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Qe=new k,oc=new At,Qx=0,oi=class extends Qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mg,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?pd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oc.fromBufferAttribute(this,e),oc.applyMatrix3(t),this.setXY(e,oc.x,oc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ag(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eg(t,this.array)}};var Co=class extends oi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ro=class extends oi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends oi{constructor(t,e,n){super(new Float32Array(t),e,n)}},jx=new er,ya=new k,Mf=new k,qr=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jx.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ya.subVectors(t,this.center);let e=ya.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ya,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ya.copy(t.center).add(Mf)),this.expandByPoint(ya.copy(t.center).sub(Mf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tv=0,yi=new be,Sf=new Tn,po=new k,si=new er,Ma=new er,Yi=new k,ac=new k,lc=new k,pn=class r extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bx(t)?Ro:Co)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ne().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,n){return yi.makeTranslation(t,e,n),this.applyMatrix4(yi),this}scale(t,e,n){return yi.makeScale(t,e,n),this.applyMatrix4(yi),this}lookAt(t){return Sf.lookAt(t),Sf.updateMatrix(),this.applyMatrix4(Sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];si.setFromBufferAttribute(s),this.morphTargetsRelative?(ac.addVectors(this.boundingBox.min,si.min),lc.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(ac),this.boundingBox.expandByPoint(lc)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ma.setFromBufferAttribute(a),this.morphTargetsRelative?(ac.addVectors(si.min,Ma.min),lc.addVectors(si.max,Ma.max),si.expandByPoint(ac),si.expandByPoint(lc)):(si.expandByPoint(Ma.min),si.expandByPoint(Ma.max))}si.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Yi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Yi));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Yi.fromBufferAttribute(a,c),l&&(po.fromBufferAttribute(t,c),Yi.add(po)),i=Math.max(i,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new k,l[P]=new k;let u=new k,d=new k,f=new k,h=new At,p=new At,_=new At,m=new k,x=new k;function y(P,E,U){c[P]=c[E]=c[U]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,E),f.fromBufferAttribute(n,U),h.fromBufferAttribute(s,P),p.fromBufferAttribute(s,E),_.fromBufferAttribute(s,U),d.sub(u),f.sub(u),p.sub(h),_.sub(h);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(N),x.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(N),a[P].add(m),a[E].add(m),a[U].add(m),l[P].add(x),l[E].add(x),l[U].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,E=b.length;P<E;++P){let U=b[P],N=U.start,D=U.count;for(let F=N,V=Math.min(t.count,N+D);F<V;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new k,A=new k,S=new k,g=new k;function M(P){S.fromBufferAttribute(i,P),g.copy(S);let E=a[P];v.copy(E),v.sub(S.multiplyScalar(S.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),A.crossVectors(g,E);let N=A.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,N)}for(let P=0,E=n.count;P<E;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new k,s=new k,o=new k,a=new k,l=new k,c=new k,u=new k,d=new k;if(t)for(let f=0,h=t.count;f<h;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yi.fromBufferAttribute(t,e),Yi.normalize(),t.setXYZ(e,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let x=0;x<u;x++)f[p++]=c[h++]}return new oi(f,u,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=t(f,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bf=new k,ev=new k,nv=new ne,Oi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=bf.subVectors(n,e).cross(ev.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(bf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nv.getNormalMatrix(t),i=this.coplanarPoint(bf).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},iv=0,yr=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=zo,this.side=Qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xf,this.blendDst=qf,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pc,this.stencilZFail=Pc,this.stencilZPass=Pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xr=new k,Tf=new k,cc=new k,uc=new k,Xc=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xr.copy(this.origin).addScaledVector(this.direction,e),xr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Tf.copy(t).add(e).multiplyScalar(.5),cc.copy(e).sub(t).normalize(),uc.copy(this.origin).sub(Tf);let s=t.distanceTo(e)*.5,o=-this.direction.dot(cc),a=uc.dot(this.direction),l=-uc.dot(cc),c=uc.lengthSq(),u=Math.abs(1-o*o),d,f,h,p;if(u>0)if(d=o*l-a,f=o*a-l,p=s*u,d>=0)if(f>=-p)if(f<=p){let _=1/u;d*=_,f*=_,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Tf).addScaledVector(cc,f),h}intersectSphere(t,e){if(t.radius<0)return null;xr.subVectors(t.center,this.origin);let n=xr.dot(this.direction),i=xr.dot(xr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,xr)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,f=t.y-o.y,h=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=n.x-o.x,y=n.y-o.y,b=n.z-o.z,v=Math.abs(l),A=Math.abs(c),S=Math.abs(u),g,M,P,E,U,N,D,F,V,q,z,H;if(v>=A&&v>=S?(P=l,N=d,V=p,H=x,l>=0?(g=c,M=u,E=f,U=h,D=_,F=m,q=y,z=b):(g=u,M=c,E=h,U=f,D=m,F=_,q=b,z=y)):A>=S?(P=c,N=f,V=_,H=y,c>=0?(g=u,M=l,E=h,U=d,D=m,F=p,q=b,z=x):(g=l,M=u,E=d,U=h,D=p,F=m,q=x,z=b)):(P=u,N=h,V=m,H=b,u>=0?(g=l,M=c,E=d,U=f,D=p,F=_,q=x,z=y):(g=c,M=l,E=f,U=d,D=_,F=p,q=y,z=x)),P===0)return null;let O=g/P,R=M/P,K=1/P,lt=E-O*N,Lt=U-R*N,Y=D-O*V,ft=F-R*V,pt=q-O*H,Ct=z-R*H,mt=pt*ft-Ct*Y,It=lt*Ct-Lt*pt,ie=Y*Lt-ft*lt;if(i){if(mt<0||It<0||ie<0)return null}else if((mt<0||It<0||ie<0)&&(mt>0||It>0||ie>0))return null;let Ot=mt+It+ie;if(Ot===0)return null;let Wt=K*(mt*N+It*V+ie*H);return(Ot>0?Wt<0:Wt>0)?null:this.at(Wt/Ot,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Po=class extends yr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ym=new be,ys=new Xc,hc=new qr,Mm=new k,fc=new k,dc=new k,pc=new k,Sm=new k,bm=new k,Tm=new k,mc=new At,gc=new At,_c=new At,wf=new Re,xc=new Re,wm=new k,vc=new k,Te=class extends Tn{constructor(t=new pn,e=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){xc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(wf.fromBufferAttribute(o[c],e),a?xc.addScaledVector(wf,d):xc.addScaledVector(wf.sub(n),d))}n.add(xc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(s),ys.copy(t.ray).recast(t.near),!(hc.containsPoint(ys.origin)===!1&&(ys.intersectSphere(hc,Mm)===null||ys.origin.distanceToSquared(Mm)>(t.far-t.near)**2))&&(ym.copy(s).invert(),ys.copy(t.ray).applyMatrix4(ym),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,A=b;v<A;v+=3){let S=a.getX(v),g=a.getX(v+1),M=a.getX(v+2);i=yc(this,x,t,n,c,u,d,S,g,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=p,x=_;m<x;m+=3){let y=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);i=yc(this,o,t,n,c,u,d,y,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,A=b;v<A;v+=3){let S=v,g=v+1,M=v+2;i=yc(this,x,t,n,c,u,d,S,g,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=p,x=_;m<x;m+=3){let y=m,b=m+1,v=m+2;i=yc(this,o,t,n,c,u,d,y,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function rv(r,t,e,n,i,s,o,a){let l;if(t.side===mn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Qr,a),l===null)return null;vc.copy(a),vc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(vc);return c<e.near||c>e.far?null:{distance:c,point:vc.clone(),object:r}}function yc(r,t,e,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,fc),r.getVertexAttribute("position",l,dc),r.getVertexAttribute("position",c,pc);let u=rv(r,t,e,n,fc,dc,pc,wm);if(u){let d=new k;Na.getBarycoord(wm,fc,dc,pc,d),i&&(r.getVertexAttribute("uv",a,mc),r.getVertexAttribute("uv",l,gc),r.getVertexAttribute("uv",c,_c),u.uv=new At().addScaledVector(mc,d.x).addScaledVector(gc,d.y).addScaledVector(_c,d.z)),s&&(r.getVertexAttribute("uv1",a,mc),r.getVertexAttribute("uv1",l,gc),r.getVertexAttribute("uv1",c,_c),u.uv1=new At().addScaledVector(mc,d.x).addScaledVector(gc,d.y).addScaledVector(_c,d.z)),o&&(r.getVertexAttribute("normal",a,Sm),r.getVertexAttribute("normal",l,bm),r.getVertexAttribute("normal",c,Tm),u.normal=new k().addScaledVector(Sm,d.x).addScaledVector(bm,d.y).addScaledVector(Tm,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Na.getNormal(fc,dc,pc,f.normal),u.face=f,u.barycoord=d}return u}var Ua=class extends On{constructor(t=null,e=1,n=1,i,s,o,a,l,c=ze,u=ze,d,f){super(null,o,a,l,c,u,i,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Io=class extends oi{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mo=new be,Am=new be,Mc=[],Em=new er,sv=new be,Sa=new Te,ba=new qr,Fa=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new er),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mo),Em.copy(t.boundingBox).applyMatrix4(mo),this.boundingBox.union(Em)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mo),ba.copy(t.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,mo),Am.multiplyMatrices(n,mo),Sa.matrixWorld=Am,Sa.raycast(t,Mc);for(let o=0,a=Mc.length;o<a;o++){let l=Mc[o];l.instanceId=s,l.object=this,e.push(l)}Mc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ua(new Float32Array(i*this.count),i,this.count,xu,Bn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new qr,ov=new At(.5,.5),Sc=new k,Yr=class{constructor(t=new Oi,e=new Oi,n=new Oi,i=new Oi,s=new Oi,o=new Oi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],p=s[8],_=s[9],m=s[10],x=s[11],y=s[12],b=s[13],v=s[14],A=s[15];if(i[0].setComponents(c-o,h-u,x-p,A-y).normalize(),i[1].setComponents(c+o,h+u,x+p,A+y).normalize(),i[2].setComponents(c+a,h+d,x+_,A+b).normalize(),i[3].setComponents(c-a,h-d,x-_,A-b).normalize(),n)i[4].setComponents(l,f,m,v).normalize(),i[5].setComponents(c-l,h-f,x-m,A-v).normalize();else if(i[4].setComponents(c-l,h-f,x-m,A-v).normalize(),e===Mi)i[5].setComponents(c+l,h+f,x+m,A+v).normalize();else if(e===So)i[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=ov.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Sc.x=i.normal.x>0?t.max.x:t.min.x,Sc.y=i.normal.y>0?t.max.y:t.min.y,Sc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cm=new be,qc=class r{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Cm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Yr),n[i].setFromProjectionMatrix(Cm,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Yr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Oa=class extends On{constructor(t=[],e=Tr,n,i,s,o,a,l,c,u){super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Mr=class extends On{constructor(t,e,n=ki,i,s,o,a=ze,l=ze,c,u=Ki,d=1){if(u!==Ki&&u!==ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ba=class extends Mr{constructor(t,e=ki,n=Tr,i,s,o=ze,a=ze,l,c=Ki){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},za=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},li=class r extends pn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(d,2));function p(_,m,x,y,b,v,A,S,g,M,P){let E=v/g,U=A/M,N=v/2,D=A/2,F=S/2,V=g+1,q=M+1,z=0,H=0,O=new k;for(let R=0;R<q;R++){let K=R*U-D;for(let lt=0;lt<V;lt++){let Lt=lt*E-N;O[_]=Lt*y,O[m]=K*b,O[x]=F,c.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[x]=S>0?1:-1,u.push(O.x,O.y,O.z),d.push(lt/g),d.push(1-R/M),z+=1}}for(let R=0;R<M;R++)for(let K=0;K<g;K++){let lt=f+K+V*R,Lt=f+K+V*(R+1),Y=f+(K+1)+V*(R+1),ft=f+(K+1)+V*R;l.push(lt,Lt,ft),l.push(Lt,Y,ft),H+=6}a.addGroup(h,H,P),h+=H,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sr=class r extends pn{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],d=[],f=[],h=[],p=0,_=[],m=n/2,x=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(h,2));function y(){let v=new k,A=new k,S=0,g=(e-t)/n;for(let M=0;M<=s;M++){let P=[],E=M/s,U=E*(e-t)+t;for(let N=0;N<=i;N++){let D=N/i,F=D*l+a,V=Math.sin(F),q=Math.cos(F);A.x=U*V,A.y=-E*n+m,A.z=U*q,d.push(A.x,A.y,A.z),v.set(V,g,q).normalize(),f.push(v.x,v.y,v.z),h.push(D,1-E),P.push(p++)}_.push(P)}for(let M=0;M<i;M++)for(let P=0;P<s;P++){let E=_[P][M],U=_[P+1][M],N=_[P+1][M+1],D=_[P][M+1];(t>0||P!==0)&&(u.push(E,U,D),S+=3),(e>0||P!==s-1)&&(u.push(U,N,D),S+=3)}c.addGroup(x,S,0),x+=S}function b(v){let A=p,S=new At,g=new k,M=0,P=v===!0?t:e,E=v===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,m*E,0),f.push(0,E,0),h.push(.5,.5),p++;let U=p;for(let N=0;N<=i;N++){let F=N/i*l+a,V=Math.cos(F),q=Math.sin(F);g.x=P*q,g.y=m*E,g.z=P*V,d.push(g.x,g.y,g.z),f.push(0,E,0),S.x=V*.5+.5,S.y=q*.5*E+.5,h.push(S.x,S.y),p++}for(let N=0;N<i;N++){let D=A+N,F=U+N;v===!0?u.push(F,F+1,D):u.push(F+1,F,D),M+=3}c.addGroup(x,M,v===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=class r extends Sr{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],f=n[i+1]-u,h=(o-u)/f;return(i+h)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new At:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,i=[],s=[],o=[],a=new k,l=new be;for(let h=0;h<=t;h++){let p=h/t;i[h]=this.getTangentAt(p,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(se(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(i[h],s[h])}if(e===!0){let h=Math.acos(se(s[0].dot(s[t]),-1,1));h/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],h*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lo=class extends ci{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new At){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yc=class extends Lo{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,i(o,a,f,h)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Rm=new k,Pm=new k,Af=new md,Ef=new md,Cf=new md,Ts=class extends ci{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(Pm.subVectors(i[0],i[1]).add(i[0]),c=Pm);let d=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Rm.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Rm),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Af.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,_,m),Ef.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,_,m),Cf.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Af.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Ef.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Cf.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Af.calc(l),Ef.calc(l),Cf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Im(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function av(r,t){let e=1-r;return e*e*t}function lv(r,t){return 2*(1-r)*r*t}function cv(r,t){return r*r*t}function Ea(r,t,e,n){return av(r,t)+lv(r,e)+cv(r,n)}function uv(r,t){let e=1-r;return e*e*e*t}function hv(r,t){let e=1-r;return 3*e*e*r*t}function fv(r,t){return 3*(1-r)*r*r*t}function dv(r,t){return r*r*r*t}function Ca(r,t,e,n,i){return uv(r,t)+hv(r,e)+fv(r,n)+dv(r,i)}var Ga=class extends ci{constructor(t=new At,e=new At,n=new At,i=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new At){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ca(t,i.x,s.x,o.x,a.x),Ca(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zc=class extends ci{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ca(t,i.x,s.x,o.x,a.x),Ca(t,i.y,s.y,o.y,a.y),Ca(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends ci{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends ci{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends ci{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ea(t,i.x,s.x,o.x),Ea(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends ci{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ea(t,i.x,s.x,o.x),Ea(t,i.y,s.y,o.y),Ea(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ws=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Im(a,l.x,c.x,u.x,d.x),Im(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new At().fromArray(i))}return this}},$c=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:Ts,CubicBezierCurve:Ga,CubicBezierCurve3:Zc,EllipseCurve:Lo,LineCurve:Va,LineCurve3:Jc,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:Wa,SplineCurve:ws}),Kc=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $c[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new $c[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},As=class extends Kc{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Va(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Ha(this.currentPoint.clone(),new At(t,e),new At(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Ga(this.currentPoint.clone(),new At(t,e),new At(n,i),new At(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ws(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new Lo(t,e,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},br=class extends As{constructor(t){super(t),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new As().fromJSON(i))}return this}};function pv(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Rg(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=vv(r,t,s,e)),r.length>80*e){a=r[0],l=r[1];let u=a,d=l;for(let f=e;f<i;f+=e){let h=r[f],p=r[f+1];h<a&&(a=h),p<l&&(l=p),h>u&&(u=h),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Xa(s,o,e,a,l,c,0),o}function Rg(r,t,e,n,i){let s;if(i===Pv(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=Lm(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Lm(o/n|0,r[o],r[o+1],s);return s&&Do(s,s.next)&&(Ya(s),s=s.next),s}function Es(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Do(e,e.next)||Be(e.prev,e,e.next)===0)){if(Ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xa(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Tv(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?gv(r,n,i,s):mv(r)){t.push(l.i,r.i,c.i),Ya(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=_v(Es(r),t),Xa(r,t,e,n,i,s,2)):o===2&&xv(r,t,e,n,i,s):Xa(Es(r),t,e,n,i,s,1);break}}}function mv(r){let t=r.prev,e=r,n=r.next;if(Be(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,s,o),d=Math.min(a,l,c),f=Math.max(i,s,o),h=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&Ta(i,a,s,l,o,c,p.x,p.y)&&Be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gv(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Be(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,d=s.y,f=o.y,h=Math.min(a,l,c),p=Math.min(u,d,f),_=Math.max(a,l,c),m=Math.max(u,d,f),x=Nf(h,p,t,e,n),y=Nf(_,m,t,e,n),b=r.prevZ,v=r.nextZ;for(;b&&b.z>=x&&v&&v.z<=y;){if(b.x>=h&&b.x<=_&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&Ta(a,u,l,d,c,f,b.x,b.y)&&Be(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=h&&v.x<=_&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Ta(a,u,l,d,c,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=x;){if(b.x>=h&&b.x<=_&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&Ta(a,u,l,d,c,f,b.x,b.y)&&Be(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=h&&v.x<=_&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Ta(a,u,l,d,c,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function _v(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Do(n,i)&&Ig(n,e,e.next,i)&&qa(n,i)&&qa(i,n)&&(t.push(n.i,e.i,i.i),Ya(e),Ya(e.next),e=r=i),e=e.next}while(e!==r);return Es(e)}function xv(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ev(o,a)){let l=Lg(o,a);o=Es(o,o.next),l=Es(l,l.next),Xa(o,t,e,n,i,s,0),Xa(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function vv(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Rg(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Av(c))}i.sort(yv);for(let s=0;s<i.length;s++)e=Mv(i[s],e);return e}function yv(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Mv(r,t){let e=Sv(r,t);if(!e)return t;let n=Lg(e,r);return Es(n,n.next),Es(e,e.next)}function Sv(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(Do(r,e))return e;do{if(Do(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Pg(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);qa(e,r)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&bv(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function bv(r,t){return Be(r.prev,r,t.prev)<0&&Be(t.next,r,r.next)<0}function Tv(r,t,e,n){let i=r;do i.z===0&&(i.z=Nf(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,wv(i)}function wv(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function Nf(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Av(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Pg(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Ta(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&Pg(r,t,e,n,i,s,o,a)}function Ev(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Cv(r,t)&&(qa(r,t)&&qa(t,r)&&Rv(r,t)&&(Be(r.prev,r,t.prev)||Be(r,t.prev,t))||Do(r,t)&&Be(r.prev,r,r.next)>0&&Be(t.prev,t,t.next)>0)}function Be(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Do(r,t){return r.x===t.x&&r.y===t.y}function Ig(r,t,e,n){let i=Tc(Be(r,t,e)),s=Tc(Be(r,t,n)),o=Tc(Be(e,n,r)),a=Tc(Be(e,n,t));return!!(i!==s&&o!==a||i===0&&bc(r,e,t)||s===0&&bc(r,n,t)||o===0&&bc(e,r,n)||a===0&&bc(e,t,n))}function bc(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Tc(r){return r>0?1:r<0?-1:0}function Cv(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Ig(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function qa(r,t){return Be(r.prev,r,r.next)<0?Be(r,t,r.next)>=0&&Be(r,r.prev,t)>=0:Be(r,t,r.prev)<0||Be(r,r.next,t)<0}function Rv(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Lg(r,t){let e=Uf(r.i,r.x,r.y),n=Uf(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Lm(r,t,e,n){let i=Uf(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ya(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Uf(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pv(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Ff=class{static triangulate(t,e,n=2){return pv(t,e,n)}},Ss=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Dm(t),Nm(n,t);let o=t.length;e.forEach(Dm);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Nm(n,e[l]);let a=Ff.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Dm(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Nm(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Za=class r extends pn{constructor(t=new br([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Me(i,3)),this.setAttribute("uv",new Me(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Iv,b,v=!1,A,S,g,M;if(x){b=x.getSpacedPoints(u),v=!0,f=!1;let j=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(u,j),S=new k,g=new k,M=new k}f||(m=0,h=0,p=0,_=0);let P=a.extractPoints(c),E=P.shape,U=P.holes;!Ss.isClockWise(E)&&(E=E.reverse());for(let j=0,gt=U.length;j<gt;j++){let ut=U[j];Ss.isClockWise(ut)&&(U[j]=ut.reverse())}function D(j){let ut=10000000000000001e-36,G=j[0];for(let vt=1;vt<=j.length;vt++){let Jt=vt%j.length,Gt=j[Jt],Xt=Gt.x-G.x,jt=Gt.y-G.y,Q=Xt*Xt+jt*jt,I=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(G.x),Math.abs(G.y)),wt=ut*I*I;if(Q<=wt){j.splice(Jt,1),vt--;continue}G=Gt}}D(E),U.forEach(D);let F=U.length,V=E;for(let j=0;j<F;j++){let gt=U[j];E=E.concat(gt)}function q(j,gt,ut){return gt||Kt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(gt,ut)}let z=E.length;function H(j,gt,ut){let G,vt,Jt,Gt=j.x-gt.x,Xt=j.y-gt.y,jt=ut.x-j.x,Q=ut.y-j.y,I=Gt*Gt+Xt*Xt,wt=Gt*Q-Xt*jt;if(Math.abs(wt)>Number.EPSILON){let Tt=Math.sqrt(I),Et=Math.sqrt(jt*jt+Q*Q),st=gt.x-Xt/Tt,kt=gt.y+Gt/Tt,St=ut.x-Q/Et,Vt=ut.y+jt/Et,C=((St-st)*Q-(Vt-kt)*jt)/(Gt*Q-Xt*jt);G=st+Gt*C-j.x,vt=kt+Xt*C-j.y;let T=G*G+vt*vt;if(T<=2)return new At(G,vt);Jt=Math.sqrt(T/2)}else{let Tt=!1;Gt>Number.EPSILON?jt>Number.EPSILON&&(Tt=!0):Gt<-Number.EPSILON?jt<-Number.EPSILON&&(Tt=!0):Math.sign(Xt)===Math.sign(Q)&&(Tt=!0),Tt?(G=-Xt,vt=Gt,Jt=Math.sqrt(I)):(G=Gt,vt=Xt,Jt=Math.sqrt(I/2))}return new At(G/Jt,vt/Jt)}let O=[];for(let j=0,gt=V.length,ut=gt-1,G=j+1;j<gt;j++,ut++,G++)ut===gt&&(ut=0),G===gt&&(G=0),O[j]=H(V[j],V[ut],V[G]);let R=[],K,lt=O.concat();for(let j=0,gt=F;j<gt;j++){let ut=U[j];K=[];for(let G=0,vt=ut.length,Jt=vt-1,Gt=G+1;G<vt;G++,Jt++,Gt++)Jt===vt&&(Jt=0),Gt===vt&&(Gt=0),K[G]=H(ut[G],ut[Jt],ut[Gt]);R.push(K),lt=lt.concat(K)}let Lt;if(m===0)Lt=Ss.triangulateShape(V,U);else{let j=[],gt=[];for(let ut=0;ut<m;ut++){let G=ut/m,vt=h*Math.cos(G*Math.PI/2),Jt=p*Math.sin(G*Math.PI/2)+_;for(let Gt=0,Xt=V.length;Gt<Xt;Gt++){let jt=q(V[Gt],O[Gt],Jt);It(jt.x,jt.y,-vt),G===0&&j.push(jt)}for(let Gt=0,Xt=F;Gt<Xt;Gt++){let jt=U[Gt];K=R[Gt];let Q=[];for(let I=0,wt=jt.length;I<wt;I++){let Tt=q(jt[I],K[I],Jt);It(Tt.x,Tt.y,-vt),G===0&&Q.push(Tt)}G===0&&gt.push(Q)}}Lt=Ss.triangulateShape(j,gt)}let Y=Lt.length,ft=p+_;for(let j=0;j<z;j++){let gt=f?q(E[j],lt[j],ft):E[j];v?(g.copy(A.normals[0]).multiplyScalar(gt.x),S.copy(A.binormals[0]).multiplyScalar(gt.y),M.copy(b[0]).add(g).add(S),It(M.x,M.y,M.z)):It(gt.x,gt.y,0)}for(let j=1;j<=u;j++)for(let gt=0;gt<z;gt++){let ut=f?q(E[gt],lt[gt],ft):E[gt];v?(g.copy(A.normals[j]).multiplyScalar(ut.x),S.copy(A.binormals[j]).multiplyScalar(ut.y),M.copy(b[j]).add(g).add(S),It(M.x,M.y,M.z)):It(ut.x,ut.y,d/u*j)}for(let j=m-1;j>=0;j--){let gt=j/m,ut=h*Math.cos(gt*Math.PI/2),G=p*Math.sin(gt*Math.PI/2)+_;for(let vt=0,Jt=V.length;vt<Jt;vt++){let Gt=q(V[vt],O[vt],G);It(Gt.x,Gt.y,d+ut)}for(let vt=0,Jt=U.length;vt<Jt;vt++){let Gt=U[vt];K=R[vt];for(let Xt=0,jt=Gt.length;Xt<jt;Xt++){let Q=q(Gt[Xt],K[Xt],G);v?It(Q.x,Q.y+b[u-1].y,b[u-1].x+ut):It(Q.x,Q.y,d+ut)}}}pt(),Ct();function pt(){let j=i.length/3;if(f){let gt=0,ut=z*gt;for(let G=0;G<Y;G++){let vt=Lt[G];ie(vt[2]+ut,vt[1]+ut,vt[0]+ut)}gt=u+m*2,ut=z*gt;for(let G=0;G<Y;G++){let vt=Lt[G];ie(vt[0]+ut,vt[1]+ut,vt[2]+ut)}}else{for(let gt=0;gt<Y;gt++){let ut=Lt[gt];ie(ut[2],ut[1],ut[0])}for(let gt=0;gt<Y;gt++){let ut=Lt[gt];ie(ut[0]+z*u,ut[1]+z*u,ut[2]+z*u)}}n.addGroup(j,i.length/3-j,0)}function Ct(){let j=i.length/3,gt=0;mt(V,gt),gt+=V.length;for(let ut=0,G=U.length;ut<G;ut++){let vt=U[ut];mt(vt,gt),gt+=vt.length}n.addGroup(j,i.length/3-j,1)}function mt(j,gt){let ut=j.length;for(;--ut>=0;){let G=ut,vt=ut-1;vt<0&&(vt=j.length-1);for(let Jt=0,Gt=u+m*2;Jt<Gt;Jt++){let Xt=z*Jt,jt=z*(Jt+1),Q=gt+G+Xt,I=gt+vt+Xt,wt=gt+vt+jt,Tt=gt+G+jt;Ot(Q,I,wt,Tt)}}}function It(j,gt,ut){l.push(j),l.push(gt),l.push(ut)}function ie(j,gt,ut){Wt(j),Wt(gt),Wt(ut);let G=i.length/3,vt=y.generateTopUV(n,i,G-3,G-2,G-1);Bt(vt[0]),Bt(vt[1]),Bt(vt[2])}function Ot(j,gt,ut,G){Wt(j),Wt(gt),Wt(G),Wt(gt),Wt(ut),Wt(G);let vt=i.length/3,Jt=y.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);Bt(Jt[0]),Bt(Jt[1]),Bt(Jt[3]),Bt(Jt[1]),Bt(Jt[2]),Bt(Jt[3])}function Wt(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function Bt(j){s.push(j.x),s.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lv(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new $c[i.type]().fromJSON(i)),new r(n,t.options)}},Iv={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new At(s,o),new At(a,l),new At(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[i*3],h=t[i*3+1],p=t[i*3+2],_=t[s*3],m=t[s*3+1],x=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new At(o,1-l),new At(c,1-d),new At(f,1-p),new At(_,1-x)]:[new At(a,1-l),new At(u,1-d),new At(h,1-p),new At(m,1-x)]}};function Lv(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ja=class r extends pn{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=se(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,d=new k,f=new At,h=new k,p=new k,_=new k,m=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,h.x=x*1,h.y=-m,h.z=x*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,h.x=x*1,h.y=-m,h.z=x*0,p.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(p)}for(let y=0;y<=e;y++){let b=n+y*u*i,v=Math.sin(b),A=Math.cos(b);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*v,d.y=t[S].y,d.z=t[S].x*A,o.push(d.x,d.y,d.z),f.x=y/e,f.y=S/(t.length-1),a.push(f.x,f.y);let g=l[3*S+0]*v,M=l[3*S+1],P=l[3*S+0]*A;c.push(g,M,P)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let v=b+y*t.length,A=v,S=v+t.length,g=v+t.length+1,M=v+1;s.push(A,S,M),s.push(g,M,S)}this.setIndex(s),this.setAttribute("position",new Me(o,3)),this.setAttribute("uv",new Me(a,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Bi=class r extends pn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,f=e/l,h=[],p=[],_=[],m=[];for(let x=0;x<u;x++){let y=x*f-o;for(let b=0;b<c;b++){let v=b*d-s;p.push(v,-y,0),_.push(0,0,1),m.push(b/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let b=y+c*x,v=y+c*(x+1),A=y+1+c*(x+1),S=y+1+c*x;h.push(b,v,S),h.push(v,A,S)}this.setIndex(h),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zr=class r extends pn{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],f=new k,h=new k,p=new k;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let x=0;x<=i;x++){let y=x/i*s;h.x=(t+e*Math.cos(m))*Math.cos(y),h.y=(t+e*Math.cos(m))*Math.sin(y),h.z=e*Math.sin(m),c.push(h.x,h.y,h.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(x/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let x=(i+1)*_+m-1,y=(i+1)*(_-1)+m-1,b=(i+1)*(_-1)+m,v=(i+1)*_+m;l.push(x,y,v),l.push(y,b,v)}this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var $a=class r extends pn{constructor(t=new Wa(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new At,u=new k,d=[],f=[],h=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(h,2));function _(){for(let b=0;b<e;b++)m(b);m(s===!1?e:0),y(),x()}function m(b){u=t.getPointAt(b/e,u);let v=o.normals[b],A=o.binormals[b];for(let S=0;S<=i;S++){let g=S/i*Math.PI*2,M=Math.sin(g),P=-Math.cos(g);l.x=P*v.x+M*A.x,l.y=P*v.y+M*A.y,l.z=P*v.z+M*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function x(){for(let b=1;b<=e;b++)for(let v=1;v<=i;v++){let A=(i+1)*(b-1)+(v-1),S=(i+1)*b+(v-1),g=(i+1)*b+v,M=(i+1)*(b-1)+v;p.push(A,S,M),p.push(S,g,M)}}function y(){for(let b=0;b<=e;b++)for(let v=0;v<=i;v++)c.x=b/e,c.y=v/i,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new $c[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Us(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(Um(i))i.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Um(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function wn(r){let t={};for(let e=0;e<r.length;e++){let n=Us(r[e]);for(let i in n)t[i]=n[i]}return t}function Um(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Dv(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function gd(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Dg={clone:Us,merge:wn},Nv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends yr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nv,this.fragmentShader=Uv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=Dv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ce().setHex(i.value);break;case"v2":this.uniforms[n].value=new At().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(i.value);break;case"m4":this.uniforms[n].value=new be().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qc=class extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zi=class extends yr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ka=class extends yr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.combine=du,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},jc=class extends yr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tu=class extends yr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function go(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function wc(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Jr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eu=class extends Jr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:If,endingEnd:If}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lf:s=t,a=2*e-n;break;case Df:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lf:o=t,l=2*n-e;break;case Df:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,x=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,b=(-1-h)*m+(1.5+h)*_+.5*p,v=h*m-h*_;for(let A=0;A!==a;++A)s[A]=x*o[u+A]+y*o[c+A]+b*o[l+A]+v*o[d+A];return s}},nu=class extends Jr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},iu=class extends Jr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ru=class extends Jr{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(i-e),_=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*_+o[l+m]*p;return s}let f=a*2,h=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],x=h*f+p*2,y=d[x],b=d[x+1],v=t*f+p*2,A=u[v],S=u[v+1],g=Ov(n,e,y,A,i);s[p]=Ng(g,_,b,S,m)}return s}};function Ng(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function Fv(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function Ov(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=Ng(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=Fv(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ui=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=go(e,this.TimeBufferType),this.values=go(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:go(t.times,Array),values:go(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),wc(t.settings)&&(n.settings={inTangents:go(t.settings.inTangents,Array),outTangents:go(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ru(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case Gc:e=this.InterpolantFactoryMethodLinear;break;case Rc:e=this.InterpolantFactoryMethodSmooth;break;case Pf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return Rc;case this.InterpolantFactoryMethodBezier:return Pf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;wc(this.settings)&&(Fm(this.settings.inTangents,t),Fm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;wc(this.settings)&&(Om(this.settings.inTangents,t),Om(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&wx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Rc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,f=d-n,h=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[f+p]||_!==e[h+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let h=0;h!==n;++h)e[f+h]=e[d+h]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,wc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Fm(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function Om(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Gc;var $r=class extends ui{constructor(t,e,n){super(t,e,n)}};$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Ra;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}};su.prototype.ValueTypeName="color";var ou=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}};ou.prototype.ValueTypeName="number";var au=class extends Jr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)ji.slerpFlat(s,0,o,c-a,o,c,l);return s}},Qa=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new au(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends ui{constructor(t,e,n){super(t,e,n)}};Kr.prototype.ValueTypeName="string";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=Ra;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}};lu.prototype.ValueTypeName="vector";var Ic={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(Bm(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!Bm(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Bm(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var cu=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ug=new cu,No=class{constructor(t){this.manager=t!==void 0?t:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=new WeakMap,uu=class extends No{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Ic.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let d=_o.get(o);d===void 0&&(d=[],_o.set(o,d)),d.push({onLoad:e,onError:i})}return o}let a=bo("img");function l(){u(),e&&e(this);let d=_o.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}_o.delete(this),s.manager.itemEnd(t)}function c(d){u(),i&&i(d),Ic.remove(`image:${t}`);let f=_o.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onError&&p.onError(d)}_o.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ic.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ja=class extends No{constructor(t){super(t)}load(t,e,n,i){let s=new On,o=new uu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Uo=class extends Tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},tl=class extends Uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rf=new be,zm=new k,km=new k,el=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zm.setFromMatrixPosition(t.matrixWorld),e.position.copy(zm),km.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(km),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Rf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rf,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===So||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Rf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ac=new k,Ec=new ji,Zi=new k,nl=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ac,Ec,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Ec,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ac,Ec,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Ec,Zi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Xr=new k,Gm=new At,Vm=new At,Yn=class extends nl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z)}getViewSize(t,e){return this.getViewBounds(t,Gm,Vm),e.subVectors(Vm,Gm)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Of=class extends el{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}},il=class extends Uo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Of}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Cs=class extends nl{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bf=class extends el{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fo=class extends Uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Bf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xo=-90,vo=1,Oo=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Yn(xo,vo,t,e);i.layers=this.layers,this.add(i);let s=new Yn(xo,vo,t,e);s.layers=this.layers,this.add(s);let o=new Yn(xo,vo,t,e);o.layers=this.layers,this.add(o);let a=new Yn(xo,vo,t,e);a.layers=this.layers,this.add(a);let l=new Yn(xo,vo,t,e);l.layers=this.layers,this.add(l);let c=new Yn(xo,vo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hu=class extends Yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _d="\\[\\]\\.:\\/",Bv=new RegExp("["+_d+"]","g"),xd="[^"+_d+"]",zv="[^"+_d.replace("\\.","")+"]",kv=/((?:WC+[\/:])*)/.source.replace("WC",xd),Gv=/(WCOD+)?/.source.replace("WCOD",zv),Vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),Hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),Wv=new RegExp("^"+kv+Gv+Vv+Hv+"$"),Xv=["material","materials","bones","map"],Cc=["__proto__","constructor","prototype"],zf=class{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bv,"")}static parseTrackName(t){let e=Wv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Xv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cc.includes(n)||Cc.includes(e.objectIndex)||Cc.includes(i)||Cc.includes(s)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=zf;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tA=new Float32Array(1);var Td=class Td{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};Td.prototype.isMatrix2=!0;var kf=Td;function vd(r,t,e,n){let i=qv(n);switch(e){case od:return r*t;case xu:return r*t/i.components*i.byteLength;case vu:return r*t/i.components*i.byteLength;case ts:return r*t*2/i.components*i.byteLength;case yu:return r*t*2/i.components*i.byteLength;case ad:return r*t*3/i.components*i.byteLength;case Vi:return r*t*4/i.components*i.byteLength;case Mu:return r*t*4/i.components*i.byteLength;case ol:case al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ll:case cl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case bu:case wu:return Math.max(r,16)*Math.max(t,8)/4;case Su:case Tu:return Math.max(r,8)*Math.max(t,8)/2;case Au:case Eu:case Ru:case Pu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Cu:case ul:case Iu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Lu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Du:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Nu:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Fu:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ou:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case zu:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ku:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Gu:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Vu:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Hu:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Wu:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Xu:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case qu:case Yu:case Zu:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ju:case $u:return Math.ceil(r/4)*Math.ceil(t/4)*8;case hl:case Ku:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qv(r){switch(r){case Jn:case nd:return{byteLength:1,components:1};case ko:case id:case Gi:return{byteLength:2,components:1};case gu:case _u:return{byteLength:2,components:4};case ki:case mu:case Bn:return{byteLength:4,components:1};case rd:case sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function i0(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function jv(r){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,f=u.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=r.HALF_FLOAT;else if(u instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=r.SHORT;else if(u instanceof Uint32Array)p=r.UNSIGNED_INT;else if(u instanceof Int32Array)p=r.INT;else if(u instanceof Int8Array)p=r.BYTE;else if(u instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let d=c.array,f=c.updateRanges;if(r.bindBuffer(u,l),f.length===0)r.bufferSubData(u,0,d);else{f.sort(i);let h=0;for(let p=1;p<f.length;p++){let _=f[h],m=f[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++h,f[h]=m)}f.length=h+1;for(let p=0,_=f.length;p<_;p++){let m=f[p];r.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var ty=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ey=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ny=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ry=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,oy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ay=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ly=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,cy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,py=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,My=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,by=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ty=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,wy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ay=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ey=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",Py=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ny=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Oy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,By=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ky=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Xy=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,qy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$y=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ky=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Qy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,nM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_M=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,SM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,EM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,RM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,UM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,FM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,OM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,BM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,GM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,HM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,YM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ZM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,JM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,KM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,QM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,oS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,aS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,cS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_S=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,MS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,TS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ES=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,CS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,PS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,IS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,LS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:ty,alphahash_pars_fragment:ey,alphamap_fragment:ny,alphamap_pars_fragment:iy,alphatest_fragment:ry,alphatest_pars_fragment:sy,aomap_fragment:oy,aomap_pars_fragment:ay,batching_pars_vertex:ly,batching_vertex:cy,begin_vertex:uy,beginnormal_vertex:hy,bsdfs:fy,iridescence_fragment:dy,bumpmap_pars_fragment:py,clipping_planes_fragment:my,clipping_planes_pars_fragment:gy,clipping_planes_pars_vertex:_y,clipping_planes_vertex:xy,color_fragment:vy,color_pars_fragment:yy,color_pars_vertex:My,color_vertex:Sy,common:by,defaultnormal_vertex:Ty,displacementmap_pars_vertex:wy,displacementmap_vertex:Ay,emissivemap_fragment:Ey,emissivemap_pars_fragment:Cy,colorspace_fragment:Ry,colorspace_pars_fragment:Py,envmap_fragment:Iy,envmap_common_pars_fragment:Ly,envmap_pars_fragment:Dy,envmap_pars_vertex:Ny,envmap_physical_pars_fragment:Xy,envmap_vertex:Uy,fog_vertex:Fy,fog_pars_vertex:Oy,fog_fragment:By,fog_pars_fragment:zy,gradientmap_pars_fragment:ky,lightmap_pars_fragment:Gy,lights_lambert_fragment:Vy,lights_lambert_pars_fragment:Hy,lights_pars_begin:Wy,lights_toon_fragment:qy,lights_toon_pars_fragment:Yy,lights_phong_fragment:Zy,lights_phong_pars_fragment:Jy,lights_physical_fragment:$y,lights_physical_pars_fragment:Ky,lights_fragment_begin:Qy,lights_fragment_maps:jy,lights_fragment_end:tM,lightprobes_pars_fragment:eM,logdepthbuf_fragment:nM,logdepthbuf_pars_fragment:iM,logdepthbuf_pars_vertex:rM,logdepthbuf_vertex:sM,map_fragment:oM,map_pars_fragment:aM,map_particle_fragment:lM,map_particle_pars_fragment:cM,metalnessmap_fragment:uM,metalnessmap_pars_fragment:hM,morphinstance_vertex:fM,morphcolor_vertex:dM,morphnormal_vertex:pM,morphtarget_pars_vertex:mM,morphtarget_vertex:gM,normal_fragment_begin:_M,normal_fragment_maps:xM,normal_pars_fragment:vM,normal_pars_vertex:yM,normal_vertex:MM,normalmap_pars_fragment:SM,clearcoat_normal_fragment_begin:bM,clearcoat_normal_fragment_maps:TM,clearcoat_pars_fragment:wM,iridescence_pars_fragment:AM,opaque_fragment:EM,packing:CM,premultiplied_alpha_fragment:RM,project_vertex:PM,dithering_fragment:IM,dithering_pars_fragment:LM,roughnessmap_fragment:DM,roughnessmap_pars_fragment:NM,shadowmap_pars_fragment:UM,shadowmap_pars_vertex:FM,shadowmap_vertex:OM,shadowmask_pars_fragment:BM,skinbase_vertex:zM,skinning_pars_vertex:kM,skinning_vertex:GM,skinnormal_vertex:VM,specularmap_fragment:HM,specularmap_pars_fragment:WM,tonemapping_fragment:XM,tonemapping_pars_fragment:qM,transmission_fragment:YM,transmission_pars_fragment:ZM,uv_pars_fragment:JM,uv_pars_vertex:$M,uv_vertex:KM,worldpos_vertex:QM,background_vert:jM,background_frag:tS,backgroundCube_vert:eS,backgroundCube_frag:nS,cube_vert:iS,cube_frag:rS,depth_vert:sS,depth_frag:oS,distance_vert:aS,distance_frag:lS,equirect_vert:cS,equirect_frag:uS,linedashed_vert:hS,linedashed_frag:fS,meshbasic_vert:dS,meshbasic_frag:pS,meshlambert_vert:mS,meshlambert_frag:gS,meshmatcap_vert:_S,meshmatcap_frag:xS,meshnormal_vert:vS,meshnormal_frag:yS,meshphong_vert:MS,meshphong_frag:SS,meshphysical_vert:bS,meshphysical_frag:TS,meshtoon_vert:wS,meshtoon_frag:AS,points_vert:ES,points_frag:CS,shadow_vert:RS,shadow_frag:PS,sprite_vert:IS,sprite_frag:LS},gl=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Oa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new li(5,5,5),s=new Si({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ps});s.uniforms.tEquirect.value=e;let o=new Te(i,s),a=e.minFilter;return e.minFilter===Ls&&(e.minFilter=Fn),new Oo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},eh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Oo(1,10,null),this._boxMesh=new Te(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Tr||t.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Og(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Og(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nh(r,t,e){return new gl(r,{minFilter:Ls,generateMipmaps:t,type:Gi,colorSpace:Pa,depthBuffer:e})}function Ho(r,t,e){return new Si({name:r,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:mn,blending:Ps,depthTest:!1,depthWrite:!1})}function Fg(r){return Ho(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Og(r){return Ho(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var DS=256,Bg=256,NS=512,Ed=class{constructor(t){this._cubeMapGenerator=new eh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(dl(6/s),16),DS),a=Math.min(2*o,Bg),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=nh(o,!1,!1),n.texture.minFilter=Fn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=US());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Tr||t.mapping===jr?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(dl(i),Bg),NS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nh(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function US(){return Ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ft={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},sr={basic:{uniforms:wn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:wn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:wn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:wn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:wn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:wn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:wn([Ft.points,Ft.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:wn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:wn([Ft.common,Ft.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:wn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:wn([Ft.sprite,Ft.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:wn([Ft.common,Ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:wn([Ft.lights,Ft.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};sr.physical={uniforms:wn([sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var ju={r:0,b:0,g:0},FS=new be,r0=new ne;r0.set(-1,0,0,0,1,0,0,0,1);function OS(r,t,e,n,i,s){let o=new ce(0),a=i===!0?0:1,l,c,u=null,d=0,f=null,h=new WeakMap,p=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let g=S.mapping;(g===Tr||g===jr||g===rl||g===sl)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){let S=A.background,g=h.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},h.set(A,g));let M=A.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==M){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Ed(r)),g.renderTarget=p.fromTexture(S,M,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function x(A){let S=!1,g=_(A);g===null?b(o,a):g&&g.isColor&&(b(g,1),S=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(A,S){let g=_(S);g&&g.isCubeTexture?(c===void 0&&(c=new Te(new li(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Us(sr.backgroundCube.uniforms),vertexShader:sr.backgroundCube.vertexShader,fragmentShader:sr.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(FS.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(r0),c.material.toneMapped=pe.getTransfer(g.colorSpace)!==ve,(u!==g||d!==g.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,f=r.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Te(new Bi(2,2),new Si({name:"BackgroundMaterial",uniforms:Us(sr.background.uniforms),vertexShader:sr.background.vertexShader,fragmentShader:sr.background.fragmentShader,side:Qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=pe.getTransfer(g.colorSpace)!==ve,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,f=r.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,S){A.getRGB(ju,gd(r)),e.buffers.color.setClear(ju.r,ju.g,ju.b,S,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,b(o,a)},render:x,addToRenderList:y,dispose:v}}function BS(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(U,N,D,F,V){let q=!1,z=d(U,F,D,N);s!==z&&(s=z,c(s.object)),q=h(U,F,D,V),q&&p(U,F,D,V),V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(U,N,D,F),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return r.createVertexArray()}function c(U){return r.bindVertexArray(U)}function u(U){return r.deleteVertexArray(U)}function d(U,N,D,F){let V=F.wireframe===!0,q=n[N.id];q===void 0&&(q={},n[N.id]=q);let z=U.isInstancedMesh===!0?U.id:0,H=q[z];H===void 0&&(H={},q[z]=H);let O=H[D.id];O===void 0&&(O={},H[D.id]=O);let R=O[V];return R===void 0&&(R=f(l()),O[V]=R),R}function f(U){let N=[],D=[],F=[];for(let V=0;V<e;V++)N[V]=0,D[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:F,object:U,attributes:{},index:null}}function h(U,N,D,F){let V=s.attributes,q=N.attributes,z=0,H=D.getAttributes();for(let O in H)if(H[O].location>=0){let K=V[O],lt=q[O];if(lt===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(lt=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(lt=U.instanceColor)),K===void 0||K.attribute!==lt||lt&&K.data!==lt.data)return!0;z++}return s.attributesNum!==z||s.index!==F}function p(U,N,D,F){let V={},q=N.attributes,z=0,H=D.getAttributes();for(let O in H)if(H[O].location>=0){let K=q[O];K===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(K=U.instanceColor));let lt={};lt.attribute=K,K&&K.data&&(lt.data=K.data),V[O]=lt,z++}s.attributes=V,s.attributesNum=z,s.index=F}function _(){let U=s.newAttributes;for(let N=0,D=U.length;N<D;N++)U[N]=0}function m(U){x(U,0)}function x(U,N){let D=s.newAttributes,F=s.enabledAttributes,V=s.attributeDivisors;D[U]=1,F[U]===0&&(r.enableVertexAttribArray(U),F[U]=1),V[U]!==N&&(r.vertexAttribDivisor(U,N),V[U]=N)}function y(){let U=s.newAttributes,N=s.enabledAttributes;for(let D=0,F=N.length;D<F;D++)N[D]!==U[D]&&(r.disableVertexAttribArray(D),N[D]=0)}function b(U,N,D,F,V,q,z){z===!0?r.vertexAttribIPointer(U,N,D,V,q):r.vertexAttribPointer(U,N,D,F,V,q)}function v(U,N,D,F){_();let V=F.attributes,q=D.getAttributes(),z=N.defaultAttributeValues;for(let H in q){let O=q[H];if(O.location>=0){let R=V[H];if(R===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(R=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(R=U.instanceColor)),R!==void 0){let K=R.normalized,lt=R.itemSize,Lt=t.get(R);if(Lt===void 0)continue;let Y=Lt.buffer,ft=Lt.type,pt=Lt.bytesPerElement,Ct=ft===r.INT||ft===r.UNSIGNED_INT||R.gpuType===mu;if(R.isInterleavedBufferAttribute){let mt=R.data,It=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ie=R.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Ot=0;Ot<O.locationSize;Ot++)x(O.location+Ot,mt.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ot=0;Ot<O.locationSize;Ot++)m(O.location+Ot);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Ot=0;Ot<O.locationSize;Ot++)b(O.location+Ot,lt/O.locationSize,ft,K,It*pt,(ie+lt/O.locationSize*Ot)*pt,Ct)}else{if(R.isInstancedBufferAttribute){for(let mt=0;mt<O.locationSize;mt++)x(O.location+mt,R.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let mt=0;mt<O.locationSize;mt++)m(O.location+mt);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let mt=0;mt<O.locationSize;mt++)b(O.location+mt,lt/O.locationSize,ft,K,lt*pt,lt/O.locationSize*mt*pt,Ct)}}else if(z!==void 0){let K=z[H];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(O.location,K);break;case 3:r.vertexAttrib3fv(O.location,K);break;case 4:r.vertexAttrib4fv(O.location,K);break;default:r.vertexAttrib1fv(O.location,K)}}}}y()}function A(){P();for(let U in n){let N=n[U];for(let D in N){let F=N[D];for(let V in F){let q=F[V];for(let z in q)u(q[z].object),delete q[z];delete F[V]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let N=n[U.id];for(let D in N){let F=N[D];for(let V in F){let q=F[V];for(let z in q)u(q[z].object),delete q[z];delete F[V]}}delete n[U.id]}function g(U){for(let N in n){let D=n[N];for(let F in D){let V=D[F];if(V[U.id]===void 0)continue;let q=V[U.id];for(let z in q)u(q[z].object),delete q[z];delete V[U.id]}}}function M(U){for(let N in n){let D=n[N],F=U.isInstancedMesh===!0?U.id:0,V=D[F];if(V!==void 0){for(let q in V){let z=V[q];for(let H in z)u(z[H].object),delete z[H];delete V[q]}delete D[F],Object.keys(D).length===0&&delete n[N]}}}function P(){E(),o=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function zS(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];e.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function kS(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(g){return!(g!==Vi&&n.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Jn&&g!==Bn&&!M&&n.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:A,samples:S}}function GS(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Oi,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,x=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let y=s?0:n,b=y*4,v=x.clippingState||null;l.value=v,v=u(p,f,b,h);for(let A=0;A!==b;++A)v[A]=e[A];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,h,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=h+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,v=h;b!==_;++b,v+=4)o.copy(d[b]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var zg=256,VS=3,HS=20,s0=256,o0=16,WS=3,XS=new k,qS=new ce,Vo=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=XS}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(qS));let m=new Oo(n,i,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zg,dl(t))}_fromTexture(t,e){t.mapping===Tr||t.mapping===jr?this._setSize(t.image.length===0?zg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nh(t,!1,!1),n=Math.log2(t)-VS;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=YS(),this._integrationMaterial=ZS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/o0);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-WS)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(s0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=JS());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function YS(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${s0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ZS(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:o0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function JS(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${HS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $S(r){let t=new WeakMap,e=new WeakMap,n=null;function i(f,h=!1){return f==null?null:h?o(f):s(f)}function s(f){if(f&&f.isTexture){let h=f.mapping;if(h===rl||h===sl)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new gl(p.height);return _.fromEquirectangularTexture(r,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===rl||h===sl,_=h===Tr||h===jr;if(p||_){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Vo(r)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Vo(r)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,h){return h===rl?f.mapping=Tr:h===sl&&(f.mapping=jr),f}function l(f){let h=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function KS(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&$i("WebGLRenderer: "+n+" extension not supported."),i}}}function QS(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=s.get(p);_&&(t.remove(_),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)t.update(_[m],r.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,b=m.count>=65535?Ro:Co,v=new b(Math.ceil(y/3)*6,1),A=v.array;if(_!==null){let g=_.array;x=_.version;for(let M=0,P=0;M<y;M+=3){let E=g[M+0],U=g[M+1],N=g[M+2];A[P++]=E,A[P++]=U,A[P++]=U,A[P++]=N,A[P++]=N,A[P++]=E}}else{x=m.version;for(let g=0,M=0;g<y;g+=3){let P=g+0,E=g+1,U=g+2;A[M++]=P,A[M++]=E,A[M++]=E,A[M++]=U,A[M++]=U,A[M++]=P}}v.version=x;let S=s.get(p);S&&t.remove(S),s.set(p,v)}function f(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return s.get(p)}function h(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function jS(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,h){h!==0&&(r.drawElementsInstanced(n,f,s,d*o,h),e.update(f,n,h))}function u(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,h);let _=0;for(let m=0;m<h;m++)_+=f[m];e.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function tb(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function eb(r,t,e){let n=new WeakMap,i=new Re;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let P=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;h===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*A*4*d),g=new La(S,v,A,d);g.type=Bn,g.needsUpdate=!0;let M=b*4;for(let E=0;E<d;E++){let U=m[E],N=x[E],D=y[E],F=v*A*4*E;for(let V=0;V<U.count;V++){let q=V*M;h===!0&&(i.fromBufferAttribute(U,V),S[F+q+0]=i.x,S[F+q+1]=i.y,S[F+q+2]=i.z,S[F+q+3]=0),p===!0&&(i.fromBufferAttribute(N,V),S[F+q+4]=i.x,S[F+q+5]=i.y,S[F+q+6]=i.z,S[F+q+7]=0),_===!0&&(i.fromBufferAttribute(D,V),S[F+q+8]=i.x,S[F+q+9]=i.y,S[F+q+10]=i.z,S[F+q+11]=D.itemSize===4?i.w:1)}}f={count:d,texture:g,size:new At(v,A)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function nb(r,t,e,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var ib={[Yf]:"LINEAR_TONE_MAPPING",[Zf]:"REINHARD_TONE_MAPPING",[Jf]:"CINEON_TONE_MAPPING",[$f]:"ACES_FILMIC_TONE_MAPPING",[Qf]:"AGX_TONE_MAPPING",[jf]:"NEUTRAL_TONE_MAPPING",[Kf]:"CUSTOM_TONE_MAPPING"};function rb(r,t,e,n,i,s){let o=new ai(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new pn;u.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Me([0,2,0,0,2,0],2));let d=new Qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Te(u,d),h=new Cs(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,y=null,b=[],v=!1,A=performance.now();this.setSize=function(S,g){o.setSize(S,g),a!==null&&a.setSize(S,g),l!==null&&l.setSize(S,g);for(let M=0;M<b.length;M++){let P=b[M];P.setSize&&P.setSize(S,g)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let g=o.width,M=o.height;b.length>0&&a===null&&(a=new ai(g,M,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),l=new ai(g,M,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&b.some(E=>E.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Mr(g,M),s===!0&&(c.format=ir,c.type=Ds)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let E=0;E<b.length;E++){let U=b[E];U.setSize&&U.setSize(g,M),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,g){if(m||S.toneMapping===nr&&b.length===0)return!1;if(y=g,g!==null){let M=g.width,P=g.height;(o.width!==M||o.height!==P)&&this.setSize(M,P)}return v===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=nr,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=x,m=!0;let g=performance.now(),M=(g-A)/1e3;A=g;let P=o,E=a;for(let U=0;U<b.length;U++){let N=b[U];N.enabled!==!1&&(N.render(S,E,P,M),N.needsSwap!==!1&&(P=E,E=E===a?l:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,d.defines={},pe.getTransfer(p)===ve&&(d.defines.SRGB_TRANSFER="");let U=ib[_];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(y),S.render(f,h),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var a0=new On,l0=new Mr(1,1),c0=new Ba(1),u0=new La,h0=new Wc,f0=new Oa,kg=[],Gg=[],Vg=new Float32Array(16),Hg=new Float32Array(9),Wg=new Float32Array(4);function Wo(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=kg[i];if(s===void 0&&(s=new Float32Array(i),kg[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function on(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function an(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function rh(r,t){let e=Gg[t];e===void 0&&(e=new Int32Array(t),Gg[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function sb(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function ob(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;r.uniform2fv(this.addr,t),an(e,t)}}function ab(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;r.uniform3fv(this.addr,t),an(e,t)}}function lb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;r.uniform4fv(this.addr,t),an(e,t)}}function cb(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Wg.set(n),r.uniformMatrix2fv(this.addr,!1,Wg),an(e,n)}}function ub(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Hg.set(n),r.uniformMatrix3fv(this.addr,!1,Hg),an(e,n)}}function hb(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Vg.set(n),r.uniformMatrix4fv(this.addr,!1,Vg),an(e,n)}}function fb(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function db(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;r.uniform2iv(this.addr,t),an(e,t)}}function pb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;r.uniform3iv(this.addr,t),an(e,t)}}function mb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;r.uniform4iv(this.addr,t),an(e,t)}}function gb(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function _b(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;r.uniform2uiv(this.addr,t),an(e,t)}}function xb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;r.uniform3uiv(this.addr,t),an(e,t)}}function vb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;r.uniform4uiv(this.addr,t),an(e,t)}}function sh(r){return r.version===0&&(r.compareFunction=ud,r.needsUpdate=!0),r}function yb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=sh(l0):s=a0,e.setTexture2D(t||s,i)}function Mb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||h0,i)}function Sb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=sh(c0):s=f0,e.setTextureCube(t||s,i)}function bb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||u0,i)}function Tb(r){switch(r){case 5126:return sb;case 35664:return ob;case 35665:return ab;case 35666:return lb;case 35674:return cb;case 35675:return ub;case 35676:return hb;case 5124:case 35670:return fb;case 35667:case 35671:return db;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return _b;case 36295:return xb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return bb}}function wb(r,t){r.uniform1fv(this.addr,t)}function Ab(r,t){let e=Wo(t,this.size,2);r.uniform2fv(this.addr,e)}function Eb(r,t){let e=Wo(t,this.size,3);r.uniform3fv(this.addr,e)}function Cb(r,t){let e=Wo(t,this.size,4);r.uniform4fv(this.addr,e)}function Rb(r,t){let e=Wo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Pb(r,t){let e=Wo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Ib(r,t){let e=Wo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Lb(r,t){r.uniform1iv(this.addr,t)}function Db(r,t){r.uniform2iv(this.addr,t)}function Nb(r,t){r.uniform3iv(this.addr,t)}function Ub(r,t){r.uniform4iv(this.addr,t)}function Fb(r,t){r.uniform1uiv(this.addr,t)}function Ob(r,t){r.uniform2uiv(this.addr,t)}function Bb(r,t){r.uniform3uiv(this.addr,t)}function zb(r,t){r.uniform4uiv(this.addr,t)}function kb(r,t,e){let n=this.cache,i=t.length,s=rh(e,i);on(n,s)||(r.uniform1iv(this.addr,s),an(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=sh(l0):o=a0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function Gb(r,t,e){let n=this.cache,i=t.length,s=rh(e,i);on(n,s)||(r.uniform1iv(this.addr,s),an(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||h0,s[o])}function Vb(r,t,e){let n=this.cache,i=t.length,s=rh(e,i);on(n,s)||(r.uniform1iv(this.addr,s),an(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=sh(c0):o=f0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function Hb(r,t,e){let n=this.cache,i=t.length,s=rh(e,i);on(n,s)||(r.uniform1iv(this.addr,s),an(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||u0,s[o])}function Wb(r){switch(r){case 5126:return wb;case 35664:return Ab;case 35665:return Eb;case 35666:return Cb;case 35674:return Rb;case 35675:return Pb;case 35676:return Ib;case 5124:case 35670:return Lb;case 35667:case 35671:return Db;case 35668:case 35672:return Nb;case 35669:case 35673:return Ub;case 5125:return Fb;case 36294:return Ob;case 36295:return Bb;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Vb;case 36289:case 36303:case 36311:case 36292:return Hb}}var Cd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tb(e.type)}},Rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wb(e.type)}},Pd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},wd=/(\w+)(\])?(\[|\.)?/g;function Xg(r,t){r.seq.push(t),r.map[t.id]=t}function Xb(r,t,e){let n=r.name,i=n.length;for(wd.lastIndex=0;;){let s=wd.exec(n),o=wd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Xg(e,c===void 0?new Cd(a,r,t):new Rd(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new Pd(a),Xg(e,d)),e=d}}}var Go=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Xb(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function qg(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var qb=37297,Yb=0;function Zb(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yg=new ne;function Jb(r){pe._getMatrix(Yg,pe.workingColorSpace,r);let t=`mat3( ${Yg.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(r)){case Ia:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Zg(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Zb(r.getShaderSource(t),a)}else return s}function $b(r,t){let e=Jb(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kb={[Yf]:"Linear",[Zf]:"Reinhard",[Jf]:"Cineon",[$f]:"ACESFilmic",[Qf]:"AgX",[jf]:"Neutral",[Kf]:"Custom"};function Qb(r,t){let e=Kb[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var th=new k;function jb(){pe.getLuminanceCoefficients(th);let r=th.x.toFixed(4),t=th.y.toFixed(4),e=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ml).join(`
`)}function e1(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n1(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ml(r){return r!==""}function Jg(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $g(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(r){return r.replace(i1,r1)}function r1(r,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Id(e)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kg(r){return r.replace(s1,o1)}function o1(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Qg(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var a1={[Rs]:"SHADOWMAP_TYPE_PCF",[Bo]:"SHADOWMAP_TYPE_VSM"};function l1(r){return a1[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c1={[jr]:"ENVMAP_MODE_REFRACTION"};function u1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":c1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h1={[du]:"ENVMAP_BLENDING_MULTIPLY",[ug]:"ENVMAP_BLENDING_MIX",[hg]:"ENVMAP_BLENDING_ADD"};function f1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":h1[r.combine]||"ENVMAP_BLENDING_NONE"}function d1(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=l1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=u1(e),d=f1(e),f=t1(e),h=e1(s),p=i.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ml).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ml).join(`
`),m.length>0&&(m+=`
`)):(_=[Qg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ml).join(`
`),m=[Qg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==nr?"#define TONE_MAPPING":"",e.toneMapping!==nr?oe.tonemapping_pars_fragment:"",e.toneMapping!==nr?Qb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,$b("linearToOutputTexel",e.outputColorSpace),jb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ml).join(`
`)),o=Id(o),o=Jg(o,e),o=$g(o,e),a=Id(a),a=Jg(a,e),a=$g(a,e),o=Kg(o),a=Kg(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+_+o,b=x+m+a,v=qg(i,i.VERTEX_SHADER,y),A=qg(i,i.FRAGMENT_SHADER,b);i.attachShader(p,v),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(E){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(v)||"",D=i.getShaderInfoLog(A)||"",F=U.trim(),V=N.trim(),q=D.trim(),z=!0,H=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,v,A);else{let O=Zg(i,v,"vertex"),R=Zg(i,A,"fragment");Kt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+O+`
`+R)}else F!==""?Qt("WebGLProgram: Program Info Log:",F):(V===""||q==="")&&(H=!1);H&&(E.diagnostics={runnable:z,programLog:F,vertexShader:{log:V,prefix:_},fragmentShader:{log:q,prefix:m}})}i.deleteShader(v),i.deleteShader(A),g=new Go(i,p),M=n1(i,p)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,qb)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=A,this}var p1=0,Ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dd(t),e.set(t,n)),n}},Dd=class{constructor(t){this.id=p1++,this.code=t,this.usedTimes=0}};function m1(r){return r===ts||r===ul||r===hl}function g1(r,t,e,n,i,s){let o=new Da,a=new Ld,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,M,P,E,U,N){let D=E.fog,F=U.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||V,q),H=f[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&Qt("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let R=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,K=R!==void 0?R.length:0,lt=0;F.morphAttributes.position!==void 0&&(lt=1),F.morphAttributes.normal!==void 0&&(lt=2),F.morphAttributes.color!==void 0&&(lt=3);let Lt,Y,ft,pt;if(H){let rt=sr[H];Lt=rt.vertexShader,Y=rt.fragmentShader}else{Lt=g.vertexShader,Y=g.fragmentShader;let rt=a.getVertexShaderStage(g),Pt=a.getFragmentShaderStage(g);a.update(g,rt,Pt),ft=rt.id,pt=Pt.id}let Ct=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),It=U.isInstancedMesh===!0,ie=U.isBatchedMesh===!0,Ot=!!g.map,Wt=!!g.matcap,Bt=!!z,j=Bt&&z.isPMREMTexture===!0,gt=!!g.aoMap,ut=!!g.lightMap,G=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,Jt=!!g.displacementMap,Gt=!!g.emissiveMap,Xt=!!g.metalnessMap,jt=!!g.roughnessMap,Q=g.anisotropy>0,I=g.clearcoat>0,wt=g.diffuseRoughness>0,Tt=g.dispersion>0,Et=g.retroreflectivity>0,st=g.iridescence>0,kt=g.sheen>0,St=g.transmission>0,Vt=Q&&!!g.anisotropyMap,C=I&&!!g.clearcoatMap,T=I&&!!g.clearcoatNormalMap,W=I&&!!g.clearcoatRoughnessMap,ct=wt&&!!g.diffuseRoughnessMap,it=st&&!!g.iridescenceMap,yt=st&&!!g.iridescenceThicknessMap,bt=kt&&!!g.sheenColorMap,Z=kt&&!!g.sheenRoughnessMap,et=!!g.specularMap,Mt=!!g.specularColorMap,Ut=!!g.specularIntensityMap,L=St&&!!g.transmissionMap,tt=St&&!!g.thicknessMap,ht=!!g.gradientMap,_t=!!g.alphaMap,Rt=g.alphaTest>0,ot=!!g.alphaHash,xt=!!g.extensions,nt=nr;g.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(nt=r.toneMapping);let at=j?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,dt={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:Lt,fragmentShader:Y,defines:g.defines,customVertexShaderID:ft,customFragmentShaderID:pt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:ie,batchingColor:ie&&U._colorsTexture!==null,instancing:It,instancingColor:It&&U.instanceColor!==null,instancingMorph:It&&U.morphTexture!==null,outputColorSpace:Ct===null?r.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ot,matcap:Wt,envMap:Bt,envMapMode:Bt&&z.mapping,envMapPMREM:j,envMapMaxLod:j?at.length-1:null,envMapSize:j?at[0].width:null,aoMap:gt,lightMap:ut,bumpMap:G,normalMap:vt,displacementMap:Jt,emissiveMap:Gt,normalMapObjectSpace:vt&&g.normalMapType===pg,normalMapTangentSpace:vt&&g.normalMapType===fl,packedNormalMap:vt&&g.normalMapType===fl&&m1(g.normalMap.format),metalnessMap:Xt,roughnessMap:jt,anisotropy:Q,anisotropyMap:Vt,clearcoat:I,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:wt,diffuseRoughnessMap:ct,dispersion:Tt,retroreflection:Et,iridescence:st,iridescenceMap:it,iridescenceThicknessMap:yt,sheen:kt,sheenColorMap:bt,sheenRoughnessMap:Z,specularMap:et,specularColorMap:Mt,specularIntensityMap:Ut,transmission:St,transmissionMap:L,thicknessMap:tt,gradientMap:ht,opaque:g.transparent===!1&&g.blending===zo&&g.alphaToCoverage===!1,alphaMap:_t,alphaTest:Rt,alphaHash:ot,combine:g.combine,mapUv:Ot&&h(g.map.channel),aoMapUv:gt&&h(g.aoMap.channel),lightMapUv:ut&&h(g.lightMap.channel),bumpMapUv:G&&h(g.bumpMap.channel),normalMapUv:vt&&h(g.normalMap.channel),displacementMapUv:Jt&&h(g.displacementMap.channel),emissiveMapUv:Gt&&h(g.emissiveMap.channel),metalnessMapUv:Xt&&h(g.metalnessMap.channel),roughnessMapUv:jt&&h(g.roughnessMap.channel),anisotropyMapUv:Vt&&h(g.anisotropyMap.channel),clearcoatMapUv:C&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:it&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&h(g.sheenRoughnessMap.channel),specularMapUv:et&&h(g.specularMap.channel),specularColorMapUv:Mt&&h(g.specularColorMap.channel),specularIntensityMapUv:Ut&&h(g.specularIntensityMap.channel),transmissionMapUv:L&&h(g.transmissionMap.channel),thicknessMapUv:tt&&h(g.thicknessMap.channel),alphaMapUv:_t&&h(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(vt||Q),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Ot||_t),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:lt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(rt=>rt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ot&&g.map.isVideoTexture===!0&&pe.getTransfer(g.map.colorSpace)===ve,decodeVideoTextureEmissive:Gt&&g.emissiveMap.isVideoTexture===!0&&pe.getTransfer(g.emissiveMap.colorSpace)===ve,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Zn,flipSided:g.side===mn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:xt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&g.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function _(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)M.push(P),M.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(m(M,g),x(M,g)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function x(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let M=f[g.type],P;if(M){let E=sr[M];P=Dg.clone(E.uniforms)}else P=g.uniforms;return P}function b(g,M){let P=u.get(M);return P!==void 0?++P.usedTimes:(P=new d1(r,M,g,i),c.push(P),u.set(M,P)),P}function v(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function A(g){a.remove(g)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:S}}function _1(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function x1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function jg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function t0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,p,_,m,x){let y=r[t];return y===void 0?(y={id:f.id,object:f,geometry:h,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:x},r[t]=y):(y.id=f.id,y.object=f,y.geometry=h,y.material=p,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=x),t++,y}function l(f,h,p,_,m,x,y){y.reversedDepth===!0&&(m=-m);let b=a(f,h,p,_,m,x);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):e.push(b)}function c(f,h,p,_,m,x){let y=a(f,h,p,_,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function u(f,h){e.length>1&&e.sort(f||x1),n.length>1&&n.sort(h||jg),i.length>1&&i.sort(h||jg)}function d(){for(let f=t,h=r.length;f<h;f++){let p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function v1(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new t0,r.set(n,[o])):i>=s.length?(o=new t0,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function y1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ce};break;case"SpotLight":e={position:new k,direction:new k,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new k,halfWidth:new k,halfHeight:new k};break}return r[t.id]=e,e}}}function M1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var S1=0;function b1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function T1(r){let t=new y1,e=M1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,s=new be,o=new be;function a(c){let u=0,d=0,f=0,h=0,p=0,_=0,m=0,x=0,y=0,b=0,v=0,A=0,S=0,g=0,M=0,P=0;c.sort(b1);for(let U=0,N=c.length;U<N;U++){let D=c[U],F=D.color,V=D.intensity,q=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ts?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=F.r*V,d+=F.g*V,f+=F.b*V;else if(D.isSunLight){let H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,R=e.get(D);R.shadowIntensity=O.intensity,R.shadowBias=O.bias,R.shadowNormalBias=O.normalBias,R.shadowRadius=O.radius,R.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=R,n.sunShadowMap[p]=z;let K=O.getViewportCount();for(let lt=0;lt<K;lt++)n.sunShadowMatrix[_+lt]=O.getMatrix(lt),n.sunShadowCascade[_+lt]=O._cascadeData[lt];_+=K,p++}n.sun[h]=H,h++}else if(D.isDirectionalLight){let H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,R=e.get(D);R.shadowIntensity=O.intensity,R.shadowBias=O.bias,R.shadowNormalBias=O.normalBias,R.shadowRadius=O.radius,R.shadowMapSize=O.mapSize,n.directionalShadow[m]=R,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=H,m++}else if(D.isSpotLight){let H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(F).multiplyScalar(V),H.distance=q,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[y]=H;let O=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,O.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[y]=O.matrix,D.castShadow){let R=e.get(D);R.shadowIntensity=O.intensity,R.shadowBias=O.bias,R.shadowNormalBias=O.normalBias,R.shadowRadius=O.radius,R.shadowMapSize=O.mapSize,n.spotShadow[y]=R,n.spotShadowMap[y]=z,g++}y++}else if(D.isRectAreaLight){let H=t.get(D);H.color.copy(F).multiplyScalar(V),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=H,b++}else if(D.isPointLight){let H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let O=D.shadow,R=e.get(D);R.shadowIntensity=O.intensity,R.shadowBias=O.bias,R.shadowNormalBias=O.normalBias,R.shadowRadius=O.radius,R.shadowMapSize=O.mapSize,R.shadowCameraNear=O.camera.near,R.shadowCameraFar=O.camera.far,n.pointShadow[x]=R,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=D.shadow.matrix,S++}n.point[x]=H,x++}else if(D.isHemisphereLight){let H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(V),H.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[v]=H,v++}}b>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let E=n.hash;(E.sunLength!==h||E.directionalLength!==m||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==b||E.hemiLength!==v||E.numSunShadows!==p||E.numDirectionalShadows!==A||E.numPointShadows!==S||E.numSpotShadows!==g||E.numSpotMaps!==M)&&(n.sun.length=h,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=x,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,E.sunLength=h,E.directionalLength=m,E.pointLength=x,E.spotLength=y,E.rectAreaLength=b,E.hemiLength=v,E.numSunShadows=p,E.numDirectionalShadows=A,E.numPointShadows=S,E.numSpotShadows=g,E.numSpotMaps=M,n.version=S1++)}function l(c,u){let d=0,f=0,h=0,p=0,_=0,m=0,x=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(x),d++}else if(v.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(x),f++}else if(v.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(x),p++}else if(v.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(x),o.identity(),s.copy(v.matrixWorld),s.premultiply(x),o.extractRotation(s),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let A=n.point[h];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(x),h++}else if(v.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function e0(r){let t=new T1(r),e=[],n=[],i=[];function s(d){u.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function w1(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new e0(r),t.set(i,[a])):s>=o.length?(a=new e0(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,C1=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],R1=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],n0=new be,pl=new k,Ad=new k;function P1(r,t,e){let n=new Yr,i=new At,s=new At,o=new Re,a=new jc,l=new tu,c={},u=e.maxTextureSize,d={[Qr]:mn,[mn]:Qr,[Zn]:Zn},f=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:A1,fragmentShader:E1}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new pn;p.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Te(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let x=this.type;this.render=function(S,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Xm&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let P=r.getRenderTarget(),E=r.getActiveCubeFace(),U=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Ps),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=x!==this.type;D&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=S.length;F<V;F++){let q=S[F],z=q.shadow;if(z===void 0){Qt("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let H=z.getFrameExtents();i.multiply(H),s.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/H.x),i.x=s.x*H.x,z.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/H.y),i.y=s.y*H.y,z.mapSize.y=s.y));let O=r.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Bo){if(q.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ai(i.x,i.y,{format:ts,type:Gi,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new Mr(i.x,i.y,Bn),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Ki,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ze,z.map.depthTexture.magFilter=ze}else q.isPointLight?(z.map=new gl(i.x),z.map.depthTexture=new Ba(i.x,ki)):(z.map=new ai(i.x,i.y),z.map.depthTexture=new Mr(i.x,i.y,ki)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Ki,this.type===Rs?(z.map.depthTexture.compareFunction=O?cd:ld,z.map.depthTexture.minFilter=Fn,z.map.depthTexture.magFilter=Fn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ze,z.map.depthTexture.magFilter=ze);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let R=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,M);let K=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let lt=0;lt<R;lt++){let Lt=z.getCamera(lt);if(q.isPointLight){let Y=z.camera,ft=z.matrix,pt=q.distance||Y.far;pt!==Y.far&&(Y.far=pt,Y.updateProjectionMatrix()),pl.setFromMatrixPosition(q.matrixWorld),Y.position.copy(pl),Ad.copy(Y.position),Ad.add(C1[lt]),Y.up.copy(R1[lt]),Y.lookAt(Ad),Y.updateMatrixWorld(),ft.makeTranslation(-pl.x,-pl.y,-pl.z),n0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(n0,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)r.setRenderTarget(z.map,lt),r.clear();else{lt===0&&(r.setRenderTarget(z.map),r.clear());let Y=z.getViewport(lt);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),N.viewport(o)}n=z.getFrustum(lt),v(g,M,Lt,q,K,this.type)}z.isPointLightShadow!==!0&&this.type===Bo&&y(z,M),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,r.setRenderTarget(P,E,U)};function y(S,g){let M=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new ai(i.x,i.y,{format:ts,type:Gi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(g,null,M,f,_,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(g,null,M,h,_,null)}function b(S,g,M,P){let E=null,U=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)E=U;else if(E=M.isPointLight===!0?l:a,r.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=E.uuid,D=g.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let V=F[D];V===void 0&&(V=E.clone(),F[D]=V,g.addEventListener("dispose",A)),E=V}if(E.visible=g.visible,E.wireframe=g.wireframe,P===Bo?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:d[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=r.properties.get(E);N.light=M}return E}function v(S,g,M,P,E,U){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===Bo)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let F=t.update(S),V=S.material;if(Array.isArray(V)){let q=F.groups;for(let z=0,H=q.length;z<H;z++){let O=q[z],R=V[O.materialIndex];if(R&&R.visible){let K=b(S,R,P,U);S.onBeforeShadow(r,S,g,M,F,K,O),r.renderBufferDirect(M,null,F,K,S,O),S.onAfterShadow(r,S,g,M,F,K,O)}}}else if(V.visible){let q=b(S,V,P,U);S.onBeforeShadow(r,S,g,M,F,q,null),r.renderBufferDirect(M,null,F,q,S,null),S.onAfterShadow(r,S,g,M,F,q,null)}}let D=S.children;for(let F=0,V=D.length;F<V;F++)v(D[F],g,M,P,E,U)}function A(S){S.target.removeEventListener("dispose",A);for(let M in c){let P=c[M],E=S.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function I1(r,t){function e(){let L=!1,tt=new Re,ht=null,_t=new Re(0,0,0,0);return{setMask:function(Rt){ht!==Rt&&!L&&(r.colorMask(Rt,Rt,Rt,Rt),ht=Rt)},setLocked:function(Rt){L=Rt},setClear:function(Rt,ot,xt,nt,at){at===!0&&(Rt*=nt,ot*=nt,xt*=nt),tt.set(Rt,ot,xt,nt),_t.equals(tt)===!1&&(r.clearColor(Rt,ot,xt,nt),_t.copy(tt))},reset:function(){L=!1,ht=null,_t.set(-1,0,0,0)}}}function n(){let L=!1,tt=!1,ht=null,_t=null,Rt=null;return{setReversed:function(ot){if(tt!==ot){let xt=t.get("EXT_clip_control");ot?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),tt=ot;let nt=Rt;Rt=null,this.setClear(nt)}},getReversed:function(){return tt},setTest:function(ot){ot?mt(r.DEPTH_TEST):It(r.DEPTH_TEST)},setMask:function(ot){ht!==ot&&!L&&(r.depthMask(ot),ht=ot)},setFunc:function(ot){if(tt&&(ot=wg[ot]),_t!==ot){switch(ot){case Lc:r.depthFunc(r.NEVER);break;case Dc:r.depthFunc(r.ALWAYS);break;case Nc:r.depthFunc(r.LESS);break;case Mo:r.depthFunc(r.LEQUAL);break;case Uc:r.depthFunc(r.EQUAL);break;case Fc:r.depthFunc(r.GEQUAL);break;case Oc:r.depthFunc(r.GREATER);break;case Bc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_t=ot}},setLocked:function(ot){L=ot},setClear:function(ot){Rt!==ot&&(Rt=ot,tt&&(ot=1-ot),r.clearDepth(ot))},reset:function(){L=!1,ht=null,_t=null,Rt=null,tt=!1}}}function i(){let L=!1,tt=null,ht=null,_t=null,Rt=null,ot=null,xt=null,nt=null,at=null;return{setTest:function(dt){L||(dt?mt(r.STENCIL_TEST):It(r.STENCIL_TEST))},setMask:function(dt){tt!==dt&&!L&&(r.stencilMask(dt),tt=dt)},setFunc:function(dt,rt,Pt){(ht!==dt||_t!==rt||Rt!==Pt)&&(r.stencilFunc(dt,rt,Pt),ht=dt,_t=rt,Rt=Pt)},setOp:function(dt,rt,Pt){(ot!==dt||xt!==rt||nt!==Pt)&&(r.stencilOp(dt,rt,Pt),ot=dt,xt=rt,nt=Pt)},setLocked:function(dt){L=dt},setClear:function(dt){at!==dt&&(r.clearStencil(dt),at=dt)},reset:function(){L=!1,tt=null,ht=null,_t=null,Rt=null,ot=null,xt=null,nt=null,at=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],_=null,m=!1,x=null,y=null,b=null,v=null,A=null,S=null,g=null,M=new ce(0,0,0),P=0,E=!1,U=null,N=null,D=null,F=null,V=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=H>=2);let R=null,K={},lt=r.getParameter(r.SCISSOR_BOX),Lt=r.getParameter(r.VIEWPORT),Y=new Re().fromArray(lt),ft=new Re().fromArray(Lt);function pt(L,tt,ht,_t){let Rt=new Uint8Array(4),ot=r.createTexture();r.bindTexture(L,ot),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let xt=0;xt<ht;xt++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(tt,0,r.RGBA,1,1,_t,0,r.RGBA,r.UNSIGNED_BYTE,Rt):r.texImage2D(tt+xt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Rt);return ot}let Ct={};Ct[r.TEXTURE_2D]=pt(r.TEXTURE_2D,r.TEXTURE_2D,1),Ct[r.TEXTURE_CUBE_MAP]=pt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[r.TEXTURE_2D_ARRAY]=pt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ct[r.TEXTURE_3D]=pt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(r.DEPTH_TEST),o.setFunc(Mo),vt(!1),Jt(Gf),mt(r.CULL_FACE),ut(Ps);function mt(L){u[L]!==!0&&(r.enable(L),u[L]=!0)}function It(L){u[L]!==!1&&(r.disable(L),u[L]=!1)}function ie(L,tt){return L===r.FRAMEBUFFER?f[r.DRAW_FRAMEBUFFER]===tt&&f[r.READ_FRAMEBUFFER]===tt?!1:(r.bindFramebuffer(r.FRAMEBUFFER,tt),f[r.DRAW_FRAMEBUFFER]=tt,f[r.READ_FRAMEBUFFER]=tt,!0):f[L]===tt?!1:(r.bindFramebuffer(L,tt),f[L]=tt,!0)}function Ot(L){return L===r.FRAMEBUFFER&&(L=r.DRAW_FRAMEBUFFER),f[L]||null}function Wt(L,tt){let ht=p,_t=!1;if(L){ht=h.get(tt),ht===void 0&&(ht=[],h.set(tt,ht));let Rt=L.textures;if(ht.length!==Rt.length||ht[0]!==r.COLOR_ATTACHMENT0){for(let ot=0,xt=Rt.length;ot<xt;ot++)ht[ot]=r.COLOR_ATTACHMENT0+ot;ht.length=Rt.length,_t=!0}}else ht[0]!==r.BACK&&(ht[0]=r.BACK,_t=!0);_t&&r.drawBuffers(ht)}function Bt(L){return _!==L?(r.useProgram(L),_=L,!0):!1}let j={[Is]:r.FUNC_ADD,[Ym]:r.FUNC_SUBTRACT,[Zm]:r.FUNC_REVERSE_SUBTRACT};j[Jm]=r.MIN,j[$m]=r.MAX;let gt={[Km]:r.ZERO,[Qm]:r.ONE,[jm]:r.SRC_COLOR,[Xf]:r.SRC_ALPHA,[sg]:r.SRC_ALPHA_SATURATE,[ig]:r.DST_COLOR,[eg]:r.DST_ALPHA,[tg]:r.ONE_MINUS_SRC_COLOR,[qf]:r.ONE_MINUS_SRC_ALPHA,[rg]:r.ONE_MINUS_DST_COLOR,[ng]:r.ONE_MINUS_DST_ALPHA,[og]:r.CONSTANT_COLOR,[ag]:r.ONE_MINUS_CONSTANT_COLOR,[lg]:r.CONSTANT_ALPHA,[cg]:r.ONE_MINUS_CONSTANT_ALPHA};function ut(L,tt,ht,_t,Rt,ot,xt,nt,at,dt){if(L===Ps){m===!0&&(It(r.BLEND),m=!1);return}if(m===!1&&(mt(r.BLEND),m=!0),L!==qm){if(L!==x||dt!==E){if((y!==Is||A!==Is)&&(r.blendEquation(r.FUNC_ADD),y=Is,A=Is),dt)switch(L){case zo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Vf:r.blendFunc(r.ONE,r.ONE);break;case Hf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Wf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Kt("WebGLState: Invalid blending: ",L);break}else switch(L){case zo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Vf:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Hf:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wf:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",L);break}b=null,v=null,S=null,g=null,M.set(0,0,0),P=0,x=L,E=dt}return}Rt=Rt||tt,ot=ot||ht,xt=xt||_t,(tt!==y||Rt!==A)&&(r.blendEquationSeparate(j[tt],j[Rt]),y=tt,A=Rt),(ht!==b||_t!==v||ot!==S||xt!==g)&&(r.blendFuncSeparate(gt[ht],gt[_t],gt[ot],gt[xt]),b=ht,v=_t,S=ot,g=xt),(nt.equals(M)===!1||at!==P)&&(r.blendColor(nt.r,nt.g,nt.b,at),M.copy(nt),P=at),x=L,E=!1}function G(L,tt){L.side===Zn?It(r.CULL_FACE):mt(r.CULL_FACE);let ht=L.side===mn;tt&&(ht=!ht),vt(ht),L.blending===zo&&L.transparent===!1?ut(Ps):ut(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let _t=L.stencilWrite;a.setTest(_t),_t&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Xt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?mt(r.SAMPLE_ALPHA_TO_COVERAGE):It(r.SAMPLE_ALPHA_TO_COVERAGE)}function vt(L){U!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),U=L)}function Jt(L){L!==Hm?(mt(r.CULL_FACE),L!==N&&(L===Gf?r.cullFace(r.BACK):L===Wm?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):It(r.CULL_FACE),N=L}function Gt(L){L!==D&&(z&&r.lineWidth(L),D=L)}function Xt(L,tt,ht){L?(mt(r.POLYGON_OFFSET_FILL),(F!==tt||V!==ht)&&(F=tt,V=ht,o.getReversed()&&(tt=-tt,ht=-ht),r.polygonOffset(tt,ht))):It(r.POLYGON_OFFSET_FILL)}function jt(L){L?mt(r.SCISSOR_TEST):It(r.SCISSOR_TEST)}function Q(L){L===void 0&&(L=r.TEXTURE0+q-1),R!==L&&(r.activeTexture(L),R=L)}function I(L,tt,ht){ht===void 0&&(R===null?ht=r.TEXTURE0+q-1:ht=R);let _t=K[ht];_t===void 0&&(_t={type:void 0,texture:void 0},K[ht]=_t),(_t.type!==L||_t.texture!==tt)&&(R!==ht&&(r.activeTexture(ht),R=ht),r.bindTexture(L,tt||Ct[L]),_t.type=L,_t.texture=tt)}function wt(){let L=K[R];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Tt(){try{r.compressedTexImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Et(){try{r.compressedTexImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function st(){try{r.texSubImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function kt(){try{r.texSubImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function St(){try{r.compressedTexSubImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Vt(){try{r.compressedTexSubImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function C(){try{r.texStorage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function T(){try{r.texStorage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function W(){try{r.texImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function ct(){try{r.texImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function it(L){return d[L]!==void 0?d[L]:r.getParameter(L)}function yt(L,tt){d[L]!==tt&&(r.pixelStorei(L,tt),d[L]=tt)}function bt(L){Y.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function Z(L){ft.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),ft.copy(L))}function et(L,tt){let ht=c.get(tt);ht===void 0&&(ht=new WeakMap,c.set(tt,ht));let _t=ht.get(L);_t===void 0&&(_t=r.getUniformBlockIndex(tt,L.name),r.uniformBlockBinding(tt,_t,_t),ht.set(L,_t))}function Mt(L,tt,ht){let Rt=c.get(tt).get(L);l[Rt]!==ht&&(r.bindBufferBase(r.UNIFORM_BUFFER,Rt,ht),l[Rt]=ht)}function Ut(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},R=null,K={},f={},l={},h=new WeakMap,p=[],_=null,m=!1,x=null,y=null,b=null,v=null,A=null,S=null,g=null,M=new ce(0,0,0),P=0,E=!1,U=null,N=null,D=null,F=null,V=null,Y.set(0,0,r.canvas.width,r.canvas.height),ft.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:mt,disable:It,bindFramebuffer:ie,getBoundFramebuffer:Ot,drawBuffers:Wt,useProgram:Bt,setBlending:ut,setMaterial:G,setFlipSided:vt,setCullFace:Jt,setLineWidth:Gt,setPolygonOffset:Xt,setScissorTest:jt,activeTexture:Q,bindTexture:I,unbindTexture:wt,compressedTexImage2D:Tt,compressedTexImage3D:Et,texImage2D:W,texImage3D:ct,pixelStorei:yt,getParameter:it,updateUBOMapping:et,uniformBlockBinding:Mt,texStorage2D:C,texStorage3D:T,texSubImage2D:st,texSubImage3D:kt,compressedTexSubImage2D:St,compressedTexSubImage3D:Vt,scissor:bt,viewport:Z,reset:Ut}}function L1(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,T){return m?new OffscreenCanvas(C,T):bo("canvas")}function y(C,T,W){let ct=1,it=Vt(C);if((it.width>W||it.height>W)&&(ct=W/Math.max(it.width,it.height)),ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let yt=Math.floor(ct*it.width),bt=Math.floor(ct*it.height);f===void 0&&(f=x(yt,bt));let Z=T?x(yt,bt):f;return Z.width=yt,Z.height=bt,Z.getContext("2d").drawImage(C,0,0,yt,bt),Qt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+yt+"x"+bt+")."),Z}else return"data"in C&&Qt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function b(C){return C.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){r.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(C,T,W,ct,it,yt=!1){if(C!==null){if(r[C]!==void 0)return r[C];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;ct&&(bt=t.get("EXT_texture_norm16"),bt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===r.RED&&(W===r.FLOAT&&(Z=r.R32F),W===r.HALF_FLOAT&&(Z=r.R16F),W===r.UNSIGNED_BYTE&&(Z=r.R8),W===r.UNSIGNED_SHORT&&bt&&(Z=bt.R16_EXT),W===r.SHORT&&bt&&(Z=bt.R16_SNORM_EXT)),T===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(Z=r.R8UI),W===r.UNSIGNED_SHORT&&(Z=r.R16UI),W===r.UNSIGNED_INT&&(Z=r.R32UI),W===r.BYTE&&(Z=r.R8I),W===r.SHORT&&(Z=r.R16I),W===r.INT&&(Z=r.R32I)),T===r.RG&&(W===r.FLOAT&&(Z=r.RG32F),W===r.HALF_FLOAT&&(Z=r.RG16F),W===r.UNSIGNED_BYTE&&(Z=r.RG8),W===r.UNSIGNED_SHORT&&bt&&(Z=bt.RG16_EXT),W===r.SHORT&&bt&&(Z=bt.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(Z=r.RG8UI),W===r.UNSIGNED_SHORT&&(Z=r.RG16UI),W===r.UNSIGNED_INT&&(Z=r.RG32UI),W===r.BYTE&&(Z=r.RG8I),W===r.SHORT&&(Z=r.RG16I),W===r.INT&&(Z=r.RG32I)),T===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),W===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),W===r.UNSIGNED_INT&&(Z=r.RGB32UI),W===r.BYTE&&(Z=r.RGB8I),W===r.SHORT&&(Z=r.RGB16I),W===r.INT&&(Z=r.RGB32I)),T===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),W===r.UNSIGNED_INT&&(Z=r.RGBA32UI),W===r.BYTE&&(Z=r.RGBA8I),W===r.SHORT&&(Z=r.RGBA16I),W===r.INT&&(Z=r.RGBA32I)),T===r.RGB&&(W===r.UNSIGNED_SHORT&&bt&&(Z=bt.RGB16_EXT),W===r.SHORT&&bt&&(Z=bt.RGB16_SNORM_EXT),W===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(Z=r.R11F_G11F_B10F)),T===r.RGBA){let et=yt?Ia:pe.getTransfer(it);W===r.FLOAT&&(Z=r.RGBA32F),W===r.HALF_FLOAT&&(Z=r.RGBA16F),W===r.UNSIGNED_BYTE&&(Z=et===ve?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT&&bt&&(Z=bt.RGBA16_EXT),W===r.SHORT&&bt&&(Z=bt.RGBA16_SNORM_EXT),W===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(C,T){let W;return C?T===null||T===ki||T===Ds?W=r.DEPTH24_STENCIL8:T===Bn?W=r.DEPTH32F_STENCIL8:T===ko&&(W=r.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ki||T===Ds?W=r.DEPTH_COMPONENT24:T===Bn?W=r.DEPTH_COMPONENT32F:T===ko&&(W=r.DEPTH_COMPONENT16),W}function M(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==ze&&C.minFilter!==Fn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),_.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function U(C){D(C.target)}function N(C){F(C.target)}function D(C){C.removeEventListener("dispose",U),E(C),q(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function F(C){C.removeEventListener("dispose",N),E(C),H(C)}function V(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):D(T))}p.clear(),d.clear()}function q(C){let T=n.get(C);if(T.__webglInit===void 0)return;let W=C.source,ct=h.get(W);if(ct){let it=ct[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&z(C),Object.keys(ct).length===0&&h.delete(W)}n.remove(C)}function z(C){let T=n.get(C);r.deleteTexture(T.__webglTexture);let W=C.source,ct=h.get(W);delete ct[T.__cacheKey],o.memory.textures--}function H(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&D(W),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let yt=0;yt<T.__webglFramebuffer[it].length;yt++)r.deleteFramebuffer(T.__webglFramebuffer[it][yt]);else r.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)r.deleteFramebuffer(T.__webglFramebuffer[it]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=C.textures;for(let it=0,yt=ct.length;it<yt;it++){let bt=n.get(ct[it]);bt.__webglTexture&&(r.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(ct[it])}n.remove(C)}let O=0;function R(){O=0}function K(){return O}function lt(C){O=C}function Lt(){let C=O;return C>=i.maxTextures&&Qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,C}function Y(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ft(C,T){let W=n.get(C);if(C.isVideoTexture&&kt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let ct=C.image;if(ct===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(W,C,T);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+T)}function pt(C,T){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ut(W,C,T);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+T)}function Ct(C,T){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ut(W,C,T);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+T)}function mt(C,T){let W=n.get(C);if(C.version>0&&W.__version!==C.version){G(W,C,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+T)}let It={[zc]:r.REPEAT,[Ji]:r.CLAMP_TO_EDGE,[kc]:r.MIRRORED_REPEAT},ie={[ze]:r.NEAREST,[pu]:r.NEAREST_MIPMAP_NEAREST,[ed]:r.NEAREST_MIPMAP_LINEAR,[Fn]:r.LINEAR,[fg]:r.LINEAR_MIPMAP_NEAREST,[Ls]:r.LINEAR_MIPMAP_LINEAR},Ot={[gg]:r.NEVER,[ud]:r.ALWAYS,[_g]:r.LESS,[ld]:r.LEQUAL,[xg]:r.EQUAL,[cd]:r.GEQUAL,[vg]:r.GREATER,[yg]:r.NOTEQUAL};function Wt(C,T){let W=T.magFilter,ct=T.minFilter;if(T.type===Bn&&T.format!==Ki&&T.format!==ir&&t.has("OES_texture_float_linear")===!1&&((W!==ze||ct!==ze&&ct!==pu)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=ze,ct=ct!==ze&&ct!==Fn&&T.mipmaps.length>0?pu:ze),r.texParameteri(C,r.TEXTURE_WRAP_S,It[T.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,It[T.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,It[T.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,ie[W]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,ie[ct]),T.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ze||T.minFilter!==ed&&T.minFilter!==Ls||T.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Bt(C,T){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",U),P(T));let ct=T.source,it=h.get(ct);it===void 0&&(it={},h.set(ct,it));let yt=Y(T);if(yt!==C.__cacheKey){it[yt]===void 0&&(it[yt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[yt].usedTimes++;let bt=it[C.__cacheKey];bt!==void 0&&(it[C.__cacheKey].usedTimes--,bt.usedTimes===0&&z(T)),C.__cacheKey=yt,C.__webglTexture=it[yt].texture}return W}function j(C,T,W){return Math.floor(Math.floor(C/W)/T)}function gt(C,T,W,ct){let yt=C.updateRanges;if(yt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,W,ct,T.data);else{yt.sort((Ut,L)=>Ut.start-L.start);let bt=0;for(let Ut=1;Ut<yt.length;Ut++){let L=yt[bt],tt=yt[Ut],ht=L.start+L.count,_t=j(tt.start,T.width,4),Rt=j(L.start,T.width,4);tt.start<=ht+1&&_t===Rt&&j(tt.start+tt.count-1,T.width,4)===_t?L.count=Math.max(L.count,tt.start+tt.count-L.start):(++bt,yt[bt]=tt)}yt.length=bt+1;let Z=e.getParameter(r.UNPACK_ROW_LENGTH),et=e.getParameter(r.UNPACK_SKIP_PIXELS),Mt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Ut=0,L=yt.length;Ut<L;Ut++){let tt=yt[Ut],ht=Math.floor(tt.start/4),_t=Math.ceil(tt.count/4),Rt=ht%T.width,ot=Math.floor(ht/T.width),xt=_t,nt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(r.UNPACK_SKIP_ROWS,ot),e.texSubImage2D(r.TEXTURE_2D,0,Rt,ot,xt,nt,W,ct,T.data)}C.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Z),e.pixelStorei(r.UNPACK_SKIP_PIXELS,et),e.pixelStorei(r.UNPACK_SKIP_ROWS,Mt)}}function ut(C,T,W){let ct=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=r.TEXTURE_3D);let it=Bt(C,T),yt=T.source;e.bindTexture(ct,C.__webglTexture,r.TEXTURE0+W);let bt=n.get(yt);if(yt.version!==bt.__version||it===!0){if(e.activeTexture(r.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let nt=pe.getPrimaries(pe.workingColorSpace),at=T.colorSpace===wr?null:pe.getPrimaries(T.colorSpace),dt=T.colorSpace===wr||nt===at?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let et=y(T.image,!1,i.maxTextureSize);et=St(T,et);let Mt=s.convert(T.format,T.colorSpace),Ut=s.convert(T.type),L=S(T.internalFormat,Mt,Ut,T.normalized,T.colorSpace,T.isVideoTexture);Wt(ct,T);let tt,ht=T.mipmaps,_t=T.isVideoTexture!==!0,Rt=bt.__version===void 0||it===!0,ot=yt.dataReady,xt=M(T,et);if(T.isDepthTexture)L=g(T.format===ir,T.type),Rt&&(_t?e.texStorage2D(r.TEXTURE_2D,1,L,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,L,et.width,et.height,0,Mt,Ut,null));else if(T.isDataTexture)if(ht.length>0){_t&&Rt&&e.texStorage2D(r.TEXTURE_2D,xt,L,ht[0].width,ht[0].height);for(let nt=0,at=ht.length;nt<at;nt++)tt=ht[nt],_t?ot&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,tt.width,tt.height,Mt,Ut,tt.data):e.texImage2D(r.TEXTURE_2D,nt,L,tt.width,tt.height,0,Mt,Ut,tt.data);T.generateMipmaps=!1}else _t?(Rt&&e.texStorage2D(r.TEXTURE_2D,xt,L,et.width,et.height),ot&&gt(T,et,Mt,Ut)):e.texImage2D(r.TEXTURE_2D,0,L,et.width,et.height,0,Mt,Ut,et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_t&&Rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,xt,L,ht[0].width,ht[0].height,et.depth);for(let nt=0,at=ht.length;nt<at;nt++)if(tt=ht[nt],T.format!==Vi)if(Mt!==null)if(_t){if(ot)if(T.layerUpdates.size>0){let dt=vd(tt.width,tt.height,T.format,T.type);for(let rt of T.layerUpdates){let Pt=tt.data.subarray(rt*dt/tt.data.BYTES_PER_ELEMENT,(rt+1)*dt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,rt,tt.width,tt.height,1,Mt,Pt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,tt.width,tt.height,et.depth,Mt,tt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,L,tt.width,tt.height,et.depth,0,tt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?ot&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,tt.width,tt.height,et.depth,Mt,Ut,tt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,L,tt.width,tt.height,et.depth,0,Mt,Ut,tt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_t&&Rt&&e.texStorage2D(r.TEXTURE_2D,xt,L,ht[0].width,ht[0].height);for(let nt=0,at=ht.length;nt<at;nt++)tt=ht[nt],T.format!==Vi?Mt!==null?_t?ot&&e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,tt.width,tt.height,Mt,tt.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,L,tt.width,tt.height,0,tt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?ot&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,tt.width,tt.height,Mt,Ut,tt.data):e.texImage2D(r.TEXTURE_2D,nt,L,tt.width,tt.height,0,Mt,Ut,tt.data)}else if(T.isDataArrayTexture)if(_t){if(Rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,xt,L,et.width,et.height,et.depth),ot)if(T.layerUpdates.size>0){let nt=vd(et.width,et.height,T.format,T.type);for(let at of T.layerUpdates){let dt=et.data.subarray(at*nt/et.data.BYTES_PER_ELEMENT,(at+1)*nt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,at,et.width,et.height,1,Mt,Ut,dt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Mt,Ut,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,L,et.width,et.height,et.depth,0,Mt,Ut,et.data);else if(T.isData3DTexture)_t?(Rt&&e.texStorage3D(r.TEXTURE_3D,xt,L,et.width,et.height,et.depth),ot&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Mt,Ut,et.data)):e.texImage3D(r.TEXTURE_3D,0,L,et.width,et.height,et.depth,0,Mt,Ut,et.data);else if(T.isFramebufferTexture){if(Rt)if(_t)e.texStorage2D(r.TEXTURE_2D,xt,L,et.width,et.height);else{let nt=et.width,at=et.height;for(let dt=0;dt<xt;dt++)e.texImage2D(r.TEXTURE_2D,dt,L,nt,at,0,Mt,Ut,null),nt>>=1,at>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let nt=r.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==nt){nt.appendChild(et),d.add(T),nt.onpaint=Pt=>{let le=Pt.changedElements;for(let ee of d)le.includes(ee.image)&&(ee.needsUpdate=!0)},nt.requestPaint();return}let at;try{at=nt.getElementImageDefaultSize(et)}catch(Pt){if(Pt.name!=="InvalidStateError")throw Pt;nt.requestPaint();return}let dt=Math.ceil(at.width),rt=Math.ceil(at.height);if(dt===0||rt===0)return;(Rt||C.__width!==dt||C.__height!==rt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,dt,rt,0,r.RGBA,r.UNSIGNED_BYTE,null),C.__width=dt,C.__height=rt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,et,{width:dt,height:rt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ht.length>0){if(_t&&Rt){let nt=Vt(ht[0]);e.texStorage2D(r.TEXTURE_2D,xt,L,nt.width,nt.height)}for(let nt=0,at=ht.length;nt<at;nt++)tt=ht[nt],_t?ot&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,Mt,Ut,tt):e.texImage2D(r.TEXTURE_2D,nt,L,Mt,Ut,tt);T.generateMipmaps=!1}else if(_t){if(Rt){let nt=Vt(et);e.texStorage2D(r.TEXTURE_2D,xt,L,nt.width,nt.height)}ot&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Ut,et)}else e.texImage2D(r.TEXTURE_2D,0,L,Mt,Ut,et);b(T)&&T.mipmapsAutoUpdate===!0&&v(ct),bt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function G(C,T,W){if(T.image.length!==6)return;let ct=Bt(C,T),it=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+W);let yt=n.get(it);if(it.version!==yt.__version||ct===!0){e.activeTexture(r.TEXTURE0+W);let bt=pe.getPrimaries(pe.workingColorSpace),Z=T.colorSpace===wr?null:pe.getPrimaries(T.colorSpace),et=T.colorSpace===wr||bt===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Mt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ut=T.image[0]&&T.image[0].isDataTexture,L=[];for(let rt=0;rt<6;rt++)!Mt&&!Ut?L[rt]=y(T.image[rt],!0,i.maxCubemapSize):L[rt]=Ut?T.image[rt].image:T.image[rt],L[rt]=St(T,L[rt]);let tt=L[0],ht=s.convert(T.format,T.colorSpace),_t=s.convert(T.type),Rt=S(T.internalFormat,ht,_t,T.normalized,T.colorSpace),ot=T.isVideoTexture!==!0,xt=yt.__version===void 0||ct===!0,nt=it.dataReady,at=M(T,tt);Wt(r.TEXTURE_CUBE_MAP,T);let dt;if(T.isDepthTexture){if(Rt=g(T.format===ir,T.type),xt)if(ot)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,Rt,tt.width,tt.height);else for(let rt=0;rt<6;rt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Rt,tt.width,tt.height,0,ht,_t,null)}else if(Mt){ot&&xt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,at,Rt,tt.width,tt.height);for(let rt=0;rt<6;rt++){dt=L[rt].mipmaps;for(let Pt=0;Pt<dt.length;Pt++){let le=dt[Pt];T.format!==Vi?ht!==null?ot?nt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,0,0,le.width,le.height,ht,le.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,Rt,le.width,le.height,0,le.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,0,0,le.width,le.height,ht,_t,le.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,Rt,le.width,le.height,0,ht,_t,le.data)}}}else{if(dt=T.mipmaps,ot&&xt){dt.length>0&&at++;let rt=Vt(L[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,at,Rt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Ut){ot?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,L[rt].width,L[rt].height,ht,_t,L[rt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Rt,L[rt].width,L[rt].height,0,ht,_t,L[rt].data);for(let Pt=0;Pt<dt.length;Pt++){let ee=dt[Pt].image[rt].image;ot?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,0,0,ee.width,ee.height,ht,_t,ee.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,Rt,ee.width,ee.height,0,ht,_t,ee.data)}}else{ot?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,ht,_t,L[rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Rt,ht,_t,L[rt]);for(let Pt=0;Pt<dt.length;Pt++){let le=dt[Pt];ot?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,0,0,ht,_t,le.image[rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,Rt,ht,_t,le.image[rt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(r.TEXTURE_CUBE_MAP),yt.__version=it.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function vt(C,T,W,ct,it,yt){let bt=s.convert(W.format,W.colorSpace),Z=s.convert(W.type),et=S(W.internalFormat,bt,Z,W.normalized,W.colorSpace),Mt=n.get(T),Ut=n.get(W);if(Ut.__renderTarget=T,!Mt.__hasExternalTextures){let L=Math.max(1,T.width>>yt),tt=Math.max(1,T.height>>yt);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,yt,et,L,tt,T.depth,0,bt,Z,null):e.texImage2D(it,yt,et,L,tt,0,bt,Z,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),st(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ct,it,Ut.__webglTexture,0,Et(T)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ct,it,Ut.__webglTexture,yt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Jt(C,T,W){if(r.bindRenderbuffer(r.RENDERBUFFER,C),T.depthBuffer){let ct=T.depthTexture,it=ct&&ct.isDepthTexture?ct.type:null,yt=g(T.stencilBuffer,it),bt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;st(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Et(T),yt,T.width,T.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Et(T),yt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,yt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,bt,r.RENDERBUFFER,C)}else{let ct=T.textures;for(let it=0;it<ct.length;it++){let yt=ct[it],bt=s.convert(yt.format,yt.colorSpace),Z=s.convert(yt.type),et=S(yt.internalFormat,bt,Z,yt.normalized,yt.colorSpace);st(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Et(T),et,T.width,T.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Et(T),et,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,et,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Gt(C,T,W){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(T.depthTexture);it.__renderTarget=T;let yt=ct?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||yt.width!==T.width||yt.height!==T.height)&&(yt.width=T.width,yt.height=T.height,T.depthTexture.needsUpdate=!0),ct?mt(T.depthTexture,0):ft(T.depthTexture,0);let bt=it.__webglTexture,Z=Et(T),et=ct?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,Mt=T.depthTexture.format===ir?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ki)st(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,et,bt,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,et,bt,0);else if(T.depthTexture.format===ir)st(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,et,bt,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,et,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(C){let T=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ct=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",it)};ct.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=ct}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ct=0;ct<6;ct++)Gt(T.__webglFramebuffer[ct],C,ct);else C.texture.mipmaps.length>0?Gt(T.__webglFramebuffer[0],C,0):Gt(T.__webglFramebuffer,C,0);else if(W){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=r.createRenderbuffer(),Jt(T.__webglDepthbuffer[ct],C,!1);else{let it=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer[ct];r.bindRenderbuffer(r.RENDERBUFFER,yt),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,yt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Jt(T.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,yt),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,yt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function jt(C,T,W){let ct=n.get(C);T!==void 0&&vt(ct.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&Xt(C)}function Q(C){let T=C.texture,W=n.get(C),ct=n.get(T);C.addEventListener("dispose",N),P(C);let it=C.textures,yt=C.isWebGLCubeRenderTarget===!0,bt=it.length>1;if(bt||(ct.__webglTexture===void 0&&(ct.__webglTexture=r.createTexture()),ct.__version=T.version,o.memory.textures++),yt){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let et=0;et<T.mipmaps.length;et++)W.__webglFramebuffer[Z][et]=r.createFramebuffer()}else W.__webglFramebuffer[Z]=r.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)W.__webglFramebuffer[Z]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(bt)for(let Z=0,et=it.length;Z<et;Z++){let Mt=n.get(it[Z]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&st(C)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<it.length;Z++){let et=it[Z];W.__webglColorRenderbuffer[Z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);let Mt=s.convert(et.format,et.colorSpace),Ut=s.convert(et.type),L=S(et.internalFormat,Mt,Ut,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),tt=Et(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,tt,L,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),Jt(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(yt){e.bindTexture(r.TEXTURE_CUBE_MAP,ct.__webglTexture),Wt(r.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)vt(W.__webglFramebuffer[Z][et],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,et);else vt(W.__webglFramebuffer[Z],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(T)?v(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let Z=0,et=it.length;Z<et;Z++){let Mt=it[Z],Ut=n.get(Mt),L=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(L,Ut.__webglTexture),Wt(L,Mt),vt(W.__webglFramebuffer,C,Mt,r.COLOR_ATTACHMENT0+Z,L,0),b(Mt)&&v(L)}e.unbindTexture()}else{let Z=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Z,ct.__webglTexture),Wt(Z,T),T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)vt(W.__webglFramebuffer[et],C,T,r.COLOR_ATTACHMENT0,Z,et);else vt(W.__webglFramebuffer,C,T,r.COLOR_ATTACHMENT0,Z,0);b(T)?v(Z):T.mipmaps.length>0&&r.texParameteri(Z,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Xt(C)}function I(C){let T=C.textures;for(let W=0,ct=T.length;W<ct;W++){let it=T[W];if(b(it)&&it.mipmapsAutoUpdate===!0){let yt=A(C),bt=n.get(it).__webglTexture;e.bindTexture(yt,bt),v(yt),e.unbindTexture()}}}let wt=[];function Tt(C){if(C.samples>0){if(st(C)===!1){let T=C.textures,W=C.width,ct=C.height,it=r.COLOR_BUFFER_BIT,yt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,bt=n.get(C),Z=T.length>1;if(Z)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),Z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let Ut=n.get(T[Mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ut,0)}r.blitFramebuffer(0,0,W,ct,0,0,W,ct,it,r.NEAREST),l===!0&&(wt.length=0,wt.push(r.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&wt.push(yt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Z)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let Ut=n.get(T[Mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,Ut,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Et(C){return Math.min(i.maxSamples,C.samples)}function st(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function kt(C){let T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function St(C,T){let W=C.colorSpace,ct=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Pa&&W!==wr&&(pe.getTransfer(W)===ve?(ct!==Vi||it!==Jn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",W)),T}function Vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=R,this.getTextureUnits=K,this.setTextureUnits=lt,this.setTexture2D=ft,this.setTexture2DArray=pt,this.setTexture3D=Ct,this.setTextureCube=mt,this.rebindTextures=jt,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=st,this.dispose=V}function D1(r,t){function e(n,i=wr){let s,o=pe.getTransfer(i);if(n===Jn)return r.UNSIGNED_BYTE;if(n===gu)return r.UNSIGNED_SHORT_4_4_4_4;if(n===_u)return r.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===nd)return r.BYTE;if(n===id)return r.SHORT;if(n===ko)return r.UNSIGNED_SHORT;if(n===mu)return r.INT;if(n===ki)return r.UNSIGNED_INT;if(n===Bn)return r.FLOAT;if(n===Gi)return r.HALF_FLOAT;if(n===od)return r.ALPHA;if(n===ad)return r.RGB;if(n===Vi)return r.RGBA;if(n===Ki)return r.DEPTH_COMPONENT;if(n===ir)return r.DEPTH_STENCIL;if(n===xu)return r.RED;if(n===vu)return r.RED_INTEGER;if(n===ts)return r.RG;if(n===yu)return r.RG_INTEGER;if(n===Mu)return r.RGBA_INTEGER;if(n===ol||n===al||n===ll||n===cl)if(o===ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ol)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ol)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ll)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Su||n===bu||n===Tu||n===wu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Su)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Au||n===Eu||n===Cu||n===Ru||n===Pu||n===ul||n===Iu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Au||n===Eu)return o===ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Cu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ru)return s.COMPRESSED_R11_EAC;if(n===Pu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ul)return s.COMPRESSED_RG11_EAC;if(n===Iu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lu||n===Du||n===Nu||n===Uu||n===Fu||n===Ou||n===Bu||n===zu||n===ku||n===Gu||n===Vu||n===Hu||n===Wu||n===Xu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Lu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Du)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ou)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ku)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qu||n===Yu||n===Zu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===qu)return o===ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===$u||n===hl||n===Ku)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ju)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$u)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ku)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var N1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Si({vertexShader:N1,fragmentShader:U1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends Qi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,_=typeof XRWebGLBinding<"u",m=new Nd,x={},y=e.getContextAttributes(),b=null,v=null,A=[],S=[],g=new At,M=null,P=null,E=new Yn;E.viewport=new Re;let U=new Yn;U.viewport=new Re;let N=[E,U],D=new hu,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ft=A[Y];return ft===void 0&&(ft=new Eo,A[Y]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Y){let ft=A[Y];return ft===void 0&&(ft=new Eo,A[Y]=ft),ft.getGripSpace()},this.getHand=function(Y){let ft=A[Y];return ft===void 0&&(ft=new Eo,A[Y]=ft),ft.getHandSpace()};function q(Y){let ft=S.indexOf(Y.inputSource);if(ft===-1)return;let pt=A[ft];pt!==void 0&&(pt.update(Y.inputSource,Y.frame,c||o),pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",H);for(let Y=0;Y<A.length;Y++){let ft=S[Y];ft!==null&&(S[Y]=null,A[Y].disconnect(ft))}F=null,V=null,m.reset();for(let Y in x)delete x[Y];if(t.setRenderTarget(b),h=null,f=null,d=null,i=null,v=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",z),i.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Ct=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?ir:Ki,Ct=y.stencil?Ds:ki);let It={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(It),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new ai(f.textureWidth,f.textureHeight,{format:Vi,type:Jn,depthTexture:new Mr(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new ai(h.framebufferWidth,h.framebufferHeight,{format:Vi,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Lt.setContext(i),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Y){for(let ft=0;ft<Y.removed.length;ft++){let pt=Y.removed[ft],Ct=S.indexOf(pt);Ct>=0&&(S[Ct]=null,A[Ct].disconnect(pt))}for(let ft=0;ft<Y.added.length;ft++){let pt=Y.added[ft],Ct=S.indexOf(pt);if(Ct===-1){for(let It=0;It<A.length;It++)if(It>=S.length){S.push(pt),Ct=It;break}else if(S[It]===null){S[It]=pt,Ct=It;break}if(Ct===-1)break}let mt=A[Ct];mt&&mt.connect(pt)}}function O(Y,ft){ft===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ft.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ft=Y.near,pt=Y.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),D.near=U.near=E.near=ft,D.far=U.far=E.far=pt,(F!==D.near||V!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,V=D.far),D.layers.mask=Y.layers.mask|6,E.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Ct=Y.parent,mt=D.cameras;O(D,Ct);for(let It=0;It<mt.length;It++)O(mt[It],Ct);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),R(Y,D,Ct)};function R(Y,ft,pt){pt===null?Y.matrix.copy(ft.matrixWorld):(Y.matrix.copy(pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ft.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ft.projectionMatrix),Y.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=wo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return x[Y]};let K=null;function lt(Y,ft){if(u=ft.getViewerPose(c||o),p=ft,u!==null){let pt=u.views;h!==null&&(t.setRenderTargetFramebuffer(v,h.framebuffer),t.setRenderTarget(v));let Ct=!1;pt.length!==D.cameras.length&&(D.cameras.length=0,Ct=!0);for(let Ot=0;Ot<pt.length;Ot++){let Wt=pt[Ot],Bt=null;if(h!==null)Bt=h.getViewport(Wt);else{let gt=d.getViewSubImage(f,Wt);Bt=gt.viewport,Ot===0&&(t.setRenderTargetTextures(v,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(v))}let j=N[Ot];j===void 0&&(j=new Yn,j.layers.enable(Ot),j.viewport=new Re,N[Ot]=j),j.matrix.fromArray(Wt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Wt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Ot===0&&(D.matrix.copy(j.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ct===!0&&D.cameras.push(j)}let mt=i.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ot=d.getDepthInformation(pt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,i.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ot=0;Ot<pt.length;Ot++){let Wt=pt[Ot].camera;if(Wt){let Bt=x[Wt];Bt||(Bt=new za,x[Wt]=Bt);let j=d.getCameraImage(Wt);Bt.sourceTexture=j}}}}for(let pt=0;pt<A.length;pt++){let Ct=S[pt],mt=A[pt];Ct!==null&&mt!==void 0&&mt.update(Ct,ft,c||o)}K&&K(Y,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Lt=new i0;Lt.setAnimationLoop(lt),this.setAnimationLoop=function(Y){K=Y},this.dispose=function(){}}},F1=new be,d0=new ne;d0.set(-1,0,0,0,1,0,0,0,1);function O1(r,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,gd(r)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,y,b,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),d(m,x)):x.isMeshPhongMaterial?(s(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),f(m,x),x.isMeshPhysicalMaterial&&h(m,x,v)):x.isMeshMatcapMaterial?(s(m,x),p(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),_(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===mn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===mn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(F1.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(d0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=b*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function h(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===mn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function B1(r,t,e,n){let i={},s={};function o(y,b){let v=b.program;n.uniformBlockBinding(y,v,i[y.id])}function a(y,b){let v=i[y.id];v===void 0&&(p(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(y,A);let S=t.render.frame;s[y.id]!==S&&(c(y),s[y.id]=S)}function l(y){let b=r.createBuffer(),v=y.__size,A=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,v,A),r.bindBuffer(r.UNIFORM_BUFFER,null),b}function c(y){let b=i[y.id],v=y.uniforms,A=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let S=0,g=v.length;S<g;S++){let M=v[S];if(Array.isArray(M))for(let P=0,E=M.length;P<E;P++)u(M[P],S,P,A);else u(M,S,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(y,b,v,A){if(f(y,b,v,A)===!0){let S=y.__offset,g=y.value;if(Array.isArray(g)){let M=0;for(let P=0;P<g.length;P++){let E=g[P],U=_(E,!0);d(E,y.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,y.__data)}}function d(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function f(y,b,v,A){let S=y.value,g=b+"_"+v;if(Array.isArray(S)){A[g]===void 0&&(A[g]=[]);let M=A[g],P=!1;for(let E=0;E<S.length;E++)h(S[E],M,E)===!0&&(P=!0);return P}return h(S,A,g)}function h(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let A=b[v];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let b=y.uniforms,v=0,A=16;for(let g=0,M=b.length;g<M;g++){let P=Array.isArray(b[g])?b[g]:[b[g]];for(let E=0,U=P.length;E<U;E++){let N=P[E],D=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(b[g])||Array.isArray(N.value),V=v;for(let z=0,H=D.length;z<H;z++){let O=D[z],R=_(O,F),K=v%A,lt=K%R.boundary,Lt=K+lt;v+=lt,Lt!==0&&A-Lt<R.storage&&(v+=A-Lt),z===0&&(V=v),v+=R.storage}let q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((v-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let S=v%A;return S>0&&(v+=A-S),y.__size=v,y.__cache={},this}function _(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let b=y.target;b.removeEventListener("dispose",m),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function x(){for(let y in i)r.deleteBuffer(i[y]);i={},s={}}return{bind:o,update:a,dispose:x}}var z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rr=null;function k1(){return rr===null&&(rr=new Ua(z1,16,16,ts,Gi),rr.name="DFG_LUT",rr.minFilter=Fn,rr.magFilter=Fn,rr.wrapS=Ji,rr.wrapT=Ji,rr.generateMipmaps=!1,rr.needsUpdate=!0),rr}var ih=class{constructor(t={}){let{canvas:e=Sg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Jn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=h,m=new Set([Mu,yu,vu]),x=new Set([Jn,ki,ko,Ds,gu,_u]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,g=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,U=!1,N=null,D=null,F=null,V=null;this._outputColorSpace=Un;let q=0,z=0,H=null,O=-1,R=null,K=new Re,lt=new Re,Lt=null,Y=new ce(0),ft=0,pt=e.width,Ct=e.height,mt=1,It=null,ie=null,Ot=new Re(0,0,pt,Ct),Wt=new Re(0,0,pt,Ct),Bt=!1,j=new Yr,gt=new qc,ut=!1,G=!1,vt=new be,Jt=new k,Gt=new Re,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Q(){return H===null?mt:1}let I=n;function wt(w,B){return e.getContext(w,B)}let Tt,Et,st,kt,St,Vt,C,T,W,ct,it,yt,bt,Z,et,Mt,Ut,L,tt,ht,_t,Rt,ot;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),I===null){let B="webgl2";if(I=wt(B,w),I===null)throw wt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(w){throw e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Kt("WebGLRenderer: "+w.message),w}function xt(){Tt=new KS(I),Tt.init(),_t=new D1(I,Tt),Et=new kS(I,Tt,t,_t),st=new I1(I,Tt),Et.reversedDepthBuffer&&f&&st.buffers.depth.setReversed(!0),D=I.createFramebuffer(),F=I.createFramebuffer(),V=I.createFramebuffer(),kt=new tb(I),St=new _1,Vt=new L1(I,Tt,st,St,Et,_t,kt),C=new $S(E),T=new jv(I),Rt=new BS(I,T),W=new QS(I,T,kt,Rt),ct=new nb(I,W,T,Rt,kt),L=new eb(I,Et,Vt),et=new GS(St),it=new g1(E,C,Tt,Et,Rt,et),yt=new O1(E,St),bt=new v1,Z=new w1(Tt),Ut=new OS(E,C,st,ct,p,l),Mt=new P1(E,ct,Et),ot=new B1(I,kt,Et,st),tt=new zS(I,Tt,kt),ht=new jS(I,Tt,kt),kt.programs=it.programs,E.capabilities=Et,E.extensions=Tt,E.properties=St,E.renderLists=bt,E.shadowMap=Mt,E.state=st,E.info=kt}_!==Jn&&(P=new rb(_,e.width,e.height,a,i,s));let nt=new Ud(E,I);this.xr=nt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(w){w===void 0||w===mt||(mt=w,this.setSize(pt,Ct,!1))},this.getSize=function(w){return w.set(pt,Ct)},this.setSize=function(w,B,$=!0){if(nt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=w,Ct=B,e.width=Math.floor(w*mt),e.height=Math.floor(B*mt),$===!0&&(e.style.width=w+"px",e.style.height=B+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(pt*mt,Ct*mt).floor()},this.setDrawingBufferSize=function(w,B,$){pt=w,Ct=B,mt=$,e.width=Math.floor(w*$),e.height=Math.floor(B*$),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(_===Jn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(K)},this.getViewport=function(w){return w.copy(Ot)},this.setViewport=function(w,B,$,X){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,B,$,X),st.viewport(K.copy(Ot).multiplyScalar(Q()).round())},this.getScissor=function(w){return w.copy(Wt)},this.setScissor=function(w,B,$,X){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,B,$,X),st.scissor(lt.copy(Wt).multiplyScalar(Q()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(w){st.setScissorTest(Bt=w)},this.setOpaqueSort=function(w){It=w},this.setTransparentSort=function(w){ie=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,$=!0){let X=0;if(w){let J=!1;if(H!==null){let Dt=H.texture.format;J=m.has(Dt)}if(J){let Dt=H.texture.type,qt=x.has(Dt),Nt=Ut.getClearColor(),zt=Ut.getClearAlpha(),$t=Nt.r,te=Nt.g,de=Nt.b;qt?(y[0]=$t,y[1]=te,y[2]=de,y[3]=zt,I.clearBufferuiv(I.COLOR,0,y)):(b[0]=$t,b[1]=te,b[2]=de,b[3]=zt,I.clearBufferiv(I.COLOR,0,b))}else X|=I.COLOR_BUFFER_BIT}B&&(X|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),P!==null&&P.dispose(),Ut.dispose(),bt.dispose(),Z.dispose(),Vt.dispose(),St.dispose(),C.dispose(),ct.dispose(),W.dispose(),Rt.dispose(),ot.dispose(),it.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Ae),nt.removeEventListener("sessionend",xe),en.stop()};function at(w){w.preventDefault(),fd("WebGLRenderer: Context Lost."),U=!0}function dt(){fd("WebGLRenderer: Context Restored."),U=!1;let w=kt.autoReset,B=Mt.enabled,$=Mt.autoUpdate,X=Mt.needsUpdate,J=Mt.type;xt(),kt.autoReset=w,Mt.enabled=B,Mt.autoUpdate=$,Mt.needsUpdate=X,Mt.type=J}function rt(w){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Pt(w){let B=w.target;B.removeEventListener("dispose",Pt),le(B)}function le(w){ee(w),St.remove(w)}function ee(w){let B=St.get(w).programs;B!==void 0&&(B.forEach(function($){it.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&it.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,$,X,J,Dt){B===null&&(B=Xt);let qt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Nt=vi(w,B,$,X,J);st.setMaterial(X,qt);let zt=$.index,$t=1;if(X.wireframe===!0){if(zt=W.getWireframeAttribute($),zt===void 0)return;$t=2}let te=$.drawRange,de=$.attributes.position,Zt=te.start*$t,fe=(te.start+te.count)*$t;Dt!==null&&(Zt=Math.max(Zt,Dt.start*$t),fe=Math.min(fe,(Dt.start+Dt.count)*$t)),zt!==null?(Zt=Math.max(Zt,0),fe=Math.min(fe,zt.count)):de!=null&&(Zt=Math.max(Zt,0),fe=Math.min(fe,de.count));let Xe=fe-Zt;if(Xe<0||Xe===1/0)return;Rt.setup(J,X,Nt,$,zt);let Le,Ce=tt;if(zt!==null&&(Le=T.get(zt),Ce=ht,Ce.setIndex(Le)),J.isMesh)X.wireframe===!0?(st.setLineWidth(X.wireframeLinewidth*Q()),Ce.setMode(I.LINES)):Ce.setMode(I.TRIANGLES);else if(J.isLine){let yn=X.linewidth;yn===void 0&&(yn=1),st.setLineWidth(yn*Q()),J.isLineSegments?Ce.setMode(I.LINES):J.isLineLoop?Ce.setMode(I.LINE_LOOP):Ce.setMode(I.LINE_STRIP)}else J.isPoints?Ce.setMode(I.POINTS):J.isSprite&&Ce.setMode(I.TRIANGLES);if(J.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let yn=J._multiDrawStarts,Yt=J._multiDrawCounts,Nn=J._multiDrawCount,_e=zt?T.get(zt).bytesPerElement:1,ms=St.get(X).currentProgram.getUniforms();for(let Mn=0;Mn<Nn;Mn++)ms.setValue(I,"_gl_DrawID",Mn),Ce.render(yn[Mn]/_e,Yt[Mn])}else if(J.isInstancedMesh)Ce.renderInstances(Zt,Xe,J.count);else if($.isInstancedBufferGeometry){let yn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Yt=Math.min($.instanceCount,yn);Ce.renderInstances(Zt,Xe,Yt)}else Ce.render(Zt,Xe)};function Ue(w,B,$,X){N!==null&&w.isNodeMaterial&&N.setObject(X,w),ut===!0&&et.setState(w,$,!1),w.transparent===!0&&w.side===Zn&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,ii(w,B,X),w.side=Qr,w.needsUpdate=!0,ii(w,B,X),w.side=Zn):ii(w,B,X)}this.compile=function(w,B,$=null){$===null&&($=w),N!==null&&N.renderStart(w,B,$),S=Z.get($),S.init(B),M.push(S),$.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),w!==$&&w.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),G=this.localClippingEnabled,ut=et.init(this.clippingPlanes,G),ut===!0&&et.setGlobalState(this.clippingPlanes,B),N!==null&&Mt.render(S.state.shadowsArray,$,B);let X=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Dt=J.material;if(Dt)if(Array.isArray(Dt))for(let qt=0;qt<Dt.length;qt++){let Nt=Dt[qt];Ue(Nt,$,B,J),X.add(Nt)}else Ue(Dt,$,B,J),X.add(Dt)}),S=M.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(w,B,$=null){let X=this.compile(w,B,$);return new Promise(J=>{function Dt(){if(X.forEach(function(qt){let zt=St.get(qt).currentProgram;(zt===void 0||zt.isReady())&&X.delete(qt)}),X.size===0){J(w);return}setTimeout(Dt,10)}Tt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let $e=null;function Fe(w){$e&&$e(w)}function Ae(){en.stop()}function xe(){en.start()}let en=new i0;en.setAnimationLoop(Fe),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(w){$e=w,nt.setAnimationLoop(w),w===null?en.stop():en.start()},nt.addEventListener("sessionstart",Ae),nt.addEventListener("sessionend",xe),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;N!==null&&N.renderStart(w,B);let $=nt.enabled===!0&&nt.isPresenting===!0,X=P!==null&&(H===null||$)&&P.begin(E,H);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(B),B=nt.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,B,H),S=Z.get(w,M.length),S.init(B),S.state.textureUnits=Vt.getTextureUnits(),M.push(S),vt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?gt.setFromArrayCamera(B):j.setFromProjectionMatrix(vt,Mi,B.reversedDepth),G=this.localClippingEnabled,ut=et.init(this.clippingPlanes,G),A=bt.get(w,g.length),A.init(),g.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let qt=E.xr.getDepthSensingMesh();qt!==null&&Ee(qt,B,-1/0,E.sortObjects)}Ee(w,B,0,E.sortObjects),A.finish(),N!==null&&N.updateLights(S.state.lightsArray),E.sortObjects===!0&&A.sort(It,ie),jt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,jt&&Ut.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),ut===!0&&et.beginShadows();let J=S.state.shadowsArray;if(Mt.render(J,w,B),ut===!0&&et.endShadows(),(X&&P.hasRenderPass())===!1){let qt=A.opaque,Nt=A.transmissive;if(S.setupLights(),B.isArrayCamera){let zt=B.cameras;if(Nt.length>0)for(let $t=0,te=zt.length;$t<te;$t++){let de=zt[$t];ni(qt,Nt,w,de)}jt&&Ut.render(w);for(let $t=0,te=zt.length;$t<te;$t++){let de=zt[$t];vn(A,w,de,de.viewport)}}else Nt.length>0&&ni(qt,Nt,w,B),jt&&Ut.render(w),vn(A,w,B)}H!==null&&z===0&&(Vt.updateMultisampleRenderTarget(H),Vt.updateRenderTargetMipmap(H)),X&&P.end(E),w.isScene===!0&&w.onAfterRender(E,w,B),Rt.resetDefaultState(),O=-1,R=null,M.pop(),M.length>0?(S=M[M.length-1],Vt.setTextureUnits(S.state.textureUnits),ut===!0&&et.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,N!==null&&N.renderEnd()};function Ee(w,B,$,X){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let qt=B.isArrayCamera?gt:j;if(!w.frustumCulled||w.intersectsFrustum(qt)){X&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);let Nt=ct.update(w),zt=w.material;zt.visible&&A.push(w,Nt,zt,$,Gt.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let qt=B.isArrayCamera?gt:j;if(!w.frustumCulled||w.intersectsFrustum(qt)){let Nt=ct.update(w),zt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Gt.copy(Nt.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(zt)){let $t=Nt.groups;for(let te=0,de=$t.length;te<de;te++){let Zt=$t[te],fe=zt[Zt.materialIndex];fe&&fe.visible&&A.push(w,Nt,fe,$,Gt.z,Zt,B)}}else zt.visible&&A.push(w,Nt,zt,$,Gt.z,null,B)}}}let Dt=w.children;for(let qt=0,Nt=Dt.length;qt<Nt;qt++)Ee(Dt[qt],B,$,X)}function vn(w,B,$,X){let{opaque:J,transmissive:Dt,transparent:qt}=w;S.setupLightsView($),ut===!0&&et.setGlobalState(E.clippingPlanes,$),X&&st.viewport(K.copy(X)),J.length>0&&He(J,B,$),Dt.length>0&&He(Dt,B,$),qt.length>0&&He(qt,B,$),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function ni(w,B,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Zt=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new ai(1,1,{generateMipmaps:!0,type:Zt?Gi:Jn,minFilter:Ls,samples:Math.max(4,Et.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Dt=S.state.transmissionRenderTarget[X.id],qt=X.viewport||K;Dt.setSize(qt.z*E.transmissionResolutionScale,qt.w*E.transmissionResolutionScale);let Nt=E.getRenderTarget(),zt=E.getActiveCubeFace(),$t=E.getActiveMipmapLevel();E.setRenderTarget(Dt),E.getClearColor(Y),ft=E.getClearAlpha(),ft<1&&E.setClearColor(16777215,.5),E.clear(),jt&&Ut.render($);let te=E.toneMapping;E.toneMapping=nr;let de=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),ut===!0&&et.setGlobalState(E.clippingPlanes,X),He(w,$,X),Vt.updateMultisampleRenderTarget(Dt),Vt.updateRenderTargetMipmap(Dt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let fe=0,Xe=B.length;fe<Xe;fe++){let Le=B[fe],{object:Ce,geometry:yn,material:Yt,group:Nn}=Le;if(Yt.side===Zn&&Ce.layers.test(X.layers)){let _e=Yt.side;Yt.side=mn,Yt.needsUpdate=!0,Ke(Ce,$,X,yn,Yt,Nn),Yt.side=_e,Yt.needsUpdate=!0,Zt=!0}}Zt===!0&&(Vt.updateMultisampleRenderTarget(Dt),Vt.updateRenderTargetMipmap(Dt))}E.setRenderTarget(Nt,zt,$t),E.setClearColor(Y,ft),de!==void 0&&(X.viewport=de),E.toneMapping=te}function He(w,B,$){let X=B.isScene===!0?B.overrideMaterial:null;for(let J=0,Dt=w.length;J<Dt;J++){let qt=w[J],{object:Nt,geometry:zt,group:$t}=qt,te=qt.material;te.allowOverride===!0&&X!==null&&(te=X),Nt.layers.test($.layers)&&Ke(Nt,B,$,zt,te,$t)}}function Ke(w,B,$,X,J,Dt){N!==null&&J.isNodeMaterial&&N.setObject(w,J),w.onBeforeRender(E,B,$,X,J,Dt),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(E,B,$,X,w,Dt),J.transparent===!0&&J.side===Zn&&J.forceSinglePass===!1?(J.side=mn,J.needsUpdate=!0,E.renderBufferDirect($,B,X,J,w,Dt),J.side=Qr,J.needsUpdate=!0,E.renderBufferDirect($,B,X,J,w,Dt),J.side=Zn):E.renderBufferDirect($,B,X,J,w,Dt),w.onAfterRender(E,B,$,X,J,Dt)}function nn(w){let B=0;for(let $ of w)$.texture!==null&&B++;return B}function ii(w,B,$){B.isScene!==!0&&(B=Xt);let X=St.get(w),J=S.state.lights,Dt=S.state.shadowsArray,qt=J.state.version,Nt=it.getParameters(w,J.state,Dt,B,$,S.state.lightProbeGridArray),zt=it.getProgramCacheKey(Nt),$t=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let te=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=C.get(w.envMap||X.environment,te),X.envMapRotation=X.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,$t===void 0&&(w.addEventListener("dispose",Pt),$t=new Map,X.programs=$t,X.programVariants=new Map);let de=$t.get(zt);if(de!==void 0){if(X.currentProgram===de&&X.lightsStateVersion===qt)return We(w,Nt),de}else Nt.uniforms=it.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,$,Nt),w.onBeforeCompile(Nt,E),de=it.acquireProgram(Nt,zt),$t.set(zt,de),X.uniforms=Nt.uniforms;let Zt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Zt.clippingPlanes=et.uniform),We(w,Nt),X.needsLights=jl(w),X.lightsStateVersion=qt,X.needsLights&&(Zt.ambientLightColor.value=J.state.ambient,Zt.sunLights.value=J.state.sun,Zt.sunLightShadows.value=J.state.sunShadow,Zt.directionalLights.value=J.state.directional,Zt.directionalLightShadows.value=J.state.directionalShadow,Zt.spotLights.value=J.state.spot,Zt.spotLightShadows.value=J.state.spotShadow,Zt.rectAreaLights.value=J.state.rectArea,Zt.ltc_1.value=J.state.rectAreaLTC1,Zt.ltc_2.value=J.state.rectAreaLTC2,Zt.pointLights.value=J.state.point,Zt.pointLightShadows.value=J.state.pointShadow,Zt.hemisphereLights.value=J.state.hemi,Zt.sunShadowMatrix.value=J.state.sunShadowMatrix,Zt.sunShadowCascade.value=J.state.sunShadowCascade,Zt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Zt.spotLightMatrix.value=J.state.spotLightMatrix,Zt.spotLightMap.value=J.state.spotLightMap,Zt.pointShadowMatrix.value=J.state.pointShadowMatrix),X.numLightProbeGrids=nn(S.state.lightProbeGridArray),X.currentProgram=de,X.uniformsList=null,de}function io(w,B,$,X,J){let Dt=St.get(w),qt=Dt.currentProgram.id+","+X+","+J,Nt=Dt.programVariants.get(qt);return Nt===void 0?(Nt=ii(w,B,$),Dt.programVariants.set(qt,Nt)):(Dt.currentProgram=Nt,Dt.uniformsList=null,Dt.outputColorSpace=X,Dt.toneMapping=J),Nt}function rn(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Go.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function We(w,B){let $=St.get(w);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function vi(w,B,$,X,J){B.isScene!==!0&&(B=Xt),Vt.resetTextureUnits();let Dt=B.fog,qt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Nt=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:pe.workingColorSpace,zt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,$t=C.get(X.envMap||qt,zt),te=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,de=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Zt=!!$.morphAttributes.position,fe=!!$.morphAttributes.normal,Xe=!!$.morphAttributes.color,Le=nr;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Le=E.toneMapping);let Ce=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yn=Ce!==void 0?Ce.length:0,Yt=St.get(X),Nn=S.state.lights;if(ut===!0&&(G===!0||w!==R)){let De=w===R&&X.id===O;et.setState(X,w,De)}let _e=!1,ms=!1;X.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==Nn.state.version||J.isBatchedMesh&&Yt.batching===!1||!J.isBatchedMesh&&Yt.batching===!0||J.isBatchedMesh&&Yt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Yt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Yt.instancing===!1||!J.isInstancedMesh&&Yt.instancing===!0||J.isSkinnedMesh&&Yt.skinning===!1||!J.isSkinnedMesh&&Yt.skinning===!0||J.isInstancedMesh&&Yt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Yt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Yt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Yt.instancingMorph===!1&&J.morphTexture!==null||Yt.envMap!==$t||X.fog===!0&&Yt.fog!==Dt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==et.numPlanes||Yt.numIntersection!==et.numIntersection)||Yt.vertexAlphas!==te||Yt.vertexTangents!==de||Yt.morphTargets!==Zt||Yt.morphNormals!==fe||Yt.morphColors!==Xe||Yt.morphTargetsCount!==yn||Yt.numLightProbeGrids!==nn(S.state.lightProbeGridArray)?_e=!0:(Yt.outputColorSpace!==Nt||Yt.toneMapping!==Le)&&(ms=!0):(_e=!0,Yt.__version=X.version);let Mn=Yt.currentProgram;(_e===!0||ms===!0)&&(Mn=ms===!0?io(X,B,J,Nt,Le):ii(X,B,J),N&&X.isNodeMaterial&&N.onUpdateProgram(X,Mn,Yt));let tc=!1,Gr=!1,gs=!1,ge=Mn.getUniforms(),un=Yt.uniforms;if(st.useProgram(Mn.program)&&(tc=!0,Gr=!0,gs=!0),X.id!==O&&(O=X.id,Gr=!0),tc||R!==w){st.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ge.setValue(I,"projectionMatrix",w.projectionMatrix),ge.setValue(I,"viewMatrix",w.matrixWorldInverse);let sn=ge.map.cameraPosition;sn!==void 0&&sn.setValue(I,Jt.setFromMatrixPosition(w.matrixWorld)),Et.logarithmicDepthBuffer&&ge.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ge.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),R!==w&&(R=w,Gr=!0,gs=!0)}if(Yt.needsLights&&(Nn.state.sunShadowMap.length>0&&ge.setValue(I,"sunShadowMap",Nn.state.sunShadowMap,Vt),Nn.state.directionalShadowMap.length>0&&ge.setValue(I,"directionalShadowMap",Nn.state.directionalShadowMap,Vt),Nn.state.spotShadowMap.length>0&&ge.setValue(I,"spotShadowMap",Nn.state.spotShadowMap,Vt),Nn.state.pointShadowMap.length>0&&ge.setValue(I,"pointShadowMap",Nn.state.pointShadowMap,Vt)),J.isSkinnedMesh){ge.setOptional(I,J,"bindMatrix"),ge.setOptional(I,J,"bindMatrixInverse");let De=J.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ge.setValue(I,"boneTexture",De.boneTexture,Vt))}J.isBatchedMesh&&(ge.setOptional(I,J,"batchingTexture"),ge.setValue(I,"batchingTexture",J._matricesTexture,Vt),ge.setOptional(I,J,"batchingIdTexture"),ge.setValue(I,"batchingIdTexture",J._indirectTexture,Vt),ge.setOptional(I,J,"batchingColorTexture"),J._colorsTexture!==null&&ge.setValue(I,"batchingColorTexture",J._colorsTexture,Vt));let Li=$.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&L.update(J,$,Mn),(Gr||Yt.receiveShadow!==J.receiveShadow)&&(Yt.receiveShadow=J.receiveShadow,ge.setValue(I,"receiveShadow",J.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(un.envMapIntensity.value=B.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=k1()),Gr){if(ge.setValue(I,"toneMappingExposure",E.toneMappingExposure),Yt.needsLights&&_a(un,gs),Dt&&X.fog===!0&&yt.refreshFogUniforms(un,Dt),yt.refreshMaterialUniforms(un,X,mt,Ct,S.state.transmissionRenderTarget[w.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let De=v,sn=0;for(let qi of S.state.lightProbeGridArray)qi.texture!==null&&(De.textures[sn]=qi.texture,De.min[sn]=qi.boundingBox.min,De.max[sn]=qi.boundingBox.max,De.resolution[sn]=qi.resolution,De.intensity[sn]=qi.intensity,sn++);for(let qi in De)De[qi].length=sn;un.probesSH.value=De.textures,un.probesMin.value=De.min,un.probesMax.value=De.max,un.probesResolution.value=De.resolution,un.probesIntensity.value=De.intensity}Go.upload(I,rn(Yt),un,Vt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Go.upload(I,rn(Yt),un,Vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ge.setValue(I,"center",J.center),ge.setValue(I,"modelViewMatrix",J.modelViewMatrix),ge.setValue(I,"normalMatrix",J.normalMatrix),ge.setValue(I,"modelMatrix",J.matrixWorld),X.uniformsGroups!==void 0){let De=X.uniformsGroups;for(let sn=0,qi=De.length;sn<qi;sn++){let om=De[sn];ot.update(om,Mn),ot.bind(om,Mn)}}return Mn}function _a(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function jl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,B,$){let X=St.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),St.get(w.texture).__webglTexture=B,St.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let $=St.get(w);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,$=0){H=w,q=B,z=$;let X=null,J=!1,Dt=!1;if(w){let Nt=St.get(w);if(Nt.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(I.FRAMEBUFFER,Nt.__webglFramebuffer),K.copy(w.viewport),lt.copy(w.scissor),Lt=w.scissorTest,st.viewport(K),st.scissor(lt),st.setScissorTest(Lt),O=-1;return}else if(Nt.__webglFramebuffer===void 0)Vt.setupRenderTarget(w);else if(Nt.__hasExternalTextures)Vt.rebindTextures(w,St.get(w.texture).__webglTexture,St.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let te=w.depthTexture;if(Nt.__boundDepthTexture!==te){if(te!==null&&St.has(te)&&(w.width!==te.image.width||w.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(w)}}let zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Dt=!0);let $t=St.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($t[B])?X=$t[B][$]:X=$t[B],J=!0):w.samples>0&&Vt.useMultisampledRTT(w)===!1?X=St.get(w).__webglMultisampledFramebuffer:Array.isArray($t)?X=$t[$]:X=$t,K.copy(w.viewport),lt.copy(w.scissor),Lt=w.scissorTest}else K.copy(Ot).multiplyScalar(mt).round(),lt.copy(Wt).multiplyScalar(mt).round(),Lt=Bt;if($!==0&&(X=D),st.bindFramebuffer(I.FRAMEBUFFER,X)&&st.drawBuffers(w,X),st.viewport(K),st.scissor(lt),st.setScissorTest(Lt),J){let Nt=St.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Nt.__webglTexture,$)}else if(Dt){let Nt=B;for(let zt=0;zt<w.textures.length;zt++){let $t=St.get(w.textures[zt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+zt,$t.__webglTexture,$,Nt)}}else if(w!==null&&$!==0){let Nt=St.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Nt.__webglTexture,$)}O=-1};function kr(w){let B=St.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Et.textureFormatReadable(w.format),B.__typeReadable=Et.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,$,X,J,Dt,qt,Nt=0){if(!(w&&w.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&qt!==void 0&&(zt=zt[qt]),Array.isArray(zt)&&(zt=zt[0]),zt){let $t=st.getBoundFramebuffer(I.READ_FRAMEBUFFER);st.bindFramebuffer(I.READ_FRAMEBUFFER,zt);try{let te=w.textures[Nt],de=te.format,Zt=te.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Nt);let fe=kr(te);if(fe.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-X&&$>=0&&$<=w.height-J&&I.readPixels(B,$,X,J,_t.convert(de),_t.convert(Zt),Dt)}finally{st.bindFramebuffer(I.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(w,B,$,X,J,Dt,qt,Nt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&qt!==void 0&&(zt=zt[qt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(B>=0&&B<=w.width-X&&$>=0&&$<=w.height-J){let $t=st.getBoundFramebuffer(I.READ_FRAMEBUFFER);st.bindFramebuffer(I.READ_FRAMEBUFFER,zt);let te=w.textures[Nt],de=te.format,Zt=te.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Nt);let fe=kr(te);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Xe),I.bufferData(I.PIXEL_PACK_BUFFER,Dt.byteLength,I.STREAM_READ),I.readPixels(B,$,X,J,_t.convert(de),_t.convert(Zt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),st.bindFramebuffer(I.READ_FRAMEBUFFER,$t);let Le=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Tg(I,Le,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Xe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Dt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Xe),I.deleteSync(Le),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,$=0){let X=Math.pow(2,-$),J=Math.floor(w.image.width*X),Dt=Math.floor(w.image.height*X),qt=B!==null?B.x:0,Nt=B!==null?B.y:0;Vt.setTexture2D(w,0),st.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,qt,Nt,J,Dt),st.unbindTexture()},this.copyTextureToTexture=function(w,B,$=null,X=null,J=0,Dt=0){let qt,Nt,zt,$t,te,de,Zt,fe,Xe,Le=w.isCompressedTexture?w.mipmaps[Dt]:w.image;if($!==null)qt=$.max.x-$.min.x,Nt=$.max.y-$.min.y,zt=$.isBox3?$.max.z-$.min.z:1,$t=$.min.x,te=$.min.y,de=$.isBox3?$.min.z:0;else{let ge=Math.pow(2,-J);qt=Math.floor(w.width*ge),Nt=Math.floor(w.height*ge),w.isDataArrayTexture?zt=Le.depth:w.isData3DTexture?zt=Math.floor(Le.depth*ge):zt=1,$t=0,te=0,de=0}X!==null?(Zt=X.x,fe=X.y,Xe=X.z):(Zt=0,fe=0,Xe=0);let Ce=_t.convert(B.format),yn=_t.convert(B.type),Yt;B.isData3DTexture?(Vt.setTexture3D(B,0),Yt=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Vt.setTexture2DArray(B,0),Yt=I.TEXTURE_2D_ARRAY):(Vt.setTexture2D(B,0),Yt=I.TEXTURE_2D),st.activeTexture(I.TEXTURE0),st.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),st.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),st.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let Nn=st.getParameter(I.UNPACK_ROW_LENGTH),_e=st.getParameter(I.UNPACK_IMAGE_HEIGHT),ms=st.getParameter(I.UNPACK_SKIP_PIXELS),Mn=st.getParameter(I.UNPACK_SKIP_ROWS),tc=st.getParameter(I.UNPACK_SKIP_IMAGES);st.pixelStorei(I.UNPACK_ROW_LENGTH,Le.width),st.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Le.height),st.pixelStorei(I.UNPACK_SKIP_PIXELS,$t),st.pixelStorei(I.UNPACK_SKIP_ROWS,te),st.pixelStorei(I.UNPACK_SKIP_IMAGES,de);let Gr=w.isDataArrayTexture||w.isData3DTexture,gs=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let ge=St.get(w),un=St.get(B),Li=St.get(ge.__renderTarget),De=St.get(un.__renderTarget);st.bindFramebuffer(I.READ_FRAMEBUFFER,Li.__webglFramebuffer),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let sn=0;sn<zt;sn++)Gr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(w).__webglTexture,J,de+sn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(B).__webglTexture,Dt,Xe+sn)),I.blitFramebuffer($t,te,$t+qt,te+Nt,Zt,fe,Zt+qt,fe+Nt,I.DEPTH_BUFFER_BIT,I.NEAREST);st.bindFramebuffer(I.READ_FRAMEBUFFER,null),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||St.has(w)){let ge=St.get(w),un=St.get(B);st.bindFramebuffer(I.READ_FRAMEBUFFER,F),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,V);for(let Li=0;Li<zt;Li++)Gr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ge.__webglTexture,J,de+Li):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ge.__webglTexture,J),gs?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,un.__webglTexture,Dt,Xe+Li):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,un.__webglTexture,Dt),J!==0?I.blitFramebuffer($t,te,$t+qt,te+Nt,Zt,fe,Zt+qt,fe+Nt,I.COLOR_BUFFER_BIT,I.NEAREST):gs?I.copyTexSubImage3D(Yt,Dt,Zt,fe,Xe+Li,$t,te,qt,Nt):I.copyTexSubImage2D(Yt,Dt,Zt,fe,$t,te,qt,Nt);st.bindFramebuffer(I.READ_FRAMEBUFFER,null),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else gs?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Yt,Dt,Zt,fe,Xe,qt,Nt,zt,Ce,yn,Le.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Yt,Dt,Zt,fe,Xe,Le.width,Le.height,zt,Ce,Le.data):I.texSubImage3D(Yt,Dt,Zt,fe,Xe,qt,Nt,zt,Ce,yn,Le):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Dt,Zt,fe,qt,Nt,Ce,yn,Le.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Dt,Zt,fe,Le.width,Le.height,Ce,Le.data):I.texSubImage2D(I.TEXTURE_2D,Dt,Zt,fe,qt,Nt,Ce,yn,Le);st.pixelStorei(I.UNPACK_ROW_LENGTH,Nn),st.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_e),st.pixelStorei(I.UNPACK_SKIP_PIXELS,ms),st.pixelStorei(I.UNPACK_SKIP_ROWS,Mn),st.pixelStorei(I.UNPACK_SKIP_IMAGES,tc),Dt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&I.generateMipmap(Yt),st.unbindTexture()},this.initRenderTarget=function(w){St.get(w).__webglFramebuffer===void 0&&Vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Vt.setTextureCube(w,0):w.isData3DTexture?Vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Vt.setTexture2DArray(w,0):Vt.setTexture2D(w,0),st.unbindTexture()},this.resetState=function(){q=0,z=0,H=null,st.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function Ar(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function S0(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var jn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Sl={duration:.5,overwrite:!1,delay:0},Qd,gn,Oe,Ti=1e8,we=1/Ti,Wd=Math.PI*2,G1=Wd/4,V1=0,b0=Math.sqrt,H1=Math.cos,W1=Math.sin,ln=function(t){return typeof t=="string"},qe=function(t){return typeof t=="function"},Cr=function(t){return typeof t=="number"},_h=function(t){return typeof t>"u"},lr=function(t){return typeof t=="object"},Qn=function(t){return t!==!1},jd=function(){return typeof window<"u"},oh=function(t){return qe(t)||ln(t)},T0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},En=Array.isArray,X1=/random\([^)]+\)/g,q1=/,\s*/g,p0=/(?:-?\.?\d|\.)+/gi,tp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,zs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Od=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ep=/[+-]=-?[.\d]+/,Y1=/[^,'"\[\]\s]+/gi,Z1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ge,or,Xd,np,fi={},uh={},w0,A0=function(t){return(uh=qo(t,fi))&&Cn},xh=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},bl=function(t,e){return!e&&console.warn(t)},E0=function(t,e){return t&&(fi[t]=e)&&uh&&(uh[t]=e)||fi},Tl=function(){return 0},J1={suppressEvents:!0,isStart:!0,kill:!1},ah={suppressEvents:!0,kill:!1},$1={suppressEvents:!0},ip={},ns=[],qd={},C0,$n={},Bd={},m0=30,lh=[],rp="",sp=function(t){var e=t[0],n,i;if(lr(e)||qe(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=lh.length;i--&&!lh[i].targetTest(e););n=lh[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new cp(t[i],n)))||t.splice(i,1);return t},is=function(t){return t._gsap||sp(wi(t))[0]._gsap},op=function(t,e,n){return(n=t[e])&&qe(n)?t[e]():_h(n)&&t.getAttribute&&t.getAttribute(e)||n},zn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ye=function(t){return Math.round(t*1e5)/1e5||0},ke=function(t){return Math.round(t*1e7)/1e7||0},ks=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},K1=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},hh=function(){var t=ns.length,e=ns.slice(0),n,i;for(qd={},ns.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},ap=function(t){return!!(t._initted||t._startAt||t.add)},R0=function(t,e,n,i){ns.length&&!gn&&hh(),t.render(e,n,i||!!(gn&&e<0&&ap(t))),ns.length&&!gn&&hh()},P0=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Y1).length<2?e:ln(t)?t.trim():t},I0=function(t){return t},di=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Q1=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},qo=function(t,e){for(var n in e)t[n]=e[n];return t},g0=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=lr(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},fh=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},vl=function(t){var e=t.parent||Ge,n=t.keyframes?Q1(En(t.keyframes)):di;if(Qn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},j1=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},L0=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},vh=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},rs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Fs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},tT=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Yd=function(t,e,n,i){return t._startAt&&(gn?t._startAt.revert(ah):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},eT=function r(t){return!t||t._ts&&r(t.parent)},_0=function(t){return t._repeat?Yo(t._tTime,t=t.duration()+t._rDelay)*t:0},Yo=function(t,e){var n=Math.floor(t=ke(t/e));return t&&n===t?n-1:n},dh=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},yh=function(t){return t._end=ke(t._start+(t._tDur/Math.abs(t._ts||t._rts||we)||0))},Mh=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=ke(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),yh(t),n._dirty||Fs(n,t)),t},D0=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=dh(t.rawTime(),e),(!e._dur||Cl(0,e.totalDuration(),n)-e._tTime>we)&&e.render(n,!0)),Fs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-we}},ar=function(t,e,n,i){return e.parent&&rs(e),e._start=ke((Cr(n)?n:!n&&ph(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Ge?bi(t,n,e):t._time)+e._delay),e._end=ke(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),L0(t,e,"_first","_last",t._sort?"_start":0),ph(e)||(t._recent=e),i||D0(t,e),t._ts<0&&Mh(t,t._tTime),t},N0=function(t,e){return(fi.ScrollTrigger||xh("scrollTrigger",e))&&fi.ScrollTrigger.create(e,t)},U0=function(t,e,n,i,s){if(fp(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!gn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&C0!==Kn.frame)return ns.push(t),t._lazy=[s,i],1},nT=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},ph=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},iT=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&nT(t)&&!(!t._initted&&ph(t))||(t._ts<0||t._dp._ts<0)&&!ph(t))?0:1,a=t._rDelay,l=0,c,u,d;if(a&&t._repeat&&(l=Cl(0,t._tDur,e),u=Yo(l,a),t._yoyo&&u&1&&(o=1-o),u!==Yo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||gn||i||t._zTime===we||!e&&t._zTime){if(!t._initted&&U0(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?we:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Yd(t,e,n,!0),t._onUpdate&&!n&&hi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&hi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&rs(t,1),!n&&!gn&&(hi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},rT=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Zo=function(t,e,n,i){var s=t._repeat,o=ke(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:ke(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Mh(t,t._tTime=t._tDur*a),t.parent&&yh(t),n||Fs(t.parent,t),t},x0=function(t){return t instanceof An?Fs(t):Zo(t,t._dur)},sT={_start:0,endTime:Tl,totalDuration:Tl},bi=function r(t,e,n){var i=t.labels,s=t._recent||sT,o=t.duration()>=Ti?s.endTime(!1):t._dur,a,l,c;return ln(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(En(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},yl=function(t,e,n){var i=Cr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Qn(l.vars.inherit)&&l.parent;o.immediateRender=Qn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new Je(e[0],o,e[s+1])},ss=function(t,e){return t||t===0?e(t):e},Cl=function(t,e,n){return n<t?t:n>e?e:n},_n=function(t,e){return!ln(t)||!(e=Z1.exec(t))?"":e[1]},oT=function(t,e,n){return ss(n,function(i){return Cl(t,e,i)})},Zd=[].slice,F0=function(t,e){return t&&lr(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&lr(t[0]))&&!t.nodeType&&t!==or},aT=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return ln(i)&&!e||F0(i,1)?(s=n).push.apply(s,wi(i)):n.push(i)})||n},wi=function(t,e,n){return Oe&&!e&&Oe.selector?Oe.selector(t):ln(t)&&!n&&(Xd||!Jo())?Zd.call((e||np).querySelectorAll(t),0):En(t)?aT(t,n):F0(t)?Zd.call(t,0):t?[t]:[]},Jd=function(t){return t=wi(t)[0]||bl("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return wi(e,n.querySelectorAll?n:n===t?bl("Invalid scope")||np.createElement("div"):t)}},O0=function(t){return t.sort(function(){return .5-Math.random()})},B0=function(t){if(qe(t))return t;var e=lr(t)?t:{each:t},n=Os(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,d=i;return ln(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(f,h,p){var _=(p||e).length,m=o[_],x,y,b,v,A,S,g,M,P;if(!m){if(P=e.grid==="auto"?0:(e.grid||[1,Ti])[1],!P){for(g=-Ti;g<(g=p[P++].getBoundingClientRect().left)&&P<_;);P<_&&P--}for(m=o[_]=[],x=l?Math.min(P,_)*u-.5:i%P,y=P===Ti?0:l?_*d/P-.5:i/P|0,g=0,M=Ti,S=0;S<_;S++)b=S%P-x,v=y-(S/P|0),m[S]=A=c?Math.abs(c==="y"?v:b):b0(b*b+v*v),A>g&&(g=A),A<M&&(M=A);i==="random"&&O0(m),m.max=g-M,m.min=M,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(P>_?_-1:c?c==="y"?_/P:P:Math.max(P,_/P))||0)*(i==="edges"?-1:1),m.b=_<0?s-_:s,m.u=_n(e.amount||e.each)||0,n=n&&_<0?yT(n):n}return _=(m[f]-m.min)/m.max||0,ke(m.b+(n?n(_):_)*m.v)+m.u}},$d=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=ke(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Cr(n)?0:_n(n))}},z0=function(t,e){var n=En(t),i,s;return!n&&lr(t)&&(i=n=t.radius||Ti,t.values?(t=wi(t.values),(s=!Cr(t[0]))&&(i*=i)):t=$d(t.increment)),ss(e,n?qe(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ti,u=0,d=t.length,f,h;d--;)s?(f=t[d].x-a,h=t[d].y-l,f=f*f+h*h):f=Math.abs(t[d]-a),f<c&&(c=f,u=d);return u=!i||c<=i?t[u]:o,s||u===o||Cr(o)?u:u+_n(o)}:$d(t))},k0=function(t,e,n,i){return ss(En(t)?!e:n===!0?!!(n=0):!i,function(){return En(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},lT=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},cT=function(t,e){return function(n){return t(parseFloat(n))+(e||_n(n))}},uT=function(t,e,n){return V0(t,e,0,1,n)},G0=function(t,e,n){return ss(n,function(i){return t[~~e(i)]})},hT=function r(t,e,n){var i=e-t;return En(t)?G0(t,r(0,t.length),e):ss(n,function(s){return(i+(s-t)%i)%i+t})},fT=function r(t,e,n){var i=e-t,s=i*2;return En(t)?G0(t,r(0,t.length-1),e):ss(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},$o=function(t){return t.replace(X1,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(q1);return k0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},V0=function(t,e,n,i,s){var o=e-t,a=i-n;return ss(s,function(l){return n+((l-t)/o*a||0)})},dT=function r(t,e,n,i){var s=isNaN(t+e)?0:function(h){return(1-h)*t+h*e};if(!s){var o=ln(t),a={},l,c,u,d,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(En(t)&&!En(e)){for(u=[],d=t.length,f=d-2,c=1;c<d;c++)u.push(r(t[c-1],t[c]));d--,s=function(p){p*=d;var _=Math.min(f,~~p);return u[_](p-_)},n=e}else i||(t=qo(En(t)?[]:{},t));if(!u){for(l in e)up.call(a,t,l,"get",e[l]);s=function(p){return mp(p,a)||(o?t.p:t)}}}return ss(n,s)},v0=function(t,e,n){var i=t.labels,s=Ti,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},hi=function(t,e,n){var i=t.vars,s=i[e],o=Oe,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&ns.length&&hh(),a&&(Oe=a),u=l?s.apply(c,l):s.call(c),Oe=o,u},_l=function(t){return rs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!gn),t.progress()<1&&hi(t,"onInterrupt"),t},Xo,H0=[],W0=function(t){if(t)if(t=!t.name&&t.default||t,jd()||t.headless){var e=t.name,n=qe(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Tl,render:mp,add:up,kill:PT,modifier:RT,rawVars:0},o={targetTest:0,get:0,getSetter:Sh,aliases:{},register:0};if(Jo(),t!==i){if($n[e])return;di(i,di(fh(t,s),o)),qo(i.prototype,qo(s,fh(t,o))),$n[i.prop=e]=i,t.targetTest&&(lh.push(i),ip[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}E0(e,i),t.register&&t.register(Cn,i,kn)}else H0.push(t)},Pe=255,xl={aqua:[0,Pe,Pe],lime:[0,Pe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Pe],navy:[0,0,128],white:[Pe,Pe,Pe],olive:[128,128,0],yellow:[Pe,Pe,0],orange:[Pe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Pe,0,0],pink:[Pe,192,203],cyan:[0,Pe,Pe],transparent:[Pe,Pe,Pe,0]},zd=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Pe+.5|0},X0=function(t,e,n){var i=t?Cr(t)?[t>>16,t>>8&Pe,t&Pe]:0:xl.black,s,o,a,l,c,u,d,f,h,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),xl[t])i=xl[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Pe,i&Pe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Pe,t&Pe]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(p0),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=zd(l+1/3,s,o),i[1]=zd(l,s,o),i[2]=zd(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(tp),n&&i.length<4&&(i[3]=1),i}else i=t.match(p0)||xl.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/Pe,o=i[1]/Pe,a=i[2]/Pe,d=Math.max(s,o,a),f=Math.min(s,o,a),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===s?(o-a)/h+(o<a?6:0):d===o?(a-s)/h+2:(s-o)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},q0=function(t){var e=[],n=[],i=-1;return t.split(Er).forEach(function(s){var o=s.match(zs)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},y0=function(t,e,n){var i="",s=(t+i).match(Er),o=e?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return t;if(s=s.map(function(f){return(f=X0(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=q0(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(Er,"1").split(zs),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(Er),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},Er=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in xl)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),pT=/hsl[a]?\(/,lp=function(t){var e=t.join(" "),n;if(Er.lastIndex=0,Er.test(e))return n=pT.test(e),t[1]=y0(t[1],n),t[0]=y0(t[0],n,q0(t[1])),!0},wl,Kn=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,d,f,h,p=function _(m){var x=r()-i,y=m===!0,b,v,A,S;if((x>t||x<0)&&(n+=x-e),i+=x,A=i-n,b=A-o,(b>0||y)&&(S=++d.frame,f=A-d.time*1e3,d.time=A=A/1e3,o+=b+(b>=s?0:s-b),v=1),y||(l=c(_)),v)for(h=0;h<a.length;h++)a[h](A,f,S,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){w0&&(!Xd&&jd()&&(or=Xd=window,np=or.document||{},fi.gsap=Cn,(or.gsapVersions||(or.gsapVersions=[])).push(Cn.version),A0(uh||or.GreenSockGlobals||!or.gsap&&or||{}),H0.forEach(W0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},wl=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),wl=0,c=Tl},lagSmoothing:function(m,x){t=m||1/0,e=Math.min(x||33,t)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,x,y){var b=x?function(v,A,S,g){m(v,A,S,g),d.remove(b)}:m;return d.remove(m),a[y?"unshift":"push"](b),Jo(),b},remove:function(m,x){~(x=a.indexOf(m))&&a.splice(x,1)&&h>=x&&h--},_listeners:a},d})(),Jo=function(){return!wl&&Kn.wake()},me={},mT=/^[\d.\-M][\d.\-,\s]/,gT=/["']/g,_T=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(gT,"").trim():+c,i=l.substr(a+1).trim();return e},xT=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},vT=function(t){var e=(t+"").split("("),n=me[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[_T(e[1])]:xT(t).split(",").map(P0)):me._CE&&mT.test(t)?me._CE("",t):n},yT=function(t){return function(e){return 1-t(1-e)}},Os=function(t,e){return t&&(qe(t)?t:me[t]||vT(t))||e},Gs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return zn(t,function(a){me[a]=fi[a]=s,me[o=a.toLowerCase()]=n;for(var l in s)me[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=me[a+"."+l]=s[l]}),s},Y0=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},kd=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Wd*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*W1((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Y0(a);return s=Wd/s,l.config=function(c,u){return r(t,c,u)},l},Gd=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Y0(n);return i.config=function(s){return r(t,s)},i};zn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Gs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});me.Linear.easeNone=me.none=me.Linear.easeIn;Gs("Elastic",kd("in"),kd("out"),kd());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Gs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Gs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Gs("Circ",function(r){return-(b0(1-r*r)-1)});Gs("Sine",function(r){return r===1?1:-H1(r*G1)+1});Gs("Back",Gd("in"),Gd("out"),Gd());me.SteppedEase=me.steps=fi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-we;return function(a){return((i*Cl(0,o,a)|0)+s)*n}}};Sl.ease=me["quad.out"];zn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return rp+=r+","+r+"Params,"});var cp=function(t,e){this.id=V1++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:op,this.set=e?e.getSetter:Sh},Al=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Zo(this,+e.duration,1,1),this.data=e.data,Oe&&(this._ctx=Oe,Oe.data.push(this)),wl||Kn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Zo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Jo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Mh(this,n),!s._dp||s.parent||D0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ar(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===we||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),R0(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+_0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+_0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Yo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-we?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?dh(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-we?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Cl(-Math.abs(this._delay),a,s),i!==!1),yh(this),tT(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Jo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==we,o;if(s)for(this._tTime-=we,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+we){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=ke(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ar(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Qn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?dh(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=$1);var i=gn;return gn=n,ap(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),gn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,x0(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,x0(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(bi(this,n),Qn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Qn(i)),this._dur||(this._zTime=-we),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-we:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-we,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-we)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=qe(n)?n:I0,l=function(){var u=i.then;i.then=null,s&&s(),qe(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){_l(this)},r})();di(Al.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-we,_prom:0,_ps:!1,_rts:1});var An=(function(r){S0(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Qn(n.sortChildren),Ge&&ar(n.parent||Ge,Ar(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&N0(Ar(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return yl(0,arguments,this),this},e.from=function(i,s,o){return yl(1,arguments,this),this},e.fromTo=function(i,s,o,a){return yl(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,vl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Je(i,s,bi(this,o),1),this},e.call=function(i,s,o){return ar(this,Je.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Je(i,o,bi(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,vl(o).immediateRender=Qn(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,d){return a.startAt=o,vl(a).immediateRender=Qn(a.immediateRender),this.staggerTo(i,s,a,l,c,u,d)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:ke(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,h,p,_,m,x,y,b,v,A,S,g;if(this!==Ge&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,v=this._start,b=this._ts,x=!b,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(f=ke(u%m),u===l?(_=this._repeat,f=c):(A=ke(u/m),_=~~A,_&&_===A&&(f=c,_--),f>c&&(f=c)),A=Yo(this._tTime,m),!a&&this._tTime&&A!==_&&this._tTime-A*m-this._dur<=0&&(A=_),S&&_&1&&(f=c-f,g=1),_!==A&&!this._lock){var M=S&&A&1,P=M===(S&&_&1);if(_<A&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(g?0:ke(_*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&hi(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,A=_),a&&a!==this._time||x!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!x)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=rT(this,ke(a),ke(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!A&&(hi(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(h=this._first;h;){if(p=h._next,(h._act||f>=h._start)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,o),f!==this._time||!this._ts&&!x){y=0,p&&(u+=this._zTime=-we);break}}h=p}else{h=this._last;for(var E=i<0?i:f;h;){if(p=h._prev,(h._act||E<=h._end)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(E-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(E-h._start)*h._ts,s,o||gn&&ap(h)),f!==this._time||!this._ts&&!x){y=0,p&&(u+=this._zTime=E?-we:we);break}}h=p}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-we)._zTime=f>=a?1:-1,this._ts))return this._start=v,yh(this),this.render(i,s,o);this._onUpdate&&!s&&hi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(v===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&rs(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(hi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Cr(s)||(s=bi(this,s,i)),!(i instanceof Al)){if(En(i))return i.forEach(function(a){return o.add(a,s)}),this;if(ln(i))return this.addLabel(i,s);if(qe(i))i=Je.delayedCall(0,i);else return this}return this!==i?ar(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ti);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Je?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return ln(i)?this.removeLabel(i):qe(i)?this.killTweensOf(i):(i.parent===this&&vh(this,i),i===this._recent&&(this._recent=this._last),Fs(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ke(Kn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=bi(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=Je.delayedCall(0,s||Tl,o);return a.data="isPause",this._hasPause=1,ar(this,a,bi(this,i))},e.removePause=function(i){var s=this._first;for(i=bi(this,i);s;)s._start===i&&s.data==="isPause"&&rs(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)es!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=wi(i),l=this._first,c=Cr(s),u;l;)l instanceof Je?K1(l._targets,a)&&(c?(!es||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=bi(o,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,p=Je.to(o,di({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||we,onStart:function(){if(o.pause(),!h){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Zo(p,m,0,1).render(p._time,!0,!0),h=1}u&&u.apply(p,d||[])}},s));return f?p.render(0):p},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,di({startAt:{time:bi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),v0(this,bi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),v0(this,bi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+we)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=ke(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Fs(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Fs(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ti,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ar(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=ke(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Zo(o,o===Ge&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ge._ts&&(R0(Ge,dh(i,Ge)),C0=Kn.frame),Kn.frame>=m0){m0+=jn.autoSleep||120;var s=Ge._first;if((!s||!s._ts)&&jn.autoSleep&&Kn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Kn.sleep()}}},t})(Al);di(An.prototype,{_lock:0,_hasPause:0,_forcing:0});var MT=function(t,e,n,i,s,o,a){var l=new kn(this._pt,t,e,0,1,pp,null,s),c=0,u=0,d,f,h,p,_,m,x,y;for(l.b=n,l.e=i,n+="",i+="",(x=~i.indexOf("random("))&&(i=$o(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),f=n.match(Od)||[];d=Od.exec(i);)p=d[0],_=i.substring(c,d.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),p!==f[u++]&&(m=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:p.charAt(1)==="="?ks(m,p)-m:parseFloat(p)-m,m:h&&h<4?Math.round:0},c=Od.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(ep.test(i)||x)&&(l.e=0),this._pt=l,l},up=function(t,e,n,i,s,o,a,l,c,u){qe(i)&&(i=i(s||0,t,o));var d=t[e],f=n!=="get"?n:qe(d)?c?t[e.indexOf("set")||!qe(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,h=qe(d)?c?AT:J0:dp,p;if(ln(i)&&(~i.indexOf("random(")&&(i=$o(i)),i.charAt(1)==="="&&(p=ks(f,i)+(_n(f)||0),(p||p===0)&&(i=p))),!u||f!==i||Kd)return!isNaN(f*i)&&i!==""?(p=new kn(this._pt,t,e,+f||0,i-(f||0),typeof d=="boolean"?CT:$0,0,h),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!d&&!(e in t)&&xh(e,i),MT.call(this,t,e,f,i,h,l||jn.stringFilter,c))},ST=function(t,e,n,i,s){if(qe(t)&&(t=Ml(t,s,e,n,i)),!lr(t)||t.style&&t.nodeType||En(t)||T0(t))return ln(t)?Ml(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Ml(t[a],s,e,n,i);return o},hp=function(t,e,n,i,s,o){var a,l,c,u;if($n[t]&&(a=new $n[t]).init(s,a.rawVars?e[t]:ST(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new kn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Xo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},es,Kd,fp=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,h=i.autoRevert,p=t._dur,_=t._startAt,m=t._targets,x=t.parent,y=x&&x.data==="nested"?x.vars.targets:m,b=t._overwrite==="auto"&&!Qd,v=t.timeline,A=i.easeReverse||d,S,g,M,P,E,U,N,D,F,V,q,z,H;if(v&&(!f||!s)&&(s="none"),t._ease=Os(s,Sl.ease),t._rEase=A&&(Os(A)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||f&&!i.stagger){if(D=m[0]?is(m[0]).harness:0,z=D&&i[D.prop],S=fh(i,ip),_&&(_._zTime<0&&_.progress(1),e<0&&u&&a&&!h?_.render(-1,!0):_.revert(u&&p?ah:J1),_._lazy=0),o){if(rs(t._startAt=Je.set(m,di({data:"isStart",overwrite:!1,parent:x,immediateRender:!0,lazy:!_&&Qn(l),startAt:null,delay:0,onUpdate:c&&function(){return hi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(gn||!a&&!h)&&t._startAt.revert(ah),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&p&&!_){if(e&&(a=!1),M=di({overwrite:!1,data:"isFromStart",lazy:a&&!_&&Qn(l),immediateRender:a,stagger:0,parent:x},S),z&&(M[D.prop]=z),rs(t._startAt=Je.set(m,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(gn?t._startAt.revert(ah):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,we,we);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&Qn(l)||l&&!p,g=0;g<m.length;g++){if(E=m[g],N=E._gsap||sp(m)[g]._gsap,t._ptLookup[g]=V={},qd[N.id]&&ns.length&&hh(),q=y===m?g:y.indexOf(E),D&&(F=new D).init(E,z||S,t,q,y)!==!1&&(t._pt=P=new kn(t._pt,E,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(O){V[O]=P}),F.priority&&(U=1)),!D||z)for(M in S)$n[M]&&(F=hp(M,S,t,q,E,y))?F.priority&&(U=1):V[M]=P=up.call(t,E,M,"get",S[M],q,y,0,i.stringFilter);t._op&&t._op[g]&&t.kill(E,t._op[g]),b&&t._pt&&(es=t,Ge.killTweensOf(E,V,t.globalTime(e)),H=!t.parent,es=0),t._pt&&l&&(qd[N.id]=1)}U&&gp(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!H,f&&e<=0&&v.render(Ti,!0,!0)},bT=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,f,h;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,h=t._targets.length;h--;){if(u=f[h][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Kd=1,t.vars[e]="+=0",fp(t,a),Kd=0,l?bl(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=Ye(n)+_n(d.e)),d.b&&(d.b=u.s+_n(d.b))},TT=function(t,e){var n=t[0]?is(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=qo({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},wT=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(En(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Ml=function(t,e,n,i,s){return qe(t)?t.call(e,n,i,s):ln(t)&&~t.indexOf("random(")?$o(t):t},mh=rp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Z0={};zn(mh+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Z0[r]=1});mh=mh.split(",");var Je=(function(r){S0(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:vl(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,x=i.parent||Ge,y=(En(n)||T0(n)?Cr(n[0]):"length"in i)?[n]:wi(n),b,v,A,S,g,M,P,E;if(a._targets=y.length?sp(y):bl("GSAP target "+n+" not found. https://gsap.com",!jn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,p||f||oh(c)||oh(u)){i=a.vars;var U=i.easeReverse||i.yoyoEase;if(b=a.timeline=new An({data:"nested",defaults:_||{},targets:x&&x.data==="nested"?x.vars.targets:y}),b.kill(),b.parent=b._dp=Ar(a),b._start=0,f||oh(c)||oh(u)){if(S=y.length,P=f&&B0(f),lr(f))for(g in f)~mh.indexOf(g)&&(E||(E={}),E[g]=f[g]);for(v=0;v<S;v++)A=fh(i,Z0),A.stagger=0,U&&(A.easeReverse=U),E&&qo(A,E),M=y[v],A.duration=+Ml(c,Ar(a),v,M,y),A.delay=(+Ml(u,Ar(a),v,M,y)||0)-a._delay,!f&&S===1&&A.delay&&(a._delay=u=A.delay,a._start+=u,A.delay=0),b.to(M,A,P?P(v,M,y):0),b._ease=me.none;b.duration()?c=u=0:a.timeline=0}else if(p){vl(di(b.vars.defaults,{ease:"none"})),b._ease=Os(p.ease||i.ease||"none");var N=0,D,F,V;if(En(p))p.forEach(function(q){return b.to(y,q,">")}),b.duration();else{A={};for(g in p)g==="ease"||g==="easeEach"||wT(g,p[g],A,p.easeEach);for(g in A)for(D=A[g].sort(function(q,z){return q.t-z.t}),N=0,v=0;v<D.length;v++)F=D[v],V={ease:F.e,duration:(F.t-(v?D[v-1].t:0))/100*c},V[g]=F.v,b.to(y,V,N),N+=V.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||a.duration(c=b.duration())}else a.timeline=0;return h===!0&&!Qd&&(es=Ar(a),Ge.killTweensOf(y),es=0),ar(x,Ar(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!p&&a._start===ke(x._time)&&Qn(d)&&eT(Ar(a))&&x.data!=="nested")&&(a._tTime=-we,a.render(Math.max(0,-u)||0)),m&&N0(Ar(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-we&&!u?l:i<we?0:i,f,h,p,_,m,x,y,b;if(!c)iT(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,b=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(f=ke(d%_),d===l?(p=this._repeat,f=c):(m=ke(d/_),p=~~m,p&&p===m?(f=c,p--):f>c&&(f=c)),x=this._yoyo&&p&1,x&&(f=c-f),m=Yo(this._tTime,_),f===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!x&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(ke(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(U0(this,u?i:f,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var v=f<a;if(v!==this._inv){var A=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=A?(v?-1:1)/A:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!m&&(hi(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(y,h.d),h=h._next;b&&b.render(i<0?i:b._dur*b._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Yd(this,i,s,o),hi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&hi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Yd(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&rs(this,1),!s&&!(u&&!a)&&(d||a||x)&&(hi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){wl||Kn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||fp(this,c),u=this._ease(c/this._dur),bT(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Mh(this,0),this.parent||L0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?_l(this):this.scrollTrigger&&this.scrollTrigger.kill(!!gn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,es&&es.vars.overwrite!==!0)._first||_l(this),this.parent&&o!==this.timeline.totalDuration()&&Zo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?wi(i):a,c=this._ptLookup,u=this._pt,d,f,h,p,_,m,x;if((!s||s==="all")&&j1(a,l))return s==="all"&&(this._pt=0),_l(this);for(d=this._op=this._op||[],s!=="all"&&(ln(s)&&(_={},zn(s,function(y){return _[y]=1}),s=_),s=TT(a,s)),x=a.length;x--;)if(~l.indexOf(a[x])){f=c[x],s==="all"?(d[x]=s,p=f,h={}):(h=d[x]=d[x]||{},p=s);for(_ in p)m=f&&f[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&vh(this,m,"_pt"),delete f[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&_l(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return yl(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return yl(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Ge.killTweensOf(i,s,o)},t})(Al);di(Je.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});zn("staggerTo,staggerFrom,staggerFromTo",function(r){Je[r]=function(){var t=new An,e=Zd.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var dp=function(t,e,n){return t[e]=n},J0=function(t,e,n){return t[e](n)},AT=function(t,e,n,i){return t[e](i.fp,n)},ET=function(t,e,n){return t.setAttribute(e,n)},Sh=function(t,e){return qe(t[e])?J0:_h(t[e])&&t.setAttribute?ET:dp},$0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},CT=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},pp=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},mp=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},RT=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},PT=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?vh(this,e,"_pt"):e.dep||(n=1),e=i;return!n},IT=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},gp=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},kn=(function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||$0,this.d=l||this,this.set=c||dp,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=IT,this.m=n,this.mt=s,this.tween=i},r})();zn(rp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return ip[r]=1});fi.TweenMax=fi.TweenLite=Je;fi.TimelineLite=fi.TimelineMax=An;Ge=new An({sortChildren:!1,defaults:Sl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});jn.stringFilter=lp;var Bs=[],ch={},LT=[],M0=0,DT=0,Vd=function(t){return(ch[t]||LT).map(function(e){return e()})},El=function(){var t=Date.now(),e=[];t-M0>2&&(Vd("matchMediaInit"),Bs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=or.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Vd("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),M0=t,Vd("matchMedia"))},K0=(function(){function r(e,n){this.selector=n&&Jd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=DT++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){qe(n)&&(s=i,i=n,n=qe);var o=this,a=function(){var c=Oe,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=Jd(s)),Oe=o,d=i.apply(o,arguments),qe(d)&&o._r.push(d),Oe=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===qe?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Oe;Oe=null,n(this),Oe=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Je&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof An?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Je)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Bs.length;o--;)Bs[o].id===this.id&&Bs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(El):a.removeEventListener("change",El)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),NT=(function(){function r(e){this.contexts=[],this.scope=e,Oe&&Oe.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){lr(n)||(n={matches:n});var o=new K0(0,s||this.scope),a=o.conditions={},l,c,u;Oe&&!o.selector&&(o.selector=Oe.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=or.matchMedia(n[c]),l&&(Bs.indexOf(o)<0&&Bs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(El):l.addEventListener("change",El),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),gh={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return W0(i)})},timeline:function(t){return new An(t)},getTweensOf:function(t,e){return Ge.getTweensOf(t,e)},getProperty:function(t,e,n,i){ln(t)&&(t=wi(t)[0]);var s=is(t||{}).get,o=n?I0:P0;return n==="native"&&(n=""),t&&(e?o(($n[e]&&$n[e].get||s)(t,e,n,i)):function(a,l,c){return o(($n[a]&&$n[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=wi(t),t.length>1){var i=t.map(function(u){return Cn.quickSetter(u,e,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}t=t[0]||{};var o=$n[e],a=is(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var d=new o;Xo._pt=0,d.init(t,n?u+n:u,Xo,0,[t]),d.render(1,d),Xo._pt&&mp(1,Xo)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=Cn.to(t,di((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return Ge.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Os(t.ease,Sl.ease)),g0(Sl,t||{})},config:function(t){return g0(jn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!$n[a]&&!fi[a]&&bl(e+" effect requires "+a+" plugin.")}),Bd[e]=function(a,l,c){return n(wi(a),di(l||{},s),c)},o&&(An.prototype[e]=function(a,l,c){return this.add(Bd[e](a,lr(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){me[t]=Os(e)},parseEase:function(t,e){return arguments.length?Os(t,e):me},getById:function(t){return Ge.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new An(t),i,s;for(n.smoothChildTiming=Qn(t.smoothChildTiming),Ge.remove(n),n._dp=0,n._time=n._tTime=Ge._time,i=Ge._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Je&&i.vars.onComplete===i._targets[0]))&&ar(n,i,i._start-i._delay),i=s;return ar(Ge,n,0),n},context:function(t,e){return t?new K0(t,e):Oe},matchMedia:function(t){return new NT(t)},matchMediaRefresh:function(){return Bs.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||El()},addEventListener:function(t,e){var n=ch[t]||(ch[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=ch[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:hT,wrapYoyo:fT,distribute:B0,random:k0,snap:z0,normalize:uT,getUnit:_n,clamp:oT,splitColor:X0,toArray:wi,selector:Jd,mapRange:V0,pipe:lT,unitize:cT,interpolate:dT,shuffle:O0},install:A0,effects:Bd,ticker:Kn,updateRoot:An.updateRoot,plugins:$n,globalTimeline:Ge,core:{PropTween:kn,globals:E0,Tween:Je,Timeline:An,Animation:Al,getCache:is,_removeLinkedListItem:vh,reverting:function(){return gn},context:function(t){return t&&Oe&&(Oe.data.push(t),t._ctx=Oe),Oe},suppressOverwrites:function(t){return Qd=t}}};zn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return gh[r]=Je[r]});Kn.add(An.updateRoot);Xo=gh.to({},{duration:0});var UT=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},FT=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=UT(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},Hd=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(ln(s)&&(l={},zn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}FT(a,s)}}}},Cn=gh.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)gn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Hd("roundProps",$d),Hd("modifiers"),Hd("snap",z0))||gh;Je.version=An.version=Cn.version="3.15.1";w0=1;jd()&&Jo();var OT=me.Power0,BT=me.Power1,zT=me.Power2,kT=me.Power3,GT=me.Power4,VT=me.Linear,HT=me.Quad,WT=me.Cubic,XT=me.Quart,qT=me.Quint,YT=me.Strong,ZT=me.Elastic,JT=me.Back,$T=me.SteppedEase,KT=me.Bounce,QT=me.Sine,jT=me.Expo,tw=me.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Q0,os,Qo,Sp,Xs,ew,j0,bp,nw=function(){return typeof window<"u"},Pr={},Ws=180/Math.PI,jo=Math.PI/180,Ko=Math.atan2,t_=1e8,Tp=/([A-Z])/g,iw=/(left|right|width|margin|padding|x)/i,rw=/[\s,\(]\S/,cr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},xp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},sw=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},ow=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},aw=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},lw=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},l_=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},c_=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},cw=function(t,e,n){return t.style[e]=n},uw=function(t,e,n){return t.style.setProperty(e,n)},hw=function(t,e,n){return t._gsap[e]=n},fw=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},dw=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},pw=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Ve="transform",ti=Ve+"Origin",mw=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Pr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=cr[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Rr(i,a)}):this.tfm[t]=o.x?o[t]:Rr(i,t),t===ti&&(this.tfm.zOrigin=o.zOrigin);else return cr.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(Ve)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ti,e,"")),t=Ve}(s||e)&&this.props.push(t,e,s[t])},u_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},gw=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Tp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=bp(),(!s||!s.isStart)&&!n[Ve]&&(u_(n),i.zOrigin&&n[ti]&&(n[ti]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},h_=function(t,e){var n={target:t,props:[],revert:gw,save:mw};return t._gsap||Cn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},f_,vp=function(t,e){var n=os.createElementNS?os.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):os.createElement(t);return n&&n.style?n:os.createElement(t)},pi=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Tp,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,ta(e)||e,1)||""},e_="O,Moz,ms,Ms,Webkit".split(","),ta=function(t,e,n){var i=e||Xs,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(e_[o]+t in s););return o<0?null:(o===3?"ms":o>=0?e_[o]:"")+t},yp=function(){nw()&&window.document&&(Q0=window,os=Q0.document,Qo=os.documentElement,Xs=vp("div")||{style:{}},ew=vp("div"),Ve=ta(Ve),ti=Ve+"Origin",Xs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",f_=!!ta("perspective"),bp=Cn.core.reverting,Sp=1)},n_=function(t){var e=t.ownerSVGElement,n=vp("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Qo.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Qo.removeChild(n),s},i_=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},d_=function(t){var e,n;try{e=t.getBBox()}catch{e=n_(t),n=1}return e&&(e.width||e.height)||n||(e=n_(t)),e&&!e.width&&!e.x&&!e.y?{x:+i_(t,["x","cx","x1"])||0,y:+i_(t,["y","cy","y1"])||0,width:0,height:0}:e},p_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&d_(t))},ls=function(t,e){if(e){var n=t.style,i;e in Pr&&e!==ti&&(e=Ve),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Tp,"-$1").toLowerCase())):n.removeAttribute(e)}},as=function(t,e,n,i,s,o){var a=new kn(t._pt,e,n,0,1,o?c_:l_);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},r_={deg:1,rad:1,turn:1},_w={grid:1,flex:1},cs=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Xs.style,l=iw.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",h=i==="%",p,_,m,x;if(i===o||!s||r_[i]||r_[o])return s;if(o!=="px"&&!f&&(s=r(t,e,n,"px")),x=t.getCTM&&p_(t),(h||o==="%")&&(Pr[e]||~e.indexOf("adius")))return p=x?t.getBBox()[l?"width":"height"]:t[u],Ye(h?s/p*d:s/100*p);if(a[l?"width":"height"]=d+(f?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,x&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===os||!_.appendChild)&&(_=os.body),m=_._gsap,m&&h&&m.width&&l&&m.time===Kn.time&&!m.uncache)return Ye(s/m.width*d);if(h&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=d+i,p=t[u],y?t.style[e]=y:ls(t,e)}else(h||o==="%")&&!_w[pi(_,"display")]&&(a.position=pi(t,"position")),_===t&&(a.position="static"),_.appendChild(Xs),p=Xs[u],_.removeChild(Xs),a.position="absolute";return l&&h&&(m=is(_),m.time=Kn.time,m.width=_[u]),Ye(f?p*s/d:p&&s?d/p*s:0)},Rr=function(t,e,n,i){var s;return Sp||yp(),e in cr&&e!=="transform"&&(e=cr[e],~e.indexOf(",")&&(e=e.split(",")[0])),Pr[e]&&e!=="transform"?(s=Il(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Th(pi(t,ti))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=bh[e]&&bh[e](t,e,n)||pi(t,e)||op(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?cs(t,e,s,n)+n:s},xw=function(t,e,n,i){if(!n||n==="none"){var s=ta(e,t,1),o=s&&pi(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=pi(t,"borderTopColor"))}var a=new kn(this._pt,t.style,e,0,1,pp),l=0,c=0,u,d,f,h,p,_,m,x,y,b,v,A;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=pi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=pi(t,e)||i,_?t.style[e]=_:ls(t,e)),u=[n,i],lp(u),n=u[0],i=u[1],f=n.match(zs)||[],A=i.match(zs)||[],A.length){for(;d=zs.exec(i);)m=d[0],y=i.substring(l,d.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(_=f[c++]||"")&&(h=parseFloat(_)||0,v=_.substr((h+"").length),m.charAt(1)==="="&&(m=ks(h,m)+v),x=parseFloat(m),b=m.substr((x+"").length),l=zs.lastIndex-b.length,b||(b=b||jn.units[e]||v,l===i.length&&(i+=b,a.e+=b)),v!==b&&(h=cs(t,e,_,b)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:h,c:x-h,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?c_:l_;return ep.test(i)&&(a.e=0),this._pt=a,a},s_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},vw=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=s_[n]||n,e[1]=s_[i]||i,e.join(" ")},yw=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Pr[a]&&(l=1,a=a==="transformOrigin"?ti:Ve),ls(n,a);l&&(ls(n,Ve),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Il(n,1),o.uncache=1,u_(i)))}},bh={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new kn(t._pt,e,n,0,0,yw);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Pl=[1,0,0,1,0,0],m_={},g_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},o_=function(t){var e=pi(t,Ve);return g_(e)?Pl:e.substr(7).match(tp).map(Ye)},wp=function(t,e){var n=t._gsap||is(t),i=t.style,s=o_(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Pl:s):(s===Pl&&!t.offsetParent&&t!==Qo&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Qo.appendChild(t)),s=o_(t),l?i.display=l:ls(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Qo.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Mp=function(t,e,n,i,s,o){var a=t._gsap,l=s||wp(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,h=l[0],p=l[1],_=l[2],m=l[3],x=l[4],y=l[5],b=e.split(" "),v=parseFloat(b[0])||0,A=parseFloat(b[1])||0,S,g,M,P;n?l!==Pl&&(g=h*m-p*_)&&(M=v*(m/g)+A*(-_/g)+(_*y-m*x)/g,P=v*(-p/g)+A*(h/g)-(h*y-p*x)/g,v=M,A=P):(S=d_(t),v=S.x+(~b[0].indexOf("%")?v/100*S.width:v),A=S.y+(~(b[1]||b[0]).indexOf("%")?A/100*S.height:A)),i||i!==!1&&a.smooth?(x=v-c,y=A-u,a.xOffset=d+(x*h+y*_)-x,a.yOffset=f+(x*p+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=A,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[ti]="0px 0px",o&&(as(o,a,"xOrigin",c,v),as(o,a,"yOrigin",u,A),as(o,a,"xOffset",d,a.xOffset),as(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+A)},Il=function(t,e){var n=t._gsap||new cp(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=pi(t,ti)||"0",u,d,f,h,p,_,m,x,y,b,v,A,S,g,M,P,E,U,N,D,F,V,q,z,H,O,R,K,lt,Lt,Y,ft;return u=d=f=_=m=x=y=b=v=0,h=p=1,n.svg=!!(t.getCTM&&p_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ve]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ve]!=="none"?l[Ve]:"")),i.scale=i.rotate=i.translate="none"),g=wp(t,n.svg),n.svg&&(n.uncache?(H=t.getBBox(),c=n.xOrigin-H.x+"px "+(n.yOrigin-H.y)+"px",z=""):z=!e&&t.getAttribute("data-svg-origin"),Mp(t,z||c,!!z||n.originIsAbsolute,n.smooth!==!1,g)),A=n.xOrigin||0,S=n.yOrigin||0,g!==Pl&&(U=g[0],N=g[1],D=g[2],F=g[3],u=V=g[4],d=q=g[5],g.length===6?(h=Math.sqrt(U*U+N*N),p=Math.sqrt(F*F+D*D),_=U||N?Ko(N,U)*Ws:0,y=D||F?Ko(D,F)*Ws+_:0,y&&(p*=Math.abs(Math.cos(y*jo))),n.svg&&(u-=A-(A*U+S*D),d-=S-(A*N+S*F))):(ft=g[6],Lt=g[7],R=g[8],K=g[9],lt=g[10],Y=g[11],u=g[12],d=g[13],f=g[14],M=Ko(ft,lt),m=M*Ws,M&&(P=Math.cos(-M),E=Math.sin(-M),z=V*P+R*E,H=q*P+K*E,O=ft*P+lt*E,R=V*-E+R*P,K=q*-E+K*P,lt=ft*-E+lt*P,Y=Lt*-E+Y*P,V=z,q=H,ft=O),M=Ko(-D,lt),x=M*Ws,M&&(P=Math.cos(-M),E=Math.sin(-M),z=U*P-R*E,H=N*P-K*E,O=D*P-lt*E,Y=F*E+Y*P,U=z,N=H,D=O),M=Ko(N,U),_=M*Ws,M&&(P=Math.cos(M),E=Math.sin(M),z=U*P+N*E,H=V*P+q*E,N=N*P-U*E,q=q*P-V*E,U=z,V=H),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,x=180-x),h=Ye(Math.sqrt(U*U+N*N+D*D)),p=Ye(Math.sqrt(q*q+ft*ft)),M=Ko(V,q),y=Math.abs(M)>2e-4?M*Ws:0,v=Y?1/(Y<0?-Y:Y):0),n.svg&&(z=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!g_(pi(t,Ve)),z&&t.setAttribute("transform",z))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(h*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=Ye(h),n.scaleY=Ye(p),n.rotation=Ye(_)+a,n.rotationX=Ye(m)+a,n.rotationY=Ye(x)+a,n.skewX=y+a,n.skewY=b+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ti]=Th(c)),n.xOffset=n.yOffset=0,n.force3D=jn.force3D,n.renderTransform=n.svg?Sw:f_?__:Mw,n.uncache=0,n},Th=function(t){return(t=t.split(" "))[0]+" "+t[1]},_p=function(t,e,n){var i=_n(e);return Ye(parseFloat(e)+parseFloat(cs(t,"x",n+"px",i)))+i},Mw=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,__(t,e)},Vs="0deg",Rl="0px",Hs=") ",__=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,x=n.force3D,y=n.target,b=n.zOrigin,v="",A=x==="auto"&&t&&t!==1||x===!0;if(b&&(d!==Vs||u!==Vs)){var S=parseFloat(u)*jo,g=Math.sin(S),M=Math.cos(S),P;S=parseFloat(d)*jo,P=Math.cos(S),o=_p(y,o,g*P*-b),a=_p(y,a,-Math.sin(S)*-b),l=_p(y,l,M*P*-b+b)}m!==Rl&&(v+="perspective("+m+Hs),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(A||o!==Rl||a!==Rl||l!==Rl)&&(v+=l!==Rl||A?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Hs),c!==Vs&&(v+="rotate("+c+Hs),u!==Vs&&(v+="rotateY("+u+Hs),d!==Vs&&(v+="rotateX("+d+Hs),(f!==Vs||h!==Vs)&&(v+="skew("+f+", "+h+Hs),(p!==1||_!==1)&&(v+="scale("+p+", "+_+Hs),y.style[Ve]=v||"translate(0, 0)"},Sw=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,x=n.yOffset,y=n.forceCSS,b=parseFloat(o),v=parseFloat(a),A,S,g,M,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=jo,c*=jo,A=Math.cos(l)*d,S=Math.sin(l)*d,g=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(u*=jo,P=Math.tan(c-u),P=Math.sqrt(1+P*P),g*=P,M*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),A*=P,S*=P)),A=Ye(A),S=Ye(S),g=Ye(g),M=Ye(M)):(A=d,M=f,S=g=0),(b&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(b=cs(h,"x",o,"px"),v=cs(h,"y",a,"px")),(p||_||m||x)&&(b=Ye(b+p-(p*A+_*g)+m),v=Ye(v+_-(p*S+_*M)+x)),(i||s)&&(P=h.getBBox(),b=Ye(b+i/100*P.width),v=Ye(v+s/100*P.height)),P="matrix("+A+","+S+","+g+","+M+","+b+","+v+")",h.setAttribute("transform",P),y&&(h.style[Ve]=P)},bw=function(t,e,n,i,s){var o=360,a=ln(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ws:1),c=l-i,u=i+c+"deg",d,f;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*t_)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*t_)%o-~~(c/o)*o)),t._pt=f=new kn(t._pt,e,n,i,c,sw),f.e=u,f.u="deg",t._props.push(n),f},a_=function(t,e){for(var n in e)t[n]=e[n];return t},Tw=function(t,e,n){var i=a_({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,f,h,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ve]=e,a=Il(n,1),ls(n,Ve),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ve],o[Ve]=e,a=Il(n,1),o[Ve]=c);for(l in Pr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=_n(c),p=_n(u),d=h!==p?cs(n,l,c,p):parseFloat(c),f=parseFloat(u),t._pt=new kn(t._pt,a,l,d,f-d,xp),t._pt.u=p||0,t._props.push(l));a_(a,i)};zn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});bh[t>1?"border"+r:r]=function(a,l,c,u,d){var f,h;if(arguments.length<4)return f=o.map(function(p){return Rr(a,p,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},o.forEach(function(p,_){return h[p]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,h,d)}});var Ap={name:"css",register:yp,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,d,f,h,p,_,m,x,y,b,v,A,S,g,M,P;Sp||yp(),this.styles=this.styles||h_(t),M=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(u=e[_],!($n[_]&&hp(_,e,n,i,t,s)))){if(h=typeof u,p=bh[_],h==="function"&&(u=u.call(n,i,t,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=$o(u)),p)p(this,t,_,u,n)&&(g=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),u+="",Er.lastIndex=0,Er.test(c)||(m=_n(c),x=_n(u),x?m!==x&&(c=cs(t,_,c,x)+x):m&&(u+=m)),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),M.push(_,0,a[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],ln(c)&&~c.indexOf("random(")&&(c=$o(c)),_n(c+"")||c==="auto"||(c+=jn.units[_]||_n(Rr(t,_))||""),(c+"").charAt(1)==="="&&(c=Rr(t,_))):c=Rr(t,_),f=parseFloat(c),y=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),d=parseFloat(u),_ in cr&&(_==="autoAlpha"&&(f===1&&Rr(t,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,a.visibility),as(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=cr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),b=_ in Pr,b){if(this.styles.save(_),P=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=pi(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var E=t.style.perspective;t.style.perspective=u,u=pi(t,"perspective"),E?t.style.perspective=E:ls(t,"perspective")}d=parseFloat(u)}if(v||(A=t._gsap,A.renderTransform&&!e.parseTransform||Il(t,e.parseTransform),S=e.smoothOrigin!==!1&&A.smooth,v=this._pt=new kn(this._pt,a,Ve,0,1,A.renderTransform,A,0,-1),v.dep=1),_==="scale")this._pt=new kn(this._pt,A,"scaleY",A.scaleY,(y?ks(A.scaleY,y+d):d)-A.scaleY||0,xp),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(ti,0,a[ti]),u=vw(u),A.svg?Mp(t,u,0,S,0,this):(x=parseFloat(u.split(" ")[2])||0,x!==A.zOrigin&&as(this,A,"zOrigin",A.zOrigin,x),as(this,a,_,Th(c),Th(u)));continue}else if(_==="svgOrigin"){Mp(t,u,1,S,0,this);continue}else if(_ in m_){bw(this,A,_,f,y?ks(f,y+u):u);continue}else if(_==="smoothOrigin"){as(this,A,"smooth",A.smooth,u);continue}else if(_==="force3D"){A[_]=u;continue}else if(_==="transform"){Tw(this,u,t);continue}}else _ in a||(_=ta(_)||_);if(b||(d||d===0)&&(f||f===0)&&!rw.test(u)&&_ in a)m=(c+"").substr((f+"").length),d||(d=0),x=_n(u)||(_ in jn.units?jn.units[_]:m),m!==x&&(f=cs(t,_,c,x)),this._pt=new kn(this._pt,b?A:a,_,f,(y?ks(f,y+d):d)-f,!b&&(x==="px"||_==="zIndex")&&e.autoRound!==!1?lw:xp),this._pt.u=x||0,b&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=aw):m!==x&&x!=="%"&&(this._pt.b=c,this._pt.r=ow);else if(_ in a)xw.call(this,t,_,c,y?y+u:u);else if(_ in t)this.add(t,_,c||t[_],y?y+u:u,i,s);else if(_!=="parseTransform"){xh(_,u);continue}b||(_ in a?M.push(_,0,a[_]):typeof t[_]=="function"?M.push(_,2,t[_]()):M.push(_,1,c||t[_])),o.push(_)}}g&&gp(this)},render:function(t,e){if(e.tween._time||!bp())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Rr,aliases:cr,getSetter:function(t,e,n){var i=cr[e];return i&&i.indexOf(",")<0&&(e=i),e in Pr&&e!==ti&&(t._gsap.x||Rr(t,"x"))?n&&j0===n?e==="scale"?fw:hw:(j0=n||{})&&(e==="scale"?dw:pw):t.style&&!_h(t.style[e])?cw:~e.indexOf("-")?uw:Sh(t,e)},core:{_removeProperty:ls,_getMatrix:wp}};Cn.utils.checkPrefix=ta;Cn.core.getStyleSaver=h_;(function(r,t,e,n){var i=zn(r+","+t+","+e,function(s){Pr[s]=1});zn(t,function(s){jn.units[s]="deg",m_[s]=1}),cr[i[13]]=r+","+t,zn(n,function(s){var o=s.split(":");cr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");zn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){jn.units[r]="px"});Cn.registerPlugin(Ap);var Hi=Cn.registerPlugin(Ap)||Cn,fR=Hi.core.Tween;function x_(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function ww(r,t,e){return t&&x_(r.prototype,t),e&&x_(r,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var xn,Eh,Aw,ei,us,hs,na,y_,qs,ia,M_,Ir,Wi,S_,b_=function(){return xn||typeof window<"u"&&(xn=window.gsap)&&xn.registerPlugin&&xn},T_=1,ea=[],ae=[],Xi=[],Dl=Date.now,Ep=function(t,e){return e},Ew=function(){var t=ia.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ae),i.push.apply(i,Xi),ae=n,Xi=i,Ep=function(o,a){return e[o](a)}},Dr=function(t,e){return~Xi.indexOf(t)&&Xi[Xi.indexOf(t)+1][e]},Nl=function(t){return!!~M_.indexOf(t)},Vn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Gn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},wh="scrollLeft",Ah="scrollTop",Cp=function(){return Ir&&Ir.isPressed||ae.cache++},Ch=function(t,e){var n=function i(s){if(s||s===0){T_&&ei.history.scrollRestoration!=="manual"&&(ei.history.scrollRestoration="manual");var o=Ir&&Ir.isPressed;s=i.v=Math.round(s)||(Ir&&Ir.iOS?1:0),t(s),i.cacheID=ae.cache,o&&Ep("ss",s)}else(e||ae.cache!==i.cacheID||Ep("ref"))&&(i.cacheID=ae.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Rn={s:wh,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ch(function(r){return arguments.length?ei.scrollTo(r,je.sc()):ei.pageXOffset||us[wh]||hs[wh]||na[wh]||0})},je={s:Ah,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Rn,sc:Ch(function(r){return arguments.length?ei.scrollTo(Rn.sc(),r):ei.pageYOffset||us[Ah]||hs[Ah]||na[Ah]||0})},Hn=function(t,e){return(e&&e._ctx&&e._ctx.selector||xn.utils.toArray)(t)[0]||(typeof t=="string"&&xn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Cw=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Lr=function(t,e){var n=e.s,i=e.sc;Nl(t)&&(t=us.scrollingElement||hs);var s=ae.indexOf(t),o=i===je.sc?1:2;!~s&&(s=ae.push(t)-1),ae[s+o]||Vn(t,"scroll",Cp);var a=ae[s+o],l=a||(ae[s+o]=Ch(Dr(t,n),!0)||(Nl(t)?i:Ch(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=xn.getProperty(t,"scrollBehavior")==="smooth"),l},Rh=function(t,e,n){var i=t,s=t,o=Dl(),a=o,l=e||50,c=Math.max(500,l*3),u=function(p,_){var m=Dl();_||m-o>l?(s=i,i=p,a=o,o=m):n?i+=p:i=s+(p-s)/(m-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},f=function(p){var _=a,m=s,x=Dl();return(p||p===0)&&p!==i&&u(p),o===a||x-a>c?0:(i+(n?m:-m))/((n?x:o)-_)*1e3};return{update:u,reset:d,getVelocity:f}},Ll=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},v_=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},w_=function(){ia=xn.core.globals().ScrollTrigger,ia&&ia.core&&Ew()},A_=function(t){return xn=t||b_(),!Eh&&xn&&typeof document<"u"&&document.body&&(ei=window,us=document,hs=us.documentElement,na=us.body,M_=[ei,us,hs,na],Aw=xn.utils.clamp,S_=xn.core.context||function(){},qs="onpointerenter"in na?"pointer":"mouse",y_=Ze.isTouch=ei.matchMedia&&ei.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ei||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Wi=Ze.eventTypes=("ontouchstart"in hs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in hs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return T_=0},500),Eh=1),ia||w_(),Eh};Rn.op=je;ae.cache=0;var Ze=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Eh||A_(xn)||console.warn("Please gsap.registerPlugin(Observer)"),ia||w_();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,p=n.wheelSpeed,_=n.event,m=n.onDragStart,x=n.onDragEnd,y=n.onDrag,b=n.onPress,v=n.onRelease,A=n.onRight,S=n.onLeft,g=n.onUp,M=n.onDown,P=n.onChangeX,E=n.onChangeY,U=n.onChange,N=n.onToggleX,D=n.onToggleY,F=n.onHover,V=n.onHoverEnd,q=n.onMove,z=n.ignoreCheck,H=n.isNormalizer,O=n.onGestureStart,R=n.onGestureEnd,K=n.onWheel,lt=n.onEnable,Lt=n.onDisable,Y=n.onClick,ft=n.scrollSpeed,pt=n.capture,Ct=n.allowClicks,mt=n.lockAxis,It=n.onLockAxis;this.target=a=Hn(a)||hs,this.vars=n,h&&(h=xn.utils.toArray(h)),i=i||1e-9,s=s||0,p=p||1,ft=ft||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ei.getComputedStyle(na).lineHeight)||22);var ie,Ot,Wt,Bt,j,gt,ut,G=this,vt=0,Jt=0,Gt=n.passive||!u&&n.passive!==!1,Xt=Lr(a,Rn),jt=Lr(a,je),Q=Xt(),I=jt(),wt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Wi[0]==="pointerdown",Tt=Nl(a),Et=a.ownerDocument||us,st=[0,0,0],kt=[0,0,0],St=0,Vt=function(){return St=Dl()},C=function(xt,nt){return(G.event=xt)&&h&&Cw(xt.target,h)||nt&&wt&&xt.pointerType!=="touch"||z&&z(xt,nt)},T=function(){G._vx.reset(),G._vy.reset(),Ot.pause(),d&&d(G)},W=function(){var xt=G.deltaX=v_(st),nt=G.deltaY=v_(kt),at=Math.abs(xt)>=i,dt=Math.abs(nt)>=i;U&&(at||dt)&&U(G,xt,nt,st,kt),at&&(A&&G.deltaX>0&&A(G),S&&G.deltaX<0&&S(G),P&&P(G),N&&G.deltaX<0!=vt<0&&N(G),vt=G.deltaX,st[0]=st[1]=st[2]=0),dt&&(M&&G.deltaY>0&&M(G),g&&G.deltaY<0&&g(G),E&&E(G),D&&G.deltaY<0!=Jt<0&&D(G),Jt=G.deltaY,kt[0]=kt[1]=kt[2]=0),(Bt||Wt)&&(q&&q(G),Wt&&(m&&Wt===1&&m(G),y&&y(G),Wt=0),Bt=!1),gt&&!(gt=!1)&&It&&It(G),j&&(K(G),j=!1),ie=0},ct=function(xt,nt,at){st[at]+=xt,kt[at]+=nt,G._vx.update(xt),G._vy.update(nt),c?ie||(ie=requestAnimationFrame(W)):W()},it=function(xt,nt){mt&&!ut&&(G.axis=ut=Math.abs(xt)>Math.abs(nt)?"x":"y",gt=!0),ut!=="y"&&(st[2]+=xt,G._vx.update(xt,!0)),ut!=="x"&&(kt[2]+=nt,G._vy.update(nt,!0)),c?ie||(ie=requestAnimationFrame(W)):W()},yt=function(xt){if(!C(xt,1)){xt=Ll(xt,u);var nt=xt.clientX,at=xt.clientY,dt=nt-G.x,rt=at-G.y,Pt=G.isDragging;G.x=nt,G.y=at,(Pt||(dt||rt)&&(Math.abs(G.startX-nt)>=s||Math.abs(G.startY-at)>=s))&&(Wt||(Wt=Pt?2:1),Pt||(G.isDragging=!0),it(dt,rt))}},bt=G.onPress=function(ot){C(ot,1)||ot&&ot.button||(G.axis=ut=null,Ot.pause(),G.isPressed=!0,ot=Ll(ot),vt=Jt=0,G.startX=G.x=ot.clientX,G.startY=G.y=ot.clientY,G._vx.reset(),G._vy.reset(),Vn(H?a:Et,Wi[1],yt,Gt,!0),G.deltaX=G.deltaY=0,b&&b(G))},Z=G.onRelease=function(ot){if(!C(ot,1)){Gn(H?a:Et,Wi[1],yt,!0);var xt=!isNaN(G.y-G.startY),nt=G.isDragging,at=nt&&(Math.abs(G.x-G.startX)>3||Math.abs(G.y-G.startY)>3),dt=Ll(ot);!at&&xt&&(G._vx.reset(),G._vy.reset(),u&&Ct&&xn.delayedCall(.08,function(){if(Dl()-St>300&&!ot.defaultPrevented){if(ot.target.click)ot.target.click();else if(Et.createEvent){var rt=Et.createEvent("MouseEvents");rt.initMouseEvent("click",!0,!0,ei,1,dt.screenX,dt.screenY,dt.clientX,dt.clientY,!1,!1,!1,!1,0,null),ot.target.dispatchEvent(rt)}}})),G.isDragging=G.isGesturing=G.isPressed=!1,d&&nt&&!H&&Ot.restart(!0),Wt&&W(),x&&nt&&x(G),v&&v(G,at)}},et=function(xt){return xt.touches&&xt.touches.length>1&&(G.isGesturing=!0)&&O(xt,G.isDragging)},Mt=function(){return(G.isGesturing=!1)||R(G)},Ut=function(xt){if(!C(xt)){var nt=Xt(),at=jt();ct((nt-Q)*ft,(at-I)*ft,1),Q=nt,I=at,d&&Ot.restart(!0)}},L=function(xt){if(!C(xt)){xt=Ll(xt,u),K&&(j=!0);var nt=(xt.deltaMode===1?l:xt.deltaMode===2?ei.innerHeight:1)*p;ct(xt.deltaX*nt,xt.deltaY*nt,0),d&&!H&&Ot.restart(!0)}},tt=function(xt){if(!C(xt)){var nt=xt.clientX,at=xt.clientY,dt=nt-G.x,rt=at-G.y;G.x=nt,G.y=at,Bt=!0,d&&Ot.restart(!0),(dt||rt)&&it(dt,rt)}},ht=function(xt){G.event=xt,F(G)},_t=function(xt){G.event=xt,V(G)},Rt=function(xt){return C(xt)||Ll(xt,u)&&Y(G)};Ot=G._dc=xn.delayedCall(f||.25,T).pause(),G.deltaX=G.deltaY=0,G._vx=Rh(0,50,!0),G._vy=Rh(0,50,!0),G.scrollX=Xt,G.scrollY=jt,G.isDragging=G.isGesturing=G.isPressed=!1,S_(this),G.enable=function(ot){return G.isEnabled||(Vn(Tt?Et:a,"scroll",Cp),o.indexOf("scroll")>=0&&Vn(Tt?Et:a,"scroll",Ut,Gt,pt),o.indexOf("wheel")>=0&&Vn(a,"wheel",L,Gt,pt),(o.indexOf("touch")>=0&&y_||o.indexOf("pointer")>=0)&&(Vn(a,Wi[0],bt,Gt,pt),Vn(Et,Wi[2],Z),Vn(Et,Wi[3],Z),Ct&&Vn(a,"click",Vt,!0,!0),Y&&Vn(a,"click",Rt),O&&Vn(Et,"gesturestart",et),R&&Vn(Et,"gestureend",Mt),F&&Vn(a,qs+"enter",ht),V&&Vn(a,qs+"leave",_t),q&&Vn(a,qs+"move",tt)),G.isEnabled=!0,G.isDragging=G.isGesturing=G.isPressed=Bt=Wt=!1,G._vx.reset(),G._vy.reset(),Q=Xt(),I=jt(),ot&&ot.type&&bt(ot),lt&&lt(G)),G},G.disable=function(){G.isEnabled&&(ea.filter(function(ot){return ot!==G&&Nl(ot.target)}).length||Gn(Tt?Et:a,"scroll",Cp),G.isPressed&&(G._vx.reset(),G._vy.reset(),Gn(H?a:Et,Wi[1],yt,!0)),Gn(Tt?Et:a,"scroll",Ut,pt),Gn(a,"wheel",L,pt),Gn(a,Wi[0],bt,pt),Gn(Et,Wi[2],Z),Gn(Et,Wi[3],Z),Gn(a,"click",Vt,!0),Gn(a,"click",Rt),Gn(Et,"gesturestart",et),Gn(Et,"gestureend",Mt),Gn(a,qs+"enter",ht),Gn(a,qs+"leave",_t),Gn(a,qs+"move",tt),G.isEnabled=G.isPressed=G.isDragging=!1,Lt&&Lt(G))},G.kill=G.revert=function(){G.disable();var ot=ea.indexOf(G);ot>=0&&ea.splice(ot,1),Ir===G&&(Ir=0)},ea.push(G),H&&Nl(a)&&(Ir=G),G.enable(_)},ww(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Ze.version="3.15.1";Ze.create=function(r){return new Ze(r)};Ze.register=A_;Ze.getAll=function(){return ea.slice()};Ze.getById=function(r){return ea.filter(function(t){return t.vars.id===r})[0]};b_()&&xn.registerPlugin(Ze);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ht,aa,he,Se,_i,ye,Vp,Xh,Yl,Gl,Fl,Ph,Pn,Zh,Up,Xn,E_,C_,la,W_,Rp,X_,Wn,Fp,q_,Y_,fs,Op,Hp,ca,Wp,ds,Bp,Pp,Ih=1,In=Date.now,Ip=In(),Ci=0,Ol=0,R_=function(t,e,n){var i=gi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},P_=function(t,e){return e&&(!gi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Rw=function r(){return Ol&&requestAnimationFrame(r)},I_=function(){return Zh=1},L_=function(){return Zh=0},ur=function(t){return t},Bl=function(t){return Math.round(t*1e5)/1e5||0},Z_=function(){return typeof window<"u"},J_=function(){return Ht||Z_()&&(Ht=window.gsap)&&Ht.registerPlugin&&Ht},Qs=function(t){return!!~Vp.indexOf(t)},$_=function(t){return(t==="Height"?Wp:he["inner"+t])||_i["client"+t]||ye["client"+t]},K_=function(t){return Dr(t,"getBoundingClientRect")||(Qs(t)?function(){return Wh.width=he.innerWidth,Wh.height=Wp,Wh}:function(){return Nr(t)})},Pw=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Dr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?$_(s):t["client"+s])||0}},Iw=function(t,e){return!e||~Xi.indexOf(t)?K_(t):function(){return Wh}},hr=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Dr(t,n))?o()-K_(t)()[s]:Qs(t)?(_i[n]||ye[n])-$_(i):t[n]-t["offset"+i])},Lh=function(t,e){for(var n=0;n<la.length;n+=3)(!e||~e.indexOf(la[n+1]))&&t(la[n],la[n+1],la[n+2])},gi=function(t){return typeof t=="string"},Ln=function(t){return typeof t=="function"},zl=function(t){return typeof t=="number"},Ys=function(t){return typeof t=="object"},Ul=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},ra=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},sa=Math.abs,Q_="left",j_="top",Xp="right",qp="bottom",Js="width",$s="height",Vl="Right",Hl="Left",Wl="Top",Xl="Bottom",tn="padding",Ai="margin",ha="Width",Yp="Height",cn="px",Ei=function(t){return he.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Lw=function(t){var e=Ei(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},D_=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Nr=function(t,e){var n=e&&Ei(t)[Up]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ht.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},qh=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},tx=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},Dw=function(t){return function(e){return Ht.utils.snap(tx(t),e)}},Zp=function(t){var e=Ht.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},Nw=function(t){return function(e,n){return Zp(tx(t))(e,n.direction)}},Dh=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},dn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},fn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Nh=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},N_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Uh={toggleActions:"play",anticipatePin:0},Yh={top:0,left:0,center:.5,bottom:1,right:1},kh=function(t,e){if(gi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Yh?Yh[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Fh=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,p=Se.createElement("div"),_=Qs(n)||Dr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,x=_?ye:n.tagName==="IFRAME"?n.contentDocument.body:n,y=t.indexOf("start")!==-1,b=y?c:u,v="border-color:"+b+";font-size:"+d+";color:"+b+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(v+=(i===je?Xp:qp)+":"+(o+parseFloat(f))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=v,p.innerText=e||e===0?t+"-"+e:t,x.children[0]?x.insertBefore(p,x.children[0]):x.appendChild(p),p._offset=p["offset"+i.op.d2],Gh(p,0,i,y),p},Gh=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+ha]=1,s["border"+a+ha]=0,s[n.p]=e+"px",Ht.set(t,s)},ue=[],zp={},Zl,U_=function(){return In()-Ci>34&&(Zl||(Zl=requestAnimationFrame(Ur)))},oa=function(){(!Wn||!Wn.isPressed||Wn.startX>ye.clientWidth)&&(ae.cache++,Wn?Zl||(Zl=requestAnimationFrame(Ur)):Ur(),Ci||to("scrollStart"),Ci=In())},Lp=function(){Y_=he.innerWidth,q_=he.innerHeight},kl=function(t){ae.cache++,(t===!0||!Pn&&!X_&&!Se.fullscreenElement&&!Se.webkitFullscreenElement&&(!Fp||Y_!==he.innerWidth||Math.abs(he.innerHeight-q_)>he.innerHeight*.25))&&Xh.restart(!0)},js={},Uw=[],ex=function r(){return fn(re,"scrollEnd",r)||Zs(!0)},to=function(t){return js[t]&&js[t].map(function(e){return e()})||Uw},mi=[],nx=function(t){for(var e=0;e<mi.length;e+=5)(!t||mi[e+4]&&mi[e+4].query===t)&&(mi[e].style.cssText=mi[e+1],mi[e].getBBox&&mi[e].setAttribute("transform",mi[e+2]||""),mi[e+3].uncache=1)},ix=function(){ae.cache++,ae.forEach(function(t){return Ln(t)&&(t.rec=t())})},Jp=function(t,e){var n;for(Xn=0;Xn<ue.length;Xn++)n=ue[Xn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));ds=!0,e&&nx(e),e||to("revert")},rx=function(t,e){ae.cache++,(e||!qn)&&ae.forEach(function(n){return Ln(n)&&n.cacheID++&&(n.rec=0)}),gi(t)&&(Hp=t,he.history.scrollRestoration!==t&&(he.history.scrollRestoration=t))},qn,Ks=0,F_,Fw=function(){if(F_!==Ks){var t=F_=Ks;requestAnimationFrame(function(){return t===Ks&&Zs(!0)})}},sx=function(){ye.appendChild(ca),Wp=!Wn&&ca.offsetHeight||he.innerHeight,ye.removeChild(ca)},O_=function(t){return Yl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Zs=function(t,e){if(_i=Se.documentElement,ye=Se.body,Vp=[he,Se,_i,ye],Ci&&!t&&!ds){dn(re,"scrollEnd",ex);return}sx(),qn=re.isRefreshing=!0,ds||ix();var n=to("refreshInit");W_&&re.sort(),e||Jp(),ae.forEach(function(i){Ln(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ue.slice(0).forEach(function(i){return i.refresh()}),ds=!1,ue.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Bp=1,O_(!0),ue.forEach(function(i){var s=hr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),O_(!1),Bp=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ae.forEach(function(i){Ln(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),rx(Hp,1),Xh.pause(),Ks++,qn=2,Ur(2),ue.forEach(function(i){return Ln(i.vars.onRefresh)&&i.vars.onRefresh(i)}),qn=re.isRefreshing=!1,to("refresh")},kp=0,Vh=1,ql,Ur=function(t){if(t===2||!qn&&!ds){re.isUpdating=!0,ql&&ql.update(0);var e=ue.length,n=In(),i=n-Ip>=50,s=e&&ue[0].scroll();if(Vh=kp>s?-1:1,qn||(kp=s),i&&(Ci&&!Zh&&n-Ci>200&&(Ci=0,to("scrollEnd")),Fl=Ip,Ip=n),Vh<0){for(Xn=e;Xn-- >0;)ue[Xn]&&ue[Xn].update(0,i);Vh=1}else for(Xn=0;Xn<e;Xn++)ue[Xn]&&ue[Xn].update(0,i);re.isUpdating=!1}Zl=0},Gp=[Q_,j_,qp,Xp,Ai+Xl,Ai+Vl,Ai+Wl,Ai+Hl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Hh=Gp.concat([Js,$s,"boxSizing","max"+ha,"max"+Yp,"position",Ai,tn,tn+Wl,tn+Vl,tn+Xl,tn+Hl]),Ow=function(t,e,n){ua(n);var i=t._gsap;if(i.spacerIsNative)ua(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Dp=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Gp.length,o=e.style,a=t.style,l;s--;)l=Gp[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[qp]=a[Xp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Js]=qh(t,Rn)+cn,o[$s]=qh(t,je)+cn,o[tn]=a[Ai]=a[j_]=a[Q_]="0",ua(i),a[Js]=a["max"+ha]=n[Js],a[$s]=a["max"+Yp]=n[$s],a[tn]=n[tn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Bw=/([A-Z])/g,ua=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ht.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(Bw,"-$1").toLowerCase())}},Oh=function(t){for(var e=Hh.length,n=t.style,i=[],s=0;s<e;s++)i.push(Hh[s],n[Hh[s]]);return i.t=t,i},zw=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Wh={left:0,top:0},B_=function(t,e,n,i,s,o,a,l,c,u,d,f,h,p){Ln(t)&&(t=t(l)),gi(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?kh("0"+t.substr(3),n):0));var _=h?h.time():0,m,x,y;if(h&&h.seek(0),isNaN(t)||(t=+t),zl(t))h&&(t=Ht.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,t)),a&&Gh(a,n,i,!0);else{Ln(e)&&(e=e(l));var b=(t||"0").split(" "),v,A,S,g;y=Hn(e,l)||ye,v=Nr(y)||{},(!v||!v.left&&!v.top)&&Ei(y).display==="none"&&(g=y.style.display,y.style.display="block",v=Nr(y),g?y.style.display=g:y.style.removeProperty("display")),A=kh(b[0],v[i.d]),S=kh(b[1]||"0",n),t=v[i.p]-c[i.p]-u+A+s-S,a&&Gh(a,S,i,n-S<20||a._isStart&&S>20),n-=n-S}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var M=t+n,P=o._isStart;m="scroll"+i.d2,Gh(o,M,i,P&&M>20||!P&&(d?Math.max(ye[m],_i[m]):o.parentNode[m])<=M+1),d&&(c=Nr(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+cn))}return h&&y&&(m=Nr(y),h.seek(f),x=Nr(y),h._caScrollDist=m[i.p]-x[i.p],t=t/h._caScrollDist*f),h&&h.seek(_),h?t:Math.round(t)},kw=/(webkit|moz|length|cssText|inset)/i,z_=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===ye){t._stOrig=s.cssText,a=Ei(t);for(o in a)!+o&&!kw.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ht.core.getCache(t).uncache=1,e.appendChild(t)}},ox=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},Bh=function(t,e,n){var i={};i[e.p]="+="+n,Ht.set(t,i)},k_=function(t,e){var n=Lr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,d){var f=o.tween,h=l.onComplete,p={};c=c||n();var _=ox(n,c,function(){f.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){ae.cache++,o.tween&&Ur()},l.onComplete=function(){o.tween=0,h&&h.call(f)},f=o.tween=Ht.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},dn(t,"wheel",n.wheelHandler),re.isTouch&&dn(t,"touchmove",n.wheelHandler),s},re=(function(){function r(e,n){aa||r.register(Ht)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Op(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ol){this.update=this.refresh=this.kill=ur;return}n=D_(gi(n)||zl(n)||n.nodeType?{trigger:n}:n,Uh);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,p=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,x=s.onScrubComplete,y=s.onSnapComplete,b=s.once,v=s.snap,A=s.pinReparent,S=s.pinSpacer,g=s.containerAnimation,M=s.fastScrollEnd,P=s.preventOverlaps,E=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Rn:je,U=!d&&d!==0,N=Hn(n.scroller||he),D=Ht.core.getCache(N),F=Qs(N),V=("pinType"in n?n.pinType:Dr(N,"pinType")||F&&"fixed")==="fixed",q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],z=U&&n.toggleActions.split(" "),H="markers"in n?n.markers:Uh.markers,O=F?0:parseFloat(Ei(N)["border"+E.p2+ha])||0,R=this,K=n.onRefreshInit&&function(){return n.onRefreshInit(R)},lt=Pw(N,F,E),Lt=Iw(N,F),Y=0,ft=0,pt=0,Ct=Lr(N,E),mt,It,ie,Ot,Wt,Bt,j,gt,ut,G,vt,Jt,Gt,Xt,jt,Q,I,wt,Tt,Et,st,kt,St,Vt,C,T,W,ct,it,yt,bt,Z,et,Mt,Ut,L,tt,ht,_t;if(R._startClamp=R._endClamp=!1,R._dir=E,m*=45,R.scroller=N,R.scroll=g?g.time.bind(g):Ct,Ot=Ct(),ds&&Ct.rec==null&&(Ct.rec=Ot),R.vars=n,i=i||n.animation,"refreshPriority"in n&&(W_=1,n.refreshPriority===-9999&&(ql=R)),D.tweenScroll=D.tweenScroll||{top:k_(N,je),left:k_(N,Rn)},R.tweenTo=mt=D.tweenScroll[E.p],R.scrubDuration=function(at){et=zl(at)&&at,et?Z?Z.duration(at):Z=Ht.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:et,paused:!0,onComplete:function(){return x&&x(R)}}):(Z&&Z.progress(1).kill(),Z=0)},i&&(i.vars.lazy=!1,i._initted&&!R.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),R.animation=i.pause(),i.scrollTrigger=R,R.scrubDuration(d),yt=0,l||(l=i.vars.id)),v&&((!Ys(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in ye.style&&Ht.set(F?[ye,_i]:N,{scrollBehavior:"auto"}),ae.forEach(function(at){return Ln(at)&&at.target===(F?Se.scrollingElement||_i:N)&&(at.smooth=!1)}),ie=Ln(v.snapTo)?v.snapTo:v.snapTo==="labels"?Dw(i):v.snapTo==="labelsDirectional"?Nw(i):v.directional!==!1?function(at,dt){return Zp(v.snapTo)(at,In()-ft<500?0:dt.direction)}:Ht.utils.snap(v.snapTo),Mt=v.duration||{min:.1,max:2},Mt=Ys(Mt)?Gl(Mt.min,Mt.max):Gl(Mt,Mt),Ut=Ht.delayedCall(v.delay||et/2||.1,function(){var at=Ct(),dt=In()-ft<500,rt=mt.tween;if((dt||Math.abs(R.getVelocity())<10)&&!rt&&!Zh&&Y!==at){var Pt=(at-Bt)/Xt,le=i&&!U?i.totalProgress():Pt,ee=dt?0:(le-bt)/(In()-Fl)*1e3||0,Ue=Ht.utils.clamp(-Pt,1-Pt,sa(ee/2)*ee/.185),$e=Pt+(v.inertia===!1?0:Ue),Fe,Ae,xe=v,en=xe.onStart,Ee=xe.onInterrupt,vn=xe.onComplete;if(Fe=ie($e,R),zl(Fe)||(Fe=$e),Ae=Math.max(0,Math.round(Bt+Fe*Xt)),at<=j&&at>=Bt&&Ae!==at){if(rt&&!rt._initted&&rt.data<=sa(Ae-at))return;v.inertia===!1&&(Ue=Fe-Pt),mt(Ae,{duration:Mt(sa(Math.max(sa($e-le),sa(Fe-le))*.185/ee/.05||0)),ease:v.ease||"power3",data:sa(Ae-at),onInterrupt:function(){return Ut.restart(!0)&&Ee&&ra(R,Ee)},onComplete:function(){R.update(),Y=Ct(),i&&!U&&(Z?Z.resetTo("totalProgress",Fe,i._tTime/i._tDur):i.progress(Fe)),yt=bt=i&&!U?i.totalProgress():R.progress,y&&y(R),vn&&ra(R,vn)}},at,Ue*Xt,Ae-at-Ue*Xt),en&&ra(R,en,mt.tween)}}else R.isActive&&Y!==at&&Ut.restart(!0)}).pause()),l&&(zp[l]=R),f=R.trigger=Hn(f||h!==!0&&h),_t=f&&f._gsap&&f._gsap.stRevert,_t&&(_t=_t(R)),h=h===!0?f:Hn(h),gi(a)&&(a={targets:f,className:a}),h&&(p===!1||p===Ai||(p=!p&&h.parentNode&&h.parentNode.style&&Ei(h.parentNode).display==="flex"?!1:tn),R.pin=h,It=Ht.core.getCache(h),It.spacer?jt=It.pinState:(S&&(S=Hn(S),S&&!S.nodeType&&(S=S.current||S.nativeElement),It.spacerIsNative=!!S,S&&(It.spacerState=Oh(S))),It.spacer=wt=S||Se.createElement("div"),wt.classList.add("pin-spacer"),l&&wt.classList.add("pin-spacer-"+l),It.pinState=jt=Oh(h)),n.force3D!==!1&&Ht.set(h,{force3D:!0}),R.spacer=wt=It.spacer,it=Ei(h),Vt=it[p+E.os2],Et=Ht.getProperty(h),st=Ht.quickSetter(h,E.a,cn),Dp(h,wt,it),I=Oh(h)),H){Jt=Ys(H)?D_(H,N_):N_,G=Fh("scroller-start",l,N,E,Jt,0),vt=Fh("scroller-end",l,N,E,Jt,0,G),Tt=G["offset"+E.op.d2];var Rt=Hn(Dr(N,"content")||N);gt=this.markerStart=Fh("start",l,Rt,E,Jt,Tt,0,g),ut=this.markerEnd=Fh("end",l,Rt,E,Jt,Tt,0,g),g&&(ht=Ht.quickSetter([gt,ut],E.a,cn)),!V&&!(Xi.length&&Dr(N,"fixedMarkers")===!0)&&(Lw(F?ye:N),Ht.set([G,vt],{force3D:!0}),T=Ht.quickSetter(G,E.a,cn),ct=Ht.quickSetter(vt,E.a,cn))}if(g){var ot=g.vars.onUpdate,xt=g.vars.onUpdateParams;g.eventCallback("onUpdate",function(){R.update(0,0,1),ot&&ot.apply(g,xt||[])})}if(R.previous=function(){return ue[ue.indexOf(R)-1]},R.next=function(){return ue[ue.indexOf(R)+1]},R.revert=function(at,dt){if(!dt)return R.kill(!0);var rt=at!==!1||!R.enabled,Pt=Pn;rt!==R.isReverted&&(rt&&(L=Math.max(Ct(),R.scroll.rec||0),pt=R.progress,tt=i&&i.progress()),gt&&[gt,ut,G,vt].forEach(function(le){return le.style.display=rt?"none":"block"}),rt&&(Pn=R,R.update(rt)),h&&(!A||!R.isActive)&&(rt?Ow(h,wt,jt):Dp(h,wt,Ei(h),C)),rt||R.update(rt),Pn=Pt,R.isReverted=rt)},R.refresh=function(at,dt,rt,Pt){if(!((Pn||!R.enabled)&&!dt)){if(h&&at&&Ci){dn(r,"scrollEnd",ex);return}!qn&&K&&K(R),Pn=R,mt.tween&&!rt&&(mt.tween.kill(),mt.tween=0),Z&&Z.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(X){return X.vars.immediateRender&&X.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var le=lt(),ee=Lt(),Ue=g?g.duration():hr(N,E),$e=Xt<=.01||!Xt,Fe=0,Ae=Pt||0,xe=Ys(rt)?rt.end:n.end,en=n.endTrigger||f,Ee=Ys(rt)?rt.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),vn=R.pinnedContainer=n.pinnedContainer&&Hn(n.pinnedContainer,R),ni=f&&Math.max(0,ue.indexOf(R))||0,He=ni,Ke,nn,ii,io,rn,We,vi,_a,jl,kr,w,B,$;for(H&&Ys(rt)&&(B=Ht.getProperty(G,E.p),$=Ht.getProperty(vt,E.p));He-- >0;)We=ue[He],We.end||We.refresh(0,1)||(Pn=R),vi=We.pin,vi&&(vi===f||vi===h||vi===vn)&&!We.isReverted&&(kr||(kr=[]),kr.unshift(We),We.revert(!0,!0)),We!==ue[He]&&(ni--,He--);for(Ln(Ee)&&(Ee=Ee(R)),Ee=R_(Ee,"start",R),Bt=B_(Ee,f,le,E,Ct(),gt,G,R,ee,O,V,Ue,g,R._startClamp&&"_startClamp")||(h?-.001:0),Ln(xe)&&(xe=xe(R)),gi(xe)&&!xe.indexOf("+=")&&(~xe.indexOf(" ")?xe=(gi(Ee)?Ee.split(" ")[0]:"")+xe:(Fe=kh(xe.substr(2),le),xe=gi(Ee)?Ee:(g?Ht.utils.mapRange(0,g.duration(),g.scrollTrigger.start,g.scrollTrigger.end,Bt):Bt)+Fe,en=f)),xe=R_(xe,"end",R),j=Math.max(Bt,B_(xe||(en?"100% 0":Ue),en,le,E,Ct()+Fe,ut,vt,R,ee,O,V,Ue,g,R._endClamp&&"_endClamp"))||-.001,Fe=0,He=ni;He--;)We=ue[He]||{},vi=We.pin,vi&&We.start-We._pinPush<=Bt&&!g&&We.end>0&&(Ke=We.end-(R._startClamp?Math.max(0,We.start):We.start),(vi===f&&We.start-We._pinPush<Bt||vi===vn)&&isNaN(Ee)&&(Fe+=Ke*(1-We.progress)),vi===h&&(Ae+=Ke));if(Bt+=Fe,j+=Fe,R._startClamp&&(R._startClamp+=Fe),R._endClamp&&!qn&&(R._endClamp=j||-.001,j=Math.min(j,hr(N,E))),Xt=j-Bt||(Bt-=.01)&&.001,$e&&(pt=Ht.utils.clamp(0,1,Ht.utils.normalize(Bt,j,L))),R._pinPush=Ae,gt&&Fe&&(Ke={},Ke[E.a]="+="+Fe,vn&&(Ke[E.p]="-="+Ct()),Ht.set([gt,ut],Ke)),h&&!(Bp&&R.end>=hr(N,E)))Ke=Ei(h),io=E===je,ii=Ct(),kt=parseFloat(Et(E.a))+Ae,!Ue&&j>1&&(w=(F?Se.scrollingElement||_i:N).style,w={style:w,value:w["overflow"+E.a.toUpperCase()]},F&&Ei(ye)["overflow"+E.a.toUpperCase()]!=="scroll"&&(w.style["overflow"+E.a.toUpperCase()]="scroll")),Dp(h,wt,Ke),I=Oh(h),nn=Nr(h,!0),_a=V&&Lr(N,io?Rn:je)(),p?(C=[p+E.os2,Xt+Ae+cn],C.t=wt,He=p===tn?qh(h,E)+Xt+Ae:0,He&&(C.push(E.d,He+cn),wt.style.flexBasis!=="auto"&&(wt.style.flexBasis=He+cn)),ua(C),vn&&ue.forEach(function(X){X.pin===vn&&X.vars.pinSpacing!==!1&&(X._subPinOffset=!0)}),V&&Ct(L)):(He=qh(h,E),He&&wt.style.flexBasis!=="auto"&&(wt.style.flexBasis=He+cn)),V&&(rn={top:nn.top+(io?ii-Bt:_a)+cn,left:nn.left+(io?_a:ii-Bt)+cn,boxSizing:"border-box",position:"fixed"},rn[Js]=rn["max"+ha]=Math.ceil(nn.width)+cn,rn[$s]=rn["max"+Yp]=Math.ceil(nn.height)+cn,rn[Ai]=rn[Ai+Wl]=rn[Ai+Vl]=rn[Ai+Xl]=rn[Ai+Hl]="0",rn[tn]=Ke[tn],rn[tn+Wl]=Ke[tn+Wl],rn[tn+Vl]=Ke[tn+Vl],rn[tn+Xl]=Ke[tn+Xl],rn[tn+Hl]=Ke[tn+Hl],Q=zw(jt,rn,A),qn&&Ct(0)),i?(jl=i._initted,Rp(1),i.render(i.duration(),!0,!0),St=Et(E.a)-kt+Xt+Ae,W=Math.abs(Xt-St)>1,V&&W&&Q.splice(Q.length-2,2),i.render(0,!0,!0),jl||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Rp(0)):St=Xt,w&&(w.value?w.style["overflow"+E.a.toUpperCase()]=w.value:w.style.removeProperty("overflow-"+E.a));else if(f&&Ct()&&!g)for(nn=f.parentNode;nn&&nn!==ye;)nn._pinOffset&&(Bt-=nn._pinOffset,j-=nn._pinOffset),nn=nn.parentNode;kr&&kr.forEach(function(X){return X.revert(!1,!0)}),R.start=Bt,R.end=j,Ot=Wt=qn?L:Ct(),!g&&!qn&&!ds&&(Ot<L&&Ct(L),R.scroll.rec=0),R.revert(!1,!0),ft=In(),Ut&&(Y=-1,Ut.restart(!0)),Pn=0,i&&U&&(i._initted||tt)&&i.progress()!==tt&&i.progress(tt||0,!0).render(i.time(),!0,!0),($e||pt!==R.progress||g||_||i&&!i._initted)&&(i&&!U&&(i._initted||pt||i.vars.immediateRender!==!1)&&i.totalProgress(g&&Bt<-.001&&!pt?Ht.utils.normalize(Bt,j,0):pt,!0),R.progress=$e||(Ot-Bt)/Xt===pt?0:pt),h&&p&&(wt._pinOffset=Math.round(R.progress*St)),Z&&Z.invalidate(),isNaN(B)||(B-=Ht.getProperty(G,E.p),$-=Ht.getProperty(vt,E.p),Bh(G,E,B),Bh(gt,E,B-(Pt||0)),Bh(vt,E,$),Bh(ut,E,$-(Pt||0))),$e&&!qn&&R.update(),u&&!qn&&!Gt&&(Gt=!0,u(R),Gt=!1)}},R.getVelocity=function(){return(Ct()-Wt)/(In()-Fl)*1e3||0},R.endAnimation=function(){Ul(R.callbackAnimation),i&&(Z?Z.progress(1):i.paused()?U||Ul(i,R.direction<0,1):Ul(i,i.reversed()))},R.labelToScroll=function(at){return i&&i.labels&&(Bt||R.refresh()||Bt)+i.labels[at]/i.duration()*Xt||0},R.getTrailing=function(at){var dt=ue.indexOf(R),rt=R.direction>0?ue.slice(0,dt).reverse():ue.slice(dt+1);return(gi(at)?rt.filter(function(Pt){return Pt.vars.preventOverlaps===at}):rt).filter(function(Pt){return R.direction>0?Pt.end<=Bt:Pt.start>=j})},R.update=function(at,dt,rt){if(!(g&&!rt&&!at)){var Pt=qn===!0?L:R.scroll(),le=at?0:(Pt-Bt)/Xt,ee=le<0?0:le>1?1:le||0,Ue=R.progress,$e,Fe,Ae,xe,en,Ee,vn,ni;if(dt&&(Wt=Ot,Ot=g?Ct():Pt,v&&(bt=yt,yt=i&&!U?i.totalProgress():ee)),m&&h&&!Pn&&!Ih&&Ci&&(!ee&&Bt<Pt+(Pt-Wt)/(In()-Fl)*m?ee=1e-4:ee===1&&j>Pt+(Pt-Wt)/(In()-Fl)*m&&(ee=.9999)),ee!==Ue&&R.enabled){if($e=R.isActive=!!ee&&ee<1,Fe=!!Ue&&Ue<1,Ee=$e!==Fe,en=Ee||!!ee!=!!Ue,R.direction=ee>Ue?1:-1,R.progress=ee,en&&!Pn&&(Ae=ee&&!Ue?0:ee===1?1:Ue===1?2:3,U&&(xe=!Ee&&z[Ae+1]!=="none"&&z[Ae+1]||z[Ae],ni=i&&(xe==="complete"||xe==="reset"||xe in i))),P&&(Ee||ni)&&(ni||d||!i)&&(Ln(P)?P(R):R.getTrailing(P).forEach(function(ii){return ii.endAnimation()})),U||(Z&&!Pn&&!Ih?(Z._dp._time-Z._start!==Z._time&&Z.render(Z._dp._time-Z._start),Z.resetTo?Z.resetTo("totalProgress",ee,i._tTime/i._tDur):(Z.vars.totalProgress=ee,Z.invalidate().restart())):i&&i.totalProgress(ee,!!(Pn&&(ft||at)))),h){if(at&&p&&(wt.style[p+E.os2]=Vt),!V)st(Bl(kt+St*ee));else if(en){if(vn=!at&&ee>Ue&&j+1>Pt&&Pt+1>=hr(N,E),A)if(!at&&($e||vn)){var He=Nr(h,!0),Ke=Pt-Bt;z_(h,ye,He.top+(E===je?Ke:0)+cn,He.left+(E===je?0:Ke)+cn)}else z_(h,wt);ua($e||vn?Q:I),W&&ee<1&&$e||st(kt+(ee===1&&!vn?St:0))}}v&&!mt.tween&&!Pn&&!Ih&&Ut.restart(!0),a&&(Ee||b&&ee&&(ee<1||!Pp))&&Yl(a.targets).forEach(function(ii){return ii.classList[$e||b?"add":"remove"](a.className)}),o&&!U&&!at&&o(R),en&&!Pn?(U&&(ni&&(xe==="complete"?i.pause().totalProgress(1):xe==="reset"?i.restart(!0).pause():xe==="restart"?i.restart(!0):i[xe]()),o&&o(R)),(Ee||!Pp)&&(c&&Ee&&ra(R,c),q[Ae]&&ra(R,q[Ae]),b&&(ee===1?R.kill(!1,1):q[Ae]=0),Ee||(Ae=ee===1?1:3,q[Ae]&&ra(R,q[Ae]))),M&&!$e&&Math.abs(R.getVelocity())>(zl(M)?M:2500)&&(Ul(R.callbackAnimation),Z?Z.progress(1):Ul(i,xe==="reverse"?1:!ee,1))):U&&o&&!Pn&&o(R)}if(ct){var nn=g?Pt/g.duration()*(g._caScrollDist||0):Pt;T(nn+(G._isFlipped?1:0)),ct(nn)}ht&&ht(-Pt/g.duration()*(g._caScrollDist||0))}},R.enable=function(at,dt){R.enabled||(R.enabled=!0,dn(N,"resize",kl),F||dn(N,"scroll",oa),K&&dn(r,"refreshInit",K),at!==!1&&(R.progress=pt=0,Ot=Wt=Y=Ct()),dt!==!1&&R.refresh())},R.getTween=function(at){return at&&mt?mt.tween:Z},R.setPositions=function(at,dt,rt,Pt){if(g){var le=g.scrollTrigger,ee=g.duration(),Ue=le.end-le.start;at=le.start+Ue*at/ee,dt=le.start+Ue*dt/ee}R.refresh(!1,!1,{start:P_(at,rt&&!!R._startClamp),end:P_(dt,rt&&!!R._endClamp)},Pt),R.update()},R.adjustPinSpacing=function(at){if(C&&at){var dt=C.indexOf(E.d)+1;C[dt]=parseFloat(C[dt])+at+cn,C[1]=parseFloat(C[1])+at+cn,ua(C)}},R.disable=function(at,dt){if(at!==!1&&R.revert(!0,!0),R.enabled&&(R.enabled=R.isActive=!1,dt||Z&&Z.pause(),L=0,It&&(It.uncache=1),K&&fn(r,"refreshInit",K),Ut&&(Ut.pause(),mt.tween&&mt.tween.kill()&&(mt.tween=0)),!F)){for(var rt=ue.length;rt--;)if(ue[rt].scroller===N&&ue[rt]!==R)return;fn(N,"resize",kl),F||fn(N,"scroll",oa)}},R.kill=function(at,dt){R.disable(at,dt),Z&&!dt&&Z.kill(),l&&delete zp[l];var rt=ue.indexOf(R);rt>=0&&ue.splice(rt,1),rt===Xn&&Vh>0&&Xn--,rt=0,ue.forEach(function(Pt){return Pt.scroller===R.scroller&&(rt=1)}),rt||qn||ds||(R.scroll.rec=0),i&&(i.scrollTrigger=null,at&&i.revert({kill:!1}),dt||i.kill()),gt&&[gt,ut,G,vt].forEach(function(Pt){return Pt.parentNode&&Pt.parentNode.removeChild(Pt)}),ql===R&&(ql=0),h&&(It&&(It.uncache=1),rt=0,ue.forEach(function(Pt){return Pt.pin===h&&rt++}),rt||(It.spacer=0)),n.onKill&&n.onKill(R)},ue.push(R),R.enable(!1,!1),_t&&_t(R),i&&i.add&&!Xt){var nt=R.update;R.update=function(){R.update=nt,ae.cache++,Bt||j||R.refresh()},Ht.delayedCall(.01,R.update),Xt=.01,Bt=j=0}else R.refresh();h&&Fw()},r.register=function(n){return aa||(Ht=n||J_(),Z_()&&window.document&&r.enable(),aa=Ol),aa},r.defaults=function(n){if(n)for(var i in n)Uh[i]=n[i];return Uh},r.disable=function(n,i){Ol=0,ue.forEach(function(o){return o[i?"kill":"disable"](n)}),fn(he,"wheel",oa),fn(Se,"scroll",oa),clearInterval(Ph),fn(Se,"touchcancel",ur),fn(ye,"touchstart",ur),Dh(fn,Se,"pointerdown,touchstart,mousedown",I_),Dh(fn,Se,"pointerup,touchend,mouseup",L_),Xh.kill(),Lh(fn);for(var s=0;s<ae.length;s+=3)Nh(fn,ae[s],ae[s+1]),Nh(fn,ae[s],ae[s+2])},r.enable=function(){if(he=window,Se=document,_i=Se.documentElement,ye=Se.body,Ht){if(Yl=Ht.utils.toArray,Gl=Ht.utils.clamp,Op=Ht.core.context||ur,Rp=Ht.core.suppressOverwrites||ur,Hp=he.history.scrollRestoration||"auto",kp=he.pageYOffset||0,Ht.core.globals("ScrollTrigger",r),ye){Ol=1,ca=document.createElement("div"),ca.style.height="100vh",ca.style.position="absolute",sx(),Rw(),Ze.register(Ht),r.isTouch=Ze.isTouch,fs=Ze.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Fp=Ze.isTouch===1,dn(he,"wheel",oa),Vp=[he,Se,_i,ye],Ht.matchMedia?(r.matchMedia=function(u){var d=Ht.matchMedia(),f;for(f in u)d.add(f,u[f]);return d},Ht.addEventListener("matchMediaInit",function(){ix(),Jp()}),Ht.addEventListener("matchMediaRevert",function(){return nx()}),Ht.addEventListener("matchMedia",function(){Zs(0,1),to("matchMedia")}),Ht.matchMedia().add("(orientation: portrait)",function(){return Lp(),Lp})):console.warn("Requires GSAP 3.11.0 or later"),Lp(),dn(Se,"scroll",oa);var n=ye.hasAttribute("style"),i=ye.style,s=i.borderTopStyle,o=Ht.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Nr(ye),je.m=Math.round(a.top+je.sc())||0,Rn.m=Math.round(a.left+Rn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(ye.setAttribute("style",""),ye.removeAttribute("style")),Ph=setInterval(U_,250),Ht.delayedCall(.5,function(){return Ih=0}),dn(Se,"touchcancel",ur),dn(ye,"touchstart",ur),Dh(dn,Se,"pointerdown,touchstart,mousedown",I_),Dh(dn,Se,"pointerup,touchend,mouseup",L_),Up=Ht.utils.checkPrefix("transform"),Hh.push(Up),aa=In(),Xh=Ht.delayedCall(.2,Zs).pause(),la=[Se,"visibilitychange",function(){var u=he.innerWidth,d=he.innerHeight;Se.hidden?(E_=u,C_=d):(E_!==u||C_!==d)&&kl()},Se,"DOMContentLoaded",Zs,he,"load",Zs,he,"resize",kl],Lh(dn),ue.forEach(function(u){return u.enable(0,1)}),l=0;l<ae.length;l+=3)Nh(fn,ae[l],ae[l+1]),Nh(fn,ae[l],ae[l+2])}else if(Se){var c=function u(){r.enable(),Se.removeEventListener("DOMContentLoaded",u)};Se.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Pp=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Ph)||(Ph=i)&&setInterval(U_,i),"ignoreMobileResize"in n&&(Fp=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Lh(fn)||Lh(dn,n.autoRefreshEvents||"none"),X_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Hn(n),o=ae.indexOf(s),a=Qs(s);~o&&ae.splice(o,a?6:2),i&&(a?Xi.unshift(he,i,ye,i,_i,i):Xi.unshift(s,i))},r.clearMatchMedia=function(n){ue.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(gi(n)?Hn(n):n).getBoundingClientRect(),a=o[s?Js:$s]*i||0;return s?o.right-a>0&&o.left+a<he.innerWidth:o.bottom-a>0&&o.top+a<he.innerHeight},r.positionInViewport=function(n,i,s){gi(n)&&(n=Hn(n));var o=n.getBoundingClientRect(),a=o[s?Js:$s],l=i==null?a/2:i in Yh?Yh[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/he.innerWidth:(o.top+l)/he.innerHeight},r.killAll=function(n){if(ue.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=js.killAll||[];js={},i.forEach(function(s){return s()})}},r})();re.version="3.15.1";re.saveStyles=function(r){return r?Yl(r).forEach(function(t){if(t&&t.style){var e=mi.indexOf(t);e>=0&&mi.splice(e,5),mi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ht.core.getCache(t),Op())}}):mi};re.revert=function(r,t){return Jp(!r,t)};re.create=function(r,t){return new re(r,t)};re.refresh=function(r){return r?kl(!0):(aa||re.register())&&Zs(!0)};re.update=function(r){return++ae.cache&&Ur(r===!0?2:0)};re.clearScrollMemory=rx;re.maxScroll=function(r,t){return hr(r,t?Rn:je)};re.getScrollFunc=function(r,t){return Lr(Hn(r),t?Rn:je)};re.getById=function(r){return zp[r]};re.getAll=function(){return ue.filter(function(r){return r.vars.id!=="ScrollSmoother"})};re.isScrolling=function(){return!!Ci};re.snapDirectional=Zp;re.addEventListener=function(r,t){var e=js[r]||(js[r]=[]);~e.indexOf(t)||e.push(t)};re.removeEventListener=function(r,t){var e=js[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};re.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var d=[],f=[],h=Ht.delayedCall(i,function(){u(d,f),d=[],f=[]}).pause();return function(p){d.length||h.restart(!0),d.push(p.trigger),f.push(p),s<=d.length&&h.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Ln(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Ln(s)&&(s=s(),dn(re,"refresh",function(){return s=t.batchMax()})),Yl(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(re.create(c))}),e};var G_=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Np=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ze.isTouch?" pinch-zoom":""):"none",t===_i&&r(ye,e)},zh={auto:1,scroll:1},Gw=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ht.core.getCache(s),a=In(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==ye&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(zh[(l=Ei(s)).overflowY]||zh[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Qs(s)&&(zh[(l=Ei(s)).overflowY]||zh[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},ax=function(t,e,n,i){return Ze.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Gw,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&dn(Se,Ze.eventTypes[0],H_,!1,!0)},onDisable:function(){return fn(Se,Ze.eventTypes[0],H_,!0)}})},Vw=/(input|label|select|textarea)/i,V_,H_=function(t){var e=Vw.test(t.target.tagName);(e||V_)&&(t._gsapAllow=!0,V_=e)},Hw=function(t){Ys(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Hn(t.target)||_i,u=Ht.core.globals().ScrollSmoother,d=u&&u.get(),f=fs&&(t.content&&Hn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),h=Lr(c,je),p=Lr(c,Rn),_=1,m=(Ze.isTouch&&he.visualViewport?he.visualViewport.scale*he.visualViewport.width:he.outerWidth)/he.innerWidth,x=0,y=Ln(i)?function(){return i(a)}:function(){return i||2.8},b,v,A=ax(c,t.type,!0,s),S=function(){return v=!1},g=ur,M=ur,P=function(){l=hr(c,je),M=Gl(fs?1:0,l),n&&(g=Gl(0,hr(c,Rn))),b=Ks},E=function(){f._gsap.y=Bl(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},U=function(){if(v){requestAnimationFrame(S);var H=Bl(a.deltaY/2),O=M(h.v-H);if(f&&O!==h.v+h.offset){h.offset=O-h.v;var R=Bl((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",f._gsap.y=R+"px",h.cacheID=ae.cache,Ur()}return!0}h.offset&&E(),v=!0},N,D,F,V,q=function(){P(),N.isActive()&&N.vars.scrollY>l&&(h()>l?N.progress(1)&&h(l):N.resetTo("scrollY",l))};return f&&Ht.set(f,{y:"+=0"}),t.ignoreCheck=function(z){return fs&&z.type==="touchmove"&&U(z)||_>1.05&&z.type!=="touchstart"||a.isGesturing||z.touches&&z.touches.length>1},t.onPress=function(){v=!1;var z=_;_=Bl((he.visualViewport&&he.visualViewport.scale||1)/m),N.pause(),z!==_&&Np(c,_>1.01?!0:n?!1:"x"),D=p(),F=h(),P(),b=Ks},t.onRelease=t.onGestureStart=function(z,H){if(h.offset&&E(),!H)V.restart(!0);else{ae.cache++;var O=y(),R,K;n&&(R=p(),K=R+O*.05*-z.velocityX/.227,O*=G_(p,R,K,hr(c,Rn)),N.vars.scrollX=g(K)),R=h(),K=R+O*.05*-z.velocityY/.227,O*=G_(h,R,K,hr(c,je)),N.vars.scrollY=M(K),N.invalidate().duration(O).play(.01),(fs&&N.vars.scrollY>=l||R>=l-1)&&Ht.to({},{onUpdate:q,duration:O})}o&&o(z)},t.onWheel=function(){N._ts&&N.pause(),In()-x>1e3&&(b=0,x=In())},t.onChange=function(z,H,O,R,K){if(Ks!==b&&P(),H&&n&&p(g(R[2]===H?D+(z.startX-z.x):p()+H-R[1])),O){h.offset&&E();var lt=K[2]===O,Lt=lt?F+z.startY-z.y:h()+O-K[1],Y=M(Lt);lt&&Lt!==Y&&(F+=Y-Lt),h(Y)}(O||H)&&Ur()},t.onEnable=function(){Np(c,n?!1:"x"),re.addEventListener("refresh",q),dn(he,"resize",q),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=p.smooth=!1),A.enable()},t.onDisable=function(){Np(c,!0),fn(he,"resize",q),re.removeEventListener("refresh",q),A.kill()},t.lockAxis=t.lockAxis!==!1,a=new Ze(t),a.iOS=fs,fs&&!h()&&h(1),fs&&Ht.ticker.add(ur),V=a._dc,N=Ht.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:ox(h,h(),function(){return N.pause()})},onUpdate:Ur,onComplete:V.vars.onComplete}),a};re.sort=function(r){if(Ln(r))return ue.sort(r);var t=he.pageYOffset||0;return re.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+he.innerHeight}),ue.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};re.observe=function(r){return new Ze(r)};re.normalizeScroll=function(r){if(typeof r>"u")return Wn;if(r===!0&&Wn)return Wn.enable();if(r===!1){Wn&&Wn.kill(),Wn=r;return}var t=r instanceof Ze?r:Hw(r);return Wn&&Wn.target===t.target&&Wn.kill(),Qs(t.target)&&(Wn=t),t};re.core={_getVelocityProp:Rh,_inputObserver:ax,_scrollers:ae,_proxies:Xi,bridge:{ss:function(){Ci||to("scrollStart"),Ci=In()},ref:function(){return Pn}}};J_()&&Ht.registerPlugin(re);var Jl=new k;function Ri(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Jl.copy(t),Jl[n]=0,Jl.normalize();let c=.5*o/(o+a),u=1-Jl.angleTo(r)/l;return Math.sign(Jl[e])===1?u*c:a/(o+a)+c+c*(1-u)}var fa=class r extends li{constructor(t=1,e=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,u=new k(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=d.length/6,_=new k,m=.5/o;for(let x=0,y=0;x<d.length;x+=3,y+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[x+0]=u.x*Math.sign(l.x)+c.x*s,d[x+1]=u.y*Math.sign(l.y)+c.y*s,d[x+2]=u.z*Math.sign(l.z)+c.z*s,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/p)){case 0:_.set(1,0,0),h[y+0]=Ri(_,c,"z","y",s,n),h[y+1]=1-Ri(_,c,"y","z",s,e);break;case 1:_.set(-1,0,0),h[y+0]=1-Ri(_,c,"z","y",s,n),h[y+1]=1-Ri(_,c,"y","z",s,e);break;case 2:_.set(0,1,0),h[y+0]=1-Ri(_,c,"x","z",s,t),h[y+1]=Ri(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),h[y+0]=1-Ri(_,c,"x","z",s,t),h[y+1]=1-Ri(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),h[y+0]=1-Ri(_,c,"x","y",s,t),h[y+1]=1-Ri(_,c,"y","x",s,e);break;case 5:_.set(0,0,-1),h[y+0]=Ri(_,c,"x","y",s,t),h[y+1]=1-Ri(_,c,"y","x",s,e);break}}static fromJSON(t){return new r(t.width,t.height,t.depth,t.segments,t.radius)}};function lx(r){let t=(Q,I=0,wt=0,Tt=0)=>{let Et=new hn;return Q.add(Et),Et.position.set(I,wt,Tt),Et},e=(Q,I=.36,wt=.05)=>new zi({color:Q,roughness:I,metalness:wt,side:Zn}),n=e(164189),i=e(17718),s=e(10785),o=e(16774358),a=e(9755579),l=e(13302377),c=e(16759865,.28,.56),u=e(12478480,.35,.36),d=e(14870757,.21,.64),f=e(1386528),h=(Q,I,wt,Tt=0,Et=0,st=0)=>{let kt=new Te(I,wt);return Q.add(kt),kt.position.set(Tt,Et,st),kt.castShadow=kt.receiveShadow=!0,kt},p=(Q,I,wt,Tt,Et,st,kt,St,Vt=.04)=>h(Q,new fa(st,kt,St,3,Vt),I,wt,Tt,Et),_=(Q,I,wt,Tt,Et,st,kt)=>{let St=h(Q,new Sr(st,st,kt,56),I,wt,Tt,Et);return St.rotation.x=Math.PI/2,St},m=(Q,I,wt,Tt,Et,st,kt)=>h(Q,new Zr(st,kt,10,60),I,wt,Tt,Et),x=(Q,I,wt,Tt)=>h(Q,new $a(new Ts(Tt.map(Et=>new k(...Et))),Math.max(32,Tt.length*2),wt,10,!1),I);function y(Q,I,wt,Tt,Et,st){return h(Q,new Za(I,{depth:Et,bevelEnabled:!0,bevelSegments:5,bevelSize:st,bevelThickness:st,curveSegments:28}),wt,0,0,Tt)}function b(Q,I,wt,Tt,Et,st,kt){let St=t(Q,I,wt,Tt);St.scale.setScalar(Et);let Vt=h(St,new Zr(.4,.09,12,48,Math.PI*1.52),st);return Vt.rotation.z=.24*Math.PI,_(St,kt,0,0,0,.12,.15),St}let v=t(r);p(v,i,0,0,-.27,3.94,4.86,.26,.13),p(v,n,0,.02,-.1,3.87,4.79,.17,.08);for(let Q=0;Q<3;Q++)p(v,[l,c,a][Q],1.78,1.47-Q*.79,.07,.68,.67,.12,.06);for(let Q=0;Q<5;Q++)p(v,Q%2?a:o,.04,0,Q*.048,3.52,4.46,.05,.025);let A=v.children.slice(-5),S=t(v,0,0,.25);A.push(S),p(S,o,.04,0,0,3.5,4.44,.06,.03),b(S,-.96,1.64,.054,.55,n,l),p(S,s,.06,1.72,.05,1.23,.113,.027),p(S,n,-.1,1.48,.05,.92,.052,.027);for(let Q=0;Q<8;Q++){let I=.99-.297*Q;p(S,Q===0?i:a,.13,I,.047,2.69,Q===0?.16:.017,.018),Q&&(p(S,s,-.94+Q%3*.078,I+.14,.052,.46+Q%3*.156,.052,.02),p(S,n,1.16,I+.14,.052,.41,.049,.018))}p(S,n,.13,-1.43,.05,2.69,.03,.02);for(let Q=0;Q<5;Q++){let I=-1.72+Q*.86;_(S,s,-1.48,I,.04,.105,.027),m(v,d,-1.75,I,.03,.425,.068).rotation.x=Math.PI/2}let g=t(v,1.56,-.22,.58);g.rotation.z=-.28,p(g,i,0,0,0,.22,3.4,.22,.1),p(g,c,0,1.26,0,.235,.11,.235),p(g,c,0,1.19,.145,.073,.97,.05),h(g,new ka(.107,.4,20),c,0,-1.88,0).rotation.z=Math.PI,x(S,n,.023,[[-.8,-1.86,.07],[-.4,-1.62,.07],[-.67,-1.92,.07],[-.2,-1.71,.07],[-.18,-1.85,.07],[.41,-1.77,.07]]);let M=t(r),P=new ws([[.01,-1.94],[1.31,-1.93],[1.82,-1.55],[1.89,-.79],[1.69,-.04],[1.1,.69],[.58,1.31],[.63,1.59],[.97,2.22],[.82,2.28],[.44,1.64],[.01,1.36]].map(Q=>new At(...Q))),E=new Bi(1,1,96,76),U=E.attributes.position;for(let Q=0;Q<=76;Q++){let{x:I,y:wt}=P.getPoint(Q/76);for(let Tt=0;Tt<=96;Tt++){let Et=Tt*Math.PI/48,st=Math.sin(9*Et+.55*wt)+.42*Math.cos(6*Et-wt),kt=I*(1+st*(.018+.059*Math.exp(-Math.pow((wt-1.1)/.65,2))+.074*Math.max(wt-1.5,0)));U.setXYZ(Q*97+Tt,kt*Math.cos(Et),wt+Math.max(wt-1.63,0)*.19*st,kt*.79*Math.sin(Et))}}E.computeVertexNormals(),h(M,E,e(1415275,.84));for(let Q=0;Q<3;Q++){let I=m(M,c,0,1.27+Q*.12,0,.61,.082);I.rotation.x=Math.PI/2,I.scale.y=.84}for(let Q of[-1,1])x(M,c,.065,[[0,1.4,.55],[Q*.69,1.85,.69],[Q*.89,1.58,.73],[Q*.34,1.37,.68],[0,1.4,.58],[Q*.42,1.1,.82],[Q*.56,.49,1.04]]);_(M,c,0,1.42,.72,.17,.17),_(M,i,0,-.59,1.51,.81,.16),m(M,a,0,-.59,1.6,.76,.039),b(M,0,-.59,1.63,1,o,l);let N=[];for(let Q=0;Q<3;Q++){let I=t(M,[-1.74,1.43,2.07][Q],-1.97,[1.09,1.32,.51][Q]);N.push(I);for(let wt=0;wt<[4,7,3][Q];wt++){let Tt=t(I,.035*Math.sin(wt*4),.076+wt*.148,0);Tt.rotation.x=-Math.PI/2,_(Tt,c,0,0,0,.52,.134),m(Tt,u,0,0,.052,.506,.016),wt===[3,6,2][Q]&&(m(Tt,u,0,0,.07,.42,.019),b(Tt,0,0,.068,.52,u,u))}}let D=t(r),F=new br;F.moveTo(0,2.24),F.quadraticCurveTo(.97,1.53,1.88,1.5),F.bezierCurveTo(1.85,-.63,1.66,-1.65,0,-2.46),F.bezierCurveTo(-1.66,-1.65,-1.85,-.63,-1.88,1.5),F.quadraticCurveTo(-.97,1.53,0,2.24),y(D,F,i,-.32,.5,.15),y(D,F,a,.15,.16,.084).scale.set(.96,.96,1),y(D,F,n,.3,.15,.058).scale.set(.84,.84,1);let V=new br;V.moveTo(-1.02,.01);for(let[Q,I]of[[-.79,.24],[-.31,-.25],[.89,.96],[1.13,.72],[-.31,-.76]])V.lineTo(Q,I);V.closePath();let q=y(D,V,l,.52,.18,.053),z=t(r);function H(Q,I,wt,Tt,Et,st){let kt=t(z,Q,I,wt);p(kt,Tt,0,0,0,2.85,1.83,.59,.28);let St=new br;St.moveTo(.3*st,-.71),St.lineTo(.98*st,-1.28),St.lineTo(.91*st,-.68),St.closePath(),y(kt,St,Tt,-.15,.29,.075);for(let Vt=-1;Vt<2;Vt++)_(kt,Et,.55*Vt,0,.31,.155,.098);return kt}H(.74,.7,-.36,a,i,1),H(-.41,-.47,.3,n,o,-1);let O=t(r),R=e(1082722,.24,.13),K=e(5289356,.32,.06),lt=-1.48;p(O,s,0,lt-.2,0,4.12,.33,3.53,.16),p(O,R,0,lt+.035,0,4.26,.4,3.69,.19),p(O,i,0,lt+.19,0,4.15,.14,3.57,.068);let Lt=[[2.04,1.75,-1.26,0,.38,0],[2.03,1.74,-1.14,0,.4,0],[1.96,1.65,-1,-.02,.41,.04],[1.82,1.52,-.7,-.09,.43,.22],[1.65,1.38,-.28,-.14,.46,.46],[1.61,1.33,-.12,-.14,.45,.54],[1.56,1.28,-.035,-.14,.42,.54],[1.46,1.18,0,-.14,.38,.54]],Y=[],ft=[],pt=52;for(let[Q,I,wt,Tt,Et,st]of Lt)for(let kt=0;kt<4;kt++)for(let St=0;St<=12;St++){let Vt=(kt+St/12)*Math.PI/2,C=(kt===0||kt===3?Q-Et:Et-Q)+Et*Math.cos(Vt),T=(kt<2?I-Et:Et-I)+Et*Math.sin(Vt);Y.push(C,wt-T*st,T+Tt)}for(let Q=0;Q<Lt.length-1;Q++)for(let I=0;I<pt;I++){let wt=Q*pt+I,Tt=Q*pt+(I+1)%pt;ft.push(wt,wt+pt,Tt,Tt,wt+pt,Tt+pt)}let Ct=(Lt.length-1)*pt;for(let Q=1;Q<pt-1;Q++)ft.push(Ct,Ct+Q+1,Ct+Q);let mt=new pn;mt.setAttribute("position",new Me(Y,3)),mt.setIndex(ft),mt.computeVertexNormals(),h(O,mt,R);for(let Q of[-1,1]){p(O,R,Q*1.08,.7,-1.11,.52,1.03,.92,.18);for(let I of[-1,1])p(O,K,Q*1.08,1.23,-1.12+I*.34,.43,.57,.24,.105);p(O,s,Q*1.08,1.22,-1.11,.48,.09,.52,.04)}let It=t(O,0,-.085,.18);It.rotation.x=-Math.PI/2+Math.atan(.54),_(It,i,0,0,.026,1.34,.25),m(It,c,0,0,.148,1.26,.035),_(It,s,0,0,.14,1.21,.065);let ie=t(It),Ot=new br;Ot.absarc(0,0,1.185,0,2*Math.PI,!1);for(let Q=0;Q<10;Q++){let I=Q*.553+.075,wt=new As;wt.absarc(.92*Math.cos(I),.92*Math.sin(I),.185,0,2*Math.PI,!0),Ot.holes.push(wt)}y(ie,Ot,o,.244,.088,.022),_(It,c,0,0,.37,.61,.1),_(It,i,0,0,.433,.56,.068),b(It,0,0,.49,.78,o,l),p(It,c,1,-.43,.425,.58,.13,.12,.045).rotation.z=-.42;let Wt=t(O,0,1.25,-1.12);x(Wt,K,.245,[[-1.78,-.06,0],[-1.51,.18,0],[-.97,.27,0],[0,.33,0],[.97,.27,0],[1.51,.18,0],[1.78,-.06,0]]);for(let Q of[-1,1]){let I=t(Wt,1.82*Q,-.1,0);I.rotation.z=-.28*Q;let wt=new Ja([[0,.46],[.26,.445],[.39,.39],[.467,.26],[.477,.04],[.51,-.12],[.59,-.25],[.61,-.32],[.585,-.36],[0,-.36]].map(Tt=>new At(...Tt)),56);h(I,wt,K),m(I,c,0,-.29,0,.6,.036).rotation.x=Math.PI/2,h(I,new Sr(.589,.53,.15,52),i,0,-.42,0),m(I,s,0,-.49,0,.472,.046).rotation.x=Math.PI/2}let Bt=new Ts([[-2.25,1.14,-1.12],[-2.66,1.52,-.88],[-2.8,.62,-.2],[-2.61,-.83,.78],[-2.25,-1.5,1.72],[-1.66,-1.62,2.03],[-1.22,-1.54,1.77]].map(Q=>new k(...Q))),j=[],gt=[];for(let Q=0;Q<=320;Q++){let I=Q/320,wt=I*Math.PI*40,Tt=Bt.getPoint(I),Et=Bt.getTangent(I),st=new k(0,0,1).cross(Et).normalize(),kt=st.clone().cross(Et),St=.117*Math.min(1,12*I,12*(1-I));Tt.addScaledVector(st,St*Math.cos(wt)).addScaledVector(kt,St*Math.sin(wt)),j.push(Tt.toArray())}let ut=x(O,s,.048,j),G=ut.geometry.attributes.position.array.slice();ut.userData.cord=!0,ut.frustumCulled=!1;let vt=ut.geometry.attributes.normal,Jt=vt.array.slice(),Gt=0,Xt=0;function jt(){let Q=Wt.rotation.z,I=Wt.position.y-1.25;if(Gt===Q&&Xt===I)return;Gt=Q,Xt=I;let wt=ut.geometry.attributes.position,{radialSegments:Tt,tubularSegments:Et}=ut.geometry.parameters,st=Math.cos(Q)-1,kt=Math.sin(Q);for(let St=0;St<wt.count;St++){let Vt=Math.floor(St/(Tt+1))/Et,C=Math.min(1,Math.max(0,(Vt-.09)/.8)),T=1-C*C*(3-2*C),W=G[St*3],ct=G[St*3+1],it=ct-1.25;wt.setXY(St,W+T*(st*W-kt*it),ct+T*(I+kt*W+st*it));let yt=Jt[St*3],bt=Jt[St*3+1];vt.setXY(St,yt+T*(st*yt-kt*bt),bt+T*(kt*yt+st*bt))}vt.needsUpdate=wt.needsUpdate=!0}return{lead:ut,list:[v,M,D,z,O],stacks:N,pen:g,check:q,receiver:Wt,dial:It,wheel:ie,sheets:A,gold:c,cable:jt}}var Jh=class extends bs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new li;t.deleteAttribute("uv");let e=new zi({side:mn}),n=new zi,i=new il(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new Te(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Fa(t,n,6),a=new Tn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Te(t,da(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Te(t,da(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Te(t,da(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new Te(t,da(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new Te(t,da(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let h=new Te(t,da(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function da(r){return new Ka({color:0,emissive:16777215,emissiveIntensity:r})}var cx="data:image/webp;base64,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";function hx(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new pn;l.morphTargetsRelative=a;let c=0;for(let u=0;u<r.length;++u){let d=r[u],f=0,h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,d=[];for(let f=0;f<r.length;++f){let h=r[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=r[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=ux(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let _=0;_<o[u].length;++_)h.push(o[u][_][f]);let p=ux(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function ux(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?Bn:u.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new oi(o,e,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<e;p++){let _=u.getComponent(f,p);a.setComponent(f+d,p,_)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}var Xw=new Float64Array(1),wR=new Int32Array(Xw.buffer);function fx(r,t){let e=new hn;r.add(e);let n=(H,O=.57,R=0)=>new zi({color:H,roughness:O,metalness:R}),i=n(29778,.48,.1),s=n(9758),o=n(16775391),a=n(10476481),l=n(12778598),c=n(14213851,.24,.55),u=n(465170),d=n(1190947,.19,.28),f=new Po({color:13893513}),h=(H,O,R,K,lt,Lt)=>{let Y=new Te(O,R);return Y.position.set(K,lt,Lt),H.add(Y),Y.castShadow=Y.receiveShadow=!0,Y},p={};function _(H,O,R,K,lt,Lt,Y,ft,pt){let Ct=[lt,Lt,Y,ft].join();return h(H,p[Ct]??=new fa(lt,Lt,Y,3,ft),pt,O,R,K)}_(e,0,0,-.19,3.46,4.72,.56,.24,s),_(e,0,0,.075,3.52,4.76,.55,.24,i),_(e,0,-.69,.35,3.18,3.05,.08,.04,s),_(e,0,1.48,.36,3.14,.92,.16,.08,u),_(e,0,1.48,.443,2.97,.76,.045,.02,d),_(e,0,2.14,.335,2.6,.15,.06,.025,u);for(let H=0;H<2;H++)_(e,(H?1:-1)*1.43,2.14,.355,.12,.12,.05,.02,c);let m=[[0,1,.96,0],[.5,.5,0,.92],[.5,-.5,0,.92],[0,-1,.96,0],[-.5,-.5,0,.92],[-.5,.5,0,.92],[0,0,.96,0]],x=["012345","12","01643","01623","5612","05623","056234","012","0123456","012356"],y={\u0413:[0,4,5].map(H=>m[H]),\u041E:[0,1,2,3,4,5].map(H=>m[H]),\u0414:[...[0,1,2,3,4,5].map(H=>m[H]),[-.7,-1.12,0,.33],[.7,-1.12,0,.33],[0,-1,1.39,0]],"+":[[0,0,1.34,0],[0,0,0,1.34]],"\u2212":[[0,0,1.34,0]],"\xD7":[[0,0,1.1,1.1],[0,0,1.1,-1.1]],"\xF7":[[0,0,1.4,0],[0,.64,.12,0],[0,-.64,.12,0]],"=":[[0,.32,1.36,0],[0,-.32,1.36,0]],".":[[0,-.85,.16,0]],C:[0,3,4,5].map(H=>m[H]),"%":[[0,0,1.2,1.8],[-.55,.7,.13,0],[.55,-.7,.13,0]],"\u2190":[[0,0,1.6,0],[-.5,.35,.6,.7],[-.5,-.35,.6,-.7]]},b=(...H)=>H.map(O=>m[O]);Object.assign(y,{" ":[],\u0421:y.C,\u0410:b(0,1,2,4,5,6),\u0411:b(0,2,3,4,5,6),\u0412:b(0,1,2,3,4,5,6),\u0415:b(0,3,4,5,6),\u0417:b(0,1,2,3,6),\u0422:[[0,1,1.23,0],[0,0,0,2]],\u0420:b(0,1,4,5,6),\u0427:b(1,2,5,6),\u041B:[[.5,0,0,2],[.13,1,.74,0],[-.4,0,.32,2]],\u0418:[[.5,0,0,2],[-.5,0,0,2],[0,0,1,2]],\u041C:[[.55,0,0,2],[-.55,0,0,2],[-.27,.51,.55,-1],[.27,.51,.55,1]]});function v(H,O,R,K,lt,Lt,Y){let ft=[];[...O].forEach((Ct,mt)=>{let It=y[Ct]||[...x[+Ct]].map(ie=>m[ie]);for(let[ie,Ot,Wt,Bt]of It){let j=new li((Math.hypot(Wt,Bt)+.08)*Lt,.19*Lt,.009);j.rotateZ(Math.atan2(Bt,Wt)),j.translate((ie+(mt-(O.length-1)/2)*1.62)*Lt,Ot*Lt,0),ft.push(j)}});let pt=h(H,hx(ft),Y,R,K,lt);return pt.castShadow=!1,pt.receiveShadow=!1,pt}v(e,"\u0420\u0410\u0411\u041E\u0422\u0410\u0415\u041C",0,1.66,.474,.125,f),v(e,"\u0421 2011 \u0413\u041E\u0414\u0410",0,1.31,.474,.132,f);let A=[];[..."C%\u2190\xF7789\xD7456\u2212123+0.0="].forEach((H,O)=>{if(O===18)return;let R=(O%4-1.5)*.768+(O===16?.384:O===17?.768:0),K=.45-Math.floor(O/4)*.574,lt=new hn;lt.position.set(R,K,.4),e.add(lt);let Lt=O===19||O===0?l:O%4===3||O<4?a:o;_(lt,0,0,0,O===16?1.45:.69,.51,.25,.091,Lt),v(lt,H,0,0,.129,.121,s),lt.userData.home=lt.position.clone(),A.push(lt)});let S=new ja().load(cx,t);S.colorSpace=Un;let g=new zi({map:S,side:Zn,roughness:1,emissive:3420969}),M=new hn;e.add(M),M.position.set(0,2.14,.36);let P=64,E=2.21,U=new Bi(E,1,1,P),N=h(M,U,g,0,0,0);N.frustumCulled=!1;let D=n(3427392),F=[],V=(H,O)=>{H.userData.part=O,H.visible=!globalThis.sonelYears||globalThis.sonelYears.includes(O)};for(let H=0;H<17;H++){let O=new hn;if(M.add(O),F.push(O),H===0){for(let R=0;R<2;R++)for(let K=0;K<10;K++)V(v(O,String(K),-.43+R*.17,0,0,.1,D),32+R*10+K);["\u041B\u0415\u0422","\u0413\u041E\u0414","\u0413\u041E\u0414\u0410"].forEach((R,K)=>V(v(O,R,.24,0,0,.097,D),52+K));continue}if(H===1){v(O,"\u0421\u0427\u0418\u0422\u0410\u0415\u041C \u0417\u0410 \u0412\u0410\u0421",0,0,0,.084,D);continue}if(H===2||H===12){_(O,0,0,0,1.85,.016,.003,.001,D);continue}for(let R=0;R<2;R++){let K=R?.22+H%3*.05:.53+H%5*.09,lt=h(O,new li(K,.031,.005),D,R?.92-K/2:-.92+K/2,0,0);lt.castShadow=!1}}function q(H){let O=U.attributes.position,R=K=>[1.6*Math.sin(K/1.6),1.6*(1-Math.cos(K/1.6))+.32*K];for(let K=0;K<=P;K++){let[lt,Lt]=R(H*(1-K/P));O.setXYZ(2*K,-E/2,lt,Lt),O.setXYZ(2*K+1,E/2,lt,Lt)}O.needsUpdate=!0,U.computeVertexNormals(),F.forEach((K,lt)=>{let Lt=H-.155-(lt===0?0:.239+(lt-1)*.144);if(K.visible=Lt>.04,!K.visible)return;let[Y,ft]=R(Lt),pt=Math.atan2(Math.sin(Lt/1.6)+.32,Math.cos(Lt/1.6));K.rotation.x=pt,K.position.set(0,Y-.009*Math.sin(pt),ft+.009*Math.cos(pt))})}let z=-1;return{root:e,keys:A,update(H){let{tape:O}=H;Math.abs(O-z)>.001&&(q(O),z=O)}}}Hi.registerPlugin(re);var mx=document.querySelector("#stage"),Kl=[...document.querySelectorAll("section")],Ii=matchMedia("(prefers-reduced-motion: reduce)"),ps=matchMedia("(max-width:940px)"),no=new ih({alpha:!0,antialias:!0,powerPreference:"low-power"});mx.append(no.domElement);no.shadowMap.enabled=!0;no.shadowMap.type=Rs;var dr=new bs,Qh=new Cs(-1,1,1,-1,.1,100);Qh.position.z=24;var zr=new Fo(16775406,2.04);zr.position.set(-5,8,10);zr.castShadow=!0;zr.shadow.radius=3.5;var gx=new Jh,_x=new Vo(no);dr.environment=_x.fromScene(gx,.035).texture;dr.environmentIntensity=.29;gx.dispose();_x.dispose();zr.shadow.mapSize.set(1024,1024);Object.assign(zr.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:32});zr.shadow.normalBias=.018;var jh=new Fo(11927514,2.45);jh.position.set(4,1,-4);dr.add(zr,jh,new tl(16777215,10730665,1.12));var tf=new hn;dr.add(tf);tf.add(zr,zr.target,jh,jh.target);var $p=!1;function ef(){$p||($p=!0,requestAnimationFrame(()=>{$p=!1,no.render(dr,Qh)}))}var Fr=fx(dr,ef);document.body.classList.add("motion");var $h=!1,pa=new Te(new Bi(6,1.05),new Si({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 p=v-.5;gl_FragColor=vec4(.01,.10,.06,.25*exp(-18.*dot(p,p)));}"}));dr.add(pa);var Ie=lx(dr),Kp=[Fr.root,...Ie.list];Ie.sheets.at(-1).attach(Ie.pen);var xx=[[.265,-.4,.31,-.23,.99],[.74,-.2,-.34,.14,.95],[.263,.19,.05,-.055,.99],[.74,-.1,-.34,.035,.96],[.135,-.07,.22,-.12,.31],[.742,.42,-.61,.015,.92]],Qp=["#edf3e9","#063f33","#faf9f0","#103d31","#f3f5eb","#062f26"],qw=document.querySelector("#track"),Yw=document.querySelector("#number"),Zw=document.querySelector(".team"),ma=[],Dn=0,Or=0,fr=1,jp=0,$l=[],im={x:0,y:0};function Jw(){Or=innerWidth,Dn=innerHeight,no.setPixelRatio(Math.min(devicePixelRatio,ps.matches?1.45:1.55)),no.setSize(Or,Dn),fr=ps.matches?Math.min(Or*.84,430)/6.65:Math.min(Or*.46/5.8,Math.max(300,Dn-125)/6.45),Object.assign(Qh,{left:-Or/2/fr,right:Or/2/fr,top:Dn/2/fr,bottom:-Dn/2/fr}),Qh.updateProjectionMatrix(),ma=Kl.map(r=>r.offsetTop+r.offsetHeight/2),$l=Kl.map((r,t)=>{let n=r.querySelector(t===4?".team":t===0?".copy>p":"h2").getBoundingClientRect(),i=r.querySelector(".copy").getBoundingClientRect();return{y:scrollY+n.top+n.height*(t===4?.84:.5),x:t===4?n.left+n.width*.18:i.right-i.width*(t===0?.222:.178),size:i.width*(t===0?.5:.367)/5.41}})}var xi=r=>Math.max(0,Math.min(1,r)),Br=r=>r*r*(3-2*r),ga=new hn;dr.add(ga);var dx=Ie.stacks.flatMap((r,t)=>r.children.map((e,n)=>{let i=e.clone();return ga.add(i),{coin:e,token:i,from:new k,to:new k,s:t,n}}));function $w(r){if(ga.visible=r>0&&r<1,!ga.visible){dx.forEach(({coin:t})=>t.visible=!0);return}Ie.list[1].updateMatrixWorld(!0),Ie.list[2].updateMatrixWorld(!0),dx.forEach(({coin:t,token:e,from:n,to:i,s,n:o},a)=>{let l=Br(xi((r-.04-.026*(a*7%13))/.58));if(t.visible=l===0||!ga.visible,e.visible=l>0&&l<1,!e.visible||!ga.visible)return;t.getWorldPosition(n);let c=a%2?1:-1,u=a/14*Math.PI;i.set(c*1.45*Math.sin(u),1.86*Math.cos(u),.48).applyMatrix4(Ie.list[2].matrixWorld),e.position.lerpVectors(n,i,l),e.position.y+=Math.sin(Math.PI*l)*(1.1+a%4*.34),e.position.z+=Math.sin(Math.PI*l)*1.7,e.rotation.set(-Math.PI*.5*(1-l)+Math.sin(Math.PI*l)*(s-1),l*Math.PI*2,.3*Math.sin(o*8+l)),e.scale.setScalar((1-.38*l)*(1-Br(xi((l-.7)/.3)))*(.7+.3*Ie.list[1].scale.x))})}var Ql=new hn;dr.add(Ql);var vx=Fr.keys.map((r,t)=>{let e=r.userData.home.clone();e.z=.446,r.position.copy(e);let n=r.clone();Ql.add(n);let i=n.children[0];i.material=i.material.clone();let s=i.material.color.clone(),o=t===16?1.45:.69,a=i.geometry=i.geometry.clone(),l=a.attributes.position,c=l.clone();for(let f=0;f<l.count;f++){let h=l.getX(f)*2/o,p=l.getY(f)*2/.51,_=.325*Math.max(Math.abs(h),Math.abs(p))/Math.max(.001,Math.hypot(h,p));c.setXYZ(f,_*h,_*p,l.getZ(f)*.6)}a.morphAttributes.position=[c],i.updateMorphTargets();let u=new Te(new Sr(.32,.32,.136,40),Ie.gold);u.rotation.x=Math.PI/2,n.add(u);let d=new Te(new Zr(.248,.021,6,28),Ie.gold);return d.position.z=.078,n.add(d),{key:r,copy:n,cap:i,original:s,rim:d,money:u,home:e,pos:new k,start:new k,goal:new k,i:t}});function yx(){let r=Hi.utils.random;vx.forEach(t=>{t.delay=r(.01,.19),t.lift=r(.5,1.7),t.drift=r(-.65,.65),t.roll=r(-2.3,2.3),t.turn=r(-3,3),t.depth=r(1,2.8)})}yx();var tm=!1,em=performance.now(),px=scrollY,Kh=0,nm=0;function Kw(r){if(!(r>.001&&r<.999&&!Ii.matches)){Ql.visible=!1,Fr.keys.forEach(e=>e.visible=!0),tm=!1;return}tm||(yx(),tm=!0),Fr.root.updateMatrixWorld(),Ie.list[0].updateMatrixWorld(),Ql.visible=!0;for(let e of vx){let{key:n,copy:i,cap:s,original:o,rim:a,money:l,home:c,i:u}=e,d=xi((r-e.delay)/(.87-e.delay)),f=Br(d),h=Math.sin(d*Math.PI);if(n.visible=d===0,i.visible=d>0&&d<1,!i.visible)continue;e.start.copy(c).applyMatrix4(Fr.root.matrixWorld),e.goal.set(c.x*.8,c.y*.78+.35,.28).applyMatrix4(Ie.list[0].matrixWorld),e.pos.lerpVectors(e.start,e.goal,f),e.pos.x+=h*(c.x*.68+e.drift)*(ps.matches?.24:1),e.pos.y+=h*(e.lift*.57+c.y*.38+Kh*.15)*(ps.matches?.24:1),e.pos.z+=h*e.depth,i.position.copy(e.pos);let p=Br(xi((d-.1)/.36));s.morphTargetInfluences[0]=p,s.material.color.copy(o).lerp(Ie.gold.color,p),s.material.metalness=.05+.52*p,s.material.roughness=.55-.31*p,i.children[1].scale.setScalar(Math.max(.001,1-p)),s.visible=p<.96,l.visible=!s.visible,a.visible=l.visible,a.scale.setScalar(p),i.rotation.set(Fr.root.rotation.x*(1-f)+e.turn*h,Fr.root.rotation.y+f*Math.PI*2,Fr.root.rotation.z+e.roll*h),i.scale.setScalar(xx[0][4]*(1-.38*p)*(1-Br(xi((d-.62)/.38)))*(ps.matches?$l[0].size/fr:1))}}var eo=scrollY,rm=scrollY,Pi=[];function Qw(r){let t=scrollY,e=t-rm;for(Ii.matches||ps.matches||document.hidden||Math.abs(e)>Dn*.95?Pi.length=0:e&&(Pi.length&&Pi.at(-1).delta*e<0?(Pi.length=0,Pi.push({delta:t-eo,time:r})):Pi.push({delta:e,time:r})),rm=t;Pi.length&&r-Pi[0].time>=145;)Pi.shift();eo=t;for(let n of Pi){let i=(r-n.time)/145;eo-=n.delta*(1-i)*(1-i)}}function nf(){let r=performance.now(),t=Math.min(.1,(r-em)/1e3);Qw(r);let e=(eo-px)/Math.max(12,r-em);px=eo,em=r,Kh=Qu.damp(Kh,Math.min(3,Math.abs(e)),9,t);let n=ps.matches,i=eo+Dn/2,s=0;for(;s<4&&i>=ma[s+1];)s++;let o=xi((i-ma[s])/(ma[s+1]-ma[s])),a=Ii.matches?Math.round(o):Br(xi((o-.11)/.78));jp=s+Math.round(o),n&&(jp=Kl.findLastIndex(f=>f.offsetTop<=scrollY+Dn*.65));let l=Math.max(0,jp),c=a;for(let f=0;f<Kp.length;f++){let h=Kp[f],[p,_,m,x,y]=xx[f],b=f-s-a,v=f===4,A=n?Dn/2+scrollY-$l[f].y:v?-Zw.offsetHeight*.36-18+scrollY+Dn/2-ma[f]:-35,S=n?1:1-Br(xi((Math.abs(b)-.06)/.72));h.visible=n?Math.abs(A)<Dn/2+fr*3.55:S>.001;let g=n&&!Ii.matches?Math.max(-1,Math.min(1,(scrollY-Kl[f].offsetTop)/Dn)):0,M=n?f===3?0:-g*.11:b;if(!Ii.matches){let U=n?xi((Dn*.5-A)/Dn):Math.min(1,Math.abs(b)*1.7),N=n?xi((U-.87)/.13)*.36:U;f===1&&(Ie.pen.rotation.z=-.28-N*.24),f===2&&Ie.stacks.forEach((D,F)=>{D.position.y=-1.97+Math.pow(N,1+F*.5)*(1.6+F*.45),D.rotation.z=N*(F-1)*.45}),f===5&&!$h&&(Ie.receiver.rotation.z=.24*N,Ie.cable())}let P=n?$l[f].size/fr*(v?1.83:f===5?1.07:1):1,E=n?$l[f].x-Or/2:(p-.5)*Or;h.position.set(E/fr+(n||v?0:M*(f%2?-1:1)*1.68),A/fr-(n?0:.16)+(n?0:Math.sin(b*Math.PI)*.16),0),h.rotation.set(_+im.y+M*.4,m+im.x+M*1.84,x+M*.41),h.scale.setScalar(y*P*Math.max(.001,S))}Kw(!n&&s===0?c:0);let u=Kp[l],d=Ii.matches||n?0:1-Br(xi((s+a-.38)/.59));if(Ie.sheets.forEach((f,h)=>{let p=Br(xi(d*(1.1+h*.075)-h*.055)),_=p*(.58+.136*h);f.position.x=-1.48+(1.48+(h===5?0:.04))*Math.cos(_),f.position.z=h*.048+1.48*Math.sin(_)+p*(.05+h*.13),f.rotation.y=-_,f.rotation.z=p*(h-2)*.048}),Ie.pen.position.z=.33+d*.15,!Ii.matches&&!n&&$w(s===2?a:0),tf.position.copy(u.position),n&&(tf.position.y=0),pa.position.copy(u.position),pa.position.z=-5,pa.position.y-=(l===2?2.5:3.04)*u.scale.x,pa.scale.copy(u.scale),pa.visible=!n&&u.visible&&l!==4,Fr.update({digit:0,tape:.85,press:0}),n)document.body.style.backgroundColor=Qp[l];else{let f=Ii.matches?a:xi((o-.27)/.46);document.body.style.backgroundColor=Hi.utils.interpolate(Qp[s],Qp[s+1],f)}Yw.textContent="0"+(l+1),qw.style.transform="scaleX("+scrollY/Math.max(1,document.documentElement.scrollHeight-Dn)+")",ef(),(Pi.length||Kh>.04&&Ql.visible)&&!nm&&(nm=requestAnimationFrame(()=>{nm=0,nf()}))}function rf(){Pi.length=0,eo=rm=scrollY,Jw(),nf()}rf();re.create({start:0,end:"max",onUpdate:nf,onRefresh:rf});Kl.forEach((r,t)=>{let e=r.querySelectorAll(".copy,.team");Ii.matches||Hi.matchMedia().add("(min-width:941px)",()=>{Hi.timeline({scrollTrigger:{trigger:r,start:"top bottom",end:"bottom top",scrub:.14}}).fromTo(e,{opacity:0,y:70,clipPath:"inset(0 0 95% 0)"},{opacity:1,clipPath:"inset(0 0 0% 0)",y:0,duration:.34,ease:"power1.inOut"}).to(e,{opacity:1,duration:.32}).to(e,{opacity:0,y:-60,clipPath:"inset(90% 0 0 0)",duration:.34,ease:"power1.inOut"})})});Ii.matches||(Hi.from(mx,{opacity:0,duration:.65}),window.addEventListener("pointermove",r=>{r.pointerType!=="mouse"||ps.matches||Hi.to(im,{x:(r.clientX/Or-.5)*.105,y:(r.clientY/Dn-.5)*.08,duration:.2,ease:"power2.out",overwrite:!0,onUpdate:nf})}));function sm(r,t){Ii.matches||Hi.to(r,{...t,overwrite:!0,duration:.5,ease:"back.out(1.45)",onUpdate:ef})}document.querySelectorAll("[data-price]").forEach((r,t)=>r.addEventListener("click",()=>{Ie.stacks.forEach((e,n)=>sm(e.scale,{y:[[1,1,1],[.66,.64,.72],[.46,.34,.62],[.32,.26,.49]][t][n]}))}));document.querySelectorAll("#services details").forEach((r,t)=>r.addEventListener("toggle",()=>{r.open&&sm(Ie.pen.position,{x:[1.56,1.03,.62,.22][t],y:-.22-.08*t})}));document.querySelectorAll("#trust details").forEach(r=>r.addEventListener("toggle",()=>sm(Ie.check.position,{z:document.querySelector("#trust details[open]")?.85:.52})));var Mx=document.querySelector("#office"),jw;function Sx(){if(Ii.matches||$h||document.hidden)return;$h=!0;let r=Ie.receiver,t={t:0};jw=Hi.timeline({onUpdate:()=>{Ie.cable(),ef()},onComplete:()=>{$h=!1}}).to(r.position,{y:1.81,duration:.29,ease:"power2.out"},0).to(r.rotation,{z:-.11,duration:.22},0).to(r.rotation,{z:.095,duration:.13,repeat:3,yoyo:!0,ease:"sine.inOut"},.22).to(Ie.wheel.rotation,{z:-1.21,duration:.47,ease:"power2.inOut"},0).to(Ie.wheel.rotation,{z:0,duration:.65,ease:"power2.out"},.5).to(r.rotation,{z:0,duration:.32},.78).to(r.position,{y:1.25,duration:.42,ease:"power2.inOut"},.77).to(t,{t:Math.PI*6,duration:.46,ease:"none",onUpdate(){Ie.list[4].rotation.z=.015+.013*Math.sin(t.t)}},.25)}new IntersectionObserver(([r])=>{r.isIntersecting&&Sx()},{threshold:.63}).observe(Mx);Mx.querySelectorAll("a,button").forEach(r=>["focus","pointerenter"].forEach(t=>r.addEventListener(t,Sx)));new ResizeObserver(()=>{rf(),re.refresh()}).observe(document.querySelector("main"));window.addEventListener("resize",rf);document.fonts.ready.then(()=>re.refresh());})();
