(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Sp=0,Ph=1,Mp=2;var ls=1,bp=2,ho=3,Fr=0,Rn=1,mi=2,cs=0,fo=1,Ih=2,Lh=3,Dh=4,Tp=5;var us=100,wp=101,Ap=102,Ep=103,Cp=104,Rp=200,Pp=201,Ip=202,Lp=203,Nh=204,Uh=205,Dp=206,Np=207,Up=208,Fp=209,Op=210,Bp=211,zp=212,kp=213,Gp=214,Fl=0,Ol=1,Bl=2,$s=3,zl=4,kl=5,Gl=6,Vl=7,Fh=0,Vp=1,Hp=2,qi=0,Oh=1,Bh=2,zh=3,kh=4,Gh=5,Vh=6,Hh=7;var Wh=300,hr=301,Or=302,ha=303,fa=304,Hl=1e3,ki=1001,Wl=1002,Le=1003,pc=1004;var Xh=1005;var En=1006,Wp=1007;var hs=1008;var Gn=1009,qh=1010,Yh=1011,po=1012,mc=1013,Li=1014,Vn=1015,Di=1016,gc=1017,_c=1018,fs=1020,Zh=35902,Jh=35899,$h=1021,Kh=1022,Ni=1023,Vi=1026,Yi=1027,Qh=1028,xc=1029,Br=1030,vc=1031;var yc=1033,da=33776,pa=33777,ma=33778,ga=33779,Sc=35840,Mc=35841,bc=35842,Tc=35843,wc=36196,Ac=37492,Ec=37496,Cc=37488,Rc=37489,_a=37490,Pc=37491,Ic=37808,Lc=37809,Dc=37810,Nc=37811,Uc=37812,Fc=37813,Oc=37814,Bc=37815,zc=37816,kc=37817,Gc=37818,Vc=37819,Hc=37820,Wc=37821,Xc=36492,qc=36494,Yc=36495,Zc=36283,Jc=36284,xa=36285,$c=36286;var $o=2300,Xl=2301,Dl=2302,bh=2303,Th=2400,wh=2401,Ah=2402;var Xp=3200;var Kc=0,qp=1,fr="",An="srgb",Ko="srgb-linear",Qo="linear",me="srgb";var Nl=7680;var Yp=519,Zp=512,Jp=513,$p=514,jh=515,Kp=516,Qp=517,tf=518,ef=519,jp=35044;var nf="300 es",fi=2e3,Ks=2001;function X_(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var q_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(q_.Float16Array=Float16Array);function Y_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Qs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function tm(){let r=Qs("canvas");return r.style.display="block",r}var Yd={},js=null;function rf(...r){let t="THREE."+r.shift();js?js("log",t,...r):console.log(t,...r)}function em(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function zt(...r){r=em(r);let t="THREE."+r.shift();if(js)js("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Bt(...r){r=em(r);let t="THREE."+r.shift();if(js)js("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Gi(...r){let t=r.join(" ");t in Yd||(Yd[t]=!0,zt(...r))}function nm(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var im={[Fl]:Fl,[Bl]:Gl,[zl]:zl,[$s]:kl,[Ol]:Ol,[Gl]:Bl,[Vl]:Vl,[kl]:$s},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zd=1234567,Zo=Math.PI/180,to=180/Math.PI;function mo(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[r&255]+mn[r>>8&255]+mn[r>>16&255]+mn[r>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function te(r,t,e){return Math.max(t,Math.min(e,r))}function sf(r,t){return(r%t+t)%t}function Z_(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function J_(r,t,e){return r!==t?(e-r)/(t-r):0}function Jo(r,t,e){return(1-e)*r+e*t}function $_(r,t,e,n){return Jo(r,t,1-Math.exp(-e*n))}function K_(r,t=1){return t-Math.abs(sf(r,t*2)-t)}function Q_(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function j_(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function t0(r,t){return r+Math.floor(Math.random()*(t-r+1))}function e0(r,t){return r+Math.random()*(t-r)}function n0(r){return r*(.5-Math.random())}function i0(r){r!==void 0&&(Zd=r);let t=Zd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function r0(r){return r*Zo}function s0(r){return r*to}function o0(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function a0(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function va(r){return Math.pow(2,Math.floor(Math.log2(r)))}function l0(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),d=s((t-n)/2),h=o((t-n)/2),f=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*u,l*d,l*h,a*c);break;case"YZY":r.set(l*h,a*u,l*d,a*c);break;case"ZXZ":r.set(l*d,l*h,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*f,a*c);break;case"YXY":r.set(l*f,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*f,a*u,a*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function of(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rm(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function sm(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var go={DEG2RAD:Zo,RAD2DEG:to,generateUUID:mo,clamp:te,euclideanModulo:sf,mapLinear:Z_,inverseLerp:J_,lerp:Jo,damp:$_,pingpong:K_,smoothstep:Q_,smootherstep:j_,randInt:t0,randFloat:e0,randFloatSpread:n0,seededRandom:i0,degToRad:r0,radToDeg:s0,isPowerOfTwo:o0,ceilPowerOfTwo:a0,floorPowerOfTwo:va,setQuaternionFromProperEuler:l0,normalize:sm,denormalize:rm},hf=class hf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hf.prototype.isVector2=!0;var jt=hf,Wi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(d!==x||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*x;m<0&&(h=-h,f=-f,p=-p,x=-x,m=-m);let _=1-a;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);_=Math.sin(_*v)/A,a=Math.sin(a*v)/A,l=l*_+h*a,c=c*_+f*a,u=u*_+p*a,d=d*_+x*a}else{l=l*_+h*a,c=c*_+f*a,u=u*_+p*a,d=d*_+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-a*f,t[e+2]=c*p+u*f+a*h-l*d,t[e+3]=u*p-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),h=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ff=class ff{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ff.prototype.isVector3=!0;var Y=ff,eh=new Y,Jd=new Wi,df=class df{constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],x=i[0],m=i[3],_=i[6],v=i[1],A=i[4],M=i[7],w=i[2],T=i[5],g=i[8];return s[0]=o*x+a*v+l*w,s[3]=o*m+a*A+l*T,s[6]=o*_+a*M+l*g,s[1]=c*x+u*v+d*w,s[4]=c*m+u*A+d*T,s[7]=c*_+u*M+d*g,s[2]=h*x+f*v+p*w,s[5]=h*m+f*A+p*T,s[8]=h*_+f*M+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=e*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-u*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(u*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};df.prototype.isMatrix3=!0;var Wt=df,nh=new Wt,$d=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c0(){let r={enabled:!0,workingColorSpace:Ko,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===me&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fr?Qo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ko]:{primaries:t,whitePoint:n,transfer:Qo,toXYZ:$d,fromXYZ:Kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:n,transfer:me,toXYZ:$d,fromXYZ:Kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),r}var oe=c0();function ar(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Js(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Us,ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Qs("canvas")),Us.width=t.width,Us.height=t.height;let i=Us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ar(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ar(e[n]/255)*255):e[n]=ar(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u0=0,eo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=mo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ih(i[o].image)):s.push(ih(i[o]))}else s=ih(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ih(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ql.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var h0=0,rh=new Y,Cn=class r extends Hi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=ki,i=ki,s=En,o=hs,a=Ni,l=Gn,c=r.DEFAULT_ANISOTROPY,u=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=mo(),this.name="",this.source=new eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hl:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hl:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Wh;Cn.DEFAULT_ANISOTROPY=1;var pf=class pf{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],x=l[2],m=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(f+1)/2,w=(_+1)/2,T=(u+h)/4,g=(d+x)/4,b=(p+m)/4;return A>M&&A>w?A<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(A),i=T/n,s=g/n):M>w?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=T/i,s=b/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=g/s,i=b/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pf.prototype.isVector4=!0;var Me=pf,Yl=class extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Cn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new eo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jo=class extends Cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends Cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var dc=class dc{constructor(t,e,n,i,s,o,a,l,c,u,d,h,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,d,h,f,p,x,m)}set(t,e,n,i,s,o,a,l,c,u,d,h,f,p,x,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=h,_[3]=f,_[7]=p,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Fs.setFromMatrixColumn(t,0).length(),s=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let h=o*u,f=o*d,p=a*u,x=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,x=c*d;e[0]=h+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,x=c*d;e[0]=h-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,p=a*u,x=a*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-h*d,e[8]=p*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-x*d}else if(t.order==="XZY"){let h=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=o*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(f0,t,d0)}lookAt(t,e,n){let i=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ar.crossVectors(n,Kn),Ar.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ar.crossVectors(n,Kn)),Ar.normalize(),ll.crossVectors(Kn,Ar),i[0]=Ar.x,i[4]=ll.x,i[8]=Kn.x,i[1]=Ar.y,i[5]=ll.y,i[9]=Kn.y,i[2]=Ar.z,i[6]=ll.z,i[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],x=n[6],m=n[10],_=n[14],v=n[3],A=n[7],M=n[11],w=n[15],T=i[0],g=i[4],b=i[8],P=i[12],E=i[1],U=i[5],D=i[9],L=i[13],B=i[2],H=i[6],q=i[10],O=i[14],J=i[3],z=i[7],C=i[11],nt=i[15];return s[0]=o*T+a*E+l*B+c*J,s[4]=o*g+a*U+l*H+c*z,s[8]=o*b+a*D+l*q+c*C,s[12]=o*P+a*L+l*O+c*nt,s[1]=u*T+d*E+h*B+f*J,s[5]=u*g+d*U+h*H+f*z,s[9]=u*b+d*D+h*q+f*C,s[13]=u*P+d*L+h*O+f*nt,s[2]=p*T+x*E+m*B+_*J,s[6]=p*g+x*U+m*H+_*z,s[10]=p*b+x*D+m*q+_*C,s[14]=p*P+x*L+m*O+_*nt,s[3]=v*T+A*E+M*B+w*J,s[7]=v*g+A*U+M*H+w*z,s[11]=v*b+A*D+M*q+w*C,s[15]=v*P+A*L+M*O+w*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],x=t[7],m=t[11],_=t[15],v=l*f-c*h,A=a*f-c*d,M=a*h-l*d,w=o*f-c*u,T=o*h-l*u,g=o*d-a*u;return e*(x*v-m*A+_*M)-n*(p*v-m*w+_*T)+i*(p*A-x*w+_*g)-s*(p*M-x*T+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],x=t[13],m=t[14],_=t[15],v=e*a-n*o,A=e*l-i*o,M=e*c-s*o,w=n*l-i*a,T=n*c-s*a,g=i*c-s*l,b=u*x-d*p,P=u*m-h*p,E=u*_-f*p,U=d*m-h*x,D=d*_-f*x,L=h*_-f*m,B=v*L-A*D+M*U+w*E-T*P+g*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(a*L-l*D+c*U)*H,t[1]=(i*D-n*L-s*U)*H,t[2]=(x*g-m*T+_*w)*H,t[3]=(h*T-d*g-f*w)*H,t[4]=(l*E-o*L-c*P)*H,t[5]=(e*L-i*E+s*P)*H,t[6]=(m*M-p*g-_*A)*H,t[7]=(u*g-h*M+f*A)*H,t[8]=(o*D-a*E+c*b)*H,t[9]=(n*E-e*D-s*b)*H,t[10]=(p*T-x*M+_*v)*H,t[11]=(d*M-u*T-f*v)*H,t[12]=(a*P-o*U-l*b)*H,t[13]=(e*U-n*P+i*b)*H,t[14]=(x*A-p*w-m*v)*H,t[15]=(u*w-d*A+h*v)*H,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,x=o*u,m=o*d,_=a*d,v=l*c,A=l*u,M=l*d,w=n.x,T=n.y,g=n.z;return i[0]=(1-(x+_))*w,i[1]=(f+M)*w,i[2]=(p-A)*w,i[3]=0,i[4]=(f-M)*T,i[5]=(1-(h+_))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(p+A)*g,i[9]=(m-v)*g,i[10]=(1-(h+x))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Fs.set(i[0],i[1],i[2]).length(),a=Fs.set(i[4],i[5],i[6]).length(),l=Fs.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Ai.copy(this);let c=1/o,u=1/a,d=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,e.setFromRotationMatrix(Ai),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=fi,l=!1){let c=this.elements,u=2*s/(e-t),d=2*s/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===fi)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ks)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=fi,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===fi)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ks)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};dc.prototype.isMatrix4=!0;var Pe=dc,Fs=new Y,Ai=new Pe,f0=new Y(0,0,0),d0=new Y(1,1,1),Ar=new Y,ll=new Y,Kn=new Y,Qd=new Pe,jd=new Wi,lr=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jd.setFromEuler(this),this.setFromQuaternion(jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lr.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},p0=0,tp=new Y,Os=new Wi,nr=new Pe,cl=new Y,Wo=new Y,m0=new Y,g0=new Wi,ep=new Y(1,0,0),np=new Y(0,1,0),ip=new Y(0,0,1),rp={type:"added"},_0={type:"removed"},Bs={type:"childadded",child:null},sh={type:"childremoved",child:null},oh=!0,ah=!0,zn=class r extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new Y,e=new lr,n=new Wi,i=new Y(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Wt}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=oh,this.matrixWorldAutoUpdate=ah,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(ep,t)}rotateY(t){return this.rotateOnAxis(np,t)}rotateZ(t){return this.rotateOnAxis(ip,t)}translateOnAxis(t,e){return tp.copy(t).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ep,t)}translateY(t){return this.translateOnAxis(np,t)}translateZ(t){return this.translateOnAxis(ip,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cl.copy(t):cl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Wo,cl,this.up):nr.lookAt(cl,Wo,this.up),this.quaternion.setFromRotationMatrix(nr),i&&(nr.extractRotation(i.matrixWorld),Os.setFromRotationMatrix(nr),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rp),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_0),sh.child=t,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nr.multiply(t.parent.matrixWorld)),t.applyMatrix4(nr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rp),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,m0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,g0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah=t}};zn.DEFAULT_UP=new Y(0,1,0);var Bn=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),_=this._getHandJoint(c,x);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},ns={h:0,s:0,l:0};function lh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=sf(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=lh(o,s,t+1/3),this.g=lh(o,s,t),this.b=lh(o,s,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=An){function n(s){s!==void 0&&parseFloat(s)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let n=om[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return oe.workingToColorSpace(gn.copy(this),t),Math.round(te(gn.r*255,0,255))*65536+Math.round(te(gn.g*255,0,255))*256+Math.round(te(gn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(gn.copy(this),e);let n=gn.r,i=gn.g,s=gn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=An){oe.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,i=gn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(ns),Ei.s===0&&(Ei.h=ns.h),ns.s===0&&(ns.h=Ei.h);let n=Jo(Ei.h,ns.h,e),i=Jo(Ei.s,ns.s,e),s=Jo(Ei.l,ns.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new ee;ee.NAMES=om;var ea=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new Y,ir=new Y,ch=new Y,rr=new Y,zs=new Y,ks=new Y,sp=new Y,uh=new Y,hh=new Y,fh=new Y,dh=new Me,ph=new Me,mh=new Me,na=class r{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ci.subVectors(t,e),i.cross(Ci);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ci.subVectors(i,e),ir.subVectors(n,e),ch.subVectors(t,e);let o=Ci.dot(Ci),a=Ci.dot(ir),l=Ci.dot(ch),c=ir.dot(ir),u=ir.dot(ch),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rr.x),l.addScaledVector(o,rr.y),l.addScaledVector(a,rr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,n),mh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(dh,s.x),o.addScaledVector(ph,s.y),o.addScaledVector(mh,s.z),o}static isFrontFacing(t,e,n,i){return Ci.subVectors(n,e),ir.subVectors(t,e),Ci.cross(ir).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Ci.cross(ir).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;zs.subVectors(i,n),ks.subVectors(s,n),uh.subVectors(t,n);let l=zs.dot(uh),c=ks.dot(uh);if(l<=0&&c<=0)return e.copy(n);hh.subVectors(t,i);let u=zs.dot(hh),d=ks.dot(hh);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(zs,o);fh.subVectors(t,s);let f=zs.dot(fh),p=ks.dot(fh);if(p>=0&&f<=p)return e.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ks,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return sp.subVectors(s,i),a=(d-u)/(d-u+(f-p)),e.copy(i).addScaledVector(sp,a);let _=1/(m+x+h);return o=x*_,a=h*_,e.copy(n).addScaledVector(zs,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pr=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(s,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ul.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ul.copy(n.boundingBox)),ul.applyMatrix4(t.matrixWorld),this.union(ul)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xo),hl.subVectors(this.max,Xo),Gs.subVectors(t.a,Xo),Vs.subVectors(t.b,Xo),Hs.subVectors(t.c,Xo),!gh(v0,Gs,Vs,Hs,hl)))return!1;Er.subVectors(Vs,Gs),Cr.subVectors(Hs,Vs),is.subVectors(Gs,Hs);let e=[0,-Er.z,Er.y,0,-Cr.z,Cr.y,0,-is.z,is.y,Er.z,0,-Er.x,Cr.z,0,-Cr.x,is.z,0,-is.x,-Er.y,Er.x,0,-Cr.y,Cr.x,0,-is.y,is.x,0];return gh(e,Gs,Vs,Hs,hl)?(fl.crossVectors(Er,Cr),e=[fl.x,fl.y,fl.z],gh(e,Gs,Vs,Hs,hl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},sr=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ri=new Y,ul=new Pr,Gs=new Y,Vs=new Y,Hs=new Y,Er=new Y,Cr=new Y,is=new Y,Xo=new Y,hl=new Y,fl=new Y,rs=new Y,v0=[1,0,0,0,1,0,0,0,1];function gh(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){rs.fromArray(r,s);let a=i.x*Math.abs(rs.x)+i.y*Math.abs(rs.y)+i.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),u=n.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ze=new Y,dl=new jt,y0=0,di=class extends Hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jp,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?of(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dl.fromBufferAttribute(this,e),dl.applyMatrix3(t),this.setXY(e,dl.x,dl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sm(t,this.array)}};var io=class extends di{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ro=class extends di{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ti=class extends di{constructor(t,e,n){super(new Float32Array(t),e,n)}},S0=new Pr,qo=new Y,_h=new Y,so=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):S0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qo.subVectors(t,this.center);let e=qo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(qo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qo.copy(t.center).add(_h)),this.expandByPoint(qo.copy(t.center).sub(_h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},M0=0,hi=new Pe,xh=new zn,Ws=new Y,Qn=new Pr,Yo=new Pr,Bi=new Y,pl=new Y,ml=new Y,Xi=class r extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(X_(t)?ro:io)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ti(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(pl.addVectors(this.boundingBox.min,Qn.min),ml.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(pl),this.boundingBox.expandByPoint(ml)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(pl.addVectors(Qn.min,Yo.min),ml.addVectors(Qn.max,Yo.max),Qn.expandByPoint(pl),Qn.expandByPoint(ml)):(Qn.expandByPoint(Yo.min),Qn.expandByPoint(Yo.max))}Qn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Bi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Bi));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bi.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(t,c),Bi.add(Ws)),i=Math.max(i,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new di(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new Y,l[P]=new Y;let u=new Y,d=new Y,h=new Y,f=new jt,p=new jt,x=new jt,m=new Y,_=new Y;function v(P,E,U){c[P]=c[E]=c[U]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,U),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,E),x.fromBufferAttribute(s,U),d.sub(u),h.sub(u),p.sub(f),x.sub(f);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(D),_.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(D),a[P].add(m),a[E].add(m),a[U].add(m),l[P].add(_),l[E].add(_),l[U].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let P=0,E=A.length;P<E;++P){let U=A[P],D=U.start,L=U.count;for(let B=D,H=Math.min(t.count,D+L);B<H;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new Y,w=new Y,T=new Y,g=new Y;function b(P){T.fromBufferAttribute(i,P),g.copy(T);let E=a[P];M.copy(E),M.sub(T.multiplyScalar(T.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),w.crossVectors(g,E);let D=w.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,D)}for(let P=0,E=n.count;P<E;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new di(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new Y,s=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,d=new Y;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let _=0;_<u;_++)h[p++]=c[f++]}return new di(h,u,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vh=new Y,b0=new Y,T0=new Wt,Pi=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=vh.subVectors(n,e).cross(b0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(vh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||T0.getNormalMatrix(t),i=this.coplanarPoint(vh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},w0=0,Ir=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=mo(),this.name="",this.type="Material",this.blending=fo,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Uh,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nl,this.stencilZFail=Nl,this.stencilZPass=Nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var or=new Y,yh=new Y,gl=new Y,_l=new Y,Jl=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,or)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=or.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(or.copy(this.origin).addScaledVector(this.direction,e),or.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yh.copy(t).add(e).multiplyScalar(.5),gl.copy(e).sub(t).normalize(),_l.copy(this.origin).sub(yh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(gl),a=_l.dot(this.direction),l=-_l.dot(gl),c=_l.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(yh).addScaledVector(gl,h),f}intersectSphere(t,e){if(t.radius<0)return null;or.subVectors(t.center,this.origin);let n=or.dot(this.direction),i=or.dot(or)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,or)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,_=n.x-o.x,v=n.y-o.y,A=n.z-o.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(u),g,b,P,E,U,D,L,B,H,q,O,J;if(M>=w&&M>=T?(P=l,D=d,H=p,J=_,l>=0?(g=c,b=u,E=h,U=f,L=x,B=m,q=v,O=A):(g=u,b=c,E=f,U=h,L=m,B=x,q=A,O=v)):w>=T?(P=c,D=h,H=x,J=v,c>=0?(g=u,b=l,E=f,U=d,L=m,B=p,q=A,O=_):(g=l,b=u,E=d,U=f,L=p,B=m,q=_,O=A)):(P=u,D=f,H=m,J=A,u>=0?(g=l,b=c,E=d,U=h,L=p,B=x,q=_,O=v):(g=c,b=l,E=h,U=d,L=x,B=p,q=v,O=_)),P===0)return null;let z=g/P,C=b/P,nt=1/P,ot=E-z*D,At=U-C*D,k=L-z*H,rt=B-C*H,_t=q-z*J,vt=O-C*J,ft=_t*rt-vt*k,It=ot*vt-At*_t,he=k*At-rt*ot;if(i){if(ft<0||It<0||he<0)return null}else if((ft<0||It<0||he<0)&&(ft>0||It>0||he>0))return null;let Et=ft+It+he;if(Et===0)return null;let Gt=nt*(ft*D+It*H+he*J);return(Et>0?Gt<0:Gt>0)?null:this.at(Gt/Et,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oo=class extends Ir{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},op=new Pe,ss=new Jl,xl=new so,ap=new Y,vl=new Y,yl=new Y,Sl=new Y,lp=new Y,cp=new Y,up=new Y,Ml=new jt,bl=new jt,Tl=new jt,Sh=new Me,wl=new Me,hp=new Y,Al=new Y,kn=class extends zn{constructor(t=new Xi,e=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){wl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(Sh.fromBufferAttribute(o[c],e),a?wl.addScaledVector(Sh,d):wl.addScaledVector(Sh.sub(n),d))}n.add(wl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),ss.copy(t.ray).recast(t.near),!(xl.containsPoint(ss.origin)===!1&&(ss.intersectSphere(xl,ap)===null||ss.origin.distanceToSquared(ap)>(t.far-t.near)**2))&&(op.copy(s).invert(),ss.copy(t.ray).applyMatrix4(op),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],_=o[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=A;M<w;M+=3){let T=a.getX(M),g=a.getX(M+1),b=a.getX(M+2);i=El(this,_,t,n,c,u,d,T,g,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,_=x;m<_;m+=3){let v=a.getX(m),A=a.getX(m+1),M=a.getX(m+2);i=El(this,o,t,n,c,u,d,v,A,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],_=o[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=A;M<w;M+=3){let T=M,g=M+1,b=M+2;i=El(this,_,t,n,c,u,d,T,g,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,_=x;m<_;m+=3){let v=m,A=m+1,M=m+2;i=El(this,o,t,n,c,u,d,v,A,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function A0(r,t,e,n,i,s,o,a){let l;if(t.side===Rn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Fr,a),l===null)return null;Al.copy(a),Al.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Al);return c<e.near||c>e.far?null:{distance:c,point:Al.clone(),object:r}}function El(r,t,e,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,vl),r.getVertexAttribute("position",l,yl),r.getVertexAttribute("position",c,Sl);let u=A0(r,t,e,n,vl,yl,Sl,hp);if(u){let d=new Y;na.getBarycoord(hp,vl,yl,Sl,d),i&&(r.getVertexAttribute("uv",a,Ml),r.getVertexAttribute("uv",l,bl),r.getVertexAttribute("uv",c,Tl),u.uv=new jt().addScaledVector(Ml,d.x).addScaledVector(bl,d.y).addScaledVector(Tl,d.z)),s&&(r.getVertexAttribute("uv1",a,Ml),r.getVertexAttribute("uv1",l,bl),r.getVertexAttribute("uv1",c,Tl),u.uv1=new jt().addScaledVector(Ml,d.x).addScaledVector(bl,d.y).addScaledVector(Tl,d.z)),o&&(r.getVertexAttribute("normal",a,lp),r.getVertexAttribute("normal",l,cp),r.getVertexAttribute("normal",c,up),u.normal=new Y().addScaledVector(lp,d.x).addScaledVector(cp,d.y).addScaledVector(up,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Y,materialIndex:0};na.getNormal(vl,yl,Sl,h.normal),u.face=h,u.barycoord=d}return u}var $l=class extends Cn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Le,u=Le,d,h){super(null,o,a,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=new so,E0=new jt(.5,.5),Cl=new Y,Lr=class{constructor(t=new Pi,e=new Pi,n=new Pi,i=new Pi,s=new Pi,o=new Pi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],x=s[9],m=s[10],_=s[11],v=s[12],A=s[13],M=s[14],w=s[15];if(i[0].setComponents(c-o,f-u,_-p,w-v).normalize(),i[1].setComponents(c+o,f+u,_+p,w+v).normalize(),i[2].setComponents(c+a,f+d,_+x,w+A).normalize(),i[3].setComponents(c-a,f-d,_-x,w-A).normalize(),n)i[4].setComponents(l,h,m,M).normalize(),i[5].setComponents(c-l,f-h,_-m,w-M).normalize();else if(i[4].setComponents(c-l,f-h,_-m,w-M).normalize(),e===fi)i[5].setComponents(c+l,f+h,_+m,w+M).normalize();else if(e===Ks)i[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=E0.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Cl.x=i.normal.x>0?t.max.x:t.min.x,Cl.y=i.normal.y>0?t.max.y:t.min.y,Cl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fp=new Pe,Kl=class r{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];fp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Lr),n[i].setFromProjectionMatrix(fp,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Lr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var ia=class extends Cn{constructor(t=[],e=hr,n,i,s,o,a,l,c,u){super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var cr=class extends Cn{constructor(t,e,n=Li,i,s,o,a=Le,l=Le,c,u=Vi,d=1){if(u!==Vi&&u!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new eo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends cr{constructor(t,e=Li,n=hr,i,s,o=Le,a=Le,l,c=Vi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sa=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ii=class r extends Xi{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ti(c,3)),this.setAttribute("normal",new ti(u,3)),this.setAttribute("uv",new ti(d,2));function p(x,m,_,v,A,M,w,T,g,b,P){let E=M/g,U=w/b,D=M/2,L=w/2,B=T/2,H=g+1,q=b+1,O=0,J=0,z=new Y;for(let C=0;C<q;C++){let nt=C*U-L;for(let ot=0;ot<H;ot++){let At=ot*E-D;z[x]=At*v,z[m]=nt*A,z[_]=B,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[_]=T>0?1:-1,u.push(z.x,z.y,z.z),d.push(ot/g),d.push(1-C/b),O+=1}}for(let C=0;C<b;C++)for(let nt=0;nt<g;nt++){let ot=h+nt+H*C,At=h+nt+H*(C+1),k=h+(nt+1)+H*(C+1),rt=h+(nt+1)+H*C;l.push(ot,At,rt),l.push(At,k,rt),J+=6}a.addGroup(f,J,P),f+=J,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ur=class r extends Xi{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,h=e/l,f=[],p=[],x=[],m=[];for(let _=0;_<u;_++){let v=_*h-o;for(let A=0;A<c;A++){let M=A*d-s;p.push(M,-v,0),x.push(0,0,1),m.push(A/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let A=v+c*_,M=v+c*(_+1),w=v+1+c*(_+1),T=v+1+c*_;f.push(A,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new ti(p,3)),this.setAttribute("normal",new ti(x,3)),this.setAttribute("uv",new ti(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function ds(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(dp(i))i.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(dp(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function _n(r){let t={};for(let e=0;e<r.length;e++){let n=ds(r[e]);for(let i in n)t[i]=n[i]}return t}function dp(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function C0(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function af(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var am={clone:ds,merge:_n},R0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Ir{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=C0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(i.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ql=class extends pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ao=class extends Ir{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var jl=class extends Ir{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends Ir{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xs(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Rl(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Dr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends Dr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case wh:s=t,a=2*e-n;break;case Ah:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wh:o=t,l=2*n-e;break;case Ah:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,_=-h*m+2*h*x-h*p,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,A=(-1-f)*m+(1.5+f)*x+.5*p,M=f*m-f*x;for(let w=0;w!==a;++w)s[w]=_*o[u+w]+v*o[c+w]+A*o[l+w]+M*o[d+w];return s}},nc=class extends Dr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},ic=class extends Dr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},rc=class extends Dr{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*p;return s}let h=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],_=f*h+p*2,v=d[_],A=d[_+1],M=t*h+p*2,w=u[M],T=u[M+1],g=L0(n,e,v,w,i);s[p]=lm(g,x,A,T,m)}return s}};function lm(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function I0(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function L0(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=lm(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=I0(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ni=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xs(e,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xs(t.times,Array),values:Xs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Rl(t.settings)&&(n.settings={inTangents:Xs(t.settings.inTangents,Array),outTangents:Xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case Xl:e=this.InterpolantFactoryMethodLinear;break;case Dl:e=this.InterpolantFactoryMethodSmooth;break;case bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Xl;case this.InterpolantFactoryMethodSmooth:return Dl;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Rl(this.settings)&&(pp(this.settings.inTangents,t),pp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Rl(this.settings)&&(mp(this.settings.inTangents,t),mp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Bt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Y_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Dl,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[h+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Rl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function pp(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function mp(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Xl;var Nr=class extends ni{constructor(t,e,n){super(t,e,n)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=$o;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};sc.prototype.ValueTypeName="color";var oc=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};oc.prototype.ValueTypeName="number";var ac=class extends Dr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)Wi.slerpFlat(s,0,o,c-a,o,c,l);return s}},oa=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends ni{constructor(t,e,n){super(t,e,n)}};Ur.prototype.ValueTypeName="string";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=$o;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};lc.prototype.ValueTypeName="vector";var Ul={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(gp(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!gp(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function gp(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var cc=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cm=new cc,lo=class{constructor(t){this.manager=t!==void 0?t:cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=new WeakMap,uc=class extends lo{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Ul.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let d=qs.get(o);d===void 0&&(d=[],qs.set(o,d)),d.push({onLoad:e,onError:i})}return o}let a=Qs("img");function l(){u(),e&&e(this);let d=qs.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}qs.delete(this),s.manager.itemEnd(t)}function c(d){u(),i&&i(d),Ul.remove(`image:${t}`);let h=qs.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}qs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ul.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var aa=class extends lo{constructor(t){super(t)}load(t,e,n,i){let s=new Cn,o=new uc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},la=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ca=class extends la{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mh=new Pe,_p=new Y,xp=new Y,hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_p.setFromMatrixPosition(t.matrixWorld),e.position.copy(_p),xp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===Ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pl=new Y,Il=new Wi,zi=new Y,ua=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pl,Il,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pl,Il,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,zi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Rr=new Y,vp=new jt,yp=new jt,jn=class extends ua{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=to*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rr.x,Rr.y).multiplyScalar(-t/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rr.x,Rr.y).multiplyScalar(-t/Rr.z)}getViewSize(t,e){return this.getViewBounds(t,vp,yp),e.subVectors(yp,vp)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var as=class extends ua{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Eh=class extends hc{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends la{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Eh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ys=-90,Zs=1,uo=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new jn(Ys,Zs,t,e);i.layers=this.layers,this.add(i);let s=new jn(Ys,Zs,t,e);s.layers=this.layers,this.add(s);let o=new jn(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let a=new jn(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let l=new jn(Ys,Zs,t,e);l.layers=this.layers,this.add(l);let c=new jn(Ys,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fc=class extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lf="\\[\\]\\.:\\/",D0=new RegExp("["+lf+"]","g"),cf="[^"+lf+"]",N0="[^"+lf.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",cf),F0=/(WCOD+)?/.source.replace("WCOD",N0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),z0=new RegExp("^"+U0+F0+O0+B0+"$"),k0=["material","materials","bones","map"],Ll=["__proto__","constructor","prototype"],Ch=class{constructor(t,e,n){let i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(t){let e=z0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);k0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ll.includes(n)||Ll.includes(e.objectIndex)||Ll.includes(i)||Ll.includes(s)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Ch;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qT=new Float32Array(1);var mf=class mf{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};mf.prototype.isMatrix2=!0;var Rh=mf;function uf(r,t,e,n){let i=G0(n);switch(e){case $h:return r*t;case Qh:return r*t/i.components*i.byteLength;case xc:return r*t/i.components*i.byteLength;case Br:return r*t*2/i.components*i.byteLength;case vc:return r*t*2/i.components*i.byteLength;case Kh:return r*t*3/i.components*i.byteLength;case Ni:return r*t*4/i.components*i.byteLength;case yc:return r*t*4/i.components*i.byteLength;case da:case pa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Mc:case Tc:return Math.max(r,16)*Math.max(t,8)/4;case Sc:case bc:return Math.max(r,8)*Math.max(t,8)/2;case wc:case Ac:case Cc:case Rc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ec:case _a:case Pc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case zc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Xc:case qc:case Yc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Zc:case Jc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case xa:case $c:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G0(r){switch(r){case Gn:case qh:return{byteLength:1,components:1};case po:case Yh:case Di:return{byteLength:2,components:1};case gc:case _c:return{byteLength:2,components:4};case Li:case mc:case Vn:return{byteLength:4,components:1};case Zh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Im(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function J0(r){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=r.HALF_FLOAT;else if(u instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=r.SHORT;else if(u instanceof Uint32Array)p=r.UNSIGNED_INT;else if(u instanceof Int32Array)p=r.INT;else if(u instanceof Int8Array)p=r.BYTE;else if(u instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(r.bindBuffer(u,l),h.length===0)r.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let p=1;p<h.length;p++){let x=h[f],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];r.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nx=`#ifdef USE_AOMAP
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
#endif`,ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rx=`#ifdef USE_BATCHING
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
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cx=`#ifdef USE_IRIDESCENCE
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
#endif`,ux=`#ifdef USE_BUMPMAP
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vx=`#define PI 3.141592653589793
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
} // validated`,yx=`vec3 transformedNormal = objectNormal;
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
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fx=`#ifdef USE_GRADIENTMAP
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
}`,Ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gx=`#ifdef USE_ANISOTROPY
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
#endif`,Vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qx=`PhysicalMaterial material;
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
#endif`,Yx=`uniform sampler2D dfgLUT;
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
}`,Zx=`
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sv=`#if defined( USE_POINTS_UV )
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
#endif`,ov=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,av=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cv=`#if defined( USE_MORPHCOLORS )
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
#endif`,uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`#ifdef USE_MORPHTARGETS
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
#endif`,fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xv=`#ifdef USE_NORMALMAP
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
#endif`,vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nv=`float getShadowMask() {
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
}`,Uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fv=`#ifdef USE_SKINNING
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
#endif`,Ov=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bv=`#ifdef USE_SKINNING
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
#endif`,zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Wv=`#ifdef USE_TRANSMISSION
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$v=`uniform sampler2D t2D;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`uniform float backgroundBlurriness;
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`#include <common>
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
}`,ny=`#if DEPTH_PACKING == 3200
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
}`,iy=`#define DISTANCE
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
}`,ry=`#define DISTANCE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,uy=`uniform vec3 diffuse;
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
}`,hy=`#define LAMBERT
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
}`,fy=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,py=`#define MATCAP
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
}`,my=`#define NORMAL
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
}`,gy=`#define NORMAL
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
}`,_y=`#define PHONG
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
}`,xy=`#define PHONG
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
}`,vy=`#define STANDARD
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
}`,yy=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,My=`#define TOON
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
}`,by=`uniform float size;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ay=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:$0,alphahash_pars_fragment:K0,alphamap_fragment:Q0,alphamap_pars_fragment:j0,alphatest_fragment:tx,alphatest_pars_fragment:ex,aomap_fragment:nx,aomap_pars_fragment:ix,batching_pars_vertex:rx,batching_vertex:sx,begin_vertex:ox,beginnormal_vertex:ax,bsdfs:lx,iridescence_fragment:cx,bumpmap_pars_fragment:ux,clipping_planes_fragment:hx,clipping_planes_pars_fragment:fx,clipping_planes_pars_vertex:dx,clipping_planes_vertex:px,color_fragment:mx,color_pars_fragment:gx,color_pars_vertex:_x,color_vertex:xx,common:vx,defaultnormal_vertex:yx,displacementmap_pars_vertex:Sx,displacementmap_vertex:Mx,emissivemap_fragment:bx,emissivemap_pars_fragment:Tx,colorspace_fragment:wx,colorspace_pars_fragment:Ax,envmap_fragment:Ex,envmap_common_pars_fragment:Cx,envmap_pars_fragment:Rx,envmap_pars_vertex:Px,envmap_physical_pars_fragment:Gx,envmap_vertex:Ix,fog_vertex:Lx,fog_pars_vertex:Dx,fog_fragment:Nx,fog_pars_fragment:Ux,gradientmap_pars_fragment:Fx,lightmap_pars_fragment:Ox,lights_lambert_fragment:Bx,lights_lambert_pars_fragment:zx,lights_pars_begin:kx,lights_toon_fragment:Vx,lights_toon_pars_fragment:Hx,lights_phong_fragment:Wx,lights_phong_pars_fragment:Xx,lights_physical_fragment:qx,lights_physical_pars_fragment:Yx,lights_fragment_begin:Zx,lights_fragment_maps:Jx,lights_fragment_end:$x,lightprobes_pars_fragment:Kx,logdepthbuf_fragment:Qx,logdepthbuf_pars_fragment:jx,logdepthbuf_pars_vertex:tv,logdepthbuf_vertex:ev,map_fragment:nv,map_pars_fragment:iv,map_particle_fragment:rv,map_particle_pars_fragment:sv,metalnessmap_fragment:ov,metalnessmap_pars_fragment:av,morphinstance_vertex:lv,morphcolor_vertex:cv,morphnormal_vertex:uv,morphtarget_pars_vertex:hv,morphtarget_vertex:fv,normal_fragment_begin:dv,normal_fragment_maps:pv,normal_pars_fragment:mv,normal_pars_vertex:gv,normal_vertex:_v,normalmap_pars_fragment:xv,clearcoat_normal_fragment_begin:vv,clearcoat_normal_fragment_maps:yv,clearcoat_pars_fragment:Sv,iridescence_pars_fragment:Mv,opaque_fragment:bv,packing:Tv,premultiplied_alpha_fragment:wv,project_vertex:Av,dithering_fragment:Ev,dithering_pars_fragment:Cv,roughnessmap_fragment:Rv,roughnessmap_pars_fragment:Pv,shadowmap_pars_fragment:Iv,shadowmap_pars_vertex:Lv,shadowmap_vertex:Dv,shadowmask_pars_fragment:Nv,skinbase_vertex:Uv,skinning_pars_vertex:Fv,skinning_vertex:Ov,skinnormal_vertex:Bv,specularmap_fragment:zv,specularmap_pars_fragment:kv,tonemapping_fragment:Gv,tonemapping_pars_fragment:Vv,transmission_fragment:Hv,transmission_pars_fragment:Wv,uv_pars_fragment:Xv,uv_pars_vertex:qv,uv_vertex:Yv,worldpos_vertex:Zv,background_vert:Jv,background_frag:$v,backgroundCube_vert:Kv,backgroundCube_frag:Qv,cube_vert:jv,cube_frag:ty,depth_vert:ey,depth_frag:ny,distance_vert:iy,distance_frag:ry,equirect_vert:sy,equirect_frag:oy,linedashed_vert:ay,linedashed_frag:ly,meshbasic_vert:cy,meshbasic_frag:uy,meshlambert_vert:hy,meshlambert_frag:fy,meshmatcap_vert:dy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:_y,meshphong_frag:xy,meshphysical_vert:vy,meshphysical_frag:yy,meshtoon_vert:Sy,meshtoon_frag:My,points_vert:by,points_frag:Ty,shadow_vert:wy,shadow_frag:Ay,sprite_vert:Ey,sprite_frag:Cy},Ma=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ia(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ii(5,5,5),s=new pi({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:cs});s.uniforms.tEquirect.value=e;let o=new kn(i,s),a=e.minFilter;return e.minFilter===hs&&(e.minFilter=En),new uo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},tu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new uo(1,10,null),this._boxMesh=new kn(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hr||t.mapping===Or?(this._cubemapMaterial===null&&(this._cubemapMaterial=hm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=um(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=um(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eu(r,t,e){return new Ma(r,{minFilter:hs,generateMipmaps:t,type:Di,colorSpace:Ko,depthBuffer:e})}function xo(r,t,e){return new pi({name:r,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Rn,blending:cs,depthTest:!1,depthWrite:!1})}function um(r){return xo(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hm(r){return xo(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ry=256,fm=256,Py=512,xf=class{constructor(t){this._cubeMapGenerator=new tu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(va(6/s),16),Ry),a=Math.min(2*o,fm),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=eu(o,!1,!1),n.texture.minFilter=En);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Iy());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===hr||t.mapping===Or?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(va(i),fm),Py);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eu(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Iy(){return xo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ji={basic:{uniforms:_n([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:_n([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:_n([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:_n([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:_n([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:_n([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:_n([Tt.points,Tt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:_n([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:_n([Tt.common,Tt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:_n([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:_n([Tt.sprite,Tt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:_n([Tt.common,Tt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:_n([Tt.lights,Tt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ji.physical={uniforms:_n([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Qc={r:0,b:0,g:0},Ly=new Pe,Lm=new Wt;Lm.set(-1,0,0,0,1,0,0,0,1);function Dy(r,t,e,n,i,s){let o=new ee(0),a=i===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function x(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let g=T.mapping;(g===hr||g===Or||g===ha||g===fa)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(w):T=t.get(T)}return T}function m(w){let T=w.background,g=f.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(w,g));let b=w.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==b){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new xf(r)),g.renderTarget=p.fromTexture(T,b,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function _(w){let T=!1,g=x(w);g===null?A(o,a):g&&g.isColor&&(A(g,1),T=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(w,T){let g=x(T);g&&g.isCubeTexture?(c===void 0&&(c=new kn(new Ii(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:ds(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lm),c.material.toneMapped=oe.getTransfer(g.colorSpace)!==me,(u!==g||d!==g.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new kn(new ur(2,2),new pi({name:"BackgroundMaterial",uniforms:ds(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=oe.getTransfer(g.colorSpace)!==me,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,T){w.getRGB(Qc,af(r)),e.buffers.color.setClear(Qc.r,Qc.g,Qc.b,T,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,T=1){o.set(w),a=T,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,A(o,a)},render:_,addToRenderList:v,dispose:M}}function Ny(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(U,D,L,B,H){let q=!1,O=d(U,B,L,D);s!==O&&(s=O,c(s.object)),q=f(U,B,L,H),q&&p(U,B,L,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(U,D,L,B),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(U){return r.bindVertexArray(U)}function u(U){return r.deleteVertexArray(U)}function d(U,D,L,B){let H=B.wireframe===!0,q=n[D.id];q===void 0&&(q={},n[D.id]=q);let O=U.isInstancedMesh===!0?U.id:0,J=q[O];J===void 0&&(J={},q[O]=J);let z=J[L.id];z===void 0&&(z={},J[L.id]=z);let C=z[H];return C===void 0&&(C=h(l()),z[H]=C),C}function h(U){let D=[],L=[],B=[];for(let H=0;H<e;H++)D[H]=0,L[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:B,object:U,attributes:{},index:null}}function f(U,D,L,B){let H=s.attributes,q=D.attributes,O=0,J=L.getAttributes();for(let z in J)if(J[z].location>=0){let nt=H[z],ot=q[z];if(ot===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor)),nt===void 0||nt.attribute!==ot||ot&&nt.data!==ot.data)return!0;O++}return s.attributesNum!==O||s.index!==B}function p(U,D,L,B){let H={},q=D.attributes,O=0,J=L.getAttributes();for(let z in J)if(J[z].location>=0){let nt=q[z];nt===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor));let ot={};ot.attribute=nt,nt&&nt.data&&(ot.data=nt.data),H[z]=ot,O++}s.attributes=H,s.attributesNum=O,s.index=B}function x(){let U=s.newAttributes;for(let D=0,L=U.length;D<L;D++)U[D]=0}function m(U){_(U,0)}function _(U,D){let L=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;L[U]=1,B[U]===0&&(r.enableVertexAttribArray(U),B[U]=1),H[U]!==D&&(r.vertexAttribDivisor(U,D),H[U]=D)}function v(){let U=s.newAttributes,D=s.enabledAttributes;for(let L=0,B=D.length;L<B;L++)D[L]!==U[L]&&(r.disableVertexAttribArray(L),D[L]=0)}function A(U,D,L,B,H,q,O){O===!0?r.vertexAttribIPointer(U,D,L,H,q):r.vertexAttribPointer(U,D,L,B,H,q)}function M(U,D,L,B){x();let H=B.attributes,q=L.getAttributes(),O=D.defaultAttributeValues;for(let J in q){let z=q[J];if(z.location>=0){let C=H[J];if(C===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(C=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(C=U.instanceColor)),C!==void 0){let nt=C.normalized,ot=C.itemSize,At=t.get(C);if(At===void 0)continue;let k=At.buffer,rt=At.type,_t=At.bytesPerElement,vt=rt===r.INT||rt===r.UNSIGNED_INT||C.gpuType===mc;if(C.isInterleavedBufferAttribute){let ft=C.data,It=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,he=C.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Et=0;Et<z.locationSize;Et++)_(z.location+Et,ft.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Et=0;Et<z.locationSize;Et++)m(z.location+Et);r.bindBuffer(r.ARRAY_BUFFER,k);for(let Et=0;Et<z.locationSize;Et++)A(z.location+Et,ot/z.locationSize,rt,nt,It*_t,(he+ot/z.locationSize*Et)*_t,vt)}else{if(C.isInstancedBufferAttribute){for(let ft=0;ft<z.locationSize;ft++)_(z.location+ft,C.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let ft=0;ft<z.locationSize;ft++)m(z.location+ft);r.bindBuffer(r.ARRAY_BUFFER,k);for(let ft=0;ft<z.locationSize;ft++)A(z.location+ft,ot/z.locationSize,rt,nt,ot*_t,ot/z.locationSize*ft*_t,vt)}}else if(O!==void 0){let nt=O[J];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(z.location,nt);break;case 3:r.vertexAttrib3fv(z.location,nt);break;case 4:r.vertexAttrib4fv(z.location,nt);break;default:r.vertexAttrib1fv(z.location,nt)}}}}v()}function w(){P();for(let U in n){let D=n[U];for(let L in D){let B=D[L];for(let H in B){let q=B[H];for(let O in q)u(q[O].object),delete q[O];delete B[H]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;let D=n[U.id];for(let L in D){let B=D[L];for(let H in B){let q=B[H];for(let O in q)u(q[O].object),delete q[O];delete B[H]}}delete n[U.id]}function g(U){for(let D in n){let L=n[D];for(let B in L){let H=L[B];if(H[U.id]===void 0)continue;let q=H[U.id];for(let O in q)u(q[O].object),delete q[O];delete H[U.id]}}}function b(U){for(let D in n){let L=n[D],B=U.isInstancedMesh===!0?U.id:0,H=L[B];if(H!==void 0){for(let q in H){let O=H[q];for(let J in O)u(O[J].object),delete O[J];delete H[q]}delete L[B],Object.keys(L).length===0&&delete n[D]}}}function P(){E(),o=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Uy(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Fy(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(g){return!(g!==Ni&&n.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Gn&&g!==Vn&&!b&&n.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),A=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:M,maxSamples:w,samples:T}}function Oy(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Pi,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,_=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,A=v*4,M=_.clippingState||null;l.value=M,M=u(p,h,A,f);for(let w=0;w!==A;++w)M[w]=e[w];_.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let _=f+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let A=0,M=f;A!==x;++A,M+=4)o.copy(d[A]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var dm=256,By=3,zy=20,Dm=256,Nm=16,ky=3,Gy=new Y,Vy=new ee,nu=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=Gy}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Vy));let m=new uo(n,i,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dm,va(t))}_fromTexture(t,e){t.mapping===hr||t.mapping===Or?this._setSize(t.image.length===0?dm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=eu(t,!1,!1),n=Math.log2(t)-By;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hy(),this._integrationMaterial=Wy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Nm);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-ky)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Dm*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xy());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function Hy(){return xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dm}u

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
	`)}function Wy(){return xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nm}},`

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
	`)}function Xy(){return xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zy}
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
	`)}function qy(r){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===ha||f===fa)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Ma(p.height);return x.fromEquirectangularTexture(r,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===ha||f===fa,x=f===hr||f===Or;if(p||x){let m=e.get(h),_=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new nu(r)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new nu(r)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===ha?h.mapping=hr:f===fa&&(h.mapping=Or),h}function l(h){let f=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Yy(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Gi("WebGLRenderer: "+n+" extension not supported."),i}}}function Zy(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],r.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,A=m.count>=65535?ro:io,M=new A(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){let g=x.array;_=x.version;for(let b=0,P=0;b<v;b+=3){let E=g[b+0],U=g[b+1],D=g[b+2];w[P++]=E,w[P++]=U,w[P++]=U,w[P++]=D,w[P++]=D,w[P++]=E}}else{_=m.version;for(let g=0,b=0;g<v;g+=3){let P=g+0,E=g+1,U=g+2;w[b++]=P,w[b++]=E,w[b++]=E,w[b++]=U,w[b++]=U,w[b++]=P}}M.version=_;let T=s.get(p);T&&t.remove(T),s.set(p,M)}function h(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Jy(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),e.update(h,n,1)}function c(d,h,f){f!==0&&(r.drawElementsInstanced(n,h,s,d*o,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function $y(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ky(r,t,e){let n=new WeakMap,i=new Me;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let P=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let M=a.attributes.position.count*A,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*w*4*d),g=new jo(T,M,w,d);g.type=Vn,g.needsUpdate=!0;let b=A*4;for(let E=0;E<d;E++){let U=m[E],D=_[E],L=v[E],B=M*w*4*E;for(let H=0;H<U.count;H++){let q=H*b;f===!0&&(i.fromBufferAttribute(U,H),T[B+q+0]=i.x,T[B+q+1]=i.y,T[B+q+2]=i.z,T[B+q+3]=0),p===!0&&(i.fromBufferAttribute(D,H),T[B+q+4]=i.x,T[B+q+5]=i.y,T[B+q+6]=i.z,T[B+q+7]=0),x===!0&&(i.fromBufferAttribute(L,H),T[B+q+8]=i.x,T[B+q+9]=i.y,T[B+q+10]=i.z,T[B+q+11]=L.itemSize===4?i.w:1)}}h={count:d,texture:g,size:new jt(M,w)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function Qy(r,t,e,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var jy={[Oh]:"LINEAR_TONE_MAPPING",[Bh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[kh]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function tS(r,t,e,n,i,s){let o=new ei(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Xi;u.setAttribute("position",new ti([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ti([0,2,0,0,2,0],2));let d=new Ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new kn(u,d),f=new as(-1,1,1,-1,0,1),p=null,x=null,m=!1,_,v=null,A=[],M=!1,w=performance.now();this.setSize=function(T,g){o.setSize(T,g),a!==null&&a.setSize(T,g),l!==null&&l.setSize(T,g);for(let b=0;b<A.length;b++){let P=A[b];P.setSize&&P.setSize(T,g)}},this.setEffects=function(T){A=T,M=A.length>0&&A[0].isRenderPass===!0;let g=o.width,b=o.height;A.length>0&&a===null&&(a=new ei(g,b,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new ei(g,b,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&A.some(E=>E.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new cr(g,b),s===!0&&(c.format=Yi,c.type=fs)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let E=0;E<A.length;E++){let U=A[E];U.setSize&&U.setSize(g,b),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(T,g){if(m||T.toneMapping===qi&&A.length===0)return!1;if(v=g,g!==null){let b=g.width,P=g.height;(o.width!==b||o.height!==P)&&this.setSize(b,P)}return M===!1&&T.setRenderTarget(o),_=T.toneMapping,T.toneMapping=qi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=_,m=!0;let g=performance.now(),b=(g-w)/1e3;w=g;let P=o,E=a;for(let U=0;U<A.length;U++){let D=A[U];D.enabled!==!1&&(D.render(T,E,P,b),D.needsSwap!==!1&&(P=E,E=E===a?l:a))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,d.defines={},oe.getTransfer(p)===me&&(d.defines.SRGB_TRANSFER="");let U=jy[x];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(v),T.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Um=new Cn,Fm=new cr(1,1),Om=new ra(1),Bm=new jo,zm=new Zl,km=new ia,pm=[],mm=[],gm=new Float32Array(16),_m=new Float32Array(9),xm=new Float32Array(4);function vo(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=pm[i];if(s===void 0&&(s=new Float32Array(i),pm[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function en(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function nn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function ru(r,t){let e=mm[t];e===void 0&&(e=new Int32Array(t),mm[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function eS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function nS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;r.uniform2fv(this.addr,t),nn(e,t)}}function iS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;r.uniform3fv(this.addr,t),nn(e,t)}}function rS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;r.uniform4fv(this.addr,t),nn(e,t)}}function sS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;xm.set(n),r.uniformMatrix2fv(this.addr,!1,xm),nn(e,n)}}function oS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;_m.set(n),r.uniformMatrix3fv(this.addr,!1,_m),nn(e,n)}}function aS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;gm.set(n),r.uniformMatrix4fv(this.addr,!1,gm),nn(e,n)}}function lS(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function cS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;r.uniform2iv(this.addr,t),nn(e,t)}}function uS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;r.uniform3iv(this.addr,t),nn(e,t)}}function hS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;r.uniform4iv(this.addr,t),nn(e,t)}}function fS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function dS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;r.uniform2uiv(this.addr,t),nn(e,t)}}function pS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;r.uniform3uiv(this.addr,t),nn(e,t)}}function mS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;r.uniform4uiv(this.addr,t),nn(e,t)}}function su(r){return r.version===0&&(r.compareFunction=ef,r.needsUpdate=!0),r}function gS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=su(Fm):s=Um,e.setTexture2D(t||s,i)}function _S(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zm,i)}function xS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=su(Om):s=km,e.setTextureCube(t||s,i)}function vS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bm,i)}function yS(r){switch(r){case 5126:return eS;case 35664:return nS;case 35665:return iS;case 35666:return rS;case 35674:return sS;case 35675:return oS;case 35676:return aS;case 5124:case 35670:return lS;case 35667:case 35671:return cS;case 35668:case 35672:return uS;case 35669:case 35673:return hS;case 5125:return fS;case 36294:return dS;case 36295:return pS;case 36296:return mS;case 35678:case 36198:case 36298:case 36306:case 35682:return gS;case 35679:case 36299:case 36307:return _S;case 35680:case 36300:case 36308:case 36293:return xS;case 36289:case 36303:case 36311:case 36292:return vS}}function SS(r,t){r.uniform1fv(this.addr,t)}function MS(r,t){let e=vo(t,this.size,2);r.uniform2fv(this.addr,e)}function bS(r,t){let e=vo(t,this.size,3);r.uniform3fv(this.addr,e)}function TS(r,t){let e=vo(t,this.size,4);r.uniform4fv(this.addr,e)}function wS(r,t){let e=vo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function AS(r,t){let e=vo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function ES(r,t){let e=vo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function CS(r,t){r.uniform1iv(this.addr,t)}function RS(r,t){r.uniform2iv(this.addr,t)}function PS(r,t){r.uniform3iv(this.addr,t)}function IS(r,t){r.uniform4iv(this.addr,t)}function LS(r,t){r.uniform1uiv(this.addr,t)}function DS(r,t){r.uniform2uiv(this.addr,t)}function NS(r,t){r.uniform3uiv(this.addr,t)}function US(r,t){r.uniform4uiv(this.addr,t)}function FS(r,t,e){let n=this.cache,i=t.length,s=ru(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=su(Fm):o=Um;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function OS(r,t,e){let n=this.cache,i=t.length,s=ru(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||zm,s[o])}function BS(r,t,e){let n=this.cache,i=t.length,s=ru(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=su(Om):o=km;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function zS(r,t,e){let n=this.cache,i=t.length,s=ru(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Bm,s[o])}function kS(r){switch(r){case 5126:return SS;case 35664:return MS;case 35665:return bS;case 35666:return TS;case 35674:return wS;case 35675:return AS;case 35676:return ES;case 5124:case 35670:return CS;case 35667:case 35671:return RS;case 35668:case 35672:return PS;case 35669:case 35673:return IS;case 5125:return LS;case 36294:return DS;case 36295:return NS;case 36296:return US;case 35678:case 36198:case 36298:case 36306:case 35682:return FS;case 35679:case 36299:case 36307:return OS;case 35680:case 36300:case 36308:case 36293:return BS;case 36289:case 36303:case 36311:case 36292:return zS}}var vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yS(e.type)}},yf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kS(e.type)}},Sf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},gf=/(\w+)(\])?(\[|\.)?/g;function vm(r,t){r.seq.push(t),r.map[t.id]=t}function GS(r,t,e){let n=r.name,i=n.length;for(gf.lastIndex=0;;){let s=gf.exec(n),o=gf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){vm(e,c===void 0?new vf(a,r,t):new yf(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new Sf(a),vm(e,d)),e=d}}}var _o=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);GS(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function ym(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var VS=37297,HS=0;function WS(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Sm=new Wt;function XS(r){oe._getMatrix(Sm,oe.workingColorSpace,r);let t=`mat3( ${Sm.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(r)){case Qo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Mm(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+WS(r.getShaderSource(t),a)}else return s}function qS(r,t){let e=XS(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var YS={[Oh]:"Linear",[Bh]:"Reinhard",[zh]:"Cineon",[kh]:"ACESFilmic",[Vh]:"AgX",[Hh]:"Neutral",[Gh]:"Custom"};function ZS(r,t){let e=YS[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new Y;function JS(){oe.getLuminanceCoefficients(jc);let r=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $S(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function KS(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function QS(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Sa(r){return r!==""}function bm(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tm(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(r){return r.replace(jS,tM)}function tM(r,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mf(e)}var eM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(r){return r.replace(eM,nM)}function nM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Am(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var iM={[ls]:"SHADOWMAP_TYPE_PCF",[ho]:"SHADOWMAP_TYPE_VSM"};function rM(r){return iM[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sM={[Or]:"ENVMAP_MODE_REFRACTION"};function oM(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":sM[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aM={[Fh]:"ENVMAP_BLENDING_MULTIPLY",[Vp]:"ENVMAP_BLENDING_MIX",[Hp]:"ENVMAP_BLENDING_ADD"};function lM(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":aM[r.combine]||"ENVMAP_BLENDING_NONE"}function cM(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=rM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=oM(e),d=lM(e),h=$S(e),f=KS(s),p=i.createProgram(),x,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Sa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Sa).join(`
`),m.length>0&&(m+=`
`)):(x=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),m=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?qt.tonemapping_pars_fragment:"",e.toneMapping!==qi?ZS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,qS("linearToOutputTexel",e.outputColorSpace),JS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),o=Mf(o),o=bm(o,e),o=Tm(o,e),a=Mf(a),a=bm(a,e),a=Tm(a,e),o=wm(o),a=wm(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+x+o,A=_+m+a,M=ym(i,i.VERTEX_SHADER,v),w=ym(i,i.FRAGMENT_SHADER,A);i.attachShader(p,M),i.attachShader(p,w),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(E){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(M)||"",L=i.getShaderInfoLog(w)||"",B=U.trim(),H=D.trim(),q=L.trim(),O=!0,J=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,M,w);else{let z=Mm(i,M,"vertex"),C=Mm(i,w,"fragment");Bt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+z+`
`+C)}else B!==""?zt("WebGLProgram: Program Info Log:",B):(H===""||q==="")&&(J=!1);J&&(E.diagnostics={runnable:O,programLog:B,vertexShader:{log:H,prefix:x},fragmentShader:{log:q,prefix:m}})}i.deleteShader(M),i.deleteShader(w),g=new _o(i,p),b=QS(i,p)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,VS)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=HS++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var uM=0,bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tf(t),e.set(t,n)),n}},Tf=class{constructor(t){this.id=uM++,this.code=t,this.usedTimes=0}};function hM(r){return r===Br||r===_a||r===xa}function fM(r,t,e,n,i,s){let o=new ta,a=new bf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,b,P,E,U,D){let L=E.fog,B=U.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=t.get(g.envMap||H,q),J=h[g.type],z=n.precision;g.precision!==null&&(z=n.getMaxPrecision(g.precision),z!==g.precision&&zt("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let C=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,nt=C!==void 0?C.length:0,ot=0;B.morphAttributes.position!==void 0&&(ot=1),B.morphAttributes.normal!==void 0&&(ot=2),B.morphAttributes.color!==void 0&&(ot=3);let At,k,rt,_t;if(J){let tt=Ji[J];At=tt.vertexShader,k=tt.fragmentShader}else{At=g.vertexShader,k=g.fragmentShader;let tt=a.getVertexShaderStage(g),yt=a.getFragmentShaderStage(g);a.update(g,tt,yt),rt=tt.id,_t=yt.id}let vt=r.getRenderTarget(),ft=r.state.buffers.depth.getReversed(),It=U.isInstancedMesh===!0,he=U.isBatchedMesh===!0,Et=!!g.map,Gt=!!g.matcap,Lt=!!O,Dt=Lt&&O.isPMREMTexture===!0,ne=!!g.aoMap,ie=!!g.lightMap,$=!!g.bumpMap&&g.wireframe===!1,Kt=!!g.normalMap,He=!!g.displacementMap,Te=!!g.emissiveMap,re=!!g.metalnessMap,Fe=!!g.roughnessMap,We=g.anisotropy>0,F=g.clearcoat>0,fe=g.diffuseRoughness>0,le=g.dispersion>0,Ht=g.retroreflectivity>0,pt=g.iridescence>0,ue=g.sheen>0,Ut=g.transmission>0,Ot=We&&!!g.anisotropyMap,R=F&&!!g.clearcoatMap,y=F&&!!g.clearcoatNormalMap,G=F&&!!g.clearcoatRoughnessMap,at=fe&&!!g.diffuseRoughnessMap,et=pt&&!!g.iridescenceMap,mt=pt&&!!g.iridescenceThicknessMap,gt=ue&&!!g.sheenColorMap,W=ue&&!!g.sheenRoughnessMap,Q=!!g.specularMap,dt=!!g.specularColorMap,bt=!!g.specularIntensityMap,I=Ut&&!!g.transmissionMap,K=Ut&&!!g.thicknessMap,lt=!!g.gradientMap,ut=!!g.alphaMap,xt=g.alphaTest>0,it=!!g.alphaHash,ht=!!g.extensions,j=qi;g.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(j=r.toneMapping);let st=Dt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ct={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:At,fragmentShader:k,defines:g.defines,customVertexShaderID:rt,customFragmentShaderID:_t,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:he,batchingColor:he&&U._colorsTexture!==null,instancing:It,instancingColor:It&&U.instanceColor!==null,instancingMorph:It&&U.morphTexture!==null,outputColorSpace:vt===null?r.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Et,matcap:Gt,envMap:Lt,envMapMode:Lt&&O.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?st.length-1:null,envMapSize:Dt?st[0].width:null,aoMap:ne,lightMap:ie,bumpMap:$,normalMap:Kt,displacementMap:He,emissiveMap:Te,normalMapObjectSpace:Kt&&g.normalMapType===qp,normalMapTangentSpace:Kt&&g.normalMapType===Kc,packedNormalMap:Kt&&g.normalMapType===Kc&&hM(g.normalMap.format),metalnessMap:re,roughnessMap:Fe,anisotropy:We,anisotropyMap:Ot,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:fe,diffuseRoughnessMap:at,dispersion:le,retroreflection:Ht,iridescence:pt,iridescenceMap:et,iridescenceThicknessMap:mt,sheen:ue,sheenColorMap:gt,sheenRoughnessMap:W,specularMap:Q,specularColorMap:dt,specularIntensityMap:bt,transmission:Ut,transmissionMap:I,thicknessMap:K,gradientMap:lt,opaque:g.transparent===!1&&g.blending===fo&&g.alphaToCoverage===!1,alphaMap:ut,alphaTest:xt,alphaHash:it,combine:g.combine,mapUv:Et&&f(g.map.channel),aoMapUv:ne&&f(g.aoMap.channel),lightMapUv:ie&&f(g.lightMap.channel),bumpMapUv:$&&f(g.bumpMap.channel),normalMapUv:Kt&&f(g.normalMap.channel),displacementMapUv:He&&f(g.displacementMap.channel),emissiveMapUv:Te&&f(g.emissiveMap.channel),metalnessMapUv:re&&f(g.metalnessMap.channel),roughnessMapUv:Fe&&f(g.roughnessMap.channel),anisotropyMapUv:Ot&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:W&&f(g.sheenRoughnessMap.channel),specularMapUv:Q&&f(g.specularMap.channel),specularColorMapUv:dt&&f(g.specularColorMap.channel),specularIntensityMapUv:bt&&f(g.specularIntensityMap.channel),transmissionMapUv:I&&f(g.transmissionMap.channel),thicknessMapUv:K&&f(g.thicknessMap.channel),alphaMapUv:ut&&f(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Kt||We),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Et||ut),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&Kt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ot,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(tt=>tt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:j,decodeVideoTexture:Et&&g.map.isVideoTexture===!0&&oe.getTransfer(g.map.colorSpace)===me,decodeVideoTextureEmissive:Te&&g.emissiveMap.isVideoTexture===!0&&oe.getTransfer(g.emissiveMap.colorSpace)===me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===mi,flipSided:g.side===Rn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ht&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&g.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function x(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)b.push(P),b.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(m(b,g),_(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function _(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let b=h[g.type],P;if(b){let E=Ji[b];P=am.clone(E.uniforms)}else P=g.uniforms;return P}function A(g,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new cM(r,b,g,i),c.push(P),u.set(b,P)),P}function M(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function dM(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function pM(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Em(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Cm(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,x,m,_){let v=r[t];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:_},r[t]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=_),t++,v}function l(h,f,p,x,m,_,v){v.reversedDepth===!0&&(m=-m);let A=a(h,f,p,x,m,_);p.transmission>0?n.push(A):p.transparent===!0?i.push(A):e.push(A)}function c(h,f,p,x,m,_){let v=a(h,f,p,x,m,_);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function u(h,f){e.length>1&&e.sort(h||pM),n.length>1&&n.sort(f||Em),i.length>1&&i.sort(f||Em)}function d(){for(let h=t,f=r.length;h<f;h++){let p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function mM(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Cm,r.set(n,[o])):i>=s.length?(o=new Cm,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function gM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new ee};break;case"SpotLight":e={position:new Y,direction:new Y,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return r[t.id]=e,e}}}function _M(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var xM=0;function vM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function yM(r){let t=new gM,e=_M(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Y,s=new Pe,o=new Pe;function a(c){let u=0,d=0,h=0,f=0,p=0,x=0,m=0,_=0,v=0,A=0,M=0,w=0,T=0,g=0,b=0,P=0;c.sort(vM);for(let U=0,D=c.length;U<D;U++){let L=c[U],B=L.color,H=L.intensity,q=L.distance,O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Br?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*H,d+=B.g*H,h+=B.b*H;else if(L.isSunLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,C=e.get(L);C.shadowIntensity=z.intensity,C.shadowBias=z.bias,C.shadowNormalBias=z.normalBias,C.shadowRadius=z.radius,C.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=C,n.sunShadowMap[p]=O;let nt=z.getViewportCount();for(let ot=0;ot<nt;ot++)n.sunShadowMatrix[x+ot]=z.getMatrix(ot),n.sunShadowCascade[x+ot]=z._cascadeData[ot];x+=nt,p++}n.sun[f]=J,f++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,C=e.get(L);C.shadowIntensity=z.intensity,C.shadowBias=z.bias,C.shadowNormalBias=z.normalBias,C.shadowRadius=z.radius,C.shadowMapSize=z.mapSize,n.directionalShadow[m]=C,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=J,m++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(B).multiplyScalar(H),J.distance=q,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[v]=J;let z=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,z.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[v]=z.matrix,L.castShadow){let C=e.get(L);C.shadowIntensity=z.intensity,C.shadowBias=z.bias,C.shadowNormalBias=z.normalBias,C.shadowRadius=z.radius,C.shadowMapSize=z.mapSize,n.spotShadow[v]=C,n.spotShadowMap[v]=O,g++}v++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(B).multiplyScalar(H),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=J,A++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let z=L.shadow,C=e.get(L);C.shadowIntensity=z.intensity,C.shadowBias=z.bias,C.shadowNormalBias=z.normalBias,C.shadowRadius=z.radius,C.shadowMapSize=z.mapSize,C.shadowCameraNear=z.camera.near,C.shadowCameraFar=z.camera.far,n.pointShadow[_]=C,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=L.shadow.matrix,T++}n.point[_]=J,_++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(H),J.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[M]=J,M++}}A>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==_||E.spotLength!==v||E.rectAreaLength!==A||E.hemiLength!==M||E.numSunShadows!==p||E.numDirectionalShadows!==w||E.numPointShadows!==T||E.numSpotShadows!==g||E.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=A,n.point.length=_,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,E.sunLength=f,E.directionalLength=m,E.pointLength=_,E.spotLength=v,E.rectAreaLength=A,E.hemiLength=M,E.numSunShadows=p,E.numDirectionalShadows=w,E.numPointShadows=T,E.numSpotShadows=g,E.numSpotMaps=b,n.version=xM++)}function l(c,u){let d=0,h=0,f=0,p=0,x=0,m=0,_=u.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let M=c[v];if(M.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(_),d++}else if(M.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(_),h++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(_),p++}else if(M.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(_),o.identity(),s.copy(M.matrixWorld),s.premultiply(_),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(_),f++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function Rm(r){let t=new yM(r),e=[],n=[],i=[];function s(d){u.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function SM(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Rm(r),t.set(i,[a])):s>=o.length?(a=new Rm(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bM=`uniform sampler2D shadow_pass;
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
}`,TM=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],wM=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Pm=new Pe,ya=new Y,_f=new Y;function AM(r,t,e){let n=new Lr,i=new jt,s=new jt,o=new Me,a=new jl,l=new tc,c={},u=e.maxTextureSize,d={[Fr]:Rn,[Rn]:Fr,[mi]:mi},h=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:MM,fragmentShader:bM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Xi;p.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kn(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let _=this.type;this.render=function(T,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===bp&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let P=r.getRenderTarget(),E=r.getActiveCubeFace(),U=r.getActiveMipmapLevel(),D=r.state;D.setBlending(cs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=_!==this.type;L&&g.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=T.length;B<H;B++){let q=T[B],O=q.shadow;if(O===void 0){zt("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let J=O.getFrameExtents();i.multiply(J),s.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/J.x),i.x=s.x*J.x,O.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/J.y),i.y=s.y*J.y,O.mapSize.y=s.y));let z=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=z,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ho){if(q.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ei(i.x,i.y,{format:Br,type:Di,minFilter:En,magFilter:En,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new cr(i.x,i.y,Vn),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=Vi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Le,O.map.depthTexture.magFilter=Le}else q.isPointLight?(O.map=new Ma(i.x),O.map.depthTexture=new ra(i.x,Li)):(O.map=new ei(i.x,i.y),O.map.depthTexture=new cr(i.x,i.y,Li)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=Vi,this.type===ls?(O.map.depthTexture.compareFunction=z?tf:jh,O.map.depthTexture.minFilter=En,O.map.depthTexture.magFilter=En):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Le,O.map.depthTexture.magFilter=Le);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let C=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,b);let nt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let ot=0;ot<C;ot++){let At=O.getCamera(ot);if(q.isPointLight){let k=O.camera,rt=O.matrix,_t=q.distance||k.far;_t!==k.far&&(k.far=_t,k.updateProjectionMatrix()),ya.setFromMatrixPosition(q.matrixWorld),k.position.copy(ya),_f.copy(k.position),_f.add(TM[ot]),k.up.copy(wM[ot]),k.lookAt(_f),k.updateMatrixWorld(),rt.makeTranslation(-ya.x,-ya.y,-ya.z),Pm.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Pm,k.coordinateSystem,k.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,ot),r.clear();else{ot===0&&(r.setRenderTarget(O.map),r.clear());let k=O.getViewport(ot);o.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),D.viewport(o)}n=O.getFrustum(ot),M(g,b,At,q,nt,this.type)}O.isPointLightShadow!==!0&&this.type===ho&&v(O,b),O.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(P,E,U)};function v(T,g){let b=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new ei(i.x,i.y,{format:Br,type:Di}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(g,null,b,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(g,null,b,f,x,null)}function A(T,g,b,P){let E=null,U=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)E=U;else if(E=b.isPointLight===!0?l:a,r.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=E.uuid,L=g.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let H=B[L];H===void 0&&(H=E.clone(),B[L]=H,g.addEventListener("dispose",w)),E=H}if(E.visible=g.visible,E.wireframe=g.wireframe,P===ho?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:d[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=r.properties.get(E);D.light=b}return E}function M(T,g,b,P,E,U){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===ho)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let B=t.update(T),H=T.material;if(Array.isArray(H)){let q=B.groups;for(let O=0,J=q.length;O<J;O++){let z=q[O],C=H[z.materialIndex];if(C&&C.visible){let nt=A(T,C,P,U);T.onBeforeShadow(r,T,g,b,B,nt,z),r.renderBufferDirect(b,null,B,nt,T,z),T.onAfterShadow(r,T,g,b,B,nt,z)}}}else if(H.visible){let q=A(T,H,P,U);T.onBeforeShadow(r,T,g,b,B,q,null),r.renderBufferDirect(b,null,B,q,T,null),T.onAfterShadow(r,T,g,b,B,q,null)}}let L=T.children;for(let B=0,H=L.length;B<H;B++)M(L[B],g,b,P,E,U)}function w(T){T.target.removeEventListener("dispose",w);for(let b in c){let P=c[b],E=T.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function EM(r,t){function e(){let I=!1,K=new Me,lt=null,ut=new Me(0,0,0,0);return{setMask:function(xt){lt!==xt&&!I&&(r.colorMask(xt,xt,xt,xt),lt=xt)},setLocked:function(xt){I=xt},setClear:function(xt,it,ht,j,st){st===!0&&(xt*=j,it*=j,ht*=j),K.set(xt,it,ht,j),ut.equals(K)===!1&&(r.clearColor(xt,it,ht,j),ut.copy(K))},reset:function(){I=!1,lt=null,ut.set(-1,0,0,0)}}}function n(){let I=!1,K=!1,lt=null,ut=null,xt=null;return{setReversed:function(it){if(K!==it){let ht=t.get("EXT_clip_control");it?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),K=it;let j=xt;xt=null,this.setClear(j)}},getReversed:function(){return K},setTest:function(it){it?ft(r.DEPTH_TEST):It(r.DEPTH_TEST)},setMask:function(it){lt!==it&&!I&&(r.depthMask(it),lt=it)},setFunc:function(it){if(K&&(it=im[it]),ut!==it){switch(it){case Fl:r.depthFunc(r.NEVER);break;case Ol:r.depthFunc(r.ALWAYS);break;case Bl:r.depthFunc(r.LESS);break;case $s:r.depthFunc(r.LEQUAL);break;case zl:r.depthFunc(r.EQUAL);break;case kl:r.depthFunc(r.GEQUAL);break;case Gl:r.depthFunc(r.GREATER);break;case Vl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ut=it}},setLocked:function(it){I=it},setClear:function(it){xt!==it&&(xt=it,K&&(it=1-it),r.clearDepth(it))},reset:function(){I=!1,lt=null,ut=null,xt=null,K=!1}}}function i(){let I=!1,K=null,lt=null,ut=null,xt=null,it=null,ht=null,j=null,st=null;return{setTest:function(ct){I||(ct?ft(r.STENCIL_TEST):It(r.STENCIL_TEST))},setMask:function(ct){K!==ct&&!I&&(r.stencilMask(ct),K=ct)},setFunc:function(ct,tt,yt){(lt!==ct||ut!==tt||xt!==yt)&&(r.stencilFunc(ct,tt,yt),lt=ct,ut=tt,xt=yt)},setOp:function(ct,tt,yt){(it!==ct||ht!==tt||j!==yt)&&(r.stencilOp(ct,tt,yt),it=ct,ht=tt,j=yt)},setLocked:function(ct){I=ct},setClear:function(ct){st!==ct&&(r.clearStencil(ct),st=ct)},reset:function(){I=!1,K=null,lt=null,ut=null,xt=null,it=null,ht=null,j=null,st=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],x=null,m=!1,_=null,v=null,A=null,M=null,w=null,T=null,g=null,b=new ee(0,0,0),P=0,E=!1,U=null,D=null,L=null,B=null,H=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=J>=1):z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=J>=2);let C=null,nt={},ot=r.getParameter(r.SCISSOR_BOX),At=r.getParameter(r.VIEWPORT),k=new Me().fromArray(ot),rt=new Me().fromArray(At);function _t(I,K,lt,ut){let xt=new Uint8Array(4),it=r.createTexture();r.bindTexture(I,it),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ht=0;ht<lt;ht++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(K,0,r.RGBA,1,1,ut,0,r.RGBA,r.UNSIGNED_BYTE,xt):r.texImage2D(K+ht,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xt);return it}let vt={};vt[r.TEXTURE_2D]=_t(r.TEXTURE_2D,r.TEXTURE_2D,1),vt[r.TEXTURE_CUBE_MAP]=_t(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[r.TEXTURE_2D_ARRAY]=_t(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),vt[r.TEXTURE_3D]=_t(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(r.DEPTH_TEST),o.setFunc($s),Kt(!1),He(Ph),ft(r.CULL_FACE),ie(cs);function ft(I){u[I]!==!0&&(r.enable(I),u[I]=!0)}function It(I){u[I]!==!1&&(r.disable(I),u[I]=!1)}function he(I,K){return I===r.FRAMEBUFFER?h[r.DRAW_FRAMEBUFFER]===K&&h[r.READ_FRAMEBUFFER]===K?!1:(r.bindFramebuffer(r.FRAMEBUFFER,K),h[r.DRAW_FRAMEBUFFER]=K,h[r.READ_FRAMEBUFFER]=K,!0):h[I]===K?!1:(r.bindFramebuffer(I,K),h[I]=K,!0)}function Et(I){return I===r.FRAMEBUFFER&&(I=r.DRAW_FRAMEBUFFER),h[I]||null}function Gt(I,K){let lt=p,ut=!1;if(I){lt=f.get(K),lt===void 0&&(lt=[],f.set(K,lt));let xt=I.textures;if(lt.length!==xt.length||lt[0]!==r.COLOR_ATTACHMENT0){for(let it=0,ht=xt.length;it<ht;it++)lt[it]=r.COLOR_ATTACHMENT0+it;lt.length=xt.length,ut=!0}}else lt[0]!==r.BACK&&(lt[0]=r.BACK,ut=!0);ut&&r.drawBuffers(lt)}function Lt(I){return x!==I?(r.useProgram(I),x=I,!0):!1}let Dt={[us]:r.FUNC_ADD,[wp]:r.FUNC_SUBTRACT,[Ap]:r.FUNC_REVERSE_SUBTRACT};Dt[Ep]=r.MIN,Dt[Cp]=r.MAX;let ne={[Rp]:r.ZERO,[Pp]:r.ONE,[Ip]:r.SRC_COLOR,[Nh]:r.SRC_ALPHA,[Op]:r.SRC_ALPHA_SATURATE,[Up]:r.DST_COLOR,[Dp]:r.DST_ALPHA,[Lp]:r.ONE_MINUS_SRC_COLOR,[Uh]:r.ONE_MINUS_SRC_ALPHA,[Fp]:r.ONE_MINUS_DST_COLOR,[Np]:r.ONE_MINUS_DST_ALPHA,[Bp]:r.CONSTANT_COLOR,[zp]:r.ONE_MINUS_CONSTANT_COLOR,[kp]:r.CONSTANT_ALPHA,[Gp]:r.ONE_MINUS_CONSTANT_ALPHA};function ie(I,K,lt,ut,xt,it,ht,j,st,ct){if(I===cs){m===!0&&(It(r.BLEND),m=!1);return}if(m===!1&&(ft(r.BLEND),m=!0),I!==Tp){if(I!==_||ct!==E){if((v!==us||w!==us)&&(r.blendEquation(r.FUNC_ADD),v=us,w=us),ct)switch(I){case fo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ih:r.blendFunc(r.ONE,r.ONE);break;case Lh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Dh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Bt("WebGLState: Invalid blending: ",I);break}else switch(I){case fo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ih:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Lh:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",I);break}A=null,M=null,T=null,g=null,b.set(0,0,0),P=0,_=I,E=ct}return}xt=xt||K,it=it||lt,ht=ht||ut,(K!==v||xt!==w)&&(r.blendEquationSeparate(Dt[K],Dt[xt]),v=K,w=xt),(lt!==A||ut!==M||it!==T||ht!==g)&&(r.blendFuncSeparate(ne[lt],ne[ut],ne[it],ne[ht]),A=lt,M=ut,T=it,g=ht),(j.equals(b)===!1||st!==P)&&(r.blendColor(j.r,j.g,j.b,st),b.copy(j),P=st),_=I,E=!1}function $(I,K){I.side===mi?It(r.CULL_FACE):ft(r.CULL_FACE);let lt=I.side===Rn;K&&(lt=!lt),Kt(lt),I.blending===fo&&I.transparent===!1?ie(cs):ie(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);let ut=I.stencilWrite;a.setTest(ut),ut&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),re(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ft(r.SAMPLE_ALPHA_TO_COVERAGE):It(r.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(I){U!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),U=I)}function He(I){I!==Sp?(ft(r.CULL_FACE),I!==D&&(I===Ph?r.cullFace(r.BACK):I===Mp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):It(r.CULL_FACE),D=I}function Te(I){I!==L&&(O&&r.lineWidth(I),L=I)}function re(I,K,lt){I?(ft(r.POLYGON_OFFSET_FILL),(B!==K||H!==lt)&&(B=K,H=lt,o.getReversed()&&(K=-K,lt=-lt),r.polygonOffset(K,lt))):It(r.POLYGON_OFFSET_FILL)}function Fe(I){I?ft(r.SCISSOR_TEST):It(r.SCISSOR_TEST)}function We(I){I===void 0&&(I=r.TEXTURE0+q-1),C!==I&&(r.activeTexture(I),C=I)}function F(I,K,lt){lt===void 0&&(C===null?lt=r.TEXTURE0+q-1:lt=C);let ut=nt[lt];ut===void 0&&(ut={type:void 0,texture:void 0},nt[lt]=ut),(ut.type!==I||ut.texture!==K)&&(C!==lt&&(r.activeTexture(lt),C=lt),r.bindTexture(I,K||vt[I]),ut.type=I,ut.texture=K)}function fe(){let I=nt[C];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function le(){try{r.compressedTexImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function Ht(){try{r.compressedTexImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function pt(){try{r.texSubImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function ue(){try{r.texSubImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function Ut(){try{r.compressedTexSubImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function Ot(){try{r.compressedTexSubImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function R(){try{r.texStorage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function y(){try{r.texStorage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function G(){try{r.texImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function at(){try{r.texImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function et(I){return d[I]!==void 0?d[I]:r.getParameter(I)}function mt(I,K){d[I]!==K&&(r.pixelStorei(I,K),d[I]=K)}function gt(I){k.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),k.copy(I))}function W(I){rt.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),rt.copy(I))}function Q(I,K){let lt=c.get(K);lt===void 0&&(lt=new WeakMap,c.set(K,lt));let ut=lt.get(I);ut===void 0&&(ut=r.getUniformBlockIndex(K,I.name),r.uniformBlockBinding(K,ut,ut),lt.set(I,ut))}function dt(I,K,lt){let xt=c.get(K).get(I);l[xt]!==lt&&(r.bindBufferBase(r.UNIFORM_BUFFER,xt,lt),l[xt]=lt)}function bt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},C=null,nt={},h={},l={},f=new WeakMap,p=[],x=null,m=!1,_=null,v=null,A=null,M=null,w=null,T=null,g=null,b=new ee(0,0,0),P=0,E=!1,U=null,D=null,L=null,B=null,H=null,k.set(0,0,r.canvas.width,r.canvas.height),rt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ft,disable:It,bindFramebuffer:he,getBoundFramebuffer:Et,drawBuffers:Gt,useProgram:Lt,setBlending:ie,setMaterial:$,setFlipSided:Kt,setCullFace:He,setLineWidth:Te,setPolygonOffset:re,setScissorTest:Fe,activeTexture:We,bindTexture:F,unbindTexture:fe,compressedTexImage2D:le,compressedTexImage3D:Ht,texImage2D:G,texImage3D:at,pixelStorei:mt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:y,texSubImage2D:pt,texSubImage3D:ue,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ot,scissor:gt,viewport:W,reset:bt}}function CM(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,y){return m?new OffscreenCanvas(R,y):Qs("canvas")}function v(R,y,G){let at=1,et=Ot(R);if((et.width>G||et.height>G)&&(at=G/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let mt=Math.floor(at*et.width),gt=Math.floor(at*et.height);h===void 0&&(h=_(mt,gt));let W=y?_(mt,gt):h;return W.width=mt,W.height=gt,W.getContext("2d").drawImage(R,0,0,mt,gt),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+mt+"x"+gt+")."),W}else return"data"in R&&zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function A(R){return R.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){r.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(R,y,G,at,et,mt=!1){if(R!==null){if(r[R]!==void 0)return r[R];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;at&&(gt=t.get("EXT_texture_norm16"),gt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=y;if(y===r.RED&&(G===r.FLOAT&&(W=r.R32F),G===r.HALF_FLOAT&&(W=r.R16F),G===r.UNSIGNED_BYTE&&(W=r.R8),G===r.UNSIGNED_SHORT&&gt&&(W=gt.R16_EXT),G===r.SHORT&&gt&&(W=gt.R16_SNORM_EXT)),y===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.R8UI),G===r.UNSIGNED_SHORT&&(W=r.R16UI),G===r.UNSIGNED_INT&&(W=r.R32UI),G===r.BYTE&&(W=r.R8I),G===r.SHORT&&(W=r.R16I),G===r.INT&&(W=r.R32I)),y===r.RG&&(G===r.FLOAT&&(W=r.RG32F),G===r.HALF_FLOAT&&(W=r.RG16F),G===r.UNSIGNED_BYTE&&(W=r.RG8),G===r.UNSIGNED_SHORT&&gt&&(W=gt.RG16_EXT),G===r.SHORT&&gt&&(W=gt.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RG8UI),G===r.UNSIGNED_SHORT&&(W=r.RG16UI),G===r.UNSIGNED_INT&&(W=r.RG32UI),G===r.BYTE&&(W=r.RG8I),G===r.SHORT&&(W=r.RG16I),G===r.INT&&(W=r.RG32I)),y===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGB8UI),G===r.UNSIGNED_SHORT&&(W=r.RGB16UI),G===r.UNSIGNED_INT&&(W=r.RGB32UI),G===r.BYTE&&(W=r.RGB8I),G===r.SHORT&&(W=r.RGB16I),G===r.INT&&(W=r.RGB32I)),y===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(W=r.RGBA16UI),G===r.UNSIGNED_INT&&(W=r.RGBA32UI),G===r.BYTE&&(W=r.RGBA8I),G===r.SHORT&&(W=r.RGBA16I),G===r.INT&&(W=r.RGBA32I)),y===r.RGB&&(G===r.UNSIGNED_SHORT&&gt&&(W=gt.RGB16_EXT),G===r.SHORT&&gt&&(W=gt.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(W=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(W=r.R11F_G11F_B10F)),y===r.RGBA){let Q=mt?Qo:oe.getTransfer(et);G===r.FLOAT&&(W=r.RGBA32F),G===r.HALF_FLOAT&&(W=r.RGBA16F),G===r.UNSIGNED_BYTE&&(W=Q===me?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&gt&&(W=gt.RGBA16_EXT),G===r.SHORT&&gt&&(W=gt.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(W=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(W=r.RGB5_A1)}return(W===r.R16F||W===r.R32F||W===r.RG16F||W===r.RG32F||W===r.RGBA16F||W===r.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function g(R,y){let G;return R?y===null||y===Li||y===fs?G=r.DEPTH24_STENCIL8:y===Vn?G=r.DEPTH32F_STENCIL8:y===po&&(G=r.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Li||y===fs?G=r.DEPTH_COMPONENT24:y===Vn?G=r.DEPTH_COMPONENT32F:y===po&&(G=r.DEPTH_COMPONENT16),G}function b(R,y){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==Le&&R.minFilter!==En?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function P(R){let y=new WeakRef(R);n.get(R).__ref=y,p.add(y),x.register(R,y,y)}function E(R){let y=n.get(R).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function U(R){L(R.target)}function D(R){B(R.target)}function L(R){R.removeEventListener("dispose",U),E(R),q(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function B(R){R.removeEventListener("dispose",D),E(R),J(R)}function H(){for(let R of p){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):L(y))}p.clear(),d.clear()}function q(R){let y=n.get(R);if(y.__webglInit===void 0)return;let G=R.source,at=f.get(G);if(at){let et=at[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&O(R),Object.keys(at).length===0&&f.delete(G)}n.remove(R)}function O(R){let y=n.get(R);r.deleteTexture(y.__webglTexture);let G=R.source,at=f.get(G);delete at[y.__cacheKey],o.memory.textures--}function J(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&L(G),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(y.__webglFramebuffer[et]))for(let mt=0;mt<y.__webglFramebuffer[et].length;mt++)r.deleteFramebuffer(y.__webglFramebuffer[et][mt]);else r.deleteFramebuffer(y.__webglFramebuffer[et]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[et])}else{if(Array.isArray(y.__webglFramebuffer))for(let et=0;et<y.__webglFramebuffer.length;et++)r.deleteFramebuffer(y.__webglFramebuffer[et]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let et=0;et<y.__webglColorRenderbuffer.length;et++)y.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[et]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let at=R.textures;for(let et=0,mt=at.length;et<mt;et++){let gt=n.get(at[et]);gt.__webglTexture&&(r.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(at[et])}n.remove(R)}let z=0;function C(){z=0}function nt(){return z}function ot(R){z=R}function At(){let R=z;return R>=i.maxTextures&&zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,R}function k(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function rt(R,y){let G=n.get(R);if(R.isVideoTexture&&ue(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let at=R.image;if(at===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(G,R,y);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+y)}function _t(R,y){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ie(G,R,y);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+y)}function vt(R,y){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ie(G,R,y);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+y)}function ft(R,y){let G=n.get(R);if(R.version>0&&G.__version!==R.version){$(G,R,y);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+y)}let It={[Hl]:r.REPEAT,[ki]:r.CLAMP_TO_EDGE,[Wl]:r.MIRRORED_REPEAT},he={[Le]:r.NEAREST,[pc]:r.NEAREST_MIPMAP_NEAREST,[Xh]:r.NEAREST_MIPMAP_LINEAR,[En]:r.LINEAR,[Wp]:r.LINEAR_MIPMAP_NEAREST,[hs]:r.LINEAR_MIPMAP_LINEAR},Et={[Zp]:r.NEVER,[ef]:r.ALWAYS,[Jp]:r.LESS,[jh]:r.LEQUAL,[$p]:r.EQUAL,[tf]:r.GEQUAL,[Kp]:r.GREATER,[Qp]:r.NOTEQUAL};function Gt(R,y){let G=y.magFilter,at=y.minFilter;if(y.type===Vn&&y.format!==Vi&&y.format!==Yi&&t.has("OES_texture_float_linear")===!1&&((G!==Le||at!==Le&&at!==pc)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Le,at=at!==Le&&at!==En&&y.mipmaps.length>0?pc:Le),r.texParameteri(R,r.TEXTURE_WRAP_S,It[y.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,It[y.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,It[y.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,he[G]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,he[at]),y.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Et[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Le||y.minFilter!==Xh&&y.minFilter!==hs||y.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Lt(R,y){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",U),P(y));let at=y.source,et=f.get(at);et===void 0&&(et={},f.set(at,et));let mt=k(y);if(mt!==R.__cacheKey){et[mt]===void 0&&(et[mt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[mt].usedTimes++;let gt=et[R.__cacheKey];gt!==void 0&&(et[R.__cacheKey].usedTimes--,gt.usedTimes===0&&O(y)),R.__cacheKey=mt,R.__webglTexture=et[mt].texture}return G}function Dt(R,y,G){return Math.floor(Math.floor(R/G)/y)}function ne(R,y,G,at){let mt=R.updateRanges;if(mt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,G,at,y.data);else{mt.sort((bt,I)=>bt.start-I.start);let gt=0;for(let bt=1;bt<mt.length;bt++){let I=mt[gt],K=mt[bt],lt=I.start+I.count,ut=Dt(K.start,y.width,4),xt=Dt(I.start,y.width,4);K.start<=lt+1&&ut===xt&&Dt(K.start+K.count-1,y.width,4)===ut?I.count=Math.max(I.count,K.start+K.count-I.start):(++gt,mt[gt]=K)}mt.length=gt+1;let W=e.getParameter(r.UNPACK_ROW_LENGTH),Q=e.getParameter(r.UNPACK_SKIP_PIXELS),dt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let bt=0,I=mt.length;bt<I;bt++){let K=mt[bt],lt=Math.floor(K.start/4),ut=Math.ceil(K.count/4),xt=lt%y.width,it=Math.floor(lt/y.width),ht=ut,j=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(r.UNPACK_SKIP_ROWS,it),e.texSubImage2D(r.TEXTURE_2D,0,xt,it,ht,j,G,at,y.data)}R.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,W),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(r.UNPACK_SKIP_ROWS,dt)}}function ie(R,y,G){let at=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(at=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(at=r.TEXTURE_3D);let et=Lt(R,y),mt=y.source;e.bindTexture(at,R.__webglTexture,r.TEXTURE0+G);let gt=n.get(mt);if(mt.version!==gt.__version||et===!0){if(e.activeTexture(r.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let j=oe.getPrimaries(oe.workingColorSpace),st=y.colorSpace===fr?null:oe.getPrimaries(y.colorSpace),ct=y.colorSpace===fr||j===st?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}e.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,i.maxTextureSize);Q=Ut(y,Q);let dt=s.convert(y.format,y.colorSpace),bt=s.convert(y.type),I=T(y.internalFormat,dt,bt,y.normalized,y.colorSpace,y.isVideoTexture);Gt(at,y);let K,lt=y.mipmaps,ut=y.isVideoTexture!==!0,xt=gt.__version===void 0||et===!0,it=mt.dataReady,ht=b(y,Q);if(y.isDepthTexture)I=g(y.format===Yi,y.type),xt&&(ut?e.texStorage2D(r.TEXTURE_2D,1,I,Q.width,Q.height):e.texImage2D(r.TEXTURE_2D,0,I,Q.width,Q.height,0,dt,bt,null));else if(y.isDataTexture)if(lt.length>0){ut&&xt&&e.texStorage2D(r.TEXTURE_2D,ht,I,lt[0].width,lt[0].height);for(let j=0,st=lt.length;j<st;j++)K=lt[j],ut?it&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,K.width,K.height,dt,bt,K.data):e.texImage2D(r.TEXTURE_2D,j,I,K.width,K.height,0,dt,bt,K.data);y.generateMipmaps=!1}else ut?(xt&&e.texStorage2D(r.TEXTURE_2D,ht,I,Q.width,Q.height),it&&ne(y,Q,dt,bt)):e.texImage2D(r.TEXTURE_2D,0,I,Q.width,Q.height,0,dt,bt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ut&&xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,I,lt[0].width,lt[0].height,Q.depth);for(let j=0,st=lt.length;j<st;j++)if(K=lt[j],y.format!==Ni)if(dt!==null)if(ut){if(it)if(y.layerUpdates.size>0){let ct=uf(K.width,K.height,y.format,y.type);for(let tt of y.layerUpdates){let yt=K.data.subarray(tt*ct/K.data.BYTES_PER_ELEMENT,(tt+1)*ct/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,tt,K.width,K.height,1,dt,yt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,K.width,K.height,Q.depth,dt,K.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,j,I,K.width,K.height,Q.depth,0,K.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?it&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,K.width,K.height,Q.depth,dt,bt,K.data):e.texImage3D(r.TEXTURE_2D_ARRAY,j,I,K.width,K.height,Q.depth,0,dt,bt,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ut&&xt&&e.texStorage2D(r.TEXTURE_2D,ht,I,lt[0].width,lt[0].height);for(let j=0,st=lt.length;j<st;j++)K=lt[j],y.format!==Ni?dt!==null?ut?it&&e.compressedTexSubImage2D(r.TEXTURE_2D,j,0,0,K.width,K.height,dt,K.data):e.compressedTexImage2D(r.TEXTURE_2D,j,I,K.width,K.height,0,K.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?it&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,K.width,K.height,dt,bt,K.data):e.texImage2D(r.TEXTURE_2D,j,I,K.width,K.height,0,dt,bt,K.data)}else if(y.isDataArrayTexture)if(ut){if(xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,I,Q.width,Q.height,Q.depth),it)if(y.layerUpdates.size>0){let j=uf(Q.width,Q.height,y.format,y.type);for(let st of y.layerUpdates){let ct=Q.data.subarray(st*j/Q.data.BYTES_PER_ELEMENT,(st+1)*j/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,st,Q.width,Q.height,1,dt,bt,ct)}y.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,bt,Q.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,dt,bt,Q.data);else if(y.isData3DTexture)ut?(xt&&e.texStorage3D(r.TEXTURE_3D,ht,I,Q.width,Q.height,Q.depth),it&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,bt,Q.data)):e.texImage3D(r.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,dt,bt,Q.data);else if(y.isFramebufferTexture){if(xt)if(ut)e.texStorage2D(r.TEXTURE_2D,ht,I,Q.width,Q.height);else{let j=Q.width,st=Q.height;for(let ct=0;ct<ht;ct++)e.texImage2D(r.TEXTURE_2D,ct,I,j,st,0,dt,bt,null),j>>=1,st>>=1}}else if(y.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let j=r.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==j){j.appendChild(Q),d.add(y),j.onpaint=yt=>{let Zt=yt.changedElements;for(let Vt of d)Zt.includes(Vt.image)&&(Vt.needsUpdate=!0)},j.requestPaint();return}let st;try{st=j.getElementImageDefaultSize(Q)}catch(yt){if(yt.name!=="InvalidStateError")throw yt;j.requestPaint();return}let ct=Math.ceil(st.width),tt=Math.ceil(st.height);if(ct===0||tt===0)return;(xt||R.__width!==ct||R.__height!==tt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,ct,tt,0,r.RGBA,r.UNSIGNED_BYTE,null),R.__width=ct,R.__height=tt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Q,{width:ct,height:tt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ut&&xt){let j=Ot(lt[0]);e.texStorage2D(r.TEXTURE_2D,ht,I,j.width,j.height)}for(let j=0,st=lt.length;j<st;j++)K=lt[j],ut?it&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,dt,bt,K):e.texImage2D(r.TEXTURE_2D,j,I,dt,bt,K);y.generateMipmaps=!1}else if(ut){if(xt){let j=Ot(Q);e.texStorage2D(r.TEXTURE_2D,ht,I,j.width,j.height)}it&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt,bt,Q)}else e.texImage2D(r.TEXTURE_2D,0,I,dt,bt,Q);A(y)&&y.mipmapsAutoUpdate===!0&&M(at),gt.__version=mt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function $(R,y,G){if(y.image.length!==6)return;let at=Lt(R,y),et=y.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+G);let mt=n.get(et);if(et.version!==mt.__version||at===!0){e.activeTexture(r.TEXTURE0+G);let gt=oe.getPrimaries(oe.workingColorSpace),W=y.colorSpace===fr?null:oe.getPrimaries(y.colorSpace),Q=y.colorSpace===fr||gt===W?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let dt=y.isCompressedTexture||y.image[0].isCompressedTexture,bt=y.image[0]&&y.image[0].isDataTexture,I=[];for(let tt=0;tt<6;tt++)!dt&&!bt?I[tt]=v(y.image[tt],!0,i.maxCubemapSize):I[tt]=bt?y.image[tt].image:y.image[tt],I[tt]=Ut(y,I[tt]);let K=I[0],lt=s.convert(y.format,y.colorSpace),ut=s.convert(y.type),xt=T(y.internalFormat,lt,ut,y.normalized,y.colorSpace),it=y.isVideoTexture!==!0,ht=mt.__version===void 0||at===!0,j=et.dataReady,st=b(y,K);Gt(r.TEXTURE_CUBE_MAP,y);let ct;if(y.isDepthTexture){if(xt=g(y.format===Yi,y.type),ht)if(it)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,xt,K.width,K.height);else for(let tt=0;tt<6;tt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,xt,K.width,K.height,0,lt,ut,null)}else if(dt){it&&ht&&e.texStorage2D(r.TEXTURE_CUBE_MAP,st,xt,K.width,K.height);for(let tt=0;tt<6;tt++){ct=I[tt].mipmaps;for(let yt=0;yt<ct.length;yt++){let Zt=ct[yt];y.format!==Ni?lt!==null?it?j&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,0,0,Zt.width,Zt.height,lt,Zt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,xt,Zt.width,Zt.height,0,Zt.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?j&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,0,0,Zt.width,Zt.height,lt,ut,Zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,xt,Zt.width,Zt.height,0,lt,ut,Zt.data)}}}else{if(ct=y.mipmaps,it&&ht){ct.length>0&&st++;let tt=Ot(I[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,st,xt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(bt){it?j&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,I[tt].width,I[tt].height,lt,ut,I[tt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,xt,I[tt].width,I[tt].height,0,lt,ut,I[tt].data);for(let yt=0;yt<ct.length;yt++){let Vt=ct[yt].image[tt].image;it?j&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,0,0,Vt.width,Vt.height,lt,ut,Vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,xt,Vt.width,Vt.height,0,lt,ut,Vt.data)}}else{it?j&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,lt,ut,I[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,xt,lt,ut,I[tt]);for(let yt=0;yt<ct.length;yt++){let Zt=ct[yt];it?j&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,0,0,lt,ut,Zt.image[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,xt,lt,ut,Zt.image[tt])}}}A(y)&&y.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),mt.__version=et.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Kt(R,y,G,at,et,mt){let gt=s.convert(G.format,G.colorSpace),W=s.convert(G.type),Q=T(G.internalFormat,gt,W,G.normalized,G.colorSpace),dt=n.get(y),bt=n.get(G);if(bt.__renderTarget=y,!dt.__hasExternalTextures){let I=Math.max(1,y.width>>mt),K=Math.max(1,y.height>>mt);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,mt,Q,I,K,y.depth,0,gt,W,null):e.texImage2D(et,mt,Q,I,K,0,gt,W,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),pt(y)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,et,bt.__webglTexture,0,Ht(y)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,at,et,bt.__webglTexture,mt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function He(R,y,G){if(r.bindRenderbuffer(r.RENDERBUFFER,R),y.depthBuffer){let at=y.depthTexture,et=at&&at.isDepthTexture?at.type:null,mt=g(y.stencilBuffer,et),gt=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pt(y)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ht(y),mt,y.width,y.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ht(y),mt,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,mt,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,gt,r.RENDERBUFFER,R)}else{let at=y.textures;for(let et=0;et<at.length;et++){let mt=at[et],gt=s.convert(mt.format,mt.colorSpace),W=s.convert(mt.type),Q=T(mt.internalFormat,gt,W,mt.normalized,mt.colorSpace);pt(y)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ht(y),Q,y.width,y.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ht(y),Q,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,Q,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Te(R,y,G){let at=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(y.depthTexture);et.__renderTarget=y;let mt=at?y.depthTexture.image[0]:y.depthTexture.image;(!et.__webglTexture||mt.width!==y.width||mt.height!==y.height)&&(mt.width=y.width,mt.height=y.height,y.depthTexture.needsUpdate=!0),at?ft(y.depthTexture,0):rt(y.depthTexture,0);let gt=et.__webglTexture,W=Ht(y),Q=at?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,dt=y.depthTexture.format===Yi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===Vi)pt(y)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,dt,Q,gt,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,dt,Q,gt,0);else if(y.depthTexture.format===Yi)pt(y)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,dt,Q,gt,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,dt,Q,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(R){let y=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),at){let et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=at}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let at=0;at<6;at++)Te(y.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?Te(y.__webglFramebuffer[0],R,0):Te(y.__webglFramebuffer,R,0);else if(G){y.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[at]),y.__webglDepthbuffer[at]===void 0)y.__webglDepthbuffer[at]=r.createRenderbuffer(),He(y.__webglDepthbuffer[at],R,!1);else{let et=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=y.__webglDepthbuffer[at];r.bindRenderbuffer(r.RENDERBUFFER,mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),He(y.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,mt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Fe(R,y,G){let at=n.get(R);y!==void 0&&Kt(at.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&re(R)}function We(R){let y=R.texture,G=n.get(R),at=n.get(y);R.addEventListener("dispose",D),P(R);let et=R.textures,mt=R.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(at.__webglTexture===void 0&&(at.__webglTexture=r.createTexture()),at.__version=y.version,o.memory.textures++),mt){G.__webglFramebuffer=[];for(let W=0;W<6;W++)if(y.mipmaps.length>0){G.__webglFramebuffer[W]=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[W][Q]=r.createFramebuffer()}else G.__webglFramebuffer[W]=r.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let W=0;W<y.mipmaps.length;W++)G.__webglFramebuffer[W]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(gt)for(let W=0,Q=et.length;W<Q;W++){let dt=n.get(et[W]);dt.__webglTexture===void 0&&(dt.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&pt(R)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let W=0;W<et.length;W++){let Q=et[W];G.__webglColorRenderbuffer[W]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[W]);let dt=s.convert(Q.format,Q.colorSpace),bt=s.convert(Q.type),I=T(Q.internalFormat,dt,bt,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=Ht(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,I,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.RENDERBUFFER,G.__webglColorRenderbuffer[W])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),He(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(mt){e.bindTexture(r.TEXTURE_CUBE_MAP,at.__webglTexture),Gt(r.TEXTURE_CUBE_MAP,y);for(let W=0;W<6;W++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Kt(G.__webglFramebuffer[W][Q],R,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q);else Kt(G.__webglFramebuffer[W],R,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);A(y)?M(r.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let W=0,Q=et.length;W<Q;W++){let dt=et[W],bt=n.get(dt),I=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(I,bt.__webglTexture),Gt(I,dt),Kt(G.__webglFramebuffer,R,dt,r.COLOR_ATTACHMENT0+W,I,0),A(dt)&&M(I)}e.unbindTexture()}else{let W=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(W=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(W,at.__webglTexture),Gt(W,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Kt(G.__webglFramebuffer[Q],R,y,r.COLOR_ATTACHMENT0,W,Q);else Kt(G.__webglFramebuffer,R,y,r.COLOR_ATTACHMENT0,W,0);A(y)?M(W):y.mipmaps.length>0&&r.texParameteri(W,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&re(R)}function F(R){let y=R.textures;for(let G=0,at=y.length;G<at;G++){let et=y[G];if(A(et)&&et.mipmapsAutoUpdate===!0){let mt=w(R),gt=n.get(et).__webglTexture;e.bindTexture(mt,gt),M(mt),e.unbindTexture()}}}let fe=[];function le(R){if(R.samples>0){if(pt(R)===!1){let y=R.textures,G=R.width,at=R.height,et=r.COLOR_BUFFER_BIT,mt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=n.get(R),W=y.length>1;if(W)for(let dt=0;dt<y.length;dt++)e.bindFramebuffer(r.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,gt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<y.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),W){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let bt=n.get(y[dt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,bt,0)}r.blitFramebuffer(0,0,G,at,0,0,G,at,et,r.NEAREST),l===!0&&(fe.length=0,fe.push(r.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&fe.push(mt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),W)for(let dt=0;dt<y.length;dt++){e.bindFramebuffer(r.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let bt=n.get(y[dt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,gt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,bt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function Ht(R){return Math.min(i.maxSamples,R.samples)}function pt(R){let y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ue(R){let y=o.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function Ut(R,y){let G=R.colorSpace,at=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Ko&&G!==fr&&(oe.getTransfer(G)===me?(at!==Ni||et!==Gn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",G)),y}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=C,this.getTextureUnits=nt,this.setTextureUnits=ot,this.setTexture2D=rt,this.setTexture2DArray=_t,this.setTexture3D=vt,this.setTextureCube=ft,this.rebindTextures=Fe,this.setupRenderTarget=We,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=pt,this.dispose=H}function RM(r,t){function e(n,i=fr){let s,o=oe.getTransfer(i);if(n===Gn)return r.UNSIGNED_BYTE;if(n===gc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return r.BYTE;if(n===Yh)return r.SHORT;if(n===po)return r.UNSIGNED_SHORT;if(n===mc)return r.INT;if(n===Li)return r.UNSIGNED_INT;if(n===Vn)return r.FLOAT;if(n===Di)return r.HALF_FLOAT;if(n===$h)return r.ALPHA;if(n===Kh)return r.RGB;if(n===Ni)return r.RGBA;if(n===Vi)return r.DEPTH_COMPONENT;if(n===Yi)return r.DEPTH_STENCIL;if(n===Qh)return r.RED;if(n===xc)return r.RED_INTEGER;if(n===Br)return r.RG;if(n===vc)return r.RG_INTEGER;if(n===yc)return r.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(o===me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===da)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===da)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===Mc||n===bc||n===Tc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Sc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wc||n===Ac||n===Ec||n===Cc||n===Rc||n===_a||n===Pc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wc||n===Ac)return o===me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ec)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cc)return s.COMPRESSED_R11_EAC;if(n===Rc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return s.COMPRESSED_RG11_EAC;if(n===Pc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Gc||n===Vc||n===Hc||n===Wc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ic)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xc||n===qc||n===Yc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Xc)return o===me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===Jc||n===xa||n===$c)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var PM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IM=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pi({vertexShader:PM,fragmentShader:IM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kn(new ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Af=class extends Hi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new wf,_={},v=e.getContextAttributes(),A=null,M=null,w=[],T=[],g=new jt,b=null,P=null,E=new jn;E.viewport=new Me;let U=new jn;U.viewport=new Me;let D=[E,U],L=new fc,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let rt=w[k];return rt===void 0&&(rt=new no,w[k]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(k){let rt=w[k];return rt===void 0&&(rt=new no,w[k]=rt),rt.getGripSpace()},this.getHand=function(k){let rt=w[k];return rt===void 0&&(rt=new no,w[k]=rt),rt.getHandSpace()};function q(k){let rt=T.indexOf(k.inputSource);if(rt===-1)return;let _t=w[rt];_t!==void 0&&(_t.update(k.inputSource,k.frame,c||o),_t.dispatchEvent({type:k.type,data:k.inputSource}))}function O(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",J);for(let k=0;k<w.length;k++){let rt=T[k];rt!==null&&(T[k]=null,w[k].disconnect(rt))}B=null,H=null,m.reset();for(let k in _)delete _[k];if(t.setRenderTarget(A),f=null,h=null,d=null,i=null,M=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),P!==null){let k=P.camera;k.fov=P.fov,k.zoom=P.zoom,k.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(A=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",O),i.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,vt=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=v.stencil?Yi:Vi,vt=v.stencil?fs:Li);let It={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(It),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new ei(h.textureWidth,h.textureHeight,{format:Ni,type:Gn,depthTexture:new cr(h.textureWidth,h.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let _t={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ei(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),At.setContext(i),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(k){for(let rt=0;rt<k.removed.length;rt++){let _t=k.removed[rt],vt=T.indexOf(_t);vt>=0&&(T[vt]=null,w[vt].disconnect(_t))}for(let rt=0;rt<k.added.length;rt++){let _t=k.added[rt],vt=T.indexOf(_t);if(vt===-1){for(let It=0;It<w.length;It++)if(It>=T.length){T.push(_t),vt=It;break}else if(T[It]===null){T[It]=_t,vt=It;break}if(vt===-1)break}let ft=w[vt];ft&&ft.connect(_t)}}function z(k,rt){rt===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(rt.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let rt=k.near,_t=k.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),L.near=U.near=E.near=rt,L.far=U.far=E.far=_t,(B!==L.near||H!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,H=L.far),L.layers.mask=k.layers.mask|6,E.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let vt=k.parent,ft=L.cameras;z(L,vt);for(let It=0;It<ft.length;It++)z(ft[It],vt);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&k.isPerspectiveCamera&&(P={camera:k,fov:k.fov,zoom:k.zoom}),C(k,L,vt)};function C(k,rt,_t){_t===null?k.matrix.copy(rt.matrixWorld):(k.matrix.copy(_t.matrixWorld),k.matrix.invert(),k.matrix.multiply(rt.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(rt.projectionMatrix),k.projectionMatrixInverse.copy(rt.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=to*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(k){return _[k]};let nt=null;function ot(k,rt){if(u=rt.getViewerPose(c||o),p=rt,u!==null){let _t=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let vt=!1;_t.length!==L.cameras.length&&(L.cameras.length=0,vt=!0);for(let Et=0;Et<_t.length;Et++){let Gt=_t[Et],Lt=null;if(f!==null)Lt=f.getViewport(Gt);else{let ne=d.getViewSubImage(h,Gt);Lt=ne.viewport,Et===0&&(t.setRenderTargetTextures(M,ne.colorTexture,ne.depthStencilTexture),t.setRenderTarget(M))}let Dt=D[Et];Dt===void 0&&(Dt=new jn,Dt.layers.enable(Et),Dt.viewport=new Me,D[Et]=Dt),Dt.matrix.fromArray(Gt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Gt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Et===0&&(L.matrix.copy(Dt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),vt===!0&&L.cameras.push(Dt)}let ft=i.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Et=d.getDepthInformation(_t[0]);Et&&Et.isValid&&Et.texture&&m.init(Et,i.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Et=0;Et<_t.length;Et++){let Gt=_t[Et].camera;if(Gt){let Lt=_[Gt];Lt||(Lt=new sa,_[Gt]=Lt);let Dt=d.getCameraImage(Gt);Lt.sourceTexture=Dt}}}}for(let _t=0;_t<w.length;_t++){let vt=T[_t],ft=w[_t];vt!==null&&ft!==void 0&&ft.update(vt,rt,c||o)}nt&&nt(k,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}let At=new Im;At.setAnimationLoop(ot),this.setAnimationLoop=function(k){nt=k},this.dispose=function(){}}},LM=new Pe,Gm=new Wt;Gm.set(-1,0,0,0,1,0,0,0,1);function DM(r,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,af(r)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,v,A,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),d(m,_)):_.isMeshPhongMaterial?(s(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),h(m,_),_.isMeshPhysicalMaterial&&f(m,_,M)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),x(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,v,A):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Rn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Rn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=t.get(_),A=v.envMap,M=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(LM.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gm),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,A){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=A*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function h(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Rn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function x(m,_){let v=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function NM(r,t,e,n){let i={},s={};function o(v,A){let M=A.program;n.uniformBlockBinding(v,M,i[v.id])}function a(v,A){let M=i[v.id];M===void 0&&(p(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));let w=A.program;n.updateUBOMapping(v,w);let T=t.render.frame;s[v.id]!==T&&(c(v),s[v.id]=T)}function l(v){let A=r.createBuffer(),M=v.__size,w=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,A),r.bufferData(r.UNIFORM_BUFFER,M,w),r.bindBuffer(r.UNIFORM_BUFFER,null),A}function c(v){let A=i[v.id],M=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,A);for(let T=0,g=M.length;T<g;T++){let b=M[T];if(Array.isArray(b))for(let P=0,E=b.length;P<E;P++)u(b[P],T,P,w);else u(b,T,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,A,M,w){if(h(v,A,M,w)===!0){let T=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let P=0;P<g.length;P++){let E=g[P],U=x(E,!0);d(E,v.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,v.__data)}}function d(v,A,M){typeof v=="number"||typeof v=="boolean"?A[M]=v:v.isMatrix3?(A[M]=v.elements[0],A[M+1]=v.elements[1],A[M+2]=v.elements[2],A[M+3]=0,A[M+4]=v.elements[3],A[M+5]=v.elements[4],A[M+6]=v.elements[5],A[M+7]=0,A[M+8]=v.elements[6],A[M+9]=v.elements[7],A[M+10]=v.elements[8],A[M+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-M),M):v.toArray(A,M)}function h(v,A,M,w){let T=v.value,g=A+"_"+M;if(Array.isArray(T)){w[g]===void 0&&(w[g]=[]);let b=w[g],P=!1;for(let E=0;E<T.length;E++)f(T[E],b,E)===!0&&(P=!0);return P}return f(T,w,g)}function f(v,A,M){if(A[M]===void 0)return typeof v=="number"||typeof v=="boolean"?A[M]=v:ArrayBuffer.isView(v)?A[M]=v.slice():A[M]=v.clone(),!0;{let w=A[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return A[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let A=v.uniforms,M=0,w=16;for(let g=0,b=A.length;g<b;g++){let P=Array.isArray(A[g])?A[g]:[A[g]];for(let E=0,U=P.length;E<U;E++){let D=P[E],L=Array.isArray(D.value)?D.value:[D.value],B=Array.isArray(A[g])||Array.isArray(D.value),H=M;for(let O=0,J=L.length;O<J;O++){let z=L[O],C=x(z,B),nt=M%w,ot=nt%C.boundary,At=nt+ot;M+=ot,At!==0&&w-At<C.storage&&(M+=w-At),O===0&&(H=M),M+=C.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((M-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let T=M%w;return T>0&&(M+=w-T),v.__size=M,v.__cache={},this}function x(v,A){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let A=v.target;A.removeEventListener("dispose",m),r.deleteBuffer(i[A.id]),delete i[A.id],delete s[A.id]}function _(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:o,update:a,dispose:_}}var UM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function FM(){return Zi===null&&(Zi=new $l(UM,16,16,Br,Di),Zi.name="DFG_LUT",Zi.minFilter=En,Zi.magFilter=En,Zi.wrapS=ki,Zi.wrapT=ki,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var iu=class{constructor(t={}){let{canvas:e=tm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([yc,vc,xc]),_=new Set([Gn,Li,po,fs,gc,_c]),v=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,g=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,U=!1,D=null,L=null,B=null,H=null;this._outputColorSpace=An;let q=0,O=0,J=null,z=-1,C=null,nt=new Me,ot=new Me,At=null,k=new ee(0),rt=0,_t=e.width,vt=e.height,ft=1,It=null,he=null,Et=new Me(0,0,_t,vt),Gt=new Me(0,0,_t,vt),Lt=!1,Dt=new Lr,ne=new Kl,ie=!1,$=!1,Kt=new Pe,He=new Y,Te=new Me,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function We(){return J===null?ft:1}let F=n;function fe(S,N){return e.getContext(S,N)}let le,Ht,pt,ue,Ut,Ot,R,y,G,at,et,mt,gt,W,Q,dt,bt,I,K,lt,ut,xt,it;try{let S={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",tt,!1),F===null){let N="webgl2";if(F=fe(N,S),F===null)throw fe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(S){throw e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),Bt("WebGLRenderer: "+S.message),S}function ht(){le=new Yy(F),le.init(),ut=new RM(F,le),Ht=new Fy(F,le,t,ut),pt=new EM(F,le),Ht.reversedDepthBuffer&&h&&pt.buffers.depth.setReversed(!0),L=F.createFramebuffer(),B=F.createFramebuffer(),H=F.createFramebuffer(),ue=new $y(F),Ut=new dM,Ot=new CM(F,le,pt,Ut,Ht,ut,ue),R=new qy(E),y=new J0(F),xt=new Ny(F,y),G=new Zy(F,y,ue,xt),at=new Qy(F,G,y,xt,ue),I=new Ky(F,Ht,Ot),Q=new Oy(Ut),et=new fM(E,R,le,Ht,xt,Q),mt=new DM(E,Ut),gt=new mM,W=new SM(le),bt=new Dy(E,R,pt,at,p,l),dt=new AM(E,at,Ht),it=new NM(F,ue,Ht,pt),K=new Uy(F,le,ue),lt=new Jy(F,le,ue),ue.programs=et.programs,E.capabilities=Ht,E.extensions=le,E.properties=Ut,E.renderLists=gt,E.shadowMap=dt,E.state=pt,E.info=ue}x!==Gn&&(P=new tS(x,e.width,e.height,a,i,s));let j=new Af(E,F);this.xr=j,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=le.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=le.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(S){S===void 0||S===ft||(ft=S,this.setSize(_t,vt,!1))},this.getSize=function(S){return S.set(_t,vt)},this.setSize=function(S,N,Z=!0){if(j.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=S,vt=N,e.width=Math.floor(S*ft),e.height=Math.floor(N*ft),Z===!0&&(e.style.width=S+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(_t*ft,vt*ft).floor()},this.setDrawingBufferSize=function(S,N,Z){_t=S,vt=N,ft=Z,e.width=Math.floor(S*Z),e.height=Math.floor(N*Z),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===Gn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(nt)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,N,Z,V){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,N,Z,V),pt.viewport(nt.copy(Et).multiplyScalar(We()).round())},this.getScissor=function(S){return S.copy(Gt)},this.setScissor=function(S,N,Z,V){S.isVector4?Gt.set(S.x,S.y,S.z,S.w):Gt.set(S,N,Z,V),pt.scissor(ot.copy(Gt).multiplyScalar(We()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(S){pt.setScissorTest(Lt=S)},this.setOpaqueSort=function(S){It=S},this.setTransparentSort=function(S){he=S},this.getClearColor=function(S){return S.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,Z=!0){let V=0;if(S){let X=!1;if(J!==null){let St=J.texture.format;X=m.has(St)}if(X){let St=J.texture.type,Rt=_.has(St),Mt=bt.getClearColor(),wt=bt.getClearAlpha(),Ft=Mt.r,kt=Mt.g,se=Mt.b;Rt?(v[0]=Ft,v[1]=kt,v[2]=se,v[3]=wt,F.clearBufferuiv(F.COLOR,0,v)):(A[0]=Ft,A[1]=kt,A[2]=se,A[3]=wt,F.clearBufferiv(F.COLOR,0,A))}else V|=F.COLOR_BUFFER_BIT}N&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),P!==null&&P.dispose(),bt.dispose(),gt.dispose(),W.dispose(),Ot.dispose(),Ut.dispose(),R.dispose(),at.dispose(),G.dispose(),xt.dispose(),it.dispose(),et.dispose(),j.dispose(),j.removeEventListener("sessionstart",ve),j.removeEventListener("sessionend",pe),Ke.stop()};function st(S){S.preventDefault(),rf("WebGLRenderer: Context Lost."),U=!0}function ct(){rf("WebGLRenderer: Context Restored."),U=!1;let S=ue.autoReset,N=dt.enabled,Z=dt.autoUpdate,V=dt.needsUpdate,X=dt.type;ht(),ue.autoReset=S,dt.enabled=N,dt.autoUpdate=Z,dt.needsUpdate=V,dt.type=X}function tt(S){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function yt(S){let N=S.target;N.removeEventListener("dispose",yt),Zt(N)}function Zt(S){Vt(S),Ut.remove(S)}function Vt(S){let N=Ut.get(S).programs;N!==void 0&&(N.forEach(function(Z){et.releaseProgram(Z)}),(S.isShaderMaterial||S.isNodeMaterial)&&et.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,Z,V,X,St){N===null&&(N=re);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,Mt=ui(S,N,Z,V,X);pt.setMaterial(V,Rt);let wt=Z.index,Ft=1;if(V.wireframe===!0){if(wt=G.getWireframeAttribute(Z),wt===void 0)return;Ft=2}let kt=Z.drawRange,se=Z.attributes.position,Nt=kt.start*Ft,Qt=(kt.start+kt.count)*Ft;St!==null&&(Nt=Math.max(Nt,St.start*Ft),Qt=Math.min(Qt,(St.start+St.count)*Ft)),wt!==null?(Nt=Math.max(Nt,0),Qt=Math.min(Qt,wt.count)):se!=null&&(Nt=Math.max(Nt,0),Qt=Math.min(Qt,se.count));let ze=Qt-Nt;if(ze<0||ze===1/0)return;xt.setup(X,V,Mt,Z,wt);let we,Se=K;if(wt!==null&&(we=y.get(wt),Se=lt,Se.setIndex(we)),X.isMesh)V.wireframe===!0?(pt.setLineWidth(V.wireframeLinewidth*We()),Se.setMode(F.LINES)):Se.setMode(F.TRIANGLES);else if(X.isLine){let dn=V.linewidth;dn===void 0&&(dn=1),pt.setLineWidth(dn*We()),X.isLineSegments?Se.setMode(F.LINES):X.isLineLoop?Se.setMode(F.LINE_LOOP):Se.setMode(F.LINE_STRIP)}else X.isPoints?Se.setMode(F.POINTS):X.isSprite&&Se.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Se.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let dn=X._multiDrawStarts,Pt=X._multiDrawCounts,wn=X._multiDrawCount,de=wt?y.get(wt).bytesPerElement:1,ts=Ut.get(V).currentProgram.getUniforms();for(let pn=0;pn<wn;pn++)ts.setValue(F,"_gl_DrawID",pn),Se.render(dn[pn]/de,Pt[pn])}else if(X.isInstancedMesh)Se.renderInstances(Nt,ze,X.count);else if(Z.isInstancedBufferGeometry){let dn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pt=Math.min(Z.instanceCount,dn);Se.renderInstances(Nt,ze,Pt)}else Se.render(Nt,ze)};function Ce(S,N,Z,V){D!==null&&S.isNodeMaterial&&D.setObject(V,S),ie===!0&&Q.setState(S,Z,!1),S.transparent===!0&&S.side===mi&&S.forceSinglePass===!1?(S.side=Rn,S.needsUpdate=!0,$n(S,N,V),S.side=Fr,S.needsUpdate=!0,$n(S,N,V),S.side=mi):$n(S,N,V)}this.compile=function(S,N,Z=null){Z===null&&(Z=S),D!==null&&D.renderStart(S,N,Z),T=W.get(Z),T.init(N),b.push(T),Z.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),S!==Z&&S.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),$=this.localClippingEnabled,ie=Q.init(this.clippingPlanes,$),ie===!0&&Q.setGlobalState(this.clippingPlanes,N),D!==null&&dt.render(T.state.shadowsArray,Z,N);let V=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let St=X.material;if(St)if(Array.isArray(St))for(let Rt=0;Rt<St.length;Rt++){let Mt=St[Rt];Ce(Mt,Z,N,X),V.add(Mt)}else Ce(St,Z,N,X),V.add(St)}),T=b.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(S,N,Z=null){let V=this.compile(S,N,Z);return new Promise(X=>{function St(){if(V.forEach(function(Rt){let wt=Ut.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&V.delete(Rt)}),V.size===0){X(S);return}setTimeout(St,10)}le.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let qe=null;function Re(S){qe&&qe(S)}function ve(){Ke.stop()}function pe(){Ke.start()}let Ke=new Im;Ke.setAnimationLoop(Re),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(S){qe=S,j.setAnimationLoop(S),S===null?Ke.stop():Ke.start()},j.addEventListener("sessionstart",ve),j.addEventListener("sessionend",pe),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;D!==null&&D.renderStart(S,N);let Z=j.enabled===!0&&j.isPresenting===!0,V=P!==null&&(J===null||Z)&&P.begin(E,J);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(N),N=j.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,N,J),T=W.get(S,b.length),T.init(N),T.state.textureUnits=Ot.getTextureUnits(),b.push(T),Kt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ne.setFromArrayCamera(N):Dt.setFromProjectionMatrix(Kt,fi,N.reversedDepth),$=this.localClippingEnabled,ie=Q.init(this.clippingPlanes,$),w=gt.get(S,g.length),w.init(),g.push(w),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let Rt=E.xr.getDepthSensingMesh();Rt!==null&&ye(Rt,N,-1/0,E.sortObjects)}ye(S,N,0,E.sortObjects),w.finish(),D!==null&&D.updateLights(T.state.lightsArray),E.sortObjects===!0&&w.sort(It,he),Fe=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Fe&&bt.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),ie===!0&&Q.beginShadows();let X=T.state.shadowsArray;if(dt.render(X,S,N),ie===!0&&Q.endShadows(),(V&&P.hasRenderPass())===!1){let Rt=w.opaque,Mt=w.transmissive;if(T.setupLights(),N.isArrayCamera){let wt=N.cameras;if(Mt.length>0)for(let Ft=0,kt=wt.length;Ft<kt;Ft++){let se=wt[Ft];Jn(Rt,Mt,S,se)}Fe&&bt.render(S);for(let Ft=0,kt=wt.length;Ft<kt;Ft++){let se=wt[Ft];fn(w,S,se,se.viewport)}}else Mt.length>0&&Jn(Rt,Mt,S,N),Fe&&bt.render(S),fn(w,S,N)}J!==null&&O===0&&(Ot.updateMultisampleRenderTarget(J),Ot.updateRenderTargetMipmap(J)),V&&P.end(E),S.isScene===!0&&S.onAfterRender(E,S,N),xt.resetDefaultState(),z=-1,C=null,b.pop(),b.length>0?(T=b[b.length-1],Ot.setTextureUnits(T.state.textureUnits),ie===!0&&Q.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,D!==null&&D.renderEnd()};function ye(S,N,Z,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Rt=N.isArrayCamera?ne:Dt;if(!S.frustumCulled||S.intersectsFrustum(Rt)){V&&Te.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Kt);let Mt=at.update(S),wt=S.material;wt.visible&&w.push(S,Mt,wt,Z,Te.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Rt=N.isArrayCamera?ne:Dt;if(!S.frustumCulled||S.intersectsFrustum(Rt)){let Mt=at.update(S),wt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Te.copy(S.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Te.copy(Mt.boundingSphere.center)),Te.applyMatrix4(S.matrixWorld).applyMatrix4(Kt)),Array.isArray(wt)){let Ft=Mt.groups;for(let kt=0,se=Ft.length;kt<se;kt++){let Nt=Ft[kt],Qt=wt[Nt.materialIndex];Qt&&Qt.visible&&w.push(S,Mt,Qt,Z,Te.z,Nt,N)}}else wt.visible&&w.push(S,Mt,wt,Z,Te.z,null,N)}}}let St=S.children;for(let Rt=0,Mt=St.length;Rt<Mt;Rt++)ye(St[Rt],N,Z,V)}function fn(S,N,Z,V){let{opaque:X,transmissive:St,transparent:Rt}=S;T.setupLightsView(Z),ie===!0&&Q.setGlobalState(E.clippingPlanes,Z),V&&pt.viewport(nt.copy(V)),X.length>0&&Oe(X,N,Z),St.length>0&&Oe(St,N,Z),Rt.length>0&&Oe(Rt,N,Z),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Jn(S,N,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Nt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new ei(1,1,{generateMipmaps:!0,type:Nt?Di:Gn,minFilter:hs,samples:Math.max(4,Ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let St=T.state.transmissionRenderTarget[V.id],Rt=V.viewport||nt;St.setSize(Rt.z*E.transmissionResolutionScale,Rt.w*E.transmissionResolutionScale);let Mt=E.getRenderTarget(),wt=E.getActiveCubeFace(),Ft=E.getActiveMipmapLevel();E.setRenderTarget(St),E.getClearColor(k),rt=E.getClearAlpha(),rt<1&&E.setClearColor(16777215,.5),E.clear(),Fe&&bt.render(Z);let kt=E.toneMapping;E.toneMapping=qi;let se=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),ie===!0&&Q.setGlobalState(E.clippingPlanes,V),Oe(S,Z,V),Ot.updateMultisampleRenderTarget(St),Ot.updateRenderTargetMipmap(St),le.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Qt=0,ze=N.length;Qt<ze;Qt++){let we=N[Qt],{object:Se,geometry:dn,material:Pt,group:wn}=we;if(Pt.side===mi&&Se.layers.test(V.layers)){let de=Pt.side;Pt.side=Rn,Pt.needsUpdate=!0,Ye(Se,Z,V,dn,Pt,wn),Pt.side=de,Pt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Ot.updateMultisampleRenderTarget(St),Ot.updateRenderTargetMipmap(St))}E.setRenderTarget(Mt,wt,Ft),E.setClearColor(k,rt),se!==void 0&&(V.viewport=se),E.toneMapping=kt}function Oe(S,N,Z){let V=N.isScene===!0?N.overrideMaterial:null;for(let X=0,St=S.length;X<St;X++){let Rt=S[X],{object:Mt,geometry:wt,group:Ft}=Rt,kt=Rt.material;kt.allowOverride===!0&&V!==null&&(kt=V),Mt.layers.test(Z.layers)&&Ye(Mt,N,Z,wt,kt,Ft)}}function Ye(S,N,Z,V,X,St){D!==null&&X.isNodeMaterial&&D.setObject(S,X),S.onBeforeRender(E,N,Z,V,X,St),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(E,N,Z,V,S,St),X.transparent===!0&&X.side===mi&&X.forceSinglePass===!1?(X.side=Rn,X.needsUpdate=!0,E.renderBufferDirect(Z,N,V,X,S,St),X.side=Fr,X.needsUpdate=!0,E.renderBufferDirect(Z,N,V,X,S,St),X.side=mi):E.renderBufferDirect(Z,N,V,X,S,St),S.onAfterRender(E,N,Z,V,X,St)}function Qe(S){let N=0;for(let Z of S)Z.texture!==null&&N++;return N}function $n(S,N,Z){N.isScene!==!0&&(N=re);let V=Ut.get(S),X=T.state.lights,St=T.state.shadowsArray,Rt=X.state.version,Mt=et.getParameters(S,X.state,St,N,Z,T.state.lightProbeGridArray),wt=et.getProgramCacheKey(Mt),Ft=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let kt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=R.get(S.envMap||V.environment,kt),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ft===void 0&&(S.addEventListener("dispose",yt),Ft=new Map,V.programs=Ft,V.programVariants=new Map);let se=Ft.get(wt);if(se!==void 0){if(V.currentProgram===se&&V.lightsStateVersion===Rt)return Be(S,Mt),se}else Mt.uniforms=et.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,Z,Mt),S.onBeforeCompile(Mt,E),se=et.acquireProgram(Mt,wt),Ft.set(wt,se),V.uniforms=Mt.uniforms;let Nt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Nt.clippingPlanes=Q.uniform),Be(S,Mt),V.needsLights=ol(S),V.lightsStateVersion=Rt,V.needsLights&&(Nt.ambientLightColor.value=X.state.ambient,Nt.sunLights.value=X.state.sun,Nt.sunLightShadows.value=X.state.sunShadow,Nt.directionalLights.value=X.state.directional,Nt.directionalLightShadows.value=X.state.directionalShadow,Nt.spotLights.value=X.state.spot,Nt.spotLightShadows.value=X.state.spotShadow,Nt.rectAreaLights.value=X.state.rectArea,Nt.ltc_1.value=X.state.rectAreaLTC1,Nt.ltc_2.value=X.state.rectAreaLTC2,Nt.pointLights.value=X.state.point,Nt.pointLightShadows.value=X.state.pointShadow,Nt.hemisphereLights.value=X.state.hemi,Nt.sunShadowMatrix.value=X.state.sunShadowMatrix,Nt.sunShadowCascade.value=X.state.sunShadowCascade,Nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Nt.spotLightMatrix.value=X.state.spotLightMatrix,Nt.spotLightMap.value=X.state.spotLightMap,Nt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Qe(T.state.lightProbeGridArray),V.currentProgram=se,V.uniformsList=null,se}function Ns(S,N,Z,V,X){let St=Ut.get(S),Rt=St.currentProgram.id+","+V+","+X,Mt=St.programVariants.get(Rt);return Mt===void 0?(Mt=$n(S,N,Z),St.programVariants.set(Rt,Mt)):(St.currentProgram=Mt,St.uniformsList=null,St.outputColorSpace=V,St.toneMapping=X),Mt}function je(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=_o.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Be(S,N){let Z=Ut.get(S);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function ui(S,N,Z,V,X){N.isScene!==!0&&(N=re),Ot.resetTextureUnits();let St=N.fog,Rt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,Mt=J===null?E.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:oe.workingColorSpace,wt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ft=R.get(V.envMap||Rt,wt),kt=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,se=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Nt=!!Z.morphAttributes.position,Qt=!!Z.morphAttributes.normal,ze=!!Z.morphAttributes.color,we=qi;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(we=E.toneMapping);let Se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,dn=Se!==void 0?Se.length:0,Pt=Ut.get(V),wn=T.state.lights;if(ie===!0&&($===!0||S!==C)){let Ae=S===C&&V.id===z;Q.setState(V,S,Ae)}let de=!1,ts=!1;V.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==wn.state.version||X.isBatchedMesh&&Pt.batching===!1||!X.isBatchedMesh&&Pt.batching===!0||X.isBatchedMesh&&Pt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pt.instancing===!1||!X.isInstancedMesh&&Pt.instancing===!0||X.isSkinnedMesh&&Pt.skinning===!1||!X.isSkinnedMesh&&Pt.skinning===!0||X.isInstancedMesh&&Pt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pt.instancingMorph===!1&&X.morphTexture!==null||Pt.envMap!==Ft||V.fog===!0&&Pt.fog!==St||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Q.numPlanes||Pt.numIntersection!==Q.numIntersection)||Pt.vertexAlphas!==kt||Pt.vertexTangents!==se||Pt.morphTargets!==Nt||Pt.morphNormals!==Qt||Pt.morphColors!==ze||Pt.morphTargetsCount!==dn||Pt.numLightProbeGrids!==Qe(T.state.lightProbeGridArray)?de=!0:(Pt.outputColorSpace!==Mt||Pt.toneMapping!==we)&&(ts=!0):(de=!0,Pt.__version=V.version);let pn=Pt.currentProgram;(de===!0||ts===!0)&&(pn=ts===!0?Ns(V,N,X,Mt,we):$n(V,N,X),D&&V.isNodeMaterial&&D.onUpdateProgram(V,pn,Pt));let al=!1,wr=!1,es=!1,ce=pn.getUniforms(),on=Pt.uniforms;if(pt.useProgram(pn.program)&&(al=!0,wr=!0,es=!0),V.id!==z&&(z=V.id,wr=!0),al||C!==S){pt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ce.setValue(F,"projectionMatrix",S.projectionMatrix),ce.setValue(F,"viewMatrix",S.matrixWorldInverse);let tn=ce.map.cameraPosition;tn!==void 0&&tn.setValue(F,He.setFromMatrixPosition(S.matrixWorld)),Ht.logarithmicDepthBuffer&&ce.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ce.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),C!==S&&(C=S,wr=!0,es=!0)}if(Pt.needsLights&&(wn.state.sunShadowMap.length>0&&ce.setValue(F,"sunShadowMap",wn.state.sunShadowMap,Ot),wn.state.directionalShadowMap.length>0&&ce.setValue(F,"directionalShadowMap",wn.state.directionalShadowMap,Ot),wn.state.spotShadowMap.length>0&&ce.setValue(F,"spotShadowMap",wn.state.spotShadowMap,Ot),wn.state.pointShadowMap.length>0&&ce.setValue(F,"pointShadowMap",wn.state.pointShadowMap,Ot)),X.isSkinnedMesh){ce.setOptional(F,X,"bindMatrix"),ce.setOptional(F,X,"bindMatrixInverse");let Ae=X.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ce.setValue(F,"boneTexture",Ae.boneTexture,Ot))}X.isBatchedMesh&&(ce.setOptional(F,X,"batchingTexture"),ce.setValue(F,"batchingTexture",X._matricesTexture,Ot),ce.setOptional(F,X,"batchingIdTexture"),ce.setValue(F,"batchingIdTexture",X._indirectTexture,Ot),ce.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&ce.setValue(F,"batchingColorTexture",X._colorsTexture,Ot));let wi=Z.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&I.update(X,Z,pn),(wr||Pt.receiveShadow!==X.receiveShadow)&&(Pt.receiveShadow=X.receiveShadow,ce.setValue(F,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(on.envMapIntensity.value=N.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=FM()),wr){if(ce.setValue(F,"toneMappingExposure",E.toneMappingExposure),Pt.needsLights&&Ho(on,es),St&&V.fog===!0&&mt.refreshFogUniforms(on,St),mt.refreshMaterialUniforms(on,V,ft,vt,T.state.transmissionRenderTarget[S.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ae=M,tn=0;for(let Oi of T.state.lightProbeGridArray)Oi.texture!==null&&(Ae.textures[tn]=Oi.texture,Ae.min[tn]=Oi.boundingBox.min,Ae.max[tn]=Oi.boundingBox.max,Ae.resolution[tn]=Oi.resolution,Ae.intensity[tn]=Oi.intensity,tn++);for(let Oi in Ae)Ae[Oi].length=tn;on.probesSH.value=Ae.textures,on.probesMin.value=Ae.min,on.probesMax.value=Ae.max,on.probesResolution.value=Ae.resolution,on.probesIntensity.value=Ae.intensity}_o.upload(F,je(Pt),on,Ot)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(_o.upload(F,je(Pt),on,Ot),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ce.setValue(F,"center",X.center),ce.setValue(F,"modelViewMatrix",X.modelViewMatrix),ce.setValue(F,"normalMatrix",X.normalMatrix),ce.setValue(F,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Ae=V.uniformsGroups;for(let tn=0,Oi=Ae.length;tn<Oi;tn++){let qd=Ae[tn];it.update(qd,pn),it.bind(qd,pn)}}return pn}function Ho(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function ol(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(S,N,Z){let V=Ut.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ut.get(S.texture).__webglTexture=N,Ut.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let Z=Ut.get(S);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,Z=0){J=S,q=N,O=Z;let V=null,X=!1,St=!1;if(S){let Mt=Ut.get(S);if(Mt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(F.FRAMEBUFFER,Mt.__webglFramebuffer),nt.copy(S.viewport),ot.copy(S.scissor),At=S.scissorTest,pt.viewport(nt),pt.scissor(ot),pt.setScissorTest(At),z=-1;return}else if(Mt.__webglFramebuffer===void 0)Ot.setupRenderTarget(S);else if(Mt.__hasExternalTextures)Ot.rebindTextures(S,Ut.get(S.texture).__webglTexture,Ut.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let kt=S.depthTexture;if(Mt.__boundDepthTexture!==kt){if(kt!==null&&Ut.has(kt)&&(S.width!==kt.image.width||S.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(S)}}let wt=S.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(St=!0);let Ft=Ut.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ft[N])?V=Ft[N][Z]:V=Ft[N],X=!0):S.samples>0&&Ot.useMultisampledRTT(S)===!1?V=Ut.get(S).__webglMultisampledFramebuffer:Array.isArray(Ft)?V=Ft[Z]:V=Ft,nt.copy(S.viewport),ot.copy(S.scissor),At=S.scissorTest}else nt.copy(Et).multiplyScalar(ft).round(),ot.copy(Gt).multiplyScalar(ft).round(),At=Lt;if(Z!==0&&(V=L),pt.bindFramebuffer(F.FRAMEBUFFER,V)&&pt.drawBuffers(S,V),pt.viewport(nt),pt.scissor(ot),pt.setScissorTest(At),X){let Mt=Ut.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,Z)}else if(St){let Mt=N;for(let wt=0;wt<S.textures.length;wt++){let Ft=Ut.get(S.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,Ft.__webglTexture,Z,Mt)}}else if(S!==null&&Z!==0){let Mt=Ut.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mt.__webglTexture,Z)}z=-1};function Tr(S){let N=Ut.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Ht.textureFormatReadable(S.format),N.__typeReadable=Ht.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,Z,V,X,St,Rt,Mt=0){if(!(S&&S.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ft=pt.getBoundFramebuffer(F.READ_FRAMEBUFFER);pt.bindFramebuffer(F.READ_FRAMEBUFFER,wt);try{let kt=S.textures[Mt],se=kt.format,Nt=kt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let Qt=Tr(kt);if(Qt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&Z>=0&&Z<=S.height-X&&F.readPixels(N,Z,V,X,ut.convert(se),ut.convert(Nt),St)}finally{pt.bindFramebuffer(F.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(S,N,Z,V,X,St,Rt,Mt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(N>=0&&N<=S.width-V&&Z>=0&&Z<=S.height-X){let Ft=pt.getBoundFramebuffer(F.READ_FRAMEBUFFER);pt.bindFramebuffer(F.READ_FRAMEBUFFER,wt);let kt=S.textures[Mt],se=kt.format,Nt=kt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let Qt=Tr(kt);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.bufferData(F.PIXEL_PACK_BUFFER,St.byteLength,F.STREAM_READ),F.readPixels(N,Z,V,X,ut.convert(se),ut.convert(Nt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(F.READ_FRAMEBUFFER,Ft);let we=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nm(F,we,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,St),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ze),F.deleteSync(we),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,Z=0){let V=Math.pow(2,-Z),X=Math.floor(S.image.width*V),St=Math.floor(S.image.height*V),Rt=N!==null?N.x:0,Mt=N!==null?N.y:0;Ot.setTexture2D(S,0),pt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Rt,Mt,X,St),pt.unbindTexture()},this.copyTextureToTexture=function(S,N,Z=null,V=null,X=0,St=0){let Rt,Mt,wt,Ft,kt,se,Nt,Qt,ze,we=S.isCompressedTexture?S.mipmaps[St]:S.image;if(Z!==null)Rt=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,wt=Z.isBox3?Z.max.z-Z.min.z:1,Ft=Z.min.x,kt=Z.min.y,se=Z.isBox3?Z.min.z:0;else{let ce=Math.pow(2,-X);Rt=Math.floor(S.width*ce),Mt=Math.floor(S.height*ce),S.isDataArrayTexture?wt=we.depth:S.isData3DTexture?wt=Math.floor(we.depth*ce):wt=1,Ft=0,kt=0,se=0}V!==null?(Nt=V.x,Qt=V.y,ze=V.z):(Nt=0,Qt=0,ze=0);let Se=ut.convert(N.format),dn=ut.convert(N.type),Pt;N.isData3DTexture?(Ot.setTexture3D(N,0),Pt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ot.setTexture2DArray(N,0),Pt=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(N,0),Pt=F.TEXTURE_2D),pt.activeTexture(F.TEXTURE0),pt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),pt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let wn=pt.getParameter(F.UNPACK_ROW_LENGTH),de=pt.getParameter(F.UNPACK_IMAGE_HEIGHT),ts=pt.getParameter(F.UNPACK_SKIP_PIXELS),pn=pt.getParameter(F.UNPACK_SKIP_ROWS),al=pt.getParameter(F.UNPACK_SKIP_IMAGES);pt.pixelStorei(F.UNPACK_ROW_LENGTH,we.width),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,we.height),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),pt.pixelStorei(F.UNPACK_SKIP_ROWS,kt),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,se);let wr=S.isDataArrayTexture||S.isData3DTexture,es=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let ce=Ut.get(S),on=Ut.get(N),wi=Ut.get(ce.__renderTarget),Ae=Ut.get(on.__renderTarget);pt.bindFramebuffer(F.READ_FRAMEBUFFER,wi.__webglFramebuffer),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let tn=0;tn<wt;tn++)wr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(S).__webglTexture,X,se+tn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(N).__webglTexture,St,ze+tn)),F.blitFramebuffer(Ft,kt,Ft+Rt,kt+Mt,Nt,Qt,Nt+Rt,Qt+Mt,F.DEPTH_BUFFER_BIT,F.NEAREST);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Ut.has(S)){let ce=Ut.get(S),on=Ut.get(N);pt.bindFramebuffer(F.READ_FRAMEBUFFER,B),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let wi=0;wi<wt;wi++)wr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ce.__webglTexture,X,se+wi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ce.__webglTexture,X),es?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,on.__webglTexture,St,ze+wi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,on.__webglTexture,St),X!==0?F.blitFramebuffer(Ft,kt,Ft+Rt,kt+Mt,Nt,Qt,Nt+Rt,Qt+Mt,F.COLOR_BUFFER_BIT,F.NEAREST):es?F.copyTexSubImage3D(Pt,St,Nt,Qt,ze+wi,Ft,kt,Rt,Mt):F.copyTexSubImage2D(Pt,St,Nt,Qt,Ft,kt,Rt,Mt);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else es?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Pt,St,Nt,Qt,ze,Rt,Mt,wt,Se,dn,we.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Pt,St,Nt,Qt,ze,we.width,we.height,wt,Se,we.data):F.texSubImage3D(Pt,St,Nt,Qt,ze,Rt,Mt,wt,Se,dn,we):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,St,Nt,Qt,Rt,Mt,Se,dn,we.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,St,Nt,Qt,we.width,we.height,Se,we.data):F.texSubImage2D(F.TEXTURE_2D,St,Nt,Qt,Rt,Mt,Se,dn,we);pt.pixelStorei(F.UNPACK_ROW_LENGTH,wn),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,ts),pt.pixelStorei(F.UNPACK_SKIP_ROWS,pn),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,al),St===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Pt),pt.unbindTexture()},this.initRenderTarget=function(S){Ut.get(S).__webglFramebuffer===void 0&&Ot.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ot.setTextureCube(S,0):S.isData3DTexture?Ot.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ot.setTexture2DArray(S,0):Ot.setTexture2D(S,0),pt.unbindTexture()},this.resetState=function(){q=0,O=0,J=null,pt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function dr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Km(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var qn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ca={duration:.5,overwrite:!1,delay:0},Vf,cn,Ie,_i=1e8,xe=1/_i,Nf=Math.PI*2,OM=Nf/4,BM=0,Qm=Math.sqrt,zM=Math.cos,kM=Math.sin,rn=function(t){return typeof t=="string"},ke=function(t){return typeof t=="function"},mr=function(t){return typeof t=="number"},_u=function(t){return typeof t>"u"},Qi=function(t){return typeof t=="object"},Xn=function(t){return t!==!1},Hf=function(){return typeof window<"u"},ou=function(t){return ke(t)||rn(t)},jm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},vn=Array.isArray,GM=/random\([^)]+\)/g,VM=/,\s*/g,Hm=/(?:-?\.?\d|\.)+/gi,Wf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,_s=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ef=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Xf=/[+-]=-?[.\d]+/,HM=/[^,'"\[\]\s]+/gi,WM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ne,$i,Uf,qf,ri={},uu={},tg,eg=function(t){return(uu=So(t,ri))&&yn},xu=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Ra=function(t,e){return!e&&console.warn(t)},ng=function(t,e){return t&&(ri[t]=e)&&uu&&(uu[t]=e)||ri},Pa=function(){return 0},XM={suppressEvents:!0,isStart:!0,kill:!1},au={suppressEvents:!0,kill:!1},qM={suppressEvents:!0},Yf={},kr=[],Ff={},ig,Hn={},Cf={},Wm=30,lu=[],Zf="",Jf=function(t){var e=t[0],n,i;if(Qi(e)||ke(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=lu.length;i--&&!lu[i].targetTest(e););n=lu[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new jf(t[i],n)))||t.splice(i,1);return t},Gr=function(t){return t._gsap||Jf(xi(t))[0]._gsap},$f=function(t,e,n){return(n=t[e])&&ke(n)?t[e]():_u(n)&&t.getAttribute&&t.getAttribute(e)||n},Pn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ge=function(t){return Math.round(t*1e5)/1e5||0},De=function(t){return Math.round(t*1e7)/1e7||0},xs=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},YM=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},hu=function(){var t=kr.length,e=kr.slice(0),n,i;for(Ff={},kr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Kf=function(t){return!!(t._initted||t._startAt||t.add)},rg=function(t,e,n,i){kr.length&&!cn&&hu(),t.render(e,n,i||!!(cn&&e<0&&Kf(t))),kr.length&&!cn&&hu()},sg=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(HM).length<2?e:rn(t)?t.trim():t},og=function(t){return t},si=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},ZM=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},So=function(t,e){for(var n in e)t[n]=e[n];return t},Xm=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Qi(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},fu=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},wa=function(t){var e=t.parent||Ne,n=t.keyframes?ZM(vn(t.keyframes)):si;if(Xn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},JM=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},ag=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},vu=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Vr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ps=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},$M=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Of=function(t,e,n,i){return t._startAt&&(cn?t._startAt.revert(au):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},KM=function r(t){return!t||t._ts&&r(t.parent)},qm=function(t){return t._repeat?Mo(t._tTime,t=t.duration()+t._rDelay)*t:0},Mo=function(t,e){var n=Math.floor(t=De(t/e));return t&&n===t?n-1:n},du=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},yu=function(t){return t._end=De(t._start+(t._tDur/Math.abs(t._ts||t._rts||xe)||0))},Su=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=De(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),yu(t),n._dirty||ps(n,t)),t},lg=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=du(t.rawTime(),e),(!e._dur||Na(0,e.totalDuration(),n)-e._tTime>xe)&&e.render(n,!0)),ps(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-xe}},Ki=function(t,e,n,i){return e.parent&&Vr(e),e._start=De((mr(n)?n:!n&&pu(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Ne?gi(t,n,e):t._time)+e._delay),e._end=De(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),ag(t,e,"_first","_last",t._sort?"_start":0),pu(e)||(t._recent=e),i||lg(t,e),t._ts<0&&Su(t,t._tTime),t},cg=function(t,e){return(ri.ScrollTrigger||xu("scrollTrigger",e))&&ri.ScrollTrigger.create(e,t)},ug=function(t,e,n,i,s){if(nd(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!cn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&ig!==Wn.frame)return kr.push(t),t._lazy=[s,i],1},QM=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},pu=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},jM=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&QM(t)&&!(!t._initted&&pu(t))||(t._ts<0||t._dp._ts<0)&&!pu(t))?0:1,a=t._rDelay,l=0,c,u,d;if(a&&t._repeat&&(l=Na(0,t._tDur,e),u=Mo(l,a),t._yoyo&&u&1&&(o=1-o),u!==Mo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||cn||i||t._zTime===xe||!e&&t._zTime){if(!t._initted&&ug(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?xe:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Of(t,e,n,!0),t._onUpdate&&!n&&ii(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&ii(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Vr(t,1),!n&&!cn&&(ii(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},tb=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},bo=function(t,e,n,i){var s=t._repeat,o=De(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:De(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Su(t,t._tTime=t._tDur*a),t.parent&&yu(t),n||ps(t.parent,t),t},Ym=function(t){return t instanceof xn?ps(t):bo(t,t._dur)},eb={_start:0,endTime:Pa,totalDuration:Pa},gi=function r(t,e,n){var i=t.labels,s=t._recent||eb,o=t.duration()>=_i?s.endTime(!1):t._dur,a,l,c;return rn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(vn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Aa=function(t,e,n){var i=mr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Xn(l.vars.inherit)&&l.parent;o.immediateRender=Xn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new Xe(e[0],o,e[s+1])},Hr=function(t,e){return t||t===0?e(t):e},Na=function(t,e,n){return n<t?t:n>e?e:n},un=function(t,e){return!rn(t)||!(e=WM.exec(t))?"":e[1]},nb=function(t,e,n){return Hr(n,function(i){return Na(t,e,i)})},Bf=[].slice,hg=function(t,e){return t&&Qi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Qi(t[0]))&&!t.nodeType&&t!==$i},ib=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return rn(i)&&!e||hg(i,1)?(s=n).push.apply(s,xi(i)):n.push(i)})||n},xi=function(t,e,n){return Ie&&!e&&Ie.selector?Ie.selector(t):rn(t)&&!n&&(Uf||!To())?Bf.call((e||qf).querySelectorAll(t),0):vn(t)?ib(t,n):hg(t)?Bf.call(t,0):t?[t]:[]},zf=function(t){return t=xi(t)[0]||Ra("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return xi(e,n.querySelectorAll?n:n===t?Ra("Invalid scope")||qf.createElement("div"):t)}},fg=function(t){return t.sort(function(){return .5-Math.random()})},dg=function(t){if(ke(t))return t;var e=Qi(t)?t:{each:t},n=ms(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,d=i;return rn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(h,f,p){var x=(p||e).length,m=o[x],_,v,A,M,w,T,g,b,P;if(!m){if(P=e.grid==="auto"?0:(e.grid||[1,_i])[1],!P){for(g=-_i;g<(g=p[P++].getBoundingClientRect().left)&&P<x;);P<x&&P--}for(m=o[x]=[],_=l?Math.min(P,x)*u-.5:i%P,v=P===_i?0:l?x*d/P-.5:i/P|0,g=0,b=_i,T=0;T<x;T++)A=T%P-_,M=v-(T/P|0),m[T]=w=c?Math.abs(c==="y"?M:A):Qm(A*A+M*M),w>g&&(g=w),w<b&&(b=w);i==="random"&&fg(m),m.max=g-b,m.min=b,m.v=x=(parseFloat(e.amount)||parseFloat(e.each)*(P>x?x-1:c?c==="y"?x/P:P:Math.max(P,x/P))||0)*(i==="edges"?-1:1),m.b=x<0?s-x:s,m.u=un(e.amount||e.each)||0,n=n&&x<0?gb(n):n}return x=(m[h]-m.min)/m.max||0,De(m.b+(n?n(x):x)*m.v)+m.u}},kf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=De(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(mr(n)?0:un(n))}},pg=function(t,e){var n=vn(t),i,s;return!n&&Qi(t)&&(i=n=t.radius||_i,t.values?(t=xi(t.values),(s=!mr(t[0]))&&(i*=i)):t=kf(t.increment)),Hr(e,n?ke(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=_i,u=0,d=t.length,h,f;d--;)s?(h=t[d].x-a,f=t[d].y-l,h=h*h+f*f):h=Math.abs(t[d]-a),h<c&&(c=h,u=d);return u=!i||c<=i?t[u]:o,s||u===o||mr(o)?u:u+un(o)}:kf(t))},mg=function(t,e,n,i){return Hr(vn(t)?!e:n===!0?!!(n=0):!i,function(){return vn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},rb=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},sb=function(t,e){return function(n){return t(parseFloat(n))+(e||un(n))}},ob=function(t,e,n){return _g(t,e,0,1,n)},gg=function(t,e,n){return Hr(n,function(i){return t[~~e(i)]})},ab=function r(t,e,n){var i=e-t;return vn(t)?gg(t,r(0,t.length),e):Hr(n,function(s){return(i+(s-t)%i)%i+t})},lb=function r(t,e,n){var i=e-t,s=i*2;return vn(t)?gg(t,r(0,t.length-1),e):Hr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},wo=function(t){return t.replace(GM,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(VM);return mg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},_g=function(t,e,n,i,s){var o=e-t,a=i-n;return Hr(s,function(l){return n+((l-t)/o*a||0)})},cb=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=rn(t),a={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(vn(t)&&!vn(e)){for(u=[],d=t.length,h=d-2,c=1;c<d;c++)u.push(r(t[c-1],t[c]));d--,s=function(p){p*=d;var x=Math.min(h,~~p);return u[x](p-x)},n=e}else i||(t=So(vn(t)?[]:{},t));if(!u){for(l in e)td.call(a,t,l,"get",e[l]);s=function(p){return sd(p,a)||(o?t.p:t)}}}return Hr(n,s)},Zm=function(t,e,n){var i=t.labels,s=_i,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},ii=function(t,e,n){var i=t.vars,s=i[e],o=Ie,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&kr.length&&hu(),a&&(Ie=a),u=l?s.apply(c,l):s.call(c),Ie=o,u},ba=function(t){return Vr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!cn),t.progress()<1&&ii(t,"onInterrupt"),t},yo,xg=[],vg=function(t){if(t)if(t=!t.name&&t.default||t,Hf()||t.headless){var e=t.name,n=ke(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Pa,render:sd,add:td,kill:Ab,modifier:wb,rawVars:0},o={targetTest:0,get:0,getSetter:Mu,aliases:{},register:0};if(To(),t!==i){if(Hn[e])return;si(i,si(fu(t,s),o)),So(i.prototype,So(s,fu(t,o))),Hn[i.prop=e]=i,t.targetTest&&(lu.push(i),Yf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}ng(e,i),t.register&&t.register(yn,i,In)}else xg.push(t)},be=255,Ta={aqua:[0,be,be],lime:[0,be,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,be],navy:[0,0,128],white:[be,be,be],olive:[128,128,0],yellow:[be,be,0],orange:[be,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[be,0,0],pink:[be,192,203],cyan:[0,be,be],transparent:[be,be,be,0]},Rf=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*be+.5|0},yg=function(t,e,n){var i=t?mr(t)?[t>>16,t>>8&be,t&be]:0:Ta.black,s,o,a,l,c,u,d,h,f,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Ta[t])i=Ta[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&be,i&be,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&be,t&be]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(Hm),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Rf(l+1/3,s,o),i[1]=Rf(l,s,o),i[2]=Rf(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(Wf),n&&i.length<4&&(i[3]=1),i}else i=t.match(Hm)||Ta.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/be,o=i[1]/be,a=i[2]/be,d=Math.max(s,o,a),h=Math.min(s,o,a),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(o-a)/f+(o<a?6:0):d===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Sg=function(t){var e=[],n=[],i=-1;return t.split(pr).forEach(function(s){var o=s.match(_s)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},Jm=function(t,e,n){var i="",s=(t+i).match(pr),o=e?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return t;if(s=s.map(function(h){return(h=yg(h,e,1))&&o+(e?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Sg(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(pr,"1").split(_s),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(pr),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},pr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Ta)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),ub=/hsl[a]?\(/,Qf=function(t){var e=t.join(" "),n;if(pr.lastIndex=0,pr.test(e))return n=ub.test(e),t[1]=Jm(t[1],n),t[0]=Jm(t[0],n,Sg(t[1])),!0},Ia,Wn=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,d,h,f,p=function x(m){var _=r()-i,v=m===!0,A,M,w,T;if((_>t||_<0)&&(n+=_-e),i+=_,w=i-n,A=w-o,(A>0||v)&&(T=++d.frame,h=w-d.time*1e3,d.time=w=w/1e3,o+=A+(A>=s?0:s-A),M=1),v||(l=c(x)),M)for(f=0;f<a.length;f++)a[f](w,h,T,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){tg&&(!Uf&&Hf()&&($i=Uf=window,qf=$i.document||{},ri.gsap=yn,($i.gsapVersions||($i.gsapVersions=[])).push(yn.version),eg(uu||$i.GreenSockGlobals||!$i.gsap&&$i||{}),xg.forEach(vg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},Ia=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ia=0,c=Pa},lagSmoothing:function(m,_){t=m||1/0,e=Math.min(_||33,t)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,_,v){var A=_?function(M,w,T,g){m(M,w,T,g),d.remove(A)}:m;return d.remove(m),a[v?"unshift":"push"](A),To(),A},remove:function(m,_){~(_=a.indexOf(m))&&a.splice(_,1)&&f>=_&&f--},_listeners:a},d})(),To=function(){return!Ia&&Wn.wake()},ae={},hb=/^[\d.\-M][\d.\-,\s]/,fb=/["']/g,db=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(fb,"").trim():+c,i=l.substr(a+1).trim();return e},pb=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},mb=function(t){var e=(t+"").split("("),n=ae[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[db(e[1])]:pb(t).split(",").map(sg)):ae._CE&&hb.test(t)?ae._CE("",t):n},gb=function(t){return function(e){return 1-t(1-e)}},ms=function(t,e){return t&&(ke(t)?t:ae[t]||mb(t))||e},vs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Pn(t,function(a){ae[a]=ri[a]=s,ae[o=a.toLowerCase()]=n;for(var l in s)ae[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ae[a+"."+l]=s[l]}),s},Mg=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Pf=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Nf*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*kM((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Mg(a);return s=Nf/s,l.config=function(c,u){return r(t,c,u)},l},If=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Mg(n);return i.config=function(s){return r(t,s)},i};Pn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;vs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ae.Linear.easeNone=ae.none=ae.Linear.easeIn;vs("Elastic",Pf("in"),Pf("out"),Pf());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};vs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);vs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});vs("Circ",function(r){return-(Qm(1-r*r)-1)});vs("Sine",function(r){return r===1?1:-zM(r*OM)+1});vs("Back",If("in"),If("out"),If());ae.SteppedEase=ae.steps=ri.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-xe;return function(a){return((i*Na(0,o,a)|0)+s)*n}}};Ca.ease=ae["quad.out"];Pn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Zf+=r+","+r+"Params,"});var jf=function(t,e){this.id=BM++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:$f,this.set=e?e.getSetter:Mu},La=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,bo(this,+e.duration,1,1),this.data=e.data,Ie&&(this._ctx=Ie,Ie.data.push(this)),Ia||Wn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,bo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(To(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Su(this,n),!s._dp||s.parent||lg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ki(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===xe||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),rg(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+qm(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+qm(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Mo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-xe?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?du(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-xe?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Na(-Math.abs(this._delay),a,s),i!==!1),yu(this),$M(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{To(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==xe,o;if(s)for(this._tTime-=xe,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+xe){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=De(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ki(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Xn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?du(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=qM);var i=cn;return cn=n,Kf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),cn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ym(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Ym(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(gi(this,n),Xn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Xn(i)),this._dur||(this._zTime=-xe),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-xe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-xe,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-xe)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=ke(n)?n:og,l=function(){var u=i.then;i.then=null,s&&s(),ke(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){ba(this)},r})();si(La.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-xe,_prom:0,_ps:!1,_rts:1});var xn=(function(r){Km(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Xn(n.sortChildren),Ne&&Ki(n.parent||Ne,dr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&cg(dr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Aa(0,arguments,this),this},e.from=function(i,s,o){return Aa(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Aa(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,wa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Xe(i,s,gi(this,o),1),this},e.call=function(i,s,o){return Ki(this,Xe.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Xe(i,o,gi(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,wa(o).immediateRender=Xn(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,d){return a.startAt=o,wa(a).immediateRender=Xn(a.immediateRender),this.staggerTo(i,s,a,l,c,u,d)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:De(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,p,x,m,_,v,A,M,w,T,g;if(this!==Ne&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,M=this._start,A=this._ts,_=!A,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(h=De(u%m),u===l?(x=this._repeat,h=c):(w=De(u/m),x=~~w,x&&x===w&&(h=c,x--),h>c&&(h=c)),w=Mo(this._tTime,m),!a&&this._tTime&&w!==x&&this._tTime-w*m-this._dur<=0&&(w=x),T&&x&1&&(h=c-h,g=1),x!==w&&!this._lock){var b=T&&w&1,P=b===(T&&x&1);if(x<w&&(b=!b),a=b?0:u%c?c:u,this._lock=1,this.render(a||(g?0:De(x*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&ii(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,w=x),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=tb(this,De(a),De(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!A,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!w&&(ii(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||h>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,o),h!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=-xe);break}}f=p}else{f=this._last;for(var E=i<0?i:h;f;){if(p=f._prev,(f._act||E<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(E-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(E-f._start)*f._ts,s,o||cn&&Kf(f)),h!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=E?-xe:xe);break}}f=p}}if(v&&!s&&(this.pause(),v.render(h>=a?0:-xe)._zTime=h>=a?1:-1,this._ts))return this._start=M,yu(this),this.render(i,s,o);this._onUpdate&&!s&&ii(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(M===this._start||Math.abs(A)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Vr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(ii(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(mr(s)||(s=gi(this,s,i)),!(i instanceof La)){if(vn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(rn(i))return this.addLabel(i,s);if(ke(i))i=Xe.delayedCall(0,i);else return this}return this!==i?Ki(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-_i);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Xe?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return rn(i)?this.removeLabel(i):ke(i)?this.killTweensOf(i):(i.parent===this&&vu(this,i),i===this._recent&&(this._recent=this._last),ps(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=De(Wn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=gi(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=Xe.delayedCall(0,s||Pa,o);return a.data="isPause",this._hasPause=1,Ki(this,a,gi(this,i))},e.removePause=function(i){var s=this._first;for(i=gi(this,i);s;)s._start===i&&s.data==="isPause"&&Vr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)zr!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=xi(i),l=this._first,c=mr(s),u;l;)l instanceof Xe?YM(l._targets,a)&&(c?(!zr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=gi(o,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,p=Xe.to(o,si({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||xe,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&bo(p,m,0,1).render(p._time,!0,!0),f=1}u&&u.apply(p,d||[])}},s));return h?p.render(0):p},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,si({startAt:{time:gi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Zm(this,gi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Zm(this,gi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+xe)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=De(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return ps(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ps(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=_i,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Ki(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=De(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;bo(o,o===Ne&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ne._ts&&(rg(Ne,du(i,Ne)),ig=Wn.frame),Wn.frame>=Wm){Wm+=qn.autoSleep||120;var s=Ne._first;if((!s||!s._ts)&&qn.autoSleep&&Wn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Wn.sleep()}}},t})(La);si(xn.prototype,{_lock:0,_hasPause:0,_forcing:0});var _b=function(t,e,n,i,s,o,a){var l=new In(this._pt,t,e,0,1,rd,null,s),c=0,u=0,d,h,f,p,x,m,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=wo(i)),o&&(v=[n,i],o(v,t,e),n=v[0],i=v[1]),h=n.match(Ef)||[];d=Ef.exec(i);)p=d[0],x=i.substring(c,d.index),f?f=(f+1)%5:x.substr(-5)==="rgba("&&(f=1),p!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:m,c:p.charAt(1)==="="?xs(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=Ef.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Xf.test(i)||_)&&(l.e=0),this._pt=l,l},td=function(t,e,n,i,s,o,a,l,c,u){ke(i)&&(i=i(s||0,t,o));var d=t[e],h=n!=="get"?n:ke(d)?c?t[e.indexOf("set")||!ke(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,f=ke(d)?c?Mb:Tg:id,p;if(rn(i)&&(~i.indexOf("random(")&&(i=wo(i)),i.charAt(1)==="="&&(p=xs(h,i)+(un(h)||0),(p||p===0)&&(i=p))),!u||h!==i||Gf)return!isNaN(h*i)&&i!==""?(p=new In(this._pt,t,e,+h||0,i-(h||0),typeof d=="boolean"?Tb:wg,0,f),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!d&&!(e in t)&&xu(e,i),_b.call(this,t,e,h,i,f,l||qn.stringFilter,c))},xb=function(t,e,n,i,s){if(ke(t)&&(t=Ea(t,s,e,n,i)),!Qi(t)||t.style&&t.nodeType||vn(t)||jm(t))return rn(t)?Ea(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Ea(t[a],s,e,n,i);return o},ed=function(t,e,n,i,s,o){var a,l,c,u;if(Hn[t]&&(a=new Hn[t]).init(s,a.rawVars?e[t]:xb(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new In(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==yo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},zr,Gf,nd=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,p=t._dur,x=t._startAt,m=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:m,A=t._overwrite==="auto"&&!Vf,M=t.timeline,w=i.easeReverse||d,T,g,b,P,E,U,D,L,B,H,q,O,J;if(M&&(!h||!s)&&(s="none"),t._ease=ms(s,Ca.ease),t._rEase=w&&(ms(w)||t._ease),t._from=!M&&!!i.runBackwards,t._from&&(t.ratio=1),!M||h&&!i.stagger){if(L=m[0]?Gr(m[0]).harness:0,O=L&&i[L.prop],T=fu(i,Yf),x&&(x._zTime<0&&x.progress(1),e<0&&u&&a&&!f?x.render(-1,!0):x.revert(u&&p?au:XM),x._lazy=0),o){if(Vr(t._startAt=Xe.set(m,si({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!x&&Xn(l),startAt:null,delay:0,onUpdate:c&&function(){return ii(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(cn||!a&&!f)&&t._startAt.revert(au),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&p&&!x){if(e&&(a=!1),b=si({overwrite:!1,data:"isFromStart",lazy:a&&!x&&Xn(l),immediateRender:a,stagger:0,parent:_},T),O&&(b[L.prop]=O),Vr(t._startAt=Xe.set(m,b)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(cn?t._startAt.revert(au):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,xe,xe);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&Xn(l)||l&&!p,g=0;g<m.length;g++){if(E=m[g],D=E._gsap||Jf(m)[g]._gsap,t._ptLookup[g]=H={},Ff[D.id]&&kr.length&&hu(),q=v===m?g:v.indexOf(E),L&&(B=new L).init(E,O||T,t,q,v)!==!1&&(t._pt=P=new In(t._pt,E,B.name,0,1,B.render,B,0,B.priority),B._props.forEach(function(z){H[z]=P}),B.priority&&(U=1)),!L||O)for(b in T)Hn[b]&&(B=ed(b,T,t,q,E,v))?B.priority&&(U=1):H[b]=P=td.call(t,E,b,"get",T[b],q,v,0,i.stringFilter);t._op&&t._op[g]&&t.kill(E,t._op[g]),A&&t._pt&&(zr=t,Ne.killTweensOf(E,H,t.globalTime(e)),J=!t.parent,zr=0),t._pt&&l&&(Ff[D.id]=1)}U&&od(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!J,h&&e<=0&&M.render(_i,!0,!0)},vb=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,h,f;if(!c)for(c=t._ptCache[e]=[],h=t._ptLookup,f=t._targets.length;f--;){if(u=h[f][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Gf=1,t.vars[e]="+=0",nd(t,a),Gf=0,l?Ra(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=Ge(n)+un(d.e)),d.b&&(d.b=u.s+un(d.b))},yb=function(t,e){var n=t[0]?Gr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=So({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},Sb=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(vn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Ea=function(t,e,n,i,s){return ke(t)?t.call(e,n,i,s):rn(t)&&~t.indexOf("random(")?wo(t):t},mu=Zf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",bg={};Pn(mu+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return bg[r]=1});mu=mu.split(",");var Xe=(function(r){Km(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:wa(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,p=l.keyframes,x=l.defaults,m=l.scrollTrigger,_=i.parent||Ne,v=(vn(n)||jm(n)?mr(n[0]):"length"in i)?[n]:xi(n),A,M,w,T,g,b,P,E;if(a._targets=v.length?Jf(v):Ra("GSAP target "+n+" not found. https://gsap.com",!qn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||h||ou(c)||ou(u)){i=a.vars;var U=i.easeReverse||i.yoyoEase;if(A=a.timeline=new xn({data:"nested",defaults:x||{},targets:_&&_.data==="nested"?_.vars.targets:v}),A.kill(),A.parent=A._dp=dr(a),A._start=0,h||ou(c)||ou(u)){if(T=v.length,P=h&&dg(h),Qi(h))for(g in h)~mu.indexOf(g)&&(E||(E={}),E[g]=h[g]);for(M=0;M<T;M++)w=fu(i,bg),w.stagger=0,U&&(w.easeReverse=U),E&&So(w,E),b=v[M],w.duration=+Ea(c,dr(a),M,b,v),w.delay=(+Ea(u,dr(a),M,b,v)||0)-a._delay,!h&&T===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),A.to(b,w,P?P(M,b,v):0),A._ease=ae.none;A.duration()?c=u=0:a.timeline=0}else if(p){wa(si(A.vars.defaults,{ease:"none"})),A._ease=ms(p.ease||i.ease||"none");var D=0,L,B,H;if(vn(p))p.forEach(function(q){return A.to(v,q,">")}),A.duration();else{w={};for(g in p)g==="ease"||g==="easeEach"||Sb(g,p[g],w,p.easeEach);for(g in w)for(L=w[g].sort(function(q,O){return q.t-O.t}),D=0,M=0;M<L.length;M++)B=L[M],H={ease:B.e,duration:(B.t-(M?L[M-1].t:0))/100*c},H[g]=B.v,A.to(v,H,D),D+=H.duration;A.duration()<c&&A.to({},{duration:c-A.duration()})}}c||a.duration(c=A.duration())}else a.timeline=0;return f===!0&&!Vf&&(zr=dr(a),Ne.killTweensOf(v),zr=0),Ki(_,dr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!p&&a._start===De(_._time)&&Xn(d)&&KM(dr(a))&&_.data!=="nested")&&(a._tTime=-xe,a.render(Math.max(0,-u)||0)),m&&cg(dr(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-xe&&!u?l:i<xe?0:i,h,f,p,x,m,_,v,A;if(!c)jM(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,A=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+i,s,o);if(h=De(d%x),d===l?(p=this._repeat,h=c):(m=De(d/x),p=~~m,p&&p===m?(h=c,p--):h>c&&(h=c)),_=this._yoyo&&p&1,_&&(h=c-h),m=Mo(this._tTime,x),h===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&h!==x&&this._initted&&(this._lock=o=1,this.render(De(x*p),!0).invalidate()._lock=0)}if(!this._initted){if(ug(this,u?i:h,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var M=h<a;if(M!==this._inv){var w=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(M?-1:1)/w:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!m&&(ii(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;A&&A.render(i<0?i:A._dur*A._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Of(this,i,s,o),ii(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&ii(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Of(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Vr(this,1),!s&&!(u&&!a)&&(d||a||_)&&(ii(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){Ia||Wn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||nd(this,c),u=this._ease(c/this._dur),vb(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Su(this,0),this.parent||ag(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ba(this):this.scrollTrigger&&this.scrollTrigger.kill(!!cn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,zr&&zr.vars.overwrite!==!0)._first||ba(this),this.parent&&o!==this.timeline.totalDuration()&&bo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?xi(i):a,c=this._ptLookup,u=this._pt,d,h,f,p,x,m,_;if((!s||s==="all")&&JM(a,l))return s==="all"&&(this._pt=0),ba(this);for(d=this._op=this._op||[],s!=="all"&&(rn(s)&&(x={},Pn(s,function(v){return x[v]=1}),s=x),s=yb(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){h=c[_],s==="all"?(d[_]=s,p=h,f={}):(f=d[_]=d[_]||{},p=s);for(x in p)m=h&&h[x],m&&((!("kill"in m.d)||m.d.kill(x)===!0)&&vu(this,m,"_pt"),delete h[x]),f!=="all"&&(f[x]=1)}return this._initted&&!this._pt&&u&&ba(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Aa(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Aa(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Ne.killTweensOf(i,s,o)},t})(La);si(Xe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Pn("staggerTo,staggerFrom,staggerFromTo",function(r){Xe[r]=function(){var t=new xn,e=Bf.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var id=function(t,e,n){return t[e]=n},Tg=function(t,e,n){return t[e](n)},Mb=function(t,e,n,i){return t[e](i.fp,n)},bb=function(t,e,n){return t.setAttribute(e,n)},Mu=function(t,e){return ke(t[e])?Tg:_u(t[e])&&t.setAttribute?bb:id},wg=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Tb=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},rd=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},sd=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},wb=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},Ab=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?vu(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Eb=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},od=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},In=(function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||wg,this.d=l||this,this.set=c||id,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Eb,this.m=n,this.mt=s,this.tween=i},r})();Pn(Zf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Yf[r]=1});ri.TweenMax=ri.TweenLite=Xe;ri.TimelineLite=ri.TimelineMax=xn;Ne=new xn({sortChildren:!1,defaults:Ca,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});qn.stringFilter=Qf;var gs=[],cu={},Cb=[],$m=0,Rb=0,Lf=function(t){return(cu[t]||Cb).map(function(e){return e()})},Da=function(){var t=Date.now(),e=[];t-$m>2&&(Lf("matchMediaInit"),gs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=$i.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Lf("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),$m=t,Lf("matchMedia"))},Ag=(function(){function r(e,n){this.selector=n&&zf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Rb++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){ke(n)&&(s=i,i=n,n=ke);var o=this,a=function(){var c=Ie,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=zf(s)),Ie=o,d=i.apply(o,arguments),ke(d)&&o._r.push(d),Ie=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===ke?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ie;Ie=null,n(this),Ie=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Xe&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof xn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Xe)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=gs.length;o--;)gs[o].id===this.id&&gs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Da):a.removeEventListener("change",Da)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),Pb=(function(){function r(e){this.contexts=[],this.scope=e,Ie&&Ie.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Qi(n)||(n={matches:n});var o=new Ag(0,s||this.scope),a=o.conditions={},l,c,u;Ie&&!o.selector&&(o.selector=Ie.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=$i.matchMedia(n[c]),l&&(gs.indexOf(o)<0&&gs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Da):l.addEventListener("change",Da),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),gu={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return vg(i)})},timeline:function(t){return new xn(t)},getTweensOf:function(t,e){return Ne.getTweensOf(t,e)},getProperty:function(t,e,n,i){rn(t)&&(t=xi(t)[0]);var s=Gr(t||{}).get,o=n?og:sg;return n==="native"&&(n=""),t&&(e?o((Hn[e]&&Hn[e].get||s)(t,e,n,i)):function(a,l,c){return o((Hn[a]&&Hn[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=xi(t),t.length>1){var i=t.map(function(u){return yn.quickSetter(u,e,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}t=t[0]||{};var o=Hn[e],a=Gr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var d=new o;yo._pt=0,d.init(t,n?u+n:u,yo,0,[t]),d.render(1,d),yo._pt&&sd(1,yo)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=yn.to(t,si((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return Ne.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=ms(t.ease,Ca.ease)),Xm(Ca,t||{})},config:function(t){return Xm(qn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Hn[a]&&!ri[a]&&Ra(e+" effect requires "+a+" plugin.")}),Cf[e]=function(a,l,c){return n(xi(a),si(l||{},s),c)},o&&(xn.prototype[e]=function(a,l,c){return this.add(Cf[e](a,Qi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ae[t]=ms(e)},parseEase:function(t,e){return arguments.length?ms(t,e):ae},getById:function(t){return Ne.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new xn(t),i,s;for(n.smoothChildTiming=Xn(t.smoothChildTiming),Ne.remove(n),n._dp=0,n._time=n._tTime=Ne._time,i=Ne._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Xe&&i.vars.onComplete===i._targets[0]))&&Ki(n,i,i._start-i._delay),i=s;return Ki(Ne,n,0),n},context:function(t,e){return t?new Ag(t,e):Ie},matchMedia:function(t){return new Pb(t)},matchMediaRefresh:function(){return gs.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Da()},addEventListener:function(t,e){var n=cu[t]||(cu[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=cu[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:ab,wrapYoyo:lb,distribute:dg,random:mg,snap:pg,normalize:ob,getUnit:un,clamp:nb,splitColor:yg,toArray:xi,selector:zf,mapRange:_g,pipe:rb,unitize:sb,interpolate:cb,shuffle:fg},install:eg,effects:Cf,ticker:Wn,updateRoot:xn.updateRoot,plugins:Hn,globalTimeline:Ne,core:{PropTween:In,globals:ng,Tween:Xe,Timeline:xn,Animation:La,getCache:Gr,_removeLinkedListItem:vu,reverting:function(){return cn},context:function(t){return t&&Ie&&(Ie.data.push(t),t._ctx=Ie),Ie},suppressOverwrites:function(t){return Vf=t}}};Pn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return gu[r]=Xe[r]});Wn.add(xn.updateRoot);yo=gu.to({},{duration:0});var Ib=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Lb=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Ib(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},Df=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(rn(s)&&(l={},Pn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}Lb(a,s)}}}},yn=gu.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)cn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Df("roundProps",kf),Df("modifiers"),Df("snap",pg))||gu;Xe.version=xn.version=yn.version="3.15.1";tg=1;Hf()&&To();var Db=ae.Power0,Nb=ae.Power1,Ub=ae.Power2,Fb=ae.Power3,Ob=ae.Power4,Bb=ae.Linear,zb=ae.Quad,kb=ae.Cubic,Gb=ae.Quart,Vb=ae.Quint,Hb=ae.Strong,Wb=ae.Elastic,Xb=ae.Back,qb=ae.SteppedEase,Yb=ae.Bounce,Zb=ae.Sine,Jb=ae.Expo,$b=ae.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Eg,Wr,Eo,fd,bs,Kb,Cg,dd,Qb=function(){return typeof window<"u"},_r={},Ms=180/Math.PI,Co=Math.PI/180,Ao=Math.atan2,Rg=1e8,pd=/([A-Z])/g,jb=/(left|right|width|margin|padding|x)/i,tT=/[\s,\(]\S/,ji={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ld=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},eT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},nT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},iT=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},rT=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Og=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Bg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},sT=function(t,e,n){return t.style[e]=n},oT=function(t,e,n){return t.style.setProperty(e,n)},aT=function(t,e,n){return t._gsap[e]=n},lT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},cT=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},uT=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Ue="transform",Yn=Ue+"Origin",hT=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in _r&&s){if(this.tfm=this.tfm||{},t!=="transform")t=ji[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=gr(i,a)}):this.tfm[t]=o.x?o[t]:gr(i,t),t===Yn&&(this.tfm.zOrigin=o.zOrigin);else return ji.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(Ue)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Yn,e,"")),t=Ue}(s||e)&&this.props.push(t,e,s[t])},zg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},fT=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(pd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=dd(),(!s||!s.isStart)&&!n[Ue]&&(zg(n),i.zOrigin&&n[Yn]&&(n[Yn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},kg=function(t,e){var n={target:t,props:[],revert:fT,save:hT};return t._gsap||yn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Gg,cd=function(t,e){var n=Wr.createElementNS?Wr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Wr.createElement(t);return n&&n.style?n:Wr.createElement(t)},oi=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(pd,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,Ro(e)||e,1)||""},Pg="O,Moz,ms,Ms,Webkit".split(","),Ro=function(t,e,n){var i=e||bs,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Pg[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Pg[o]:"")+t},ud=function(){Qb()&&window.document&&(Eg=window,Wr=Eg.document,Eo=Wr.documentElement,bs=cd("div")||{style:{}},Kb=cd("div"),Ue=Ro(Ue),Yn=Ue+"Origin",bs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Gg=!!Ro("perspective"),dd=yn.core.reverting,fd=1)},Ig=function(t){var e=t.ownerSVGElement,n=cd("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Eo.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Eo.removeChild(n),s},Lg=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Vg=function(t){var e,n;try{e=t.getBBox()}catch{e=Ig(t),n=1}return e&&(e.width||e.height)||n||(e=Ig(t)),e&&!e.width&&!e.x&&!e.y?{x:+Lg(t,["x","cx","x1"])||0,y:+Lg(t,["y","cy","y1"])||0,width:0,height:0}:e},Hg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Vg(t))},qr=function(t,e){if(e){var n=t.style,i;e in _r&&e!==Yn&&(e=Ue),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(pd,"-$1").toLowerCase())):n.removeAttribute(e)}},Xr=function(t,e,n,i,s,o){var a=new In(t._pt,e,n,0,1,o?Bg:Og);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},Dg={deg:1,rad:1,turn:1},dT={grid:1,flex:1},Yr=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=bs.style,l=jb.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",p,x,m,_;if(i===o||!s||Dg[i]||Dg[o])return s;if(o!=="px"&&!h&&(s=r(t,e,n,"px")),_=t.getCTM&&Hg(t),(f||o==="%")&&(_r[e]||~e.indexOf("adius")))return p=_?t.getBBox()[l?"width":"height"]:t[u],Ge(f?s/p*d:s/100*p);if(a[l?"width":"height"]=d+(h?o:i),x=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(x=(t.ownerSVGElement||{}).parentNode),(!x||x===Wr||!x.appendChild)&&(x=Wr.body),m=x._gsap,m&&f&&m.width&&l&&m.time===Wn.time&&!m.uncache)return Ge(s/m.width*d);if(f&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=d+i,p=t[u],v?t.style[e]=v:qr(t,e)}else(f||o==="%")&&!dT[oi(x,"display")]&&(a.position=oi(t,"position")),x===t&&(a.position="static"),x.appendChild(bs),p=bs[u],x.removeChild(bs),a.position="absolute";return l&&f&&(m=Gr(x),m.time=Wn.time,m.width=x[u]),Ge(h?p*s/d:p&&s?d/p*s:0)},gr=function(t,e,n,i){var s;return fd||ud(),e in ji&&e!=="transform"&&(e=ji[e],~e.indexOf(",")&&(e=e.split(",")[0])),_r[e]&&e!=="transform"?(s=Oa(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Tu(oi(t,Yn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=bu[e]&&bu[e](t,e,n)||oi(t,e)||$f(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Yr(t,e,s,n)+n:s},pT=function(t,e,n,i){if(!n||n==="none"){var s=Ro(e,t,1),o=s&&oi(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=oi(t,"borderTopColor"))}var a=new In(this._pt,t.style,e,0,1,rd),l=0,c=0,u,d,h,f,p,x,m,_,v,A,M,w;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=oi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=t.style[e],t.style[e]=i,i=oi(t,e)||i,x?t.style[e]=x:qr(t,e)),u=[n,i],Qf(u),n=u[0],i=u[1],h=n.match(_s)||[],w=i.match(_s)||[],w.length){for(;d=_s.exec(i);)m=d[0],v=i.substring(l,d.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(x=h[c++]||"")&&(f=parseFloat(x)||0,M=x.substr((f+"").length),m.charAt(1)==="="&&(m=xs(f,m)+M),_=parseFloat(m),A=m.substr((_+"").length),l=_s.lastIndex-A.length,A||(A=A||qn.units[e]||M,l===i.length&&(i+=A,a.e+=A)),M!==A&&(f=Yr(t,e,x,A)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:_-f,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Bg:Og;return Xf.test(i)&&(a.e=0),this._pt=a,a},Ng={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},mT=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Ng[n]||n,e[1]=Ng[i]||i,e.join(" ")},gT=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],_r[a]&&(l=1,a=a==="transformOrigin"?Yn:Ue),qr(n,a);l&&(qr(n,Ue),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Oa(n,1),o.uncache=1,zg(i)))}},bu={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new In(t._pt,e,n,0,0,gT);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Fa=[1,0,0,1,0,0],Wg={},Xg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Ug=function(t){var e=oi(t,Ue);return Xg(e)?Fa:e.substr(7).match(Wf).map(Ge)},md=function(t,e){var n=t._gsap||Gr(t),i=t.style,s=Ug(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Fa:s):(s===Fa&&!t.offsetParent&&t!==Eo&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Eo.appendChild(t)),s=Ug(t),l?i.display=l:qr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Eo.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},hd=function(t,e,n,i,s,o){var a=t._gsap,l=s||md(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,h=a.yOffset||0,f=l[0],p=l[1],x=l[2],m=l[3],_=l[4],v=l[5],A=e.split(" "),M=parseFloat(A[0])||0,w=parseFloat(A[1])||0,T,g,b,P;n?l!==Fa&&(g=f*m-p*x)&&(b=M*(m/g)+w*(-x/g)+(x*v-m*_)/g,P=M*(-p/g)+w*(f/g)-(f*v-p*_)/g,M=b,w=P):(T=Vg(t),M=T.x+(~A[0].indexOf("%")?M/100*T.width:M),w=T.y+(~(A[1]||A[0]).indexOf("%")?w/100*T.height:w)),i||i!==!1&&a.smooth?(_=M-c,v=w-u,a.xOffset=d+(_*f+v*x)-_,a.yOffset=h+(_*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=w,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[Yn]="0px 0px",o&&(Xr(o,a,"xOrigin",c,M),Xr(o,a,"yOrigin",u,w),Xr(o,a,"xOffset",d,a.xOffset),Xr(o,a,"yOffset",h,a.yOffset)),t.setAttribute("data-svg-origin",M+" "+w)},Oa=function(t,e){var n=t._gsap||new jf(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=oi(t,Yn)||"0",u,d,h,f,p,x,m,_,v,A,M,w,T,g,b,P,E,U,D,L,B,H,q,O,J,z,C,nt,ot,At,k,rt;return u=d=h=x=m=_=v=A=M=0,f=p=1,n.svg=!!(t.getCTM&&Hg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ue]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ue]!=="none"?l[Ue]:"")),i.scale=i.rotate=i.translate="none"),g=md(t,n.svg),n.svg&&(n.uncache?(J=t.getBBox(),c=n.xOrigin-J.x+"px "+(n.yOrigin-J.y)+"px",O=""):O=!e&&t.getAttribute("data-svg-origin"),hd(t,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,g)),w=n.xOrigin||0,T=n.yOrigin||0,g!==Fa&&(U=g[0],D=g[1],L=g[2],B=g[3],u=H=g[4],d=q=g[5],g.length===6?(f=Math.sqrt(U*U+D*D),p=Math.sqrt(B*B+L*L),x=U||D?Ao(D,U)*Ms:0,v=L||B?Ao(L,B)*Ms+x:0,v&&(p*=Math.abs(Math.cos(v*Co))),n.svg&&(u-=w-(w*U+T*L),d-=T-(w*D+T*B))):(rt=g[6],At=g[7],C=g[8],nt=g[9],ot=g[10],k=g[11],u=g[12],d=g[13],h=g[14],b=Ao(rt,ot),m=b*Ms,b&&(P=Math.cos(-b),E=Math.sin(-b),O=H*P+C*E,J=q*P+nt*E,z=rt*P+ot*E,C=H*-E+C*P,nt=q*-E+nt*P,ot=rt*-E+ot*P,k=At*-E+k*P,H=O,q=J,rt=z),b=Ao(-L,ot),_=b*Ms,b&&(P=Math.cos(-b),E=Math.sin(-b),O=U*P-C*E,J=D*P-nt*E,z=L*P-ot*E,k=B*E+k*P,U=O,D=J,L=z),b=Ao(D,U),x=b*Ms,b&&(P=Math.cos(b),E=Math.sin(b),O=U*P+D*E,J=H*P+q*E,D=D*P-U*E,q=q*P-H*E,U=O,H=J),m&&Math.abs(m)+Math.abs(x)>359.9&&(m=x=0,_=180-_),f=Ge(Math.sqrt(U*U+D*D+L*L)),p=Ge(Math.sqrt(q*q+rt*rt)),b=Ao(H,q),v=Math.abs(b)>2e-4?b*Ms:0,M=k?1/(k<0?-k:k):0),n.svg&&(O=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Xg(oi(t,Ue)),O&&t.setAttribute("transform",O))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(f*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Ge(f),n.scaleY=Ge(p),n.rotation=Ge(x)+a,n.rotationX=Ge(m)+a,n.rotationY=Ge(_)+a,n.skewX=v+a,n.skewY=A+a,n.transformPerspective=M+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Yn]=Tu(c)),n.xOffset=n.yOffset=0,n.force3D=qn.force3D,n.renderTransform=n.svg?xT:Gg?qg:_T,n.uncache=0,n},Tu=function(t){return(t=t.split(" "))[0]+" "+t[1]},ad=function(t,e,n){var i=un(e);return Ge(parseFloat(e)+parseFloat(Yr(t,"x",n+"px",i)))+i},_T=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,qg(t,e)},ys="0deg",Ua="0px",Ss=") ",qg=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,p=n.scaleX,x=n.scaleY,m=n.transformPerspective,_=n.force3D,v=n.target,A=n.zOrigin,M="",w=_==="auto"&&t&&t!==1||_===!0;if(A&&(d!==ys||u!==ys)){var T=parseFloat(u)*Co,g=Math.sin(T),b=Math.cos(T),P;T=parseFloat(d)*Co,P=Math.cos(T),o=ad(v,o,g*P*-A),a=ad(v,a,-Math.sin(T)*-A),l=ad(v,l,b*P*-A+A)}m!==Ua&&(M+="perspective("+m+Ss),(i||s)&&(M+="translate("+i+"%, "+s+"%) "),(w||o!==Ua||a!==Ua||l!==Ua)&&(M+=l!==Ua||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ss),c!==ys&&(M+="rotate("+c+Ss),u!==ys&&(M+="rotateY("+u+Ss),d!==ys&&(M+="rotateX("+d+Ss),(h!==ys||f!==ys)&&(M+="skew("+h+", "+f+Ss),(p!==1||x!==1)&&(M+="scale("+p+", "+x+Ss),v.style[Ue]=M||"translate(0, 0)"},xT=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,p=n.xOrigin,x=n.yOrigin,m=n.xOffset,_=n.yOffset,v=n.forceCSS,A=parseFloat(o),M=parseFloat(a),w,T,g,b,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Co,c*=Co,w=Math.cos(l)*d,T=Math.sin(l)*d,g=Math.sin(l-c)*-h,b=Math.cos(l-c)*h,c&&(u*=Co,P=Math.tan(c-u),P=Math.sqrt(1+P*P),g*=P,b*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),w*=P,T*=P)),w=Ge(w),T=Ge(T),g=Ge(g),b=Ge(b)):(w=d,b=h,T=g=0),(A&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(A=Yr(f,"x",o,"px"),M=Yr(f,"y",a,"px")),(p||x||m||_)&&(A=Ge(A+p-(p*w+x*g)+m),M=Ge(M+x-(p*T+x*b)+_)),(i||s)&&(P=f.getBBox(),A=Ge(A+i/100*P.width),M=Ge(M+s/100*P.height)),P="matrix("+w+","+T+","+g+","+b+","+A+","+M+")",f.setAttribute("transform",P),v&&(f.style[Ue]=P)},vT=function(t,e,n,i,s){var o=360,a=rn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ms:1),c=l-i,u=i+c+"deg",d,h;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Rg)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Rg)%o-~~(c/o)*o)),t._pt=h=new In(t._pt,e,n,i,c,eT),h.e=u,h.u="deg",t._props.push(n),h},Fg=function(t,e){for(var n in e)t[n]=e[n];return t},yT=function(t,e,n){var i=Fg({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,h,f,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ue]=e,a=Oa(n,1),qr(n,Ue),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ue],o[Ue]=e,a=Oa(n,1),o[Ue]=c);for(l in _r)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=un(c),p=un(u),d=f!==p?Yr(n,l,c,p):parseFloat(c),h=parseFloat(u),t._pt=new In(t._pt,a,l,d,h-d,ld),t._pt.u=p||0,t._props.push(l));Fg(a,i)};Pn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});bu[t>1?"border"+r:r]=function(a,l,c,u,d){var h,f;if(arguments.length<4)return h=o.map(function(p){return gr(a,p,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},o.forEach(function(p,x){return f[p]=h[x]=h[x]||h[(x-1)/2|0]}),a.init(l,f,d)}});var gd={name:"css",register:ud,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,d,h,f,p,x,m,_,v,A,M,w,T,g,b,P;fd||ud(),this.styles=this.styles||kg(t),b=this.styles.props,this.tween=n;for(x in e)if(x!=="autoRound"&&(u=e[x],!(Hn[x]&&ed(x,e,n,i,t,s)))){if(f=typeof u,p=bu[x],f==="function"&&(u=u.call(n,i,t,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=wo(u)),p)p(this,t,x,u,n)&&(g=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(x)+"").trim(),u+="",pr.lastIndex=0,pr.test(c)||(m=un(c),_=un(u),_?m!==_&&(c=Yr(t,x,c,_)+_):m&&(u+=m)),this.add(a,"setProperty",c,u,i,s,0,0,x),o.push(x),b.push(x,0,a[x]);else if(f!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,i,t,s):l[x],rn(c)&&~c.indexOf("random(")&&(c=wo(c)),un(c+"")||c==="auto"||(c+=qn.units[x]||un(gr(t,x))||""),(c+"").charAt(1)==="="&&(c=gr(t,x))):c=gr(t,x),h=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),x in ji&&(x==="autoAlpha"&&(h===1&&gr(t,"visibility")==="hidden"&&d&&(h=0),b.push("visibility",0,a.visibility),Xr(this,a,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),x!=="scale"&&x!=="transform"&&(x=ji[x],~x.indexOf(",")&&(x=x.split(",")[0]))),A=x in _r,A){if(this.styles.save(x),P=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=oi(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var E=t.style.perspective;t.style.perspective=u,u=oi(t,"perspective"),E?t.style.perspective=E:qr(t,"perspective")}d=parseFloat(u)}if(M||(w=t._gsap,w.renderTransform&&!e.parseTransform||Oa(t,e.parseTransform),T=e.smoothOrigin!==!1&&w.smooth,M=this._pt=new In(this._pt,a,Ue,0,1,w.renderTransform,w,0,-1),M.dep=1),x==="scale")this._pt=new In(this._pt,w,"scaleY",w.scaleY,(v?xs(w.scaleY,v+d):d)-w.scaleY||0,ld),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){b.push(Yn,0,a[Yn]),u=mT(u),w.svg?hd(t,u,0,T,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==w.zOrigin&&Xr(this,w,"zOrigin",w.zOrigin,_),Xr(this,a,x,Tu(c),Tu(u)));continue}else if(x==="svgOrigin"){hd(t,u,1,T,0,this);continue}else if(x in Wg){vT(this,w,x,h,v?xs(h,v+u):u);continue}else if(x==="smoothOrigin"){Xr(this,w,"smooth",w.smooth,u);continue}else if(x==="force3D"){w[x]=u;continue}else if(x==="transform"){yT(this,u,t);continue}}else x in a||(x=Ro(x)||x);if(A||(d||d===0)&&(h||h===0)&&!tT.test(u)&&x in a)m=(c+"").substr((h+"").length),d||(d=0),_=un(u)||(x in qn.units?qn.units[x]:m),m!==_&&(h=Yr(t,x,c,_)),this._pt=new In(this._pt,A?w:a,x,h,(v?xs(h,v+d):d)-h,!A&&(_==="px"||x==="zIndex")&&e.autoRound!==!1?rT:ld),this._pt.u=_||0,A&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=iT):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=nT);else if(x in a)pT.call(this,t,x,c,v?v+u:u);else if(x in t)this.add(t,x,c||t[x],v?v+u:u,i,s);else if(x!=="parseTransform"){xu(x,u);continue}A||(x in a?b.push(x,0,a[x]):typeof t[x]=="function"?b.push(x,2,t[x]()):b.push(x,1,c||t[x])),o.push(x)}}g&&od(this)},render:function(t,e){if(e.tween._time||!dd())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:gr,aliases:ji,getSetter:function(t,e,n){var i=ji[e];return i&&i.indexOf(",")<0&&(e=i),e in _r&&e!==Yn&&(t._gsap.x||gr(t,"x"))?n&&Cg===n?e==="scale"?lT:aT:(Cg=n||{})&&(e==="scale"?cT:uT):t.style&&!_u(t.style[e])?sT:~e.indexOf("-")?oT:Mu(t,e)},core:{_removeProperty:qr,_getMatrix:md}};yn.utils.checkPrefix=Ro;yn.core.getStyleSaver=kg;(function(r,t,e,n){var i=Pn(r+","+t+","+e,function(s){_r[s]=1});Pn(t,function(s){qn.units[s]="deg",Wg[s]=1}),ji[i[13]]=r+","+t,Pn(n,function(s){var o=s.split(":");ji[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Pn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){qn.units[r]="px"});yn.registerPlugin(gd);var vi=yn.registerPlugin(gd)||yn,CE=vi.core.Tween;function Yg(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function ST(r,t,e){return t&&Yg(r.prototype,t),e&&Yg(r,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var hn,Eu,MT,Zn,Zr,Jr,Io,Jg,Ts,Lo,$g,xr,Ui,Kg,Qg=function(){return hn||typeof window<"u"&&(hn=window.gsap)&&hn.registerPlugin&&hn},jg=1,Po=[],Yt=[],Fi=[],za=Date.now,_d=function(t,e){return e},bT=function(){var t=Lo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,Yt),i.push.apply(i,Fi),Yt=n,Fi=i,_d=function(o,a){return e[o](a)}},yr=function(t,e){return~Fi.indexOf(t)&&Fi[Fi.indexOf(t)+1][e]},ka=function(t){return!!~$g.indexOf(t)},Dn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Ln=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},wu="scrollLeft",Au="scrollTop",xd=function(){return xr&&xr.isPressed||Yt.cache++},Cu=function(t,e){var n=function i(s){if(s||s===0){jg&&Zn.history.scrollRestoration!=="manual"&&(Zn.history.scrollRestoration="manual");var o=xr&&xr.isPressed;s=i.v=Math.round(s)||(xr&&xr.iOS?1:0),t(s),i.cacheID=Yt.cache,o&&_d("ss",s)}else(e||Yt.cache!==i.cacheID||_d("ref"))&&(i.cacheID=Yt.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Sn={s:wu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Cu(function(r){return arguments.length?Zn.scrollTo(r,Je.sc()):Zn.pageXOffset||Zr[wu]||Jr[wu]||Io[wu]||0})},Je={s:Au,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Sn,sc:Cu(function(r){return arguments.length?Zn.scrollTo(Sn.sc(),r):Zn.pageYOffset||Zr[Au]||Jr[Au]||Io[Au]||0})},Nn=function(t,e){return(e&&e._ctx&&e._ctx.selector||hn.utils.toArray)(t)[0]||(typeof t=="string"&&hn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},TT=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},vr=function(t,e){var n=e.s,i=e.sc;ka(t)&&(t=Zr.scrollingElement||Jr);var s=Yt.indexOf(t),o=i===Je.sc?1:2;!~s&&(s=Yt.push(t)-1),Yt[s+o]||Dn(t,"scroll",xd);var a=Yt[s+o],l=a||(Yt[s+o]=Cu(yr(t,n),!0)||(ka(t)?i:Cu(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=hn.getProperty(t,"scrollBehavior")==="smooth"),l},Ru=function(t,e,n){var i=t,s=t,o=za(),a=o,l=e||50,c=Math.max(500,l*3),u=function(p,x){var m=za();x||m-o>l?(s=i,i=p,a=o,o=m):n?i+=p:i=s+(p-s)/(m-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},h=function(p){var x=a,m=s,_=za();return(p||p===0)&&p!==i&&u(p),o===a||_-a>c?0:(i+(n?m:-m))/((n?_:o)-x)*1e3};return{update:u,reset:d,getVelocity:h}},Ba=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Zg=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},t_=function(){Lo=hn.core.globals().ScrollTrigger,Lo&&Lo.core&&bT()},e_=function(t){return hn=t||Qg(),!Eu&&hn&&typeof document<"u"&&document.body&&(Zn=window,Zr=document,Jr=Zr.documentElement,Io=Zr.body,$g=[Zn,Zr,Jr,Io],MT=hn.utils.clamp,Kg=hn.core.context||function(){},Ts="onpointerenter"in Io?"pointer":"mouse",Jg=Ve.isTouch=Zn.matchMedia&&Zn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Zn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ui=Ve.eventTypes=("ontouchstart"in Jr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Jr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return jg=0},500),Eu=1),Lo||t_(),Eu};Sn.op=Je;Yt.cache=0;var Ve=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Eu||e_(hn)||console.warn("Please gsap.registerPlugin(Observer)"),Lo||t_();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,p=n.wheelSpeed,x=n.event,m=n.onDragStart,_=n.onDragEnd,v=n.onDrag,A=n.onPress,M=n.onRelease,w=n.onRight,T=n.onLeft,g=n.onUp,b=n.onDown,P=n.onChangeX,E=n.onChangeY,U=n.onChange,D=n.onToggleX,L=n.onToggleY,B=n.onHover,H=n.onHoverEnd,q=n.onMove,O=n.ignoreCheck,J=n.isNormalizer,z=n.onGestureStart,C=n.onGestureEnd,nt=n.onWheel,ot=n.onEnable,At=n.onDisable,k=n.onClick,rt=n.scrollSpeed,_t=n.capture,vt=n.allowClicks,ft=n.lockAxis,It=n.onLockAxis;this.target=a=Nn(a)||Jr,this.vars=n,f&&(f=hn.utils.toArray(f)),i=i||1e-9,s=s||0,p=p||1,rt=rt||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Zn.getComputedStyle(Io).lineHeight)||22);var he,Et,Gt,Lt,Dt,ne,ie,$=this,Kt=0,He=0,Te=n.passive||!u&&n.passive!==!1,re=vr(a,Sn),Fe=vr(a,Je),We=re(),F=Fe(),fe=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ui[0]==="pointerdown",le=ka(a),Ht=a.ownerDocument||Zr,pt=[0,0,0],ue=[0,0,0],Ut=0,Ot=function(){return Ut=za()},R=function(ht,j){return($.event=ht)&&f&&TT(ht.target,f)||j&&fe&&ht.pointerType!=="touch"||O&&O(ht,j)},y=function(){$._vx.reset(),$._vy.reset(),Et.pause(),d&&d($)},G=function(){var ht=$.deltaX=Zg(pt),j=$.deltaY=Zg(ue),st=Math.abs(ht)>=i,ct=Math.abs(j)>=i;U&&(st||ct)&&U($,ht,j,pt,ue),st&&(w&&$.deltaX>0&&w($),T&&$.deltaX<0&&T($),P&&P($),D&&$.deltaX<0!=Kt<0&&D($),Kt=$.deltaX,pt[0]=pt[1]=pt[2]=0),ct&&(b&&$.deltaY>0&&b($),g&&$.deltaY<0&&g($),E&&E($),L&&$.deltaY<0!=He<0&&L($),He=$.deltaY,ue[0]=ue[1]=ue[2]=0),(Lt||Gt)&&(q&&q($),Gt&&(m&&Gt===1&&m($),v&&v($),Gt=0),Lt=!1),ne&&!(ne=!1)&&It&&It($),Dt&&(nt($),Dt=!1),he=0},at=function(ht,j,st){pt[st]+=ht,ue[st]+=j,$._vx.update(ht),$._vy.update(j),c?he||(he=requestAnimationFrame(G)):G()},et=function(ht,j){ft&&!ie&&($.axis=ie=Math.abs(ht)>Math.abs(j)?"x":"y",ne=!0),ie!=="y"&&(pt[2]+=ht,$._vx.update(ht,!0)),ie!=="x"&&(ue[2]+=j,$._vy.update(j,!0)),c?he||(he=requestAnimationFrame(G)):G()},mt=function(ht){if(!R(ht,1)){ht=Ba(ht,u);var j=ht.clientX,st=ht.clientY,ct=j-$.x,tt=st-$.y,yt=$.isDragging;$.x=j,$.y=st,(yt||(ct||tt)&&(Math.abs($.startX-j)>=s||Math.abs($.startY-st)>=s))&&(Gt||(Gt=yt?2:1),yt||($.isDragging=!0),et(ct,tt))}},gt=$.onPress=function(it){R(it,1)||it&&it.button||($.axis=ie=null,Et.pause(),$.isPressed=!0,it=Ba(it),Kt=He=0,$.startX=$.x=it.clientX,$.startY=$.y=it.clientY,$._vx.reset(),$._vy.reset(),Dn(J?a:Ht,Ui[1],mt,Te,!0),$.deltaX=$.deltaY=0,A&&A($))},W=$.onRelease=function(it){if(!R(it,1)){Ln(J?a:Ht,Ui[1],mt,!0);var ht=!isNaN($.y-$.startY),j=$.isDragging,st=j&&(Math.abs($.x-$.startX)>3||Math.abs($.y-$.startY)>3),ct=Ba(it);!st&&ht&&($._vx.reset(),$._vy.reset(),u&&vt&&hn.delayedCall(.08,function(){if(za()-Ut>300&&!it.defaultPrevented){if(it.target.click)it.target.click();else if(Ht.createEvent){var tt=Ht.createEvent("MouseEvents");tt.initMouseEvent("click",!0,!0,Zn,1,ct.screenX,ct.screenY,ct.clientX,ct.clientY,!1,!1,!1,!1,0,null),it.target.dispatchEvent(tt)}}})),$.isDragging=$.isGesturing=$.isPressed=!1,d&&j&&!J&&Et.restart(!0),Gt&&G(),_&&j&&_($),M&&M($,st)}},Q=function(ht){return ht.touches&&ht.touches.length>1&&($.isGesturing=!0)&&z(ht,$.isDragging)},dt=function(){return($.isGesturing=!1)||C($)},bt=function(ht){if(!R(ht)){var j=re(),st=Fe();at((j-We)*rt,(st-F)*rt,1),We=j,F=st,d&&Et.restart(!0)}},I=function(ht){if(!R(ht)){ht=Ba(ht,u),nt&&(Dt=!0);var j=(ht.deltaMode===1?l:ht.deltaMode===2?Zn.innerHeight:1)*p;at(ht.deltaX*j,ht.deltaY*j,0),d&&!J&&Et.restart(!0)}},K=function(ht){if(!R(ht)){var j=ht.clientX,st=ht.clientY,ct=j-$.x,tt=st-$.y;$.x=j,$.y=st,Lt=!0,d&&Et.restart(!0),(ct||tt)&&et(ct,tt)}},lt=function(ht){$.event=ht,B($)},ut=function(ht){$.event=ht,H($)},xt=function(ht){return R(ht)||Ba(ht,u)&&k($)};Et=$._dc=hn.delayedCall(h||.25,y).pause(),$.deltaX=$.deltaY=0,$._vx=Ru(0,50,!0),$._vy=Ru(0,50,!0),$.scrollX=re,$.scrollY=Fe,$.isDragging=$.isGesturing=$.isPressed=!1,Kg(this),$.enable=function(it){return $.isEnabled||(Dn(le?Ht:a,"scroll",xd),o.indexOf("scroll")>=0&&Dn(le?Ht:a,"scroll",bt,Te,_t),o.indexOf("wheel")>=0&&Dn(a,"wheel",I,Te,_t),(o.indexOf("touch")>=0&&Jg||o.indexOf("pointer")>=0)&&(Dn(a,Ui[0],gt,Te,_t),Dn(Ht,Ui[2],W),Dn(Ht,Ui[3],W),vt&&Dn(a,"click",Ot,!0,!0),k&&Dn(a,"click",xt),z&&Dn(Ht,"gesturestart",Q),C&&Dn(Ht,"gestureend",dt),B&&Dn(a,Ts+"enter",lt),H&&Dn(a,Ts+"leave",ut),q&&Dn(a,Ts+"move",K)),$.isEnabled=!0,$.isDragging=$.isGesturing=$.isPressed=Lt=Gt=!1,$._vx.reset(),$._vy.reset(),We=re(),F=Fe(),it&&it.type&&gt(it),ot&&ot($)),$},$.disable=function(){$.isEnabled&&(Po.filter(function(it){return it!==$&&ka(it.target)}).length||Ln(le?Ht:a,"scroll",xd),$.isPressed&&($._vx.reset(),$._vy.reset(),Ln(J?a:Ht,Ui[1],mt,!0)),Ln(le?Ht:a,"scroll",bt,_t),Ln(a,"wheel",I,_t),Ln(a,Ui[0],gt,_t),Ln(Ht,Ui[2],W),Ln(Ht,Ui[3],W),Ln(a,"click",Ot,!0),Ln(a,"click",xt),Ln(Ht,"gesturestart",Q),Ln(Ht,"gestureend",dt),Ln(a,Ts+"enter",lt),Ln(a,Ts+"leave",ut),Ln(a,Ts+"move",K),$.isEnabled=$.isPressed=$.isDragging=!1,At&&At($))},$.kill=$.revert=function(){$.disable();var it=Po.indexOf($);it>=0&&Po.splice(it,1),xr===$&&(xr=0)},Po.push($),J&&ka(a)&&(xr=$),$.enable(x)},ST(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Ve.version="3.15.1";Ve.create=function(r){return new Ve(r)};Ve.register=e_;Ve.getAll=function(){return Po.slice()};Ve.getById=function(r){return Po.filter(function(t){return t.vars.id===r})[0]};Qg()&&hn.registerPlugin(Ve);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ct,Fo,$t,_e,ci,ge,Ld,Xu,ja,Ya,Va,Pu,Mn,Zu,wd,Fn,n_,i_,Oo,v_,vd,y_,Un,Ad,S_,M_,$r,Ed,Dd,Bo,Nd,Kr,Cd,yd,Iu=1,bn=Date.now,Sd=bn(),Mi=0,Ha=0,r_=function(t,e,n){var i=li(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},s_=function(t,e){return e&&(!li(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},wT=function r(){return Ha&&requestAnimationFrame(r)},o_=function(){return Zu=1},a_=function(){return Zu=0},tr=function(t){return t},Wa=function(t){return Math.round(t*1e5)/1e5||0},b_=function(){return typeof window<"u"},T_=function(){return Ct||b_()&&(Ct=window.gsap)&&Ct.registerPlugin&&Ct},Ps=function(t){return!!~Ld.indexOf(t)},w_=function(t){return(t==="Height"?Nd:$t["inner"+t])||ci["client"+t]||ge["client"+t]},A_=function(t){return yr(t,"getBoundingClientRect")||(Ps(t)?function(){return Wu.width=$t.innerWidth,Wu.height=Nd,Wu}:function(){return Sr(t)})},AT=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=yr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?w_(s):t["client"+s])||0}},ET=function(t,e){return!e||~Fi.indexOf(t)?A_(t):function(){return Wu}},er=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=yr(t,n))?o()-A_(t)()[s]:Ps(t)?(ci[n]||ge[n])-w_(i):t[n]-t["offset"+i])},Lu=function(t,e){for(var n=0;n<Oo.length;n+=3)(!e||~e.indexOf(Oo[n+1]))&&t(Oo[n],Oo[n+1],Oo[n+2])},li=function(t){return typeof t=="string"},Tn=function(t){return typeof t=="function"},Xa=function(t){return typeof t=="number"},ws=function(t){return typeof t=="object"},Ga=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Do=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},No=Math.abs,E_="left",C_="top",Ud="right",Fd="bottom",Es="width",Cs="height",Za="Right",Ja="Left",$a="Top",Ka="Bottom",$e="padding",yi="margin",ko="Width",Od="Height",sn="px",Si=function(t){return $t.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},CT=function(t){var e=Si(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},l_=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Sr=function(t,e){var n=e&&Si(t)[wd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ct.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},qu=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},R_=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},RT=function(t){return function(e){return Ct.utils.snap(R_(t),e)}},Bd=function(t){var e=Ct.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},PT=function(t){return function(e,n){return Bd(R_(t))(e,n.direction)}},Du=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},ln=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},an=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Nu=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},c_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Uu={toggleActions:"play",anticipatePin:0},Yu={top:0,left:0,center:.5,bottom:1,right:1},ku=function(t,e){if(li(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Yu?Yu[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Fu=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,h=s.indent,f=s.fontWeight,p=_e.createElement("div"),x=Ps(n)||yr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,_=x?ge:n.tagName==="IFRAME"?n.contentDocument.body:n,v=t.indexOf("start")!==-1,A=v?c:u,M="border-color:"+A+";font-size:"+d+";color:"+A+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((m||l)&&x?"fixed;":"absolute;"),(m||l||!x)&&(M+=(i===Je?Ud:Fd)+":"+(o+parseFloat(h))+"px;"),a&&(M+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=M,p.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],Gu(p,0,i,v),p},Gu=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+ko]=1,s["border"+a+ko]=0,s[n.p]=e+"px",Ct.set(t,s)},Jt=[],Rd={},tl,u_=function(){return bn()-Mi>34&&(tl||(tl=requestAnimationFrame(Mr)))},Uo=function(){(!Un||!Un.isPressed||Un.startX>ge.clientWidth)&&(Yt.cache++,Un?tl||(tl=requestAnimationFrame(Mr)):Mr(),Mi||Ls("scrollStart"),Mi=bn())},Md=function(){M_=$t.innerWidth,S_=$t.innerHeight},qa=function(t){Yt.cache++,(t===!0||!Mn&&!y_&&!_e.fullscreenElement&&!_e.webkitFullscreenElement&&(!Ad||M_!==$t.innerWidth||Math.abs($t.innerHeight-S_)>$t.innerHeight*.25))&&Xu.restart(!0)},Is={},IT=[],P_=function r(){return an(Xt,"scrollEnd",r)||As(!0)},Ls=function(t){return Is[t]&&Is[t].map(function(e){return e()})||IT},ai=[],I_=function(t){for(var e=0;e<ai.length;e+=5)(!t||ai[e+4]&&ai[e+4].query===t)&&(ai[e].style.cssText=ai[e+1],ai[e].getBBox&&ai[e].setAttribute("transform",ai[e+2]||""),ai[e+3].uncache=1)},L_=function(){Yt.cache++,Yt.forEach(function(t){return Tn(t)&&(t.rec=t())})},zd=function(t,e){var n;for(Fn=0;Fn<Jt.length;Fn++)n=Jt[Fn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Kr=!0,e&&I_(e),e||Ls("revert")},D_=function(t,e){Yt.cache++,(e||!On)&&Yt.forEach(function(n){return Tn(n)&&n.cacheID++&&(n.rec=0)}),li(t)&&(Dd=t,$t.history.scrollRestoration!==t&&($t.history.scrollRestoration=t))},On,Rs=0,h_,LT=function(){if(h_!==Rs){var t=h_=Rs;requestAnimationFrame(function(){return t===Rs&&As(!0)})}},N_=function(){ge.appendChild(Bo),Nd=!Un&&Bo.offsetHeight||$t.innerHeight,ge.removeChild(Bo)},f_=function(t){return ja(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},As=function(t,e){if(ci=_e.documentElement,ge=_e.body,Ld=[$t,_e,ci,ge],Mi&&!t&&!Kr){ln(Xt,"scrollEnd",P_);return}N_(),On=Xt.isRefreshing=!0,Kr||L_();var n=Ls("refreshInit");v_&&Xt.sort(),e||zd(),Yt.forEach(function(i){Tn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),Jt.slice(0).forEach(function(i){return i.refresh()}),Kr=!1,Jt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Cd=1,f_(!0),Jt.forEach(function(i){var s=er(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),f_(!1),Cd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Yt.forEach(function(i){Tn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),D_(Dd,1),Xu.pause(),Rs++,On=2,Mr(2),Jt.forEach(function(i){return Tn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),On=Xt.isRefreshing=!1,Ls("refresh")},Pd=0,Vu=1,Qa,Mr=function(t){if(t===2||!On&&!Kr){Xt.isUpdating=!0,Qa&&Qa.update(0);var e=Jt.length,n=bn(),i=n-Sd>=50,s=e&&Jt[0].scroll();if(Vu=Pd>s?-1:1,On||(Pd=s),i&&(Mi&&!Zu&&n-Mi>200&&(Mi=0,Ls("scrollEnd")),Va=Sd,Sd=n),Vu<0){for(Fn=e;Fn-- >0;)Jt[Fn]&&Jt[Fn].update(0,i);Vu=1}else for(Fn=0;Fn<e;Fn++)Jt[Fn]&&Jt[Fn].update(0,i);Xt.isUpdating=!1}tl=0},Id=[E_,C_,Fd,Ud,yi+Ka,yi+Za,yi+$a,yi+Ja,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Hu=Id.concat([Es,Cs,"boxSizing","max"+ko,"max"+Od,"position",yi,$e,$e+$a,$e+Za,$e+Ka,$e+Ja]),DT=function(t,e,n){zo(n);var i=t._gsap;if(i.spacerIsNative)zo(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},bd=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Id.length,o=e.style,a=t.style,l;s--;)l=Id[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Fd]=a[Ud]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Es]=qu(t,Sn)+sn,o[Cs]=qu(t,Je)+sn,o[$e]=a[yi]=a[C_]=a[E_]="0",zo(i),a[Es]=a["max"+ko]=n[Es],a[Cs]=a["max"+Od]=n[Cs],a[$e]=n[$e],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},NT=/([A-Z])/g,zo=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ct.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(NT,"-$1").toLowerCase())}},Ou=function(t){for(var e=Hu.length,n=t.style,i=[],s=0;s<e;s++)i.push(Hu[s],n[Hu[s]]);return i.t=t,i},UT=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Wu={left:0,top:0},d_=function(t,e,n,i,s,o,a,l,c,u,d,h,f,p){Tn(t)&&(t=t(l)),li(t)&&t.substr(0,3)==="max"&&(t=h+(t.charAt(4)==="="?ku("0"+t.substr(3),n):0));var x=f?f.time():0,m,_,v;if(f&&f.seek(0),isNaN(t)||(t=+t),Xa(t))f&&(t=Ct.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,t)),a&&Gu(a,n,i,!0);else{Tn(e)&&(e=e(l));var A=(t||"0").split(" "),M,w,T,g;v=Nn(e,l)||ge,M=Sr(v)||{},(!M||!M.left&&!M.top)&&Si(v).display==="none"&&(g=v.style.display,v.style.display="block",M=Sr(v),g?v.style.display=g:v.style.removeProperty("display")),w=ku(A[0],M[i.d]),T=ku(A[1]||"0",n),t=M[i.p]-c[i.p]-u+w+s-T,a&&Gu(a,T,i,n-T<20||a._isStart&&T>20),n-=n-T}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var b=t+n,P=o._isStart;m="scroll"+i.d2,Gu(o,b,i,P&&b>20||!P&&(d?Math.max(ge[m],ci[m]):o.parentNode[m])<=b+1),d&&(c=Sr(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+sn))}return f&&v&&(m=Sr(v),f.seek(h),_=Sr(v),f._caScrollDist=m[i.p]-_[i.p],t=t/f._caScrollDist*h),f&&f.seek(x),f?t:Math.round(t)},FT=/(webkit|moz|length|cssText|inset)/i,p_=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===ge){t._stOrig=s.cssText,a=Si(t);for(o in a)!+o&&!FT.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ct.core.getCache(t).uncache=1,e.appendChild(t)}},U_=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},Bu=function(t,e,n){var i={};i[e.p]="+="+n,Ct.set(t,i)},m_=function(t,e){var n=vr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,d){var h=o.tween,f=l.onComplete,p={};c=c||n();var x=U_(n,c,function(){h.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return x(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){Yt.cache++,o.tween&&Mr()},l.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=Ct.to(t,l),h};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},ln(t,"wheel",n.wheelHandler),Xt.isTouch&&ln(t,"touchmove",n.wheelHandler),s},Xt=(function(){function r(e,n){Fo||r.register(Ct)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Ed(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ha){this.update=this.refresh=this.kill=tr;return}n=l_(li(n)||Xa(n)||n.nodeType?{trigger:n}:n,Uu);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,h=s.trigger,f=s.pin,p=s.pinSpacing,x=s.invalidateOnRefresh,m=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,A=s.once,M=s.snap,w=s.pinReparent,T=s.pinSpacer,g=s.containerAnimation,b=s.fastScrollEnd,P=s.preventOverlaps,E=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Sn:Je,U=!d&&d!==0,D=Nn(n.scroller||$t),L=Ct.core.getCache(D),B=Ps(D),H=("pinType"in n?n.pinType:yr(D,"pinType")||B&&"fixed")==="fixed",q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=U&&n.toggleActions.split(" "),J="markers"in n?n.markers:Uu.markers,z=B?0:parseFloat(Si(D)["border"+E.p2+ko])||0,C=this,nt=n.onRefreshInit&&function(){return n.onRefreshInit(C)},ot=AT(D,B,E),At=ET(D,B),k=0,rt=0,_t=0,vt=vr(D,E),ft,It,he,Et,Gt,Lt,Dt,ne,ie,$,Kt,He,Te,re,Fe,We,F,fe,le,Ht,pt,ue,Ut,Ot,R,y,G,at,et,mt,gt,W,Q,dt,bt,I,K,lt,ut;if(C._startClamp=C._endClamp=!1,C._dir=E,m*=45,C.scroller=D,C.scroll=g?g.time.bind(g):vt,Et=vt(),Kr&&vt.rec==null&&(vt.rec=Et),C.vars=n,i=i||n.animation,"refreshPriority"in n&&(v_=1,n.refreshPriority===-9999&&(Qa=C)),L.tweenScroll=L.tweenScroll||{top:m_(D,Je),left:m_(D,Sn)},C.tweenTo=ft=L.tweenScroll[E.p],C.scrubDuration=function(st){Q=Xa(st)&&st,Q?W?W.duration(st):W=Ct.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Q,paused:!0,onComplete:function(){return _&&_(C)}}):(W&&W.progress(1).kill(),W=0)},i&&(i.vars.lazy=!1,i._initted&&!C.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),C.animation=i.pause(),i.scrollTrigger=C,C.scrubDuration(d),mt=0,l||(l=i.vars.id)),M&&((!ws(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in ge.style&&Ct.set(B?[ge,ci]:D,{scrollBehavior:"auto"}),Yt.forEach(function(st){return Tn(st)&&st.target===(B?_e.scrollingElement||ci:D)&&(st.smooth=!1)}),he=Tn(M.snapTo)?M.snapTo:M.snapTo==="labels"?RT(i):M.snapTo==="labelsDirectional"?PT(i):M.directional!==!1?function(st,ct){return Bd(M.snapTo)(st,bn()-rt<500?0:ct.direction)}:Ct.utils.snap(M.snapTo),dt=M.duration||{min:.1,max:2},dt=ws(dt)?Ya(dt.min,dt.max):Ya(dt,dt),bt=Ct.delayedCall(M.delay||Q/2||.1,function(){var st=vt(),ct=bn()-rt<500,tt=ft.tween;if((ct||Math.abs(C.getVelocity())<10)&&!tt&&!Zu&&k!==st){var yt=(st-Lt)/re,Zt=i&&!U?i.totalProgress():yt,Vt=ct?0:(Zt-gt)/(bn()-Va)*1e3||0,Ce=Ct.utils.clamp(-yt,1-yt,No(Vt/2)*Vt/.185),qe=yt+(M.inertia===!1?0:Ce),Re,ve,pe=M,Ke=pe.onStart,ye=pe.onInterrupt,fn=pe.onComplete;if(Re=he(qe,C),Xa(Re)||(Re=qe),ve=Math.max(0,Math.round(Lt+Re*re)),st<=Dt&&st>=Lt&&ve!==st){if(tt&&!tt._initted&&tt.data<=No(ve-st))return;M.inertia===!1&&(Ce=Re-yt),ft(ve,{duration:dt(No(Math.max(No(qe-Zt),No(Re-Zt))*.185/Vt/.05||0)),ease:M.ease||"power3",data:No(ve-st),onInterrupt:function(){return bt.restart(!0)&&ye&&Do(C,ye)},onComplete:function(){C.update(),k=vt(),i&&!U&&(W?W.resetTo("totalProgress",Re,i._tTime/i._tDur):i.progress(Re)),mt=gt=i&&!U?i.totalProgress():C.progress,v&&v(C),fn&&Do(C,fn)}},st,Ce*re,ve-st-Ce*re),Ke&&Do(C,Ke,ft.tween)}}else C.isActive&&k!==st&&bt.restart(!0)}).pause()),l&&(Rd[l]=C),h=C.trigger=Nn(h||f!==!0&&f),ut=h&&h._gsap&&h._gsap.stRevert,ut&&(ut=ut(C)),f=f===!0?h:Nn(f),li(a)&&(a={targets:h,className:a}),f&&(p===!1||p===yi||(p=!p&&f.parentNode&&f.parentNode.style&&Si(f.parentNode).display==="flex"?!1:$e),C.pin=f,It=Ct.core.getCache(f),It.spacer?Fe=It.pinState:(T&&(T=Nn(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),It.spacerIsNative=!!T,T&&(It.spacerState=Ou(T))),It.spacer=fe=T||_e.createElement("div"),fe.classList.add("pin-spacer"),l&&fe.classList.add("pin-spacer-"+l),It.pinState=Fe=Ou(f)),n.force3D!==!1&&Ct.set(f,{force3D:!0}),C.spacer=fe=It.spacer,et=Si(f),Ot=et[p+E.os2],Ht=Ct.getProperty(f),pt=Ct.quickSetter(f,E.a,sn),bd(f,fe,et),F=Ou(f)),J){He=ws(J)?l_(J,c_):c_,$=Fu("scroller-start",l,D,E,He,0),Kt=Fu("scroller-end",l,D,E,He,0,$),le=$["offset"+E.op.d2];var xt=Nn(yr(D,"content")||D);ne=this.markerStart=Fu("start",l,xt,E,He,le,0,g),ie=this.markerEnd=Fu("end",l,xt,E,He,le,0,g),g&&(lt=Ct.quickSetter([ne,ie],E.a,sn)),!H&&!(Fi.length&&yr(D,"fixedMarkers")===!0)&&(CT(B?ge:D),Ct.set([$,Kt],{force3D:!0}),y=Ct.quickSetter($,E.a,sn),at=Ct.quickSetter(Kt,E.a,sn))}if(g){var it=g.vars.onUpdate,ht=g.vars.onUpdateParams;g.eventCallback("onUpdate",function(){C.update(0,0,1),it&&it.apply(g,ht||[])})}if(C.previous=function(){return Jt[Jt.indexOf(C)-1]},C.next=function(){return Jt[Jt.indexOf(C)+1]},C.revert=function(st,ct){if(!ct)return C.kill(!0);var tt=st!==!1||!C.enabled,yt=Mn;tt!==C.isReverted&&(tt&&(I=Math.max(vt(),C.scroll.rec||0),_t=C.progress,K=i&&i.progress()),ne&&[ne,ie,$,Kt].forEach(function(Zt){return Zt.style.display=tt?"none":"block"}),tt&&(Mn=C,C.update(tt)),f&&(!w||!C.isActive)&&(tt?DT(f,fe,Fe):bd(f,fe,Si(f),R)),tt||C.update(tt),Mn=yt,C.isReverted=tt)},C.refresh=function(st,ct,tt,yt){if(!((Mn||!C.enabled)&&!ct)){if(f&&st&&Mi){ln(r,"scrollEnd",P_);return}!On&&nt&&nt(C),Mn=C,ft.tween&&!tt&&(ft.tween.kill(),ft.tween=0),W&&W.pause(),x&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var Zt=ot(),Vt=At(),Ce=g?g.duration():er(D,E),qe=re<=.01||!re,Re=0,ve=yt||0,pe=ws(tt)?tt.end:n.end,Ke=n.endTrigger||h,ye=ws(tt)?tt.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),fn=C.pinnedContainer=n.pinnedContainer&&Nn(n.pinnedContainer,C),Jn=h&&Math.max(0,Jt.indexOf(C))||0,Oe=Jn,Ye,Qe,$n,Ns,je,Be,ui,Ho,ol,Tr,S,N,Z;for(J&&ws(tt)&&(N=Ct.getProperty($,E.p),Z=Ct.getProperty(Kt,E.p));Oe-- >0;)Be=Jt[Oe],Be.end||Be.refresh(0,1)||(Mn=C),ui=Be.pin,ui&&(ui===h||ui===f||ui===fn)&&!Be.isReverted&&(Tr||(Tr=[]),Tr.unshift(Be),Be.revert(!0,!0)),Be!==Jt[Oe]&&(Jn--,Oe--);for(Tn(ye)&&(ye=ye(C)),ye=r_(ye,"start",C),Lt=d_(ye,h,Zt,E,vt(),ne,$,C,Vt,z,H,Ce,g,C._startClamp&&"_startClamp")||(f?-.001:0),Tn(pe)&&(pe=pe(C)),li(pe)&&!pe.indexOf("+=")&&(~pe.indexOf(" ")?pe=(li(ye)?ye.split(" ")[0]:"")+pe:(Re=ku(pe.substr(2),Zt),pe=li(ye)?ye:(g?Ct.utils.mapRange(0,g.duration(),g.scrollTrigger.start,g.scrollTrigger.end,Lt):Lt)+Re,Ke=h)),pe=r_(pe,"end",C),Dt=Math.max(Lt,d_(pe||(Ke?"100% 0":Ce),Ke,Zt,E,vt()+Re,ie,Kt,C,Vt,z,H,Ce,g,C._endClamp&&"_endClamp"))||-.001,Re=0,Oe=Jn;Oe--;)Be=Jt[Oe]||{},ui=Be.pin,ui&&Be.start-Be._pinPush<=Lt&&!g&&Be.end>0&&(Ye=Be.end-(C._startClamp?Math.max(0,Be.start):Be.start),(ui===h&&Be.start-Be._pinPush<Lt||ui===fn)&&isNaN(ye)&&(Re+=Ye*(1-Be.progress)),ui===f&&(ve+=Ye));if(Lt+=Re,Dt+=Re,C._startClamp&&(C._startClamp+=Re),C._endClamp&&!On&&(C._endClamp=Dt||-.001,Dt=Math.min(Dt,er(D,E))),re=Dt-Lt||(Lt-=.01)&&.001,qe&&(_t=Ct.utils.clamp(0,1,Ct.utils.normalize(Lt,Dt,I))),C._pinPush=ve,ne&&Re&&(Ye={},Ye[E.a]="+="+Re,fn&&(Ye[E.p]="-="+vt()),Ct.set([ne,ie],Ye)),f&&!(Cd&&C.end>=er(D,E)))Ye=Si(f),Ns=E===Je,$n=vt(),ue=parseFloat(Ht(E.a))+ve,!Ce&&Dt>1&&(S=(B?_e.scrollingElement||ci:D).style,S={style:S,value:S["overflow"+E.a.toUpperCase()]},B&&Si(ge)["overflow"+E.a.toUpperCase()]!=="scroll"&&(S.style["overflow"+E.a.toUpperCase()]="scroll")),bd(f,fe,Ye),F=Ou(f),Qe=Sr(f,!0),Ho=H&&vr(D,Ns?Sn:Je)(),p?(R=[p+E.os2,re+ve+sn],R.t=fe,Oe=p===$e?qu(f,E)+re+ve:0,Oe&&(R.push(E.d,Oe+sn),fe.style.flexBasis!=="auto"&&(fe.style.flexBasis=Oe+sn)),zo(R),fn&&Jt.forEach(function(V){V.pin===fn&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),H&&vt(I)):(Oe=qu(f,E),Oe&&fe.style.flexBasis!=="auto"&&(fe.style.flexBasis=Oe+sn)),H&&(je={top:Qe.top+(Ns?$n-Lt:Ho)+sn,left:Qe.left+(Ns?Ho:$n-Lt)+sn,boxSizing:"border-box",position:"fixed"},je[Es]=je["max"+ko]=Math.ceil(Qe.width)+sn,je[Cs]=je["max"+Od]=Math.ceil(Qe.height)+sn,je[yi]=je[yi+$a]=je[yi+Za]=je[yi+Ka]=je[yi+Ja]="0",je[$e]=Ye[$e],je[$e+$a]=Ye[$e+$a],je[$e+Za]=Ye[$e+Za],je[$e+Ka]=Ye[$e+Ka],je[$e+Ja]=Ye[$e+Ja],We=UT(Fe,je,w),On&&vt(0)),i?(ol=i._initted,vd(1),i.render(i.duration(),!0,!0),Ut=Ht(E.a)-ue+re+ve,G=Math.abs(re-Ut)>1,H&&G&&We.splice(We.length-2,2),i.render(0,!0,!0),ol||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),vd(0)):Ut=re,S&&(S.value?S.style["overflow"+E.a.toUpperCase()]=S.value:S.style.removeProperty("overflow-"+E.a));else if(h&&vt()&&!g)for(Qe=h.parentNode;Qe&&Qe!==ge;)Qe._pinOffset&&(Lt-=Qe._pinOffset,Dt-=Qe._pinOffset),Qe=Qe.parentNode;Tr&&Tr.forEach(function(V){return V.revert(!1,!0)}),C.start=Lt,C.end=Dt,Et=Gt=On?I:vt(),!g&&!On&&!Kr&&(Et<I&&vt(I),C.scroll.rec=0),C.revert(!1,!0),rt=bn(),bt&&(k=-1,bt.restart(!0)),Mn=0,i&&U&&(i._initted||K)&&i.progress()!==K&&i.progress(K||0,!0).render(i.time(),!0,!0),(qe||_t!==C.progress||g||x||i&&!i._initted)&&(i&&!U&&(i._initted||_t||i.vars.immediateRender!==!1)&&i.totalProgress(g&&Lt<-.001&&!_t?Ct.utils.normalize(Lt,Dt,0):_t,!0),C.progress=qe||(Et-Lt)/re===_t?0:_t),f&&p&&(fe._pinOffset=Math.round(C.progress*Ut)),W&&W.invalidate(),isNaN(N)||(N-=Ct.getProperty($,E.p),Z-=Ct.getProperty(Kt,E.p),Bu($,E,N),Bu(ne,E,N-(yt||0)),Bu(Kt,E,Z),Bu(ie,E,Z-(yt||0))),qe&&!On&&C.update(),u&&!On&&!Te&&(Te=!0,u(C),Te=!1)}},C.getVelocity=function(){return(vt()-Gt)/(bn()-Va)*1e3||0},C.endAnimation=function(){Ga(C.callbackAnimation),i&&(W?W.progress(1):i.paused()?U||Ga(i,C.direction<0,1):Ga(i,i.reversed()))},C.labelToScroll=function(st){return i&&i.labels&&(Lt||C.refresh()||Lt)+i.labels[st]/i.duration()*re||0},C.getTrailing=function(st){var ct=Jt.indexOf(C),tt=C.direction>0?Jt.slice(0,ct).reverse():Jt.slice(ct+1);return(li(st)?tt.filter(function(yt){return yt.vars.preventOverlaps===st}):tt).filter(function(yt){return C.direction>0?yt.end<=Lt:yt.start>=Dt})},C.update=function(st,ct,tt){if(!(g&&!tt&&!st)){var yt=On===!0?I:C.scroll(),Zt=st?0:(yt-Lt)/re,Vt=Zt<0?0:Zt>1?1:Zt||0,Ce=C.progress,qe,Re,ve,pe,Ke,ye,fn,Jn;if(ct&&(Gt=Et,Et=g?vt():yt,M&&(gt=mt,mt=i&&!U?i.totalProgress():Vt)),m&&f&&!Mn&&!Iu&&Mi&&(!Vt&&Lt<yt+(yt-Gt)/(bn()-Va)*m?Vt=1e-4:Vt===1&&Dt>yt+(yt-Gt)/(bn()-Va)*m&&(Vt=.9999)),Vt!==Ce&&C.enabled){if(qe=C.isActive=!!Vt&&Vt<1,Re=!!Ce&&Ce<1,ye=qe!==Re,Ke=ye||!!Vt!=!!Ce,C.direction=Vt>Ce?1:-1,C.progress=Vt,Ke&&!Mn&&(ve=Vt&&!Ce?0:Vt===1?1:Ce===1?2:3,U&&(pe=!ye&&O[ve+1]!=="none"&&O[ve+1]||O[ve],Jn=i&&(pe==="complete"||pe==="reset"||pe in i))),P&&(ye||Jn)&&(Jn||d||!i)&&(Tn(P)?P(C):C.getTrailing(P).forEach(function($n){return $n.endAnimation()})),U||(W&&!Mn&&!Iu?(W._dp._time-W._start!==W._time&&W.render(W._dp._time-W._start),W.resetTo?W.resetTo("totalProgress",Vt,i._tTime/i._tDur):(W.vars.totalProgress=Vt,W.invalidate().restart())):i&&i.totalProgress(Vt,!!(Mn&&(rt||st)))),f){if(st&&p&&(fe.style[p+E.os2]=Ot),!H)pt(Wa(ue+Ut*Vt));else if(Ke){if(fn=!st&&Vt>Ce&&Dt+1>yt&&yt+1>=er(D,E),w)if(!st&&(qe||fn)){var Oe=Sr(f,!0),Ye=yt-Lt;p_(f,ge,Oe.top+(E===Je?Ye:0)+sn,Oe.left+(E===Je?0:Ye)+sn)}else p_(f,fe);zo(qe||fn?We:F),G&&Vt<1&&qe||pt(ue+(Vt===1&&!fn?Ut:0))}}M&&!ft.tween&&!Mn&&!Iu&&bt.restart(!0),a&&(ye||A&&Vt&&(Vt<1||!yd))&&ja(a.targets).forEach(function($n){return $n.classList[qe||A?"add":"remove"](a.className)}),o&&!U&&!st&&o(C),Ke&&!Mn?(U&&(Jn&&(pe==="complete"?i.pause().totalProgress(1):pe==="reset"?i.restart(!0).pause():pe==="restart"?i.restart(!0):i[pe]()),o&&o(C)),(ye||!yd)&&(c&&ye&&Do(C,c),q[ve]&&Do(C,q[ve]),A&&(Vt===1?C.kill(!1,1):q[ve]=0),ye||(ve=Vt===1?1:3,q[ve]&&Do(C,q[ve]))),b&&!qe&&Math.abs(C.getVelocity())>(Xa(b)?b:2500)&&(Ga(C.callbackAnimation),W?W.progress(1):Ga(i,pe==="reverse"?1:!Vt,1))):U&&o&&!Mn&&o(C)}if(at){var Qe=g?yt/g.duration()*(g._caScrollDist||0):yt;y(Qe+($._isFlipped?1:0)),at(Qe)}lt&&lt(-yt/g.duration()*(g._caScrollDist||0))}},C.enable=function(st,ct){C.enabled||(C.enabled=!0,ln(D,"resize",qa),B||ln(D,"scroll",Uo),nt&&ln(r,"refreshInit",nt),st!==!1&&(C.progress=_t=0,Et=Gt=k=vt()),ct!==!1&&C.refresh())},C.getTween=function(st){return st&&ft?ft.tween:W},C.setPositions=function(st,ct,tt,yt){if(g){var Zt=g.scrollTrigger,Vt=g.duration(),Ce=Zt.end-Zt.start;st=Zt.start+Ce*st/Vt,ct=Zt.start+Ce*ct/Vt}C.refresh(!1,!1,{start:s_(st,tt&&!!C._startClamp),end:s_(ct,tt&&!!C._endClamp)},yt),C.update()},C.adjustPinSpacing=function(st){if(R&&st){var ct=R.indexOf(E.d)+1;R[ct]=parseFloat(R[ct])+st+sn,R[1]=parseFloat(R[1])+st+sn,zo(R)}},C.disable=function(st,ct){if(st!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,ct||W&&W.pause(),I=0,It&&(It.uncache=1),nt&&an(r,"refreshInit",nt),bt&&(bt.pause(),ft.tween&&ft.tween.kill()&&(ft.tween=0)),!B)){for(var tt=Jt.length;tt--;)if(Jt[tt].scroller===D&&Jt[tt]!==C)return;an(D,"resize",qa),B||an(D,"scroll",Uo)}},C.kill=function(st,ct){C.disable(st,ct),W&&!ct&&W.kill(),l&&delete Rd[l];var tt=Jt.indexOf(C);tt>=0&&Jt.splice(tt,1),tt===Fn&&Vu>0&&Fn--,tt=0,Jt.forEach(function(yt){return yt.scroller===C.scroller&&(tt=1)}),tt||On||Kr||(C.scroll.rec=0),i&&(i.scrollTrigger=null,st&&i.revert({kill:!1}),ct||i.kill()),ne&&[ne,ie,$,Kt].forEach(function(yt){return yt.parentNode&&yt.parentNode.removeChild(yt)}),Qa===C&&(Qa=0),f&&(It&&(It.uncache=1),tt=0,Jt.forEach(function(yt){return yt.pin===f&&tt++}),tt||(It.spacer=0)),n.onKill&&n.onKill(C)},Jt.push(C),C.enable(!1,!1),ut&&ut(C),i&&i.add&&!re){var j=C.update;C.update=function(){C.update=j,Yt.cache++,Lt||Dt||C.refresh()},Ct.delayedCall(.01,C.update),re=.01,Lt=Dt=0}else C.refresh();f&&LT()},r.register=function(n){return Fo||(Ct=n||T_(),b_()&&window.document&&r.enable(),Fo=Ha),Fo},r.defaults=function(n){if(n)for(var i in n)Uu[i]=n[i];return Uu},r.disable=function(n,i){Ha=0,Jt.forEach(function(o){return o[i?"kill":"disable"](n)}),an($t,"wheel",Uo),an(_e,"scroll",Uo),clearInterval(Pu),an(_e,"touchcancel",tr),an(ge,"touchstart",tr),Du(an,_e,"pointerdown,touchstart,mousedown",o_),Du(an,_e,"pointerup,touchend,mouseup",a_),Xu.kill(),Lu(an);for(var s=0;s<Yt.length;s+=3)Nu(an,Yt[s],Yt[s+1]),Nu(an,Yt[s],Yt[s+2])},r.enable=function(){if($t=window,_e=document,ci=_e.documentElement,ge=_e.body,Ct){if(ja=Ct.utils.toArray,Ya=Ct.utils.clamp,Ed=Ct.core.context||tr,vd=Ct.core.suppressOverwrites||tr,Dd=$t.history.scrollRestoration||"auto",Pd=$t.pageYOffset||0,Ct.core.globals("ScrollTrigger",r),ge){Ha=1,Bo=document.createElement("div"),Bo.style.height="100vh",Bo.style.position="absolute",N_(),wT(),Ve.register(Ct),r.isTouch=Ve.isTouch,$r=Ve.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Ad=Ve.isTouch===1,ln($t,"wheel",Uo),Ld=[$t,_e,ci,ge],Ct.matchMedia?(r.matchMedia=function(u){var d=Ct.matchMedia(),h;for(h in u)d.add(h,u[h]);return d},Ct.addEventListener("matchMediaInit",function(){L_(),zd()}),Ct.addEventListener("matchMediaRevert",function(){return I_()}),Ct.addEventListener("matchMedia",function(){As(0,1),Ls("matchMedia")}),Ct.matchMedia().add("(orientation: portrait)",function(){return Md(),Md})):console.warn("Requires GSAP 3.11.0 or later"),Md(),ln(_e,"scroll",Uo);var n=ge.hasAttribute("style"),i=ge.style,s=i.borderTopStyle,o=Ct.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Sr(ge),Je.m=Math.round(a.top+Je.sc())||0,Sn.m=Math.round(a.left+Sn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(ge.setAttribute("style",""),ge.removeAttribute("style")),Pu=setInterval(u_,250),Ct.delayedCall(.5,function(){return Iu=0}),ln(_e,"touchcancel",tr),ln(ge,"touchstart",tr),Du(ln,_e,"pointerdown,touchstart,mousedown",o_),Du(ln,_e,"pointerup,touchend,mouseup",a_),wd=Ct.utils.checkPrefix("transform"),Hu.push(wd),Fo=bn(),Xu=Ct.delayedCall(.2,As).pause(),Oo=[_e,"visibilitychange",function(){var u=$t.innerWidth,d=$t.innerHeight;_e.hidden?(n_=u,i_=d):(n_!==u||i_!==d)&&qa()},_e,"DOMContentLoaded",As,$t,"load",As,$t,"resize",qa],Lu(ln),Jt.forEach(function(u){return u.enable(0,1)}),l=0;l<Yt.length;l+=3)Nu(an,Yt[l],Yt[l+1]),Nu(an,Yt[l],Yt[l+2])}else if(_e){var c=function u(){r.enable(),_e.removeEventListener("DOMContentLoaded",u)};_e.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(yd=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Pu)||(Pu=i)&&setInterval(u_,i),"ignoreMobileResize"in n&&(Ad=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Lu(an)||Lu(ln,n.autoRefreshEvents||"none"),y_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Nn(n),o=Yt.indexOf(s),a=Ps(s);~o&&Yt.splice(o,a?6:2),i&&(a?Fi.unshift($t,i,ge,i,ci,i):Fi.unshift(s,i))},r.clearMatchMedia=function(n){Jt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(li(n)?Nn(n):n).getBoundingClientRect(),a=o[s?Es:Cs]*i||0;return s?o.right-a>0&&o.left+a<$t.innerWidth:o.bottom-a>0&&o.top+a<$t.innerHeight},r.positionInViewport=function(n,i,s){li(n)&&(n=Nn(n));var o=n.getBoundingClientRect(),a=o[s?Es:Cs],l=i==null?a/2:i in Yu?Yu[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/$t.innerWidth:(o.top+l)/$t.innerHeight},r.killAll=function(n){if(Jt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Is.killAll||[];Is={},i.forEach(function(s){return s()})}},r})();Xt.version="3.15.1";Xt.saveStyles=function(r){return r?ja(r).forEach(function(t){if(t&&t.style){var e=ai.indexOf(t);e>=0&&ai.splice(e,5),ai.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ct.core.getCache(t),Ed())}}):ai};Xt.revert=function(r,t){return zd(!r,t)};Xt.create=function(r,t){return new Xt(r,t)};Xt.refresh=function(r){return r?qa(!0):(Fo||Xt.register())&&As(!0)};Xt.update=function(r){return++Yt.cache&&Mr(r===!0?2:0)};Xt.clearScrollMemory=D_;Xt.maxScroll=function(r,t){return er(r,t?Sn:Je)};Xt.getScrollFunc=function(r,t){return vr(Nn(r),t?Sn:Je)};Xt.getById=function(r){return Rd[r]};Xt.getAll=function(){return Jt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Xt.isScrolling=function(){return!!Mi};Xt.snapDirectional=Bd;Xt.addEventListener=function(r,t){var e=Is[r]||(Is[r]=[]);~e.indexOf(t)||e.push(t)};Xt.removeEventListener=function(r,t){var e=Is[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};Xt.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var d=[],h=[],f=Ct.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(p){d.length||f.restart(!0),d.push(p.trigger),h.push(p),s<=d.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Tn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Tn(s)&&(s=s(),ln(Xt,"refresh",function(){return s=t.batchMax()})),ja(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(Xt.create(c))}),e};var g_=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Td=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ve.isTouch?" pinch-zoom":""):"none",t===ci&&r(ge,e)},zu={auto:1,scroll:1},OT=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ct.core.getCache(s),a=bn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==ge&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(zu[(l=Si(s)).overflowY]||zu[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Ps(s)&&(zu[(l=Si(s)).overflowY]||zu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},F_=function(t,e,n,i){return Ve.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&OT,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&ln(_e,Ve.eventTypes[0],x_,!1,!0)},onDisable:function(){return an(_e,Ve.eventTypes[0],x_,!0)}})},BT=/(input|label|select|textarea)/i,__,x_=function(t){var e=BT.test(t.target.tagName);(e||__)&&(t._gsapAllow=!0,__=e)},zT=function(t){ws(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Nn(t.target)||ci,u=Ct.core.globals().ScrollSmoother,d=u&&u.get(),h=$r&&(t.content&&Nn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),f=vr(c,Je),p=vr(c,Sn),x=1,m=(Ve.isTouch&&$t.visualViewport?$t.visualViewport.scale*$t.visualViewport.width:$t.outerWidth)/$t.innerWidth,_=0,v=Tn(i)?function(){return i(a)}:function(){return i||2.8},A,M,w=F_(c,t.type,!0,s),T=function(){return M=!1},g=tr,b=tr,P=function(){l=er(c,Je),b=Ya($r?1:0,l),n&&(g=Ya(0,er(c,Sn))),A=Rs},E=function(){h._gsap.y=Wa(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},U=function(){if(M){requestAnimationFrame(T);var J=Wa(a.deltaY/2),z=b(f.v-J);if(h&&z!==f.v+f.offset){f.offset=z-f.v;var C=Wa((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",h._gsap.y=C+"px",f.cacheID=Yt.cache,Mr()}return!0}f.offset&&E(),M=!0},D,L,B,H,q=function(){P(),D.isActive()&&D.vars.scrollY>l&&(f()>l?D.progress(1)&&f(l):D.resetTo("scrollY",l))};return h&&Ct.set(h,{y:"+=0"}),t.ignoreCheck=function(O){return $r&&O.type==="touchmove"&&U(O)||x>1.05&&O.type!=="touchstart"||a.isGesturing||O.touches&&O.touches.length>1},t.onPress=function(){M=!1;var O=x;x=Wa(($t.visualViewport&&$t.visualViewport.scale||1)/m),D.pause(),O!==x&&Td(c,x>1.01?!0:n?!1:"x"),L=p(),B=f(),P(),A=Rs},t.onRelease=t.onGestureStart=function(O,J){if(f.offset&&E(),!J)H.restart(!0);else{Yt.cache++;var z=v(),C,nt;n&&(C=p(),nt=C+z*.05*-O.velocityX/.227,z*=g_(p,C,nt,er(c,Sn)),D.vars.scrollX=g(nt)),C=f(),nt=C+z*.05*-O.velocityY/.227,z*=g_(f,C,nt,er(c,Je)),D.vars.scrollY=b(nt),D.invalidate().duration(z).play(.01),($r&&D.vars.scrollY>=l||C>=l-1)&&Ct.to({},{onUpdate:q,duration:z})}o&&o(O)},t.onWheel=function(){D._ts&&D.pause(),bn()-_>1e3&&(A=0,_=bn())},t.onChange=function(O,J,z,C,nt){if(Rs!==A&&P(),J&&n&&p(g(C[2]===J?L+(O.startX-O.x):p()+J-C[1])),z){f.offset&&E();var ot=nt[2]===z,At=ot?B+O.startY-O.y:f()+z-nt[1],k=b(At);ot&&At!==k&&(B+=k-At),f(k)}(z||J)&&Mr()},t.onEnable=function(){Td(c,n?!1:"x"),Xt.addEventListener("refresh",q),ln($t,"resize",q),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=p.smooth=!1),w.enable()},t.onDisable=function(){Td(c,!0),an($t,"resize",q),Xt.removeEventListener("refresh",q),w.kill()},t.lockAxis=t.lockAxis!==!1,a=new Ve(t),a.iOS=$r,$r&&!f()&&f(1),$r&&Ct.ticker.add(tr),H=a._dc,D=Ct.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:U_(f,f(),function(){return D.pause()})},onUpdate:Mr,onComplete:H.vars.onComplete}),a};Xt.sort=function(r){if(Tn(r))return Jt.sort(r);var t=$t.pageYOffset||0;return Xt.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+$t.innerHeight}),Jt.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Xt.observe=function(r){return new Ve(r)};Xt.normalizeScroll=function(r){if(typeof r>"u")return Un;if(r===!0&&Un)return Un.enable();if(r===!1){Un&&Un.kill(),Un=r;return}var t=r instanceof Ve?r:zT(r);return Un&&Un.target===t.target&&Un.kill(),Ps(t.target)&&(Un=t),t};Xt.core={_getVelocityProp:Ru,_inputObserver:F_,_scrollers:Yt,_proxies:Fi,bridge:{ss:function(){Mi||Ls("scrollStart"),Mi=bn()},ref:function(){return Mn}}};T_()&&Ct.registerPlugin(Xt);var O_="data:image/webp;base64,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";var el=new Y;function bi(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;el.copy(t),el[n]=0,el.normalize();let c=.5*o/(o+a),u=1-el.angleTo(r)/l;return Math.sign(el[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Ju=class r extends Ii{constructor(t=1,e=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new Y,c=new Y,u=new Y(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new Y,m=.5/o;for(let _=0,v=0;_<d.length;_+=3,v+=2)switch(l.fromArray(d,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[_+0]=u.x*Math.sign(l.x)+c.x*s,d[_+1]=u.y*Math.sign(l.y)+c.y*s,d[_+2]=u.z*Math.sign(l.z)+c.z*s,h[_+0]=c.x,h[_+1]=c.y,h[_+2]=c.z,Math.floor(_/p)){case 0:x.set(1,0,0),f[v+0]=bi(x,c,"z","y",s,n),f[v+1]=1-bi(x,c,"y","z",s,e);break;case 1:x.set(-1,0,0),f[v+0]=1-bi(x,c,"z","y",s,n),f[v+1]=1-bi(x,c,"y","z",s,e);break;case 2:x.set(0,1,0),f[v+0]=1-bi(x,c,"x","z",s,t),f[v+1]=bi(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),f[v+0]=1-bi(x,c,"x","z",s,t),f[v+1]=1-bi(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),f[v+0]=1-bi(x,c,"x","y",s,t),f[v+1]=1-bi(x,c,"y","x",s,e);break;case 5:x.set(0,0,-1),f[v+0]=bi(x,c,"x","y",s,t),f[v+1]=1-bi(x,c,"y","x",s,e);break}}static fromJSON(t){return new r(t.width,t.height,t.depth,t.segments,t.radius)}};function z_(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Xi;l.morphTargetsRelative=a;let c=0;for(let u=0;u<r.length;++u){let d=r[u],h=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,d=[];for(let h=0;h<r.length;++h){let f=r[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=r[h].attributes.position.count}l.setIndex(d)}for(let u in s){let d=B_(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][h]);let p=B_(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function B_(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?Vn:u.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new di(o,e,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<e;p++){let x=u.getComponent(h,p);a.setComponent(h+d,p,x)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}var GT=new Float64Array(1),OE=new Int32Array(GT.buffer);function k_(r,t){let e=new Bn;r.add(e);let n=(z,C=.42,nt=0)=>new ao({color:z,roughness:C,metalness:nt}),i=n(29519,.31,.17),s=n(9758),o=n(16775391),a=n(10476481),l=n(12778598),c=n(11977662,.26,.6),u=n(465170),d=n(1190947,.19,.28),h=new oo({color:13893513}),f=(z,C,nt,ot,At,k)=>{let rt=new kn(C,nt);return rt.position.set(ot,At,k),z.add(rt),rt.castShadow=rt.receiveShadow=!0,rt},p={};function x(z,C,nt,ot,At,k,rt,_t,vt){let ft=[At,k,rt,_t].join();return f(z,p[ft]??=new Ju(At,k,rt,3,_t),vt,C,nt,ot)}x(e,0,0,-.19,3.46,4.72,.56,.24,s),x(e,0,0,.075,3.52,4.76,.55,.24,i),x(e,0,-.69,.35,3.18,3.05,.08,.04,s),x(e,0,1.48,.36,3.14,.92,.16,.08,u),x(e,0,1.48,.443,2.97,.76,.045,.02,d),x(e,0,2.14,.335,2.6,.15,.06,.025,u);for(let z=0;z<2;z++)x(e,(z?1:-1)*1.43,2.14,.355,.12,.12,.05,.02,c);let m=[[0,1,.96,0],[.5,.5,0,.92],[.5,-.5,0,.92],[0,-1,.96,0],[-.5,-.5,0,.92],[-.5,.5,0,.92],[0,0,.96,0]],_=["012345","12","01643","01623","5612","05623","056234","012","0123456","012356"],v={"+":[[0,0,1.34,0],[0,0,0,1.34]],"\u2212":[[0,0,1.34,0]],"\xD7":[[0,0,1.1,1.1],[0,0,1.1,-1.1]],"\xF7":[[0,0,1.4,0],[0,.64,.12,0],[0,-.64,.12,0]],"=":[[0,.32,1.36,0],[0,-.32,1.36,0]],".":[[0,-.85,.16,0]],C:[0,3,4,5].map(z=>m[z]),"%":[[0,0,1.2,1.8],[-.55,.7,.13,0],[.55,-.7,.13,0]],"\u2190":[[0,0,1.6,0],[-.5,.35,.6,.7],[-.5,-.35,.6,-.7]]};function A(z,C,nt,ot,At,k,rt){let _t=[];[...C].forEach((ft,It)=>{let he=v[ft]||[..._[+ft]].map(Et=>m[Et]);for(let[Et,Gt,Lt,Dt]of he){let ne=new Ii((Math.hypot(Lt,Dt)+.08)*k,.19*k,.009);ne.rotateZ(Math.atan2(Dt,Lt)),ne.translate((Et+(It-(C.length-1)/2)*1.62)*k,Gt*k,0),_t.push(ne)}});let vt=f(z,z_(_t),rt,nt,ot,At);return vt.castShadow=!1,vt.receiveShadow=!1,vt}let M=["2011","450","200","120","100","191448957","1402025"].map(z=>{let C=A(e,z,1.29-(z.length-1)*.144,1.48,.472,.178,h);return C.visible=!1,C}),w=x(e,-1.28,1.48,.474,.08,.08,.02,.009,h),T=[];[..."C%\u2190\xF7789\xD7456\u2212123+0.0="].forEach((z,C)=>{if(C===18)return;let nt=(C%4-1.5)*.768+(C===16?.384:C===17?.768:0),ot=.45-Math.floor(C/4)*.574,At=new Bn;At.position.set(nt,ot,.4),e.add(At);let k=C===19||C===0?l:C%4===3||C<4?a:o;x(At,0,0,0,C===16?1.45:.69,.51,.25,.091,k),A(At,z,0,0,.129,.121,s),T.push(At)});let g=new aa().load(O_,t);g.colorSpace=An;let b=new ao({map:g,side:mi,roughness:1,emissive:3420969}),P=new Bn;e.add(P),P.position.set(0,2.14,.36);let E=64,U=2.21,D=new ur(U,1,1,E),L=f(P,D,b,0,0,0);L.frustumCulled=!1;let B=n(3427392),H=[],q=[];for(let z=0;z<17;z++){let C=new Bn;if(P.add(C),H.push(C),z===0){for(let nt of["2011","450","200","120","100","191448957","1402025"])q.push(A(C,nt,0,0,0,.047,B));continue}if(z===1||z===12){x(C,0,0,0,1.85,.016,.003,.001,B);continue}for(let nt=0;nt<2;nt++){let ot=nt?.22+z%3*.05:.53+z%5*.09,At=f(C,new Ii(ot,.031,.005),B,nt?.92-ot/2:-.92+ot/2,0,0);At.castShadow=!1}}function O(z){let C=D.attributes.position,nt=ot=>[1.6*Math.sin(ot/1.6),1.6*(1-Math.cos(ot/1.6))+.32*ot];for(let ot=0;ot<=E;ot++){let[At,k]=nt(z*(1-ot/E));C.setXYZ(2*ot,-U/2,At,k),C.setXYZ(2*ot+1,U/2,At,k)}C.needsUpdate=!0,D.computeVertexNormals(),H.forEach((ot,At)=>{let k=z-.16-At*.136;if(ot.visible=k>.04,!ot.visible)return;let[rt,_t]=nt(k),vt=Math.atan2(Math.sin(k/1.6)+.32,Math.cos(k/1.6));ot.rotation.x=vt,ot.position.set(0,rt-.009*Math.sin(vt),_t+.009*Math.cos(vt))})}let J=-1;return{root:e,update(z){let{spread:C,tape:nt,digit:ot,press:At}=z;q.forEach((k,rt)=>k.visible=rt===ot),T.forEach((k,rt)=>{k.position.z=.446-(rt===18?At*.115:0)+C*(.43+.19*(rt%4)+.1*Math.sin(rt*9)),k.rotation.x=C*(rt%2?.14:-.17),k.rotation.z=C*.045*Math.cos(rt)}),Math.abs(nt-J)>.001&&(O(nt),J=nt),M.forEach((k,rt)=>k.visible=rt===ot),w.visible=ot!==5}}}vi.registerPlugin(Xt);var V_=document.querySelector("#stage"),il=[...document.querySelectorAll("section")],Ds=matchMedia("(prefers-reduced-motion: reduce)"),$u=matchMedia("(max-width:940px)"),Vo=new iu({alpha:!0,antialias:!0,powerPreference:"low-power"});V_.append(Vo.domElement);Vo.shadowMap.enabled=!0;Vo.shadowMap.type=ls;var sl=new ea,Ku=new as(-1,1,1,-1,.1,100);Ku.position.z=24;var jr=new co(16775406,2.35);jr.position.set(-5,8,10);jr.castShadow=!0;jr.shadow.mapSize.set(1024,1024);Object.assign(jr.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:32});jr.shadow.normalBias=.018;var Qu=new co(11927514,2.45);Qu.position.set(4,1,-4);sl.add(jr,Qu,new ca(16777215,11326133,1.59));var Xd=new Bn;sl.add(Xd);Xd.add(jr,jr.target,Qu,Qu.target);var kd=!1;function H_(){kd||(kd=!0,requestAnimationFrame(()=>{kd=!1,Vo.render(sl,Ku)}))}var G_=k_(sl,H_);document.body.classList.add("motion");var W_=1,ju={press:0},Go=new kn(new ur(6,1.05),new pi({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 p=v-.5;gl_FragColor=vec4(.01,.10,.06,.25*exp(-18.*dot(p,p)));}"}));sl.add(Go);var Gd=[[.267,-.46,.37,-.29,1,0,.84],[.739,-.72,-.56,.32,.92,.98,1.2],[.26,-.32,.04,-.075,.88,0,1.68],[.74,-.58,-.46,.42,.97,.08,.68],[-.23,-1.3,2,-.6,.42,0,.25],[.74,-.38,-.4,.24,.98,0,1.11]],Vd=["#edf3e9","#063f33","#faf9f0","#103d31","#f3f5eb","#062f26"],VT=document.querySelector("#track"),HT=document.querySelector("#number"),nl=[],Ti=0,br=0,Qr=1,Hd=0,Wd={x:0,y:0};function WT(){br=innerWidth,Ti=innerHeight,Vo.setPixelRatio(Math.min(devicePixelRatio,$u.matches?1.45:1.55)),Vo.setSize(br,Ti),Qr=$u.matches?Math.min(br*.84,430)/6.65:Math.min(br*.46/5.8,(Ti-125)/6.45),Object.assign(Ku,{left:-br/2/Qr,right:br/2/Qr,top:Ti/2/Qr,bottom:-Ti/2/Qr}),Ku.updateProjectionMatrix(),nl=il.map(r=>r.offsetTop+r.offsetHeight/2)}var XT=vi.parseEase("power2.inOut");function rl(){let r=scrollY+Ti/2,t=0;for(;t<4&&r>=nl[t+1];)t++;let e=go.clamp((r-nl[t])/(nl[t+1]-nl[t]),0,1),n=Ds.matches?Math.round(e):XT(e),i=$u.matches;Hd=t+Math.round(e),i&&(Hd=il.findLastIndex(A=>A.offsetTop<=scrollY+Ti*.83));let s=Math.max(0,Hd),o=i?Gd[s]:Gd[t].map((A,M)=>go.lerp(A,Gd[t+1][M],n)),[a,l,c,u,d,h,f]=o,p=Ds.matches||i?0:Math.sin(n*Math.PI),x=i?Ti/2-(il[s].offsetTop-scrollY+72+Math.min(br*.84,430)*.5):-30,m=i&&!Ds.matches?go.clamp((scrollY-il[s].offsetTop)/Ti,-1,1):0,_=G_.root;_.position.set(i?0:(a-.5)*br/Qr,x/Qr-.18-(i?s===2?.27:0:Math.max(0,1-Math.abs(t+n-2))*.27),0),Xd.position.copy(_.position),_.rotation.set(l+Wd.y,c+Wd.x+p*(t%2?-1:1)*1.23+m,u+p*.32),_.scale.setScalar(d*(1-.21*p)*(i?.95:1)),Go.position.copy(_.position),Go.position.z=-5,Go.position.y-=3.12*_.scale.x,Go.scale.copy(_.scale);let v=[0,0,W_,5,0,6][s];if(G_.update({spread:h+p*.63,tape:f-ju.press*.3,digit:v,press:ju.press}),_.visible=i?s!==4&&Math.abs(x)<Ti/2+Qr*3.8:!0,Go.visible=_.visible,i)document.body.style.backgroundColor=Vd[s];else{let A=Ds.matches?n:vi.utils.clamp(0,1,(e-.27)/.46);document.body.style.backgroundColor=vi.utils.interpolate(Vd[t],Vd[t+1],A)}HT.textContent="0"+(s+1),VT.style.transform="scaleX("+scrollY/Math.max(1,document.documentElement.scrollHeight-Ti)+")",H_()}function th(){WT(),rl()}th();Xt.create({start:0,end:"max",onUpdate:rl,onRefresh:th});il.forEach((r,t)=>{let e=r.querySelectorAll(".copy,.team");Ds.matches||vi.matchMedia().add("(min-width:941px)",()=>{vi.timeline({scrollTrigger:{trigger:r,start:"top bottom",end:"bottom top",scrub:!0}}).fromTo(e,{opacity:0,y:70,clipPath:"inset(0 0 95% 0)"},{opacity:1,clipPath:"inset(0 0 0% 0)",y:0,duration:.34,ease:"power1.inOut"}).to(e,{opacity:1,duration:.32}).to(e,{opacity:0,y:-60,clipPath:"inset(90% 0 0 0)",duration:.34,ease:"power1.inOut"})})});Ds.matches||(vi.from(V_,{opacity:0,duration:.65}),window.addEventListener("pointermove",r=>{r.pointerType!=="mouse"||$u.matches||vi.to(Wd,{x:(r.clientX/br-.5)*.24,y:(r.clientY/Ti-.5)*.18,duration:.48,ease:"power2.out",overwrite:!0,onUpdate:rl})}));document.querySelectorAll("[data-price]").forEach((r,t)=>r.addEventListener("click",()=>{W_=t+1,Ds.matches||(vi.killTweensOf(ju),vi.fromTo(ju,{press:0},{press:1,duration:.16,yoyo:!0,repeat:1,onUpdate:rl})),rl()}));new ResizeObserver(()=>{th(),Xt.refresh()}).observe(document.querySelector("main"));window.addEventListener("resize",th);document.fonts.ready.then(()=>Xt.refresh());})();
