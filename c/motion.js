(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var wm=0,Tf=1,Am=2;var Ss=1,Em=2,Po=3,Hr=0,Nn=1,Xn=2,bs=0,Io=1,wf=2,Af=3,Ef=4,Cm=5;var Ts=100,Rm=101,Pm=102,Im=103,Lm=104,Dm=200,Nm=201,Um=202,Fm=203,Cf=204,Rf=205,Om=206,Bm=207,zm=208,km=209,Gm=210,Vm=211,Hm=212,Wm=213,Xm=214,gc=0,_c=1,xc=2,fo=3,vc=4,yc=5,Mc=6,Sc=7,Pf=0,qm=1,Ym=2,Ji=0,If=1,Lf=2,Df=3,Nf=4,Uf=5,Ff=6,Of=7;var Bf=300,gr=301,Wr=302,Ha=303,Wa=304,bc=1e3,Wi=1001,Tc=1002,Oe=1003,jc=1004;var zf=1005;var Ln=1006,Zm=1007;var ws=1008;var qn=1009,kf=1010,Gf=1011,Lo=1012,tu=1013,Ui=1014,Yn=1015,Fi=1016,eu=1017,nu=1018,As=1020,Vf=35902,Hf=35899,Wf=1021,Xf=1022,Oi=1023,qi=1026,$i=1027,qf=1028,iu=1029,Xr=1030,ru=1031;var su=1033,Xa=33776,qa=33777,Ya=33778,Za=33779,ou=35840,au=35841,lu=35842,cu=35843,uu=36196,hu=37492,fu=37496,du=37488,pu=37489,Ja=37490,mu=37491,gu=37808,_u=37809,xu=37810,vu=37811,yu=37812,Mu=37813,Su=37814,bu=37815,Tu=37816,wu=37817,Au=37818,Eu=37819,Cu=37820,Ru=37821,Pu=36492,Iu=36494,Lu=36495,Du=36283,Nu=36284,$a=36285,Uu=36286;var _a=2300,wc=2301,dc=2302,pf=2303,mf=2400,gf=2401,_f=2402;var Jm=3200;var Fu=0,$m=1,_r="",In="srgb",xa="srgb-linear",va="linear",ve="srgb";var pc=7680;var Km=519,Qm=512,jm=513,tg=514,Yf=515,eg=516,ng=517,Zf=518,Jf=519,ig=35044;var $f="300 es",_i=2e3,po=2001;function tx(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var ex={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ex.Float16Array=Float16Array);function nx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function mo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function rg(){let r=mo("canvas");return r.style.display="block",r}var Xp={},go=null;function Kf(...r){let t="THREE."+r.shift();go?go("log",t,...r):console.log(t,...r)}function sg(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Yt(...r){r=sg(r);let t="THREE."+r.shift();if(go)go("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function qt(...r){r=sg(r);let t="THREE."+r.shift();if(go)go("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Xi(...r){let t=r.join(" ");t in Xp||(Xp[t]=!0,Yt(...r))}function og(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var ag={[gc]:gc,[xc]:Mc,[vc]:vc,[fo]:yc,[_c]:_c,[Mc]:xc,[Sc]:Sc,[yc]:fo},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qp=1234567,da=Math.PI/180,_o=180/Math.PI;function Es(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ie(r,t,e){return Math.max(t,Math.min(e,r))}function Qf(r,t){return(r%t+t)%t}function ix(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function rx(r,t,e){return r!==t?(e-r)/(t-r):0}function pa(r,t,e){return(1-e)*r+e*t}function sx(r,t,e,n){return pa(r,t,1-Math.exp(-e*n))}function ox(r,t=1){return t-Math.abs(Qf(r,t*2)-t)}function ax(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function lx(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function cx(r,t){return r+Math.floor(Math.random()*(t-r+1))}function ux(r,t){return r+Math.random()*(t-r)}function hx(r){return r*(.5-Math.random())}function fx(r){r!==void 0&&(qp=r);let t=qp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dx(r){return r*da}function px(r){return r*_o}function mx(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function gx(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Ka(r){return Math.pow(2,Math.floor(Math.log2(r)))}function _x(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),d=o((t-n)/2),h=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*u,l*f,l*d,a*c);break;case"YZY":r.set(l*d,a*u,l*f,a*c);break;case"ZXZ":r.set(l*f,l*d,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*h,a*c);break;case"YXY":r.set(l*h,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*h,a*u,a*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function jf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lg(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=jf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function cg(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=jf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Ou={DEG2RAD:da,RAD2DEG:_o,generateUUID:Es,clamp:ie,euclideanModulo:Qf,mapLinear:ix,inverseLerp:rx,lerp:pa,damp:sx,pingpong:ox,smoothstep:ax,smootherstep:lx,randInt:cx,randFloat:ux,randFloatSpread:hx,seededRandom:fx,degToRad:dx,radToDeg:px,isPowerOfTwo:mx,ceilPowerOfTwo:gx,floorPowerOfTwo:Ka,setQuaternionFromProperEuler:_x,normalize:cg,denormalize:lg},sd=class sd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sd.prototype.isVector2=!0;var Tt=sd,Zi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],d=s[o+0],h=s[o+1],p=s[o+2],_=s[o+3];if(f!==_||l!==d||c!==h||u!==p){let m=l*d+c*h+u*p+f*_;m<0&&(d=-d,h=-h,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);x=Math.sin(x*y)/b,a=Math.sin(a*y)/b,l=l*x+d*a,c=c*x+h*a,u=u*x+p*a,f=f*x+_*a}else{l=l*x+d*a,c=c*x+h*a,u=u*x+p*a,f=f*x+_*a;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=s[o],d=s[o+1],h=s[o+2],p=s[o+3];return t[e]=a*p+u*f+l*h-c*d,t[e+1]=l*p+u*d+c*f-a*h,t[e+2]=c*p+u*h+a*d-l*f,t[e+3]=u*p-a*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(s/2),d=l(n/2),h=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},od=class od{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=i+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vh.copy(this).projectOnVector(t),this.sub(Vh)}reflect(t){return this.sub(Vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};od.prototype.isVector3=!0;var V=od,Vh=new V,Yp=new Zi,ad=class ad{constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],_=i[0],m=i[3],x=i[6],y=i[1],b=i[4],v=i[7],A=i[2],S=i[5],g=i[8];return s[0]=o*_+a*y+l*A,s[3]=o*m+a*b+l*S,s[6]=o*x+a*v+l*g,s[1]=c*_+u*y+f*A,s[4]=c*m+u*b+f*S,s[7]=c*x+u*v+f*g,s[2]=d*_+h*y+p*A,s[5]=d*m+h*b+p*S,s[8]=d*x+h*v+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,p=e*f+n*d+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(u*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=h*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(t,e)),this}rotate(t){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-t)),this}translate(t,e){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ad.prototype.isMatrix3=!0;var jt=ad,Hh=new jt,Zp=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xx(){let r={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ve&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(i.r=ho(i.r),i.g=ho(i.g),i.b=ho(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_r?va:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[xa]:{primaries:t,whitePoint:n,transfer:va,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),r}var de=xx();function fr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ho(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ks,Ac=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ks===void 0&&(Ks=mo("canvas")),Ks.width=t.width,Ks.height=t.height;let i=Ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=fr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fr(e[n]/255)*255):e[n]=fr(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vx=0,xo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Wh(i[o].image)):s.push(Wh(i[o]))}else s=Wh(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Wh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ac.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var yx=0,Xh=new V,Dn=class r extends Yi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Wi,i=Wi,s=Ln,o=ws,a=Oi,l=qn,c=r.DEFAULT_ANISOTROPY,u=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Es(),this.name="",this.source=new xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bc:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case Tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bc:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case Tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Bf;Dn.DEFAULT_ANISOTROPY=1;var ld=class ld{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(h+1)/2,A=(x+1)/2,S=(u+d)/4,g=(f+_)/4,M=(p+m)/4;return b>v&&b>A?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=S/n,s=g/n):v>A?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=S/i,s=M/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=g/s,i=M/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ld.prototype.isVector4=!0;var Ee=ld,Ec=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Dn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new xo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Ec{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ya=class extends Dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends Dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qc=class Qc{constructor(t,e,n,i,s,o,a,l,c,u,f,d,h,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,f,d,h,p,_,m)}set(t,e,n,i,s,o,a,l,c,u,f,d,h,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=s,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=d,x[3]=h,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Qs.setFromMatrixColumn(t,0).length(),s=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*u,h=o*f,p=a*u,_=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+h*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,p=c*u,_=c*f;e[0]=d+_*a,e[4]=p*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,p=c*u,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=p+h*a,e[1]=h+p*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,h=o*f,p=a*u,_=a*f;e[0]=l*u,e[4]=p*c-h,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=h*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,h=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=_-d*f,e[8]=p*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,h=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+_,e[5]=o*u,e[9]=h*f-p,e[2]=p*f-h,e[6]=a*u,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mx,t,Sx)}lookAt(t,e,n){let i=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Lr.crossVectors(n,ni),Lr.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Lr.crossVectors(n,ni)),Lr.normalize(),kl.crossVectors(ni,Lr),i[0]=Lr.x,i[4]=kl.x,i[8]=ni.x,i[1]=Lr.y,i[5]=kl.y,i[9]=ni.y,i[2]=Lr.z,i[6]=kl.z,i[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],_=n[6],m=n[10],x=n[14],y=n[3],b=n[7],v=n[11],A=n[15],S=i[0],g=i[4],M=i[8],P=i[12],E=i[1],N=i[5],D=i[9],I=i[13],F=i[2],W=i[6],J=i[10],z=i[14],H=i[3],k=i[7],R=i[11],et=i[15];return s[0]=o*S+a*E+l*F+c*H,s[4]=o*g+a*N+l*W+c*k,s[8]=o*M+a*D+l*J+c*R,s[12]=o*P+a*I+l*z+c*et,s[1]=u*S+f*E+d*F+h*H,s[5]=u*g+f*N+d*W+h*k,s[9]=u*M+f*D+d*J+h*R,s[13]=u*P+f*I+d*z+h*et,s[2]=p*S+_*E+m*F+x*H,s[6]=p*g+_*N+m*W+x*k,s[10]=p*M+_*D+m*J+x*R,s[14]=p*P+_*I+m*z+x*et,s[3]=y*S+b*E+v*F+A*H,s[7]=y*g+b*N+v*W+A*k,s[11]=y*M+b*D+v*J+A*R,s[15]=y*P+b*I+v*z+A*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],p=t[3],_=t[7],m=t[11],x=t[15],y=l*h-c*d,b=a*h-c*f,v=a*d-l*f,A=o*h-c*u,S=o*d-l*u,g=o*f-a*u;return e*(_*y-m*b+x*v)-n*(p*y-m*A+x*S)+i*(p*b-_*A+x*g)-s*(p*v-_*S+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],p=t[12],_=t[13],m=t[14],x=t[15],y=e*a-n*o,b=e*l-i*o,v=e*c-s*o,A=n*l-i*a,S=n*c-s*a,g=i*c-s*l,M=u*_-f*p,P=u*m-d*p,E=u*x-h*p,N=f*m-d*_,D=f*x-h*_,I=d*x-h*m,F=y*I-b*D+v*N+A*E-S*P+g*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/F;return t[0]=(a*I-l*D+c*N)*W,t[1]=(i*D-n*I-s*N)*W,t[2]=(_*g-m*S+x*A)*W,t[3]=(d*S-f*g-h*A)*W,t[4]=(l*E-o*I-c*P)*W,t[5]=(e*I-i*E+s*P)*W,t[6]=(m*v-p*g-x*b)*W,t[7]=(u*g-d*v+h*b)*W,t[8]=(o*D-a*E+c*M)*W,t[9]=(n*E-e*D-s*M)*W,t[10]=(p*S-_*v+x*y)*W,t[11]=(f*v-u*S-h*y)*W,t[12]=(a*P-o*N-l*M)*W,t[13]=(e*N-n*P+i*M)*W,t[14]=(_*b-p*A-m*y)*W,t[15]=(u*A-f*b+d*y)*W,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,p=s*f,_=o*u,m=o*f,x=a*f,y=l*c,b=l*u,v=l*f,A=n.x,S=n.y,g=n.z;return i[0]=(1-(_+x))*A,i[1]=(h+v)*A,i[2]=(p-b)*A,i[3]=0,i[4]=(h-v)*S,i[5]=(1-(d+x))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(p+b)*g,i[9]=(m-y)*g,i[10]=(1-(d+_))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Qs.set(i[0],i[1],i[2]).length(),a=Qs.set(i[4],i[5],i[6]).length(),l=Qs.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Ci.copy(this);let c=1/o,u=1/a,f=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=f,Ci.elements[9]*=f,Ci.elements[10]*=f,e.setFromRotationMatrix(Ci),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=_i,l=!1){let c=this.elements,u=2*s/(e-t),f=2*s/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i),p,_;if(l)p=s/(o-s),_=o*s/(o-s);else if(a===_i)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===po)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=_i,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),h=-(n+i)/(n-i),p,_;if(l)p=1/(o-s),_=o/(o-s);else if(a===_i)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===po)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qc.prototype.isMatrix4=!0;var Le=Qc,Qs=new V,Ci=new Le,Mx=new V(0,0,0),Sx=new V(1,1,1),Lr=new V,kl=new V,ni=new V,$p=new Le,Kp=new Zi,dr=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],d=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $p.makeRotationFromQuaternion(t),this.setFromRotationMatrix($p,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kp.setFromEuler(this),this.setFromQuaternion(Kp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bx=0,Qp=new V,js=new Zi,ar=new Le,Gl=new V,la=new V,Tx=new V,wx=new Zi,jp=new V(1,0,0),tm=new V(0,1,0),em=new V(0,0,1),nm={type:"added"},Ax={type:"removed"},to={type:"childadded",child:null},qh={type:"childremoved",child:null},Yh=!0,Zh=!0,Wn=class r extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new V,e=new dr,n=new Zi,i=new V(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new jt}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=Yh,this.matrixWorldAutoUpdate=Zh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(jp,t)}rotateY(t){return this.rotateOnAxis(tm,t)}rotateZ(t){return this.rotateOnAxis(em,t)}translateOnAxis(t,e){return Qp.copy(t).applyQuaternion(this.quaternion),this.position.add(Qp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jp,t)}translateY(t){return this.translateOnAxis(tm,t)}translateZ(t){return this.translateOnAxis(em,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gl.copy(t):Gl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(la,Gl,this.up):ar.lookAt(Gl,la,this.up),this.quaternion.setFromRotationMatrix(ar),i&&(ar.extractRotation(i.matrixWorld),js.setFromRotationMatrix(ar),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nm),to.child=t,this.dispatchEvent(to),to.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ax),qh.child=t,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ar.multiply(t.parent.matrixWorld)),t.applyMatrix4(ar),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nm),to.child=t,this.dispatchEvent(to),to.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,t,Tx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,wx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zh=t}};Wn.DEFAULT_UP=new V(0,1,0);var hn=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ex={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ex)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},us={h:0,s:0,l:0};function Jh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=de.workingColorSpace){if(t=Qf(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Jh(o,s,t+1/3),this.g=Jh(o,s,t),this.b=Jh(o,s,t-1/3)}return de.colorSpaceToWorking(this,i),this}setStyle(t,e=In){function n(s){s!==void 0&&parseFloat(s)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=ug[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}copyLinearToSRGB(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return de.workingToColorSpace(yn.copy(this),t),Math.round(ie(yn.r*255,0,255))*65536+Math.round(ie(yn.g*255,0,255))*256+Math.round(ie(yn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(yn.copy(this),e);let n=yn.r,i=yn.g,s=yn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=In){de.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,i=yn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(us),Ri.s===0&&(Ri.h=us.h),us.s===0&&(us.h=Ri.h);let n=pa(Ri.h,us.h,e),i=pa(Ri.s,us.s,e),s=pa(Ri.l,us.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new he;he.NAMES=ug;var Sa=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new V,lr=new V,$h=new V,cr=new V,eo=new V,no=new V,im=new V,Kh=new V,Qh=new V,jh=new V,tf=new Ee,ef=new Ee,nf=new Ee,ba=class r{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Pi.subVectors(t,e),i.cross(Pi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Pi.subVectors(i,e),lr.subVectors(n,e),$h.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(lr),l=Pi.dot($h),c=lr.dot(lr),u=lr.dot($h),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,p=(o*u-a*l)*d;return s.set(1-h-p,p,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cr.x),l.addScaledVector(o,cr.y),l.addScaledVector(a,cr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return tf.setScalar(0),ef.setScalar(0),nf.setScalar(0),tf.fromBufferAttribute(t,e),ef.fromBufferAttribute(t,n),nf.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(tf,s.x),o.addScaledVector(ef,s.y),o.addScaledVector(nf,s.z),o}static isFrontFacing(t,e,n,i){return Pi.subVectors(n,e),lr.subVectors(t,e),Pi.cross(lr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Pi.cross(lr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;eo.subVectors(i,n),no.subVectors(s,n),Kh.subVectors(t,n);let l=eo.dot(Kh),c=no.dot(Kh);if(l<=0&&c<=0)return e.copy(n);Qh.subVectors(t,i);let u=eo.dot(Qh),f=no.dot(Qh);if(u>=0&&f<=u)return e.copy(i);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(eo,o);jh.subVectors(t,s);let h=eo.dot(jh),p=no.dot(jh);if(p>=0&&h<=p)return e.copy(s);let _=h*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(no,a);let m=u*p-h*f;if(m<=0&&f-u>=0&&h-p>=0)return im.subVectors(s,i),a=(f-u)/(f-u+(h-p)),e.copy(i).addScaledVector(im,a);let x=1/(m+_+d);return o=_*x,a=d*x,e.copy(n).addScaledVector(eo,o).addScaledVector(no,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fr=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(s,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vl.copy(n.boundingBox)),Vl.applyMatrix4(t.matrixWorld),this.union(Vl)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ca),Hl.subVectors(this.max,ca),io.subVectors(t.a,ca),ro.subVectors(t.b,ca),so.subVectors(t.c,ca),!rf(Cx,io,ro,so,Hl)))return!1;Dr.subVectors(ro,io),Nr.subVectors(so,ro),hs.subVectors(io,so);let e=[0,-Dr.z,Dr.y,0,-Nr.z,Nr.y,0,-hs.z,hs.y,Dr.z,0,-Dr.x,Nr.z,0,-Nr.x,hs.z,0,-hs.x,-Dr.y,Dr.x,0,-Nr.y,Nr.x,0,-hs.y,hs.x,0];return rf(e,io,ro,so,Hl)?(Wl.crossVectors(Dr,Nr),e=[Wl.x,Wl.y,Wl.z],rf(e,io,ro,so,Hl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ur),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ur=[new V,new V,new V,new V,new V,new V,new V,new V],Ii=new V,Vl=new Fr,io=new V,ro=new V,so=new V,Dr=new V,Nr=new V,hs=new V,ca=new V,Hl=new V,Wl=new V,fs=new V,Cx=[1,0,0,0,1,0,0,0,1];function rf(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){fs.fromArray(r,s);let a=i.x*Math.abs(fs.x)+i.y*Math.abs(fs.y)+i.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),u=n.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var $e=new V,Xl=new Tt,Rx=0,xi=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ig,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?jf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xl.fromBufferAttribute(this,e),Xl.applyMatrix3(t),this.setXY(e,Xl.x,Xl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cg(t,this.array)}};var yo=class extends xi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mo=class extends xi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends xi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Px=new Fr,ua=new V,sf=new V,So=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Px.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let e=ua.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ua,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(sf)),this.expandByPoint(ua.copy(t.center).sub(sf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ix=0,gi=new Le,of=new Wn,oo=new V,ii=new Fr,ha=new Fr,Vi=new V,ql=new V,Yl=new V,fn=class r extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tx(t)?Mo:yo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return of.lookAt(t),of.updateMatrix(),this.applyMatrix4(of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(ql.addVectors(this.boundingBox.min,ii.min),Yl.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(ql),this.boundingBox.expandByPoint(Yl)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ha.setFromBufferAttribute(a),this.morphTargetsRelative?(ql.addVectors(ii.min,ha.min),Yl.addVectors(ii.max,ha.max),ii.expandByPoint(ql),ii.expandByPoint(Yl)):(ii.expandByPoint(ha.min),ii.expandByPoint(ha.max))}ii.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Vi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Vi));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Vi.fromBufferAttribute(a,c),l&&(oo.fromBufferAttribute(t,c),Vi.add(oo)),i=Math.max(i,n.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new V,l[P]=new V;let u=new V,f=new V,d=new V,h=new Tt,p=new Tt,_=new Tt,m=new V,x=new V;function y(P,E,N){c[P]=c[E]=c[N]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,N),h.fromBufferAttribute(s,P),p.fromBufferAttribute(s,E),_.fromBufferAttribute(s,N),f.sub(u),d.sub(u),p.sub(h),_.sub(h);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(D),x.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(D),a[P].add(m),a[E].add(m),a[N].add(m),l[P].add(x),l[E].add(x),l[N].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,E=b.length;P<E;++P){let N=b[P],D=N.start,I=N.count;for(let F=D,W=Math.min(t.count,D+I);F<W;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new V,A=new V,S=new V,g=new V;function M(P){S.fromBufferAttribute(i,P),g.copy(S);let E=a[P];v.copy(E),v.sub(S.multiplyScalar(S.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),A.crossVectors(g,E);let D=A.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,D)}for(let P=0,E=n.count;P<E;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,f=new V;if(t)for(let d=0,h=t.count;d<h;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let x=0;x<u;x++)d[p++]=c[h++]}return new xi(d,u,f)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var af=new V,Lx=new V,Dx=new jt,Li=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=af.subVectors(n,e).cross(Lx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(af),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dx.getNormalMatrix(t),i=this.coplanarPoint(af).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nx=0,Or=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Io,this.side=Hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=Rf,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pc,this.stencilZFail=pc,this.stencilZPass=pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hr=new V,lf=new V,Zl=new V,Jl=new V,Rc=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hr.copy(this.origin).addScaledVector(this.direction,e),hr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){lf.copy(t).add(e).multiplyScalar(.5),Zl.copy(e).sub(t).normalize(),Jl.copy(this.origin).sub(lf);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Zl),a=Jl.dot(this.direction),l=-Jl.dot(Zl),c=Jl.lengthSq(),u=Math.abs(1-o*o),f,d,h,p;if(u>0)if(f=o*l-a,d=o*a-l,p=s*u,f>=0)if(d>=-p)if(d<=p){let _=1/u;f*=_,d*=_,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(lf).addScaledVector(Zl,d),h}intersectSphere(t,e){if(t.radius<0)return null;hr.subVectors(t.center,this.origin);let n=hr.dot(this.direction),i=hr.dot(hr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hr)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,d=t.y-o.y,h=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=n.x-o.x,y=n.y-o.y,b=n.z-o.z,v=Math.abs(l),A=Math.abs(c),S=Math.abs(u),g,M,P,E,N,D,I,F,W,J,z,H;if(v>=A&&v>=S?(P=l,D=f,W=p,H=x,l>=0?(g=c,M=u,E=d,N=h,I=_,F=m,J=y,z=b):(g=u,M=c,E=h,N=d,I=m,F=_,J=b,z=y)):A>=S?(P=c,D=d,W=_,H=y,c>=0?(g=u,M=l,E=h,N=f,I=m,F=p,J=b,z=x):(g=l,M=u,E=f,N=h,I=p,F=m,J=x,z=b)):(P=u,D=h,W=m,H=b,u>=0?(g=l,M=c,E=f,N=d,I=p,F=_,J=x,z=y):(g=c,M=l,E=d,N=f,I=_,F=p,J=y,z=x)),P===0)return null;let k=g/P,R=M/P,et=1/P,ht=E-k*D,Ct=N-R*D,Y=I-k*W,ut=F-R*W,xt=J-k*H,wt=z-R*H,pt=xt*ut-wt*Y,Lt=ht*wt-Ct*xt,ee=Y*Ct-ut*ht;if(i){if(pt<0||Lt<0||ee<0)return null}else if((pt<0||Lt<0||ee<0)&&(pt>0||Lt>0||ee>0))return null;let Ut=pt+Lt+ee;if(Ut===0)return null;let Gt=et*(pt*D+Lt*W+ee*H);return(Ut>0?Gt<0:Gt>0)?null:this.at(Gt/Ut,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bo=class extends Or{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=Pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rm=new Le,ds=new Rc,$l=new So,sm=new V,Kl=new V,Ql=new V,jl=new V,om=new V,am=new V,lm=new V,tc=new Tt,ec=new Tt,nc=new Tt,cf=new Ee,ic=new Ee,cm=new V,rc=new V,Mn=class extends Wn{constructor(t=new fn,e=new bo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){ic.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(cf.fromBufferAttribute(o[c],e),a?ic.addScaledVector(cf,f):ic.addScaledVector(cf.sub(n),f))}n.add(ic)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(s),ds.copy(t.ray).recast(t.near),!($l.containsPoint(ds.origin)===!1&&(ds.intersectSphere($l,sm)===null||ds.origin.distanceToSquared(sm)>(t.far-t.near)**2))&&(rm.copy(s).invert(),ds.copy(t.ray).applyMatrix4(rm),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=o[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,A=b;v<A;v+=3){let S=a.getX(v),g=a.getX(v+1),M=a.getX(v+2);i=sc(this,x,t,n,c,u,f,S,g,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=p,x=_;m<x;m+=3){let y=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);i=sc(this,o,t,n,c,u,f,y,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=o[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,A=b;v<A;v+=3){let S=v,g=v+1,M=v+2;i=sc(this,x,t,n,c,u,f,S,g,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=p,x=_;m<x;m+=3){let y=m,b=m+1,v=m+2;i=sc(this,o,t,n,c,u,f,y,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Ux(r,t,e,n,i,s,o,a){let l;if(t.side===Nn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Hr,a),l===null)return null;rc.copy(a),rc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(rc);return c<e.near||c>e.far?null:{distance:c,point:rc.clone(),object:r}}function sc(r,t,e,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,Kl),r.getVertexAttribute("position",l,Ql),r.getVertexAttribute("position",c,jl);let u=Ux(r,t,e,n,Kl,Ql,jl,cm);if(u){let f=new V;ba.getBarycoord(cm,Kl,Ql,jl,f),i&&(r.getVertexAttribute("uv",a,tc),r.getVertexAttribute("uv",l,ec),r.getVertexAttribute("uv",c,nc),u.uv=new Tt().addScaledVector(tc,f.x).addScaledVector(ec,f.y).addScaledVector(nc,f.z)),s&&(r.getVertexAttribute("uv1",a,tc),r.getVertexAttribute("uv1",l,ec),r.getVertexAttribute("uv1",c,nc),u.uv1=new Tt().addScaledVector(tc,f.x).addScaledVector(ec,f.y).addScaledVector(nc,f.z)),o&&(r.getVertexAttribute("normal",a,om),r.getVertexAttribute("normal",l,am),r.getVertexAttribute("normal",c,lm),u.normal=new V().addScaledVector(om,f.x).addScaledVector(am,f.y).addScaledVector(lm,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};ba.getNormal(Kl,Ql,jl,d.normal),u.face=d,u.barycoord=f}return u}var Pc=class extends Dn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Oe,u=Oe,f,d){super(null,o,a,l,c,u,i,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=new So,Fx=new Tt(.5,.5),oc=new V,Br=class{constructor(t=new Li,e=new Li,n=new Li,i=new Li,s=new Li,o=new Li){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],p=s[8],_=s[9],m=s[10],x=s[11],y=s[12],b=s[13],v=s[14],A=s[15];if(i[0].setComponents(c-o,h-u,x-p,A-y).normalize(),i[1].setComponents(c+o,h+u,x+p,A+y).normalize(),i[2].setComponents(c+a,h+f,x+_,A+b).normalize(),i[3].setComponents(c-a,h-f,x-_,A-b).normalize(),n)i[4].setComponents(l,d,m,v).normalize(),i[5].setComponents(c-l,h-d,x-m,A-v).normalize();else if(i[4].setComponents(c-l,h-d,x-m,A-v).normalize(),e===_i)i[5].setComponents(c+l,h+d,x+m,A+v).normalize();else if(e===po)i[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=Fx.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(oc.x=i.normal.x>0?t.max.x:t.min.x,oc.y=i.normal.y>0?t.max.y:t.min.y,oc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(oc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},um=new Le,Ic=class r{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];um.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Br),n[i].setFromProjectionMatrix(um,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Br),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Ta=class extends Dn{constructor(t=[],e=gr,n,i,s,o,a,l,c,u){super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var pr=class extends Dn{constructor(t,e,n=Ui,i,s,o,a=Oe,l=Oe,c,u=qi,f=1){if(u!==qi&&u!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wa=class extends pr{constructor(t,e=Ui,n=gr,i,s,o=Oe,a=Oe,l,c=qi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,i,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Di=class r extends fn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2));function p(_,m,x,y,b,v,A,S,g,M,P){let E=v/g,N=A/M,D=v/2,I=A/2,F=S/2,W=g+1,J=M+1,z=0,H=0,k=new V;for(let R=0;R<J;R++){let et=R*N-I;for(let ht=0;ht<W;ht++){let Ct=ht*E-D;k[_]=Ct*y,k[m]=et*b,k[x]=F,c.push(k.x,k.y,k.z),k[_]=0,k[m]=0,k[x]=S>0?1:-1,u.push(k.x,k.y,k.z),f.push(ht/g),f.push(1-R/M),z+=1}}for(let R=0;R<M;R++)for(let et=0;et<g;et++){let ht=d+et+W*R,Ct=d+et+W*(R+1),Y=d+(et+1)+W*(R+1),ut=d+(et+1)+W*R;l.push(ht,Ct,ut),l.push(Ct,Y,ut),H+=6}a.addGroup(h,H,P),h+=H,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gs=class r extends fn{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],f=[],d=[],h=[],p=0,_=[],m=n/2,x=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(h,2));function y(){let v=new V,A=new V,S=0,g=(e-t)/n;for(let M=0;M<=s;M++){let P=[],E=M/s,N=E*(e-t)+t;for(let D=0;D<=i;D++){let I=D/i,F=I*l+a,W=Math.sin(F),J=Math.cos(F);A.x=N*W,A.y=-E*n+m,A.z=N*J,f.push(A.x,A.y,A.z),v.set(W,g,J).normalize(),d.push(v.x,v.y,v.z),h.push(I,1-E),P.push(p++)}_.push(P)}for(let M=0;M<i;M++)for(let P=0;P<s;P++){let E=_[P][M],N=_[P+1][M],D=_[P+1][M+1],I=_[P][M+1];(t>0||P!==0)&&(u.push(E,N,I),S+=3),(e>0||P!==s-1)&&(u.push(N,D,I),S+=3)}c.addGroup(x,S,0),x+=S}function b(v){let A=p,S=new Tt,g=new V,M=0,P=v===!0?t:e,E=v===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,m*E,0),d.push(0,E,0),h.push(.5,.5),p++;let N=p;for(let D=0;D<=i;D++){let F=D/i*l+a,W=Math.cos(F),J=Math.sin(F);g.x=P*J,g.y=m*E,g.z=P*W,f.push(g.x,g.y,g.z),d.push(0,E,0),S.x=W*.5+.5,S.y=J*.5*E+.5,h.push(S.x,S.y),p++}for(let D=0;D<i;D++){let I=A+D,F=N+D;v===!0?u.push(F,F+1,I):u.push(F+1,F,I),M+=3}c.addGroup(x,M,v===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class r extends gs{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],d=n[i+1]-u,h=(o-u)/d;return(i+h)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new Tt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,i=[],s=[],o=[],a=new V,l=new Le;for(let h=0;h<=t;h++){let p=h/t;i[h]=this.getTangentAt(p,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ie(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(i[h],s[h])}if(e===!0){let h=Math.acos(ie(s[0].dot(s[t]),-1,1));h/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],h*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},To=class extends oi{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lc=class extends To{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function td(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,i(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var hm=new V,fm=new V,uf=new td,hf=new td,ff=new td,_s=class extends oi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(fm.subVectors(i[0],i[1]).add(i[0]),c=fm);let f=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(hm.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=hm),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),h),_=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),uf.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,_,m),hf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,_,m),ff.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(uf.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),hf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),ff.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(uf.calc(l),hf.calc(l),ff.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dm(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Ox(r,t){let e=1-r;return e*e*t}function Bx(r,t){return 2*(1-r)*r*t}function zx(r,t){return r*r*t}function ma(r,t,e,n){return Ox(r,t)+Bx(r,e)+zx(r,n)}function kx(r,t){let e=1-r;return e*e*e*t}function Gx(r,t){let e=1-r;return 3*e*e*r*t}function Vx(r,t){return 3*(1-r)*r*r*t}function Hx(r,t){return r*r*r*t}function ga(r,t,e,n,i){return kx(r,t)+Gx(r,e)+Vx(r,n)+Hx(r,i)}var Ca=class extends oi{constructor(t=new Tt,e=new Tt,n=new Tt,i=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Tt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ga(t,i.x,s.x,o.x,a.x),ga(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dc=class extends oi{constructor(t=new V,e=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new V){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ga(t,i.x,s.x,o.x,a.x),ga(t,i.y,s.y,o.y,a.y),ga(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends oi{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends oi{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends oi{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(ma(t,i.x,s.x,o.x),ma(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends oi{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(ma(t,i.x,s.x,o.x),ma(t,i.y,s.y,o.y),ma(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xs=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(dm(a,l.x,c.x,u.x,f.x),dm(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Tt().fromArray(i))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:Lc,CatmullRomCurve3:_s,CubicBezierCurve:Ca,CubicBezierCurve3:Dc,EllipseCurve:To,LineCurve:Ra,LineCurve3:Nc,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:Ia,SplineCurve:xs}),Fc=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Uc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},vs=class extends Fc{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ra(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Pa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Ca(this.currentPoint.clone(),new Tt(t,e),new Tt(n,i),new Tt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new To(t,e,n,i,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mr=class extends vs{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new vs().fromJSON(i))}return this}};function Wx(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=hg(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Jx(r,t,s,e)),r.length>80*e){a=r[0],l=r[1];let u=a,f=l;for(let d=e;d<i;d+=e){let h=r[d],p=r[d+1];h<a&&(a=h),p<l&&(l=p),h>u&&(u=h),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return La(s,o,e,a,l,c,0),o}function hg(r,t,e,n,i){let s;if(i===ov(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=pm(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=pm(o/n|0,r[o],r[o+1],s);return s&&wo(s,s.next)&&(Na(s),s=s.next),s}function ys(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(wo(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function La(r,t,e,n,i,s,o){if(!r)return;!o&&s&&tv(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?qx(r,n,i,s):Xx(r)){t.push(l.i,r.i,c.i),Na(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Yx(ys(r),t),La(r,t,e,n,i,s,2)):o===2&&Zx(r,t,e,n,i,s):La(ys(r),t,e,n,i,s,1);break}}}function Xx(r){let t=r.prev,e=r,n=r.next;if(Fe(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,s,o),f=Math.min(a,l,c),d=Math.max(i,s,o),h=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=h&&fa(i,a,s,l,o,c,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qx(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Fe(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,f=s.y,d=o.y,h=Math.min(a,l,c),p=Math.min(u,f,d),_=Math.max(a,l,c),m=Math.max(u,f,d),x=xf(h,p,t,e,n),y=xf(_,m,t,e,n),b=r.prevZ,v=r.nextZ;for(;b&&b.z>=x&&v&&v.z<=y;){if(b.x>=h&&b.x<=_&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&fa(a,u,l,f,c,d,b.x,b.y)&&Fe(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=h&&v.x<=_&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&fa(a,u,l,f,c,d,v.x,v.y)&&Fe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=x;){if(b.x>=h&&b.x<=_&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&fa(a,u,l,f,c,d,b.x,b.y)&&Fe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=h&&v.x<=_&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&fa(a,u,l,f,c,d,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Yx(r,t){let e=r;do{let n=e.prev,i=e.next.next;!wo(n,i)&&dg(n,e,e.next,i)&&Da(n,i)&&Da(i,n)&&(t.push(n.i,e.i,i.i),Na(e),Na(e.next),e=r=i),e=e.next}while(e!==r);return ys(e)}function Zx(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&iv(o,a)){let l=pg(o,a);o=ys(o,o.next),l=ys(l,l.next),La(o,t,e,n,i,s,0),La(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Jx(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=hg(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(nv(c))}i.sort($x);for(let s=0;s<i.length;s++)e=Kx(i[s],e);return e}function $x(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Kx(r,t){let e=Qx(r,t);if(!e)return t;let n=pg(e,r);return ys(n,n.next),ys(e,e.next)}function Qx(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(wo(r,e))return e;do{if(wo(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fg(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);Da(e,r)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&jx(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function jx(r,t){return Fe(r.prev,r,t.prev)<0&&Fe(t.next,r,r.next)<0}function tv(r,t,e,n){let i=r;do i.z===0&&(i.z=xf(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,ev(i)}function ev(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function xf(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function nv(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function fg(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function fa(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&fg(r,t,e,n,i,s,o,a)}function iv(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!rv(r,t)&&(Da(r,t)&&Da(t,r)&&sv(r,t)&&(Fe(r.prev,r,t.prev)||Fe(r,t.prev,t))||wo(r,t)&&Fe(r.prev,r,r.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function wo(r,t){return r.x===t.x&&r.y===t.y}function dg(r,t,e,n){let i=lc(Fe(r,t,e)),s=lc(Fe(r,t,n)),o=lc(Fe(e,n,r)),a=lc(Fe(e,n,t));return!!(i!==s&&o!==a||i===0&&ac(r,e,t)||s===0&&ac(r,n,t)||o===0&&ac(e,r,n)||a===0&&ac(e,t,n))}function ac(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function lc(r){return r>0?1:r<0?-1:0}function rv(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&dg(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Da(r,t){return Fe(r.prev,r,r.next)<0?Fe(r,t,r.next)>=0&&Fe(r,r.prev,t)>=0:Fe(r,t,r.prev)<0||Fe(r,r.next,t)<0}function sv(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function pg(r,t){let e=vf(r.i,r.x,r.y),n=vf(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function pm(r,t,e,n){let i=vf(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Na(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function vf(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ov(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var yf=class{static triangulate(t,e,n=2){return Wx(t,e,n)}},ms=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];mm(t),gm(n,t);let o=t.length;e.forEach(mm);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,gm(n,e[l]);let a=yf.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function mm(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function gm(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Ua=class r extends fn{constructor(t=new mr([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Me(i,3)),this.setAttribute("uv",new Me(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:av,b,v=!1,A,S,g,M;if(x){b=x.getSpacedPoints(u),v=!0,d=!1;let G=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(u,G),S=new V,g=new V,M=new V}d||(m=0,h=0,p=0,_=0);let P=a.extractPoints(c),E=P.shape,N=P.holes;!ms.isClockWise(E)&&(E=E.reverse());for(let G=0,j=N.length;G<j;G++){let tt=N[G];ms.isClockWise(tt)&&(N[G]=tt.reverse())}function I(G){let tt=10000000000000001e-36,U=G[0];for(let at=1;at<=G.length;at++){let At=at%G.length,St=G[At],Ot=St.x-U.x,Jt=St.y-U.y,te=Ot*Ot+Jt*Jt,O=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(U.x),Math.abs(U.y)),oe=tt*O*O;if(te<=oe){G.splice(At,1),at--;continue}U=St}}I(E),N.forEach(I);let F=N.length,W=E;for(let G=0;G<F;G++){let j=N[G];E=E.concat(j)}function J(G,j,tt){return j||qt("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(j,tt)}let z=E.length;function H(G,j,tt){let U,at,At,St=G.x-j.x,Ot=G.y-j.y,Jt=tt.x-G.x,te=tt.y-G.y,O=St*St+Ot*Ot,oe=St*te-Ot*Jt;if(Math.abs(oe)>Number.EPSILON){let Kt=Math.sqrt(O),Zt=Math.sqrt(Jt*Jt+te*te),vt=j.x-Ot/Kt,pe=j.y+St/Kt,Vt=tt.x-te/Zt,Xt=tt.y+Jt/Zt,C=((Vt-vt)*te-(Xt-pe)*Jt)/(St*te-Ot*Jt);U=vt+St*C-G.x,at=pe+Ot*C-G.y;let T=U*U+at*at;if(T<=2)return new Tt(U,at);At=Math.sqrt(T/2)}else{let Kt=!1;St>Number.EPSILON?Jt>Number.EPSILON&&(Kt=!0):St<-Number.EPSILON?Jt<-Number.EPSILON&&(Kt=!0):Math.sign(Ot)===Math.sign(te)&&(Kt=!0),Kt?(U=-Ot,at=St,At=Math.sqrt(O)):(U=St,at=Ot,At=Math.sqrt(O/2))}return new Tt(U/At,at/At)}let k=[];for(let G=0,j=W.length,tt=j-1,U=G+1;G<j;G++,tt++,U++)tt===j&&(tt=0),U===j&&(U=0),k[G]=H(W[G],W[tt],W[U]);let R=[],et,ht=k.concat();for(let G=0,j=F;G<j;G++){let tt=N[G];et=[];for(let U=0,at=tt.length,At=at-1,St=U+1;U<at;U++,At++,St++)At===at&&(At=0),St===at&&(St=0),et[U]=H(tt[U],tt[At],tt[St]);R.push(et),ht=ht.concat(et)}let Ct;if(m===0)Ct=ms.triangulateShape(W,N);else{let G=[],j=[];for(let tt=0;tt<m;tt++){let U=tt/m,at=h*Math.cos(U*Math.PI/2),At=p*Math.sin(U*Math.PI/2)+_;for(let St=0,Ot=W.length;St<Ot;St++){let Jt=J(W[St],k[St],At);Lt(Jt.x,Jt.y,-at),U===0&&G.push(Jt)}for(let St=0,Ot=F;St<Ot;St++){let Jt=N[St];et=R[St];let te=[];for(let O=0,oe=Jt.length;O<oe;O++){let Kt=J(Jt[O],et[O],At);Lt(Kt.x,Kt.y,-at),U===0&&te.push(Kt)}U===0&&j.push(te)}}Ct=ms.triangulateShape(G,j)}let Y=Ct.length,ut=p+_;for(let G=0;G<z;G++){let j=d?J(E[G],ht[G],ut):E[G];v?(g.copy(A.normals[0]).multiplyScalar(j.x),S.copy(A.binormals[0]).multiplyScalar(j.y),M.copy(b[0]).add(g).add(S),Lt(M.x,M.y,M.z)):Lt(j.x,j.y,0)}for(let G=1;G<=u;G++)for(let j=0;j<z;j++){let tt=d?J(E[j],ht[j],ut):E[j];v?(g.copy(A.normals[G]).multiplyScalar(tt.x),S.copy(A.binormals[G]).multiplyScalar(tt.y),M.copy(b[G]).add(g).add(S),Lt(M.x,M.y,M.z)):Lt(tt.x,tt.y,f/u*G)}for(let G=m-1;G>=0;G--){let j=G/m,tt=h*Math.cos(j*Math.PI/2),U=p*Math.sin(j*Math.PI/2)+_;for(let at=0,At=W.length;at<At;at++){let St=J(W[at],k[at],U);Lt(St.x,St.y,f+tt)}for(let at=0,At=N.length;at<At;at++){let St=N[at];et=R[at];for(let Ot=0,Jt=St.length;Ot<Jt;Ot++){let te=J(St[Ot],et[Ot],U);v?Lt(te.x,te.y+b[u-1].y,b[u-1].x+tt):Lt(te.x,te.y,f+tt)}}}xt(),wt();function xt(){let G=i.length/3;if(d){let j=0,tt=z*j;for(let U=0;U<Y;U++){let at=Ct[U];ee(at[2]+tt,at[1]+tt,at[0]+tt)}j=u+m*2,tt=z*j;for(let U=0;U<Y;U++){let at=Ct[U];ee(at[0]+tt,at[1]+tt,at[2]+tt)}}else{for(let j=0;j<Y;j++){let tt=Ct[j];ee(tt[2],tt[1],tt[0])}for(let j=0;j<Y;j++){let tt=Ct[j];ee(tt[0]+z*u,tt[1]+z*u,tt[2]+z*u)}}n.addGroup(G,i.length/3-G,0)}function wt(){let G=i.length/3,j=0;pt(W,j),j+=W.length;for(let tt=0,U=N.length;tt<U;tt++){let at=N[tt];pt(at,j),j+=at.length}n.addGroup(G,i.length/3-G,1)}function pt(G,j){let tt=G.length;for(;--tt>=0;){let U=tt,at=tt-1;at<0&&(at=G.length-1);for(let At=0,St=u+m*2;At<St;At++){let Ot=z*At,Jt=z*(At+1),te=j+U+Ot,O=j+at+Ot,oe=j+at+Jt,Kt=j+U+Jt;Ut(te,O,oe,Kt)}}}function Lt(G,j,tt){l.push(G),l.push(j),l.push(tt)}function ee(G,j,tt){Gt(G),Gt(j),Gt(tt);let U=i.length/3,at=y.generateTopUV(n,i,U-3,U-2,U-1);Z(at[0]),Z(at[1]),Z(at[2])}function Ut(G,j,tt,U){Gt(G),Gt(j),Gt(U),Gt(j),Gt(tt),Gt(U);let at=i.length/3,At=y.generateSideWallUV(n,i,at-6,at-3,at-2,at-1);Z(At[0]),Z(At[1]),Z(At[3]),Z(At[1]),Z(At[2]),Z(At[3])}function Gt(G){i.push(l[G*3+0]),i.push(l[G*3+1]),i.push(l[G*3+2])}function Z(G){s.push(G.x),s.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lv(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Uc[i.type]().fromJSON(i)),new r(n,t.options)}},av={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new Tt(s,o),new Tt(a,l),new Tt(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[i*3],h=t[i*3+1],p=t[i*3+2],_=t[s*3],m=t[s*3+1],x=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Tt(o,1-l),new Tt(c,1-f),new Tt(d,1-p),new Tt(_,1-x)]:[new Tt(a,1-l),new Tt(u,1-f),new Tt(h,1-p),new Tt(m,1-x)]}};function lv(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fa=class r extends fn{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ie(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,f=new V,d=new Tt,h=new V,p=new V,_=new V,m=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,h.x=x*1,h.y=-m,h.z=x*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,h.x=x*1,h.y=-m,h.z=x*0,p.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(p)}for(let y=0;y<=e;y++){let b=n+y*u*i,v=Math.sin(b),A=Math.cos(b);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*v,f.y=t[S].y,f.z=t[S].x*A,o.push(f.x,f.y,f.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);let g=l[3*S+0]*v,M=l[3*S+1],P=l[3*S+0]*A;c.push(g,M,P)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let v=b+y*t.length,A=v,S=v+t.length,g=v+t.length+1,M=v+1;s.push(A,S,M),s.push(g,M,S)}this.setIndex(s),this.setAttribute("position",new Me(o,3)),this.setAttribute("uv",new Me(a,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Ni=class r extends fn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=t/a,d=e/l,h=[],p=[],_=[],m=[];for(let x=0;x<u;x++){let y=x*d-o;for(let b=0;b<c;b++){let v=b*f-s;p.push(v,-y,0),_.push(0,0,1),m.push(b/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let b=y+c*x,v=y+c*(x+1),A=y+1+c*(x+1),S=y+1+c*x;h.push(b,v,S),h.push(v,A,S)}this.setIndex(h),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ao=class r extends fn{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],f=[],d=new V,h=new V,p=new V;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let x=0;x<=i;x++){let y=x/i*s;h.x=(t+e*Math.cos(m))*Math.cos(y),h.y=(t+e*Math.cos(m))*Math.sin(y),h.z=e*Math.sin(m),c.push(h.x,h.y,h.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(x/i),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let x=(i+1)*_+m-1,y=(i+1)*(_-1)+m-1,b=(i+1)*(_-1)+m,v=(i+1)*_+m;l.push(x,y,v),l.push(y,b,v)}this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Oa=class r extends fn{constructor(t=new Ia(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Tt,u=new V,f=[],d=[],h=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(h,2));function _(){for(let b=0;b<e;b++)m(b);m(s===!1?e:0),y(),x()}function m(b){u=t.getPointAt(b/e,u);let v=o.normals[b],A=o.binormals[b];for(let S=0;S<=i;S++){let g=S/i*Math.PI*2,M=Math.sin(g),P=-Math.cos(g);l.x=P*v.x+M*A.x,l.y=P*v.y+M*A.y,l.z=P*v.z+M*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function x(){for(let b=1;b<=e;b++)for(let v=1;v<=i;v++){let A=(i+1)*(b-1)+(v-1),S=(i+1)*b+(v-1),g=(i+1)*b+v,M=(i+1)*(b-1)+v;p.push(A,S,M),p.push(S,g,M)}}function y(){for(let b=0;b<=e;b++)for(let v=0;v<=i;v++)c.x=b/e,c.y=v/i,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Uc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(_m(i))i.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(_m(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Sn(r){let t={};for(let e=0;e<r.length;e++){let n=Cs(r[e]);for(let i in n)t[i]=n[i]}return t}function _m(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function cv(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function ed(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var mg={clone:Cs,merge:Sn},uv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends Or{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uv,this.fragmentShader=hv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=cv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(i.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oc=class extends vi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zr=class extends Or{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bc=class extends Or{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zc=class extends Or{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ao(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function cc(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var kr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kc=class extends kr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mf,endingEnd:mf}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case gf:s=t,a=2*e-n;break;case _f:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gf:o=t,l=2*n-e;break;case _f:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,x=-d*m+2*d*_-d*p,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-h)*m+(1.5+h)*_+.5*p,v=h*m-h*_;for(let A=0;A!==a;++A)s[A]=x*o[u+A]+y*o[c+A]+b*o[l+A]+v*o[f+A];return s}},Gc=class extends kr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},Vc=class extends kr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Hc=class extends kr{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(i-e),_=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*_+o[l+m]*p;return s}let d=a*2,h=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],x=h*d+p*2,y=f[x],b=f[x+1],v=t*d+p*2,A=u[v],S=u[v+1],g=dv(n,e,y,A,i);s[p]=gg(g,_,b,S,m)}return s}};function gg(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function fv(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function dv(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=gg(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=fv(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ai=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),cc(t.settings)&&(n.settings={inTangents:ao(t.settings.inTangents,Array),outTangents:ao(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Hc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _a:e=this.InterpolantFactoryMethodDiscrete;break;case wc:e=this.InterpolantFactoryMethodLinear;break;case dc:e=this.InterpolantFactoryMethodSmooth;break;case pf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return wc;case this.InterpolantFactoryMethodSmooth:return dc;case this.InterpolantFactoryMethodBezier:return pf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;cc(this.settings)&&(xm(this.settings.inTangents,t),xm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;cc(this.settings)&&(vm(this.settings.inTangents,t),vm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&nx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[h+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,cc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function xm(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function vm(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=wc;var Gr=class extends ai{constructor(t,e,n){super(t,e,n)}};Gr.prototype.ValueTypeName="bool";Gr.prototype.ValueBufferType=Array;Gr.prototype.DefaultInterpolation=_a;Gr.prototype.InterpolantFactoryMethodLinear=void 0;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends ai{constructor(t,e,n,i){super(t,e,n,i)}};Wc.prototype.ValueTypeName="color";var Xc=class extends ai{constructor(t,e,n,i){super(t,e,n,i)}};Xc.prototype.ValueTypeName="number";var qc=class extends kr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)Zi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ba=class extends ai{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends ai{constructor(t,e,n){super(t,e,n)}};Vr.prototype.ValueTypeName="string";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=_a;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends ai{constructor(t,e,n,i){super(t,e,n,i)}};Yc.prototype.ValueTypeName="vector";var mc={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(ym(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!ym(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function ym(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Zc=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],p=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_g=new Zc,Eo=class{constructor(t){this.manager=t!==void 0?t:_g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=new WeakMap,Jc=class extends Eo{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=mc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=lo.get(o);f===void 0&&(f=[],lo.set(o,f)),f.push({onLoad:e,onError:i})}return o}let a=mo("img");function l(){u(),e&&e(this);let f=lo.get(this)||[];for(let d=0;d<f.length;d++){let h=f[d];h.onLoad&&h.onLoad(this)}lo.delete(this),s.manager.itemEnd(t)}function c(f){u(),i&&i(f),mc.remove(`image:${t}`);let d=lo.get(this)||[];for(let h=0;h<d.length;h++){let p=d[h];p.onError&&p.onError(f)}lo.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),mc.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var za=class extends Eo{constructor(t){super(t)}load(t,e,n,i){let s=new Dn,o=new Jc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},ka=class extends Wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ga=class extends ka{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},df=new Le,Mm=new V,Sm=new V,$c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mm),Sm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){df.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(df,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===po||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(df)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uc=new V,hc=new Zi,Hi=new V,Va=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uc,hc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(uc,hc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Hi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ur=new V,bm=new Tt,Tm=new Tt,ri=class extends Va{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ur.x,Ur.y).multiplyScalar(-t/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ur.x,Ur.y).multiplyScalar(-t/Ur.z)}getViewSize(t,e){return this.getViewBounds(t,bm,Tm),e.subVectors(Tm,bm)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(da*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ms=class extends Va{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mf=class extends $c{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Co=class extends ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.target=new Wn,this.shadow=new Mf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var co=-90,uo=1,Ro=class extends Wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ri(co,uo,t,e);i.layers=this.layers,this.add(i);let s=new ri(co,uo,t,e);s.layers=this.layers,this.add(s);let o=new ri(co,uo,t,e);o.layers=this.layers,this.add(o);let a=new ri(co,uo,t,e);a.layers=this.layers,this.add(a);let l=new ri(co,uo,t,e);l.layers=this.layers,this.add(l);let c=new ri(co,uo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Kc=class extends ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nd="\\[\\]\\.:\\/",pv=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",mv="[^"+nd.replace("\\.","")+"]",gv=/((?:WC+[\/:])*)/.source.replace("WC",id),_v=/(WCOD+)?/.source.replace("WCOD",mv),xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),vv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),yv=new RegExp("^"+gv+_v+xv+vv+"$"),Mv=["material","materials","bones","map"],fc=["__proto__","constructor","prototype"],Sf=class{constructor(t,e,n){let i=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pv,"")}static parseTrackName(t){let e=yv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Mv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fc.includes(n)||fc.includes(e.objectIndex)||fc.includes(i)||fc.includes(s)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Sf;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cw=new Float32Array(1);var cd=class cd{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};cd.prototype.isMatrix2=!0;var bf=cd;function rd(r,t,e,n){let i=Sv(n);switch(e){case Wf:return r*t;case qf:return r*t/i.components*i.byteLength;case iu:return r*t/i.components*i.byteLength;case Xr:return r*t*2/i.components*i.byteLength;case ru:return r*t*2/i.components*i.byteLength;case Xf:return r*t*3/i.components*i.byteLength;case Oi:return r*t*4/i.components*i.byteLength;case su:return r*t*4/i.components*i.byteLength;case Xa:case qa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ya:case Za:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case au:case cu:return Math.max(r,16)*Math.max(t,8)/4;case ou:case lu:return Math.max(r,8)*Math.max(t,8)/2;case uu:case hu:case du:case pu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fu:case Ja:case mu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case gu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case _u:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case xu:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case vu:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case yu:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Mu:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Su:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case bu:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Tu:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case wu:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Au:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Eu:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Cu:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ru:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Pu:case Iu:case Lu:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Du:case Nu:return Math.ceil(r/4)*Math.ceil(t/4)*8;case $a:case Uu:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sv(r){switch(r){case qn:case kf:return{byteLength:1,components:1};case Lo:case Gf:case Fi:return{byteLength:2,components:1};case eu:case nu:return{byteLength:2,components:4};case Ui:case tu:case Yn:return{byteLength:4,components:1};case Vf:case Hf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zg(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Pv(r){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,d=u.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=r.HALF_FLOAT;else if(u instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=r.SHORT;else if(u instanceof Uint32Array)p=r.UNSIGNED_INT;else if(u instanceof Int32Array)p=r.INT;else if(u instanceof Int8Array)p=r.BYTE;else if(u instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let f=c.array,d=c.updateRanges;if(r.bindBuffer(u,l),d.length===0)r.bufferSubData(u,0,f);else{d.sort(i);let h=0;for(let p=1;p<d.length;p++){let _=d[h],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++h,d[h]=m)}d.length=h+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];r.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var Iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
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
#endif`,Dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ov=`#ifdef USE_AOMAP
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
#endif`,Bv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zv=`#ifdef USE_BATCHING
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
#endif`,kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wv=`#ifdef USE_IRIDESCENCE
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
#endif`,Xv=`#ifdef USE_BUMPMAP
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
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ty=`#define PI 3.141592653589793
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
} // validated`,ey=`vec3 transformedNormal = objectNormal;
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
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ay=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,py=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,my=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_y=`#ifdef USE_GRADIENTMAP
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
}`,xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,My=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sy=`#ifdef USE_ANISOTROPY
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
#endif`,by=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ey=`PhysicalMaterial material;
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
#endif`,Cy=`uniform sampler2D dfgLUT;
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
}`,Ry=`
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ly=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Oy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,By=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ky=`#if defined( USE_POINTS_UV )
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
#endif`,Gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`#ifdef USE_MORPHTARGETS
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
#endif`,Yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jy=`#ifdef USE_NORMALMAP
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
#endif`,tM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mM=`float getShadowMask() {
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
}`,gM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_M=`#ifdef USE_SKINNING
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
#endif`,xM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vM=`#ifdef USE_SKINNING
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
#endif`,yM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,MM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TM=`#ifdef USE_TRANSMISSION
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
#endif`,wM=`#ifdef USE_TRANSMISSION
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
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,PM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IM=`uniform sampler2D t2D;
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
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DM=`uniform float backgroundBlurriness;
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
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FM=`#include <common>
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
}`,OM=`#if DEPTH_PACKING == 3200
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
}`,BM=`#define DISTANCE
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
}`,zM=`#define DISTANCE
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
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VM=`uniform float scale;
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
}`,HM=`uniform vec3 diffuse;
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
}`,WM=`#include <common>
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
}`,XM=`uniform vec3 diffuse;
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
}`,qM=`#define LAMBERT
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
}`,YM=`#define LAMBERT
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
}`,ZM=`#define MATCAP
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
}`,JM=`#define MATCAP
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
}`,$M=`#define NORMAL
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
}`,KM=`#define NORMAL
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
}`,QM=`#define PHONG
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
}`,jM=`#define PHONG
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
}`,tS=`#define STANDARD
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
}`,eS=`#define STANDARD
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
}`,nS=`#define TOON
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
}`,iS=`#define TOON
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
}`,rS=`uniform float size;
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
}`,sS=`uniform vec3 diffuse;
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
}`,oS=`#include <common>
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
}`,aS=`uniform vec3 color;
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
}`,lS=`uniform float rotation;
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
}`,cS=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Iv,alphahash_pars_fragment:Lv,alphamap_fragment:Dv,alphamap_pars_fragment:Nv,alphatest_fragment:Uv,alphatest_pars_fragment:Fv,aomap_fragment:Ov,aomap_pars_fragment:Bv,batching_pars_vertex:zv,batching_vertex:kv,begin_vertex:Gv,beginnormal_vertex:Vv,bsdfs:Hv,iridescence_fragment:Wv,bumpmap_pars_fragment:Xv,clipping_planes_fragment:qv,clipping_planes_pars_fragment:Yv,clipping_planes_pars_vertex:Zv,clipping_planes_vertex:Jv,color_fragment:$v,color_pars_fragment:Kv,color_pars_vertex:Qv,color_vertex:jv,common:ty,defaultnormal_vertex:ey,displacementmap_pars_vertex:ny,displacementmap_vertex:iy,emissivemap_fragment:ry,emissivemap_pars_fragment:sy,colorspace_fragment:oy,colorspace_pars_fragment:ay,envmap_fragment:ly,envmap_common_pars_fragment:cy,envmap_pars_fragment:uy,envmap_pars_vertex:hy,envmap_physical_pars_fragment:Sy,envmap_vertex:fy,fog_vertex:dy,fog_pars_vertex:py,fog_fragment:my,fog_pars_fragment:gy,gradientmap_pars_fragment:_y,lightmap_pars_fragment:xy,lights_lambert_fragment:vy,lights_lambert_pars_fragment:yy,lights_pars_begin:My,lights_toon_fragment:by,lights_toon_pars_fragment:Ty,lights_phong_fragment:wy,lights_phong_pars_fragment:Ay,lights_physical_fragment:Ey,lights_physical_pars_fragment:Cy,lights_fragment_begin:Ry,lights_fragment_maps:Py,lights_fragment_end:Iy,lightprobes_pars_fragment:Ly,logdepthbuf_fragment:Dy,logdepthbuf_pars_fragment:Ny,logdepthbuf_pars_vertex:Uy,logdepthbuf_vertex:Fy,map_fragment:Oy,map_pars_fragment:By,map_particle_fragment:zy,map_particle_pars_fragment:ky,metalnessmap_fragment:Gy,metalnessmap_pars_fragment:Vy,morphinstance_vertex:Hy,morphcolor_vertex:Wy,morphnormal_vertex:Xy,morphtarget_pars_vertex:qy,morphtarget_vertex:Yy,normal_fragment_begin:Zy,normal_fragment_maps:Jy,normal_pars_fragment:$y,normal_pars_vertex:Ky,normal_vertex:Qy,normalmap_pars_fragment:jy,clearcoat_normal_fragment_begin:tM,clearcoat_normal_fragment_maps:eM,clearcoat_pars_fragment:nM,iridescence_pars_fragment:iM,opaque_fragment:rM,packing:sM,premultiplied_alpha_fragment:oM,project_vertex:aM,dithering_fragment:lM,dithering_pars_fragment:cM,roughnessmap_fragment:uM,roughnessmap_pars_fragment:hM,shadowmap_pars_fragment:fM,shadowmap_pars_vertex:dM,shadowmap_vertex:pM,shadowmask_pars_fragment:mM,skinbase_vertex:gM,skinning_pars_vertex:_M,skinning_vertex:xM,skinnormal_vertex:vM,specularmap_fragment:yM,specularmap_pars_fragment:MM,tonemapping_fragment:SM,tonemapping_pars_fragment:bM,transmission_fragment:TM,transmission_pars_fragment:wM,uv_pars_fragment:AM,uv_pars_vertex:EM,uv_vertex:CM,worldpos_vertex:RM,background_vert:PM,background_frag:IM,backgroundCube_vert:LM,backgroundCube_frag:DM,cube_vert:NM,cube_frag:UM,depth_vert:FM,depth_frag:OM,distance_vert:BM,distance_frag:zM,equirect_vert:kM,equirect_frag:GM,linedashed_vert:VM,linedashed_frag:HM,meshbasic_vert:WM,meshbasic_frag:XM,meshlambert_vert:qM,meshlambert_frag:YM,meshmatcap_vert:ZM,meshmatcap_frag:JM,meshnormal_vert:$M,meshnormal_frag:KM,meshphong_vert:QM,meshphong_frag:jM,meshphysical_vert:tS,meshphysical_frag:eS,meshtoon_vert:nS,meshtoon_frag:iS,points_vert:rS,points_frag:sS,shadow_vert:oS,shadow_frag:aS,sprite_vert:lS,sprite_frag:cS},tl=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ta(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Di(5,5,5),s=new vi({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:bs});s.uniforms.tEquirect.value=e;let o=new Mn(i,s),a=e.minFilter;return e.minFilter===ws&&(e.minFilter=Ln),new Ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},ku=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ro(1,10,null),this._boxMesh=new Mn(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===gr||t.mapping===Wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gu(r,t,e){return new tl(r,{minFilter:ws,generateMipmaps:t,type:Fi,colorSpace:xa,depthBuffer:e})}function No(r,t,e){return new vi({name:r,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:Nn,blending:bs,depthTest:!1,depthWrite:!1})}function xg(r){return No(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vg(r){return No(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uS=256,yg=256,hS=512,fd=class{constructor(t){this._cubeMapGenerator=new ku(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Ka(6/s),16),uS),a=Math.min(2*o,yg),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Gu(o,!1,!1),n.texture.minFilter=Ln);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=fS());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===gr||t.mapping===Wr?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ka(i),yg),hS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gu(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function fS(){return No("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Qi={basic:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Sn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Sn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new he(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Sn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Sn([Nt.points,Nt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Sn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Sn([Nt.common,Nt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Sn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Sn([Nt.sprite,Nt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Sn([Nt.common,Nt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Sn([Nt.lights,Nt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Qi.physical={uniforms:Sn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Bu={r:0,b:0,g:0},dS=new Le,kg=new jt;kg.set(-1,0,0,0,1,0,0,0,1);function pS(r,t,e,n,i,s){let o=new he(0),a=i===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,p=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let g=S.mapping;(g===gr||g===Wr||g===Ha||g===Wa)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){let S=A.background,g=h.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},h.set(A,g));let M=A.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==M){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new fd(r)),g.renderTarget=p.fromTexture(S,M,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function x(A){let S=!1,g=_(A);g===null?b(o,a):g&&g.isColor&&(b(g,1),S=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(A,S){let g=_(S);g&&g.isCubeTexture?(c===void 0&&(c=new Mn(new Di(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Cs(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dS.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kg),c.material.toneMapped=de.getTransfer(g.colorSpace)!==ve,(u!==g||f!==g.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,d=r.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Mn(new Ni(2,2),new vi({name:"BackgroundMaterial",uniforms:Cs(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=de.getTransfer(g.colorSpace)!==ve,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,d=r.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,S){A.getRGB(Bu,ed(r)),e.buffers.color.setClear(Bu.r,Bu.g,Bu.b,S,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,b(o,a)},render:x,addToRenderList:y,dispose:v}}function mS(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(N,D,I,F,W){let J=!1,z=f(N,F,I,D);s!==z&&(s=z,c(s.object)),J=h(N,F,I,W),J&&p(N,F,I,W),W!==null&&t.update(W,r.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(N,D,I,F),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return r.createVertexArray()}function c(N){return r.bindVertexArray(N)}function u(N){return r.deleteVertexArray(N)}function f(N,D,I,F){let W=F.wireframe===!0,J=n[D.id];J===void 0&&(J={},n[D.id]=J);let z=N.isInstancedMesh===!0?N.id:0,H=J[z];H===void 0&&(H={},J[z]=H);let k=H[I.id];k===void 0&&(k={},H[I.id]=k);let R=k[W];return R===void 0&&(R=d(l()),k[W]=R),R}function d(N){let D=[],I=[],F=[];for(let W=0;W<e;W++)D[W]=0,I[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:F,object:N,attributes:{},index:null}}function h(N,D,I,F){let W=s.attributes,J=D.attributes,z=0,H=I.getAttributes();for(let k in H)if(H[k].location>=0){let et=W[k],ht=J[k];if(ht===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(ht=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(ht=N.instanceColor)),et===void 0||et.attribute!==ht||ht&&et.data!==ht.data)return!0;z++}return s.attributesNum!==z||s.index!==F}function p(N,D,I,F){let W={},J=D.attributes,z=0,H=I.getAttributes();for(let k in H)if(H[k].location>=0){let et=J[k];et===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(et=N.instanceColor));let ht={};ht.attribute=et,et&&et.data&&(ht.data=et.data),W[k]=ht,z++}s.attributes=W,s.attributesNum=z,s.index=F}function _(){let N=s.newAttributes;for(let D=0,I=N.length;D<I;D++)N[D]=0}function m(N){x(N,0)}function x(N,D){let I=s.newAttributes,F=s.enabledAttributes,W=s.attributeDivisors;I[N]=1,F[N]===0&&(r.enableVertexAttribArray(N),F[N]=1),W[N]!==D&&(r.vertexAttribDivisor(N,D),W[N]=D)}function y(){let N=s.newAttributes,D=s.enabledAttributes;for(let I=0,F=D.length;I<F;I++)D[I]!==N[I]&&(r.disableVertexAttribArray(I),D[I]=0)}function b(N,D,I,F,W,J,z){z===!0?r.vertexAttribIPointer(N,D,I,W,J):r.vertexAttribPointer(N,D,I,F,W,J)}function v(N,D,I,F){_();let W=F.attributes,J=I.getAttributes(),z=D.defaultAttributeValues;for(let H in J){let k=J[H];if(k.location>=0){let R=W[H];if(R===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(R=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(R=N.instanceColor)),R!==void 0){let et=R.normalized,ht=R.itemSize,Ct=t.get(R);if(Ct===void 0)continue;let Y=Ct.buffer,ut=Ct.type,xt=Ct.bytesPerElement,wt=ut===r.INT||ut===r.UNSIGNED_INT||R.gpuType===tu;if(R.isInterleavedBufferAttribute){let pt=R.data,Lt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ee=R.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ut=0;Ut<k.locationSize;Ut++)x(k.location+Ut,pt.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ut=0;Ut<k.locationSize;Ut++)m(k.location+Ut);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Ut=0;Ut<k.locationSize;Ut++)b(k.location+Ut,ht/k.locationSize,ut,et,Lt*xt,(ee+ht/k.locationSize*Ut)*xt,wt)}else{if(R.isInstancedBufferAttribute){for(let pt=0;pt<k.locationSize;pt++)x(k.location+pt,R.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let pt=0;pt<k.locationSize;pt++)m(k.location+pt);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let pt=0;pt<k.locationSize;pt++)b(k.location+pt,ht/k.locationSize,ut,et,ht*xt,ht/k.locationSize*pt*xt,wt)}}else if(z!==void 0){let et=z[H];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(k.location,et);break;case 3:r.vertexAttrib3fv(k.location,et);break;case 4:r.vertexAttrib4fv(k.location,et);break;default:r.vertexAttrib1fv(k.location,et)}}}}y()}function A(){P();for(let N in n){let D=n[N];for(let I in D){let F=D[I];for(let W in F){let J=F[W];for(let z in J)u(J[z].object),delete J[z];delete F[W]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let D=n[N.id];for(let I in D){let F=D[I];for(let W in F){let J=F[W];for(let z in J)u(J[z].object),delete J[z];delete F[W]}}delete n[N.id]}function g(N){for(let D in n){let I=n[D];for(let F in I){let W=I[F];if(W[N.id]===void 0)continue;let J=W[N.id];for(let z in J)u(J[z].object),delete J[z];delete W[N.id]}}}function M(N){for(let D in n){let I=n[D],F=N.isInstancedMesh===!0?N.id:0,W=I[F];if(W!==void 0){for(let J in W){let z=W[J];for(let H in z)u(z[H].object),delete z[H];delete W[J]}delete I[F],Object.keys(I).length===0&&delete n[D]}}}function P(){E(),o=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function gS(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];e.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function _S(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(g){return!(g!==Oi&&n.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==qn&&g!==Yn&&!M&&n.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Yt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:A,samples:S}}function xS(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Li,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||i;return i=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,x=r.get(f);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let y=s?0:n,b=y*4,v=x.clippingState||null;l.value=v,v=u(p,d,b,h);for(let A=0;A!==b;++A)v[A]=e[A];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=h+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,v=h;b!==_;++b,v+=4)o.copy(f[b]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Mg=256,vS=3,yS=20,Gg=256,Vg=16,MS=3,SS=new V,bS=new he,Vu=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ku(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=SS}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(bS));let m=new Ro(n,i,u);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mg,Ka(t))}_fromTexture(t,e){t.mapping===gr||t.mapping===Wr?this._setSize(t.image.length===0?Mg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gu(t,!1,!1),n=Math.log2(t)-vS;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=TS(),this._integrationMaterial=wS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Vg);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-MS)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Gg*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=AS());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function TS(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gg}u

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
	`)}function wS(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vg}},`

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
	`)}function AS(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yS}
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
	`)}function ES(r){let t=new WeakMap,e=new WeakMap,n=null;function i(d,h=!1){return d==null?null:h?o(d):s(d)}function s(d){if(d&&d.isTexture){let h=d.mapping;if(h===Ha||h===Wa)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new tl(p.height);return _.fromEquirectangularTexture(r,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===Ha||h===Wa,_=h===gr||h===Wr;if(p||_){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Vu(r)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Vu(r)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,h){return h===Ha?d.mapping=gr:h===Wa&&(d.mapping=Wr),d}function l(d){let h=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function CS(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Xi("WebGLRenderer: "+n+" extension not supported."),i}}}function RS(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=s.get(p);_&&(t.remove(_),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)t.update(_[m],r.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,b=m.count>=65535?Mo:yo,v=new b(Math.ceil(y/3)*6,1),A=v.array;if(_!==null){let g=_.array;x=_.version;for(let M=0,P=0;M<y;M+=3){let E=g[M+0],N=g[M+1],D=g[M+2];A[P++]=E,A[P++]=N,A[P++]=N,A[P++]=D,A[P++]=D,A[P++]=E}}else{x=m.version;for(let g=0,M=0;g<y;g+=3){let P=g+0,E=g+1,N=g+2;A[M++]=P,A[M++]=E,A[M++]=E,A[M++]=N,A[M++]=N,A[M++]=P}}v.version=x;let S=s.get(p);S&&t.remove(S),s.set(p,v)}function d(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return s.get(p)}function h(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function PS(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,h){h!==0&&(r.drawElementsInstanced(n,d,s,f*o,h),e.update(d,n,h))}function u(f,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,h);let _=0;for(let m=0;m<h;m++)_+=d[m];e.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function IS(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function LS(r,t,e){let n=new WeakMap,i=new Ee;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let P=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;h===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*A*4*f),g=new ya(S,v,A,f);g.type=Yn,g.needsUpdate=!0;let M=b*4;for(let E=0;E<f;E++){let N=m[E],D=x[E],I=y[E],F=v*A*4*E;for(let W=0;W<N.count;W++){let J=W*M;h===!0&&(i.fromBufferAttribute(N,W),S[F+J+0]=i.x,S[F+J+1]=i.y,S[F+J+2]=i.z,S[F+J+3]=0),p===!0&&(i.fromBufferAttribute(D,W),S[F+J+4]=i.x,S[F+J+5]=i.y,S[F+J+6]=i.z,S[F+J+7]=0),_===!0&&(i.fromBufferAttribute(I,W),S[F+J+8]=i.x,S[F+J+9]=i.y,S[F+J+10]=i.z,S[F+J+11]=I.itemSize===4?i.w:1)}}d={count:f,texture:g,size:new Tt(v,A)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function DS(r,t,e,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,f=c.geometry,d=t.get(c,f);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var NS={[If]:"LINEAR_TONE_MAPPING",[Lf]:"REINHARD_TONE_MAPPING",[Df]:"CINEON_TONE_MAPPING",[Nf]:"ACES_FILMIC_TONE_MAPPING",[Ff]:"AGX_TONE_MAPPING",[Of]:"NEUTRAL_TONE_MAPPING",[Uf]:"CUSTOM_TONE_MAPPING"};function US(r,t,e,n,i,s){let o=new si(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new fn;u.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Me([0,2,0,0,2,0],2));let f=new Oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mn(u,f),h=new Ms(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,y=null,b=[],v=!1,A=performance.now();this.setSize=function(S,g){o.setSize(S,g),a!==null&&a.setSize(S,g),l!==null&&l.setSize(S,g);for(let M=0;M<b.length;M++){let P=b[M];P.setSize&&P.setSize(S,g)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let g=o.width,M=o.height;b.length>0&&a===null&&(a=new si(g,M,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),l=new si(g,M,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&b.some(E=>E.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new pr(g,M),s===!0&&(c.format=$i,c.type=As)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let E=0;E<b.length;E++){let N=b[E];N.setSize&&N.setSize(g,M),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,g){if(m||S.toneMapping===Ji&&b.length===0)return!1;if(y=g,g!==null){let M=g.width,P=g.height;(o.width!==M||o.height!==P)&&this.setSize(M,P)}return v===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=Ji,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=x,m=!0;let g=performance.now(),M=(g-A)/1e3;A=g;let P=o,E=a;for(let N=0;N<b.length;N++){let D=b[N];D.enabled!==!1&&(D.render(S,E,P,M),D.needsSwap!==!1&&(P=E,E=E===a?l:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,f.defines={},de.getTransfer(p)===ve&&(f.defines.SRGB_TRANSFER="");let N=NS[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(y),S.render(d,h),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Hg=new Dn,Wg=new pr(1,1),Xg=new wa(1),qg=new ya,Yg=new Cc,Zg=new Ta,Sg=[],bg=[],Tg=new Float32Array(16),wg=new Float32Array(9),Ag=new Float32Array(4);function Uo(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Sg[i];if(s===void 0&&(s=new Float32Array(i),Sg[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function rn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function sn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Wu(r,t){let e=bg[t];e===void 0&&(e=new Int32Array(t),bg[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function FS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function OS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;r.uniform2fv(this.addr,t),sn(e,t)}}function BS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;r.uniform3fv(this.addr,t),sn(e,t)}}function zS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;r.uniform4fv(this.addr,t),sn(e,t)}}function kS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(rn(e,n))return;Ag.set(n),r.uniformMatrix2fv(this.addr,!1,Ag),sn(e,n)}}function GS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(rn(e,n))return;wg.set(n),r.uniformMatrix3fv(this.addr,!1,wg),sn(e,n)}}function VS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(rn(e,n))return;Tg.set(n),r.uniformMatrix4fv(this.addr,!1,Tg),sn(e,n)}}function HS(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function WS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;r.uniform2iv(this.addr,t),sn(e,t)}}function XS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;r.uniform3iv(this.addr,t),sn(e,t)}}function qS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;r.uniform4iv(this.addr,t),sn(e,t)}}function YS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function ZS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;r.uniform2uiv(this.addr,t),sn(e,t)}}function JS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;r.uniform3uiv(this.addr,t),sn(e,t)}}function $S(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;r.uniform4uiv(this.addr,t),sn(e,t)}}function Xu(r){return r.version===0&&(r.compareFunction=Jf,r.needsUpdate=!0),r}function KS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Xu(Wg):s=Hg,e.setTexture2D(t||s,i)}function QS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Yg,i)}function jS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Xu(Xg):s=Zg,e.setTextureCube(t||s,i)}function tb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||qg,i)}function eb(r){switch(r){case 5126:return FS;case 35664:return OS;case 35665:return BS;case 35666:return zS;case 35674:return kS;case 35675:return GS;case 35676:return VS;case 5124:case 35670:return HS;case 35667:case 35671:return WS;case 35668:case 35672:return XS;case 35669:case 35673:return qS;case 5125:return YS;case 36294:return ZS;case 36295:return JS;case 36296:return $S;case 35678:case 36198:case 36298:case 36306:case 35682:return KS;case 35679:case 36299:case 36307:return QS;case 35680:case 36300:case 36308:case 36293:return jS;case 36289:case 36303:case 36311:case 36292:return tb}}function nb(r,t){r.uniform1fv(this.addr,t)}function ib(r,t){let e=Uo(t,this.size,2);r.uniform2fv(this.addr,e)}function rb(r,t){let e=Uo(t,this.size,3);r.uniform3fv(this.addr,e)}function sb(r,t){let e=Uo(t,this.size,4);r.uniform4fv(this.addr,e)}function ob(r,t){let e=Uo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function ab(r,t){let e=Uo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function lb(r,t){let e=Uo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function cb(r,t){r.uniform1iv(this.addr,t)}function ub(r,t){r.uniform2iv(this.addr,t)}function hb(r,t){r.uniform3iv(this.addr,t)}function fb(r,t){r.uniform4iv(this.addr,t)}function db(r,t){r.uniform1uiv(this.addr,t)}function pb(r,t){r.uniform2uiv(this.addr,t)}function mb(r,t){r.uniform3uiv(this.addr,t)}function gb(r,t){r.uniform4uiv(this.addr,t)}function _b(r,t,e){let n=this.cache,i=t.length,s=Wu(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Xu(Wg):o=Hg;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function xb(r,t,e){let n=this.cache,i=t.length,s=Wu(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Yg,s[o])}function vb(r,t,e){let n=this.cache,i=t.length,s=Wu(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Xu(Xg):o=Zg;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function yb(r,t,e){let n=this.cache,i=t.length,s=Wu(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||qg,s[o])}function Mb(r){switch(r){case 5126:return nb;case 35664:return ib;case 35665:return rb;case 35666:return sb;case 35674:return ob;case 35675:return ab;case 35676:return lb;case 5124:case 35670:return cb;case 35667:case 35671:return ub;case 35668:case 35672:return hb;case 35669:case 35673:return fb;case 5125:return db;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return xb;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return yb}}var dd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eb(e.type)}},pd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mb(e.type)}},md=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},ud=/(\w+)(\])?(\[|\.)?/g;function Eg(r,t){r.seq.push(t),r.map[t.id]=t}function Sb(r,t,e){let n=r.name,i=n.length;for(ud.lastIndex=0;;){let s=ud.exec(n),o=ud.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Eg(e,c===void 0?new dd(a,r,t):new pd(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new md(a),Eg(e,f)),e=f}}}var Do=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Sb(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Cg(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var bb=37297,Tb=0;function wb(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Rg=new jt;function Ab(r){de._getMatrix(Rg,de.workingColorSpace,r);let t=`mat3( ${Rg.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(r)){case va:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Pg(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+wb(r.getShaderSource(t),a)}else return s}function Eb(r,t){let e=Ab(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cb={[If]:"Linear",[Lf]:"Reinhard",[Df]:"Cineon",[Nf]:"ACESFilmic",[Ff]:"AgX",[Of]:"Neutral",[Uf]:"Custom"};function Rb(r,t){let e=Cb[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zu=new V;function Pb(){de.getLuminanceCoefficients(zu);let r=zu.x.toFixed(4),t=zu.y.toFixed(4),e=zu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ib(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Lb(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Db(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ja(r){return r!==""}function Ig(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lg(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(r){return r.replace(Nb,Ub)}function Ub(r,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gd(e)}var Fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dg(r){return r.replace(Fb,Ob)}function Ob(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ng(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Bb={[Ss]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function zb(r){return Bb[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kb={[Wr]:"ENVMAP_MODE_REFRACTION"};function Gb(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":kb[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vb={[Pf]:"ENVMAP_BLENDING_MULTIPLY",[qm]:"ENVMAP_BLENDING_MIX",[Ym]:"ENVMAP_BLENDING_ADD"};function Hb(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Vb[r.combine]||"ENVMAP_BLENDING_NONE"}function Wb(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=zb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Gb(e),f=Hb(e),d=Ib(e),h=Lb(s),p=i.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ja).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ja).join(`
`),m.length>0&&(m+=`
`)):(_=[Ng(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),m=[Ng(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?re.tonemapping_pars_fragment:"",e.toneMapping!==Ji?Rb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Eb("linearToOutputTexel",e.outputColorSpace),Pb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),o=gd(o),o=Ig(o,e),o=Lg(o,e),a=gd(a),a=Ig(a,e),a=Lg(a,e),o=Dg(o),a=Dg(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===$f?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+_+o,b=x+m+a,v=Cg(i,i.VERTEX_SHADER,y),A=Cg(i,i.FRAGMENT_SHADER,b);i.attachShader(p,v),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(E){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(v)||"",I=i.getShaderInfoLog(A)||"",F=N.trim(),W=D.trim(),J=I.trim(),z=!0,H=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,v,A);else{let k=Pg(i,v,"vertex"),R=Pg(i,A,"fragment");qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+k+`
`+R)}else F!==""?Yt("WebGLProgram: Program Info Log:",F):(W===""||J==="")&&(H=!1);H&&(E.diagnostics={runnable:z,programLog:F,vertexShader:{log:W,prefix:_},fragmentShader:{log:J,prefix:m}})}i.deleteShader(v),i.deleteShader(A),g=new Do(i,p),M=Db(i,p)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,bb)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=A,this}var Xb=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xd(t),e.set(t,n)),n}},xd=class{constructor(t){this.id=Xb++,this.code=t,this.usedTimes=0}};function qb(r){return r===Xr||r===Ja||r===$a}function Yb(r,t,e,n,i,s){let o=new Ma,a=new _d,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,M,P,E,N,D){let I=E.fog,F=N.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||W,J),H=d[g.type],k=n.precision;g.precision!==null&&(k=n.getMaxPrecision(g.precision),k!==g.precision&&Yt("WebGLProgram.getParameters:",g.precision,"not supported, using",k,"instead."));let R=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,et=R!==void 0?R.length:0,ht=0;F.morphAttributes.position!==void 0&&(ht=1),F.morphAttributes.normal!==void 0&&(ht=2),F.morphAttributes.color!==void 0&&(ht=3);let Ct,Y,ut,xt;if(H){let st=Qi[H];Ct=st.vertexShader,Y=st.fragmentShader}else{Ct=g.vertexShader,Y=g.fragmentShader;let st=a.getVertexShaderStage(g),Rt=a.getFragmentShaderStage(g);a.update(g,st,Rt),ut=st.id,xt=Rt.id}let wt=r.getRenderTarget(),pt=r.state.buffers.depth.getReversed(),Lt=N.isInstancedMesh===!0,ee=N.isBatchedMesh===!0,Ut=!!g.map,Gt=!!g.matcap,Z=!!z,G=Z&&z.isPMREMTexture===!0,j=!!g.aoMap,tt=!!g.lightMap,U=!!g.bumpMap&&g.wireframe===!1,at=!!g.normalMap,At=!!g.displacementMap,St=!!g.emissiveMap,Ot=!!g.metalnessMap,Jt=!!g.roughnessMap,te=g.anisotropy>0,O=g.clearcoat>0,oe=g.diffuseRoughness>0,Kt=g.dispersion>0,Zt=g.retroreflectivity>0,vt=g.iridescence>0,pe=g.sheen>0,Vt=g.transmission>0,Xt=te&&!!g.anisotropyMap,C=O&&!!g.clearcoatMap,T=O&&!!g.clearcoatNormalMap,X=O&&!!g.clearcoatRoughnessMap,ft=oe&&!!g.diffuseRoughnessMap,ot=vt&&!!g.iridescenceMap,Mt=vt&&!!g.iridescenceThicknessMap,bt=pe&&!!g.sheenColorMap,$=pe&&!!g.sheenRoughnessMap,it=!!g.specularMap,yt=!!g.specularColorMap,Dt=!!g.specularIntensityMap,L=Vt&&!!g.transmissionMap,nt=Vt&&!!g.thicknessMap,dt=!!g.gradientMap,gt=!!g.alphaMap,Et=g.alphaTest>0,lt=!!g.alphaHash,_t=!!g.extensions,rt=Ji;g.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(rt=r.toneMapping);let ct=G?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,mt={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:Ct,fragmentShader:Y,defines:g.defines,customVertexShaderID:ut,customFragmentShaderID:xt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:k,batching:ee,batchingColor:ee&&N._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&N.instanceColor!==null,instancingMorph:Lt&&N.morphTexture!==null,outputColorSpace:wt===null?r.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ut,matcap:Gt,envMap:Z,envMapMode:Z&&z.mapping,envMapPMREM:G,envMapMaxLod:G?ct.length-1:null,envMapSize:G?ct[0].width:null,aoMap:j,lightMap:tt,bumpMap:U,normalMap:at,displacementMap:At,emissiveMap:St,normalMapObjectSpace:at&&g.normalMapType===$m,normalMapTangentSpace:at&&g.normalMapType===Fu,packedNormalMap:at&&g.normalMapType===Fu&&qb(g.normalMap.format),metalnessMap:Ot,roughnessMap:Jt,anisotropy:te,anisotropyMap:Xt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:oe,diffuseRoughnessMap:ft,dispersion:Kt,retroreflection:Zt,iridescence:vt,iridescenceMap:ot,iridescenceThicknessMap:Mt,sheen:pe,sheenColorMap:bt,sheenRoughnessMap:$,specularMap:it,specularColorMap:yt,specularIntensityMap:Dt,transmission:Vt,transmissionMap:L,thicknessMap:nt,gradientMap:dt,opaque:g.transparent===!1&&g.blending===Io&&g.alphaToCoverage===!1,alphaMap:gt,alphaTest:Et,alphaHash:lt,combine:g.combine,mapUv:Ut&&h(g.map.channel),aoMapUv:j&&h(g.aoMap.channel),lightMapUv:tt&&h(g.lightMap.channel),bumpMapUv:U&&h(g.bumpMap.channel),normalMapUv:at&&h(g.normalMap.channel),displacementMapUv:At&&h(g.displacementMap.channel),emissiveMapUv:St&&h(g.emissiveMap.channel),metalnessMapUv:Ot&&h(g.metalnessMap.channel),roughnessMapUv:Jt&&h(g.roughnessMap.channel),anisotropyMapUv:Xt&&h(g.anisotropyMap.channel),clearcoatMapUv:C&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&h(g.sheenRoughnessMap.channel),specularMapUv:it&&h(g.specularMap.channel),specularColorMapUv:yt&&h(g.specularColorMap.channel),specularIntensityMapUv:Dt&&h(g.specularIntensityMap.channel),transmissionMapUv:L&&h(g.transmissionMap.channel),thicknessMapUv:nt&&h(g.thicknessMap.channel),alphaMapUv:gt&&h(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(at||te),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Ut||gt),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&at===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ht,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(st=>st.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ut&&g.map.isVideoTexture===!0&&de.getTransfer(g.map.colorSpace)===ve,decodeVideoTextureEmissive:St&&g.emissiveMap.isVideoTexture===!0&&de.getTransfer(g.emissiveMap.colorSpace)===ve,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xn,flipSided:g.side===Nn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:_t&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&g.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function _(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)M.push(P),M.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(m(M,g),x(M,g)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function x(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let M=d[g.type],P;if(M){let E=Qi[M];P=mg.clone(E.uniforms)}else P=g.uniforms;return P}function b(g,M){let P=u.get(M);return P!==void 0?++P.usedTimes:(P=new Wb(r,M,g,i),c.push(P),u.set(M,P)),P}function v(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function A(g){a.remove(g)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:S}}function Zb(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Jb(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Ug(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Fg(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,p,_,m,x){let y=r[t];return y===void 0?(y={id:d.id,object:d,geometry:h,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:x},r[t]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=p,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=x),t++,y}function l(d,h,p,_,m,x,y){y.reversedDepth===!0&&(m=-m);let b=a(d,h,p,_,m,x);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):e.push(b)}function c(d,h,p,_,m,x){let y=a(d,h,p,_,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function u(d,h){e.length>1&&e.sort(d||Jb),n.length>1&&n.sort(h||Ug),i.length>1&&i.sort(h||Ug)}function f(){for(let d=t,h=r.length;d<h;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:f,sort:u}}function $b(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Fg,r.set(n,[o])):i>=s.length?(o=new Fg,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Kb(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new he};break;case"SpotLight":e={position:new V,direction:new V,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new V,halfWidth:new V,halfHeight:new V};break}return r[t.id]=e,e}}}function Qb(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var jb=0;function t1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function e1(r){let t=new Kb,e=Qb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,s=new Le,o=new Le;function a(c){let u=0,f=0,d=0,h=0,p=0,_=0,m=0,x=0,y=0,b=0,v=0,A=0,S=0,g=0,M=0,P=0;c.sort(t1);for(let N=0,D=c.length;N<D;N++){let I=c[N],F=I.color,W=I.intensity,J=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xr?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*W,f+=F.g*W,d+=F.b*W;else if(I.isSunLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,R=e.get(I);R.shadowIntensity=k.intensity,R.shadowBias=k.bias,R.shadowNormalBias=k.normalBias,R.shadowRadius=k.radius,R.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=R,n.sunShadowMap[p]=z;let et=k.getViewportCount();for(let ht=0;ht<et;ht++)n.sunShadowMatrix[_+ht]=k.getMatrix(ht),n.sunShadowCascade[_+ht]=k._cascadeData[ht];_+=et,p++}n.sun[h]=H,h++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,R=e.get(I);R.shadowIntensity=k.intensity,R.shadowBias=k.bias,R.shadowNormalBias=k.normalBias,R.shadowRadius=k.radius,R.shadowMapSize=k.mapSize,n.directionalShadow[m]=R,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=H,m++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(F).multiplyScalar(W),H.distance=J,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[y]=H;let k=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,k.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[y]=k.matrix,I.castShadow){let R=e.get(I);R.shadowIntensity=k.intensity,R.shadowBias=k.bias,R.shadowNormalBias=k.normalBias,R.shadowRadius=k.radius,R.shadowMapSize=k.mapSize,n.spotShadow[y]=R,n.spotShadowMap[y]=z,g++}y++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(F).multiplyScalar(W),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=H,b++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let k=I.shadow,R=e.get(I);R.shadowIntensity=k.intensity,R.shadowBias=k.bias,R.shadowNormalBias=k.normalBias,R.shadowRadius=k.radius,R.shadowMapSize=k.mapSize,R.shadowCameraNear=k.camera.near,R.shadowCameraFar=k.camera.far,n.pointShadow[x]=R,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=I.shadow.matrix,S++}n.point[x]=H,x++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(W),H.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[v]=H,v++}}b>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==h||E.directionalLength!==m||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==b||E.hemiLength!==v||E.numSunShadows!==p||E.numDirectionalShadows!==A||E.numPointShadows!==S||E.numSpotShadows!==g||E.numSpotMaps!==M)&&(n.sun.length=h,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=x,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,E.sunLength=h,E.directionalLength=m,E.pointLength=x,E.spotLength=y,E.rectAreaLength=b,E.hemiLength=v,E.numSunShadows=p,E.numDirectionalShadows=A,E.numPointShadows=S,E.numSpotShadows=g,E.numSpotMaps=M,n.version=jb++)}function l(c,u){let f=0,d=0,h=0,p=0,_=0,m=0,x=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(x),d++}else if(v.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(x),p++}else if(v.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(x),o.identity(),s.copy(v.matrixWorld),s.premultiply(x),o.extractRotation(s),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let A=n.point[h];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(x),h++}else if(v.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Og(r){let t=new e1(r),e=[],n=[],i=[];function s(f){u.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function n1(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Og(r),t.set(i,[a])):s>=o.length?(a=new Og(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r1=`uniform sampler2D shadow_pass;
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
}`,s1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],o1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Bg=new Le,Qa=new V,hd=new V;function a1(r,t,e){let n=new Br,i=new Tt,s=new Tt,o=new Ee,a=new Bc,l=new zc,c={},u=e.maxTextureSize,f={[Hr]:Nn,[Nn]:Hr,[Xn]:Xn},d=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:i1,fragmentShader:r1}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new fn;p.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Mn(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let x=this.type;this.render=function(S,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Em&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let P=r.getRenderTarget(),E=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),D=r.state;D.setBlending(bs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=x!==this.type;I&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=S.length;F<W;F++){let J=S[F],z=J.shadow;if(z===void 0){Yt("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let H=z.getFrameExtents();i.multiply(H),s.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/H.x),i.x=s.x*H.x,z.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/H.y),i.y=s.y*H.y,z.mapSize.y=s.y));let k=r.state.buffers.depth.getReversed();if(z.camera._reversedDepth=k,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Po){if(J.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new si(i.x,i.y,{format:Xr,type:Fi,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new pr(i.x,i.y,Yn),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=qi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Oe,z.map.depthTexture.magFilter=Oe}else J.isPointLight?(z.map=new tl(i.x),z.map.depthTexture=new wa(i.x,Ui)):(z.map=new si(i.x,i.y),z.map.depthTexture=new pr(i.x,i.y,Ui)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=qi,this.type===Ss?(z.map.depthTexture.compareFunction=k?Zf:Yf,z.map.depthTexture.minFilter=Ln,z.map.depthTexture.magFilter=Ln):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Oe,z.map.depthTexture.magFilter=Oe);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let R=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,M);let et=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let ht=0;ht<R;ht++){let Ct=z.getCamera(ht);if(J.isPointLight){let Y=z.camera,ut=z.matrix,xt=J.distance||Y.far;xt!==Y.far&&(Y.far=xt,Y.updateProjectionMatrix()),Qa.setFromMatrixPosition(J.matrixWorld),Y.position.copy(Qa),hd.copy(Y.position),hd.add(s1[ht]),Y.up.copy(o1[ht]),Y.lookAt(hd),Y.updateMatrixWorld(),ut.makeTranslation(-Qa.x,-Qa.y,-Qa.z),Bg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Bg,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)r.setRenderTarget(z.map,ht),r.clear();else{ht===0&&(r.setRenderTarget(z.map),r.clear());let Y=z.getViewport(ht);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),D.viewport(o)}n=z.getFrustum(ht),v(g,M,Ct,J,et,this.type)}z.isPointLightShadow!==!0&&this.type===Po&&y(z,M),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,r.setRenderTarget(P,E,N)};function y(S,g){let M=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new si(i.x,i.y,{format:Xr,type:Fi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(g,null,M,d,_,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(g,null,M,h,_,null)}function b(S,g,M,P){let E=null,N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)E=N;else if(E=M.isPointLight===!0?l:a,r.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=E.uuid,I=g.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let W=F[I];W===void 0&&(W=E.clone(),F[I]=W,g.addEventListener("dispose",A)),E=W}if(E.visible=g.visible,E.wireframe=g.wireframe,P===Po?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:f[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=r.properties.get(E);D.light=M}return E}function v(S,g,M,P,E,N){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Po)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let F=t.update(S),W=S.material;if(Array.isArray(W)){let J=F.groups;for(let z=0,H=J.length;z<H;z++){let k=J[z],R=W[k.materialIndex];if(R&&R.visible){let et=b(S,R,P,N);S.onBeforeShadow(r,S,g,M,F,et,k),r.renderBufferDirect(M,null,F,et,S,k),S.onAfterShadow(r,S,g,M,F,et,k)}}}else if(W.visible){let J=b(S,W,P,N);S.onBeforeShadow(r,S,g,M,F,J,null),r.renderBufferDirect(M,null,F,J,S,null),S.onAfterShadow(r,S,g,M,F,J,null)}}let I=S.children;for(let F=0,W=I.length;F<W;F++)v(I[F],g,M,P,E,N)}function A(S){S.target.removeEventListener("dispose",A);for(let M in c){let P=c[M],E=S.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function l1(r,t){function e(){let L=!1,nt=new Ee,dt=null,gt=new Ee(0,0,0,0);return{setMask:function(Et){dt!==Et&&!L&&(r.colorMask(Et,Et,Et,Et),dt=Et)},setLocked:function(Et){L=Et},setClear:function(Et,lt,_t,rt,ct){ct===!0&&(Et*=rt,lt*=rt,_t*=rt),nt.set(Et,lt,_t,rt),gt.equals(nt)===!1&&(r.clearColor(Et,lt,_t,rt),gt.copy(nt))},reset:function(){L=!1,dt=null,gt.set(-1,0,0,0)}}}function n(){let L=!1,nt=!1,dt=null,gt=null,Et=null;return{setReversed:function(lt){if(nt!==lt){let _t=t.get("EXT_clip_control");lt?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),nt=lt;let rt=Et;Et=null,this.setClear(rt)}},getReversed:function(){return nt},setTest:function(lt){lt?pt(r.DEPTH_TEST):Lt(r.DEPTH_TEST)},setMask:function(lt){dt!==lt&&!L&&(r.depthMask(lt),dt=lt)},setFunc:function(lt){if(nt&&(lt=ag[lt]),gt!==lt){switch(lt){case gc:r.depthFunc(r.NEVER);break;case _c:r.depthFunc(r.ALWAYS);break;case xc:r.depthFunc(r.LESS);break;case fo:r.depthFunc(r.LEQUAL);break;case vc:r.depthFunc(r.EQUAL);break;case yc:r.depthFunc(r.GEQUAL);break;case Mc:r.depthFunc(r.GREATER);break;case Sc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}gt=lt}},setLocked:function(lt){L=lt},setClear:function(lt){Et!==lt&&(Et=lt,nt&&(lt=1-lt),r.clearDepth(lt))},reset:function(){L=!1,dt=null,gt=null,Et=null,nt=!1}}}function i(){let L=!1,nt=null,dt=null,gt=null,Et=null,lt=null,_t=null,rt=null,ct=null;return{setTest:function(mt){L||(mt?pt(r.STENCIL_TEST):Lt(r.STENCIL_TEST))},setMask:function(mt){nt!==mt&&!L&&(r.stencilMask(mt),nt=mt)},setFunc:function(mt,st,Rt){(dt!==mt||gt!==st||Et!==Rt)&&(r.stencilFunc(mt,st,Rt),dt=mt,gt=st,Et=Rt)},setOp:function(mt,st,Rt){(lt!==mt||_t!==st||rt!==Rt)&&(r.stencilOp(mt,st,Rt),lt=mt,_t=st,rt=Rt)},setLocked:function(mt){L=mt},setClear:function(mt){ct!==mt&&(r.clearStencil(mt),ct=mt)},reset:function(){L=!1,nt=null,dt=null,gt=null,Et=null,lt=null,_t=null,rt=null,ct=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],_=null,m=!1,x=null,y=null,b=null,v=null,A=null,S=null,g=null,M=new he(0,0,0),P=0,E=!1,N=null,D=null,I=null,F=null,W=null,J=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=H>=2);let R=null,et={},ht=r.getParameter(r.SCISSOR_BOX),Ct=r.getParameter(r.VIEWPORT),Y=new Ee().fromArray(ht),ut=new Ee().fromArray(Ct);function xt(L,nt,dt,gt){let Et=new Uint8Array(4),lt=r.createTexture();r.bindTexture(L,lt),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let _t=0;_t<dt;_t++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(nt,0,r.RGBA,1,1,gt,0,r.RGBA,r.UNSIGNED_BYTE,Et):r.texImage2D(nt+_t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Et);return lt}let wt={};wt[r.TEXTURE_2D]=xt(r.TEXTURE_2D,r.TEXTURE_2D,1),wt[r.TEXTURE_CUBE_MAP]=xt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[r.TEXTURE_2D_ARRAY]=xt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),wt[r.TEXTURE_3D]=xt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(r.DEPTH_TEST),o.setFunc(fo),at(!1),At(Tf),pt(r.CULL_FACE),tt(bs);function pt(L){u[L]!==!0&&(r.enable(L),u[L]=!0)}function Lt(L){u[L]!==!1&&(r.disable(L),u[L]=!1)}function ee(L,nt){return L===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===nt&&d[r.READ_FRAMEBUFFER]===nt?!1:(r.bindFramebuffer(r.FRAMEBUFFER,nt),d[r.DRAW_FRAMEBUFFER]=nt,d[r.READ_FRAMEBUFFER]=nt,!0):d[L]===nt?!1:(r.bindFramebuffer(L,nt),d[L]=nt,!0)}function Ut(L){return L===r.FRAMEBUFFER&&(L=r.DRAW_FRAMEBUFFER),d[L]||null}function Gt(L,nt){let dt=p,gt=!1;if(L){dt=h.get(nt),dt===void 0&&(dt=[],h.set(nt,dt));let Et=L.textures;if(dt.length!==Et.length||dt[0]!==r.COLOR_ATTACHMENT0){for(let lt=0,_t=Et.length;lt<_t;lt++)dt[lt]=r.COLOR_ATTACHMENT0+lt;dt.length=Et.length,gt=!0}}else dt[0]!==r.BACK&&(dt[0]=r.BACK,gt=!0);gt&&r.drawBuffers(dt)}function Z(L){return _!==L?(r.useProgram(L),_=L,!0):!1}let G={[Ts]:r.FUNC_ADD,[Rm]:r.FUNC_SUBTRACT,[Pm]:r.FUNC_REVERSE_SUBTRACT};G[Im]=r.MIN,G[Lm]=r.MAX;let j={[Dm]:r.ZERO,[Nm]:r.ONE,[Um]:r.SRC_COLOR,[Cf]:r.SRC_ALPHA,[Gm]:r.SRC_ALPHA_SATURATE,[zm]:r.DST_COLOR,[Om]:r.DST_ALPHA,[Fm]:r.ONE_MINUS_SRC_COLOR,[Rf]:r.ONE_MINUS_SRC_ALPHA,[km]:r.ONE_MINUS_DST_COLOR,[Bm]:r.ONE_MINUS_DST_ALPHA,[Vm]:r.CONSTANT_COLOR,[Hm]:r.ONE_MINUS_CONSTANT_COLOR,[Wm]:r.CONSTANT_ALPHA,[Xm]:r.ONE_MINUS_CONSTANT_ALPHA};function tt(L,nt,dt,gt,Et,lt,_t,rt,ct,mt){if(L===bs){m===!0&&(Lt(r.BLEND),m=!1);return}if(m===!1&&(pt(r.BLEND),m=!0),L!==Cm){if(L!==x||mt!==E){if((y!==Ts||A!==Ts)&&(r.blendEquation(r.FUNC_ADD),y=Ts,A=Ts),mt)switch(L){case Io:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case wf:r.blendFunc(r.ONE,r.ONE);break;case Af:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ef:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:qt("WebGLState: Invalid blending: ",L);break}else switch(L){case Io:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case wf:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Af:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ef:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",L);break}b=null,v=null,S=null,g=null,M.set(0,0,0),P=0,x=L,E=mt}return}Et=Et||nt,lt=lt||dt,_t=_t||gt,(nt!==y||Et!==A)&&(r.blendEquationSeparate(G[nt],G[Et]),y=nt,A=Et),(dt!==b||gt!==v||lt!==S||_t!==g)&&(r.blendFuncSeparate(j[dt],j[gt],j[lt],j[_t]),b=dt,v=gt,S=lt,g=_t),(rt.equals(M)===!1||ct!==P)&&(r.blendColor(rt.r,rt.g,rt.b,ct),M.copy(rt),P=ct),x=L,E=!1}function U(L,nt){L.side===Xn?Lt(r.CULL_FACE):pt(r.CULL_FACE);let dt=L.side===Nn;nt&&(dt=!dt),at(dt),L.blending===Io&&L.transparent===!1?tt(bs):tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let gt=L.stencilWrite;a.setTest(gt),gt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pt(r.SAMPLE_ALPHA_TO_COVERAGE):Lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function at(L){N!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),N=L)}function At(L){L!==wm?(pt(r.CULL_FACE),L!==D&&(L===Tf?r.cullFace(r.BACK):L===Am?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Lt(r.CULL_FACE),D=L}function St(L){L!==I&&(z&&r.lineWidth(L),I=L)}function Ot(L,nt,dt){L?(pt(r.POLYGON_OFFSET_FILL),(F!==nt||W!==dt)&&(F=nt,W=dt,o.getReversed()&&(nt=-nt,dt=-dt),r.polygonOffset(nt,dt))):Lt(r.POLYGON_OFFSET_FILL)}function Jt(L){L?pt(r.SCISSOR_TEST):Lt(r.SCISSOR_TEST)}function te(L){L===void 0&&(L=r.TEXTURE0+J-1),R!==L&&(r.activeTexture(L),R=L)}function O(L,nt,dt){dt===void 0&&(R===null?dt=r.TEXTURE0+J-1:dt=R);let gt=et[dt];gt===void 0&&(gt={type:void 0,texture:void 0},et[dt]=gt),(gt.type!==L||gt.texture!==nt)&&(R!==dt&&(r.activeTexture(dt),R=dt),r.bindTexture(L,nt||wt[L]),gt.type=L,gt.texture=nt)}function oe(){let L=et[R];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Kt(){try{r.compressedTexImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Zt(){try{r.compressedTexImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function vt(){try{r.texSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function pe(){try{r.texSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function Vt(){try{r.compressedTexSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Xt(){try{r.compressedTexSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function C(){try{r.texStorage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function T(){try{r.texStorage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function X(){try{r.texImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function ft(){try{r.texImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function ot(L){return f[L]!==void 0?f[L]:r.getParameter(L)}function Mt(L,nt){f[L]!==nt&&(r.pixelStorei(L,nt),f[L]=nt)}function bt(L){Y.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function $(L){ut.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),ut.copy(L))}function it(L,nt){let dt=c.get(nt);dt===void 0&&(dt=new WeakMap,c.set(nt,dt));let gt=dt.get(L);gt===void 0&&(gt=r.getUniformBlockIndex(nt,L.name),r.uniformBlockBinding(nt,gt,gt),dt.set(L,gt))}function yt(L,nt,dt){let Et=c.get(nt).get(L);l[Et]!==dt&&(r.bindBufferBase(r.UNIFORM_BUFFER,Et,dt),l[Et]=dt)}function Dt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},f={},R=null,et={},d={},l={},h=new WeakMap,p=[],_=null,m=!1,x=null,y=null,b=null,v=null,A=null,S=null,g=null,M=new he(0,0,0),P=0,E=!1,N=null,D=null,I=null,F=null,W=null,Y.set(0,0,r.canvas.width,r.canvas.height),ut.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pt,disable:Lt,bindFramebuffer:ee,getBoundFramebuffer:Ut,drawBuffers:Gt,useProgram:Z,setBlending:tt,setMaterial:U,setFlipSided:at,setCullFace:At,setLineWidth:St,setPolygonOffset:Ot,setScissorTest:Jt,activeTexture:te,bindTexture:O,unbindTexture:oe,compressedTexImage2D:Kt,compressedTexImage3D:Zt,texImage2D:X,texImage3D:ft,pixelStorei:Mt,getParameter:ot,updateUBOMapping:it,uniformBlockBinding:yt,texStorage2D:C,texStorage3D:T,texSubImage2D:vt,texSubImage3D:pe,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Xt,scissor:bt,viewport:$,reset:Dt}}function c1(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,T){return m?new OffscreenCanvas(C,T):mo("canvas")}function y(C,T,X){let ft=1,ot=Xt(C);if((ot.width>X||ot.height>X)&&(ft=X/Math.max(ot.width,ot.height)),ft<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Mt=Math.floor(ft*ot.width),bt=Math.floor(ft*ot.height);d===void 0&&(d=x(Mt,bt));let $=T?x(Mt,bt):d;return $.width=Mt,$.height=bt,$.getContext("2d").drawImage(C,0,0,Mt,bt),Yt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Mt+"x"+bt+")."),$}else return"data"in C&&Yt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),C;return C}function b(C){return C.type===Yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){r.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(C,T,X,ft,ot,Mt=!1){if(C!==null){if(r[C]!==void 0)return r[C];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;ft&&(bt=t.get("EXT_texture_norm16"),bt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=T;if(T===r.RED&&(X===r.FLOAT&&($=r.R32F),X===r.HALF_FLOAT&&($=r.R16F),X===r.UNSIGNED_BYTE&&($=r.R8),X===r.UNSIGNED_SHORT&&bt&&($=bt.R16_EXT),X===r.SHORT&&bt&&($=bt.R16_SNORM_EXT)),T===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.R8UI),X===r.UNSIGNED_SHORT&&($=r.R16UI),X===r.UNSIGNED_INT&&($=r.R32UI),X===r.BYTE&&($=r.R8I),X===r.SHORT&&($=r.R16I),X===r.INT&&($=r.R32I)),T===r.RG&&(X===r.FLOAT&&($=r.RG32F),X===r.HALF_FLOAT&&($=r.RG16F),X===r.UNSIGNED_BYTE&&($=r.RG8),X===r.UNSIGNED_SHORT&&bt&&($=bt.RG16_EXT),X===r.SHORT&&bt&&($=bt.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.RG8UI),X===r.UNSIGNED_SHORT&&($=r.RG16UI),X===r.UNSIGNED_INT&&($=r.RG32UI),X===r.BYTE&&($=r.RG8I),X===r.SHORT&&($=r.RG16I),X===r.INT&&($=r.RG32I)),T===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.RGB8UI),X===r.UNSIGNED_SHORT&&($=r.RGB16UI),X===r.UNSIGNED_INT&&($=r.RGB32UI),X===r.BYTE&&($=r.RGB8I),X===r.SHORT&&($=r.RGB16I),X===r.INT&&($=r.RGB32I)),T===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.RGBA8UI),X===r.UNSIGNED_SHORT&&($=r.RGBA16UI),X===r.UNSIGNED_INT&&($=r.RGBA32UI),X===r.BYTE&&($=r.RGBA8I),X===r.SHORT&&($=r.RGBA16I),X===r.INT&&($=r.RGBA32I)),T===r.RGB&&(X===r.UNSIGNED_SHORT&&bt&&($=bt.RGB16_EXT),X===r.SHORT&&bt&&($=bt.RGB16_SNORM_EXT),X===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),T===r.RGBA){let it=Mt?va:de.getTransfer(ot);X===r.FLOAT&&($=r.RGBA32F),X===r.HALF_FLOAT&&($=r.RGBA16F),X===r.UNSIGNED_BYTE&&($=it===ve?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT&&bt&&($=bt.RGBA16_EXT),X===r.SHORT&&bt&&($=bt.RGBA16_SNORM_EXT),X===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function g(C,T){let X;return C?T===null||T===Ui||T===As?X=r.DEPTH24_STENCIL8:T===Yn?X=r.DEPTH32F_STENCIL8:T===Lo&&(X=r.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ui||T===As?X=r.DEPTH_COMPONENT24:T===Yn?X=r.DEPTH_COMPONENT32F:T===Lo&&(X=r.DEPTH_COMPONENT16),X}function M(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Oe&&C.minFilter!==Ln?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),_.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function N(C){I(C.target)}function D(C){F(C.target)}function I(C){C.removeEventListener("dispose",N),E(C),J(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function F(C){C.removeEventListener("dispose",D),E(C),H(C)}function W(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):I(T))}p.clear(),f.clear()}function J(C){let T=n.get(C);if(T.__webglInit===void 0)return;let X=C.source,ft=h.get(X);if(ft){let ot=ft[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&z(C),Object.keys(ft).length===0&&h.delete(X)}n.remove(C)}function z(C){let T=n.get(C);r.deleteTexture(T.__webglTexture);let X=C.source,ft=h.get(X);delete ft[T.__cacheKey],o.memory.textures--}function H(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&I(X),C.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let Mt=0;Mt<T.__webglFramebuffer[ot].length;Mt++)r.deleteFramebuffer(T.__webglFramebuffer[ot][Mt]);else r.deleteFramebuffer(T.__webglFramebuffer[ot]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)r.deleteFramebuffer(T.__webglFramebuffer[ot]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)T.__webglColorRenderbuffer[ot]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ot]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ft=C.textures;for(let ot=0,Mt=ft.length;ot<Mt;ot++){let bt=n.get(ft[ot]);bt.__webglTexture&&(r.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(ft[ot])}n.remove(C)}let k=0;function R(){k=0}function et(){return k}function ht(C){k=C}function Ct(){let C=k;return C>=i.maxTextures&&Yt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,C}function Y(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ut(C,T){let X=n.get(C);if(C.isVideoTexture&&pe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let ft=C.image;if(ft===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(X,C,T);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+T)}function xt(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){tt(X,C,T);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+T)}function wt(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){tt(X,C,T);return}e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+T)}function pt(C,T){let X=n.get(C);if(C.version>0&&X.__version!==C.version){U(X,C,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+T)}let Lt={[bc]:r.REPEAT,[Wi]:r.CLAMP_TO_EDGE,[Tc]:r.MIRRORED_REPEAT},ee={[Oe]:r.NEAREST,[jc]:r.NEAREST_MIPMAP_NEAREST,[zf]:r.NEAREST_MIPMAP_LINEAR,[Ln]:r.LINEAR,[Zm]:r.LINEAR_MIPMAP_NEAREST,[ws]:r.LINEAR_MIPMAP_LINEAR},Ut={[Qm]:r.NEVER,[Jf]:r.ALWAYS,[jm]:r.LESS,[Yf]:r.LEQUAL,[tg]:r.EQUAL,[Zf]:r.GEQUAL,[eg]:r.GREATER,[ng]:r.NOTEQUAL};function Gt(C,T){let X=T.magFilter,ft=T.minFilter;if(T.type===Yn&&T.format!==qi&&T.format!==$i&&t.has("OES_texture_float_linear")===!1&&((X!==Oe||ft!==Oe&&ft!==jc)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Oe,ft=ft!==Oe&&ft!==Ln&&T.mipmaps.length>0?jc:Oe),r.texParameteri(C,r.TEXTURE_WRAP_S,Lt[T.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Lt[T.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Lt[T.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,ee[X]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,ee[ft]),T.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Oe||T.minFilter!==zf&&T.minFilter!==ws||T.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Z(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",N),P(T));let ft=T.source,ot=h.get(ft);ot===void 0&&(ot={},h.set(ft,ot));let Mt=Y(T);if(Mt!==C.__cacheKey){ot[Mt]===void 0&&(ot[Mt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ot[Mt].usedTimes++;let bt=ot[C.__cacheKey];bt!==void 0&&(ot[C.__cacheKey].usedTimes--,bt.usedTimes===0&&z(T)),C.__cacheKey=Mt,C.__webglTexture=ot[Mt].texture}return X}function G(C,T,X){return Math.floor(Math.floor(C/X)/T)}function j(C,T,X,ft){let Mt=C.updateRanges;if(Mt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,X,ft,T.data);else{Mt.sort((Dt,L)=>Dt.start-L.start);let bt=0;for(let Dt=1;Dt<Mt.length;Dt++){let L=Mt[bt],nt=Mt[Dt],dt=L.start+L.count,gt=G(nt.start,T.width,4),Et=G(L.start,T.width,4);nt.start<=dt+1&&gt===Et&&G(nt.start+nt.count-1,T.width,4)===gt?L.count=Math.max(L.count,nt.start+nt.count-L.start):(++bt,Mt[bt]=nt)}Mt.length=bt+1;let $=e.getParameter(r.UNPACK_ROW_LENGTH),it=e.getParameter(r.UNPACK_SKIP_PIXELS),yt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Dt=0,L=Mt.length;Dt<L;Dt++){let nt=Mt[Dt],dt=Math.floor(nt.start/4),gt=Math.ceil(nt.count/4),Et=dt%T.width,lt=Math.floor(dt/T.width),_t=gt,rt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(r.UNPACK_SKIP_ROWS,lt),e.texSubImage2D(r.TEXTURE_2D,0,Et,lt,_t,rt,X,ft,T.data)}C.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,$),e.pixelStorei(r.UNPACK_SKIP_PIXELS,it),e.pixelStorei(r.UNPACK_SKIP_ROWS,yt)}}function tt(C,T,X){let ft=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ft=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ft=r.TEXTURE_3D);let ot=Z(C,T),Mt=T.source;e.bindTexture(ft,C.__webglTexture,r.TEXTURE0+X);let bt=n.get(Mt);if(Mt.version!==bt.__version||ot===!0){if(e.activeTexture(r.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let rt=de.getPrimaries(de.workingColorSpace),ct=T.colorSpace===_r?null:de.getPrimaries(T.colorSpace),mt=T.colorSpace===_r||rt===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let it=y(T.image,!1,i.maxTextureSize);it=Vt(T,it);let yt=s.convert(T.format,T.colorSpace),Dt=s.convert(T.type),L=S(T.internalFormat,yt,Dt,T.normalized,T.colorSpace,T.isVideoTexture);Gt(ft,T);let nt,dt=T.mipmaps,gt=T.isVideoTexture!==!0,Et=bt.__version===void 0||ot===!0,lt=Mt.dataReady,_t=M(T,it);if(T.isDepthTexture)L=g(T.format===$i,T.type),Et&&(gt?e.texStorage2D(r.TEXTURE_2D,1,L,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,L,it.width,it.height,0,yt,Dt,null));else if(T.isDataTexture)if(dt.length>0){gt&&Et&&e.texStorage2D(r.TEXTURE_2D,_t,L,dt[0].width,dt[0].height);for(let rt=0,ct=dt.length;rt<ct;rt++)nt=dt[rt],gt?lt&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,nt.width,nt.height,yt,Dt,nt.data):e.texImage2D(r.TEXTURE_2D,rt,L,nt.width,nt.height,0,yt,Dt,nt.data);T.generateMipmaps=!1}else gt?(Et&&e.texStorage2D(r.TEXTURE_2D,_t,L,it.width,it.height),lt&&j(T,it,yt,Dt)):e.texImage2D(r.TEXTURE_2D,0,L,it.width,it.height,0,yt,Dt,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){gt&&Et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,_t,L,dt[0].width,dt[0].height,it.depth);for(let rt=0,ct=dt.length;rt<ct;rt++)if(nt=dt[rt],T.format!==Oi)if(yt!==null)if(gt){if(lt)if(T.layerUpdates.size>0){let mt=rd(nt.width,nt.height,T.format,T.type);for(let st of T.layerUpdates){let Rt=nt.data.subarray(st*mt/nt.data.BYTES_PER_ELEMENT,(st+1)*mt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,st,nt.width,nt.height,1,yt,Rt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,0,nt.width,nt.height,it.depth,yt,nt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,rt,L,nt.width,nt.height,it.depth,0,nt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?lt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,0,nt.width,nt.height,it.depth,yt,Dt,nt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,rt,L,nt.width,nt.height,it.depth,0,yt,Dt,nt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{gt&&Et&&e.texStorage2D(r.TEXTURE_2D,_t,L,dt[0].width,dt[0].height);for(let rt=0,ct=dt.length;rt<ct;rt++)nt=dt[rt],T.format!==Oi?yt!==null?gt?lt&&e.compressedTexSubImage2D(r.TEXTURE_2D,rt,0,0,nt.width,nt.height,yt,nt.data):e.compressedTexImage2D(r.TEXTURE_2D,rt,L,nt.width,nt.height,0,nt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?lt&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,nt.width,nt.height,yt,Dt,nt.data):e.texImage2D(r.TEXTURE_2D,rt,L,nt.width,nt.height,0,yt,Dt,nt.data)}else if(T.isDataArrayTexture)if(gt){if(Et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,_t,L,it.width,it.height,it.depth),lt)if(T.layerUpdates.size>0){let rt=rd(it.width,it.height,T.format,T.type);for(let ct of T.layerUpdates){let mt=it.data.subarray(ct*rt/it.data.BYTES_PER_ELEMENT,(ct+1)*rt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ct,it.width,it.height,1,yt,Dt,mt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,Dt,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,L,it.width,it.height,it.depth,0,yt,Dt,it.data);else if(T.isData3DTexture)gt?(Et&&e.texStorage3D(r.TEXTURE_3D,_t,L,it.width,it.height,it.depth),lt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,Dt,it.data)):e.texImage3D(r.TEXTURE_3D,0,L,it.width,it.height,it.depth,0,yt,Dt,it.data);else if(T.isFramebufferTexture){if(Et)if(gt)e.texStorage2D(r.TEXTURE_2D,_t,L,it.width,it.height);else{let rt=it.width,ct=it.height;for(let mt=0;mt<_t;mt++)e.texImage2D(r.TEXTURE_2D,mt,L,rt,ct,0,yt,Dt,null),rt>>=1,ct>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let rt=r.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==rt){rt.appendChild(it),f.add(T),rt.onpaint=Rt=>{let ae=Rt.changedElements;for(let Qt of f)ae.includes(Qt.image)&&(Qt.needsUpdate=!0)},rt.requestPaint();return}let ct;try{ct=rt.getElementImageDefaultSize(it)}catch(Rt){if(Rt.name!=="InvalidStateError")throw Rt;rt.requestPaint();return}let mt=Math.ceil(ct.width),st=Math.ceil(ct.height);if(mt===0||st===0)return;(Et||C.__width!==mt||C.__height!==st)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,mt,st,0,r.RGBA,r.UNSIGNED_BYTE,null),C.__width=mt,C.__height=st),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,it,{width:mt,height:st}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(dt.length>0){if(gt&&Et){let rt=Xt(dt[0]);e.texStorage2D(r.TEXTURE_2D,_t,L,rt.width,rt.height)}for(let rt=0,ct=dt.length;rt<ct;rt++)nt=dt[rt],gt?lt&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,yt,Dt,nt):e.texImage2D(r.TEXTURE_2D,rt,L,yt,Dt,nt);T.generateMipmaps=!1}else if(gt){if(Et){let rt=Xt(it);e.texStorage2D(r.TEXTURE_2D,_t,L,rt.width,rt.height)}lt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,Dt,it)}else e.texImage2D(r.TEXTURE_2D,0,L,yt,Dt,it);b(T)&&T.mipmapsAutoUpdate===!0&&v(ft),bt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function U(C,T,X){if(T.image.length!==6)return;let ft=Z(C,T),ot=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+X);let Mt=n.get(ot);if(ot.version!==Mt.__version||ft===!0){e.activeTexture(r.TEXTURE0+X);let bt=de.getPrimaries(de.workingColorSpace),$=T.colorSpace===_r?null:de.getPrimaries(T.colorSpace),it=T.colorSpace===_r||bt===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let yt=T.isCompressedTexture||T.image[0].isCompressedTexture,Dt=T.image[0]&&T.image[0].isDataTexture,L=[];for(let st=0;st<6;st++)!yt&&!Dt?L[st]=y(T.image[st],!0,i.maxCubemapSize):L[st]=Dt?T.image[st].image:T.image[st],L[st]=Vt(T,L[st]);let nt=L[0],dt=s.convert(T.format,T.colorSpace),gt=s.convert(T.type),Et=S(T.internalFormat,dt,gt,T.normalized,T.colorSpace),lt=T.isVideoTexture!==!0,_t=Mt.__version===void 0||ft===!0,rt=ot.dataReady,ct=M(T,nt);Gt(r.TEXTURE_CUBE_MAP,T);let mt;if(T.isDepthTexture){if(Et=g(T.format===$i,T.type),_t)if(lt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,Et,nt.width,nt.height);else for(let st=0;st<6;st++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Et,nt.width,nt.height,0,dt,gt,null)}else if(yt){lt&&_t&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Et,nt.width,nt.height);for(let st=0;st<6;st++){mt=L[st].mipmaps;for(let Rt=0;Rt<mt.length;Rt++){let ae=mt[Rt];T.format!==Oi?dt!==null?lt?rt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,0,0,ae.width,ae.height,dt,ae.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,Et,ae.width,ae.height,0,ae.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,0,0,ae.width,ae.height,dt,gt,ae.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,Et,ae.width,ae.height,0,dt,gt,ae.data)}}}else{if(mt=T.mipmaps,lt&&_t){mt.length>0&&ct++;let st=Xt(L[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Et,st.width,st.height)}for(let st=0;st<6;st++)if(Dt){lt?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,L[st].width,L[st].height,dt,gt,L[st].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Et,L[st].width,L[st].height,0,dt,gt,L[st].data);for(let Rt=0;Rt<mt.length;Rt++){let Qt=mt[Rt].image[st].image;lt?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,0,0,Qt.width,Qt.height,dt,gt,Qt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,Et,Qt.width,Qt.height,0,dt,gt,Qt.data)}}else{lt?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,dt,gt,L[st]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Et,dt,gt,L[st]);for(let Rt=0;Rt<mt.length;Rt++){let ae=mt[Rt];lt?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,0,0,dt,gt,ae.image[st]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,Et,dt,gt,ae.image[st])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(r.TEXTURE_CUBE_MAP),Mt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function at(C,T,X,ft,ot,Mt){let bt=s.convert(X.format,X.colorSpace),$=s.convert(X.type),it=S(X.internalFormat,bt,$,X.normalized,X.colorSpace),yt=n.get(T),Dt=n.get(X);if(Dt.__renderTarget=T,!yt.__hasExternalTextures){let L=Math.max(1,T.width>>Mt),nt=Math.max(1,T.height>>Mt);ot===r.TEXTURE_3D||ot===r.TEXTURE_2D_ARRAY?e.texImage3D(ot,Mt,it,L,nt,T.depth,0,bt,$,null):e.texImage2D(ot,Mt,it,L,nt,0,bt,$,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),vt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,ot,Dt.__webglTexture,0,Zt(T)):(ot===r.TEXTURE_2D||ot>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ft,ot,Dt.__webglTexture,Mt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function At(C,T,X){if(r.bindRenderbuffer(r.RENDERBUFFER,C),T.depthBuffer){let ft=T.depthTexture,ot=ft&&ft.isDepthTexture?ft.type:null,Mt=g(T.stencilBuffer,ot),bt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;vt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Zt(T),Mt,T.width,T.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Zt(T),Mt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,bt,r.RENDERBUFFER,C)}else{let ft=T.textures;for(let ot=0;ot<ft.length;ot++){let Mt=ft[ot],bt=s.convert(Mt.format,Mt.colorSpace),$=s.convert(Mt.type),it=S(Mt.internalFormat,bt,$,Mt.normalized,Mt.colorSpace);vt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Zt(T),it,T.width,T.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Zt(T),it,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,it,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function St(C,T,X){let ft=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(T.depthTexture);ot.__renderTarget=T;let Mt=ft?T.depthTexture.image[0]:T.depthTexture.image;(!ot.__webglTexture||Mt.width!==T.width||Mt.height!==T.height)&&(Mt.width=T.width,Mt.height=T.height,T.depthTexture.needsUpdate=!0),ft?pt(T.depthTexture,0):ut(T.depthTexture,0);let bt=ot.__webglTexture,$=Zt(T),it=ft?r.TEXTURE_CUBE_MAP_POSITIVE_X+X:r.TEXTURE_2D,yt=T.depthTexture.format===$i?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===qi)vt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,yt,it,bt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,yt,it,bt,0);else if(T.depthTexture.format===$i)vt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,yt,it,bt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,yt,it,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(C){let T=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ft=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ft){let ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ft.removeEventListener("dispose",ot)};ft.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=ft}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let ft=0;ft<6;ft++)St(T.__webglFramebuffer[ft],C,ft);else C.texture.mipmaps.length>0?St(T.__webglFramebuffer[0],C,0):St(T.__webglFramebuffer,C,0);else if(X){T.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ft]),T.__webglDepthbuffer[ft]===void 0)T.__webglDepthbuffer[ft]=r.createRenderbuffer(),At(T.__webglDepthbuffer[ft],C,!1);else{let ot=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer[ft];r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,Mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),At(T.__webglDepthbuffer,C,!1);else{let ot=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,Mt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Jt(C,T,X){let ft=n.get(C);T!==void 0&&at(ft.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Ot(C)}function te(C){let T=C.texture,X=n.get(C),ft=n.get(T);C.addEventListener("dispose",D),P(C);let ot=C.textures,Mt=C.isWebGLCubeRenderTarget===!0,bt=ot.length>1;if(bt||(ft.__webglTexture===void 0&&(ft.__webglTexture=r.createTexture()),ft.__version=T.version,o.memory.textures++),Mt){X.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps.length>0){X.__webglFramebuffer[$]=[];for(let it=0;it<T.mipmaps.length;it++)X.__webglFramebuffer[$][it]=r.createFramebuffer()}else X.__webglFramebuffer[$]=r.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)X.__webglFramebuffer[$]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(bt)for(let $=0,it=ot.length;$<it;$++){let yt=n.get(ot[$]);yt.__webglTexture===void 0&&(yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&vt(C)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let $=0;$<ot.length;$++){let it=ot[$];X.__webglColorRenderbuffer[$]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[$]);let yt=s.convert(it.format,it.colorSpace),Dt=s.convert(it.type),L=S(it.internalFormat,yt,Dt,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),nt=Zt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,nt,L,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,X.__webglColorRenderbuffer[$])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),At(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(r.TEXTURE_CUBE_MAP,ft.__webglTexture),Gt(r.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)at(X.__webglFramebuffer[$][it],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,it);else at(X.__webglFramebuffer[$],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(T)?v(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let $=0,it=ot.length;$<it;$++){let yt=ot[$],Dt=n.get(yt),L=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(L,Dt.__webglTexture),Gt(L,yt),at(X.__webglFramebuffer,C,yt,r.COLOR_ATTACHMENT0+$,L,0),b(yt)&&v(L)}e.unbindTexture()}else{let $=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture($,ft.__webglTexture),Gt($,T),T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)at(X.__webglFramebuffer[it],C,T,r.COLOR_ATTACHMENT0,$,it);else at(X.__webglFramebuffer,C,T,r.COLOR_ATTACHMENT0,$,0);b(T)?v($):T.mipmaps.length>0&&r.texParameteri($,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ot(C)}function O(C){let T=C.textures;for(let X=0,ft=T.length;X<ft;X++){let ot=T[X];if(b(ot)&&ot.mipmapsAutoUpdate===!0){let Mt=A(C),bt=n.get(ot).__webglTexture;e.bindTexture(Mt,bt),v(Mt),e.unbindTexture()}}}let oe=[];function Kt(C){if(C.samples>0){if(vt(C)===!1){let T=C.textures,X=C.width,ft=C.height,ot=r.COLOR_BUFFER_BIT,Mt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,bt=n.get(C),$=T.length>1;if($)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ot|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ot|=r.STENCIL_BUFFER_BIT)),$){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let Dt=n.get(T[yt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Dt,0)}r.blitFramebuffer(0,0,X,ft,0,0,X,ft,ot,r.NEAREST),l===!0&&(oe.length=0,oe.push(r.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&oe.push(Mt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),$)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let Dt=n.get(T[yt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,Dt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Zt(C){return Math.min(i.maxSamples,C.samples)}function vt(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(C){let T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Vt(C,T){let X=C.colorSpace,ft=C.format,ot=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==xa&&X!==_r&&(de.getTransfer(X)===ve?(ft!==Oi||ot!==qn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",X)),T}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=R,this.getTextureUnits=et,this.setTextureUnits=ht,this.setTexture2D=ut,this.setTexture2DArray=xt,this.setTexture3D=wt,this.setTextureCube=pt,this.rebindTextures=Jt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=at,this.useMultisampledRTT=vt,this.dispose=W}function u1(r,t){function e(n,i=_r){let s,o=de.getTransfer(i);if(n===qn)return r.UNSIGNED_BYTE;if(n===eu)return r.UNSIGNED_SHORT_4_4_4_4;if(n===nu)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Vf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Hf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===kf)return r.BYTE;if(n===Gf)return r.SHORT;if(n===Lo)return r.UNSIGNED_SHORT;if(n===tu)return r.INT;if(n===Ui)return r.UNSIGNED_INT;if(n===Yn)return r.FLOAT;if(n===Fi)return r.HALF_FLOAT;if(n===Wf)return r.ALPHA;if(n===Xf)return r.RGB;if(n===Oi)return r.RGBA;if(n===qi)return r.DEPTH_COMPONENT;if(n===$i)return r.DEPTH_STENCIL;if(n===qf)return r.RED;if(n===iu)return r.RED_INTEGER;if(n===Xr)return r.RG;if(n===ru)return r.RG_INTEGER;if(n===su)return r.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===Za)if(o===ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ou||n===au||n===lu||n===cu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ou)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===au)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uu||n===hu||n===fu||n===du||n===pu||n===Ja||n===mu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===uu||n===hu)return o===ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===du)return s.COMPRESSED_R11_EAC;if(n===pu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ja)return s.COMPRESSED_RG11_EAC;if(n===mu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gu||n===_u||n===xu||n===vu||n===yu||n===Mu||n===Su||n===bu||n===Tu||n===wu||n===Au||n===Eu||n===Cu||n===Ru)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_u)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Su)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Au)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cu)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ru)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pu||n===Iu||n===Lu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Pu)return o===ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Iu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Du||n===Nu||n===$a||n===Uu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Du)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Nu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f1=`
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

}`,vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vi({vertexShader:h1,fragmentShader:f1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mn(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yd=class extends Yi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,p=null,_=typeof XRWebGLBinding<"u",m=new vd,x={},y=e.getContextAttributes(),b=null,v=null,A=[],S=[],g=new Tt,M=null,P=null,E=new ri;E.viewport=new Ee;let N=new ri;N.viewport=new Ee;let D=[E,N],I=new Kc,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ut=A[Y];return ut===void 0&&(ut=new vo,A[Y]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Y){let ut=A[Y];return ut===void 0&&(ut=new vo,A[Y]=ut),ut.getGripSpace()},this.getHand=function(Y){let ut=A[Y];return ut===void 0&&(ut=new vo,A[Y]=ut),ut.getHandSpace()};function J(Y){let ut=S.indexOf(Y.inputSource);if(ut===-1)return;let xt=A[ut];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,c||o),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",H);for(let Y=0;Y<A.length;Y++){let ut=S[Y];ut!==null&&(S[Y]=null,A[Y].disconnect(ut))}F=null,W=null,m.reset();for(let Y in x)delete x[Y];if(t.setRenderTarget(b),h=null,d=null,f=null,i=null,v=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",z),i.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,wt=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?$i:qi,wt=y.stencil?As:Ui);let Lt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Lt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new si(d.textureWidth,d.textureHeight,{format:Oi,type:qn,depthTexture:new pr(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new si(h.framebufferWidth,h.framebufferHeight,{format:Oi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ct.setContext(i),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Y){for(let ut=0;ut<Y.removed.length;ut++){let xt=Y.removed[ut],wt=S.indexOf(xt);wt>=0&&(S[wt]=null,A[wt].disconnect(xt))}for(let ut=0;ut<Y.added.length;ut++){let xt=Y.added[ut],wt=S.indexOf(xt);if(wt===-1){for(let Lt=0;Lt<A.length;Lt++)if(Lt>=S.length){S.push(xt),wt=Lt;break}else if(S[Lt]===null){S[Lt]=xt,wt=Lt;break}if(wt===-1)break}let pt=A[wt];pt&&pt.connect(xt)}}function k(Y,ut){ut===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ut.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ut=Y.near,xt=Y.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),I.near=N.near=E.near=ut,I.far=N.far=E.far=xt,(F!==I.near||W!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,W=I.far),I.layers.mask=Y.layers.mask|6,E.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let wt=Y.parent,pt=I.cameras;k(I,wt);for(let Lt=0;Lt<pt.length;Lt++)k(pt[Lt],wt);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),R(Y,I,wt)};function R(Y,ut,xt){xt===null?Y.matrix.copy(ut.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ut.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ut.projectionMatrix),Y.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=_o*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return x[Y]};let et=null;function ht(Y,ut){if(u=ut.getViewerPose(c||o),p=ut,u!==null){let xt=u.views;h!==null&&(t.setRenderTargetFramebuffer(v,h.framebuffer),t.setRenderTarget(v));let wt=!1;xt.length!==I.cameras.length&&(I.cameras.length=0,wt=!0);for(let Ut=0;Ut<xt.length;Ut++){let Gt=xt[Ut],Z=null;if(h!==null)Z=h.getViewport(Gt);else{let j=f.getViewSubImage(d,Gt);Z=j.viewport,Ut===0&&(t.setRenderTargetTextures(v,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(v))}let G=D[Ut];G===void 0&&(G=new ri,G.layers.enable(Ut),G.viewport=new Ee,D[Ut]=G),G.matrix.fromArray(Gt.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Gt.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(Z.x,Z.y,Z.width,Z.height),Ut===0&&(I.matrix.copy(G.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),wt===!0&&I.cameras.push(G)}let pt=i.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ut=f.getDepthInformation(xt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,i.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Ut=0;Ut<xt.length;Ut++){let Gt=xt[Ut].camera;if(Gt){let Z=x[Gt];Z||(Z=new Aa,x[Gt]=Z);let G=f.getCameraImage(Gt);Z.sourceTexture=G}}}}for(let xt=0;xt<A.length;xt++){let wt=S[xt],pt=A[xt];wt!==null&&pt!==void 0&&pt.update(wt,ut,c||o)}et&&et(Y,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let Ct=new zg;Ct.setAnimationLoop(ht),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}},d1=new Le,Jg=new jt;Jg.set(-1,0,0,0,1,0,0,0,1);function p1(r,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,ed(r)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,y,b,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),f(m,x)):x.isMeshPhongMaterial?(s(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),d(m,x),x.isMeshPhysicalMaterial&&h(m,x,v)):x.isMeshMatcapMaterial?(s(m,x),p(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),_(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Nn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Nn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jg),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=b*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function h(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Nn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function m1(r,t,e,n){let i={},s={};function o(y,b){let v=b.program;n.uniformBlockBinding(y,v,i[y.id])}function a(y,b){let v=i[y.id];v===void 0&&(p(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(y,A);let S=t.render.frame;s[y.id]!==S&&(c(y),s[y.id]=S)}function l(y){let b=r.createBuffer(),v=y.__size,A=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,v,A),r.bindBuffer(r.UNIFORM_BUFFER,null),b}function c(y){let b=i[y.id],v=y.uniforms,A=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let S=0,g=v.length;S<g;S++){let M=v[S];if(Array.isArray(M))for(let P=0,E=M.length;P<E;P++)u(M[P],S,P,A);else u(M,S,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(y,b,v,A){if(d(y,b,v,A)===!0){let S=y.__offset,g=y.value;if(Array.isArray(g)){let M=0;for(let P=0;P<g.length;P++){let E=g[P],N=_(E,!0);f(E,y.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,y.__data)}}function f(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function d(y,b,v,A){let S=y.value,g=b+"_"+v;if(Array.isArray(S)){A[g]===void 0&&(A[g]=[]);let M=A[g],P=!1;for(let E=0;E<S.length;E++)h(S[E],M,E)===!0&&(P=!0);return P}return h(S,A,g)}function h(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let A=b[v];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let b=y.uniforms,v=0,A=16;for(let g=0,M=b.length;g<M;g++){let P=Array.isArray(b[g])?b[g]:[b[g]];for(let E=0,N=P.length;E<N;E++){let D=P[E],I=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(b[g])||Array.isArray(D.value),W=v;for(let z=0,H=I.length;z<H;z++){let k=I[z],R=_(k,F),et=v%A,ht=et%R.boundary,Ct=et+ht;v+=ht,Ct!==0&&A-Ct<R.storage&&(v+=A-Ct),z===0&&(W=v),v+=R.storage}let J=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new J((v-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let S=v%A;return S>0&&(v+=A-S),y.__size=v,y.__cache={},this}function _(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let b=y.target;b.removeEventListener("dispose",m),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function x(){for(let y in i)r.deleteBuffer(i[y]);i={},s={}}return{bind:o,update:a,dispose:x}}var g1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function _1(){return Ki===null&&(Ki=new Pc(g1,16,16,Xr,Fi),Ki.name="DFG_LUT",Ki.minFilter=Ln,Ki.magFilter=Ln,Ki.wrapS=Wi,Ki.wrapT=Wi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Hu=class{constructor(t={}){let{canvas:e=rg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=h,m=new Set([su,ru,iu]),x=new Set([qn,Ui,Lo,As,eu,nu]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,g=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1,D=null,I=null,F=null,W=null;this._outputColorSpace=In;let J=0,z=0,H=null,k=-1,R=null,et=new Ee,ht=new Ee,Ct=null,Y=new he(0),ut=0,xt=e.width,wt=e.height,pt=1,Lt=null,ee=null,Ut=new Ee(0,0,xt,wt),Gt=new Ee(0,0,xt,wt),Z=!1,G=new Br,j=new Ic,tt=!1,U=!1,at=new Le,At=new V,St=new Ee,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function te(){return H===null?pt:1}let O=n;function oe(w,B){return e.getContext(w,B)}let Kt,Zt,vt,pe,Vt,Xt,C,T,X,ft,ot,Mt,bt,$,it,yt,Dt,L,nt,dt,gt,Et,lt;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",st,!1),O===null){let B="webgl2";if(O=oe(B,w),O===null)throw oe(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(w){throw e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),qt("WebGLRenderer: "+w.message),w}function _t(){Kt=new CS(O),Kt.init(),gt=new u1(O,Kt),Zt=new _S(O,Kt,t,gt),vt=new l1(O,Kt),Zt.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),I=O.createFramebuffer(),F=O.createFramebuffer(),W=O.createFramebuffer(),pe=new IS(O),Vt=new Zb,Xt=new c1(O,Kt,vt,Vt,Zt,gt,pe),C=new ES(E),T=new Pv(O),Et=new mS(O,T),X=new RS(O,T,pe,Et),ft=new DS(O,X,T,Et,pe),L=new LS(O,Zt,Xt),it=new xS(Vt),ot=new Yb(E,C,Kt,Zt,Et,it),Mt=new p1(E,Vt),bt=new $b,$=new n1(Kt),Dt=new pS(E,C,vt,ft,p,l),yt=new a1(E,ft,Zt),lt=new m1(O,pe,Zt,vt),nt=new gS(O,Kt,pe),dt=new PS(O,Kt,pe),pe.programs=ot.programs,E.capabilities=Zt,E.extensions=Kt,E.properties=Vt,E.renderLists=bt,E.shadowMap=yt,E.state=vt,E.info=pe}_!==qn&&(P=new US(_,e.width,e.height,a,i,s));let rt=new yd(E,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(w){w===void 0||w===pt||(pt=w,this.setSize(xt,wt,!1))},this.getSize=function(w){return w.set(xt,wt)},this.setSize=function(w,B,Q=!0){if(rt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=w,wt=B,e.width=Math.floor(w*pt),e.height=Math.floor(B*pt),Q===!0&&(e.style.width=w+"px",e.style.height=B+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(xt*pt,wt*pt).floor()},this.setDrawingBufferSize=function(w,B,Q){xt=w,wt=B,pt=Q,e.width=Math.floor(w*Q),e.height=Math.floor(B*Q),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(_===qn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,B,Q,q){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,B,Q,q),vt.viewport(et.copy(Ut).multiplyScalar(te()).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,B,Q,q){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,B,Q,q),vt.scissor(ht.copy(Gt).multiplyScalar(te()).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(w){vt.setScissorTest(Z=w)},this.setOpaqueSort=function(w){Lt=w},this.setTransparentSort=function(w){ee=w},this.getClearColor=function(w){return w.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,Q=!0){let q=0;if(w){let K=!1;if(H!==null){let Pt=H.texture.format;K=m.has(Pt)}if(K){let Pt=H.texture.type,zt=x.has(Pt),It=Dt.getClearColor(),Ft=Dt.getClearAlpha(),Wt=It.r,$t=It.g,fe=It.b;zt?(y[0]=Wt,y[1]=$t,y[2]=fe,y[3]=Ft,O.clearBufferuiv(O.COLOR,0,y)):(b[0]=Wt,b[1]=$t,b[2]=fe,b[3]=Ft,O.clearBufferiv(O.COLOR,0,b))}else q|=O.COLOR_BUFFER_BIT}B&&(q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),P!==null&&P.dispose(),Dt.dispose(),bt.dispose(),$.dispose(),Xt.dispose(),Vt.dispose(),C.dispose(),ft.dispose(),X.dispose(),Et.dispose(),lt.dispose(),ot.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Te),rt.removeEventListener("sessionend",xe),je.stop()};function ct(w){w.preventDefault(),Kf("WebGLRenderer: Context Lost."),N=!0}function mt(){Kf("WebGLRenderer: Context Restored."),N=!1;let w=pe.autoReset,B=yt.enabled,Q=yt.autoUpdate,q=yt.needsUpdate,K=yt.type;_t(),pe.autoReset=w,yt.enabled=B,yt.autoUpdate=Q,yt.needsUpdate=q,yt.type=K}function st(w){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Rt(w){let B=w.target;B.removeEventListener("dispose",Rt),ae(B)}function ae(w){Qt(w),Vt.remove(w)}function Qt(w){let B=Vt.get(w).programs;B!==void 0&&(B.forEach(function(Q){ot.releaseProgram(Q)}),(w.isShaderMaterial||w.isNodeMaterial)&&ot.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,Q,q,K,Pt){B===null&&(B=Ot);let zt=K.isMesh&&K.matrixWorld.determinantAffine()<0,It=mi(w,B,Q,q,K);vt.setMaterial(q,zt);let Ft=Q.index,Wt=1;if(q.wireframe===!0){if(Ft=X.getWireframeAttribute(Q),Ft===void 0)return;Wt=2}let $t=Q.drawRange,fe=Q.attributes.position,Ht=$t.start*Wt,ue=($t.start+$t.count)*Wt;Pt!==null&&(Ht=Math.max(Ht,Pt.start*Wt),ue=Math.min(ue,(Pt.start+Pt.count)*Wt)),Ft!==null?(Ht=Math.max(Ht,0),ue=Math.min(ue,Ft.count)):fe!=null&&(Ht=Math.max(Ht,0),ue=Math.min(ue,fe.count));let He=ue-Ht;if(He<0||He===1/0)return;Et.setup(K,q,It,Q,Ft);let Re,Ae=nt;if(Ft!==null&&(Re=T.get(Ft),Ae=dt,Ae.setIndex(Re)),K.isMesh)q.wireframe===!0?(vt.setLineWidth(q.wireframeLinewidth*te()),Ae.setMode(O.LINES)):Ae.setMode(O.TRIANGLES);else if(K.isLine){let _n=q.linewidth;_n===void 0&&(_n=1),vt.setLineWidth(_n*te()),K.isLineSegments?Ae.setMode(O.LINES):K.isLineLoop?Ae.setMode(O.LINE_LOOP):Ae.setMode(O.LINE_STRIP)}else K.isPoints?Ae.setMode(O.POINTS):K.isSprite&&Ae.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let _n=K._multiDrawStarts,kt=K._multiDrawCounts,Pn=K._multiDrawCount,_e=Ft?T.get(Ft).bytesPerElement:1,ls=Vt.get(q).currentProgram.getUniforms();for(let xn=0;xn<Pn;xn++)ls.setValue(O,"_gl_DrawID",xn),Ae.render(_n[xn]/_e,kt[xn])}else if(K.isInstancedMesh)Ae.renderInstances(Ht,He,K.count);else if(Q.isInstancedBufferGeometry){let _n=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,kt=Math.min(Q.instanceCount,_n);Ae.renderInstances(Ht,He,kt)}else Ae.render(Ht,He)};function De(w,B,Q,q){D!==null&&w.isNodeMaterial&&D.setObject(q,w),tt===!0&&it.setState(w,Q,!1),w.transparent===!0&&w.side===Xn&&w.forceSinglePass===!1?(w.side=Nn,w.needsUpdate=!0,ei(w,B,q),w.side=Hr,w.needsUpdate=!0,ei(w,B,q),w.side=Xn):ei(w,B,q)}this.compile=function(w,B,Q=null){Q===null&&(Q=w),D!==null&&D.renderStart(w,B,Q),S=$.get(Q),S.init(B),M.push(S),Q.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),w!==Q&&w.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),U=this.localClippingEnabled,tt=it.init(this.clippingPlanes,U),tt===!0&&it.setGlobalState(this.clippingPlanes,B),D!==null&&yt.render(S.state.shadowsArray,Q,B);let q=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Pt=K.material;if(Pt)if(Array.isArray(Pt))for(let zt=0;zt<Pt.length;zt++){let It=Pt[zt];De(It,Q,B,K),q.add(It)}else De(Pt,Q,B,K),q.add(Pt)}),S=M.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(w,B,Q=null){let q=this.compile(w,B,Q);return new Promise(K=>{function Pt(){if(q.forEach(function(zt){let Ft=Vt.get(zt).currentProgram;(Ft===void 0||Ft.isReady())&&q.delete(zt)}),q.size===0){K(w);return}setTimeout(Pt,10)}Kt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ze=null;function Ne(w){Ze&&Ze(w)}function Te(){je.stop()}function xe(){je.start()}let je=new zg;je.setAnimationLoop(Ne),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(w){Ze=w,rt.setAnimationLoop(w),w===null?je.stop():je.start()},rt.addEventListener("sessionstart",Te),rt.addEventListener("sessionend",xe),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(w,B);let Q=rt.enabled===!0&&rt.isPresenting===!0,q=P!==null&&(H===null||Q)&&P.begin(E,H);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(B),B=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,B,H),S=$.get(w,M.length),S.init(B),S.state.textureUnits=Xt.getTextureUnits(),M.push(S),at.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?j.setFromArrayCamera(B):G.setFromProjectionMatrix(at,_i,B.reversedDepth),U=this.localClippingEnabled,tt=it.init(this.clippingPlanes,U),A=bt.get(w,g.length),A.init(),g.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let zt=E.xr.getDepthSensingMesh();zt!==null&&we(zt,B,-1/0,E.sortObjects)}we(w,B,0,E.sortObjects),A.finish(),D!==null&&D.updateLights(S.state.lightsArray),E.sortObjects===!0&&A.sort(Lt,ee),Jt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Jt&&Dt.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),tt===!0&&it.beginShadows();let K=S.state.shadowsArray;if(yt.render(K,w,B),tt===!0&&it.endShadows(),(q&&P.hasRenderPass())===!1){let zt=A.opaque,It=A.transmissive;if(S.setupLights(),B.isArrayCamera){let Ft=B.cameras;if(It.length>0)for(let Wt=0,$t=Ft.length;Wt<$t;Wt++){let fe=Ft[Wt];ti(zt,It,w,fe)}Jt&&Dt.render(w);for(let Wt=0,$t=Ft.length;Wt<$t;Wt++){let fe=Ft[Wt];gn(A,w,fe,fe.viewport)}}else It.length>0&&ti(zt,It,w,B),Jt&&Dt.render(w),gn(A,w,B)}H!==null&&z===0&&(Xt.updateMultisampleRenderTarget(H),Xt.updateRenderTargetMipmap(H)),q&&P.end(E),w.isScene===!0&&w.onAfterRender(E,w,B),Et.resetDefaultState(),k=-1,R=null,M.pop(),M.length>0?(S=M[M.length-1],Xt.setTextureUnits(S.state.textureUnits),tt===!0&&it.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,D!==null&&D.renderEnd()};function we(w,B,Q,q){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let zt=B.isArrayCamera?j:G;if(!w.frustumCulled||w.intersectsFrustum(zt)){q&&St.setFromMatrixPosition(w.matrixWorld).applyMatrix4(at);let It=ft.update(w),Ft=w.material;Ft.visible&&A.push(w,It,Ft,Q,St.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let zt=B.isArrayCamera?j:G;if(!w.frustumCulled||w.intersectsFrustum(zt)){let It=ft.update(w),Ft=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),St.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),St.copy(It.boundingSphere.center)),St.applyMatrix4(w.matrixWorld).applyMatrix4(at)),Array.isArray(Ft)){let Wt=It.groups;for(let $t=0,fe=Wt.length;$t<fe;$t++){let Ht=Wt[$t],ue=Ft[Ht.materialIndex];ue&&ue.visible&&A.push(w,It,ue,Q,St.z,Ht,B)}}else Ft.visible&&A.push(w,It,Ft,Q,St.z,null,B)}}}let Pt=w.children;for(let zt=0,It=Pt.length;zt<It;zt++)we(Pt[zt],B,Q,q)}function gn(w,B,Q,q){let{opaque:K,transmissive:Pt,transparent:zt}=w;S.setupLightsView(Q),tt===!0&&it.setGlobalState(E.clippingPlanes,Q),q&&vt.viewport(et.copy(q)),K.length>0&&Ge(K,B,Q),Pt.length>0&&Ge(Pt,B,Q),zt.length>0&&Ge(zt,B,Q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function ti(w,B,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Ht=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new si(1,1,{generateMipmaps:!0,type:Ht?Fi:qn,minFilter:ws,samples:Math.max(4,Zt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Pt=S.state.transmissionRenderTarget[q.id],zt=q.viewport||et;Pt.setSize(zt.z*E.transmissionResolutionScale,zt.w*E.transmissionResolutionScale);let It=E.getRenderTarget(),Ft=E.getActiveCubeFace(),Wt=E.getActiveMipmapLevel();E.setRenderTarget(Pt),E.getClearColor(Y),ut=E.getClearAlpha(),ut<1&&E.setClearColor(16777215,.5),E.clear(),Jt&&Dt.render(Q);let $t=E.toneMapping;E.toneMapping=Ji;let fe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),tt===!0&&it.setGlobalState(E.clippingPlanes,q),Ge(w,Q,q),Xt.updateMultisampleRenderTarget(Pt),Xt.updateRenderTargetMipmap(Pt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ue=0,He=B.length;ue<He;ue++){let Re=B[ue],{object:Ae,geometry:_n,material:kt,group:Pn}=Re;if(kt.side===Xn&&Ae.layers.test(q.layers)){let _e=kt.side;kt.side=Nn,kt.needsUpdate=!0,Je(Ae,Q,q,_n,kt,Pn),kt.side=_e,kt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Xt.updateMultisampleRenderTarget(Pt),Xt.updateRenderTargetMipmap(Pt))}E.setRenderTarget(It,Ft,Wt),E.setClearColor(Y,ut),fe!==void 0&&(q.viewport=fe),E.toneMapping=$t}function Ge(w,B,Q){let q=B.isScene===!0?B.overrideMaterial:null;for(let K=0,Pt=w.length;K<Pt;K++){let zt=w[K],{object:It,geometry:Ft,group:Wt}=zt,$t=zt.material;$t.allowOverride===!0&&q!==null&&($t=q),It.layers.test(Q.layers)&&Je(It,B,Q,Ft,$t,Wt)}}function Je(w,B,Q,q,K,Pt){D!==null&&K.isNodeMaterial&&D.setObject(w,K),w.onBeforeRender(E,B,Q,q,K,Pt),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(E,B,Q,q,w,Pt),K.transparent===!0&&K.side===Xn&&K.forceSinglePass===!1?(K.side=Nn,K.needsUpdate=!0,E.renderBufferDirect(Q,B,q,K,w,Pt),K.side=Hr,K.needsUpdate=!0,E.renderBufferDirect(Q,B,q,K,w,Pt),K.side=Xn):E.renderBufferDirect(Q,B,q,K,w,Pt),w.onAfterRender(E,B,Q,q,K,Pt)}function tn(w){let B=0;for(let Q of w)Q.texture!==null&&B++;return B}function ei(w,B,Q){B.isScene!==!0&&(B=Ot);let q=Vt.get(w),K=S.state.lights,Pt=S.state.shadowsArray,zt=K.state.version,It=ot.getParameters(w,K.state,Pt,B,Q,S.state.lightProbeGridArray),Ft=ot.getProgramCacheKey(It),Wt=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let $t=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=C.get(w.envMap||q.environment,$t),q.envMapRotation=q.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",Rt),Wt=new Map,q.programs=Wt,q.programVariants=new Map);let fe=Wt.get(Ft);if(fe!==void 0){if(q.currentProgram===fe&&q.lightsStateVersion===zt)return Ve(w,It),fe}else It.uniforms=ot.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,Q,It),w.onBeforeCompile(It,E),fe=ot.acquireProgram(It,Ft),Wt.set(Ft,fe),q.uniforms=It.uniforms;let Ht=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=it.uniform),Ve(w,It),q.needsLights=Bl(w),q.lightsStateVersion=zt,q.needsLights&&(Ht.ambientLightColor.value=K.state.ambient,Ht.sunLights.value=K.state.sun,Ht.sunLightShadows.value=K.state.sunShadow,Ht.directionalLights.value=K.state.directional,Ht.directionalLightShadows.value=K.state.directionalShadow,Ht.spotLights.value=K.state.spot,Ht.spotLightShadows.value=K.state.spotShadow,Ht.rectAreaLights.value=K.state.rectArea,Ht.ltc_1.value=K.state.rectAreaLTC1,Ht.ltc_2.value=K.state.rectAreaLTC2,Ht.pointLights.value=K.state.point,Ht.pointLightShadows.value=K.state.pointShadow,Ht.hemisphereLights.value=K.state.hemi,Ht.sunShadowMatrix.value=K.state.sunShadowMatrix,Ht.sunShadowCascade.value=K.state.sunShadowCascade,Ht.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ht.spotLightMatrix.value=K.state.spotLightMatrix,Ht.spotLightMap.value=K.state.spotLightMap,Ht.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=tn(S.state.lightProbeGridArray),q.currentProgram=fe,q.uniformsList=null,fe}function $s(w,B,Q,q,K){let Pt=Vt.get(w),zt=Pt.currentProgram.id+","+q+","+K,It=Pt.programVariants.get(zt);return It===void 0?(It=ei(w,B,Q),Pt.programVariants.set(zt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=q,Pt.toneMapping=K),It}function en(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Do.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Ve(w,B){let Q=Vt.get(w);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function mi(w,B,Q,q,K){B.isScene!==!0&&(B=Ot),Xt.resetTextureUnits();let Pt=B.fog,zt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,It=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:de.workingColorSpace,Ft=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Wt=C.get(q.envMap||zt,Ft),$t=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,fe=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ht=!!Q.morphAttributes.position,ue=!!Q.morphAttributes.normal,He=!!Q.morphAttributes.color,Re=Ji;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Re=E.toneMapping);let Ae=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,_n=Ae!==void 0?Ae.length:0,kt=Vt.get(q),Pn=S.state.lights;if(tt===!0&&(U===!0||w!==R)){let Pe=w===R&&q.id===k;it.setState(q,w,Pe)}let _e=!1,ls=!1;q.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Pn.state.version||K.isBatchedMesh&&kt.batching===!1||!K.isBatchedMesh&&kt.batching===!0||K.isBatchedMesh&&kt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&kt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&kt.instancing===!1||!K.isInstancedMesh&&kt.instancing===!0||K.isSkinnedMesh&&kt.skinning===!1||!K.isSkinnedMesh&&kt.skinning===!0||K.isInstancedMesh&&kt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&kt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&kt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&kt.instancingMorph===!1&&K.morphTexture!==null||kt.envMap!==Wt||q.fog===!0&&kt.fog!==Pt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==it.numPlanes||kt.numIntersection!==it.numIntersection)||kt.vertexAlphas!==$t||kt.vertexTangents!==fe||kt.morphTargets!==Ht||kt.morphNormals!==ue||kt.morphColors!==He||kt.morphTargetsCount!==_n||kt.numLightProbeGrids!==tn(S.state.lightProbeGridArray)?_e=!0:(kt.outputColorSpace!==It||kt.toneMapping!==Re)&&(ls=!0):(_e=!0,kt.__version=q.version);let xn=kt.currentProgram;(_e===!0||ls===!0)&&(xn=ls===!0?$s(q,B,K,It,Re):ei(q,B,K),D&&q.isNodeMaterial&&D.onUpdateProgram(q,xn,kt));let zl=!1,Ir=!1,cs=!1,ge=xn.getUniforms(),ln=kt.uniforms;if(vt.useProgram(xn.program)&&(zl=!0,Ir=!0,cs=!0),q.id!==k&&(k=q.id,Ir=!0),zl||R!==w){vt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ge.setValue(O,"projectionMatrix",w.projectionMatrix),ge.setValue(O,"viewMatrix",w.matrixWorldInverse);let nn=ge.map.cameraPosition;nn!==void 0&&nn.setValue(O,At.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&ge.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ge.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),R!==w&&(R=w,Ir=!0,cs=!0)}if(kt.needsLights&&(Pn.state.sunShadowMap.length>0&&ge.setValue(O,"sunShadowMap",Pn.state.sunShadowMap,Xt),Pn.state.directionalShadowMap.length>0&&ge.setValue(O,"directionalShadowMap",Pn.state.directionalShadowMap,Xt),Pn.state.spotShadowMap.length>0&&ge.setValue(O,"spotShadowMap",Pn.state.spotShadowMap,Xt),Pn.state.pointShadowMap.length>0&&ge.setValue(O,"pointShadowMap",Pn.state.pointShadowMap,Xt)),K.isSkinnedMesh){ge.setOptional(O,K,"bindMatrix"),ge.setOptional(O,K,"bindMatrixInverse");let Pe=K.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ge.setValue(O,"boneTexture",Pe.boneTexture,Xt))}K.isBatchedMesh&&(ge.setOptional(O,K,"batchingTexture"),ge.setValue(O,"batchingTexture",K._matricesTexture,Xt),ge.setOptional(O,K,"batchingIdTexture"),ge.setValue(O,"batchingIdTexture",K._indirectTexture,Xt),ge.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&ge.setValue(O,"batchingColorTexture",K._colorsTexture,Xt));let Ei=Q.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&L.update(K,Q,xn),(Ir||kt.receiveShadow!==K.receiveShadow)&&(kt.receiveShadow=K.receiveShadow,ge.setValue(O,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(ln.envMapIntensity.value=B.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=_1()),Ir){if(ge.setValue(O,"toneMappingExposure",E.toneMappingExposure),kt.needsLights&&aa(ln,cs),Pt&&q.fog===!0&&Mt.refreshFogUniforms(ln,Pt),Mt.refreshMaterialUniforms(ln,q,pt,wt,S.state.transmissionRenderTarget[w.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Pe=v,nn=0;for(let Gi of S.state.lightProbeGridArray)Gi.texture!==null&&(Pe.textures[nn]=Gi.texture,Pe.min[nn]=Gi.boundingBox.min,Pe.max[nn]=Gi.boundingBox.max,Pe.resolution[nn]=Gi.resolution,Pe.intensity[nn]=Gi.intensity,nn++);for(let Gi in Pe)Pe[Gi].length=nn;ln.probesSH.value=Pe.textures,ln.probesMin.value=Pe.min,ln.probesMax.value=Pe.max,ln.probesResolution.value=Pe.resolution,ln.probesIntensity.value=Pe.intensity}Do.upload(O,en(kt),ln,Xt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Do.upload(O,en(kt),ln,Xt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ge.setValue(O,"center",K.center),ge.setValue(O,"modelViewMatrix",K.modelViewMatrix),ge.setValue(O,"normalMatrix",K.normalMatrix),ge.setValue(O,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let Pe=q.uniformsGroups;for(let nn=0,Gi=Pe.length;nn<Gi;nn++){let Wp=Pe[nn];lt.update(Wp,xn),lt.bind(Wp,xn)}}return xn}function aa(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Bl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,B,Q){let q=Vt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Vt.get(w.texture).__webglTexture=B,Vt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let Q=Vt.get(w);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,Q=0){H=w,J=B,z=Q;let q=null,K=!1,Pt=!1;if(w){let It=Vt.get(w);if(It.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(O.FRAMEBUFFER,It.__webglFramebuffer),et.copy(w.viewport),ht.copy(w.scissor),Ct=w.scissorTest,vt.viewport(et),vt.scissor(ht),vt.setScissorTest(Ct),k=-1;return}else if(It.__webglFramebuffer===void 0)Xt.setupRenderTarget(w);else if(It.__hasExternalTextures)Xt.rebindTextures(w,Vt.get(w.texture).__webglTexture,Vt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let $t=w.depthTexture;if(It.__boundDepthTexture!==$t){if($t!==null&&Vt.has($t)&&(w.width!==$t.image.width||w.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(w)}}let Ft=w.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Pt=!0);let Wt=Vt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?q=Wt[B][Q]:q=Wt[B],K=!0):w.samples>0&&Xt.useMultisampledRTT(w)===!1?q=Vt.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?q=Wt[Q]:q=Wt,et.copy(w.viewport),ht.copy(w.scissor),Ct=w.scissorTest}else et.copy(Ut).multiplyScalar(pt).round(),ht.copy(Gt).multiplyScalar(pt).round(),Ct=Z;if(Q!==0&&(q=I),vt.bindFramebuffer(O.FRAMEBUFFER,q)&&vt.drawBuffers(w,q),vt.viewport(et),vt.scissor(ht),vt.setScissorTest(Ct),K){let It=Vt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,It.__webglTexture,Q)}else if(Pt){let It=B;for(let Ft=0;Ft<w.textures.length;Ft++){let Wt=Vt.get(w.textures[Ft]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ft,Wt.__webglTexture,Q,It)}}else if(w!==null&&Q!==0){let It=Vt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,It.__webglTexture,Q)}k=-1};function Pr(w){let B=Vt.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Zt.textureFormatReadable(w.format),B.__typeReadable=Zt.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,Q,q,K,Pt,zt,It=0){if(!(w&&w.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Wt=vt.getBoundFramebuffer(O.READ_FRAMEBUFFER);vt.bindFramebuffer(O.READ_FRAMEBUFFER,Ft);try{let $t=w.textures[It],fe=$t.format,Ht=$t.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+It);let ue=Pr($t);if(ue.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-q&&Q>=0&&Q<=w.height-K&&O.readPixels(B,Q,q,K,gt.convert(fe),gt.convert(Ht),Pt)}finally{vt.bindFramebuffer(O.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(w,B,Q,q,K,Pt,zt,It=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(B>=0&&B<=w.width-q&&Q>=0&&Q<=w.height-K){let Wt=vt.getBoundFramebuffer(O.READ_FRAMEBUFFER);vt.bindFramebuffer(O.READ_FRAMEBUFFER,Ft);let $t=w.textures[It],fe=$t.format,Ht=$t.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+It);let ue=Pr($t);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.bufferData(O.PIXEL_PACK_BUFFER,Pt.byteLength,O.STREAM_READ),O.readPixels(B,Q,q,K,gt.convert(fe),gt.convert(Ht),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(O.READ_FRAMEBUFFER,Wt);let Re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await og(O,Re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Pt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(He),O.deleteSync(Re),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,Q=0){let q=Math.pow(2,-Q),K=Math.floor(w.image.width*q),Pt=Math.floor(w.image.height*q),zt=B!==null?B.x:0,It=B!==null?B.y:0;Xt.setTexture2D(w,0),vt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,zt,It,K,Pt),vt.unbindTexture()},this.copyTextureToTexture=function(w,B,Q=null,q=null,K=0,Pt=0){let zt,It,Ft,Wt,$t,fe,Ht,ue,He,Re=w.isCompressedTexture?w.mipmaps[Pt]:w.image;if(Q!==null)zt=Q.max.x-Q.min.x,It=Q.max.y-Q.min.y,Ft=Q.isBox3?Q.max.z-Q.min.z:1,Wt=Q.min.x,$t=Q.min.y,fe=Q.isBox3?Q.min.z:0;else{let ge=Math.pow(2,-K);zt=Math.floor(w.width*ge),It=Math.floor(w.height*ge),w.isDataArrayTexture?Ft=Re.depth:w.isData3DTexture?Ft=Math.floor(Re.depth*ge):Ft=1,Wt=0,$t=0,fe=0}q!==null?(Ht=q.x,ue=q.y,He=q.z):(Ht=0,ue=0,He=0);let Ae=gt.convert(B.format),_n=gt.convert(B.type),kt;B.isData3DTexture?(Xt.setTexture3D(B,0),kt=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Xt.setTexture2DArray(B,0),kt=O.TEXTURE_2D_ARRAY):(Xt.setTexture2D(B,0),kt=O.TEXTURE_2D),vt.activeTexture(O.TEXTURE0),vt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),vt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),vt.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let Pn=vt.getParameter(O.UNPACK_ROW_LENGTH),_e=vt.getParameter(O.UNPACK_IMAGE_HEIGHT),ls=vt.getParameter(O.UNPACK_SKIP_PIXELS),xn=vt.getParameter(O.UNPACK_SKIP_ROWS),zl=vt.getParameter(O.UNPACK_SKIP_IMAGES);vt.pixelStorei(O.UNPACK_ROW_LENGTH,Re.width),vt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re.height),vt.pixelStorei(O.UNPACK_SKIP_PIXELS,Wt),vt.pixelStorei(O.UNPACK_SKIP_ROWS,$t),vt.pixelStorei(O.UNPACK_SKIP_IMAGES,fe);let Ir=w.isDataArrayTexture||w.isData3DTexture,cs=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let ge=Vt.get(w),ln=Vt.get(B),Ei=Vt.get(ge.__renderTarget),Pe=Vt.get(ln.__renderTarget);vt.bindFramebuffer(O.READ_FRAMEBUFFER,Ei.__webglFramebuffer),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let nn=0;nn<Ft;nn++)Ir&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(w).__webglTexture,K,fe+nn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(B).__webglTexture,Pt,He+nn)),O.blitFramebuffer(Wt,$t,Wt+zt,$t+It,Ht,ue,Ht+zt,ue+It,O.DEPTH_BUFFER_BIT,O.NEAREST);vt.bindFramebuffer(O.READ_FRAMEBUFFER,null),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||Vt.has(w)){let ge=Vt.get(w),ln=Vt.get(B);vt.bindFramebuffer(O.READ_FRAMEBUFFER,F),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let Ei=0;Ei<Ft;Ei++)Ir?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ge.__webglTexture,K,fe+Ei):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,K),cs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,Pt,He+Ei):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,Pt),K!==0?O.blitFramebuffer(Wt,$t,Wt+zt,$t+It,Ht,ue,Ht+zt,ue+It,O.COLOR_BUFFER_BIT,O.NEAREST):cs?O.copyTexSubImage3D(kt,Pt,Ht,ue,He+Ei,Wt,$t,zt,It):O.copyTexSubImage2D(kt,Pt,Ht,ue,Wt,$t,zt,It);vt.bindFramebuffer(O.READ_FRAMEBUFFER,null),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else cs?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(kt,Pt,Ht,ue,He,zt,It,Ft,Ae,_n,Re.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(kt,Pt,Ht,ue,He,Re.width,Re.height,Ft,Ae,Re.data):O.texSubImage3D(kt,Pt,Ht,ue,He,zt,It,Ft,Ae,_n,Re):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Pt,Ht,ue,zt,It,Ae,_n,Re.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Pt,Ht,ue,Re.width,Re.height,Ae,Re.data):O.texSubImage2D(O.TEXTURE_2D,Pt,Ht,ue,zt,It,Ae,_n,Re);vt.pixelStorei(O.UNPACK_ROW_LENGTH,Pn),vt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e),vt.pixelStorei(O.UNPACK_SKIP_PIXELS,ls),vt.pixelStorei(O.UNPACK_SKIP_ROWS,xn),vt.pixelStorei(O.UNPACK_SKIP_IMAGES,zl),Pt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(kt),vt.unbindTexture()},this.initRenderTarget=function(w){Vt.get(w).__webglFramebuffer===void 0&&Xt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Xt.setTextureCube(w,0):w.isData3DTexture?Xt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Xt.setTexture2DArray(w,0):Xt.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){J=0,z=0,H=null,vt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};function xr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function r_(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Kn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ol={duration:.5,overwrite:!1,delay:0},Od,dn,Ue,Mi=1e8,be=1/Mi,Rd=Math.PI*2,x1=Rd/4,v1=0,s_=Math.sqrt,y1=Math.cos,M1=Math.sin,on=function(t){return typeof t=="string"},We=function(t){return typeof t=="function"},yr=function(t){return typeof t=="number"},ih=function(t){return typeof t>"u"},er=function(t){return typeof t=="object"},$n=function(t){return t!==!1},Bd=function(){return typeof window<"u"},qu=function(t){return We(t)||on(t)},o_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Tn=Array.isArray,S1=/random\([^)]+\)/g,b1=/,\s*/g,$g=/(?:-?\.?\d|\.)+/gi,zd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ls=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Sd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,kd=/[+-]=-?[.\d]+/,T1=/[^,'"\[\]\s]+/gi,w1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ze,ji,Pd,Gd,ci={},$u={},a_,l_=function(t){return($u=Oo(t,ci))&&wn},rh=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},al=function(t,e){return!e&&console.warn(t)},c_=function(t,e){return t&&(ci[t]=e)&&$u&&($u[t]=e)||ci},ll=function(){return 0},A1={suppressEvents:!0,isStart:!0,kill:!1},Yu={suppressEvents:!0,kill:!1},E1={suppressEvents:!0},Vd={},Yr=[],Id={},u_,Zn={},bd={},Kg=30,Zu=[],Hd="",Wd=function(t){var e=t[0],n,i;if(er(e)||We(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Zu.length;i--&&!Zu[i].targetTest(e););n=Zu[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Zd(t[i],n)))||t.splice(i,1);return t},Zr=function(t){return t._gsap||Wd(Si(t))[0]._gsap},Xd=function(t,e,n){return(n=t[e])&&We(n)?t[e]():ih(n)&&t.getAttribute&&t.getAttribute(e)||n},Un=function(t,e){return(t=t.split(",")).forEach(e)||t},Xe=function(t){return Math.round(t*1e5)/1e5||0},Be=function(t){return Math.round(t*1e7)/1e7||0},Ds=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},C1=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Ku=function(){var t=Yr.length,e=Yr.slice(0),n,i;for(Id={},Yr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},qd=function(t){return!!(t._initted||t._startAt||t.add)},h_=function(t,e,n,i){Yr.length&&!dn&&Ku(),t.render(e,n,i||!!(dn&&e<0&&qd(t))),Yr.length&&!dn&&Ku()},f_=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(T1).length<2?e:on(t)?t.trim():t},d_=function(t){return t},ui=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},R1=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Oo=function(t,e){for(var n in e)t[n]=e[n];return t},Qg=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=er(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Qu=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},il=function(t){var e=t.parent||ze,n=t.keyframes?R1(Tn(t.keyframes)):ui;if($n(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},P1=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},p_=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},sh=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Jr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Rs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},I1=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Ld=function(t,e,n,i){return t._startAt&&(dn?t._startAt.revert(Yu):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},L1=function r(t){return!t||t._ts&&r(t.parent)},jg=function(t){return t._repeat?Bo(t._tTime,t=t.duration()+t._rDelay)*t:0},Bo=function(t,e){var n=Math.floor(t=Be(t/e));return t&&n===t?n-1:n},ju=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},oh=function(t){return t._end=Be(t._start+(t._tDur/Math.abs(t._ts||t._rts||be)||0))},ah=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Be(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),oh(t),n._dirty||Rs(n,t)),t},m_=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=ju(t.rawTime(),e),(!e._dur||fl(0,e.totalDuration(),n)-e._tTime>be)&&e.render(n,!0)),Rs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-be}},tr=function(t,e,n,i){return e.parent&&Jr(e),e._start=Be((yr(n)?n:!n&&th(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==ze?yi(t,n,e):t._time)+e._delay),e._end=Be(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),p_(t,e,"_first","_last",t._sort?"_start":0),th(e)||(t._recent=e),i||m_(t,e),t._ts<0&&ah(t,t._tTime),t},g_=function(t,e){return(ci.ScrollTrigger||rh("scrollTrigger",e))&&ci.ScrollTrigger.create(e,t)},__=function(t,e,n,i,s){if(Kd(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!dn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&u_!==Jn.frame)return Yr.push(t),t._lazy=[s,i],1},D1=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},th=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},N1=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&D1(t)&&!(!t._initted&&th(t))||(t._ts<0||t._dp._ts<0)&&!th(t))?0:1,a=t._rDelay,l=0,c,u,f;if(a&&t._repeat&&(l=fl(0,t._tDur,e),u=Bo(l,a),t._yoyo&&u&1&&(o=1-o),u!==Bo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||dn||i||t._zTime===be||!e&&t._zTime){if(!t._initted&&__(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?be:0),n||(n=e&&!f),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Ld(t,e,n,!0),t._onUpdate&&!n&&li(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&li(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Jr(t,1),!n&&!dn&&(li(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},U1=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},zo=function(t,e,n,i){var s=t._repeat,o=Be(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:Be(o*(s+1)+t._rDelay*s):o,a>0&&!i&&ah(t,t._tTime=t._tDur*a),t.parent&&oh(t),n||Rs(t.parent,t),t},t_=function(t){return t instanceof bn?Rs(t):zo(t,t._dur)},F1={_start:0,endTime:ll,totalDuration:ll},yi=function r(t,e,n){var i=t.labels,s=t._recent||F1,o=t.duration()>=Mi?s.endTime(!1):t._dur,a,l,c;return on(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Tn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},rl=function(t,e,n){var i=yr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=$n(l.vars.inherit)&&l.parent;o.immediateRender=$n(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new Ye(e[0],o,e[s+1])},$r=function(t,e){return t||t===0?e(t):e},fl=function(t,e,n){return n<t?t:n>e?e:n},pn=function(t,e){return!on(t)||!(e=w1.exec(t))?"":e[1]},O1=function(t,e,n){return $r(n,function(i){return fl(t,e,i)})},Dd=[].slice,x_=function(t,e){return t&&er(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&er(t[0]))&&!t.nodeType&&t!==ji},B1=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return on(i)&&!e||x_(i,1)?(s=n).push.apply(s,Si(i)):n.push(i)})||n},Si=function(t,e,n){return Ue&&!e&&Ue.selector?Ue.selector(t):on(t)&&!n&&(Pd||!ko())?Dd.call((e||Gd).querySelectorAll(t),0):Tn(t)?B1(t,n):x_(t)?Dd.call(t,0):t?[t]:[]},Nd=function(t){return t=Si(t)[0]||al("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Si(e,n.querySelectorAll?n:n===t?al("Invalid scope")||Gd.createElement("div"):t)}},v_=function(t){return t.sort(function(){return .5-Math.random()})},y_=function(t){if(We(t))return t;var e=er(t)?t:{each:t},n=Ps(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,f=i;return on(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],f=i[1]),function(d,h,p){var _=(p||e).length,m=o[_],x,y,b,v,A,S,g,M,P;if(!m){if(P=e.grid==="auto"?0:(e.grid||[1,Mi])[1],!P){for(g=-Mi;g<(g=p[P++].getBoundingClientRect().left)&&P<_;);P<_&&P--}for(m=o[_]=[],x=l?Math.min(P,_)*u-.5:i%P,y=P===Mi?0:l?_*f/P-.5:i/P|0,g=0,M=Mi,S=0;S<_;S++)b=S%P-x,v=y-(S/P|0),m[S]=A=c?Math.abs(c==="y"?v:b):s_(b*b+v*v),A>g&&(g=A),A<M&&(M=A);i==="random"&&v_(m),m.max=g-M,m.min=M,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(P>_?_-1:c?c==="y"?_/P:P:Math.max(P,_/P))||0)*(i==="edges"?-1:1),m.b=_<0?s-_:s,m.u=pn(e.amount||e.each)||0,n=n&&_<0?K1(n):n}return _=(m[d]-m.min)/m.max||0,Be(m.b+(n?n(_):_)*m.v)+m.u}},Ud=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Be(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(yr(n)?0:pn(n))}},M_=function(t,e){var n=Tn(t),i,s;return!n&&er(t)&&(i=n=t.radius||Mi,t.values?(t=Si(t.values),(s=!yr(t[0]))&&(i*=i)):t=Ud(t.increment)),$r(e,n?We(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Mi,u=0,f=t.length,d,h;f--;)s?(d=t[f].x-a,h=t[f].y-l,d=d*d+h*h):d=Math.abs(t[f]-a),d<c&&(c=d,u=f);return u=!i||c<=i?t[u]:o,s||u===o||yr(o)?u:u+pn(o)}:Ud(t))},S_=function(t,e,n,i){return $r(Tn(t)?!e:n===!0?!!(n=0):!i,function(){return Tn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},z1=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},k1=function(t,e){return function(n){return t(parseFloat(n))+(e||pn(n))}},G1=function(t,e,n){return T_(t,e,0,1,n)},b_=function(t,e,n){return $r(n,function(i){return t[~~e(i)]})},V1=function r(t,e,n){var i=e-t;return Tn(t)?b_(t,r(0,t.length),e):$r(n,function(s){return(i+(s-t)%i)%i+t})},H1=function r(t,e,n){var i=e-t,s=i*2;return Tn(t)?b_(t,r(0,t.length-1),e):$r(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},Go=function(t){return t.replace(S1,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(b1);return S_(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},T_=function(t,e,n,i,s){var o=e-t,a=i-n;return $r(s,function(l){return n+((l-t)/o*a||0)})},W1=function r(t,e,n,i){var s=isNaN(t+e)?0:function(h){return(1-h)*t+h*e};if(!s){var o=on(t),a={},l,c,u,f,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Tn(t)&&!Tn(e)){for(u=[],f=t.length,d=f-2,c=1;c<f;c++)u.push(r(t[c-1],t[c]));f--,s=function(p){p*=f;var _=Math.min(d,~~p);return u[_](p-_)},n=e}else i||(t=Oo(Tn(t)?[]:{},t));if(!u){for(l in e)Jd.call(a,t,l,"get",e[l]);s=function(p){return tp(p,a)||(o?t.p:t)}}}return $r(n,s)},e_=function(t,e,n){var i=t.labels,s=Mi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},li=function(t,e,n){var i=t.vars,s=i[e],o=Ue,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&Yr.length&&Ku(),a&&(Ue=a),u=l?s.apply(c,l):s.call(c),Ue=o,u},el=function(t){return Jr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!dn),t.progress()<1&&li(t,"onInterrupt"),t},Fo,w_=[],A_=function(t){if(t)if(t=!t.name&&t.default||t,Bd()||t.headless){var e=t.name,n=We(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:ll,render:tp,add:Jd,kill:aT,modifier:oT,rawVars:0},o={targetTest:0,get:0,getSetter:lh,aliases:{},register:0};if(ko(),t!==i){if(Zn[e])return;ui(i,ui(Qu(t,s),o)),Oo(i.prototype,Oo(s,Qu(t,o))),Zn[i.prop=e]=i,t.targetTest&&(Zu.push(i),Vd[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}c_(e,i),t.register&&t.register(wn,i,Fn)}else w_.push(t)},Ce=255,nl={aqua:[0,Ce,Ce],lime:[0,Ce,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ce],navy:[0,0,128],white:[Ce,Ce,Ce],olive:[128,128,0],yellow:[Ce,Ce,0],orange:[Ce,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ce,0,0],pink:[Ce,192,203],cyan:[0,Ce,Ce],transparent:[Ce,Ce,Ce,0]},Td=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ce+.5|0},E_=function(t,e,n){var i=t?yr(t)?[t>>16,t>>8&Ce,t&Ce]:0:nl.black,s,o,a,l,c,u,f,d,h,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),nl[t])i=nl[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Ce,i&Ce,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Ce,t&Ce]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match($g),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Td(l+1/3,s,o),i[1]=Td(l,s,o),i[2]=Td(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(zd),n&&i.length<4&&(i[3]=1),i}else i=t.match($g)||nl.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/Ce,o=i[1]/Ce,a=i[2]/Ce,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(o-a)/h+(o<a?6:0):f===o?(a-s)/h+2:(s-o)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},C_=function(t){var e=[],n=[],i=-1;return t.split(vr).forEach(function(s){var o=s.match(Ls)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},n_=function(t,e,n){var i="",s=(t+i).match(vr),o=e?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return t;if(s=s.map(function(d){return(d=E_(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=C_(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(vr,"1").split(Ls),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(vr),f=c.length-1;a<f;a++)i+=c[a]+s[a];return i+c[f]},vr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in nl)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),X1=/hsl[a]?\(/,Yd=function(t){var e=t.join(" "),n;if(vr.lastIndex=0,vr.test(e))return n=X1.test(e),t[1]=n_(t[1],n),t[0]=n_(t[0],n,C_(t[1])),!0},cl,Jn=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,f,d,h,p=function _(m){var x=r()-i,y=m===!0,b,v,A,S;if((x>t||x<0)&&(n+=x-e),i+=x,A=i-n,b=A-o,(b>0||y)&&(S=++f.frame,d=A-f.time*1e3,f.time=A=A/1e3,o+=b+(b>=s?0:s-b),v=1),y||(l=c(_)),v)for(h=0;h<a.length;h++)a[h](A,d,S,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){a_&&(!Pd&&Bd()&&(ji=Pd=window,Gd=ji.document||{},ci.gsap=wn,(ji.gsapVersions||(ji.gsapVersions=[])).push(wn.version),l_($u||ji.GreenSockGlobals||!ji.gsap&&ji||{}),w_.forEach(A_)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,o-f.time*1e3+1|0)},cl=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),cl=0,c=ll},lagSmoothing:function(m,x){t=m||1/0,e=Math.min(x||33,t)},fps:function(m){s=1e3/(m||240),o=f.time*1e3+s},add:function(m,x,y){var b=x?function(v,A,S,g){m(v,A,S,g),f.remove(b)}:m;return f.remove(m),a[y?"unshift":"push"](b),ko(),b},remove:function(m,x){~(x=a.indexOf(m))&&a.splice(x,1)&&h>=x&&h--},_listeners:a},f})(),ko=function(){return!cl&&Jn.wake()},me={},q1=/^[\d.\-M][\d.\-,\s]/,Y1=/["']/g,Z1=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(Y1,"").trim():+c,i=l.substr(a+1).trim();return e},J1=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},$1=function(t){var e=(t+"").split("("),n=me[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Z1(e[1])]:J1(t).split(",").map(f_)):me._CE&&q1.test(t)?me._CE("",t):n},K1=function(t){return function(e){return 1-t(1-e)}},Ps=function(t,e){return t&&(We(t)?t:me[t]||$1(t))||e},Ns=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Un(t,function(a){me[a]=ci[a]=s,me[o=a.toLowerCase()]=n;for(var l in s)me[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=me[a+"."+l]=s[l]}),s},R_=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},wd=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Rd*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*M1((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:R_(a);return s=Rd/s,l.config=function(c,u){return r(t,c,u)},l},Ad=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:R_(n);return i.config=function(s){return r(t,s)},i};Un("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Ns(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});me.Linear.easeNone=me.none=me.Linear.easeIn;Ns("Elastic",wd("in"),wd("out"),wd());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Ns("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ns("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ns("Circ",function(r){return-(s_(1-r*r)-1)});Ns("Sine",function(r){return r===1?1:-y1(r*x1)+1});Ns("Back",Ad("in"),Ad("out"),Ad());me.SteppedEase=me.steps=ci.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-be;return function(a){return((i*fl(0,o,a)|0)+s)*n}}};ol.ease=me["quad.out"];Un("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Hd+=r+","+r+"Params,"});var Zd=function(t,e){this.id=v1++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Xd,this.set=e?e.getSetter:lh},ul=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,zo(this,+e.duration,1,1),this.data=e.data,Ue&&(this._ctx=Ue,Ue.data.push(this)),cl||Jn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,zo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ko(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(ah(this,n),!s._dp||s.parent||m_(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&tr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===be||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),h_(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+jg(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+jg(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Bo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-be?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?ju(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-be?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(fl(-Math.abs(this._delay),a,s),i!==!1),oh(this),I1(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ko(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==be,o;if(s)for(this._tTime-=be,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+be){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=Be(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&tr(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+($n(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ju(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=E1);var i=dn;return dn=n,qd(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),dn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,t_(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,t_(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(yi(this,n),$n(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,$n(i)),this._dur||(this._zTime=-be),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-be:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-be,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-be)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=We(n)?n:d_,l=function(){var u=i.then;i.then=null,s&&s(),We(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){el(this)},r})();ui(ul.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-be,_prom:0,_ps:!1,_rts:1});var bn=(function(r){r_(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=$n(n.sortChildren),ze&&tr(n.parent||ze,xr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&g_(xr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return rl(0,arguments,this),this},e.from=function(i,s,o){return rl(1,arguments,this),this},e.fromTo=function(i,s,o,a){return rl(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,il(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Ye(i,s,yi(this,o),1),this},e.call=function(i,s,o){return tr(this,Ye.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Ye(i,o,yi(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,il(o).immediateRender=$n(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,f){return a.startAt=o,il(a).immediateRender=$n(a.immediateRender),this.staggerTo(i,s,a,l,c,u,f)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Be(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,h,p,_,m,x,y,b,v,A,S,g;if(this!==ze&&u>l&&i>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,v=this._start,b=this._ts,x=!b,f&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=Be(u%m),u===l?(_=this._repeat,d=c):(A=Be(u/m),_=~~A,_&&_===A&&(d=c,_--),d>c&&(d=c)),A=Bo(this._tTime,m),!a&&this._tTime&&A!==_&&this._tTime-A*m-this._dur<=0&&(A=_),S&&_&1&&(d=c-d,g=1),_!==A&&!this._lock){var M=S&&A&1,P=M===(S&&_&1);if(_<A&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(g?0:Be(_*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&li(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,A=_),a&&a!==this._time||x!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!x)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=U1(this,Be(a),Be(d)),y&&(u-=d-(d=y._start))),this._tTime=u,this._time=d,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!A&&(li(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(h=this._first;h;){if(p=h._next,(h._act||d>=h._start)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,o),d!==this._time||!this._ts&&!x){y=0,p&&(u+=this._zTime=-be);break}}h=p}else{h=this._last;for(var E=i<0?i:d;h;){if(p=h._prev,(h._act||E<=h._end)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(E-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(E-h._start)*h._ts,s,o||dn&&qd(h)),d!==this._time||!this._ts&&!x){y=0,p&&(u+=this._zTime=E?-be:be);break}}h=p}}if(y&&!s&&(this.pause(),y.render(d>=a?0:-be)._zTime=d>=a?1:-1,this._ts))return this._start=v,oh(this),this.render(i,s,o);this._onUpdate&&!s&&li(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(v===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Jr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(li(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(yr(s)||(s=yi(this,s,i)),!(i instanceof ul)){if(Tn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(on(i))return this.addLabel(i,s);if(We(i))i=Ye.delayedCall(0,i);else return this}return this!==i?tr(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Mi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Ye?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return on(i)?this.removeLabel(i):We(i)?this.killTweensOf(i):(i.parent===this&&sh(this,i),i===this._recent&&(this._recent=this._last),Rs(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Be(Jn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=yi(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=Ye.delayedCall(0,s||ll,o);return a.data="isPause",this._hasPause=1,tr(this,a,yi(this,i))},e.removePause=function(i){var s=this._first;for(i=yi(this,i);s;)s._start===i&&s.data==="isPause"&&Jr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)qr!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Si(i),l=this._first,c=yr(s),u;l;)l instanceof Ye?C1(l._targets,a)&&(c?(!qr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=yi(o,i),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,p=Ye.to(o,ui({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||be,onStart:function(){if(o.pause(),!h){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&zo(p,m,0,1).render(p._time,!0,!0),h=1}u&&u.apply(p,f||[])}},s));return d?p.render(0):p},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,ui({startAt:{time:yi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),e_(this,yi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),e_(this,yi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+be)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Be(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Rs(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Rs(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Mi,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,tr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Be(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;zo(o,o===ze&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(ze._ts&&(h_(ze,ju(i,ze)),u_=Jn.frame),Jn.frame>=Kg){Kg+=Kn.autoSleep||120;var s=ze._first;if((!s||!s._ts)&&Kn.autoSleep&&Jn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Jn.sleep()}}},t})(ul);ui(bn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Q1=function(t,e,n,i,s,o,a){var l=new Fn(this._pt,t,e,0,1,jd,null,s),c=0,u=0,f,d,h,p,_,m,x,y;for(l.b=n,l.e=i,n+="",i+="",(x=~i.indexOf("random("))&&(i=Go(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),d=n.match(Sd)||[];f=Sd.exec(i);)p=f[0],_=i.substring(c,f.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),p!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:p.charAt(1)==="="?Ds(m,p)-m:parseFloat(p)-m,m:h&&h<4?Math.round:0},c=Sd.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(kd.test(i)||x)&&(l.e=0),this._pt=l,l},Jd=function(t,e,n,i,s,o,a,l,c,u){We(i)&&(i=i(s||0,t,o));var f=t[e],d=n!=="get"?n:We(f)?c?t[e.indexOf("set")||!We(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,h=We(f)?c?iT:I_:Qd,p;if(on(i)&&(~i.indexOf("random(")&&(i=Go(i)),i.charAt(1)==="="&&(p=Ds(d,i)+(pn(d)||0),(p||p===0)&&(i=p))),!u||d!==i||Fd)return!isNaN(d*i)&&i!==""?(p=new Fn(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?sT:L_,0,h),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!f&&!(e in t)&&rh(e,i),Q1.call(this,t,e,d,i,h,l||Kn.stringFilter,c))},j1=function(t,e,n,i,s){if(We(t)&&(t=sl(t,s,e,n,i)),!er(t)||t.style&&t.nodeType||Tn(t)||o_(t))return on(t)?sl(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=sl(t[a],s,e,n,i);return o},$d=function(t,e,n,i,s,o){var a,l,c,u;if(Zn[t]&&(a=new Zn[t]).init(s,a.rawVars?e[t]:j1(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Fn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Fo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},qr,Fd,Kd=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,d=i.keyframes,h=i.autoRevert,p=t._dur,_=t._startAt,m=t._targets,x=t.parent,y=x&&x.data==="nested"?x.vars.targets:m,b=t._overwrite==="auto"&&!Od,v=t.timeline,A=i.easeReverse||f,S,g,M,P,E,N,D,I,F,W,J,z,H;if(v&&(!d||!s)&&(s="none"),t._ease=Ps(s,ol.ease),t._rEase=A&&(Ps(A)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||d&&!i.stagger){if(I=m[0]?Zr(m[0]).harness:0,z=I&&i[I.prop],S=Qu(i,Vd),_&&(_._zTime<0&&_.progress(1),e<0&&u&&a&&!h?_.render(-1,!0):_.revert(u&&p?Yu:A1),_._lazy=0),o){if(Jr(t._startAt=Ye.set(m,ui({data:"isStart",overwrite:!1,parent:x,immediateRender:!0,lazy:!_&&$n(l),startAt:null,delay:0,onUpdate:c&&function(){return li(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(dn||!a&&!h)&&t._startAt.revert(Yu),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&p&&!_){if(e&&(a=!1),M=ui({overwrite:!1,data:"isFromStart",lazy:a&&!_&&$n(l),immediateRender:a,stagger:0,parent:x},S),z&&(M[I.prop]=z),Jr(t._startAt=Ye.set(m,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(dn?t._startAt.revert(Yu):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,be,be);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&$n(l)||l&&!p,g=0;g<m.length;g++){if(E=m[g],D=E._gsap||Wd(m)[g]._gsap,t._ptLookup[g]=W={},Id[D.id]&&Yr.length&&Ku(),J=y===m?g:y.indexOf(E),I&&(F=new I).init(E,z||S,t,J,y)!==!1&&(t._pt=P=new Fn(t._pt,E,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(k){W[k]=P}),F.priority&&(N=1)),!I||z)for(M in S)Zn[M]&&(F=$d(M,S,t,J,E,y))?F.priority&&(N=1):W[M]=P=Jd.call(t,E,M,"get",S[M],J,y,0,i.stringFilter);t._op&&t._op[g]&&t.kill(E,t._op[g]),b&&t._pt&&(qr=t,ze.killTweensOf(E,W,t.globalTime(e)),H=!t.parent,qr=0),t._pt&&l&&(Id[D.id]=1)}N&&ep(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!H,d&&e<=0&&v.render(Mi,!0,!0)},tT=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,f,d,h;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,h=t._targets.length;h--;){if(u=d[h][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Fd=1,t.vars[e]="+=0",Kd(t,a),Fd=0,l?al(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=Xe(n)+pn(f.e)),f.b&&(f.b=u.s+pn(f.b))},eT=function(t,e){var n=t[0]?Zr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Oo({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},nT=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(Tn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},sl=function(t,e,n,i,s){return We(t)?t.call(e,n,i,s):on(t)&&~t.indexOf("random(")?Go(t):t},eh=Hd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",P_={};Un(eh+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return P_[r]=1});eh=eh.split(",");var Ye=(function(r){r_(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:il(i))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,x=i.parent||ze,y=(Tn(n)||o_(n)?yr(n[0]):"length"in i)?[n]:Si(n),b,v,A,S,g,M,P,E;if(a._targets=y.length?Wd(y):al("GSAP target "+n+" not found. https://gsap.com",!Kn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,p||d||qu(c)||qu(u)){i=a.vars;var N=i.easeReverse||i.yoyoEase;if(b=a.timeline=new bn({data:"nested",defaults:_||{},targets:x&&x.data==="nested"?x.vars.targets:y}),b.kill(),b.parent=b._dp=xr(a),b._start=0,d||qu(c)||qu(u)){if(S=y.length,P=d&&y_(d),er(d))for(g in d)~eh.indexOf(g)&&(E||(E={}),E[g]=d[g]);for(v=0;v<S;v++)A=Qu(i,P_),A.stagger=0,N&&(A.easeReverse=N),E&&Oo(A,E),M=y[v],A.duration=+sl(c,xr(a),v,M,y),A.delay=(+sl(u,xr(a),v,M,y)||0)-a._delay,!d&&S===1&&A.delay&&(a._delay=u=A.delay,a._start+=u,A.delay=0),b.to(M,A,P?P(v,M,y):0),b._ease=me.none;b.duration()?c=u=0:a.timeline=0}else if(p){il(ui(b.vars.defaults,{ease:"none"})),b._ease=Ps(p.ease||i.ease||"none");var D=0,I,F,W;if(Tn(p))p.forEach(function(J){return b.to(y,J,">")}),b.duration();else{A={};for(g in p)g==="ease"||g==="easeEach"||nT(g,p[g],A,p.easeEach);for(g in A)for(I=A[g].sort(function(J,z){return J.t-z.t}),D=0,v=0;v<I.length;v++)F=I[v],W={ease:F.e,duration:(F.t-(v?I[v-1].t:0))/100*c},W[g]=F.v,b.to(y,W,D),D+=W.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||a.duration(c=b.duration())}else a.timeline=0;return h===!0&&!Od&&(qr=xr(a),ze.killTweensOf(y),qr=0),tr(x,xr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!p&&a._start===Be(x._time)&&$n(f)&&L1(xr(a))&&x.data!=="nested")&&(a._tTime=-be,a.render(Math.max(0,-u)||0)),m&&g_(xr(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-be&&!u?l:i<be?0:i,d,h,p,_,m,x,y,b;if(!c)N1(this,i,s,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=f,b=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(d=Be(f%_),f===l?(p=this._repeat,d=c):(m=Be(f/_),p=~~m,p&&p===m?(d=c,p--):d>c&&(d=c)),x=this._yoyo&&p&1,x&&(d=c-d),m=Bo(this._tTime,_),d===a&&!o&&this._initted&&p===m)return this._tTime=f,this;p!==m&&this.vars.repeatRefresh&&!x&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(Be(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(__(this,u?i:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var v=d<a;if(v!==this._inv){var A=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=A?(v?-1:1)/A:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(d/c);if(this._from&&(this.ratio=y=1-y),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!s&&!m&&(li(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(y,h.d),h=h._next;b&&b.render(i<0?i:b._dur*b._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Ld(this,i,s,o),li(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&li(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Ld(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Jr(this,1),!s&&!(u&&!a)&&(f||a||x)&&(li(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){cl||Jn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Kd(this,c),u=this._ease(c/this._dur),tT(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(ah(this,0),this.parent||p_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?el(this):this.scrollTrigger&&this.scrollTrigger.kill(!!dn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,qr&&qr.vars.overwrite!==!0)._first||el(this),this.parent&&o!==this.timeline.totalDuration()&&zo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Si(i):a,c=this._ptLookup,u=this._pt,f,d,h,p,_,m,x;if((!s||s==="all")&&P1(a,l))return s==="all"&&(this._pt=0),el(this);for(f=this._op=this._op||[],s!=="all"&&(on(s)&&(_={},Un(s,function(y){return _[y]=1}),s=_),s=eT(a,s)),x=a.length;x--;)if(~l.indexOf(a[x])){d=c[x],s==="all"?(f[x]=s,p=d,h={}):(h=f[x]=f[x]||{},p=s);for(_ in p)m=d&&d[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&sh(this,m,"_pt"),delete d[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&el(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return rl(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return rl(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return ze.killTweensOf(i,s,o)},t})(ul);ui(Ye.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Un("staggerTo,staggerFrom,staggerFromTo",function(r){Ye[r]=function(){var t=new bn,e=Dd.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Qd=function(t,e,n){return t[e]=n},I_=function(t,e,n){return t[e](n)},iT=function(t,e,n,i){return t[e](i.fp,n)},rT=function(t,e,n){return t.setAttribute(e,n)},lh=function(t,e){return We(t[e])?I_:ih(t[e])&&t.setAttribute?rT:Qd},L_=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},sT=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},jd=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},tp=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},oT=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},aT=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?sh(this,e,"_pt"):e.dep||(n=1),e=i;return!n},lT=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},ep=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Fn=(function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||L_,this.d=l||this,this.set=c||Qd,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=lT,this.m=n,this.mt=s,this.tween=i},r})();Un(Hd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Vd[r]=1});ci.TweenMax=ci.TweenLite=Ye;ci.TimelineLite=ci.TimelineMax=bn;ze=new bn({sortChildren:!1,defaults:ol,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Kn.stringFilter=Yd;var Is=[],Ju={},cT=[],i_=0,uT=0,Ed=function(t){return(Ju[t]||cT).map(function(e){return e()})},hl=function(){var t=Date.now(),e=[];t-i_>2&&(Ed("matchMediaInit"),Is.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=ji.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Ed("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),i_=t,Ed("matchMedia"))},D_=(function(){function r(e,n){this.selector=n&&Nd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=uT++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){We(n)&&(s=i,i=n,n=We);var o=this,a=function(){var c=Ue,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Nd(s)),Ue=o,f=i.apply(o,arguments),We(f)&&o._r.push(f),Ue=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===We?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ue;Ue=null,n(this),Ue=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Ye&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof bn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ye)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Is.length;o--;)Is[o].id===this.id&&Is.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(hl):a.removeEventListener("change",hl)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),hT=(function(){function r(e){this.contexts=[],this.scope=e,Ue&&Ue.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){er(n)||(n={matches:n});var o=new D_(0,s||this.scope),a=o.conditions={},l,c,u;Ue&&!o.selector&&(o.selector=Ue.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=ji.matchMedia(n[c]),l&&(Is.indexOf(o)<0&&Is.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(hl):l.addEventListener("change",hl),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(f){return o.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),nh={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return A_(i)})},timeline:function(t){return new bn(t)},getTweensOf:function(t,e){return ze.getTweensOf(t,e)},getProperty:function(t,e,n,i){on(t)&&(t=Si(t)[0]);var s=Zr(t||{}).get,o=n?d_:f_;return n==="native"&&(n=""),t&&(e?o((Zn[e]&&Zn[e].get||s)(t,e,n,i)):function(a,l,c){return o((Zn[a]&&Zn[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Si(t),t.length>1){var i=t.map(function(u){return wn.quickSetter(u,e,n)}),s=i.length;return function(u){for(var f=s;f--;)i[f](u)}}t=t[0]||{};var o=Zn[e],a=Zr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var f=new o;Fo._pt=0,f.init(t,n?u+n:u,Fo,0,[t]),f.render(1,f),Fo._pt&&tp(1,Fo)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=wn.to(t,ui((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return ze.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Ps(t.ease,ol.ease)),Qg(ol,t||{})},config:function(t){return Qg(Kn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Zn[a]&&!ci[a]&&al(e+" effect requires "+a+" plugin.")}),bd[e]=function(a,l,c){return n(Si(a),ui(l||{},s),c)},o&&(bn.prototype[e]=function(a,l,c){return this.add(bd[e](a,er(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){me[t]=Ps(e)},parseEase:function(t,e){return arguments.length?Ps(t,e):me},getById:function(t){return ze.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new bn(t),i,s;for(n.smoothChildTiming=$n(t.smoothChildTiming),ze.remove(n),n._dp=0,n._time=n._tTime=ze._time,i=ze._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Ye&&i.vars.onComplete===i._targets[0]))&&tr(n,i,i._start-i._delay),i=s;return tr(ze,n,0),n},context:function(t,e){return t?new D_(t,e):Ue},matchMedia:function(t){return new hT(t)},matchMediaRefresh:function(){return Is.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||hl()},addEventListener:function(t,e){var n=Ju[t]||(Ju[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ju[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:V1,wrapYoyo:H1,distribute:y_,random:S_,snap:M_,normalize:G1,getUnit:pn,clamp:O1,splitColor:E_,toArray:Si,selector:Nd,mapRange:T_,pipe:z1,unitize:k1,interpolate:W1,shuffle:v_},install:l_,effects:bd,ticker:Jn,updateRoot:bn.updateRoot,plugins:Zn,globalTimeline:ze,core:{PropTween:Fn,globals:c_,Tween:Ye,Timeline:bn,Animation:ul,getCache:Zr,_removeLinkedListItem:sh,reverting:function(){return dn},context:function(t){return t&&Ue&&(Ue.data.push(t),t._ctx=Ue),Ue},suppressOverwrites:function(t){return Od=t}}};Un("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return nh[r]=Ye[r]});Jn.add(bn.updateRoot);Fo=nh.to({},{duration:0});var fT=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},dT=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=fT(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},Cd=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(on(s)&&(l={},Un(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}dT(a,s)}}}},wn=nh.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)dn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Cd("roundProps",Ud),Cd("modifiers"),Cd("snap",M_))||nh;Ye.version=bn.version=wn.version="3.15.1";a_=1;Bd()&&ko();var pT=me.Power0,mT=me.Power1,gT=me.Power2,_T=me.Power3,xT=me.Power4,vT=me.Linear,yT=me.Quad,MT=me.Cubic,ST=me.Quart,bT=me.Quint,TT=me.Strong,wT=me.Elastic,AT=me.Back,ET=me.SteppedEase,CT=me.Bounce,RT=me.Sine,PT=me.Expo,IT=me.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var N_,Kr,Ho,ap,Bs,LT,U_,lp,DT=function(){return typeof window<"u"},Sr={},Os=180/Math.PI,Wo=Math.PI/180,Vo=Math.atan2,F_=1e8,cp=/([A-Z])/g,NT=/(left|right|width|margin|padding|x)/i,UT=/[\s,\(]\S/,nr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ip=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},FT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},OT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},BT=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},zT=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},W_=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},X_=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},kT=function(t,e,n){return t.style[e]=n},GT=function(t,e,n){return t.style.setProperty(e,n)},VT=function(t,e,n){return t._gsap[e]=n},HT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},WT=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},XT=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},ke="transform",Qn=ke+"Origin",qT=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Sr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=nr[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Mr(i,a)}):this.tfm[t]=o.x?o[t]:Mr(i,t),t===Qn&&(this.tfm.zOrigin=o.zOrigin);else return nr.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(ke)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Qn,e,"")),t=ke}(s||e)&&this.props.push(t,e,s[t])},q_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},YT=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(cp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=lp(),(!s||!s.isStart)&&!n[ke]&&(q_(n),i.zOrigin&&n[Qn]&&(n[Qn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Y_=function(t,e){var n={target:t,props:[],revert:YT,save:qT};return t._gsap||wn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Z_,rp=function(t,e){var n=Kr.createElementNS?Kr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Kr.createElement(t);return n&&n.style?n:Kr.createElement(t)},hi=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(cp,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,Xo(e)||e,1)||""},O_="O,Moz,ms,Ms,Webkit".split(","),Xo=function(t,e,n){var i=e||Bs,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(O_[o]+t in s););return o<0?null:(o===3?"ms":o>=0?O_[o]:"")+t},sp=function(){DT()&&window.document&&(N_=window,Kr=N_.document,Ho=Kr.documentElement,Bs=rp("div")||{style:{}},LT=rp("div"),ke=Xo(ke),Qn=ke+"Origin",Bs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Z_=!!Xo("perspective"),lp=wn.core.reverting,ap=1)},B_=function(t){var e=t.ownerSVGElement,n=rp("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Ho.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Ho.removeChild(n),s},z_=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},J_=function(t){var e,n;try{e=t.getBBox()}catch{e=B_(t),n=1}return e&&(e.width||e.height)||n||(e=B_(t)),e&&!e.width&&!e.x&&!e.y?{x:+z_(t,["x","cx","x1"])||0,y:+z_(t,["y","cy","y1"])||0,width:0,height:0}:e},$_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&J_(t))},jr=function(t,e){if(e){var n=t.style,i;e in Sr&&e!==Qn&&(e=ke),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(cp,"-$1").toLowerCase())):n.removeAttribute(e)}},Qr=function(t,e,n,i,s,o){var a=new Fn(t._pt,e,n,0,1,o?X_:W_);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},k_={deg:1,rad:1,turn:1},ZT={grid:1,flex:1},ts=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Bs.style,l=NT.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",h=i==="%",p,_,m,x;if(i===o||!s||k_[i]||k_[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),x=t.getCTM&&$_(t),(h||o==="%")&&(Sr[e]||~e.indexOf("adius")))return p=x?t.getBBox()[l?"width":"height"]:t[u],Xe(h?s/p*f:s/100*p);if(a[l?"width":"height"]=f+(d?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,x&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Kr||!_.appendChild)&&(_=Kr.body),m=_._gsap,m&&h&&m.width&&l&&m.time===Jn.time&&!m.uncache)return Xe(s/m.width*f);if(h&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=f+i,p=t[u],y?t.style[e]=y:jr(t,e)}else(h||o==="%")&&!ZT[hi(_,"display")]&&(a.position=hi(t,"position")),_===t&&(a.position="static"),_.appendChild(Bs),p=Bs[u],_.removeChild(Bs),a.position="absolute";return l&&h&&(m=Zr(_),m.time=Jn.time,m.width=_[u]),Xe(d?p*s/f:p&&s?f/p*s:0)},Mr=function(t,e,n,i){var s;return ap||sp(),e in nr&&e!=="transform"&&(e=nr[e],~e.indexOf(",")&&(e=e.split(",")[0])),Sr[e]&&e!=="transform"?(s=ml(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:uh(hi(t,Qn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=ch[e]&&ch[e](t,e,n)||hi(t,e)||Xd(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ts(t,e,s,n)+n:s},JT=function(t,e,n,i){if(!n||n==="none"){var s=Xo(e,t,1),o=s&&hi(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=hi(t,"borderTopColor"))}var a=new Fn(this._pt,t.style,e,0,1,jd),l=0,c=0,u,f,d,h,p,_,m,x,y,b,v,A;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=hi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=hi(t,e)||i,_?t.style[e]=_:jr(t,e)),u=[n,i],Yd(u),n=u[0],i=u[1],d=n.match(Ls)||[],A=i.match(Ls)||[],A.length){for(;f=Ls.exec(i);)m=f[0],y=i.substring(l,f.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(_=d[c++]||"")&&(h=parseFloat(_)||0,v=_.substr((h+"").length),m.charAt(1)==="="&&(m=Ds(h,m)+v),x=parseFloat(m),b=m.substr((x+"").length),l=Ls.lastIndex-b.length,b||(b=b||Kn.units[e]||v,l===i.length&&(i+=b,a.e+=b)),v!==b&&(h=ts(t,e,_,b)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:h,c:x-h,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?X_:W_;return kd.test(i)&&(a.e=0),this._pt=a,a},G_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},$T=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=G_[n]||n,e[1]=G_[i]||i,e.join(" ")},KT=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Sr[a]&&(l=1,a=a==="transformOrigin"?Qn:ke),jr(n,a);l&&(jr(n,ke),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",ml(n,1),o.uncache=1,q_(i)))}},ch={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Fn(t._pt,e,n,0,0,KT);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},pl=[1,0,0,1,0,0],K_={},Q_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},V_=function(t){var e=hi(t,ke);return Q_(e)?pl:e.substr(7).match(zd).map(Xe)},up=function(t,e){var n=t._gsap||Zr(t),i=t.style,s=V_(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?pl:s):(s===pl&&!t.offsetParent&&t!==Ho&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Ho.appendChild(t)),s=V_(t),l?i.display=l:jr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Ho.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},op=function(t,e,n,i,s,o){var a=t._gsap,l=s||up(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,h=l[0],p=l[1],_=l[2],m=l[3],x=l[4],y=l[5],b=e.split(" "),v=parseFloat(b[0])||0,A=parseFloat(b[1])||0,S,g,M,P;n?l!==pl&&(g=h*m-p*_)&&(M=v*(m/g)+A*(-_/g)+(_*y-m*x)/g,P=v*(-p/g)+A*(h/g)-(h*y-p*x)/g,v=M,A=P):(S=J_(t),v=S.x+(~b[0].indexOf("%")?v/100*S.width:v),A=S.y+(~(b[1]||b[0]).indexOf("%")?A/100*S.height:A)),i||i!==!1&&a.smooth?(x=v-c,y=A-u,a.xOffset=f+(x*h+y*_)-x,a.yOffset=d+(x*p+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=A,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[Qn]="0px 0px",o&&(Qr(o,a,"xOrigin",c,v),Qr(o,a,"yOrigin",u,A),Qr(o,a,"xOffset",f,a.xOffset),Qr(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+A)},ml=function(t,e){var n=t._gsap||new Zd(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=hi(t,Qn)||"0",u,f,d,h,p,_,m,x,y,b,v,A,S,g,M,P,E,N,D,I,F,W,J,z,H,k,R,et,ht,Ct,Y,ut;return u=f=d=_=m=x=y=b=v=0,h=p=1,n.svg=!!(t.getCTM&&$_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[ke]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ke]!=="none"?l[ke]:"")),i.scale=i.rotate=i.translate="none"),g=up(t,n.svg),n.svg&&(n.uncache?(H=t.getBBox(),c=n.xOrigin-H.x+"px "+(n.yOrigin-H.y)+"px",z=""):z=!e&&t.getAttribute("data-svg-origin"),op(t,z||c,!!z||n.originIsAbsolute,n.smooth!==!1,g)),A=n.xOrigin||0,S=n.yOrigin||0,g!==pl&&(N=g[0],D=g[1],I=g[2],F=g[3],u=W=g[4],f=J=g[5],g.length===6?(h=Math.sqrt(N*N+D*D),p=Math.sqrt(F*F+I*I),_=N||D?Vo(D,N)*Os:0,y=I||F?Vo(I,F)*Os+_:0,y&&(p*=Math.abs(Math.cos(y*Wo))),n.svg&&(u-=A-(A*N+S*I),f-=S-(A*D+S*F))):(ut=g[6],Ct=g[7],R=g[8],et=g[9],ht=g[10],Y=g[11],u=g[12],f=g[13],d=g[14],M=Vo(ut,ht),m=M*Os,M&&(P=Math.cos(-M),E=Math.sin(-M),z=W*P+R*E,H=J*P+et*E,k=ut*P+ht*E,R=W*-E+R*P,et=J*-E+et*P,ht=ut*-E+ht*P,Y=Ct*-E+Y*P,W=z,J=H,ut=k),M=Vo(-I,ht),x=M*Os,M&&(P=Math.cos(-M),E=Math.sin(-M),z=N*P-R*E,H=D*P-et*E,k=I*P-ht*E,Y=F*E+Y*P,N=z,D=H,I=k),M=Vo(D,N),_=M*Os,M&&(P=Math.cos(M),E=Math.sin(M),z=N*P+D*E,H=W*P+J*E,D=D*P-N*E,J=J*P-W*E,N=z,W=H),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,x=180-x),h=Xe(Math.sqrt(N*N+D*D+I*I)),p=Xe(Math.sqrt(J*J+ut*ut)),M=Vo(W,J),y=Math.abs(M)>2e-4?M*Os:0,v=Y?1/(Y<0?-Y:Y):0),n.svg&&(z=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Q_(hi(t,ke)),z&&t.setAttribute("transform",z))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(h*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Xe(h),n.scaleY=Xe(p),n.rotation=Xe(_)+a,n.rotationX=Xe(m)+a,n.rotationY=Xe(x)+a,n.skewX=y+a,n.skewY=b+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Qn]=uh(c)),n.xOffset=n.yOffset=0,n.force3D=Kn.force3D,n.renderTransform=n.svg?jT:Z_?j_:QT,n.uncache=0,n},uh=function(t){return(t=t.split(" "))[0]+" "+t[1]},np=function(t,e,n){var i=pn(e);return Xe(parseFloat(e)+parseFloat(ts(t,"x",n+"px",i)))+i},QT=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,j_(t,e)},Us="0deg",dl="0px",Fs=") ",j_=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,d=n.skewX,h=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,x=n.force3D,y=n.target,b=n.zOrigin,v="",A=x==="auto"&&t&&t!==1||x===!0;if(b&&(f!==Us||u!==Us)){var S=parseFloat(u)*Wo,g=Math.sin(S),M=Math.cos(S),P;S=parseFloat(f)*Wo,P=Math.cos(S),o=np(y,o,g*P*-b),a=np(y,a,-Math.sin(S)*-b),l=np(y,l,M*P*-b+b)}m!==dl&&(v+="perspective("+m+Fs),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(A||o!==dl||a!==dl||l!==dl)&&(v+=l!==dl||A?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Fs),c!==Us&&(v+="rotate("+c+Fs),u!==Us&&(v+="rotateY("+u+Fs),f!==Us&&(v+="rotateX("+f+Fs),(d!==Us||h!==Us)&&(v+="skew("+d+", "+h+Fs),(p!==1||_!==1)&&(v+="scale("+p+", "+_+Fs),y.style[ke]=v||"translate(0, 0)"},jT=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,d=n.scaleY,h=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,x=n.yOffset,y=n.forceCSS,b=parseFloat(o),v=parseFloat(a),A,S,g,M,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Wo,c*=Wo,A=Math.cos(l)*f,S=Math.sin(l)*f,g=Math.sin(l-c)*-d,M=Math.cos(l-c)*d,c&&(u*=Wo,P=Math.tan(c-u),P=Math.sqrt(1+P*P),g*=P,M*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),A*=P,S*=P)),A=Xe(A),S=Xe(S),g=Xe(g),M=Xe(M)):(A=f,M=d,S=g=0),(b&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(b=ts(h,"x",o,"px"),v=ts(h,"y",a,"px")),(p||_||m||x)&&(b=Xe(b+p-(p*A+_*g)+m),v=Xe(v+_-(p*S+_*M)+x)),(i||s)&&(P=h.getBBox(),b=Xe(b+i/100*P.width),v=Xe(v+s/100*P.height)),P="matrix("+A+","+S+","+g+","+M+","+b+","+v+")",h.setAttribute("transform",P),y&&(h.style[ke]=P)},tw=function(t,e,n,i,s){var o=360,a=on(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Os:1),c=l-i,u=i+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*F_)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*F_)%o-~~(c/o)*o)),t._pt=d=new Fn(t._pt,e,n,i,c,FT),d.e=u,d.u="deg",t._props.push(n),d},H_=function(t,e){for(var n in e)t[n]=e[n];return t},ew=function(t,e,n){var i=H_({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,d,h,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[ke]=e,a=ml(n,1),jr(n,ke),n.setAttribute("transform",c)):(c=getComputedStyle(n)[ke],o[ke]=e,a=ml(n,1),o[ke]=c);for(l in Sr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=pn(c),p=pn(u),f=h!==p?ts(n,l,c,p):parseFloat(c),d=parseFloat(u),t._pt=new Fn(t._pt,a,l,f,d-f,ip),t._pt.u=p||0,t._props.push(l));H_(a,i)};Un("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});ch[t>1?"border"+r:r]=function(a,l,c,u,f){var d,h;if(arguments.length<4)return d=o.map(function(p){return Mr(a,p,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},o.forEach(function(p,_){return h[p]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,h,f)}});var hp={name:"css",register:sp,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,f,d,h,p,_,m,x,y,b,v,A,S,g,M,P;ap||sp(),this.styles=this.styles||Y_(t),M=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(u=e[_],!(Zn[_]&&$d(_,e,n,i,t,s)))){if(h=typeof u,p=ch[_],h==="function"&&(u=u.call(n,i,t,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Go(u)),p)p(this,t,_,u,n)&&(g=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),u+="",vr.lastIndex=0,vr.test(c)||(m=pn(c),x=pn(u),x?m!==x&&(c=ts(t,_,c,x)+x):m&&(u+=m)),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),M.push(_,0,a[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],on(c)&&~c.indexOf("random(")&&(c=Go(c)),pn(c+"")||c==="auto"||(c+=Kn.units[_]||pn(Mr(t,_))||""),(c+"").charAt(1)==="="&&(c=Mr(t,_))):c=Mr(t,_),d=parseFloat(c),y=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),f=parseFloat(u),_ in nr&&(_==="autoAlpha"&&(d===1&&Mr(t,"visibility")==="hidden"&&f&&(d=0),M.push("visibility",0,a.visibility),Qr(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=nr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),b=_ in Sr,b){if(this.styles.save(_),P=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=hi(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var E=t.style.perspective;t.style.perspective=u,u=hi(t,"perspective"),E?t.style.perspective=E:jr(t,"perspective")}f=parseFloat(u)}if(v||(A=t._gsap,A.renderTransform&&!e.parseTransform||ml(t,e.parseTransform),S=e.smoothOrigin!==!1&&A.smooth,v=this._pt=new Fn(this._pt,a,ke,0,1,A.renderTransform,A,0,-1),v.dep=1),_==="scale")this._pt=new Fn(this._pt,A,"scaleY",A.scaleY,(y?Ds(A.scaleY,y+f):f)-A.scaleY||0,ip),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(Qn,0,a[Qn]),u=$T(u),A.svg?op(t,u,0,S,0,this):(x=parseFloat(u.split(" ")[2])||0,x!==A.zOrigin&&Qr(this,A,"zOrigin",A.zOrigin,x),Qr(this,a,_,uh(c),uh(u)));continue}else if(_==="svgOrigin"){op(t,u,1,S,0,this);continue}else if(_ in K_){tw(this,A,_,d,y?Ds(d,y+u):u);continue}else if(_==="smoothOrigin"){Qr(this,A,"smooth",A.smooth,u);continue}else if(_==="force3D"){A[_]=u;continue}else if(_==="transform"){ew(this,u,t);continue}}else _ in a||(_=Xo(_)||_);if(b||(f||f===0)&&(d||d===0)&&!UT.test(u)&&_ in a)m=(c+"").substr((d+"").length),f||(f=0),x=pn(u)||(_ in Kn.units?Kn.units[_]:m),m!==x&&(d=ts(t,_,c,x)),this._pt=new Fn(this._pt,b?A:a,_,d,(y?Ds(d,y+f):f)-d,!b&&(x==="px"||_==="zIndex")&&e.autoRound!==!1?zT:ip),this._pt.u=x||0,b&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=BT):m!==x&&x!=="%"&&(this._pt.b=c,this._pt.r=OT);else if(_ in a)JT.call(this,t,_,c,y?y+u:u);else if(_ in t)this.add(t,_,c||t[_],y?y+u:u,i,s);else if(_!=="parseTransform"){rh(_,u);continue}b||(_ in a?M.push(_,0,a[_]):typeof t[_]=="function"?M.push(_,2,t[_]()):M.push(_,1,c||t[_])),o.push(_)}}g&&ep(this)},render:function(t,e){if(e.tween._time||!lp())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Mr,aliases:nr,getSetter:function(t,e,n){var i=nr[e];return i&&i.indexOf(",")<0&&(e=i),e in Sr&&e!==Qn&&(t._gsap.x||Mr(t,"x"))?n&&U_===n?e==="scale"?HT:VT:(U_=n||{})&&(e==="scale"?WT:XT):t.style&&!ih(t.style[e])?kT:~e.indexOf("-")?GT:lh(t,e)},core:{_removeProperty:jr,_getMatrix:up}};wn.utils.checkPrefix=Xo;wn.core.getStyleSaver=Y_;(function(r,t,e,n){var i=Un(r+","+t+","+e,function(s){Sr[s]=1});Un(t,function(s){Kn.units[s]="deg",K_[s]=1}),nr[i[13]]=r+","+t,Un(n,function(s){var o=s.split(":");nr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Un("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Kn.units[r]="px"});wn.registerPlugin(hp);var ir=wn.registerPlugin(hp)||wn,HC=ir.core.Tween;function t0(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function nw(r,t,e){return t&&t0(r.prototype,t),e&&t0(r,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var mn,dh,iw,jn,es,ns,Yo,n0,zs,Zo,i0,br,Bi,r0,s0=function(){return mn||typeof window<"u"&&(mn=window.gsap)&&mn.registerPlugin&&mn},o0=1,qo=[],se=[],zi=[],_l=Date.now,fp=function(t,e){return e},rw=function(){var t=Zo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,se),i.push.apply(i,zi),se=n,zi=i,fp=function(o,a){return e[o](a)}},wr=function(t,e){return~zi.indexOf(t)&&zi[zi.indexOf(t)+1][e]},xl=function(t){return!!~i0.indexOf(t)},Bn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},On=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},hh="scrollLeft",fh="scrollTop",dp=function(){return br&&br.isPressed||se.cache++},ph=function(t,e){var n=function i(s){if(s||s===0){o0&&jn.history.scrollRestoration!=="manual"&&(jn.history.scrollRestoration="manual");var o=br&&br.isPressed;s=i.v=Math.round(s)||(br&&br.iOS?1:0),t(s),i.cacheID=se.cache,o&&fp("ss",s)}else(e||se.cache!==i.cacheID||fp("ref"))&&(i.cacheID=se.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},An={s:hh,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ph(function(r){return arguments.length?jn.scrollTo(r,Ke.sc()):jn.pageXOffset||es[hh]||ns[hh]||Yo[hh]||0})},Ke={s:fh,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:An,sc:ph(function(r){return arguments.length?jn.scrollTo(An.sc(),r):jn.pageYOffset||es[fh]||ns[fh]||Yo[fh]||0})},zn=function(t,e){return(e&&e._ctx&&e._ctx.selector||mn.utils.toArray)(t)[0]||(typeof t=="string"&&mn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},sw=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Tr=function(t,e){var n=e.s,i=e.sc;xl(t)&&(t=es.scrollingElement||ns);var s=se.indexOf(t),o=i===Ke.sc?1:2;!~s&&(s=se.push(t)-1),se[s+o]||Bn(t,"scroll",dp);var a=se[s+o],l=a||(se[s+o]=ph(wr(t,n),!0)||(xl(t)?i:ph(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=mn.getProperty(t,"scrollBehavior")==="smooth"),l},mh=function(t,e,n){var i=t,s=t,o=_l(),a=o,l=e||50,c=Math.max(500,l*3),u=function(p,_){var m=_l();_||m-o>l?(s=i,i=p,a=o,o=m):n?i+=p:i=s+(p-s)/(m-a)*(o-a)},f=function(){s=i=n?0:i,a=o=0},d=function(p){var _=a,m=s,x=_l();return(p||p===0)&&p!==i&&u(p),o===a||x-a>c?0:(i+(n?m:-m))/((n?x:o)-_)*1e3};return{update:u,reset:f,getVelocity:d}},gl=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},e0=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},a0=function(){Zo=mn.core.globals().ScrollTrigger,Zo&&Zo.core&&rw()},l0=function(t){return mn=t||s0(),!dh&&mn&&typeof document<"u"&&document.body&&(jn=window,es=document,ns=es.documentElement,Yo=es.body,i0=[jn,es,ns,Yo],iw=mn.utils.clamp,r0=mn.core.context||function(){},zs="onpointerenter"in Yo?"pointer":"mouse",n0=qe.isTouch=jn.matchMedia&&jn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in jn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Bi=qe.eventTypes=("ontouchstart"in ns?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ns?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return o0=0},500),dh=1),Zo||a0(),dh};An.op=Ke;se.cache=0;var qe=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){dh||l0(mn)||console.warn("Please gsap.registerPlugin(Observer)"),Zo||a0();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,d=n.onStopDelay,h=n.ignore,p=n.wheelSpeed,_=n.event,m=n.onDragStart,x=n.onDragEnd,y=n.onDrag,b=n.onPress,v=n.onRelease,A=n.onRight,S=n.onLeft,g=n.onUp,M=n.onDown,P=n.onChangeX,E=n.onChangeY,N=n.onChange,D=n.onToggleX,I=n.onToggleY,F=n.onHover,W=n.onHoverEnd,J=n.onMove,z=n.ignoreCheck,H=n.isNormalizer,k=n.onGestureStart,R=n.onGestureEnd,et=n.onWheel,ht=n.onEnable,Ct=n.onDisable,Y=n.onClick,ut=n.scrollSpeed,xt=n.capture,wt=n.allowClicks,pt=n.lockAxis,Lt=n.onLockAxis;this.target=a=zn(a)||ns,this.vars=n,h&&(h=mn.utils.toArray(h)),i=i||1e-9,s=s||0,p=p||1,ut=ut||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(jn.getComputedStyle(Yo).lineHeight)||22);var ee,Ut,Gt,Z,G,j,tt,U=this,at=0,At=0,St=n.passive||!u&&n.passive!==!1,Ot=Tr(a,An),Jt=Tr(a,Ke),te=Ot(),O=Jt(),oe=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Bi[0]==="pointerdown",Kt=xl(a),Zt=a.ownerDocument||es,vt=[0,0,0],pe=[0,0,0],Vt=0,Xt=function(){return Vt=_l()},C=function(_t,rt){return(U.event=_t)&&h&&sw(_t.target,h)||rt&&oe&&_t.pointerType!=="touch"||z&&z(_t,rt)},T=function(){U._vx.reset(),U._vy.reset(),Ut.pause(),f&&f(U)},X=function(){var _t=U.deltaX=e0(vt),rt=U.deltaY=e0(pe),ct=Math.abs(_t)>=i,mt=Math.abs(rt)>=i;N&&(ct||mt)&&N(U,_t,rt,vt,pe),ct&&(A&&U.deltaX>0&&A(U),S&&U.deltaX<0&&S(U),P&&P(U),D&&U.deltaX<0!=at<0&&D(U),at=U.deltaX,vt[0]=vt[1]=vt[2]=0),mt&&(M&&U.deltaY>0&&M(U),g&&U.deltaY<0&&g(U),E&&E(U),I&&U.deltaY<0!=At<0&&I(U),At=U.deltaY,pe[0]=pe[1]=pe[2]=0),(Z||Gt)&&(J&&J(U),Gt&&(m&&Gt===1&&m(U),y&&y(U),Gt=0),Z=!1),j&&!(j=!1)&&Lt&&Lt(U),G&&(et(U),G=!1),ee=0},ft=function(_t,rt,ct){vt[ct]+=_t,pe[ct]+=rt,U._vx.update(_t),U._vy.update(rt),c?ee||(ee=requestAnimationFrame(X)):X()},ot=function(_t,rt){pt&&!tt&&(U.axis=tt=Math.abs(_t)>Math.abs(rt)?"x":"y",j=!0),tt!=="y"&&(vt[2]+=_t,U._vx.update(_t,!0)),tt!=="x"&&(pe[2]+=rt,U._vy.update(rt,!0)),c?ee||(ee=requestAnimationFrame(X)):X()},Mt=function(_t){if(!C(_t,1)){_t=gl(_t,u);var rt=_t.clientX,ct=_t.clientY,mt=rt-U.x,st=ct-U.y,Rt=U.isDragging;U.x=rt,U.y=ct,(Rt||(mt||st)&&(Math.abs(U.startX-rt)>=s||Math.abs(U.startY-ct)>=s))&&(Gt||(Gt=Rt?2:1),Rt||(U.isDragging=!0),ot(mt,st))}},bt=U.onPress=function(lt){C(lt,1)||lt&&lt.button||(U.axis=tt=null,Ut.pause(),U.isPressed=!0,lt=gl(lt),at=At=0,U.startX=U.x=lt.clientX,U.startY=U.y=lt.clientY,U._vx.reset(),U._vy.reset(),Bn(H?a:Zt,Bi[1],Mt,St,!0),U.deltaX=U.deltaY=0,b&&b(U))},$=U.onRelease=function(lt){if(!C(lt,1)){On(H?a:Zt,Bi[1],Mt,!0);var _t=!isNaN(U.y-U.startY),rt=U.isDragging,ct=rt&&(Math.abs(U.x-U.startX)>3||Math.abs(U.y-U.startY)>3),mt=gl(lt);!ct&&_t&&(U._vx.reset(),U._vy.reset(),u&&wt&&mn.delayedCall(.08,function(){if(_l()-Vt>300&&!lt.defaultPrevented){if(lt.target.click)lt.target.click();else if(Zt.createEvent){var st=Zt.createEvent("MouseEvents");st.initMouseEvent("click",!0,!0,jn,1,mt.screenX,mt.screenY,mt.clientX,mt.clientY,!1,!1,!1,!1,0,null),lt.target.dispatchEvent(st)}}})),U.isDragging=U.isGesturing=U.isPressed=!1,f&&rt&&!H&&Ut.restart(!0),Gt&&X(),x&&rt&&x(U),v&&v(U,ct)}},it=function(_t){return _t.touches&&_t.touches.length>1&&(U.isGesturing=!0)&&k(_t,U.isDragging)},yt=function(){return(U.isGesturing=!1)||R(U)},Dt=function(_t){if(!C(_t)){var rt=Ot(),ct=Jt();ft((rt-te)*ut,(ct-O)*ut,1),te=rt,O=ct,f&&Ut.restart(!0)}},L=function(_t){if(!C(_t)){_t=gl(_t,u),et&&(G=!0);var rt=(_t.deltaMode===1?l:_t.deltaMode===2?jn.innerHeight:1)*p;ft(_t.deltaX*rt,_t.deltaY*rt,0),f&&!H&&Ut.restart(!0)}},nt=function(_t){if(!C(_t)){var rt=_t.clientX,ct=_t.clientY,mt=rt-U.x,st=ct-U.y;U.x=rt,U.y=ct,Z=!0,f&&Ut.restart(!0),(mt||st)&&ot(mt,st)}},dt=function(_t){U.event=_t,F(U)},gt=function(_t){U.event=_t,W(U)},Et=function(_t){return C(_t)||gl(_t,u)&&Y(U)};Ut=U._dc=mn.delayedCall(d||.25,T).pause(),U.deltaX=U.deltaY=0,U._vx=mh(0,50,!0),U._vy=mh(0,50,!0),U.scrollX=Ot,U.scrollY=Jt,U.isDragging=U.isGesturing=U.isPressed=!1,r0(this),U.enable=function(lt){return U.isEnabled||(Bn(Kt?Zt:a,"scroll",dp),o.indexOf("scroll")>=0&&Bn(Kt?Zt:a,"scroll",Dt,St,xt),o.indexOf("wheel")>=0&&Bn(a,"wheel",L,St,xt),(o.indexOf("touch")>=0&&n0||o.indexOf("pointer")>=0)&&(Bn(a,Bi[0],bt,St,xt),Bn(Zt,Bi[2],$),Bn(Zt,Bi[3],$),wt&&Bn(a,"click",Xt,!0,!0),Y&&Bn(a,"click",Et),k&&Bn(Zt,"gesturestart",it),R&&Bn(Zt,"gestureend",yt),F&&Bn(a,zs+"enter",dt),W&&Bn(a,zs+"leave",gt),J&&Bn(a,zs+"move",nt)),U.isEnabled=!0,U.isDragging=U.isGesturing=U.isPressed=Z=Gt=!1,U._vx.reset(),U._vy.reset(),te=Ot(),O=Jt(),lt&&lt.type&&bt(lt),ht&&ht(U)),U},U.disable=function(){U.isEnabled&&(qo.filter(function(lt){return lt!==U&&xl(lt.target)}).length||On(Kt?Zt:a,"scroll",dp),U.isPressed&&(U._vx.reset(),U._vy.reset(),On(H?a:Zt,Bi[1],Mt,!0)),On(Kt?Zt:a,"scroll",Dt,xt),On(a,"wheel",L,xt),On(a,Bi[0],bt,xt),On(Zt,Bi[2],$),On(Zt,Bi[3],$),On(a,"click",Xt,!0),On(a,"click",Et),On(Zt,"gesturestart",it),On(Zt,"gestureend",yt),On(a,zs+"enter",dt),On(a,zs+"leave",gt),On(a,zs+"move",nt),U.isEnabled=U.isPressed=U.isDragging=!1,Ct&&Ct(U))},U.kill=U.revert=function(){U.disable();var lt=qo.indexOf(U);lt>=0&&qo.splice(lt,1),br===U&&(br=0)},qo.push(U),H&&xl(a)&&(br=U),U.enable(_)},nw(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();qe.version="3.15.1";qe.create=function(r){return new qe(r)};qe.register=l0;qe.getAll=function(){return qo.slice()};qe.getById=function(r){return qo.filter(function(t){return t.vars.id===r})[0]};s0()&&mn.registerPlugin(qe);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Bt,Qo,ce,Se,pi,ye,Ep,Ih,Il,wl,yl,gh,En,Nh,yp,Gn,c0,u0,jo,A0,pp,E0,kn,Mp,C0,R0,is,Sp,Cp,ta,Rp,rs,bp,mp,_h=1,Cn=Date.now,gp=Cn(),wi=0,Ml=0,h0=function(t,e,n){var i=di(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},f0=function(t,e){return e&&(!di(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},ow=function r(){return Ml&&requestAnimationFrame(r)},d0=function(){return Nh=1},p0=function(){return Nh=0},rr=function(t){return t},Sl=function(t){return Math.round(t*1e5)/1e5||0},P0=function(){return typeof window<"u"},I0=function(){return Bt||P0()&&(Bt=window.gsap)&&Bt.registerPlugin&&Bt},Xs=function(t){return!!~Ep.indexOf(t)},L0=function(t){return(t==="Height"?Rp:ce["inner"+t])||pi["client"+t]||ye["client"+t]},D0=function(t){return wr(t,"getBoundingClientRect")||(Xs(t)?function(){return Ph.width=ce.innerWidth,Ph.height=Rp,Ph}:function(){return Ar(t)})},aw=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=wr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?L0(s):t["client"+s])||0}},lw=function(t,e){return!e||~zi.indexOf(t)?D0(t):function(){return Ph}},sr=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=wr(t,n))?o()-D0(t)()[s]:Xs(t)?(pi[n]||ye[n])-L0(i):t[n]-t["offset"+i])},xh=function(t,e){for(var n=0;n<jo.length;n+=3)(!e||~e.indexOf(jo[n+1]))&&t(jo[n],jo[n+1],jo[n+2])},di=function(t){return typeof t=="string"},Rn=function(t){return typeof t=="function"},bl=function(t){return typeof t=="number"},ks=function(t){return typeof t=="object"},vl=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Jo=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},$o=Math.abs,N0="left",U0="top",Pp="right",Ip="bottom",Vs="width",Hs="height",Al="Right",El="Left",Cl="Top",Rl="Bottom",Qe="padding",bi="margin",na="Width",Lp="Height",an="px",Ti=function(t){return ce.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},cw=function(t){var e=Ti(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},m0=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ar=function(t,e){var n=e&&Ti(t)[yp]!=="matrix(1, 0, 0, 1, 0, 0)"&&Bt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Lh=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},F0=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},uw=function(t){return function(e){return Bt.utils.snap(F0(t),e)}},Dp=function(t){var e=Bt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},hw=function(t){return function(e,n){return Dp(F0(t))(e,n.direction)}},vh=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},un=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},cn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},yh=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},g0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Mh={toggleActions:"play",anticipatePin:0},Dh={top:0,left:0,center:.5,bottom:1,right:1},Ah=function(t,e){if(di(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Dh?Dh[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Sh=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,d=s.indent,h=s.fontWeight,p=Se.createElement("div"),_=Xs(n)||wr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,x=_?ye:n.tagName==="IFRAME"?n.contentDocument.body:n,y=t.indexOf("start")!==-1,b=y?c:u,v="border-color:"+b+";font-size:"+f+";color:"+b+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(v+=(i===Ke?Pp:Ip)+":"+(o+parseFloat(d))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=v,p.innerText=e||e===0?t+"-"+e:t,x.children[0]?x.insertBefore(p,x.children[0]):x.appendChild(p),p._offset=p["offset"+i.op.d2],Eh(p,0,i,y),p},Eh=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+na]=1,s["border"+a+na]=0,s[n.p]=e+"px",Bt.set(t,s)},le=[],Tp={},Ll,_0=function(){return Cn()-wi>34&&(Ll||(Ll=requestAnimationFrame(Er)))},Ko=function(){(!kn||!kn.isPressed||kn.startX>ye.clientWidth)&&(se.cache++,kn?Ll||(Ll=requestAnimationFrame(Er)):Er(),wi||Ys("scrollStart"),wi=Cn())},_p=function(){R0=ce.innerWidth,C0=ce.innerHeight},Tl=function(t){se.cache++,(t===!0||!En&&!E0&&!Se.fullscreenElement&&!Se.webkitFullscreenElement&&(!Mp||R0!==ce.innerWidth||Math.abs(ce.innerHeight-C0)>ce.innerHeight*.25))&&Ih.restart(!0)},qs={},fw=[],O0=function r(){return cn(ne,"scrollEnd",r)||Gs(!0)},Ys=function(t){return qs[t]&&qs[t].map(function(e){return e()})||fw},fi=[],B0=function(t){for(var e=0;e<fi.length;e+=5)(!t||fi[e+4]&&fi[e+4].query===t)&&(fi[e].style.cssText=fi[e+1],fi[e].getBBox&&fi[e].setAttribute("transform",fi[e+2]||""),fi[e+3].uncache=1)},z0=function(){se.cache++,se.forEach(function(t){return Rn(t)&&(t.rec=t())})},Np=function(t,e){var n;for(Gn=0;Gn<le.length;Gn++)n=le[Gn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));rs=!0,e&&B0(e),e||Ys("revert")},k0=function(t,e){se.cache++,(e||!Vn)&&se.forEach(function(n){return Rn(n)&&n.cacheID++&&(n.rec=0)}),di(t)&&(Cp=t,ce.history.scrollRestoration!==t&&(ce.history.scrollRestoration=t))},Vn,Ws=0,x0,dw=function(){if(x0!==Ws){var t=x0=Ws;requestAnimationFrame(function(){return t===Ws&&Gs(!0)})}},G0=function(){ye.appendChild(ta),Rp=!kn&&ta.offsetHeight||ce.innerHeight,ye.removeChild(ta)},v0=function(t){return Il(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Gs=function(t,e){if(pi=Se.documentElement,ye=Se.body,Ep=[ce,Se,pi,ye],wi&&!t&&!rs){un(ne,"scrollEnd",O0);return}G0(),Vn=ne.isRefreshing=!0,rs||z0();var n=Ys("refreshInit");A0&&ne.sort(),e||Np(),se.forEach(function(i){Rn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),le.slice(0).forEach(function(i){return i.refresh()}),rs=!1,le.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),bp=1,v0(!0),le.forEach(function(i){var s=sr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),v0(!1),bp=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),se.forEach(function(i){Rn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),k0(Cp,1),Ih.pause(),Ws++,Vn=2,Er(2),le.forEach(function(i){return Rn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Vn=ne.isRefreshing=!1,Ys("refresh")},wp=0,Ch=1,Pl,Er=function(t){if(t===2||!Vn&&!rs){ne.isUpdating=!0,Pl&&Pl.update(0);var e=le.length,n=Cn(),i=n-gp>=50,s=e&&le[0].scroll();if(Ch=wp>s?-1:1,Vn||(wp=s),i&&(wi&&!Nh&&n-wi>200&&(wi=0,Ys("scrollEnd")),yl=gp,gp=n),Ch<0){for(Gn=e;Gn-- >0;)le[Gn]&&le[Gn].update(0,i);Ch=1}else for(Gn=0;Gn<e;Gn++)le[Gn]&&le[Gn].update(0,i);ne.isUpdating=!1}Ll=0},Ap=[N0,U0,Ip,Pp,bi+Rl,bi+Al,bi+Cl,bi+El,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Rh=Ap.concat([Vs,Hs,"boxSizing","max"+na,"max"+Lp,"position",bi,Qe,Qe+Cl,Qe+Al,Qe+Rl,Qe+El]),pw=function(t,e,n){ea(n);var i=t._gsap;if(i.spacerIsNative)ea(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},xp=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Ap.length,o=e.style,a=t.style,l;s--;)l=Ap[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Ip]=a[Pp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Vs]=Lh(t,An)+an,o[Hs]=Lh(t,Ke)+an,o[Qe]=a[bi]=a[U0]=a[N0]="0",ea(i),a[Vs]=a["max"+na]=n[Vs],a[Hs]=a["max"+Lp]=n[Hs],a[Qe]=n[Qe],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},mw=/([A-Z])/g,ea=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Bt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(mw,"-$1").toLowerCase())}},bh=function(t){for(var e=Rh.length,n=t.style,i=[],s=0;s<e;s++)i.push(Rh[s],n[Rh[s]]);return i.t=t,i},gw=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Ph={left:0,top:0},y0=function(t,e,n,i,s,o,a,l,c,u,f,d,h,p){Rn(t)&&(t=t(l)),di(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?Ah("0"+t.substr(3),n):0));var _=h?h.time():0,m,x,y;if(h&&h.seek(0),isNaN(t)||(t=+t),bl(t))h&&(t=Bt.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,t)),a&&Eh(a,n,i,!0);else{Rn(e)&&(e=e(l));var b=(t||"0").split(" "),v,A,S,g;y=zn(e,l)||ye,v=Ar(y)||{},(!v||!v.left&&!v.top)&&Ti(y).display==="none"&&(g=y.style.display,y.style.display="block",v=Ar(y),g?y.style.display=g:y.style.removeProperty("display")),A=Ah(b[0],v[i.d]),S=Ah(b[1]||"0",n),t=v[i.p]-c[i.p]-u+A+s-S,a&&Eh(a,S,i,n-S<20||a._isStart&&S>20),n-=n-S}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var M=t+n,P=o._isStart;m="scroll"+i.d2,Eh(o,M,i,P&&M>20||!P&&(f?Math.max(ye[m],pi[m]):o.parentNode[m])<=M+1),f&&(c=Ar(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+an))}return h&&y&&(m=Ar(y),h.seek(d),x=Ar(y),h._caScrollDist=m[i.p]-x[i.p],t=t/h._caScrollDist*d),h&&h.seek(_),h?t:Math.round(t)},_w=/(webkit|moz|length|cssText|inset)/i,M0=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===ye){t._stOrig=s.cssText,a=Ti(t);for(o in a)!+o&&!_w.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Bt.core.getCache(t).uncache=1,e.appendChild(t)}},V0=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},Th=function(t,e,n){var i={};i[e.p]="+="+n,Bt.set(t,i)},S0=function(t,e){var n=Tr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,f){var d=o.tween,h=l.onComplete,p={};c=c||n();var _=V0(n,c,function(){d.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){se.cache++,o.tween&&Er()},l.onComplete=function(){o.tween=0,h&&h.call(d)},d=o.tween=Bt.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},un(t,"wheel",n.wheelHandler),ne.isTouch&&un(t,"touchmove",n.wheelHandler),s},ne=(function(){function r(e,n){Qo||r.register(Bt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Sp(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ml){this.update=this.refresh=this.kill=rr;return}n=m0(di(n)||bl(n)||n.nodeType?{trigger:n}:n,Mh);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,d=s.trigger,h=s.pin,p=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,x=s.onScrubComplete,y=s.onSnapComplete,b=s.once,v=s.snap,A=s.pinReparent,S=s.pinSpacer,g=s.containerAnimation,M=s.fastScrollEnd,P=s.preventOverlaps,E=n.horizontal||n.containerAnimation&&n.horizontal!==!1?An:Ke,N=!f&&f!==0,D=zn(n.scroller||ce),I=Bt.core.getCache(D),F=Xs(D),W=("pinType"in n?n.pinType:wr(D,"pinType")||F&&"fixed")==="fixed",J=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],z=N&&n.toggleActions.split(" "),H="markers"in n?n.markers:Mh.markers,k=F?0:parseFloat(Ti(D)["border"+E.p2+na])||0,R=this,et=n.onRefreshInit&&function(){return n.onRefreshInit(R)},ht=aw(D,F,E),Ct=lw(D,F),Y=0,ut=0,xt=0,wt=Tr(D,E),pt,Lt,ee,Ut,Gt,Z,G,j,tt,U,at,At,St,Ot,Jt,te,O,oe,Kt,Zt,vt,pe,Vt,Xt,C,T,X,ft,ot,Mt,bt,$,it,yt,Dt,L,nt,dt,gt;if(R._startClamp=R._endClamp=!1,R._dir=E,m*=45,R.scroller=D,R.scroll=g?g.time.bind(g):wt,Ut=wt(),rs&&wt.rec==null&&(wt.rec=Ut),R.vars=n,i=i||n.animation,"refreshPriority"in n&&(A0=1,n.refreshPriority===-9999&&(Pl=R)),I.tweenScroll=I.tweenScroll||{top:S0(D,Ke),left:S0(D,An)},R.tweenTo=pt=I.tweenScroll[E.p],R.scrubDuration=function(ct){it=bl(ct)&&ct,it?$?$.duration(ct):$=Bt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:it,paused:!0,onComplete:function(){return x&&x(R)}}):($&&$.progress(1).kill(),$=0)},i&&(i.vars.lazy=!1,i._initted&&!R.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),R.animation=i.pause(),i.scrollTrigger=R,R.scrubDuration(f),Mt=0,l||(l=i.vars.id)),v&&((!ks(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in ye.style&&Bt.set(F?[ye,pi]:D,{scrollBehavior:"auto"}),se.forEach(function(ct){return Rn(ct)&&ct.target===(F?Se.scrollingElement||pi:D)&&(ct.smooth=!1)}),ee=Rn(v.snapTo)?v.snapTo:v.snapTo==="labels"?uw(i):v.snapTo==="labelsDirectional"?hw(i):v.directional!==!1?function(ct,mt){return Dp(v.snapTo)(ct,Cn()-ut<500?0:mt.direction)}:Bt.utils.snap(v.snapTo),yt=v.duration||{min:.1,max:2},yt=ks(yt)?wl(yt.min,yt.max):wl(yt,yt),Dt=Bt.delayedCall(v.delay||it/2||.1,function(){var ct=wt(),mt=Cn()-ut<500,st=pt.tween;if((mt||Math.abs(R.getVelocity())<10)&&!st&&!Nh&&Y!==ct){var Rt=(ct-Z)/Ot,ae=i&&!N?i.totalProgress():Rt,Qt=mt?0:(ae-bt)/(Cn()-yl)*1e3||0,De=Bt.utils.clamp(-Rt,1-Rt,$o(Qt/2)*Qt/.185),Ze=Rt+(v.inertia===!1?0:De),Ne,Te,xe=v,je=xe.onStart,we=xe.onInterrupt,gn=xe.onComplete;if(Ne=ee(Ze,R),bl(Ne)||(Ne=Ze),Te=Math.max(0,Math.round(Z+Ne*Ot)),ct<=G&&ct>=Z&&Te!==ct){if(st&&!st._initted&&st.data<=$o(Te-ct))return;v.inertia===!1&&(De=Ne-Rt),pt(Te,{duration:yt($o(Math.max($o(Ze-ae),$o(Ne-ae))*.185/Qt/.05||0)),ease:v.ease||"power3",data:$o(Te-ct),onInterrupt:function(){return Dt.restart(!0)&&we&&Jo(R,we)},onComplete:function(){R.update(),Y=wt(),i&&!N&&($?$.resetTo("totalProgress",Ne,i._tTime/i._tDur):i.progress(Ne)),Mt=bt=i&&!N?i.totalProgress():R.progress,y&&y(R),gn&&Jo(R,gn)}},ct,De*Ot,Te-ct-De*Ot),je&&Jo(R,je,pt.tween)}}else R.isActive&&Y!==ct&&Dt.restart(!0)}).pause()),l&&(Tp[l]=R),d=R.trigger=zn(d||h!==!0&&h),gt=d&&d._gsap&&d._gsap.stRevert,gt&&(gt=gt(R)),h=h===!0?d:zn(h),di(a)&&(a={targets:d,className:a}),h&&(p===!1||p===bi||(p=!p&&h.parentNode&&h.parentNode.style&&Ti(h.parentNode).display==="flex"?!1:Qe),R.pin=h,Lt=Bt.core.getCache(h),Lt.spacer?Jt=Lt.pinState:(S&&(S=zn(S),S&&!S.nodeType&&(S=S.current||S.nativeElement),Lt.spacerIsNative=!!S,S&&(Lt.spacerState=bh(S))),Lt.spacer=oe=S||Se.createElement("div"),oe.classList.add("pin-spacer"),l&&oe.classList.add("pin-spacer-"+l),Lt.pinState=Jt=bh(h)),n.force3D!==!1&&Bt.set(h,{force3D:!0}),R.spacer=oe=Lt.spacer,ot=Ti(h),Xt=ot[p+E.os2],Zt=Bt.getProperty(h),vt=Bt.quickSetter(h,E.a,an),xp(h,oe,ot),O=bh(h)),H){At=ks(H)?m0(H,g0):g0,U=Sh("scroller-start",l,D,E,At,0),at=Sh("scroller-end",l,D,E,At,0,U),Kt=U["offset"+E.op.d2];var Et=zn(wr(D,"content")||D);j=this.markerStart=Sh("start",l,Et,E,At,Kt,0,g),tt=this.markerEnd=Sh("end",l,Et,E,At,Kt,0,g),g&&(dt=Bt.quickSetter([j,tt],E.a,an)),!W&&!(zi.length&&wr(D,"fixedMarkers")===!0)&&(cw(F?ye:D),Bt.set([U,at],{force3D:!0}),T=Bt.quickSetter(U,E.a,an),ft=Bt.quickSetter(at,E.a,an))}if(g){var lt=g.vars.onUpdate,_t=g.vars.onUpdateParams;g.eventCallback("onUpdate",function(){R.update(0,0,1),lt&&lt.apply(g,_t||[])})}if(R.previous=function(){return le[le.indexOf(R)-1]},R.next=function(){return le[le.indexOf(R)+1]},R.revert=function(ct,mt){if(!mt)return R.kill(!0);var st=ct!==!1||!R.enabled,Rt=En;st!==R.isReverted&&(st&&(L=Math.max(wt(),R.scroll.rec||0),xt=R.progress,nt=i&&i.progress()),j&&[j,tt,U,at].forEach(function(ae){return ae.style.display=st?"none":"block"}),st&&(En=R,R.update(st)),h&&(!A||!R.isActive)&&(st?pw(h,oe,Jt):xp(h,oe,Ti(h),C)),st||R.update(st),En=Rt,R.isReverted=st)},R.refresh=function(ct,mt,st,Rt){if(!((En||!R.enabled)&&!mt)){if(h&&ct&&wi){un(r,"scrollEnd",O0);return}!Vn&&et&&et(R),En=R,pt.tween&&!st&&(pt.tween.kill(),pt.tween=0),$&&$.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(q){return q.vars.immediateRender&&q.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var ae=ht(),Qt=Ct(),De=g?g.duration():sr(D,E),Ze=Ot<=.01||!Ot,Ne=0,Te=Rt||0,xe=ks(st)?st.end:n.end,je=n.endTrigger||d,we=ks(st)?st.start:n.start||(n.start===0||!d?0:h?"0 0":"0 100%"),gn=R.pinnedContainer=n.pinnedContainer&&zn(n.pinnedContainer,R),ti=d&&Math.max(0,le.indexOf(R))||0,Ge=ti,Je,tn,ei,$s,en,Ve,mi,aa,Bl,Pr,w,B,Q;for(H&&ks(st)&&(B=Bt.getProperty(U,E.p),Q=Bt.getProperty(at,E.p));Ge-- >0;)Ve=le[Ge],Ve.end||Ve.refresh(0,1)||(En=R),mi=Ve.pin,mi&&(mi===d||mi===h||mi===gn)&&!Ve.isReverted&&(Pr||(Pr=[]),Pr.unshift(Ve),Ve.revert(!0,!0)),Ve!==le[Ge]&&(ti--,Ge--);for(Rn(we)&&(we=we(R)),we=h0(we,"start",R),Z=y0(we,d,ae,E,wt(),j,U,R,Qt,k,W,De,g,R._startClamp&&"_startClamp")||(h?-.001:0),Rn(xe)&&(xe=xe(R)),di(xe)&&!xe.indexOf("+=")&&(~xe.indexOf(" ")?xe=(di(we)?we.split(" ")[0]:"")+xe:(Ne=Ah(xe.substr(2),ae),xe=di(we)?we:(g?Bt.utils.mapRange(0,g.duration(),g.scrollTrigger.start,g.scrollTrigger.end,Z):Z)+Ne,je=d)),xe=h0(xe,"end",R),G=Math.max(Z,y0(xe||(je?"100% 0":De),je,ae,E,wt()+Ne,tt,at,R,Qt,k,W,De,g,R._endClamp&&"_endClamp"))||-.001,Ne=0,Ge=ti;Ge--;)Ve=le[Ge]||{},mi=Ve.pin,mi&&Ve.start-Ve._pinPush<=Z&&!g&&Ve.end>0&&(Je=Ve.end-(R._startClamp?Math.max(0,Ve.start):Ve.start),(mi===d&&Ve.start-Ve._pinPush<Z||mi===gn)&&isNaN(we)&&(Ne+=Je*(1-Ve.progress)),mi===h&&(Te+=Je));if(Z+=Ne,G+=Ne,R._startClamp&&(R._startClamp+=Ne),R._endClamp&&!Vn&&(R._endClamp=G||-.001,G=Math.min(G,sr(D,E))),Ot=G-Z||(Z-=.01)&&.001,Ze&&(xt=Bt.utils.clamp(0,1,Bt.utils.normalize(Z,G,L))),R._pinPush=Te,j&&Ne&&(Je={},Je[E.a]="+="+Ne,gn&&(Je[E.p]="-="+wt()),Bt.set([j,tt],Je)),h&&!(bp&&R.end>=sr(D,E)))Je=Ti(h),$s=E===Ke,ei=wt(),pe=parseFloat(Zt(E.a))+Te,!De&&G>1&&(w=(F?Se.scrollingElement||pi:D).style,w={style:w,value:w["overflow"+E.a.toUpperCase()]},F&&Ti(ye)["overflow"+E.a.toUpperCase()]!=="scroll"&&(w.style["overflow"+E.a.toUpperCase()]="scroll")),xp(h,oe,Je),O=bh(h),tn=Ar(h,!0),aa=W&&Tr(D,$s?An:Ke)(),p?(C=[p+E.os2,Ot+Te+an],C.t=oe,Ge=p===Qe?Lh(h,E)+Ot+Te:0,Ge&&(C.push(E.d,Ge+an),oe.style.flexBasis!=="auto"&&(oe.style.flexBasis=Ge+an)),ea(C),gn&&le.forEach(function(q){q.pin===gn&&q.vars.pinSpacing!==!1&&(q._subPinOffset=!0)}),W&&wt(L)):(Ge=Lh(h,E),Ge&&oe.style.flexBasis!=="auto"&&(oe.style.flexBasis=Ge+an)),W&&(en={top:tn.top+($s?ei-Z:aa)+an,left:tn.left+($s?aa:ei-Z)+an,boxSizing:"border-box",position:"fixed"},en[Vs]=en["max"+na]=Math.ceil(tn.width)+an,en[Hs]=en["max"+Lp]=Math.ceil(tn.height)+an,en[bi]=en[bi+Cl]=en[bi+Al]=en[bi+Rl]=en[bi+El]="0",en[Qe]=Je[Qe],en[Qe+Cl]=Je[Qe+Cl],en[Qe+Al]=Je[Qe+Al],en[Qe+Rl]=Je[Qe+Rl],en[Qe+El]=Je[Qe+El],te=gw(Jt,en,A),Vn&&wt(0)),i?(Bl=i._initted,pp(1),i.render(i.duration(),!0,!0),Vt=Zt(E.a)-pe+Ot+Te,X=Math.abs(Ot-Vt)>1,W&&X&&te.splice(te.length-2,2),i.render(0,!0,!0),Bl||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),pp(0)):Vt=Ot,w&&(w.value?w.style["overflow"+E.a.toUpperCase()]=w.value:w.style.removeProperty("overflow-"+E.a));else if(d&&wt()&&!g)for(tn=d.parentNode;tn&&tn!==ye;)tn._pinOffset&&(Z-=tn._pinOffset,G-=tn._pinOffset),tn=tn.parentNode;Pr&&Pr.forEach(function(q){return q.revert(!1,!0)}),R.start=Z,R.end=G,Ut=Gt=Vn?L:wt(),!g&&!Vn&&!rs&&(Ut<L&&wt(L),R.scroll.rec=0),R.revert(!1,!0),ut=Cn(),Dt&&(Y=-1,Dt.restart(!0)),En=0,i&&N&&(i._initted||nt)&&i.progress()!==nt&&i.progress(nt||0,!0).render(i.time(),!0,!0),(Ze||xt!==R.progress||g||_||i&&!i._initted)&&(i&&!N&&(i._initted||xt||i.vars.immediateRender!==!1)&&i.totalProgress(g&&Z<-.001&&!xt?Bt.utils.normalize(Z,G,0):xt,!0),R.progress=Ze||(Ut-Z)/Ot===xt?0:xt),h&&p&&(oe._pinOffset=Math.round(R.progress*Vt)),$&&$.invalidate(),isNaN(B)||(B-=Bt.getProperty(U,E.p),Q-=Bt.getProperty(at,E.p),Th(U,E,B),Th(j,E,B-(Rt||0)),Th(at,E,Q),Th(tt,E,Q-(Rt||0))),Ze&&!Vn&&R.update(),u&&!Vn&&!St&&(St=!0,u(R),St=!1)}},R.getVelocity=function(){return(wt()-Gt)/(Cn()-yl)*1e3||0},R.endAnimation=function(){vl(R.callbackAnimation),i&&($?$.progress(1):i.paused()?N||vl(i,R.direction<0,1):vl(i,i.reversed()))},R.labelToScroll=function(ct){return i&&i.labels&&(Z||R.refresh()||Z)+i.labels[ct]/i.duration()*Ot||0},R.getTrailing=function(ct){var mt=le.indexOf(R),st=R.direction>0?le.slice(0,mt).reverse():le.slice(mt+1);return(di(ct)?st.filter(function(Rt){return Rt.vars.preventOverlaps===ct}):st).filter(function(Rt){return R.direction>0?Rt.end<=Z:Rt.start>=G})},R.update=function(ct,mt,st){if(!(g&&!st&&!ct)){var Rt=Vn===!0?L:R.scroll(),ae=ct?0:(Rt-Z)/Ot,Qt=ae<0?0:ae>1?1:ae||0,De=R.progress,Ze,Ne,Te,xe,je,we,gn,ti;if(mt&&(Gt=Ut,Ut=g?wt():Rt,v&&(bt=Mt,Mt=i&&!N?i.totalProgress():Qt)),m&&h&&!En&&!_h&&wi&&(!Qt&&Z<Rt+(Rt-Gt)/(Cn()-yl)*m?Qt=1e-4:Qt===1&&G>Rt+(Rt-Gt)/(Cn()-yl)*m&&(Qt=.9999)),Qt!==De&&R.enabled){if(Ze=R.isActive=!!Qt&&Qt<1,Ne=!!De&&De<1,we=Ze!==Ne,je=we||!!Qt!=!!De,R.direction=Qt>De?1:-1,R.progress=Qt,je&&!En&&(Te=Qt&&!De?0:Qt===1?1:De===1?2:3,N&&(xe=!we&&z[Te+1]!=="none"&&z[Te+1]||z[Te],ti=i&&(xe==="complete"||xe==="reset"||xe in i))),P&&(we||ti)&&(ti||f||!i)&&(Rn(P)?P(R):R.getTrailing(P).forEach(function(ei){return ei.endAnimation()})),N||($&&!En&&!_h?($._dp._time-$._start!==$._time&&$.render($._dp._time-$._start),$.resetTo?$.resetTo("totalProgress",Qt,i._tTime/i._tDur):($.vars.totalProgress=Qt,$.invalidate().restart())):i&&i.totalProgress(Qt,!!(En&&(ut||ct)))),h){if(ct&&p&&(oe.style[p+E.os2]=Xt),!W)vt(Sl(pe+Vt*Qt));else if(je){if(gn=!ct&&Qt>De&&G+1>Rt&&Rt+1>=sr(D,E),A)if(!ct&&(Ze||gn)){var Ge=Ar(h,!0),Je=Rt-Z;M0(h,ye,Ge.top+(E===Ke?Je:0)+an,Ge.left+(E===Ke?0:Je)+an)}else M0(h,oe);ea(Ze||gn?te:O),X&&Qt<1&&Ze||vt(pe+(Qt===1&&!gn?Vt:0))}}v&&!pt.tween&&!En&&!_h&&Dt.restart(!0),a&&(we||b&&Qt&&(Qt<1||!mp))&&Il(a.targets).forEach(function(ei){return ei.classList[Ze||b?"add":"remove"](a.className)}),o&&!N&&!ct&&o(R),je&&!En?(N&&(ti&&(xe==="complete"?i.pause().totalProgress(1):xe==="reset"?i.restart(!0).pause():xe==="restart"?i.restart(!0):i[xe]()),o&&o(R)),(we||!mp)&&(c&&we&&Jo(R,c),J[Te]&&Jo(R,J[Te]),b&&(Qt===1?R.kill(!1,1):J[Te]=0),we||(Te=Qt===1?1:3,J[Te]&&Jo(R,J[Te]))),M&&!Ze&&Math.abs(R.getVelocity())>(bl(M)?M:2500)&&(vl(R.callbackAnimation),$?$.progress(1):vl(i,xe==="reverse"?1:!Qt,1))):N&&o&&!En&&o(R)}if(ft){var tn=g?Rt/g.duration()*(g._caScrollDist||0):Rt;T(tn+(U._isFlipped?1:0)),ft(tn)}dt&&dt(-Rt/g.duration()*(g._caScrollDist||0))}},R.enable=function(ct,mt){R.enabled||(R.enabled=!0,un(D,"resize",Tl),F||un(D,"scroll",Ko),et&&un(r,"refreshInit",et),ct!==!1&&(R.progress=xt=0,Ut=Gt=Y=wt()),mt!==!1&&R.refresh())},R.getTween=function(ct){return ct&&pt?pt.tween:$},R.setPositions=function(ct,mt,st,Rt){if(g){var ae=g.scrollTrigger,Qt=g.duration(),De=ae.end-ae.start;ct=ae.start+De*ct/Qt,mt=ae.start+De*mt/Qt}R.refresh(!1,!1,{start:f0(ct,st&&!!R._startClamp),end:f0(mt,st&&!!R._endClamp)},Rt),R.update()},R.adjustPinSpacing=function(ct){if(C&&ct){var mt=C.indexOf(E.d)+1;C[mt]=parseFloat(C[mt])+ct+an,C[1]=parseFloat(C[1])+ct+an,ea(C)}},R.disable=function(ct,mt){if(ct!==!1&&R.revert(!0,!0),R.enabled&&(R.enabled=R.isActive=!1,mt||$&&$.pause(),L=0,Lt&&(Lt.uncache=1),et&&cn(r,"refreshInit",et),Dt&&(Dt.pause(),pt.tween&&pt.tween.kill()&&(pt.tween=0)),!F)){for(var st=le.length;st--;)if(le[st].scroller===D&&le[st]!==R)return;cn(D,"resize",Tl),F||cn(D,"scroll",Ko)}},R.kill=function(ct,mt){R.disable(ct,mt),$&&!mt&&$.kill(),l&&delete Tp[l];var st=le.indexOf(R);st>=0&&le.splice(st,1),st===Gn&&Ch>0&&Gn--,st=0,le.forEach(function(Rt){return Rt.scroller===R.scroller&&(st=1)}),st||Vn||rs||(R.scroll.rec=0),i&&(i.scrollTrigger=null,ct&&i.revert({kill:!1}),mt||i.kill()),j&&[j,tt,U,at].forEach(function(Rt){return Rt.parentNode&&Rt.parentNode.removeChild(Rt)}),Pl===R&&(Pl=0),h&&(Lt&&(Lt.uncache=1),st=0,le.forEach(function(Rt){return Rt.pin===h&&st++}),st||(Lt.spacer=0)),n.onKill&&n.onKill(R)},le.push(R),R.enable(!1,!1),gt&&gt(R),i&&i.add&&!Ot){var rt=R.update;R.update=function(){R.update=rt,se.cache++,Z||G||R.refresh()},Bt.delayedCall(.01,R.update),Ot=.01,Z=G=0}else R.refresh();h&&dw()},r.register=function(n){return Qo||(Bt=n||I0(),P0()&&window.document&&r.enable(),Qo=Ml),Qo},r.defaults=function(n){if(n)for(var i in n)Mh[i]=n[i];return Mh},r.disable=function(n,i){Ml=0,le.forEach(function(o){return o[i?"kill":"disable"](n)}),cn(ce,"wheel",Ko),cn(Se,"scroll",Ko),clearInterval(gh),cn(Se,"touchcancel",rr),cn(ye,"touchstart",rr),vh(cn,Se,"pointerdown,touchstart,mousedown",d0),vh(cn,Se,"pointerup,touchend,mouseup",p0),Ih.kill(),xh(cn);for(var s=0;s<se.length;s+=3)yh(cn,se[s],se[s+1]),yh(cn,se[s],se[s+2])},r.enable=function(){if(ce=window,Se=document,pi=Se.documentElement,ye=Se.body,Bt){if(Il=Bt.utils.toArray,wl=Bt.utils.clamp,Sp=Bt.core.context||rr,pp=Bt.core.suppressOverwrites||rr,Cp=ce.history.scrollRestoration||"auto",wp=ce.pageYOffset||0,Bt.core.globals("ScrollTrigger",r),ye){Ml=1,ta=document.createElement("div"),ta.style.height="100vh",ta.style.position="absolute",G0(),ow(),qe.register(Bt),r.isTouch=qe.isTouch,is=qe.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Mp=qe.isTouch===1,un(ce,"wheel",Ko),Ep=[ce,Se,pi,ye],Bt.matchMedia?(r.matchMedia=function(u){var f=Bt.matchMedia(),d;for(d in u)f.add(d,u[d]);return f},Bt.addEventListener("matchMediaInit",function(){z0(),Np()}),Bt.addEventListener("matchMediaRevert",function(){return B0()}),Bt.addEventListener("matchMedia",function(){Gs(0,1),Ys("matchMedia")}),Bt.matchMedia().add("(orientation: portrait)",function(){return _p(),_p})):console.warn("Requires GSAP 3.11.0 or later"),_p(),un(Se,"scroll",Ko);var n=ye.hasAttribute("style"),i=ye.style,s=i.borderTopStyle,o=Bt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Ar(ye),Ke.m=Math.round(a.top+Ke.sc())||0,An.m=Math.round(a.left+An.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(ye.setAttribute("style",""),ye.removeAttribute("style")),gh=setInterval(_0,250),Bt.delayedCall(.5,function(){return _h=0}),un(Se,"touchcancel",rr),un(ye,"touchstart",rr),vh(un,Se,"pointerdown,touchstart,mousedown",d0),vh(un,Se,"pointerup,touchend,mouseup",p0),yp=Bt.utils.checkPrefix("transform"),Rh.push(yp),Qo=Cn(),Ih=Bt.delayedCall(.2,Gs).pause(),jo=[Se,"visibilitychange",function(){var u=ce.innerWidth,f=ce.innerHeight;Se.hidden?(c0=u,u0=f):(c0!==u||u0!==f)&&Tl()},Se,"DOMContentLoaded",Gs,ce,"load",Gs,ce,"resize",Tl],xh(un),le.forEach(function(u){return u.enable(0,1)}),l=0;l<se.length;l+=3)yh(cn,se[l],se[l+1]),yh(cn,se[l],se[l+2])}else if(Se){var c=function u(){r.enable(),Se.removeEventListener("DOMContentLoaded",u)};Se.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(mp=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(gh)||(gh=i)&&setInterval(_0,i),"ignoreMobileResize"in n&&(Mp=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(xh(cn)||xh(un,n.autoRefreshEvents||"none"),E0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=zn(n),o=se.indexOf(s),a=Xs(s);~o&&se.splice(o,a?6:2),i&&(a?zi.unshift(ce,i,ye,i,pi,i):zi.unshift(s,i))},r.clearMatchMedia=function(n){le.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(di(n)?zn(n):n).getBoundingClientRect(),a=o[s?Vs:Hs]*i||0;return s?o.right-a>0&&o.left+a<ce.innerWidth:o.bottom-a>0&&o.top+a<ce.innerHeight},r.positionInViewport=function(n,i,s){di(n)&&(n=zn(n));var o=n.getBoundingClientRect(),a=o[s?Vs:Hs],l=i==null?a/2:i in Dh?Dh[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ce.innerWidth:(o.top+l)/ce.innerHeight},r.killAll=function(n){if(le.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=qs.killAll||[];qs={},i.forEach(function(s){return s()})}},r})();ne.version="3.15.1";ne.saveStyles=function(r){return r?Il(r).forEach(function(t){if(t&&t.style){var e=fi.indexOf(t);e>=0&&fi.splice(e,5),fi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Bt.core.getCache(t),Sp())}}):fi};ne.revert=function(r,t){return Np(!r,t)};ne.create=function(r,t){return new ne(r,t)};ne.refresh=function(r){return r?Tl(!0):(Qo||ne.register())&&Gs(!0)};ne.update=function(r){return++se.cache&&Er(r===!0?2:0)};ne.clearScrollMemory=k0;ne.maxScroll=function(r,t){return sr(r,t?An:Ke)};ne.getScrollFunc=function(r,t){return Tr(zn(r),t?An:Ke)};ne.getById=function(r){return Tp[r]};ne.getAll=function(){return le.filter(function(r){return r.vars.id!=="ScrollSmoother"})};ne.isScrolling=function(){return!!wi};ne.snapDirectional=Dp;ne.addEventListener=function(r,t){var e=qs[r]||(qs[r]=[]);~e.indexOf(t)||e.push(t)};ne.removeEventListener=function(r,t){var e=qs[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ne.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var f=[],d=[],h=Bt.delayedCall(i,function(){u(f,d),f=[],d=[]}).pause();return function(p){f.length||h.restart(!0),f.push(p.trigger),d.push(p),s<=f.length&&h.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Rn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Rn(s)&&(s=s(),un(ne,"refresh",function(){return s=t.batchMax()})),Il(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(ne.create(c))}),e};var b0=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},vp=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(qe.isTouch?" pinch-zoom":""):"none",t===pi&&r(ye,e)},wh={auto:1,scroll:1},xw=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Bt.core.getCache(s),a=Cn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==ye&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(wh[(l=Ti(s)).overflowY]||wh[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Xs(s)&&(wh[(l=Ti(s)).overflowY]||wh[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},H0=function(t,e,n,i){return qe.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&xw,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&un(Se,qe.eventTypes[0],w0,!1,!0)},onDisable:function(){return cn(Se,qe.eventTypes[0],w0,!0)}})},vw=/(input|label|select|textarea)/i,T0,w0=function(t){var e=vw.test(t.target.tagName);(e||T0)&&(t._gsapAllow=!0,T0=e)},yw=function(t){ks(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=zn(t.target)||pi,u=Bt.core.globals().ScrollSmoother,f=u&&u.get(),d=is&&(t.content&&zn(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),h=Tr(c,Ke),p=Tr(c,An),_=1,m=(qe.isTouch&&ce.visualViewport?ce.visualViewport.scale*ce.visualViewport.width:ce.outerWidth)/ce.innerWidth,x=0,y=Rn(i)?function(){return i(a)}:function(){return i||2.8},b,v,A=H0(c,t.type,!0,s),S=function(){return v=!1},g=rr,M=rr,P=function(){l=sr(c,Ke),M=wl(is?1:0,l),n&&(g=wl(0,sr(c,An))),b=Ws},E=function(){d._gsap.y=Sl(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},N=function(){if(v){requestAnimationFrame(S);var H=Sl(a.deltaY/2),k=M(h.v-H);if(d&&k!==h.v+h.offset){h.offset=k-h.v;var R=Sl((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",d._gsap.y=R+"px",h.cacheID=se.cache,Er()}return!0}h.offset&&E(),v=!0},D,I,F,W,J=function(){P(),D.isActive()&&D.vars.scrollY>l&&(h()>l?D.progress(1)&&h(l):D.resetTo("scrollY",l))};return d&&Bt.set(d,{y:"+=0"}),t.ignoreCheck=function(z){return is&&z.type==="touchmove"&&N(z)||_>1.05&&z.type!=="touchstart"||a.isGesturing||z.touches&&z.touches.length>1},t.onPress=function(){v=!1;var z=_;_=Sl((ce.visualViewport&&ce.visualViewport.scale||1)/m),D.pause(),z!==_&&vp(c,_>1.01?!0:n?!1:"x"),I=p(),F=h(),P(),b=Ws},t.onRelease=t.onGestureStart=function(z,H){if(h.offset&&E(),!H)W.restart(!0);else{se.cache++;var k=y(),R,et;n&&(R=p(),et=R+k*.05*-z.velocityX/.227,k*=b0(p,R,et,sr(c,An)),D.vars.scrollX=g(et)),R=h(),et=R+k*.05*-z.velocityY/.227,k*=b0(h,R,et,sr(c,Ke)),D.vars.scrollY=M(et),D.invalidate().duration(k).play(.01),(is&&D.vars.scrollY>=l||R>=l-1)&&Bt.to({},{onUpdate:J,duration:k})}o&&o(z)},t.onWheel=function(){D._ts&&D.pause(),Cn()-x>1e3&&(b=0,x=Cn())},t.onChange=function(z,H,k,R,et){if(Ws!==b&&P(),H&&n&&p(g(R[2]===H?I+(z.startX-z.x):p()+H-R[1])),k){h.offset&&E();var ht=et[2]===k,Ct=ht?F+z.startY-z.y:h()+k-et[1],Y=M(Ct);ht&&Ct!==Y&&(F+=Y-Ct),h(Y)}(k||H)&&Er()},t.onEnable=function(){vp(c,n?!1:"x"),ne.addEventListener("refresh",J),un(ce,"resize",J),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=p.smooth=!1),A.enable()},t.onDisable=function(){vp(c,!0),cn(ce,"resize",J),ne.removeEventListener("refresh",J),A.kill()},t.lockAxis=t.lockAxis!==!1,a=new qe(t),a.iOS=is,is&&!h()&&h(1),is&&Bt.ticker.add(rr),W=a._dc,D=Bt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:V0(h,h(),function(){return D.pause()})},onUpdate:Er,onComplete:W.vars.onComplete}),a};ne.sort=function(r){if(Rn(r))return le.sort(r);var t=ce.pageYOffset||0;return ne.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ce.innerHeight}),le.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ne.observe=function(r){return new qe(r)};ne.normalizeScroll=function(r){if(typeof r>"u")return kn;if(r===!0&&kn)return kn.enable();if(r===!1){kn&&kn.kill(),kn=r;return}var t=r instanceof qe?r:yw(r);return kn&&kn.target===t.target&&kn.kill(),Xs(t.target)&&(kn=t),t};ne.core={_getVelocityProp:mh,_inputObserver:H0,_scrollers:se,_proxies:zi,bridge:{ss:function(){wi||Ys("scrollStart"),wi=Cn()},ref:function(){return En}}};I0()&&Bt.registerPlugin(ne);var Dl=new V;function Ai(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Dl.copy(t),Dl[n]=0,Dl.normalize();let c=.5*o/(o+a),u=1-Dl.angleTo(r)/l;return Math.sign(Dl[e])===1?u*c:a/(o+a)+c+c*(1-u)}var ia=class r extends Di{constructor(t=1,e=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,u=new V(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,p=f.length/6,_=new V,m=.5/o;for(let x=0,y=0;x<f.length;x+=3,y+=2)switch(l.fromArray(f,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[x+0]=u.x*Math.sign(l.x)+c.x*s,f[x+1]=u.y*Math.sign(l.y)+c.y*s,f[x+2]=u.z*Math.sign(l.z)+c.z*s,d[x+0]=c.x,d[x+1]=c.y,d[x+2]=c.z,Math.floor(x/p)){case 0:_.set(1,0,0),h[y+0]=Ai(_,c,"z","y",s,n),h[y+1]=1-Ai(_,c,"y","z",s,e);break;case 1:_.set(-1,0,0),h[y+0]=1-Ai(_,c,"z","y",s,n),h[y+1]=1-Ai(_,c,"y","z",s,e);break;case 2:_.set(0,1,0),h[y+0]=1-Ai(_,c,"x","z",s,t),h[y+1]=Ai(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),h[y+0]=1-Ai(_,c,"x","z",s,t),h[y+1]=1-Ai(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),h[y+0]=1-Ai(_,c,"x","y",s,t),h[y+1]=1-Ai(_,c,"y","x",s,e);break;case 5:_.set(0,0,-1),h[y+0]=Ai(_,c,"x","y",s,t),h[y+1]=1-Ai(_,c,"y","x",s,e);break}}static fromJSON(t){return new r(t.width,t.height,t.depth,t.segments,t.radius)}};function W0(r){let t=(Z,G=0,j=0,tt=0)=>{let U=new hn;return Z.add(U),U.position.set(G,j,tt),U},e=(Z,G=.36,j=.05)=>new zr({color:Z,roughness:G,metalness:j,side:Xn}),n=e(164189),i=e(17718),s=e(10785),o=e(16774358),a=e(9755579),l=e(13302377),c=e(16759865,.3,.35),u=e(12478480,.35,.36),f=e(13293266,.27,.58),d=e(1386528),h=(Z,G,j,tt=0,U=0,at=0)=>{let At=new Mn(G,j);return Z.add(At),At.position.set(tt,U,at),At.castShadow=At.receiveShadow=!0,At},p=(Z,G,j,tt,U,at,At,St,Ot=.04)=>h(Z,new ia(at,At,St,3,Ot),G,j,tt,U),_=(Z,G,j,tt,U,at,At)=>{let St=h(Z,new gs(at,at,At,56),G,j,tt,U);return St.rotation.x=Math.PI/2,St},m=(Z,G,j,tt,U,at,At)=>h(Z,new Ao(at,At,10,60),G,j,tt,U),x=(Z,G,j,tt)=>h(Z,new Oa(new _s(tt.map(U=>new V(...U))),Math.max(32,tt.length*2),j,10,!1),G);function y(Z,G,j,tt,U,at){return h(Z,new Ua(G,{depth:U,bevelEnabled:!0,bevelSegments:5,bevelSize:at,bevelThickness:at,curveSegments:28}),j,0,0,tt)}function b(Z,G,j,tt,U,at,At){let St=t(Z,G,j,tt);St.scale.setScalar(U);let Ot=h(St,new Ao(.4,.09,12,48,Math.PI*1.52),at);return Ot.rotation.z=.24*Math.PI,_(St,At,0,0,0,.12,.15),St}let v=t(r);p(v,i,0,0,-.27,3.94,4.86,.26,.13),p(v,n,0,.02,-.1,3.87,4.79,.17,.08);for(let Z=0;Z<3;Z++)p(v,[l,c,a][Z],1.78,1.47-Z*.79,.07,.68,.67,.12,.06);for(let Z=0;Z<5;Z++)p(v,Z%2?a:o,.04,0,Z*.048,3.52,4.46,.05,.025);let A=t(v,0,0,.25);p(A,o,.04,0,0,3.5,4.44,.06,.03),b(A,-.96,1.64,.054,.55,n,l),p(A,s,.06,1.72,.05,1.23,.113,.027),p(A,n,-.1,1.48,.05,.92,.052,.027);for(let Z=0;Z<8;Z++){let G=.99-.297*Z;p(A,Z===0?i:a,.13,G,.047,2.69,Z===0?.16:.017,.018),Z&&(p(A,s,-.94+Z%3*.078,G+.14,.052,.46+Z%3*.156,.052,.02),p(A,n,1.16,G+.14,.052,.41,.049,.018))}p(A,n,.13,-1.43,.05,2.69,.03,.02);for(let Z=0;Z<5;Z++){let G=-1.72+Z*.86;_(A,s,-1.48,G,.04,.105,.027),m(v,f,-1.75,G,.03,.425,.068).rotation.x=Math.PI/2}let S=t(v,1.56,-.22,.58);S.rotation.z=-.28,p(S,i,0,0,0,.22,3.4,.22,.1),p(S,c,0,1.26,0,.235,.11,.235),p(S,c,0,1.19,.145,.073,.97,.05),h(S,new Ea(.107,.4,20),c,0,-1.88,0).rotation.z=Math.PI,x(A,n,.023,[[-.8,-1.86,.07],[-.4,-1.62,.07],[-.67,-1.92,.07],[-.2,-1.71,.07],[-.18,-1.85,.07],[.41,-1.77,.07]]);let g=t(r),M=new xs([[.01,-1.94],[1.31,-1.93],[1.82,-1.55],[1.89,-.79],[1.69,-.04],[1.1,.69],[.58,1.31],[.63,1.59],[.97,2.22],[.82,2.28],[.44,1.64],[.01,1.36]].map(Z=>new Tt(...Z))),P=new Ni(1,1,96,76),E=P.attributes.position;for(let Z=0;Z<=76;Z++){let{x:G,y:j}=M.getPoint(Z/76);for(let tt=0;tt<=96;tt++){let U=tt*Math.PI/48,at=Math.sin(9*U+.55*j)+.42*Math.cos(6*U-j),At=G*(1+at*(.018+.059*Math.exp(-Math.pow((j-1.1)/.65,2))+.074*Math.max(j-1.5,0)));E.setXYZ(Z*97+tt,At*Math.cos(U),j+Math.max(j-1.63,0)*.19*at,At*.79*Math.sin(U))}}P.computeVertexNormals(),h(g,P,e(1613937,.68));for(let Z=0;Z<3;Z++){let G=m(g,c,0,1.27+Z*.12,0,.61,.082);G.rotation.x=Math.PI/2,G.scale.y=.84}for(let Z of[-1,1])x(g,c,.065,[[0,1.4,.55],[Z*.69,1.85,.69],[Z*.89,1.58,.73],[Z*.34,1.37,.68],[0,1.4,.58],[Z*.42,1.1,.82],[Z*.56,.49,1.04]]);_(g,c,0,1.42,.72,.17,.17),_(g,i,0,-.59,1.51,.81,.16),m(g,a,0,-.59,1.6,.76,.039),b(g,0,-.59,1.63,1,o,l);let N=[];for(let Z=0;Z<3;Z++){let G=t(g,[-1.74,1.43,2.07][Z],-1.97,[1.09,1.32,.51][Z]);N.push(G);for(let j=0;j<[4,7,3][Z];j++){let tt=t(G,.035*Math.sin(j*4),.076+j*.148,0);tt.rotation.x=-Math.PI/2,_(tt,c,0,0,0,.52,.134),m(tt,u,0,0,.052,.506,.016),j===[3,6,2][Z]&&(m(tt,u,0,0,.07,.42,.019),b(tt,0,0,.068,.52,u,u))}}let D=t(r),I=new mr;I.moveTo(0,2.24),I.quadraticCurveTo(.97,1.53,1.88,1.5),I.bezierCurveTo(1.85,-.63,1.66,-1.65,0,-2.46),I.bezierCurveTo(-1.66,-1.65,-1.85,-.63,-1.88,1.5),I.quadraticCurveTo(-.97,1.53,0,2.24),y(D,I,i,-.32,.5,.15),y(D,I,a,.15,.16,.084).scale.set(.96,.96,1),y(D,I,n,.3,.15,.058).scale.set(.84,.84,1);let F=new mr;F.moveTo(-1.02,.01);for(let[Z,G]of[[-.79,.24],[-.31,-.25],[.89,.96],[1.13,.72],[-.31,-.76]])F.lineTo(Z,G);F.closePath();let W=y(D,F,l,.52,.18,.053),J=t(r);function z(Z,G,j,tt,U,at){let At=t(J,Z,G,j);p(At,tt,0,0,0,2.85,1.83,.59,.28);let St=new mr;St.moveTo(.3*at,-.71),St.lineTo(.98*at,-1.28),St.lineTo(.91*at,-.68),St.closePath(),y(At,St,tt,-.15,.29,.075);for(let Ot=-1;Ot<2;Ot++)_(At,U,.55*Ot,0,.31,.155,.098);return At}z(.74,.7,-.36,a,i,1),z(-.41,-.47,.3,n,o,-1);let H=t(r),k=e(1279076,.23,.18),R=e(5552785,.27,.12),et=-1.48;p(H,s,0,et-.2,0,4.12,.33,3.53,.16),p(H,k,0,et+.035,0,4.26,.4,3.69,.19),p(H,i,0,et+.19,0,4.15,.14,3.57,.068);let ht=[[2.04,1.75,-1.26,0,.38,0],[2.03,1.74,-1.14,0,.4,0],[1.96,1.65,-1,-.02,.41,.04],[1.82,1.52,-.7,-.09,.43,.22],[1.65,1.38,-.28,-.14,.46,.46],[1.61,1.33,-.12,-.14,.45,.54],[1.56,1.28,-.035,-.14,.42,.54],[1.46,1.18,0,-.14,.38,.54]],Ct=[],Y=[],ut=52;for(let[Z,G,j,tt,U,at]of ht)for(let At=0;At<4;At++)for(let St=0;St<=12;St++){let Ot=(At+St/12)*Math.PI/2,Jt=(At===0||At===3?Z-U:U-Z)+U*Math.cos(Ot),te=(At<2?G-U:U-G)+U*Math.sin(Ot);Ct.push(Jt,j-te*at,te+tt)}for(let Z=0;Z<ht.length-1;Z++)for(let G=0;G<ut;G++){let j=Z*ut+G,tt=Z*ut+(G+1)%ut;Y.push(j,j+ut,tt,tt,j+ut,tt+ut)}let xt=(ht.length-1)*ut;for(let Z=1;Z<ut-1;Z++)Y.push(xt,xt+Z+1,xt+Z);let wt=new fn;wt.setAttribute("position",new Me(Ct,3)),wt.setIndex(Y),wt.computeVertexNormals(),h(H,wt,k);for(let Z of[-1,1]){p(H,k,Z*1.08,.7,-1.11,.52,1.03,.92,.18);for(let G of[-1,1])p(H,R,Z*1.08,1.23,-1.12+G*.34,.43,.57,.24,.105);p(H,s,Z*1.08,1.22,-1.11,.48,.09,.52,.04)}let pt=t(H,0,-.085,.18);pt.rotation.x=-Math.PI/2+Math.atan(.54),_(pt,i,0,0,.026,1.34,.25),m(pt,c,0,0,.148,1.26,.035),_(pt,s,0,0,.14,1.21,.065);let Lt=new mr;Lt.absarc(0,0,1.185,0,2*Math.PI,!1);for(let Z=0;Z<10;Z++){let G=Z*.553+.075,j=new vs;j.absarc(.92*Math.cos(G),.92*Math.sin(G),.185,0,2*Math.PI,!0),Lt.holes.push(j)}y(pt,Lt,o,.244,.088,.022),_(pt,c,0,0,.37,.61,.1),_(pt,i,0,0,.433,.56,.068),b(pt,0,0,.49,.78,o,l),p(pt,c,1,-.43,.425,.58,.13,.12,.045).rotation.z=-.42;let ee=t(H,0,1.25,-1.12);x(ee,R,.245,[[-1.78,-.06,0],[-1.51,.18,0],[-.97,.27,0],[0,.33,0],[.97,.27,0],[1.51,.18,0],[1.78,-.06,0]]);for(let Z of[-1,1]){let G=t(ee,1.82*Z,-.1,0);G.rotation.z=-.28*Z;let j=new Fa([[0,.46],[.26,.445],[.39,.39],[.467,.26],[.477,.04],[.51,-.12],[.59,-.25],[.61,-.32],[.585,-.36],[0,-.36]].map(tt=>new Tt(...tt)),56);h(G,j,R),m(G,c,0,-.29,0,.6,.036).rotation.x=Math.PI/2,h(G,new gs(.589,.53,.15,52),i,0,-.42,0),m(G,s,0,-.49,0,.472,.046).rotation.x=Math.PI/2}let Ut=new _s([[-2.25,1.14,-1.12],[-2.66,1.52,-.88],[-2.8,.62,-.2],[-2.61,-.83,.78],[-2.25,-1.5,1.72],[-1.66,-1.62,2.03],[-1.22,-1.54,1.77]].map(Z=>new V(...Z))),Gt=[];for(let Z=0;Z<=320;Z++){let G=Z/320,j=G*Math.PI*40,tt=Ut.getPoint(G),U=Ut.getTangent(G),at=new V(0,0,1).cross(U).normalize(),At=at.clone().cross(U),St=.117*Math.min(1,12*G,12*(1-G));tt.addScaledVector(at,St*Math.cos(j)).addScaledVector(At,St*Math.sin(j)),Gt.push(tt.toArray())}return x(H,s,.048,Gt),{list:[v,g,D,J,H],stacks:N,pen:S,check:W,receiver:ee,dial:pt}}var X0="data:image/webp;base64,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";function Y0(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new fn;l.morphTargetsRelative=a;let c=0;for(let u=0;u<r.length;++u){let f=r[u],d=0,h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,f=[];for(let d=0;d<r.length;++d){let h=r[d].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+u);u+=r[d].attributes.position.count}l.setIndex(f)}for(let u in s){let f=q0(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let _=0;_<o[u].length;++_)h.push(o[u][_][d]);let p=q0(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function q0(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Yn:u.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new xi(o,e,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,h=u.count;d<h;d++)for(let p=0;p<e;p++){let _=u.getComponent(d,p);a.setComponent(d+f,p,_)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}var Sw=new Float64Array(1),tR=new Int32Array(Sw.buffer);function Z0(r,t){let e=new hn;r.add(e);let n=(H,k=.42,R=0)=>new zr({color:H,roughness:k,metalness:R}),i=n(29519,.31,.17),s=n(9758),o=n(16775391),a=n(10476481),l=n(12778598),c=n(11977662,.26,.6),u=n(465170),f=n(1190947,.19,.28),d=new bo({color:13893513}),h=(H,k,R,et,ht,Ct)=>{let Y=new Mn(k,R);return Y.position.set(et,ht,Ct),H.add(Y),Y.castShadow=Y.receiveShadow=!0,Y},p={};function _(H,k,R,et,ht,Ct,Y,ut,xt){let wt=[ht,Ct,Y,ut].join();return h(H,p[wt]??=new ia(ht,Ct,Y,3,ut),xt,k,R,et)}_(e,0,0,-.19,3.46,4.72,.56,.24,s),_(e,0,0,.075,3.52,4.76,.55,.24,i),_(e,0,-.69,.35,3.18,3.05,.08,.04,s),_(e,0,1.48,.36,3.14,.92,.16,.08,u),_(e,0,1.48,.443,2.97,.76,.045,.02,f),_(e,0,2.14,.335,2.6,.15,.06,.025,u);for(let H=0;H<2;H++)_(e,(H?1:-1)*1.43,2.14,.355,.12,.12,.05,.02,c);let m=[[0,1,.96,0],[.5,.5,0,.92],[.5,-.5,0,.92],[0,-1,.96,0],[-.5,-.5,0,.92],[-.5,.5,0,.92],[0,0,.96,0]],x=["012345","12","01643","01623","5612","05623","056234","012","0123456","012356"],y={\u0413:[0,4,5].map(H=>m[H]),\u041E:[0,1,2,3,4,5].map(H=>m[H]),\u0414:[...[0,1,2,3,4,5].map(H=>m[H]),[-.7,-1.12,0,.33],[.7,-1.12,0,.33],[0,-1,1.39,0]],"+":[[0,0,1.34,0],[0,0,0,1.34]],"\u2212":[[0,0,1.34,0]],"\xD7":[[0,0,1.1,1.1],[0,0,1.1,-1.1]],"\xF7":[[0,0,1.4,0],[0,.64,.12,0],[0,-.64,.12,0]],"=":[[0,.32,1.36,0],[0,-.32,1.36,0]],".":[[0,-.85,.16,0]],C:[0,3,4,5].map(H=>m[H]),"%":[[0,0,1.2,1.8],[-.55,.7,.13,0],[.55,-.7,.13,0]],"\u2190":[[0,0,1.6,0],[-.5,.35,.6,.7],[-.5,-.35,.6,-.7]]};function b(H,k,R,et,ht,Ct,Y){let ut=[];[...k].forEach((wt,pt)=>{let Lt=y[wt]||[...x[+wt]].map(ee=>m[ee]);for(let[ee,Ut,Gt,Z]of Lt){let G=new Di((Math.hypot(Gt,Z)+.08)*Ct,.19*Ct,.009);G.rotateZ(Math.atan2(Z,Gt)),G.translate((ee+(pt-(k.length-1)/2)*1.62)*Ct,Ut*Ct,0),ut.push(G)}});let xt=h(H,Y0(ut),Y,R,et,ht);return xt.castShadow=!1,xt.receiveShadow=!1,xt}let v=["2011"].map(H=>{let k=b(e,H,1.29-(H.length-1)*.144,1.48,.472,.178,d);return k.visible=!1,k});b(e,"\u0413\u041E\u0414",-.91,1.48,.474,.128,d);let A=[];[..."C%\u2190\xF7789\xD7456\u2212123+0.0="].forEach((H,k)=>{if(k===18)return;let R=(k%4-1.5)*.768+(k===16?.384:k===17?.768:0),et=.45-Math.floor(k/4)*.574,ht=new hn;ht.position.set(R,et,.4),e.add(ht);let Ct=k===19||k===0?l:k%4===3||k<4?a:o;_(ht,0,0,0,k===16?1.45:.69,.51,.25,.091,Ct),b(ht,H,0,0,.129,.121,s),ht.userData.home=ht.position.clone(),A.push(ht)});let S=new za().load(X0,t);S.colorSpace=In;let g=new zr({map:S,side:Xn,roughness:1,emissive:3420969}),M=new hn;e.add(M),M.position.set(0,2.14,.36);let P=64,E=2.21,N=new Ni(E,1,1,P),D=h(M,N,g,0,0,0);D.frustumCulled=!1;let I=n(3427392),F=[],W=[];for(let H=0;H<17;H++){let k=new hn;if(M.add(k),F.push(k),H===0){for(let R of["2011"])W.push(b(k,R,0,0,0,.047,I));continue}if(H===1||H===12){_(k,0,0,0,1.85,.016,.003,.001,I);continue}for(let R=0;R<2;R++){let et=R?.22+H%3*.05:.53+H%5*.09,ht=h(k,new Di(et,.031,.005),I,R?.92-et/2:-.92+et/2,0,0);ht.castShadow=!1}}function J(H){let k=N.attributes.position,R=et=>[1.6*Math.sin(et/1.6),1.6*(1-Math.cos(et/1.6))+.32*et];for(let et=0;et<=P;et++){let[ht,Ct]=R(H*(1-et/P));k.setXYZ(2*et,-E/2,ht,Ct),k.setXYZ(2*et+1,E/2,ht,Ct)}k.needsUpdate=!0,N.computeVertexNormals(),F.forEach((et,ht)=>{let Ct=H-.16-ht*.136;if(et.visible=Ct>.04,!et.visible)return;let[Y,ut]=R(Ct),xt=Math.atan2(Math.sin(Ct/1.6)+.32,Math.cos(Ct/1.6));et.rotation.x=xt,et.position.set(0,Y-.009*Math.sin(xt),ut+.009*Math.cos(xt))})}let z=-1;return{root:e,keys:A,update(H){let{spread:k,tape:R,digit:et,press:ht}=H;W.forEach((Ct,Y)=>Ct.visible=Y===et),Math.abs(R-z)>.001&&(J(R),z=R),v.forEach((Ct,Y)=>Ct.visible=Y===et)}}}ir.registerPlugin(ne);var $0=document.querySelector("#stage"),Ul=[...document.querySelectorAll("section")],os=matchMedia("(prefers-reduced-motion: reduce)"),Zs=matchMedia("(max-width:940px)"),oa=new Hu({alpha:!0,antialias:!0,powerPreference:"low-power"});$0.append(oa.domElement);oa.shadowMap.enabled=!0;oa.shadowMap.type=Ss;var Js=new Sa,Fh=new Ms(-1,1,1,-1,.1,100);Fh.position.z=24;var as=new Co(16775406,2.35);as.position.set(-5,8,10);as.castShadow=!0;as.shadow.mapSize.set(1024,1024);Object.assign(as.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:32});as.shadow.normalBias=.018;var Oh=new Co(11927514,2.45);Oh.position.set(4,1,-4);Js.add(as,Oh,new Ga(16777215,11326133,1.59));var Bh=new hn;Js.add(Bh);Bh.add(as,as.target,Oh,Oh.target);var Up=!1;function Hp(){Up||(Up=!0,requestAnimationFrame(()=>{Up=!1,oa.render(Js,Fh)}))}var Cr=Z0(Js,Hp);document.body.classList.add("motion");var ra=new Mn(new Ni(6,1.05),new vi({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 p=v-.5;gl_FragColor=vec4(.01,.10,.06,.25*exp(-18.*dot(p,p)));}"}));Js.add(ra);var ki=W0(Js),Fp=[Cr.root,...ki.list],K0=[[.265,-.4,.31,-.23,.99],[.74,-.2,-.34,.14,.95],[.263,.19,.05,-.055,.99],[.74,-.1,-.34,.035,.96],[.135,-.07,.22,-.12,.31],[.742,.42,-.61,.015,.92]],Op=["#edf3e9","#063f33","#faf9f0","#103d31","#f3f5eb","#062f26"],bw=document.querySelector("#track"),Tw=document.querySelector("#number"),ww=document.querySelector(".team"),sa=[],Hn=0,Rr=0,or=1,Bp=0,Nl=[],Vp={x:0,y:0};function Aw(){Rr=innerWidth,Hn=innerHeight,oa.setPixelRatio(Math.min(devicePixelRatio,Zs.matches?1.45:1.55)),oa.setSize(Rr,Hn),or=Zs.matches?Math.min(Rr*.84,430)/6.65:Math.min(Rr*.46/5.8,Math.max(300,Hn-125)/6.45),Object.assign(Fh,{left:-Rr/2/or,right:Rr/2/or,top:Hn/2/or,bottom:-Hn/2/or}),Fh.updateProjectionMatrix(),sa=Ul.map(r=>r.offsetTop+r.offsetHeight/2),Nl=Ul.map((r,t)=>{let n=r.querySelector(t===4?".team":t===0?".copy>p":"h2").getBoundingClientRect(),i=r.querySelector(".copy").getBoundingClientRect();return{y:scrollY+n.top+n.height*(t===4?.84:.5),x:t===4?n.left+n.width*.18:i.right-i.width*(t===0?.222:.178),size:i.width*(t===0?.5:.367)/5.41}})}var ss=r=>Math.max(0,Math.min(1,r)),zh=r=>r*r*(3-2*r),Fl=new hn;Js.add(Fl);var Q0=Cr.keys.map((r,t)=>{let e=r.userData.home.clone();e.z=.446,r.position.copy(e);let n=r.clone();return Fl.add(n),{key:r,copy:n,home:e,pos:new V,start:new V,goal:new V,i:t}});function j0(){let r=ir.utils.random;Q0.forEach(t=>{t.delay=r(.01,.19),t.lift=r(.5,1.7),t.drift=r(-.65,.65),t.roll=r(-2.3,2.3),t.turn=r(-3,3),t.depth=r(1,2.8)})}j0();var zp=!1,kp=performance.now(),J0=scrollY,Uh=0,Gp=0;function Ew(r){if(!(r>.001&&r<.999&&!os.matches)){Fl.visible=!1,Cr.keys.forEach(e=>e.visible=!0),zp=!1;return}zp||(j0(),zp=!0),Cr.root.updateMatrixWorld(),ki.list[0].updateMatrixWorld(),Fl.visible=!0;for(let e of Q0){let{key:n,copy:i,home:s,i:o}=e,a=ss((r-e.delay)/(.87-e.delay)),l=zh(a),c=Math.sin(a*Math.PI);n.visible=a===0,i.visible=a>0&&a<1,i.visible&&(e.start.copy(s).applyMatrix4(Cr.root.matrixWorld),e.goal.set(s.x*.8,s.y*.78+.35,.28).applyMatrix4(ki.list[0].matrixWorld),e.pos.lerpVectors(e.start,e.goal,l),e.pos.x+=c*(s.x*.47+e.drift)*(Zs.matches?.24:1),e.pos.y+=c*(e.lift*.57+s.y*.19+Uh*.15)*(Zs.matches?.24:1),e.pos.z+=c*e.depth,i.position.copy(e.pos),i.rotation.set(Cr.root.rotation.x*(1-l)+e.turn*c,Cr.root.rotation.y+l*Math.PI*2,Cr.root.rotation.z+e.roll*c),i.scale.setScalar(K0[0][4]*(1-zh(ss((a-.43)/.57)))*(Zs.matches?Nl[0].size/or:1)))}}function kh(){let r=performance.now(),t=Math.min(.1,(r-kp)/1e3),e=(scrollY-J0)/Math.max(12,r-kp);J0=scrollY,kp=r,Uh=Ou.damp(Uh,Math.min(3,Math.abs(e)),9,t);let n=Zs.matches,i=scrollY+Hn/2,s=0;for(;s<4&&i>=sa[s+1];)s++;let o=ss((i-sa[s])/(sa[s+1]-sa[s])),a=os.matches?Math.round(o):zh(ss((o-.11)/.78));Bp=s+Math.round(o),n&&(Bp=Ul.findLastIndex(f=>f.offsetTop<=scrollY+Hn*.65));let l=Math.max(0,Bp),c=a;for(let f=0;f<Fp.length;f++){let d=Fp[f],[h,p,_,m,x]=K0[f],y=f-s-a,b=f===4,v=n?Hn/2+scrollY-Nl[f].y:b?-ww.offsetHeight*.36-18+scrollY+Hn/2-sa[f]:-35,A=n?1:1-zh(ss((Math.abs(y)-.06)/.72));d.visible=n?Math.abs(v)<Hn/2+or*3.55:A>.001;let S=n&&!os.matches?Math.max(-1,Math.min(1,(scrollY-Ul[f].offsetTop)/Hn)):0,g=n?f===3?0:-S*.11:y;if(!os.matches){let E=n?ss((Hn*.5-v)/Hn):Math.min(1,Math.abs(y)*1.7),N=n?ss((E-.87)/.13)*.36:E;f===1&&(ki.pen.rotation.z=-.28-N*1.55),f===2&&ki.stacks.forEach((D,I)=>{D.position.y=-1.97+Math.pow(N,1+I*.5)*(1.6+I*.45),D.rotation.z=N*(I-1)*.45}),f===5&&(ki.receiver.rotation.z=.42*N)}let M=n?Nl[f].size/or*(b?1.83:f===5?1.07:1):1,P=n?Nl[f].x-Rr/2:(h-.5)*Rr;d.position.set(P/or+(n||b?0:g*(f%2?-1:1)*1.68),v/or-(n?0:.16)+(n?0:Math.sin(y*Math.PI)*.16),0),d.rotation.set(p+Vp.y+g*.4,_+Vp.x+g*1.84,m+g*.41),d.scale.setScalar(x*M*Math.max(.001,A))}Ew(!n&&s===0?c:0);let u=Fp[l];if(Bh.position.copy(u.position),n&&(Bh.position.y=0),ra.position.copy(u.position),ra.position.z=-5,ra.position.y-=(l===2?2.5:3.04)*u.scale.x,ra.scale.copy(u.scale),ra.visible=!n&&u.visible&&l!==4,Cr.update({digit:0,tape:.85,press:0}),n)document.body.style.backgroundColor=Op[l];else{let f=os.matches?a:ss((o-.27)/.46);document.body.style.backgroundColor=ir.utils.interpolate(Op[s],Op[s+1],f)}Tw.textContent="0"+(l+1),bw.style.transform="scaleX("+scrollY/Math.max(1,document.documentElement.scrollHeight-Hn)+")",Hp(),Uh>.04&&Fl.visible&&!Gp&&(Gp=requestAnimationFrame(()=>{Gp=0,kh()}))}function Gh(){Aw(),kh()}Gh();ne.create({start:0,end:"max",onUpdate:kh,onRefresh:Gh});Ul.forEach((r,t)=>{let e=r.querySelectorAll(".copy,.team");os.matches||ir.matchMedia().add("(min-width:941px)",()=>{ir.timeline({scrollTrigger:{trigger:r,start:"top bottom",end:"bottom top",scrub:!0}}).fromTo(e,{opacity:0,y:70,clipPath:"inset(0 0 95% 0)"},{opacity:1,clipPath:"inset(0 0 0% 0)",y:0,duration:.34,ease:"power1.inOut"}).to(e,{opacity:1,duration:.32}).to(e,{opacity:0,y:-60,clipPath:"inset(90% 0 0 0)",duration:.34,ease:"power1.inOut"})})});os.matches||(ir.from($0,{opacity:0,duration:.65}),window.addEventListener("pointermove",r=>{r.pointerType!=="mouse"||Zs.matches||ir.to(Vp,{x:(r.clientX/Rr-.5)*.24,y:(r.clientY/Hn-.5)*.18,duration:.48,ease:"power2.out",overwrite:!0,onUpdate:kh})}));function Ol(r,t){os.matches||ir.to(r,{...t,overwrite:!0,duration:.5,ease:"back.out(1.45)",onUpdate:Hp})}document.querySelectorAll("[data-price]").forEach((r,t)=>r.addEventListener("click",()=>{ki.stacks.forEach((e,n)=>Ol(e.scale,{y:[[1,1,1],[.66,.64,.72],[.46,.34,.62],[.32,.26,.49]][t][n]}))}));document.querySelectorAll("#services details").forEach((r,t)=>r.addEventListener("toggle",()=>{r.open&&Ol(ki.pen.position,{x:[1.56,1.03,.62,.22][t],y:-.22-.08*t})}));document.querySelectorAll("#trust details").forEach(r=>r.addEventListener("toggle",()=>Ol(ki.check.position,{z:document.querySelector("#trust details[open]")?.85:.52})));document.querySelectorAll("#office a,#office button").forEach(r=>{r.addEventListener("pointerenter",()=>Ol(ki.receiver.position,{y:2.11})),r.addEventListener("pointerleave",()=>Ol(ki.receiver.position,{y:1.25}))});new ResizeObserver(()=>{Gh(),ne.refresh()}).observe(document.querySelector("main"));window.addEventListener("resize",Gh);document.fonts.ready.then(()=>ne.refresh());})();
