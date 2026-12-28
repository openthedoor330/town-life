(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xo="187",od=0,kl=1,ld=2,As=1,cd=2,Ss=3,Ti=0,Jt=1,nn=2,Ki=0,Rs=1,Gr=2,Ol=3,Bl=4,hd=5,Yi=100,ud=101,dd=102,fd=103,pd=104,md=200,gd=201,xd=202,_d=203,vh=204,Mh=205,vd=206,Md=207,yd=208,Sd=209,bd=210,wd=211,Ed=212,Td=213,Ad=214,Xa=0,qa=1,Ya=2,Is=3,Ka=4,Za=5,$a=6,Ja=7,Qr=0,Rd=1,Cd=2,Wn=0,yh=1,Sh=2,bh=3,qo=4,wh=5,Eh=6,Th=7,zl="attached",Pd="detached",Ah=300,ji=301,Ls=302,aa=303,oa=304,Ai=1e3,Tn=1001,Qa=1002,Bt=1003,Id=1004,er=1005,$t=1006,la=1007,Vn=1008,sn=1009,Rh=1010,Ch=1011,Ds=1012,Yo=1013,Pn=1014,dn=1015,In=1016,Ko=1017,Zo=1018,es=1020,Ph=35902,Ih=35899,Lh=1021,Dh=1022,fn=1023,li=1026,oi=1027,$o=1028,Jo=1029,Ri=1030,Qo=1031,jo=1033,Lr=33776,Dr=33777,Nr=33778,Ur=33779,ja=35840,eo=35841,to=35842,no=35843,io=36196,so=37492,ro=37496,ao=37488,oo=37489,Hr=37490,lo=37491,co=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,xo=37815,_o=37816,vo=37817,Mo=37818,yo=37819,So=37820,bo=37821,wo=36492,Eo=36494,To=36495,Ao=36283,Ro=36284,Vr=36285,Co=36286,Ld=3200,Ns=0,Dd=1,ai="",Et="srgb",Wr="srgb-linear",Xr="linear",at="srgb",ca=7680,Nd=519,Ud=512,Fd=513,kd=514,Nh=515,Od=516,Bd=517,Uh=518,Fh=519,zd=35044,Gl="300 es",vn=2e3,Us=2001;function Gd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){const i=qr("canvas");return i.style.display="block",i}const Hl={};function Vl(...i){const e="THREE."+i.shift();console.log(e,...i)}function kh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=kh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=kh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fr(...i){const e=i.join(" ");e in Hl||(Hl[e]=!0,Oe(...i))}function Vd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Wd={[Xa]:Xa,[Ya]:$a,[Ka]:Ka,[Is]:Za,[qa]:qa,[$a]:Ya,[Ja]:Ja,[Za]:Is};class Pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ha=Math.PI/180,Po=180/Math.PI;function os(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Xd(i,e){return(i%e+e)%e}function ua(i,e,t){return(1-t)*i+t*e}function qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function el(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(i,e){if(e.constructor===Float32Array)return i;const t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kd(i,e){if(e.constructor===Float32Array)return i;const t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}class Je{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ln{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==f||u!==g){let m=l*d+c*f+u*g+h*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){const S=Math.acos(m),w=Math.sin(S);p=Math.sin(p*S)/w,o=Math.sin(o*S)/w,l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+_*o}else{l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+_*o;const S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return da.copy(this).projectOnVector(e),this.sub(da)}reflect(e){return this.sub(da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const da=new z,Wl=new Ln;class Ve{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],w=s[4],v=s[7],A=s[2],E=s[5],x=s[8];return r[0]=a*_+o*S+l*A,r[3]=a*m+o*w+l*E,r[6]=a*p+o*v+l*x,r[1]=c*_+u*S+h*A,r[4]=c*m+u*w+h*E,r[7]=c*p+u*v+h*x,r[2]=d*_+f*S+g*A,r[5]=d*m+f*w+g*E,r[8]=d*p+f*v+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fa.makeScale(e,t)),this}rotate(e){return Fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fa.makeRotation(-e)),this}translate(e,t){return Fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new Ve,Xl=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){const i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:e,whitePoint:n,transfer:Xr,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}const Qe=Zd();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Li;class $d{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Li===void 0&&(Li=qr("canvas")),Li.width=e.width,Li.height=e.height;const s=Li.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jd=0;class tl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pa(s[a].image)):r.push(pa(s[a]))}else r=pa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$d.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}let Qd=0;const ma=new z;class zt extends Pi{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=Tn,s=Tn,r=$t,a=Vn,o=fn,l=sn,c=zt.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=os(),this.name="",this.source=new tl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ma).x}get height(){return this.source.getSize(ma).y}get depth(){return this.source.getSize(ma).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ai:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ai:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Ah;zt.DEFAULT_ANISOTROPY=1;class ut{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,v=(f+1)/2,A=(p+1)/2,E=(u+d)/4,x=(h+_)/4,b=(g+m)/4;return w>v&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=x/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-_)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jd extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new tl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends jd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nl extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ef extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class We{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,m)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tf,e,nf)}lookAt(e,t,n){const s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Qn.crossVectors(n,en),Qn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Qn.crossVectors(n,en)),Qn.normalize(),tr.crossVectors(en,Qn),s[0]=Qn.x,s[4]=tr.x,s[8]=en.x,s[1]=Qn.y,s[5]=tr.y,s[9]=en.y,s[2]=Qn.z,s[6]=tr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],w=n[7],v=n[11],A=n[15],E=s[0],x=s[4],b=s[8],I=s[12],R=s[1],D=s[5],U=s[9],V=s[13],C=s[2],q=s[6],Y=s[10],X=s[14],ie=s[3],P=s[7],k=s[11],B=s[15];return r[0]=a*E+o*R+l*C+c*ie,r[4]=a*x+o*D+l*q+c*P,r[8]=a*b+o*U+l*Y+c*k,r[12]=a*I+o*V+l*X+c*B,r[1]=u*E+h*R+d*C+f*ie,r[5]=u*x+h*D+d*q+f*P,r[9]=u*b+h*U+d*Y+f*k,r[13]=u*I+h*V+d*X+f*B,r[2]=g*E+_*R+m*C+p*ie,r[6]=g*x+_*D+m*q+p*P,r[10]=g*b+_*U+m*Y+p*k,r[14]=g*I+_*V+m*X+p*B,r[3]=S*E+w*R+v*C+A*ie,r[7]=S*x+w*D+v*q+A*P,r[11]=S*b+w*U+v*Y+A*k,r[15]=S*I+w*V+v*X+A*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],S=l*f-c*d,w=o*f-c*h,v=o*d-l*h,A=a*f-c*u,E=a*d-l*u,x=a*h-o*u;return t*(_*S-m*w+p*v)-n*(g*S-m*A+p*E)+s*(g*w-_*A+p*x)-r*(g*v-_*E+m*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=t*o-n*a,w=t*l-s*a,v=t*c-r*a,A=n*l-s*o,E=n*c-r*o,x=s*c-r*l,b=u*_-h*g,I=u*m-d*g,R=u*p-f*g,D=h*m-d*_,U=h*p-f*_,V=d*p-f*m,C=S*V-w*U+v*D+A*R-E*I+x*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/C;return e[0]=(o*V-l*U+c*D)*q,e[1]=(s*U-n*V-r*D)*q,e[2]=(_*x-m*E+p*A)*q,e[3]=(d*E-h*x-f*A)*q,e[4]=(l*R-a*V-c*I)*q,e[5]=(t*V-s*R+r*I)*q,e[6]=(m*v-g*x-p*w)*q,e[7]=(u*x-d*v+f*w)*q,e[8]=(a*U-o*R+c*b)*q,e[9]=(n*R-t*U-r*b)*q,e[10]=(g*E-_*v+p*S)*q,e[11]=(h*v-u*E-f*S)*q,e[12]=(o*I-a*D-l*b)*q,e[13]=(t*D-n*I+s*b)*q,e[14]=(_*w-g*A-m*S)*q,e[15]=(u*A-h*w+d*S)*q,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,_=a*u,m=a*h,p=o*h,S=l*c,w=l*u,v=l*h,A=n.x,E=n.y,x=n.z;return s[0]=(1-(_+p))*A,s[1]=(f+v)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+p))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(g+w)*x,s[9]=(m-S)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Di.set(s[0],s[1],s[2]).length();const o=Di.set(s[4],s[5],s[6]).length(),l=Di.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mn.copy(this);const c=1/a,u=1/o,h=1/l;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,t.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=vn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===vn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Us)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===vn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Us)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Di=new z,mn=new We,tf=new z(0,0,0),nf=new z(1,1,1),Qn=new z,tr=new z,en=new z,Yl=new We,Kl=new Ln;class yn{constructor(e=0,t=0,n=0,s=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kl.setFromEuler(this),this.setFromQuaternion(Kl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Oh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sf=0;const Zl=new z,Ni=new Ln,Fn=new We,nr=new z,us=new z,rf=new z,af=new Ln,$l=new z(1,0,0),Jl=new z(0,1,0),Ql=new z(0,0,1),jl={type:"added"},of={type:"removed"},Ui={type:"childadded",child:null},ga={type:"childremoved",child:null};class Tt extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new z,t=new yn,n=new Ln,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Ve}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis($l,e)}rotateY(e){return this.rotateOnAxis(Jl,e)}rotateZ(e){return this.rotateOnAxis(Ql,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($l,e)}translateY(e){return this.translateOnAxis(Jl,e)}translateZ(e){return this.translateOnAxis(Ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nr.copy(e):nr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(us,nr,this.up):Fn.lookAt(nr,us,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Fn),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(of),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new z(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rn extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lf={type:"move"};class xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function _a(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Xd(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_a(a,r,e+1/3),this.g=_a(a,r,e),this.b=_a(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){const n=Bh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Qe.workingToColorSpace(Wt.copy(this),e),Math.round(je(Wt.r*255,0,255))*65536+Math.round(je(Wt.g*255,0,255))*256+Math.round(je(Wt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Wt.copy(this),t);const n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Et){Qe.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,s=Wt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(ir);const n=ua(jn.h,ir.h,t),s=ua(jn.s,ir.s,t),r=ua(jn.l,ir.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new Ue;Ue.NAMES=Bh;class il{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new il(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class cf extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const gn=new z,kn=new z,va=new z,On=new z,Fi=new z,ki=new z,ec=new z,Ma=new z,ya=new z,Sa=new z,ba=new ut,wa=new ut,Ea=new ut;class _n{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gn.subVectors(e,t),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gn.subVectors(s,t),kn.subVectors(n,t),va.subVectors(e,t);const a=gn.dot(gn),o=gn.dot(kn),l=gn.dot(va),c=kn.dot(kn),u=kn.dot(va),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ba.setScalar(0),wa.setScalar(0),Ea.setScalar(0),ba.fromBufferAttribute(e,t),wa.fromBufferAttribute(e,n),Ea.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ba,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(Ea,r.z),a}static isFrontFacing(e,t,n,s){return gn.subVectors(n,t),kn.subVectors(e,t),gn.cross(kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),gn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return _n.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return _n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Fi.subVectors(s,n),ki.subVectors(r,n),Ma.subVectors(e,n);const l=Fi.dot(Ma),c=ki.dot(Ma);if(l<=0&&c<=0)return t.copy(n);ya.subVectors(e,s);const u=Fi.dot(ya),h=ki.dot(ya);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Fi,a);Sa.subVectors(e,r);const f=Fi.dot(Sa),g=ki.dot(Sa);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ki,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return ec.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(ec,o);const p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Fi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ui{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),rr.subVectors(this.max,ds),Oi.subVectors(e.a,ds),Bi.subVectors(e.b,ds),zi.subVectors(e.c,ds),ei.subVectors(Bi,Oi),ti.subVectors(zi,Bi),xi.subVectors(Oi,zi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-xi.z,xi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,xi.z,0,-xi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-xi.y,xi.x,0];return!Ta(t,Oi,Bi,zi,rr)||(t=[1,0,0,0,1,0,0,0,1],!Ta(t,Oi,Bi,zi,rr))?!1:(ar.crossVectors(ei,ti),t=[ar.x,ar.y,ar.z],Ta(t,Oi,Bi,zi,rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bn=[new z,new z,new z,new z,new z,new z,new z,new z],xn=new z,sr=new ui,Oi=new z,Bi=new z,zi=new z,ei=new z,ti=new z,xi=new z,ds=new z,rr=new z,ar=new z,_i=new z;function Ta(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);const o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),u=n.dot(_i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const yt=new z,or=new Je;let hf=0;class vt extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zd,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?el(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXY(t,or.x,or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kd(e,this.array)}}class zh extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gh extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class tt extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const uf=new ui,fs=new z,Aa=new z;class di{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):uf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Aa)),this.expandByPoint(fs.copy(e.center).sub(Aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let df=0;const hn=new We,Ra=new Tt,Gi=new z,tn=new ui,ps=new ui,Nt=new z;class At extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gd(e)?Gh:zh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Ra.lookAt(e),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(tn.min,ps.min),tn.expandByPoint(Nt),Nt.addVectors(tn.max,ps.max),tn.expandByPoint(Nt)):(tn.expandByPoint(ps.min),tn.expandByPoint(ps.max))}tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Nt.fromBufferAttribute(o,c),l&&(Gi.fromBufferAttribute(e,c),Nt.add(Gi)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new z,l[I]=new z;const u=new z,h=new z,d=new z,f=new Je,g=new Je,_=new Je,m=new z,p=new z;function S(I,R,D){c[I]=c[R]=c[D]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),h.sub(u),d.sub(u),g.sub(f),_.sub(f);const U=1/(g.x*_.y-_.x*g.y);isFinite(U)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(U),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(U),o[I].add(m),o[R].add(m),o[D].add(m),l[I].add(p),l[R].add(p),l[D].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,R=w.length;I<R;++I){const D=w[I],U=D.start,V=D.count;for(let C=U,q=U+V;C<q;C+=3)S(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const v=new z,A=new z,E=new z,x=new z;function b(I){E.fromBufferAttribute(s,I),x.copy(E);const R=o[I];v.copy(R),v.sub(E.multiplyScalar(E.dot(R))).normalize(),A.crossVectors(x,R);const U=A.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,U)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new vt(d,u,h)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ca=new z,ff=new z,pf=new Ve;class si{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ca.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ca),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||pf.getNormalMatrix(e),s=this.coplanarPoint(Ca).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let mf=0;class fi extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Rs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=Mh,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zn=new z,Pa=new z,lr=new z,cr=new z;class sl{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pa.copy(e).add(t).multiplyScalar(.5),lr.copy(t).sub(e).normalize(),cr.copy(this.origin).sub(Pa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(lr),o=cr.dot(this.direction),l=-cr.dot(lr),c=cr.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Pa).addScaledVector(lr,d),f}intersectSphere(e,t){if(e.radius<0)return null;zn.subVectors(e.center,this.origin);const n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=n.x-a.x,S=n.y-a.y,w=n.z-a.z,v=Math.abs(l),A=Math.abs(c),E=Math.abs(u);let x,b,I,R,D,U,V,C,q,Y,X,ie;if(v>=A&&v>=E?(I=l,U=h,q=g,ie=p,l>=0?(x=c,b=u,R=d,D=f,V=_,C=m,Y=S,X=w):(x=u,b=c,R=f,D=d,V=m,C=_,Y=w,X=S)):A>=E?(I=c,U=d,q=_,ie=S,c>=0?(x=u,b=l,R=f,D=h,V=m,C=g,Y=w,X=p):(x=l,b=u,R=h,D=f,V=g,C=m,Y=p,X=w)):(I=u,U=f,q=m,ie=w,u>=0?(x=l,b=c,R=h,D=d,V=g,C=_,Y=p,X=S):(x=c,b=l,R=d,D=h,V=_,C=g,Y=S,X=p)),I===0)return null;const P=x/I,k=b/I,B=1/I,te=R-P*U,se=D-k*U,O=V-P*q,Z=C-k*q,re=Y-P*ie,oe=X-k*ie,ne=re*Z-oe*O,ye=te*oe-se*re,ke=O*se-Z*te;if(s){if(ne<0||ye<0||ke<0)return null}else if((ne<0||ye<0||ke<0)&&(ne>0||ye>0||ke>0))return null;const be=ne+ye+ke;if(be===0)return null;const De=B*(ne*U+ye*q+ke*ie);return(be>0?De<0:De>0)?null:this.at(De/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fs extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tc=new We,vi=new sl,hr=new di,nc=new z,ur=new z,dr=new z,fr=new z,Ia=new z,pr=new z,ic=new z,mr=new z;class dt extends Tt{constructor(e=new At,t=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Ia.fromBufferAttribute(h,e),a?pr.addScaledVector(Ia,u):pr.addScaledVector(Ia.sub(t),u))}t.add(pr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),vi.copy(e.ray).recast(e.near),!(hr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(hr,nc)===null||vi.origin.distanceToSquared(nc)>(e.far-e.near)**2))&&(tc.copy(r).invert(),vi.copy(e.ray).applyMatrix4(tc),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,A=w;v<A;v+=3){const E=o.getX(v),x=o.getX(v+1),b=o.getX(v+2);s=gr(this,p,e,n,c,u,h,E,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=o.getX(m),w=o.getX(m+1),v=o.getX(m+2);s=gr(this,a,e,n,c,u,h,S,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,A=w;v<A;v+=3){const E=v,x=v+1,b=v+2;s=gr(this,p,e,n,c,u,h,E,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=m,w=m+1,v=m+2;s=gr(this,a,e,n,c,u,h,S,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function gf(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(mr);return c<t.near||c>t.far?null:{distance:c,point:mr.clone(),object:i}}function gr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ur),i.getVertexPosition(l,dr),i.getVertexPosition(c,fr);const u=gf(i,e,t,n,ur,dr,fr,ic);if(u){const h=new z;_n.getBarycoord(ic,ur,dr,fr,h),s&&(u.uv=_n.getInterpolatedAttribute(s,o,l,c,h,new Je)),r&&(u.uv1=_n.getInterpolatedAttribute(r,o,l,c,h,new Je)),a&&(u.normal=_n.getInterpolatedAttribute(a,o,l,c,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new z,materialIndex:0};_n.getNormal(ur,dr,fr,d.normal),u.face=d,u.barycoord=h}return u}const ms=new ut,sc=new ut,rc=new ut,xf=new ut,ac=new We,xr=new z,La=new di,oc=new We,Da=new sl;class _f extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zl,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xr),this.boundingBox.expandByPoint(xr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xr),this.boundingSphere.expandByPoint(xr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(s),e.ray.intersectsSphere(La)!==!1&&(oc.copy(s).invert(),Da.copy(e.ray).applyMatrix4(oc),!(this.boundingBox!==null&&Da.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Da)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;sc.fromBufferAttribute(s.attributes.skinIndex,e),rc.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ms.copy(t),t.set(0,0,0,0)):(ms.set(t.x,t.y,t.z,1),t.set(0,0,0)),ms.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=rc.getComponent(r);if(a!==0){const o=sc.getComponent(r);ac.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(xf.copy(ms).applyMatrix4(ac),a)}}return t.isVector4&&(t.w=ms.w),t.applyMatrix4(this.bindMatrixInverse)}}class Hh extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class rl extends zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Bt,u=Bt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const lc=new We,vf=new We;class al{constructor(e=[],t=[]){this.uuid=os(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:vf;lc.multiplyMatrices(o,t[r]),lc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new al(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new rl(t,e,e,fn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Oe("Skeleton: No bone found with UUID:",r),a=new Hh),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class cc extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hi=new We,hc=new We,_r=[],uc=new ui,Mf=new We,gs=new dt,xs=new di;class kr extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),uc.copy(e.boundingBox).applyMatrix4(Hi),this.boundingBox.union(uc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),xs.copy(e.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),e.ray.intersectsSphere(xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hi),hc.multiplyMatrices(n,Hi),gs.matrixWorld=hc,gs.raycast(e,_r);for(let a=0,o=_r.length;a<o;a++){const l=_r[a];l.instanceId=r,l.object=this,t.push(l)}_r.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rl(new Float32Array(s*this.count),s,this.count,$o,dn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mi=new di,yf=new Je(.5,.5),vr=new z;class ks{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],w=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,p-g,A-S).normalize(),s[1].setComponents(c+a,f+u,p+g,A+S).normalize(),s[2].setComponents(c+o,f+h,p+_,A+w).normalize(),s[3].setComponents(c-o,f-h,p-_,A-w).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,A-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-v).normalize(),t===vn)s[5].setComponents(c+l,f+d,p+m,A+v).normalize();else if(t===Us)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=yf.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(vr.x=s.normal.x>0?e.max.x:e.min.x,vr.y=s.normal.y>0?e.max.y:e.min.y,vr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const dc=new We;class ol{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];dc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ks),n[s].setFromProjectionMatrix(dc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ks),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new ol().copy(this)}}class ll extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fc=new We,Io=new sl,Mr=new di,yr=new z;class Vh extends Tt{constructor(e=new At,t=new ll){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(s),Mr.radius+=r,e.ray.intersectsSphere(Mr)===!1)return;fc.copy(s).invert(),Io.copy(e.ray).applyMatrix4(fc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);yr.fromBufferAttribute(h,m),pc(yr,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,_=f;g<_;g++)yr.fromBufferAttribute(h,g),pc(yr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function pc(i,e,t,n,s,r,a){const o=Io.distanceSqToPoint(i);if(o<t){const l=new z;Io.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Wh extends zt{constructor(e=[],t=ji,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ii extends zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ts extends zt{constructor(e,t,n=Pn,s,r,a,o=Bt,l=Bt,c,u=li,h=1){if(u!==li&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Xh extends ts{constructor(e,t=Pn,n=ji,s,r,a=Bt,o=Bt,l,c=li){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class qh extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ci extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2));function g(_,m,p,S,w,v,A,E,x,b,I){const R=v/x,D=A/b,U=v/2,V=A/2,C=E/2,q=x+1,Y=b+1;let X=0,ie=0;const P=new z;for(let k=0;k<Y;k++){const B=k*D-V;for(let te=0;te<q;te++){const se=te*R-U;P[_]=se*S,P[m]=B*w,P[p]=C,c.push(P.x,P.y,P.z),P[_]=0,P[m]=0,P[p]=E>0?1:-1,u.push(P.x,P.y,P.z),h.push(te/x),h.push(1-k/b),X+=1}}for(let k=0;k<b;k++)for(let B=0;B<x;B++){const te=d+B+q*k,se=d+B+q*(k+1),O=d+(B+1)+q*(k+1),Z=d+(B+1)+q*k;l.push(te,se,Z),l.push(se,O,Z),ie+=6}o.addGroup(f,ie,I),f+=ie,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Yr extends At{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;S(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function S(){const v=new z,A=new z;let E=0;const x=(t-e)/n;for(let b=0;b<=r;b++){const I=[],R=b/r,D=R*(t-e)+e;for(let U=0;U<=s;U++){const V=U/s,C=V*l+o,q=Math.sin(C),Y=Math.cos(C);A.x=D*q,A.y=-R*n+m,A.z=D*Y,h.push(A.x,A.y,A.z),v.set(q,x,Y).normalize(),d.push(v.x,v.y,v.z),f.push(V,1-R),I.push(g++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){const R=_[I][b],D=_[I+1][b],U=_[I+1][b+1],V=_[I][b+1];(e>0||I!==0)&&(u.push(R,D,V),E+=3),(t>0||I!==r-1)&&(u.push(D,U,V),E+=3)}c.addGroup(p,E,0),p+=E}function w(v){const A=g,E=new Je,x=new z;let b=0;const I=v===!0?e:t,R=v===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),g++;const D=g;for(let U=0;U<=s;U++){const C=U/s*l+o,q=Math.cos(C),Y=Math.sin(C);x.x=I*Y,x.y=m*R,x.z=I*q,h.push(x.x,x.y,x.z),d.push(0,R,0),E.x=q*.5+.5,E.y=Y*.5*R+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){const V=A+U,C=D+U;v===!0?u.push(C,C+1,V):u.push(C+1,C,V),b+=3}c.addGroup(p,b,v===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}function Sf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Yh(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Af(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let d=t;d<s;d+=t){const f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Os(r,a,t,o,l,c,0),a}function Yh(i,e,t,n,s){let r;if(s===Of(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=mc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=mc(a/n|0,i[a],i[a+1],r);return r&&ns(r,r.next)&&(zs(r),r=r.next),r}function Ci(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ns(t,t.next)||xt(t.prev,t,t.next)===0)){if(zs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Os(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Lf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?wf(i,n,s,r):bf(i)){e.push(l.i,i.i,c.i),zs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ef(Ci(i),e),Os(i,e,t,n,s,r,2)):a===2&&Tf(i,e,t,n,s,r):Os(Ci(i),e,t,n,s,r,1);break}}}function bf(i){const e=i.prev,t=i,n=i.next;if(xt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&bs(s,o,r,l,a,c,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(xt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(u,h,d),_=Math.max(o,l,c),m=Math.max(u,h,d),p=Lo(f,g,e,t,n),S=Lo(_,m,e,t,n);let w=i.prevZ,v=i.nextZ;for(;w&&w.z>=p&&v&&v.z<=S;){if(w.x>=f&&w.x<=_&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&bs(o,u,l,h,c,d,w.x,w.y)&&xt(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&bs(o,u,l,h,c,d,v.x,v.y)&&xt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=_&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&bs(o,u,l,h,c,d,w.x,w.y)&&xt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&bs(o,u,l,h,c,d,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ef(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ns(n,s)&&Zh(n,t,t.next,s)&&Bs(n,s)&&Bs(s,n)&&(e.push(n.i,t.i,s.i),zs(t),zs(t.next),t=i=s),t=t.next}while(t!==i);return Ci(t)}function Tf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Uf(a,o)){let l=$h(a,o);a=Ci(a,a.next),l=Ci(l,l.next),Os(a,e,t,n,s,r,0),Os(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Af(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Yh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nf(c))}s.sort(Rf);for(let r=0;r<s.length;r++)t=Cf(s[r],t);return t}function Rf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Cf(i,e){const t=Pf(i,e);if(!t)return e;const n=$h(t,i);return Ci(n,n.next),Ci(t,t.next)}function Pf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ns(i,t))return t;do{if(ns(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Kh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Bs(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&If(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function If(i,e){return xt(i.prev,i,e.prev)<0&&xt(e.next,i,i.next)<0}function Lf(i,e,t,n){let s=i;do s.z===0&&(s.z=Lo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Df(s)}function Df(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Lo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Nf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Kh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function bs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Kh(i,e,t,n,s,r,a,o)}function Uf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ff(i,e)&&(Bs(i,e)&&Bs(e,i)&&kf(i,e)&&(xt(i.prev,i,e.prev)||xt(i,e.prev,e))||ns(i,e)&&xt(i.prev,i,i.next)>0&&xt(e.prev,e,e.next)>0)}function xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ns(i,e){return i.x===e.x&&i.y===e.y}function Zh(i,e,t,n){const s=br(xt(i,e,t)),r=br(xt(i,e,n)),a=br(xt(t,n,i)),o=br(xt(t,n,e));return!!(s!==r&&a!==o||s===0&&Sr(i,t,e)||r===0&&Sr(i,n,e)||a===0&&Sr(t,i,n)||o===0&&Sr(t,e,n))}function Sr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function br(i){return i>0?1:i<0?-1:0}function Ff(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Zh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Bs(i,e){return xt(i.prev,i,i.next)<0?xt(i,e,i.next)>=0&&xt(i,i.prev,e)>=0:xt(i,e,i.prev)<0||xt(i,i.next,e)<0}function kf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $h(i,e){const t=Do(i.i,i.x,i.y),n=Do(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mc(i,e,t,n){const s=Do(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Do(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Of(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Bf{static triangulate(e,t,n=2){return Sf(e,t,n)}}class cl{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return cl.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];gc(e),xc(n,e);let a=e.length;t.forEach(gc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,xc(n,t[l]);const o=Bf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function gc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class qn extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const S=p*d-a;for(let w=0;w<c;w++){const v=w*h-r;g.push(v,-S,0),_.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const w=S+c*p,v=S+c*(p+1),A=S+1+c*(p+1),E=S+1+c*p;f.push(w,v,E),f.push(v,A,E)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Gs extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new z,d=new z,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const S=[],w=p/n,v=a+w*o,A=e*Math.cos(v),E=Math.sqrt(e*e-A*A);let x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const I=b/t,R=s+I*r;h.x=-E*Math.cos(R),h.y=A,h.z=E*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(I+x,1-w),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const w=u[p][S+1],v=u[p][S],A=u[p+1][S],E=u[p+1][S+1];(p!==0||a>0)&&f.push(w,v,E),(p!==n-1||l<Math.PI)&&f.push(v,A,E)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hl extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],h=[],d=new z,f=new z,g=new z;for(let _=0;_<=n;_++){const m=a+_/n*o;for(let p=0;p<=s;p++){const S=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),g.subVectors(f,d).normalize(),u.push(g.x,g.y,g.z),h.push(p/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const p=(s+1)*_+m-1,S=(s+1)*(_-1)+m-1,w=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(p,S,v),l.push(S,w,v)}this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function is(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(_c(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_c(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){const e={};for(let t=0;t<i.length;t++){const n=is(i[t]);for(const s in n)e[s]=n[s]}return e}function _c(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Gf={clone:is,merge:Yt};var Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Wf extends hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $i extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qh extends fi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Qr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Si extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Qr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xf extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qf extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ul extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Yf extends ul{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Na=new We,vc=new z,Mc=new z;class jh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(vc),Mc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Na,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Us||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const wr=new z,Er=new Ln,Sn=new z;class eu extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wr,Er,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wr,Er,Sn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wr,Er,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wr,Er,Sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ni=new z,yc=new Je,Sc=new Je;class un extends eu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,yc,Sc),t.subVectors(Sc,yc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ha*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Kf extends jh{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}}class tu extends ul{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class nu extends eu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Zf extends jh{constructor(){super(new nu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $f extends ul{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Zf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Vi=-90,Wi=1;class No extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(Vi,Wi,e,t);s.layers=this.layers,this.add(s);const r=new un(Vi,Wi,e,t);r.layers=this.layers,this.add(r);const a=new un(Vi,Wi,e,t);a.layers=this.layers,this.add(a);const o=new un(Vi,Wi,e,t);o.layers=this.layers,this.add(o);const l=new un(Vi,Wi,e,t);l.layers=this.layers,this.add(l);const c=new un(Vi,Wi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jf extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function bc(i,e,t,n){const s=Qf(n);switch(t){case Lh:return i*e;case $o:return i*e/s.components*s.byteLength;case Jo:return i*e/s.components*s.byteLength;case Ri:return i*e*2/s.components*s.byteLength;case Qo:return i*e*2/s.components*s.byteLength;case Dh:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case jo:return i*e*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:case no:return Math.max(i,16)*Math.max(e,8)/4;case ja:case to:return Math.max(i,8)*Math.max(e,8)/2;case io:case so:case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case Hr:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wo:case Eo:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vr:case Co:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qf(i){switch(i){case sn:case Rh:return{byteLength:1,components:1};case Ds:case Ch:case In:return{byteLength:2,components:1};case Ko:case Zo:return{byteLength:2,components:4};case Pn:case Yo:case dn:return{byteLength:4,components:1};case Ph:case Ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xo}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function iu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jf(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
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
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lp=`#ifdef USE_BATCHING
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
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fp=`#ifdef USE_IRIDESCENCE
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
#endif`,pp=`#ifdef USE_BUMPMAP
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bp=`#define PI 3.141592653589793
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
} // validated`,wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Xp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,Jp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cm=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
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
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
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
#endif`,bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Om=`float getShadowMask() {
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
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,og=`#define DISTANCE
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
}`,lg=`#define DISTANCE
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,_g=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,Sg=`#define PHONG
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
}`,bg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Ag=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:ep,alphahash_pars_fragment:tp,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:ap,aomap_pars_fragment:op,batching_pars_vertex:lp,batching_vertex:cp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:dp,iridescence_fragment:fp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:xp,clipping_planes_vertex:_p,color_fragment:vp,color_pars_fragment:Mp,color_pars_vertex:yp,color_vertex:Sp,common:bp,defaultnormal_vertex:wp,displacementmap_pars_vertex:Ep,displacementmap_vertex:Tp,emissivemap_fragment:Ap,emissivemap_pars_fragment:Rp,colorspace_fragment:Cp,colorspace_pars_fragment:Pp,envmap_fragment:Ip,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Dp,envmap_pars_vertex:Np,envmap_physical_pars_fragment:Xp,envmap_vertex:Up,fog_vertex:Fp,fog_pars_vertex:kp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:Vp,lights_pars_begin:Wp,lights_toon_fragment:qp,lights_toon_pars_fragment:Yp,lights_phong_fragment:Kp,lights_phong_pars_fragment:Zp,lights_physical_fragment:$p,lights_physical_pars_fragment:Jp,lights_fragment_begin:Qp,lights_fragment_maps:jp,lights_fragment_end:em,lightprobes_pars_fragment:tm,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:rm,map_fragment:am,map_pars_fragment:om,map_particle_fragment:lm,map_particle_pars_fragment:cm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:um,morphinstance_vertex:dm,morphcolor_vertex:fm,morphnormal_vertex:pm,morphtarget_pars_vertex:mm,morphtarget_vertex:gm,normal_fragment_begin:xm,normal_fragment_maps:_m,normal_pars_fragment:vm,normal_pars_vertex:Mm,normal_vertex:ym,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:bm,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Em,iridescence_pars_fragment:Tm,opaque_fragment:Am,packing:Rm,premultiplied_alpha_fragment:Cm,project_vertex:Pm,dithering_fragment:Im,dithering_pars_fragment:Lm,roughnessmap_fragment:Dm,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Um,shadowmap_pars_vertex:Fm,shadowmap_vertex:km,shadowmask_pars_fragment:Om,skinbase_vertex:Bm,skinning_pars_vertex:zm,skinning_vertex:Gm,skinnormal_vertex:Hm,specularmap_fragment:Vm,specularmap_pars_fragment:Wm,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:Ym,transmission_pars_fragment:Km,uv_pars_fragment:Zm,uv_pars_vertex:$m,uv_vertex:Jm,worldpos_vertex:Qm,background_vert:jm,background_frag:eg,backgroundCube_vert:tg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:ag,distance_vert:og,distance_frag:lg,equirect_vert:cg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:dg,meshbasic_vert:fg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:xg,meshmatcap_frag:_g,meshnormal_vert:vg,meshnormal_frag:Mg,meshphong_vert:yg,meshphong_frag:Sg,meshphysical_vert:bg,meshphysical_frag:wg,meshtoon_vert:Eg,meshtoon_frag:Tg,points_vert:Ag,points_frag:Rg,shadow_vert:Cg,shadow_frag:Pg,sprite_vert:Ig,sprite_frag:Lg},ve={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},En={basic:{uniforms:Yt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Yt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Yt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Yt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Yt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Yt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Yt([ve.points,ve.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Yt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Yt([ve.common,ve.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Yt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Yt([ve.sprite,ve.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Yt([ve.common,ve.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Yt([ve.lights,ve.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};En.physical={uniforms:Yt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Tr={r:0,b:0,g:0},Dg=new We,su=new Ve;su.set(-1,0,0,0,1,0,0,0,1);function Ng(i,e,t,n,s,r){const a=new Ue(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){const v=S.backgroundBlurriness>0;w=e.get(w,v)}return w}function g(S){let w=!1;const v=f(S);v===null?m(a,o):v&&v.isColor&&(m(v,1),w=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,w){const v=f(w);v&&v.isCubeTexture?(c===void 0&&(c=new dt(new ci(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:is(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(su),c.material.toneMapped=Qe.getTransfer(v.colorSpace)!==at,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new dt(new qn(2,2),new hi({name:"BackgroundMaterial",uniforms:is(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(v.colorSpace)!==at,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,w){S.getRGB(Tr,Jh(i)),t.buffers.color.setClear(Tr.r,Tr.g,Tr.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:g,addToRenderList:_,dispose:p}}function Ug(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(D,U,V,C,q){let Y=!1;const X=h(D,C,V,U);r!==X&&(r=X,c(r.object)),Y=f(D,C,V,q),Y&&g(D,C,V,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(D,U,V,C),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,U,V,C){const q=C.wireframe===!0;let Y=n[U.id];Y===void 0&&(Y={},n[U.id]=Y);const X=D.isInstancedMesh===!0?D.id:0;let ie=Y[X];ie===void 0&&(ie={},Y[X]=ie);let P=ie[V.id];P===void 0&&(P={},ie[V.id]=P);let k=P[q];return k===void 0&&(k=d(l()),P[q]=k),k}function d(D){const U=[],V=[],C=[];for(let q=0;q<t;q++)U[q]=0,V[q]=0,C[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,U,V,C){const q=r.attributes,Y=U.attributes;let X=0;const ie=V.getAttributes();for(const P in ie)if(ie[P].location>=0){const B=q[P];let te=Y[P];if(te===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),B===void 0||B.attribute!==te||te&&B.data!==te.data)return!0;X++}return r.attributesNum!==X||r.index!==C}function g(D,U,V,C){const q={},Y=U.attributes;let X=0;const ie=V.getAttributes();for(const P in ie)if(ie[P].location>=0){let B=Y[P];B===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(B=D.instanceColor));const te={};te.attribute=B,B&&B.data&&(te.data=B.data),q[P]=te,X++}r.attributes=q,r.attributesNum=X,r.index=C}function _(){const D=r.newAttributes;for(let U=0,V=D.length;U<V;U++)D[U]=0}function m(D){p(D,0)}function p(D,U){const V=r.newAttributes,C=r.enabledAttributes,q=r.attributeDivisors;V[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),q[D]!==U&&(i.vertexAttribDivisor(D,U),q[D]=U)}function S(){const D=r.newAttributes,U=r.enabledAttributes;for(let V=0,C=U.length;V<C;V++)U[V]!==D[V]&&(i.disableVertexAttribArray(V),U[V]=0)}function w(D,U,V,C,q,Y,X){X===!0?i.vertexAttribIPointer(D,U,V,q,Y):i.vertexAttribPointer(D,U,V,C,q,Y)}function v(D,U,V,C){_();const q=C.attributes,Y=V.getAttributes(),X=U.defaultAttributeValues;for(const ie in Y){const P=Y[ie];if(P.location>=0){let k=q[ie];if(k===void 0&&(ie==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),ie==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){const B=k.normalized,te=k.itemSize,se=e.get(k);if(se===void 0)continue;const O=se.buffer,Z=se.type,re=se.bytesPerElement,oe=Z===i.INT||Z===i.UNSIGNED_INT||k.gpuType===Yo;if(k.isInterleavedBufferAttribute){const ne=k.data,ye=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,ke=k.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let be=0;be<P.locationSize;be++)p(P.location+be,ne.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let be=0;be<P.locationSize;be++)m(P.location+be);i.bindBuffer(i.ARRAY_BUFFER,O);for(let be=0;be<P.locationSize;be++)w(P.location+be,te/P.locationSize,Z,B,ye*re,(ke+te/P.locationSize*be)*re,oe)}else{if(k.isInstancedBufferAttribute){for(let ne=0;ne<P.locationSize;ne++)p(P.location+ne,k.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ne=0;ne<P.locationSize;ne++)m(P.location+ne);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ne=0;ne<P.locationSize;ne++)w(P.location+ne,te/P.locationSize,Z,B,te*re,te/P.locationSize*ne*re,oe)}}else if(X!==void 0){const B=X[ie];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(P.location,B);break;case 3:i.vertexAttrib3fv(P.location,B);break;case 4:i.vertexAttrib4fv(P.location,B);break;default:i.vertexAttrib1fv(P.location,B)}}}}S()}function A(){I();for(const D in n){const U=n[D];for(const V in U){const C=U[V];for(const q in C){const Y=C[q];for(const X in Y)u(Y[X].object),delete Y[X];delete C[q]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;const U=n[D.id];for(const V in U){const C=U[V];for(const q in C){const Y=C[q];for(const X in Y)u(Y[X].object),delete Y[X];delete C[q]}}delete n[D.id]}function x(D){for(const U in n){const V=n[U];for(const C in V){const q=V[C];if(q[D.id]===void 0)continue;const Y=q[D.id];for(const X in Y)u(Y[X].object),delete Y[X];delete q[D.id]}}}function b(D){for(const U in n){const V=n[U],C=D.isInstancedMesh===!0?D.id:0,q=V[C];if(q!==void 0){for(const Y in q){const X=q[Y];for(const ie in X)u(X[ie].object),delete X[ie];delete q[Y]}delete V[C],Object.keys(V).length===0&&delete n[U]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Fg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==fn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const b=x===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==sn&&x!==dn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:v,maxSamples:A,samples:E}}function Og(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new si,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const S=r?0:n,w=S*4;let v=p.clippingState||null;l.value=v,v=u(g,d,w,f);for(let A=0;A!==w;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,v=f;w!==_;++w,v+=4)a.copy(h[w]).applyMatrix4(S,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class dl extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Ki});r.uniforms.tEquirect.value=t;const a=new dt(s,r),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=$t),new No(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const wc=256,Bg=3,zg=20,ru=256,au=16,Gg=3,Hg=new z,Vg=new Ue;class Kr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new No(1,10,null),this._boxMesh=new dt(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Hg}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Vg));const m=new No(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wc,qd(e))}_fromTexture(e,t){e.mapping===ji||e.mapping===Ls?this._setSize(e.image.length===0?wc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ec(e,!1,!1),n=Math.log2(e)-Bg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ec(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ji||e.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wg(),this._integrationMaterial=Xg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/au);for(let a=0;a<=n;a++){const o=Kr.lodToRoughness(a,n);if(a>n-Gg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(ru*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Ec(i,e,t){return new dl(i,{minFilter:Vn,generateMipmaps:e,type:In,colorSpace:Wr,depthBuffer:t})}function Xs(i,e,t){return new hi({name:i,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Jt,blending:Ki,depthTest:!1,depthWrite:!1})}function Wg(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ru}u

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
	`)}function Xg(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:au}},`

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
	`)}function qg(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zg}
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
	`)}function Tc(){return Xs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ac(){return Xs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Yg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===aa||f===oa)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new dl(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===aa||f===oa,_=f===ji||f===Ls;if(g||_){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Kr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const S=d.image;return g&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new Kr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===aa?d.mapping=ji:f===oa&&(d.mapping=Ls),d}function l(d){let f=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Kg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Fr("WebGLRenderer: "+n+" extension not supported."),s}}}function Zg(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){const _=g.attributes;for(const m in _)e.update(_[m],i.ARRAY_BUFFER)}function h(g){const _=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const S=_!==null?_.array.length:m.array.length/3-1,w=m.count>=65535?Gh:zh,v=new w(Math.ceil(S/3)*6,1),A=v.array;if(_!==null){const x=_.array;p=_.version;for(let b=0,I=0;b<S;b+=3){const R=x[b+0],D=x[b+1],U=x[b+2];A[I++]=R,A[I++]=D,A[I++]=D,A[I++]=U,A[I++]=U,A[I++]=R}}else{p=m.version;for(let x=0,b=0;x<S;x+=3){const I=x+0,R=x+1,D=x+2;A[b++]=I,A[b++]=R,A[b++]=R,A[b++]=D,A[b++]=D,A[b++]=I}}v.version=p;const E=r.get(g);E&&e.remove(E),r.set(g,v)}function d(g){const _=r.get(g);if(_){const m=g.index;m!==null&&_.version<m.version&&h(g)}else h(g);return r.get(g)}function f(){for(const g in s){const _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function $g(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Jg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qg(i,e,t){const n=new WeakMap,s=new ut;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let v=o.attributes.position.count*w,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const E=new Float32Array(v*A*4*h),x=new nl(E,v,A,h);x.type=dn,x.needsUpdate=!0;const b=w*4;for(let R=0;R<h;R++){const D=m[R],U=p[R],V=S[R],C=v*A*4*R;for(let q=0;q<D.count;q++){const Y=q*b;f===!0&&(s.fromBufferAttribute(D,q),E[C+Y+0]=s.x,E[C+Y+1]=s.y,E[C+Y+2]=s.z,E[C+Y+3]=0),g===!0&&(s.fromBufferAttribute(U,q),E[C+Y+4]=s.x,E[C+Y+5]=s.y,E[C+Y+6]=s.z,E[C+Y+7]=0),_===!0&&(s.fromBufferAttribute(V,q),E[C+Y+8]=s.x,E[C+Y+9]=s.y,E[C+Y+10]=s.z,E[C+Y+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new Je(v,A)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function jg(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const e0={[yh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[qo]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function t0(i,e,t,n,s,r){const a=new Rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new At;u.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tt([0,2,0,0,2,0],2));const h=new Wf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new dt(u,h),f=new nu(-1,1,1,-1,0,1);let g=null,_=null,m=!1,p,S=null,w=[],v=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),l!==null&&l.setSize(A,E);for(let x=0;x<w.length;x++){const b=w[x];b.setSize&&b.setSize(A,E)}},this.setEffects=function(A){w=A,v=w.length>0&&w[0].isRenderPass===!0;const E=a.width,x=a.height;w.length>0&&o===null&&(o=new Rn(E,x,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(E,x,{type:In,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&w.some(I=>I.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new ts(E,x),r===!0&&(c.format=oi,c.type=es)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let I=0;I<w.length;I++){const R=w[I];R.setSize&&R.setSize(E,x),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,E){if(m||A.toneMapping===Wn&&w.length===0)return!1;if(S=E,E!==null){const x=E.width,b=E.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return v===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Wn,!0},this.hasRenderPass=function(){return v},this.end=function(A,E){A.toneMapping=p,m=!0;let x=a,b=o;for(let I=0;I<w.length;I++){const R=w[I];R.enabled!==!1&&(R.render(A,b,x,E),R.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,h.defines={},Qe.getTransfer(g)===at&&(h.defines.SRGB_TRANSFER="");const I=e0[_];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(S),A.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const ou=new zt,lu=new ts(1,1),cu=new Xh(1),hu=new nl,uu=new ef,du=new Wh,Rc=[],Cc=[],Pc=new Float32Array(16),Ic=new Float32Array(9),Lc=new Float32Array(4);function ls(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Rc[s];if(r===void 0&&(r=new Float32Array(s),Rc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jr(i,e){let t=Cc[e];t===void 0&&(t=new Int32Array(e),Cc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function n0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function i0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function s0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function r0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function a0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Lc.set(n),i.uniformMatrix2fv(this.addr,!1,Lc),Ct(t,n)}}function o0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Ic.set(n),i.uniformMatrix3fv(this.addr,!1,Ic),Ct(t,n)}}function l0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Pc.set(n),i.uniformMatrix4fv(this.addr,!1,Pc),Ct(t,n)}}function c0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function h0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function u0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function d0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function f0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function p0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function m0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function g0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function ea(i){return i.version===0&&(i.compareFunction=Fh,i.needsUpdate=!0),i}function x0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ea(lu):r=ou,t.setTexture2D(e||r,s)}function _0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||uu,s)}function v0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ea(cu):r=du,t.setTextureCube(e||r,s)}function M0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hu,s)}function y0(i){switch(i){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return a0;case 35675:return o0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return d0;case 5125:return f0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return M0}}function S0(i,e){i.uniform1fv(this.addr,e)}function b0(i,e){const t=ls(e,this.size,2);i.uniform2fv(this.addr,t)}function w0(i,e){const t=ls(e,this.size,3);i.uniform3fv(this.addr,t)}function E0(i,e){const t=ls(e,this.size,4);i.uniform4fv(this.addr,t)}function T0(i,e){const t=ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function A0(i,e){const t=ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function R0(i,e){const t=ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C0(i,e){i.uniform1iv(this.addr,e)}function P0(i,e){i.uniform2iv(this.addr,e)}function I0(i,e){i.uniform3iv(this.addr,e)}function L0(i,e){i.uniform4iv(this.addr,e)}function D0(i,e){i.uniform1uiv(this.addr,e)}function N0(i,e){i.uniform2uiv(this.addr,e)}function U0(i,e){i.uniform3uiv(this.addr,e)}function F0(i,e){i.uniform4uiv(this.addr,e)}function k0(i,e,t){const n=this.cache,s=e.length,r=jr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ea(lu):a=ou;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function O0(i,e,t){const n=this.cache,s=e.length,r=jr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||uu,r[a])}function B0(i,e,t){const n=this.cache,s=e.length,r=jr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ea(cu):a=du;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function z0(i,e,t){const n=this.cache,s=e.length,r=jr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hu,r[a])}function G0(i){switch(i){case 5126:return S0;case 35664:return b0;case 35665:return w0;case 35666:return E0;case 35674:return T0;case 35675:return A0;case 35676:return R0;case 5124:case 35670:return C0;case 35667:case 35671:return P0;case 35668:case 35672:return I0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return N0;case 36295:return U0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return z0}}class H0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y0(t.type)}}class V0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G0(t.type)}}class W0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function Dc(i,e){i.seq.push(e),i.map[e.id]=e}function X0(i,e,t){const n=i.name,s=n.length;for(Ua.lastIndex=0;;){const r=Ua.exec(n),a=Ua.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dc(t,c===void 0?new H0(o,i,e):new V0(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new W0(o),Dc(t,h)),t=h}}}class Or{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);X0(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Nc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const q0=37297;let Y0=0;function K0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Uc=new Ve;function Z0(i){Qe._getMatrix(Uc,Qe.workingColorSpace,i);const e=`mat3( ${Uc.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Xr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+K0(i.getShaderSource(e),o)}else return r}function $0(i,e){const t=Z0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const J0={[yh]:"Linear",[Sh]:"Reinhard",[bh]:"Cineon",[qo]:"ACESFilmic",[Eh]:"AgX",[Th]:"Neutral",[wh]:"Custom"};function Q0(i,e){const t=J0[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ar=new z;function j0(){Qe.getLuminanceCoefficients(Ar);const i=Ar.x.toFixed(4),e=Ar.y.toFixed(4),t=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function tx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ws(i){return i!==""}function kc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Oc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(i){return i.replace(ix,sx)}function sx(i,e){const t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uo(t)}const rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bc(i){return i.replace(rx,ax)}function ax(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const ox={[As]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function lx(i){return ox[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const cx={[Ls]:"ENVMAP_MODE_REFRACTION"};function hx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ux={[Qr]:"ENVMAP_BLENDING_MULTIPLY",[Rd]:"ENVMAP_BLENDING_MIX",[Cd]:"ENVMAP_BLENDING_ADD"};function dx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ux[i.combine]||"ENVMAP_BLENDING_NONE"}function fx(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=lx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hx(t),h=dx(t),d=ex(t),f=tx(r),g=s.createProgram();let _,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ws).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ws).join(`
`),m.length>0&&(m+=`
`)):(_=[zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),m=[zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Q0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,$0("linearToOutputTexel",t.outputColorSpace),j0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),a=Uo(a),a=kc(a,t),a=Oc(a,t),o=Uo(o),o=kc(o,t),o=Oc(o,t),a=Bc(a),o=Bc(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=p+_+a,w=p+m+o,v=Nc(s,s.VERTEX_SHADER,S),A=Nc(s,s.FRAGMENT_SHADER,w);s.attachShader(g,v),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(v)||"",V=s.getShaderInfoLog(A)||"",C=D.trim(),q=U.trim(),Y=V.trim();let X=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,A);else{const P=Fc(s,v,"vertex"),k=Fc(s,A,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+P+`
`+k)}else C!==""?Oe("WebGLProgram: Program Info Log:",C):(q===""||Y==="")&&(ie=!1);ie&&(R.diagnostics={runnable:X,programLog:C,vertexShader:{log:q,prefix:_},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(v),s.deleteShader(A),x=new Or(s,g),b=nx(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,q0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=A,this}let px=0;class mx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new gx(e),t.set(e,n)),n}}class gx{constructor(e){this.id=px++,this.code=e,this.usedTimes=0}}function xx(i){return i===Ri||i===Hr||i===Vr}function _x(i,e,t,n,s,r){const a=new Oh,o=new mx,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,I,R,D,U){const V=R.fog,C=D.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||q,Y),ie=d[x.type];let P=n.precision;x.precision!==null&&(P=n.getMaxPrecision(x.precision),P!==x.precision&&Oe("WebGLProgram.getParameters:",x.precision,"not supported, using",P,"instead."));const k=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,B=k!==void 0?k.length:0;let te=0;C.morphAttributes.position!==void 0&&(te=1),C.morphAttributes.normal!==void 0&&(te=2),C.morphAttributes.color!==void 0&&(te=3);let se,O,Z,re;if(ie){const _e=En[ie];se=_e.vertexShader,O=_e.fragmentShader}else{se=x.vertexShader,O=x.fragmentShader;const _e=o.getVertexShaderStage(x),rt=o.getFragmentShaderStage(x);o.update(x,_e,rt),Z=_e.id,re=rt.id}const oe=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),ye=D.isInstancedMesh===!0,ke=D.isBatchedMesh===!0,be=!!x.map,De=!!x.matcap,Be=!!X,Re=Be&&X.isPMREMTexture===!0,Ke=!!x.aoMap,ft=!!x.lightMap,St=!!x.bumpMap&&x.wireframe===!1,lt=!!x.normalMap,Pt=!!x.displacementMap,It=!!x.emissiveMap,an=!!x.metalnessMap,on=!!x.roughnessMap,ln=x.anisotropy>0,F=x.clearcoat>0,cn=x.diffuseRoughness>0,pt=x.dispersion>0,mt=x.retroreflectivity>0,xe=x.iridescence>0,bt=x.sheen>0,Fe=x.transmission>0,Ge=ln&&!!x.anisotropyMap,T=F&&!!x.clearcoatMap,M=F&&!!x.clearcoatNormalMap,H=F&&!!x.clearcoatRoughnessMap,ae=cn&&!!x.diffuseRoughnessMap,ee=xe&&!!x.iridescenceMap,he=xe&&!!x.iridescenceThicknessMap,me=bt&&!!x.sheenColorMap,J=bt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,de=!!x.specularColorMap,L=!!x.specularIntensityMap,j=Fe&&!!x.transmissionMap,$=Fe&&!!x.thicknessMap,fe=!!x.gradientMap,ce=!!x.alphaMap,ue=x.alphaTest>0,Ie=!!x.alphaHash,qe=!!x.extensions;let le=Wn;x.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(le=i.toneMapping);const Ne=Re?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Xe={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:O,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:P,batching:ke,batchingColor:ke&&D._colorsTexture!==null,instancing:ye,instancingColor:ye&&D.instanceColor!==null,instancingMorph:ye&&D.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:be,matcap:De,envMap:Be,envMapMode:Be&&X.mapping,envMapPMREM:Re,envMapMaxLod:Re?Ne.length-1:null,envMapSize:Re?Ne[0].width:null,aoMap:Ke,lightMap:ft,bumpMap:St,normalMap:lt,displacementMap:Pt,emissiveMap:It,normalMapObjectSpace:lt&&x.normalMapType===Dd,normalMapTangentSpace:lt&&x.normalMapType===Ns,packedNormalMap:lt&&x.normalMapType===Ns&&xx(x.normalMap.format),metalnessMap:an,roughnessMap:on,anisotropy:ln,anisotropyMap:Ge,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:cn,diffuseRoughnessMap:ae,dispersion:pt,retroreflection:mt,iridescence:xe,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:bt,sheenColorMap:me,sheenRoughnessMap:J,specularMap:Q,specularColorMap:de,specularIntensityMap:L,transmission:Fe,transmissionMap:j,thicknessMap:$,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Rs&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:ue,alphaHash:Ie,combine:x.combine,mapUv:be&&f(x.map.channel),aoMapUv:Ke&&f(x.aoMap.channel),lightMapUv:ft&&f(x.lightMap.channel),bumpMapUv:St&&f(x.bumpMap.channel),normalMapUv:lt&&f(x.normalMap.channel),displacementMapUv:Pt&&f(x.displacementMap.channel),emissiveMapUv:It&&f(x.emissiveMap.channel),metalnessMapUv:an&&f(x.metalnessMap.channel),roughnessMapUv:on&&f(x.roughnessMap.channel),anisotropyMapUv:Ge&&f(x.anisotropyMap.channel),clearcoatMapUv:T&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:L&&f(x.specularIntensityMap.channel),transmissionMapUv:j&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:ce&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(lt||ln),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(be||ce),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ne,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:te,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:be&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:It&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===nn,flipSided:x.side===Jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&x.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function _(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(b,x),p(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){const b=d[x.type];let I;if(b){const R=En[b];I=Gf.clone(R.uniforms)}else I=x.uniforms;return I}function w(x,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new fx(i,b,x,s),c.push(I),u.set(b,I)),I}function v(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:S,acquireProgram:w,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:E}}function vx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Mx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,m,p){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=g,S.materialVariant=a(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=m,S.group=p),e++,S}function l(d,f,g,_,m,p,S){S.reversedDepth===!0&&(m=-m);const w=o(d,f,g,_,m,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(d,f,g,_,m,p){const S=o(d,f,g,_,m,p);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function u(d,f){t.length>1&&t.sort(d||Mx),n.length>1&&n.sort(f||Gc),s.length>1&&s.sort(f||Gc)}function h(){for(let d=e,f=i.length;d<f;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function yx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Hc,i.set(n,[a])):s>=r.length?(a=new Hc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ue};break;case"SpotLight":t={position:new z,direction:new z,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function bx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let wx=0;function Ex(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Tx(i){const e=new Sx,t=bx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const s=new z,r=new We,a=new We;function o(c){let u=0,h=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,w=0,v=0,A=0,E=0,x=0,b=0,I=0,R=0;c.sort(Ex);for(let U=0,V=c.length;U<V;U++){const C=c[U],q=C.color,Y=C.intensity,X=C.distance;let ie=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ri?ie=C.shadow.map.texture:ie=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=q.r*Y,h+=q.g*Y,d+=q.b*Y;else if(C.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(C.sh.coefficients[P],Y);R++}else if(C.isSunLight){const P=e.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const k=C.shadow,B=t.get(C);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[g]=B,n.sunShadowMap[g]=ie;const te=k.getViewportCount();for(let se=0;se<te;se++)n.sunShadowMatrix[_+se]=k.getMatrix(se),n.sunShadowCascade[_+se]=k._cascadeData[se];_+=te,g++}n.sun[f]=P,f++}else if(C.isDirectionalLight){const P=e.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const k=C.shadow,B=t.get(C);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=C.shadow.matrix,A++}n.directional[m]=P,m++}else if(C.isSpotLight){const P=e.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(q).multiplyScalar(Y),P.distance=X,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,n.spot[S]=P;const k=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,k.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[S]=k.matrix,C.castShadow){const B=t.get(C);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[S]=B,n.spotShadowMap[S]=ie,x++}S++}else if(C.isRectAreaLight){const P=e.get(C);P.color.copy(q).multiplyScalar(Y),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=P,w++}else if(C.isPointLight){const P=e.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){const k=C.shadow,B=t.get(C);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=ie,n.pointShadowMatrix[p]=C.shadow.matrix,E++}n.point[p]=P,p++}else if(C.isHemisphereLight){const P=e.get(C);P.skyColor.copy(C.color).multiplyScalar(Y),P.groundColor.copy(C.groundColor).multiplyScalar(Y),n.hemi[v]=P,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==S||D.rectAreaLength!==w||D.hemiLength!==v||D.numSunShadows!==g||D.numDirectionalShadows!==A||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=w,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=S,D.rectAreaLength=w,D.hemiLength=v,D.numSunShadows=g,D.numDirectionalShadows=A,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=R,n.version=wx++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0,m=0;const p=u.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){const v=c[S];if(v.isSunLight){const A=n.sun[h];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(p),h++}else if(v.isDirectionalLight){const A=n.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(v.isSpotLight){const A=n.spot[g];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(v.isRectAreaLight){const A=n.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Vc(i){const e=new Tx(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ax(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Vc(i),e.set(s,[o])):r>=a.length?(o=new Vc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Px=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Ix=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Wc=new We,_s=new z,Fa=new z;function Lx(i,e,t){let n=new ks;const s=new Je,r=new Je,a=new ut,o=new Xf,l=new qf,c={},u=t.maxTextureSize,h={[Ti]:Jt,[Jt]:Ti,[nn]:nn},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new At;g.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let p=this.type;this.render=function(E,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===cd&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);const I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ki),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const V=p!==this.type;V&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(q=>q.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,q=E.length;C<q;C++){const Y=E[C],X=Y.shadow;if(X===void 0){Oe("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ie=X.getFrameExtents();s.multiply(ie),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,X.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=P,X.map===null||V===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ss){if(Y.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Rn(s.x,s.y,{format:Ri,type:In,minFilter:$t,magFilter:$t,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new ts(s.x,s.y,dn),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=li,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Bt,X.map.depthTexture.magFilter=Bt}else Y.isPointLight?(X.map=new dl(s.x),X.map.depthTexture=new Xh(s.x,Pn)):(X.map=new Rn(s.x,s.y),X.map.depthTexture=new ts(s.x,s.y,Pn)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=li,this.type===As?(X.map.depthTexture.compareFunction=P?Uh:Nh,X.map.depthTexture.minFilter=$t,X.map.depthTexture.magFilter=$t):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Bt,X.map.depthTexture.magFilter=Bt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);const k=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,b);const B=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let te=0;te<k;te++){const se=X.getCamera(te);if(Y.isPointLight){const O=X.camera,Z=X.matrix,re=Y.distance||O.far;re!==O.far&&(O.far=re,O.updateProjectionMatrix()),_s.setFromMatrixPosition(Y.matrixWorld),O.position.copy(_s),Fa.copy(O.position),Fa.add(Px[te]),O.up.copy(Ix[te]),O.lookAt(Fa),O.updateMatrixWorld(),Z.makeTranslation(-_s.x,-_s.y,-_s.z),Wc.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Wc,O.coordinateSystem,O.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,te),i.clear();else{te===0&&(i.setRenderTarget(X.map),i.clear());const O=X.getViewport(te);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),U.viewport(a)}n=X.getFrustum(te),v(x,b,se,Y,B,this.type)}X.isPointLightShadow!==!0&&this.type===Ss&&S(X,b),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,D)};function S(E,x){const b=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Rn(s.x,s.y,{format:Ri,type:In}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,b,f,_,null)}function w(E,x,b,I){let R=null;const D=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=R.uuid,V=x.uuid;let C=c[U];C===void 0&&(C={},c[U]=C);let q=C[V];q===void 0&&(q=R.clone(),C[V]=q,x.addEventListener("dispose",A)),R=q}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Ss?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=i.properties.get(R);U.light=b}return R}function v(E,x,b,I,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Ss)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);const C=e.update(E),q=E.material;if(Array.isArray(q)){const Y=C.groups;for(let X=0,ie=Y.length;X<ie;X++){const P=Y[X],k=q[P.materialIndex];if(k&&k.visible){const B=w(E,k,I,D);E.onBeforeShadow(i,E,x,b,C,B,P),i.renderBufferDirect(b,null,C,B,E,P),E.onAfterShadow(i,E,x,b,C,B,P)}}}else if(q.visible){const Y=w(E,q,I,D);E.onBeforeShadow(i,E,x,b,C,Y,null),i.renderBufferDirect(b,null,C,Y,E,null),E.onAfterShadow(i,E,x,b,C,Y,null)}}const V=E.children;for(let C=0,q=V.length;C<q;C++)v(V[C],x,b,I,R,D)}function A(E){E.target.removeEventListener("dispose",A);for(const b in c){const I=c[b],R=E.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Dx(i,e){function t(){let L=!1;const j=new ut;let $=null;const fe=new ut(0,0,0,0);return{setMask:function(ce){$!==ce&&!L&&(i.colorMask(ce,ce,ce,ce),$=ce)},setLocked:function(ce){L=ce},setClear:function(ce,ue,Ie,qe,le){le===!0&&(ce*=qe,ue*=qe,Ie*=qe),j.set(ce,ue,Ie,qe),fe.equals(j)===!1&&(i.clearColor(ce,ue,Ie,qe),fe.copy(j))},reset:function(){L=!1,$=null,fe.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,$=null,fe=null,ce=null;return{setReversed:function(ue){if(j!==ue){const Ie=e.get("EXT_clip_control");ue?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),j=ue;const qe=ce;ce=null,this.setClear(qe)}},getReversed:function(){return j},setTest:function(ue){ue?ne(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(ue){$!==ue&&!L&&(i.depthMask(ue),$=ue)},setFunc:function(ue){if(j&&(ue=Wd[ue]),fe!==ue){switch(ue){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=ue}},setLocked:function(ue){L=ue},setClear:function(ue){ce!==ue&&(ce=ue,j&&(ue=1-ue),i.clearDepth(ue))},reset:function(){L=!1,$=null,fe=null,ce=null,j=!1}}}function s(){let L=!1,j=null,$=null,fe=null,ce=null,ue=null,Ie=null,qe=null,le=null;return{setTest:function(Ne){L||(Ne?ne(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Ne){j!==Ne&&!L&&(i.stencilMask(Ne),j=Ne)},setFunc:function(Ne,Xe,_e){($!==Ne||fe!==Xe||ce!==_e)&&(i.stencilFunc(Ne,Xe,_e),$=Ne,fe=Xe,ce=_e)},setOp:function(Ne,Xe,_e){(ue!==Ne||Ie!==Xe||qe!==_e)&&(i.stencilOp(Ne,Xe,_e),ue=Ne,Ie=Xe,qe=_e)},setLocked:function(Ne){L=Ne},setClear:function(Ne){le!==Ne&&(i.clearStencil(Ne),le=Ne)},reset:function(){L=!1,j=null,$=null,fe=null,ce=null,ue=null,Ie=null,qe=null,le=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,S=null,w=null,v=null,A=null,E=null,x=null,b=new Ue(0,0,0),I=0,R=!1,D=null,U=null,V=null,C=null,q=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ie=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(P)[1]),X=ie>=1):P.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),X=ie>=2);let k=null,B={};const te=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),O=new ut().fromArray(te),Z=new ut().fromArray(se);function re(L,j,$,fe){const ce=new Uint8Array(4),ue=i.createTexture();i.bindTexture(L,ue),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<$;Ie++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(j+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ue}const oe={};oe[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(Is),St(!1),lt(kl),ne(i.CULL_FACE),Ke(Ki);function ne(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function ye(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function ke(L,j){return d[L]!==j?(i.bindFramebuffer(L,j),d[L]=j,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=j),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=j),!0):!1}function be(L,j){let $=g,fe=!1;if(L){$=f.get(j),$===void 0&&($=[],f.set(j,$));const ce=L.textures;if($.length!==ce.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Ie=ce.length;ue<Ie;ue++)$[ue]=i.COLOR_ATTACHMENT0+ue;$.length=ce.length,fe=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,fe=!0);fe&&i.drawBuffers($)}function De(L){return _!==L?(i.useProgram(L),_=L,!0):!1}const Be={[Yi]:i.FUNC_ADD,[ud]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};Be[fd]=i.MIN,Be[pd]=i.MAX;const Re={[md]:i.ZERO,[gd]:i.ONE,[xd]:i.SRC_COLOR,[vh]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[vd]:i.DST_ALPHA,[_d]:i.ONE_MINUS_SRC_COLOR,[Mh]:i.ONE_MINUS_SRC_ALPHA,[Sd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[wd]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[Td]:i.CONSTANT_ALPHA,[Ad]:i.ONE_MINUS_CONSTANT_ALPHA};function Ke(L,j,$,fe,ce,ue,Ie,qe,le,Ne){if(L===Ki){m===!0&&(ye(i.BLEND),m=!1);return}if(m===!1&&(ne(i.BLEND),m=!0),L!==hd){if(L!==p||Ne!==R){if((S!==Yi||A!==Yi)&&(i.blendEquation(i.FUNC_ADD),S=Yi,A=Yi),Ne)switch(L){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",L);break}else switch(L){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",L);break}w=null,v=null,E=null,x=null,b.set(0,0,0),I=0,p=L,R=Ne}return}ce=ce||j,ue=ue||$,Ie=Ie||fe,(j!==S||ce!==A)&&(i.blendEquationSeparate(Be[j],Be[ce]),S=j,A=ce),($!==w||fe!==v||ue!==E||Ie!==x)&&(i.blendFuncSeparate(Re[$],Re[fe],Re[ue],Re[Ie]),w=$,v=fe,E=ue,x=Ie),(qe.equals(b)===!1||le!==I)&&(i.blendColor(qe.r,qe.g,qe.b,le),b.copy(qe),I=le),p=L,R=!1}function ft(L,j){L.side===nn?ye(i.CULL_FACE):ne(i.CULL_FACE);let $=L.side===Jt;j&&($=!$),St($),L.blending===Rs&&L.transparent===!1?Ke(Ki):Ke(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const fe=L.stencilWrite;o.setTest(fe),fe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),It(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function lt(L){L!==od?(ne(i.CULL_FACE),L!==U&&(L===kl?i.cullFace(i.BACK):L===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),U=L}function Pt(L){L!==V&&(X&&i.lineWidth(L),V=L)}function It(L,j,$){L?(ne(i.POLYGON_OFFSET_FILL),(C!==j||q!==$)&&(C=j,q=$,a.getReversed()&&(j=-j,$=-$),i.polygonOffset(j,$))):ye(i.POLYGON_OFFSET_FILL)}function an(L){L?ne(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function on(L){L===void 0&&(L=i.TEXTURE0+Y-1),k!==L&&(i.activeTexture(L),k=L)}function ln(L,j,$){$===void 0&&(k===null?$=i.TEXTURE0+Y-1:$=k);let fe=B[$];fe===void 0&&(fe={type:void 0,texture:void 0},B[$]=fe),(fe.type!==L||fe.texture!==j)&&(k!==$&&(i.activeTexture($),k=$),i.bindTexture(L,j||oe[L]),fe.type=L,fe.texture=j)}function F(){const L=B[k];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function cn(){try{i.compressedTexImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function mt(){try{i.texSubImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function xe(){try{i.texSubImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function Ge(){try{i.texStorage2D(...arguments)}catch(L){it("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){it("WebGLState:",L)}}function M(){try{i.texImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function H(){try{i.texImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function ae(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function ee(L,j){h[L]!==j&&(i.pixelStorei(L,j),h[L]=j)}function he(L){O.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),O.copy(L))}function me(L){Z.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Z.copy(L))}function J(L,j){let $=c.get(j);$===void 0&&($=new WeakMap,c.set(j,$));let fe=$.get(L);fe===void 0&&(fe=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,fe,fe),$.set(L,fe))}function Q(L,j,$){const ce=c.get(j).get(L);l[ce]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,$),l[ce]=$)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},k=null,B={},d={},l={},f=new WeakMap,g=[],_=null,m=!1,p=null,S=null,w=null,v=null,A=null,E=null,x=null,b=new Ue(0,0,0),I=0,R=!1,D=null,U=null,V=null,C=null,q=null,O.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:ye,bindFramebuffer:ke,drawBuffers:be,useProgram:De,setBlending:Ke,setMaterial:ft,setFlipSided:St,setCullFace:lt,setLineWidth:Pt,setPolygonOffset:It,setScissorTest:an,activeTexture:on,bindTexture:ln,unbindTexture:F,compressedTexImage2D:cn,compressedTexImage3D:pt,texImage2D:M,texImage3D:H,pixelStorei:ee,getParameter:ae,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Ge,texStorage3D:T,texSubImage2D:mt,texSubImage3D:xe,compressedTexSubImage2D:bt,compressedTexSubImage3D:Fe,scissor:he,viewport:me,reset:de}}function Nx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,h=new Set;let d;const f=new WeakMap,g=new Set,_=new FinalizationRegistry(T=>g.delete(T));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,M){return m?new OffscreenCanvas(T,M):qr("canvas")}function S(T,M,H){let ae=1;const ee=Ge(T);if((ee.width>H||ee.height>H)&&(ae=H/Math.max(ee.width,ee.height)),ae<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const he=Math.floor(ae*ee.width),me=Math.floor(ae*ee.height);d===void 0&&(d=p(he,me));const J=M?p(he,me):d;return J.width=he,J.height=me,J.getContext("2d").drawImage(T,0,0,he,me),Oe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+me+")."),J}else return"data"in T&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function w(T){return T.generateMipmaps}function v(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,M,H,ae,ee,he=!1){if(T!==null){if(i[T]!==void 0)return i[T];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let me;ae&&(me=e.get("EXT_texture_norm16"),me||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&me&&(J=me.R16_EXT),H===i.SHORT&&me&&(J=me.R16_SNORM_EXT)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),M===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&me&&(J=me.RG16_EXT),H===i.SHORT&&me&&(J=me.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_SHORT&&me&&(J=me.RGB16_EXT),H===i.SHORT&&me&&(J=me.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){const Q=he?Xr:Qe.getTransfer(ee);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=Q===at?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&me&&(J=me.RGBA16_EXT),H===i.SHORT&&me&&(J=me.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(T,M){let H;return T?M===null||M===Pn||M===es?H=i.DEPTH24_STENCIL8:M===dn?H=i.DEPTH32F_STENCIL8:M===Ds&&(H=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Pn||M===es?H=i.DEPTH_COMPONENT24:M===dn?H=i.DEPTH_COMPONENT32F:M===Ds&&(H=i.DEPTH_COMPONENT16),H}function b(T,M){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==Bt&&T.minFilter!==$t?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function I(T){const M=new WeakRef(T);n.get(T).__ref=M,g.add(M),_.register(T,M,M)}function R(T){const M=n.get(T).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function D(T){V(T.target)}function U(T){C(T.target)}function V(T){T.removeEventListener("dispose",D),R(T),Y(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function C(T){T.removeEventListener("dispose",U),R(T),ie(T)}function q(){for(const T of g){const M=T.deref();M!==void 0&&(M.isRenderTarget===!0?C(M):V(M))}g.clear(),h.clear()}function Y(T){const M=n.get(T);if(M.__webglInit===void 0)return;const H=T.source,ae=f.get(H);if(ae){const ee=ae[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&X(T),Object.keys(ae).length===0&&f.delete(H)}n.remove(T)}function X(T){const M=n.get(T);i.deleteTexture(M.__webglTexture);const H=T.source,ae=f.get(H);delete ae[M.__cacheKey],a.memory.textures--}function ie(T){const M=n.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();const H=T.depthTexture;if(H&&H.renderTarget===T&&V(H),T.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let he=0;he<M.__webglFramebuffer[ee].length;he++)i.deleteFramebuffer(M.__webglFramebuffer[ee][he]);else i.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[ee]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ae=T.textures;for(let ee=0,he=ae.length;ee<he;ee++){const me=n.get(ae[ee]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ae[ee])}n.remove(T)}let P=0;function k(){P=0}function B(){return P}function te(T){P=T}function se(){const T=P;return T>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function O(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function Z(T,M){const H=n.get(T);if(T.isVideoTexture&&bt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){const ae=T.image;if(ae===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(H,T,M);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function re(T,M){const H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){ft(H,T,M);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function oe(T,M){const H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){ft(H,T,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function ne(T,M){const H=n.get(T);if(T.version>0&&H.__version!==T.version){St(H,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}const ye={[Ai]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},ke={[Bt]:i.NEAREST,[Id]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},be={[Ud]:i.NEVER,[Fh]:i.ALWAYS,[Fd]:i.LESS,[Nh]:i.LEQUAL,[kd]:i.EQUAL,[Uh]:i.GEQUAL,[Od]:i.GREATER,[Bd]:i.NOTEQUAL};function De(T,M){if(M.type===dn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===$t||M.magFilter===la||M.magFilter===er||M.magFilter===Vn||M.minFilter===$t||M.minFilter===la||M.minFilter===er||M.minFilter===Vn)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ye[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ye[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ye[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ke[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ke[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Bt||M.minFilter!==er&&M.minFilter!==Vn||M.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Be(T,M){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",D),I(M));const ae=M.source;let ee=f.get(ae);ee===void 0&&(ee={},f.set(ae,ee));const he=O(M);if(he!==T.__cacheKey){ee[he]===void 0&&(ee[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[he].usedTimes++;const me=ee[T.__cacheKey];me!==void 0&&(ee[T.__cacheKey].usedTimes--,me.usedTimes===0&&X(M)),T.__cacheKey=he,T.__webglTexture=ee[he].texture}return H}function Re(T,M,H){return Math.floor(Math.floor(T/H)/M)}function Ke(T,M,H,ae){const he=T.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,ae,M.data);else{he.sort((L,j)=>L.start-j.start);let me=0;for(let L=1;L<he.length;L++){const j=he[me],$=he[L],fe=j.start+j.count,ce=Re($.start,M.width,4),ue=Re(j.start,M.width,4);$.start<=fe+1&&ce===ue&&Re($.start+$.count-1,M.width,4)===ce?j.count=Math.max(j.count,$.start+$.count-j.start):(++me,he[me]=$)}he.length=me+1;const J=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let L=0,j=he.length;L<j;L++){const $=he[L],fe=Math.floor($.start/4),ce=Math.ceil($.count/4),ue=fe%M.width,Ie=Math.floor(fe/M.width),qe=ce,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,ue,Ie,qe,le,H,ae,M.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function ft(T,M,H){let ae=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ae=i.TEXTURE_3D);const ee=Be(T,M),he=M.source;t.bindTexture(ae,T.__webglTexture,i.TEXTURE0+H);const me=n.get(he);if(he.version!==me.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const le=Qe.getPrimaries(Qe.workingColorSpace),Ne=M.colorSpace===ai?null:Qe.getPrimaries(M.colorSpace),Xe=M.colorSpace===ai||le===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=S(M.image,!1,s.maxTextureSize);Q=Fe(M,Q);const de=r.convert(M.format,M.colorSpace),L=r.convert(M.type);let j=E(M.internalFormat,de,L,M.normalized,M.colorSpace,M.isVideoTexture);De(ae,M);let $;const fe=M.mipmaps,ce=M.isVideoTexture!==!0,ue=me.__version===void 0||ee===!0,Ie=he.dataReady,qe=b(M,Q);if(M.isDepthTexture)j=x(M.format===oi,M.type),ue&&(ce?t.texStorage2D(i.TEXTURE_2D,1,j,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,j,Q.width,Q.height,0,de,L,null));else if(M.isDataTexture)if(fe.length>0){ce&&ue&&t.texStorage2D(i.TEXTURE_2D,qe,j,fe[0].width,fe[0].height);for(let le=0,Ne=fe.length;le<Ne;le++)$=fe[le],ce?Ie&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,$.width,$.height,de,L,$.data):t.texImage2D(i.TEXTURE_2D,le,j,$.width,$.height,0,de,L,$.data);M.generateMipmaps=!1}else ce?(ue&&t.texStorage2D(i.TEXTURE_2D,qe,j,Q.width,Q.height),Ie&&Ke(M,Q,de,L)):t.texImage2D(i.TEXTURE_2D,0,j,Q.width,Q.height,0,de,L,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ce&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,j,fe[0].width,fe[0].height,Q.depth);for(let le=0,Ne=fe.length;le<Ne;le++)if($=fe[le],M.format!==fn)if(de!==null)if(ce){if(Ie)if(M.layerUpdates.size>0){const Xe=bc($.width,$.height,M.format,M.type);for(const _e of M.layerUpdates){const rt=$.data.subarray(_e*Xe/$.data.BYTES_PER_ELEMENT,(_e+1)*Xe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,_e,$.width,$.height,1,de,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,$.width,$.height,Q.depth,de,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,j,$.width,$.height,Q.depth,0,$.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,$.width,$.height,Q.depth,de,L,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,j,$.width,$.height,Q.depth,0,de,L,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ce&&ue&&t.texStorage2D(i.TEXTURE_2D,qe,j,fe[0].width,fe[0].height);for(let le=0,Ne=fe.length;le<Ne;le++)$=fe[le],M.format!==fn?de!==null?ce?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,$.width,$.height,de,$.data):t.compressedTexImage2D(i.TEXTURE_2D,le,j,$.width,$.height,0,$.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ie&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,$.width,$.height,de,L,$.data):t.texImage2D(i.TEXTURE_2D,le,j,$.width,$.height,0,de,L,$.data)}else if(M.isDataArrayTexture)if(ce){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,j,Q.width,Q.height,Q.depth),Ie)if(M.layerUpdates.size>0){const le=bc(Q.width,Q.height,M.format,M.type);for(const Ne of M.layerUpdates){const Xe=Q.data.subarray(Ne*le/Q.data.BYTES_PER_ELEMENT,(Ne+1)*le/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,Q.width,Q.height,1,de,L,Xe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,de,L,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,de,L,Q.data);else if(M.isData3DTexture)ce?(ue&&t.texStorage3D(i.TEXTURE_3D,qe,j,Q.width,Q.height,Q.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,de,L,Q.data)):t.texImage3D(i.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,de,L,Q.data);else if(M.isFramebufferTexture){if(ue)if(ce)t.texStorage2D(i.TEXTURE_2D,qe,j,Q.width,Q.height);else{let le=Q.width,Ne=Q.height;for(let Xe=0;Xe<qe;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,j,le,Ne,0,de,L,null),le>>=1,Ne>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),Q.parentNode!==le){le.appendChild(Q),h.add(M),le.onpaint=Ne=>{const Xe=Ne.changedElements;for(const _e of h)Xe.includes(_e.image)&&(_e.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{const Xe=i.RGBA,_e=i.RGBA,rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,_e,rt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ce&&ue){const le=Ge(fe[0]);t.texStorage2D(i.TEXTURE_2D,qe,j,le.width,le.height)}for(let le=0,Ne=fe.length;le<Ne;le++)$=fe[le],ce?Ie&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,de,L,$):t.texImage2D(i.TEXTURE_2D,le,j,de,L,$);M.generateMipmaps=!1}else if(ce){if(ue){const le=Ge(Q);t.texStorage2D(i.TEXTURE_2D,qe,j,le.width,le.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,L,Q)}else t.texImage2D(i.TEXTURE_2D,0,j,de,L,Q);w(M)&&M.mipmapsAutoUpdate===!0&&v(ae),me.__version=he.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function St(T,M,H){if(M.image.length!==6)return;const ae=Be(T,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);const he=n.get(ee);if(ee.version!==he.__version||ae===!0){t.activeTexture(i.TEXTURE0+H);const me=Qe.getPrimaries(Qe.workingColorSpace),J=M.colorSpace===ai?null:Qe.getPrimaries(M.colorSpace),Q=M.colorSpace===ai||me===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const de=M.isCompressedTexture||M.image[0].isCompressedTexture,L=M.image[0]&&M.image[0].isDataTexture,j=[];for(let _e=0;_e<6;_e++)!de&&!L?j[_e]=S(M.image[_e],!0,s.maxCubemapSize):j[_e]=L?M.image[_e].image:M.image[_e],j[_e]=Fe(M,j[_e]);const $=j[0],fe=r.convert(M.format,M.colorSpace),ce=r.convert(M.type);let ue=E(M.internalFormat,fe,ce,M.normalized,M.colorSpace);const Ie=M.isVideoTexture!==!0,qe=he.__version===void 0||ae===!0,le=ee.dataReady;let Ne=b(M,$);De(i.TEXTURE_CUBE_MAP,M);let Xe;if(M.isDepthTexture){if(ue=x(M.format===oi,M.type),qe)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,$.width,$.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,$.width,$.height,0,fe,ce,null)}else if(de){Ie&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,ue,$.width,$.height);for(let _e=0;_e<6;_e++){Xe=j[_e].mipmaps;for(let rt=0;rt<Xe.length;rt++){const Lt=Xe[rt];M.format!==fn?fe!==null?Ie?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt,0,0,Lt.width,Lt.height,fe,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt,ue,Lt.width,Lt.height,0,Lt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt,0,0,Lt.width,Lt.height,fe,ce,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt,ue,Lt.width,Lt.height,0,fe,ce,Lt.data)}}}else{if(Xe=M.mipmaps,Ie&&qe){Xe.length>0&&Ne++;const _e=Ge(j[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,ue,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(L){Ie?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,j[_e].width,j[_e].height,fe,ce,j[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,j[_e].width,j[_e].height,0,fe,ce,j[_e].data);for(let rt=0;rt<Xe.length;rt++){const $n=Xe[rt].image[_e].image;Ie?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt+1,0,0,$n.width,$n.height,fe,ce,$n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt+1,ue,$n.width,$n.height,0,fe,ce,$n.data)}}else{Ie?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,ce,j[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,fe,ce,j[_e]);for(let rt=0;rt<Xe.length;rt++){const Lt=Xe[rt];Ie?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt+1,0,0,fe,ce,Lt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt+1,ue,fe,ce,Lt.image[_e])}}}w(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),he.__version=ee.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function lt(T,M,H,ae,ee,he){const me=r.convert(H.format,H.colorSpace),J=r.convert(H.type),Q=E(H.internalFormat,me,J,H.normalized,H.colorSpace),de=n.get(M),L=n.get(H);if(L.__renderTarget=M,!de.__hasExternalTextures){const j=Math.max(1,M.width>>he),$=Math.max(1,M.height>>he);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,Q,j,$,M.depth,0,me,J,null):t.texImage2D(ee,he,Q,j,$,0,me,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ee,L.__webglTexture,0,mt(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ee,L.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(T,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){const ae=M.depthTexture,ee=ae&&ae.isDepthTexture?ae.type:null,he=x(M.stencilBuffer,ee),me=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(M),he,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(M),he,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,he,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,T)}else{const ae=M.textures;for(let ee=0;ee<ae.length;ee++){const he=ae[ee],me=r.convert(he.format,he.colorSpace),J=r.convert(he.type),Q=E(he.internalFormat,me,J,he.normalized,he.colorSpace);xe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(M),Q,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(T,M,H){const ae=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(M.depthTexture);ee.__renderTarget=M;const he=ae?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),ae?ne(M.depthTexture,0):Z(M.depthTexture,0);const me=ee.__webglTexture,J=mt(M),Q=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,de=M.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===li)xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Q,me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,de,Q,me,0);else if(M.depthTexture.format===oi)xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Q,me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,de,Q,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(T){const M=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const ae=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ae){const ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ae.removeEventListener("dispose",ee)};ae.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=ae}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)It(M.__webglFramebuffer[ae],T,ae);else T.texture.mipmaps.length>0?It(M.__webglFramebuffer[0],T,0):It(M.__webglFramebuffer,T,0);else if(H){M.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ae]),M.__webglDepthbuffer[ae]===void 0)M.__webglDepthbuffer[ae]=i.createRenderbuffer(),Pt(M.__webglDepthbuffer[ae],T,!1);else{const ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Pt(M.__webglDepthbuffer,T,!1);else{const ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(T,M,H){const ae=n.get(T);M!==void 0&&lt(ae.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&an(T)}function ln(T){const M=T.texture,H=n.get(T),ae=n.get(M);T.addEventListener("dispose",U),I(T);const ee=T.textures,he=T.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=M.version,a.memory.textures++),he){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[J][Q]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(me)for(let J=0,Q=ee.length;J<Q;J++){const de=n.get(ee[J]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&xe(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){const Q=ee[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);const de=r.convert(Q.format,Q.colorSpace),L=r.convert(Q.type),j=E(Q.internalFormat,de,L,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),$=mt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,j,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),De(i.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)lt(H.__webglFramebuffer[J][Q],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else lt(H.__webglFramebuffer[J],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(me){for(let J=0,Q=ee.length;J<Q;J++){const de=ee[J],L=n.get(de);let j=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(j=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,L.__webglTexture),De(j,de),lt(H.__webglFramebuffer,T,de,i.COLOR_ATTACHMENT0+J,j,0),w(de)&&v(j)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ae.__webglTexture),De(J,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)lt(H.__webglFramebuffer[Q],T,M,i.COLOR_ATTACHMENT0,J,Q);else lt(H.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,J,0);w(M)?v(J):M.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&an(T)}function F(T){const M=T.textures;for(let H=0,ae=M.length;H<ae;H++){const ee=M[H];if(w(ee)&&ee.mipmapsAutoUpdate===!0){const he=A(T),me=n.get(ee).__webglTexture;t.bindTexture(he,me),v(he),t.unbindTexture()}}}const cn=[];function pt(T){if(T.samples>0){if(xe(T)===!1){const M=T.textures,H=T.width,ae=T.height;let ee=i.COLOR_BUFFER_BIT;const he=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(T),J=M.length>1;if(J)for(let de=0;de<M.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let de=0;de<M.length;de++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[de]);const L=n.get(M[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,H,ae,0,0,H,ae,ee,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+de),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&cn.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let de=0;de<M.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,me.__webglColorRenderbuffer[de]);const L=n.get(M[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function mt(T){return Math.min(s.maxSamples,T.samples)}function xe(T){const M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function bt(T){const M=a.render.frame;u.get(T)!==M&&(u.set(T,M),T.update())}function Fe(T,M){const H=T.colorSpace,ae=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Wr&&H!==ai&&(Qe.getTransfer(H)===at?(ae!==fn||ee!==sn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",H)),M}function Ge(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=k,this.getTextureUnits=B,this.setTextureUnits=te,this.setTexture2D=Z,this.setTexture2DArray=re,this.setTexture3D=oe,this.setTextureCube=ne,this.rebindTextures=on,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=xe,this.dispose=q}function Ux(i,e){function t(n,s=ai){let r;const a=Qe.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return i.BYTE;if(n===Ch)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Yo)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Dh)return i.RGB;if(n===fn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===$o)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===Lr||n===Dr||n===Nr||n===Ur)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===eo||n===to||n===no)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===Hr||n===lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Hr)return r.COMPRESSED_RG11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===Mo||n===yo||n===So||n===bo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_o)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===So)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Eo||n===To)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Ro||n===Vr||n===Co)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kx=`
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

}`;class Ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new qh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new hi({vertexShader:Fx,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bx extends Pi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Ox,p={},S=t.getContextAttributes();let w=null,v=null;const A=[],E=[],x=new Je;let b=null,I=null;const R=new un;R.viewport=new ut;const D=new un;D.viewport=new ut;const U=[R,D],V=new Jf;let C=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Z=A[O];return Z===void 0&&(Z=new xa,A[O]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(O){let Z=A[O];return Z===void 0&&(Z=new xa,A[O]=Z),Z.getGripSpace()},this.getHand=function(O){let Z=A[O];return Z===void 0&&(Z=new xa,A[O]=Z),Z.getHandSpace()};function Y(O){const Z=E.indexOf(O.inputSource);if(Z===-1)return;const re=A[Z];re!==void 0&&(re.update(O.inputSource,O.frame,c||a),re.dispatchEvent({type:O.type,data:O.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ie);for(let O=0;O<A.length;O++){const Z=E[O];Z!==null&&(E[O]=null,A[O].disconnect(Z))}C=null,q=null,m.reset();for(const O in p)delete p[O];if(e.setRenderTarget(w),f=null,d=null,h=null,s=null,v=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),I!==null){const O=I.camera;O.fov=I.fov,O.zoom=I.zoom,O.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,oe=null,ne=null;S.depth&&(ne=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=S.stencil?oi:li,oe=S.stencil?es:Pn);const ye={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Rn(d.textureWidth,d.textureHeight,{format:fn,type:sn,depthTexture:new ts(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Rn(f.framebufferWidth,f.framebufferHeight,{format:fn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(O){for(let Z=0;Z<O.removed.length;Z++){const re=O.removed[Z],oe=E.indexOf(re);oe>=0&&(E[oe]=null,A[oe].disconnect(re))}for(let Z=0;Z<O.added.length;Z++){const re=O.added[Z];let oe=E.indexOf(re);if(oe===-1){for(let ye=0;ye<A.length;ye++)if(ye>=E.length){E.push(re),oe=ye;break}else if(E[ye]===null){E[ye]=re,oe=ye;break}if(oe===-1)break}const ne=A[oe];ne&&ne.connect(re)}}function P(O,Z){Z===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Z.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let Z=O.near,re=O.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(re=m.depthFar)),V.near=D.near=R.near=Z,V.far=D.far=R.far=re,(C!==V.near||q!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),C=V.near,q=V.far),V.layers.mask=O.layers.mask|6,R.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;const oe=O.parent,ne=V.cameras;P(V,oe);for(let ye=0;ye<ne.length;ye++)P(ne[ye],oe);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&O.isPerspectiveCamera&&(I={camera:O,fov:O.fov,zoom:O.zoom}),k(O,V,oe)};function k(O,Z,re){re===null?O.matrix.copy(Z.matrixWorld):(O.matrix.copy(re.matrixWorld),O.matrix.invert(),O.matrix.multiply(Z.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Z.projectionMatrix),O.projectionMatrixInverse.copy(Z.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Po*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(O){return p[O]};let B=null;function te(O,Z){if(u=Z.getViewerPose(c||a),g=Z,u!==null){const re=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let oe=!1;re.length!==V.cameras.length&&(V.cameras.length=0,oe=!0);for(let be=0;be<re.length;be++){const De=re[be];let Be=null;if(f!==null)Be=f.getViewport(De);else{const Ke=h.getViewSubImage(d,De);Be=Ke.viewport,be===0&&(e.setRenderTargetTextures(v,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(v))}let Re=U[be];Re===void 0&&(Re=new un,Re.layers.enable(be),Re.viewport=new ut,U[be]=Re),Re.matrix.fromArray(De.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(De.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Be.x,Be.y,Be.width,Be.height),be===0&&(V.matrix.copy(Re.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),oe===!0&&V.cameras.push(Re)}const ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const be=h.getDepthInformation(re[0]);be&&be.isValid&&be.texture&&m.init(be,s.renderState)}if(ne&&ne.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let be=0;be<re.length;be++){const De=re[be].camera;if(De){let Be=p[De];Be||(Be=new qh,p[De]=Be);const Re=h.getCameraImage(De);Be.sourceTexture=Re}}}}for(let re=0;re<A.length;re++){const oe=E[re],ne=A[re];oe!==null&&ne!==void 0&&ne.update(oe,Z,c||a)}B&&B(O,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const se=new iu;se.setAnimationLoop(te),this.setAnimationLoop=function(O){B=O},this.dispose=function(){}}}const zx=new We,fu=new Ve;fu.set(-1,0,0,0,1,0,0,0,1);function Gx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,w,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),w=S.envMap,v=S.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hx(i,e,t,n){let s={},r={};function a(S,w){const v=w.program;n.uniformBlockBinding(S,v,s[S.id])}function o(S,w){let v=s[S.id];v===void 0&&(g(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",m));const A=w.program;n.updateUBOMapping(S,A);const E=e.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){const w=i.createBuffer(),v=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(S){const w=s[S.id],v=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,x=v.length;E<x;E++){const b=v[E];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)u(b[I],E,I,A);else u(b,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,w,v,A){if(d(S,w,v,A)===!0){const E=S.__offset,x=S.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){const R=x[I],D=_(R,!0);h(R,S.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function h(S,w,v){typeof S=="number"||typeof S=="boolean"?w[v]=S:S.isMatrix3?(w[v]=S.elements[0],w[v+1]=S.elements[1],w[v+2]=S.elements[2],w[v+3]=0,w[v+4]=S.elements[3],w[v+5]=S.elements[4],w[v+6]=S.elements[5],w[v+7]=0,w[v+8]=S.elements[6],w[v+9]=S.elements[7],w[v+10]=S.elements[8],w[v+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-v),v):S.toArray(w,v)}function d(S,w,v,A){const E=S.value,x=w+"_"+v;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);const b=A[x];let I=!1;for(let R=0;R<E.length;R++)f(E[R],b,R)===!0&&(I=!0);return I}return f(E,A,x)}function f(S,w,v){if(w[v]===void 0)return typeof S=="number"||typeof S=="boolean"?w[v]=S:ArrayBuffer.isView(S)?w[v]=S.slice():w[v]=S.clone(),!0;{const A=w[v];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return w[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function g(S){const w=S.uniforms;let v=0;const A=16;for(let x=0,b=w.length;x<b;x++){const I=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,D=I.length;R<D;R++){const U=I[R],V=Array.isArray(U.value)?U.value:[U.value],C=Array.isArray(w[x])||Array.isArray(U.value);let q=v;for(let X=0,ie=V.length;X<ie;X++){const P=V[X],k=_(P,C),B=v%A,te=B%k.boundary,se=B+te;v+=te,se!==0&&A-se<k.storage&&(v+=A-se),X===0&&(q=v),v+=k.storage}const Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((v-q)/Float32Array.BYTES_PER_ELEMENT),U.__offset=q}}const E=v%A;return E>0&&(v+=A-E),S.__size=v,S.__cache={},this}function _(S,w){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(S){const w=S.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}const Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bn=null;function Wx(){return bn===null&&(bn=new rl(Vx,16,16,Ri,In),bn.name="DFG_LUT",bn.minFilter=$t,bn.magFilter=$t,bn.wrapS=Tn,bn.wrapT=Tn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}class Xx{constructor(e={}){const{canvas:t=Hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=sn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=f,m=new Set([jo,Qo,Jo]),p=new Set([sn,Pn,Ds,es,Ko,Zo]),S=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let A=null,E=null;const x=[],b=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,U=null,V=null,C=null,q=null;this._outputColorSpace=Et;let Y=0,X=0,ie=null,P=-1,k=null;const B=new ut,te=new ut;let se=null;const O=new Ue(0);let Z=0,re=t.width,oe=t.height,ne=1,ye=null,ke=null;const be=new ut(0,0,re,oe),De=new ut(0,0,re,oe);let Be=!1;const Re=new ks,Ke=new ol;let ft=!1,St=!1;const lt=new We,Pt=new z,It=new ut,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let on=!1;function ln(){return ie===null?ne:1}let F=n;function cn(y,N){return t.getContext(y,N)}let pt,mt,xe,bt,Fe,Ge,T,M,H,ae,ee,he,me,J,Q,de,L,j,$,fe,ce,ue,Ie;try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xo}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),F===null){const N="webgl2";if(F=cn(N,y),F===null)throw cn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(y){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),it("WebGLRenderer: "+y.message),y}function qe(){pt=new Kg(F),pt.init(),ce=new Ux(F,pt),mt=new kg(F,pt,e,ce),xe=new Dx(F,pt),mt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),V=F.createFramebuffer(),C=F.createFramebuffer(),q=F.createFramebuffer(),bt=new Jg(F),Fe=new vx,Ge=new Nx(F,pt,xe,Fe,mt,ce,bt),T=new Yg(R),M=new jf(F),ue=new Ug(F,M),H=new Zg(F,M,bt,ue),ae=new jg(F,H,M,ue,bt),j=new Qg(F,mt,Ge),Q=new Og(Fe),ee=new _x(R,T,pt,mt,ue,Q),he=new Gx(R,Fe),me=new yx,J=new Ax(pt),L=new Ng(R,T,xe,ae,g,l),de=new Lx(R,ae,mt),Ie=new Hx(F,bt,mt,xe),$=new Fg(F,pt,bt),fe=new $g(F,pt,bt),bt.programs=ee.programs,R.capabilities=mt,R.extensions=pt,R.properties=Fe,R.renderLists=me,R.shadowMap=de,R.state=xe,R.info=bt}_!==sn&&(I=new t0(_,t.width,t.height,o,s,r));const le=new Bx(R,F);this.xr=le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const y=pt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=pt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(y){y!==void 0&&(ne=y,this.setSize(re,oe,!1))},this.getSize=function(y){return y.set(re,oe)},this.setSize=function(y,N,K=!0){if(le.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}re=y,oe=N,t.width=Math.floor(y*ne),t.height=Math.floor(N*ne),K===!0&&(t.style.width=y+"px",t.style.height=N+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(re*ne,oe*ne).floor()},this.setDrawingBufferSize=function(y,N,K){re=y,oe=N,ne=K,t.width=Math.floor(y*K),t.height=Math.floor(N*K),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(_===sn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(B)},this.getViewport=function(y){return y.copy(be)},this.setViewport=function(y,N,K,G){y.isVector4?be.set(y.x,y.y,y.z,y.w):be.set(y,N,K,G),xe.viewport(B.copy(be).multiplyScalar(ln()).round())},this.getScissor=function(y){return y.copy(De)},this.setScissor=function(y,N,K,G){y.isVector4?De.set(y.x,y.y,y.z,y.w):De.set(y,N,K,G),xe.scissor(te.copy(De).multiplyScalar(ln()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(y){xe.setScissorTest(Be=y)},this.setOpaqueSort=function(y){ye=y},this.setTransparentSort=function(y){ke=y},this.getClearColor=function(y){return y.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,K=!0){let G=0;if(y){let W=!1;if(ie!==null){const ge=ie.texture.format;W=m.has(ge)}if(W){const ge=ie.texture.type,we=p.has(ge),pe=L.getClearColor(),Me=L.getClearAlpha(),Ce=pe.r,He=pe.g,Ze=pe.b;we?(S[0]=Ce,S[1]=He,S[2]=Ze,S[3]=Me,F.clearBufferuiv(F.COLOR,0,S)):(w[0]=Ce,w[1]=He,w[2]=Ze,w[3]=Me,F.clearBufferiv(F.COLOR,0,w))}else G|=F.COLOR_BUFFER_BIT}N&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),U=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),L.dispose(),me.dispose(),J.dispose(),Ge.dispose(),Fe.dispose(),T.dispose(),ae.dispose(),H.dispose(),ue.dispose(),Ie.dispose(),ee.dispose(),le.dispose(),le.removeEventListener("sessionstart",Al),le.removeEventListener("sessionend",Rl),pi.stop()};function Ne(y){y.preventDefault(),Vl("WebGLRenderer: Context Lost."),D=!0}function Xe(){Vl("WebGLRenderer: Context Restored."),D=!1;const y=bt.autoReset,N=de.enabled,K=de.autoUpdate,G=de.needsUpdate,W=de.type;qe(),bt.autoReset=y,de.enabled=N,de.autoUpdate=K,de.needsUpdate=G,de.type=W}function _e(y){it("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function rt(y){const N=y.target;N.removeEventListener("dispose",rt),Lt(N)}function Lt(y){$n(y),Fe.remove(y)}function $n(y){const N=Fe.get(y).programs;N!==void 0&&(N.forEach(function(K){ee.releaseProgram(K)}),y.isShaderMaterial&&ee.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,K,G,W,ge){N===null&&(N=an);const we=W.isMesh&&W.matrixWorld.determinantAffine()<0,pe=sd(y,N,K,G,W);xe.setMaterial(G,we);let Me=K.index,Ce=1;if(G.wireframe===!0){if(Me=H.getWireframeAttribute(K),Me===void 0)return;Ce=2}const He=K.drawRange,Ze=K.attributes.position;let Te=He.start*Ce,$e=(He.start+He.count)*Ce;ge!==null&&(Te=Math.max(Te,ge.start*Ce),$e=Math.min($e,(ge.start+ge.count)*Ce)),Me!==null?(Te=Math.max(Te,0),$e=Math.min($e,Me.count)):Ze!=null&&(Te=Math.max(Te,0),$e=Math.min($e,Ze.count));const Mt=$e-Te;if(Mt<0||Mt===1/0)return;ue.setup(W,G,pe,K,Me);let ht,ct=$;if(Me!==null&&(ht=M.get(Me),ct=fe,ct.setIndex(ht)),W.isMesh)G.wireframe===!0?(xe.setLineWidth(G.wireframeLinewidth*ln()),ct.setMode(F.LINES)):ct.setMode(F.TRIANGLES);else if(W.isLine){let Gt=G.linewidth;Gt===void 0&&(Gt=1),xe.setLineWidth(Gt*ln()),W.isLineSegments?ct.setMode(F.LINES):W.isLineLoop?ct.setMode(F.LINE_LOOP):ct.setMode(F.LINE_STRIP)}else W.isPoints?ct.setMode(F.POINTS):W.isSprite&&ct.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))ct.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Gt=W._multiDrawStarts,Ae=W._multiDrawCounts,qt=W._multiDrawCount,nt=Me?M.get(Me).bytesPerElement:1,mi=Fe.get(G).currentProgram.getUniforms();for(let Ht=0;Ht<qt;Ht++)mi.setValue(F,"_gl_DrawID",Ht),ct.render(Gt[Ht]/nt,Ae[Ht])}else if(W.isInstancedMesh)ct.renderInstances(Te,Mt,W.count);else if(K.isInstancedBufferGeometry){const Gt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ae=Math.min(K.instanceCount,Gt);ct.renderInstances(Te,Mt,Ae)}else ct.render(Te,Mt)};function Tl(y,N,K,G){U!==null&&y.isNodeMaterial&&U.setObject(G,y),ft===!0&&Q.setState(y,K,!1),y.transparent===!0&&y.side===nn&&y.forceSinglePass===!1?(y.side=Jt,y.needsUpdate=!0,hs(y,N,G),y.side=Ti,y.needsUpdate=!0,hs(y,N,G),y.side=nn):hs(y,N,G)}this.compile=function(y,N,K=null){K===null&&(K=y),U!==null&&U.renderStart(y,N,K),E=J.get(K),E.init(N),b.push(E),K.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),y!==K&&y.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),St=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,St),ft===!0&&Q.setGlobalState(this.clippingPlanes,N),U!==null&&de.render(E.state.shadowsArray,K,N);const G=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ge=W.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){const pe=ge[we];Tl(pe,K,N,W),G.add(pe)}else Tl(ge,K,N,W),G.add(ge)}),E=b.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(y,N,K=null){const G=this.compile(y,N,K);return new Promise(W=>{function ge(){if(G.forEach(function(we){const Me=Fe.get(we).currentProgram;(Me===void 0||Me.isReady())&&G.delete(we)}),G.size===0){W(y);return}setTimeout(ge,10)}pt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let sa=null;function nd(y){sa&&sa(y)}function Al(){pi.stop()}function Rl(){pi.start()}const pi=new iu;pi.setAnimationLoop(nd),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(y){sa=y,le.setAnimationLoop(y),y===null?pi.stop():pi.start()},le.addEventListener("sessionstart",Al),le.addEventListener("sessionend",Rl),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(y,N);const K=le.enabled===!0&&le.isPresenting===!0,G=I!==null&&(ie===null||K)&&I.begin(R,ie);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,N,ie),E=J.get(y,b.length),E.init(N),E.state.textureUnits=Ge.getTextureUnits(),b.push(E),lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ke.setFromArrayCamera(N):Re.setFromProjectionMatrix(lt,vn,N.reversedDepth),St=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,St),A=me.get(y,x.length),A.init(),x.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const we=R.xr.getDepthSensingMesh();we!==null&&ra(we,N,-1/0,R.sortObjects)}ra(y,N,0,R.sortObjects),A.finish(),U!==null&&U.updateLights(E.state.lightsArray),R.sortObjects===!0&&A.sort(ye,ke),on=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,on&&L.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),ft===!0&&Q.beginShadows();const W=E.state.shadowsArray;if(de.render(W,y,N),ft===!0&&Q.endShadows(),(G&&I.hasRenderPass())===!1){const we=A.opaque,pe=A.transmissive;if(E.setupLights(),N.isArrayCamera){const Me=N.cameras;if(pe.length>0)for(let Ce=0,He=Me.length;Ce<He;Ce++){const Ze=Me[Ce];Pl(we,pe,y,Ze)}on&&L.render(y);for(let Ce=0,He=Me.length;Ce<He;Ce++){const Ze=Me[Ce];Cl(A,y,Ze,Ze.viewport)}}else pe.length>0&&Pl(we,pe,y,N),on&&L.render(y),Cl(A,y,N)}ie!==null&&X===0&&(Ge.updateMultisampleRenderTarget(ie),Ge.updateRenderTargetMipmap(ie)),G&&I.end(R),y.isScene===!0&&y.onAfterRender(R,y,N),ue.resetDefaultState(),P=-1,k=null,b.pop(),b.length>0?(E=b[b.length-1],Ge.setTextureUnits(E.state.textureUnits),ft===!0&&Q.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,U!==null&&U.renderEnd()};function ra(y,N,K,G){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)K=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){const we=N.isArrayCamera?Ke:Re;if(!y.frustumCulled||y.intersectsFrustum(we)){G&&It.setFromMatrixPosition(y.matrixWorld).applyMatrix4(lt);const pe=ae.update(y),Me=y.material;Me.visible&&A.push(y,pe,Me,K,It.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){const we=N.isArrayCamera?Ke:Re;if(!y.frustumCulled||y.intersectsFrustum(we)){const pe=ae.update(y),Me=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),It.copy(y.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),It.copy(pe.boundingSphere.center)),It.applyMatrix4(y.matrixWorld).applyMatrix4(lt)),Array.isArray(Me)){const Ce=pe.groups;for(let He=0,Ze=Ce.length;He<Ze;He++){const Te=Ce[He],$e=Me[Te.materialIndex];$e&&$e.visible&&A.push(y,pe,$e,K,It.z,Te,N)}}else Me.visible&&A.push(y,pe,Me,K,It.z,null,N)}}}const ge=y.children;for(let we=0,pe=ge.length;we<pe;we++)ra(ge[we],N,K,G)}function Cl(y,N,K,G){const{opaque:W,transmissive:ge,transparent:we}=y;E.setupLightsView(K),ft===!0&&Q.setGlobalState(R.clippingPlanes,K),G&&xe.viewport(B.copy(G)),W.length>0&&Qs(W,N,K),ge.length>0&&Qs(ge,N,K),we.length>0&&Qs(we,N,K),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Pl(y,N,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){const Te=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Rn(1,1,{generateMipmaps:!0,type:Te?In:sn,minFilter:Vn,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const ge=E.state.transmissionRenderTarget[G.id],we=G.viewport||B;ge.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);const pe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(O),Z=R.getClearAlpha(),Z<1&&R.setClearColor(16777215,.5),R.clear(),on&&L.render(K);const He=R.toneMapping;R.toneMapping=Wn;const Ze=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),ft===!0&&Q.setGlobalState(R.clippingPlanes,G),Qs(y,K,G),Ge.updateMultisampleRenderTarget(ge),Ge.updateRenderTargetMipmap(ge),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let $e=0,Mt=N.length;$e<Mt;$e++){const ht=N[$e],{object:ct,geometry:Gt,material:Ae,group:qt}=ht;if(Ae.side===nn&&ct.layers.test(G.layers)){const nt=Ae.side;Ae.side=Jt,Ae.needsUpdate=!0,Il(ct,K,G,Gt,Ae,qt),Ae.side=nt,Ae.needsUpdate=!0,Te=!0}}Te===!0&&(Ge.updateMultisampleRenderTarget(ge),Ge.updateRenderTargetMipmap(ge))}R.setRenderTarget(pe,Me,Ce),R.setClearColor(O,Z),Ze!==void 0&&(G.viewport=Ze),R.toneMapping=He}function Qs(y,N,K){const G=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ge=y.length;W<ge;W++){const we=y[W],{object:pe,geometry:Me,group:Ce}=we;let He=we.material;He.allowOverride===!0&&G!==null&&(He=G),pe.layers.test(K.layers)&&Il(pe,N,K,Me,He,Ce)}}function Il(y,N,K,G,W,ge){U!==null&&W.isNodeMaterial&&U.setObject(y,W),y.onBeforeRender(R,N,K,G,W,ge),y.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(R,N,K,G,y,ge),W.transparent===!0&&W.side===nn&&W.forceSinglePass===!1?(W.side=Jt,W.needsUpdate=!0,R.renderBufferDirect(K,N,G,W,y,ge),W.side=Ti,W.needsUpdate=!0,R.renderBufferDirect(K,N,G,W,y,ge),W.side=nn):R.renderBufferDirect(K,N,G,W,y,ge),y.onAfterRender(R,N,K,G,W,ge)}function Ll(y){let N=0;for(const K of y)K.texture!==null&&N++;return N}function hs(y,N,K){N.isScene!==!0&&(N=an);const G=Fe.get(y),W=E.state.lights,ge=E.state.shadowsArray,we=W.state.version,pe=ee.getParameters(y,W.state,ge,N,K,E.state.lightProbeGridArray),Me=ee.getProgramCacheKey(pe);let Ce=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;const He=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=T.get(y.envMap||G.environment,He),G.envMapRotation=G.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Ce===void 0&&(y.addEventListener("dispose",rt),Ce=new Map,G.programs=Ce,G.programVariants=new Map);let Ze=Ce.get(Me);if(Ze!==void 0){if(G.currentProgram===Ze&&G.lightsStateVersion===we)return Nl(y,pe),Ze}else pe.uniforms=ee.getUniforms(y),U!==null&&y.isNodeMaterial&&U.build(y,K,pe),y.onBeforeCompile(pe,R),Ze=ee.acquireProgram(pe,Me),Ce.set(Me,Ze),G.uniforms=pe.uniforms;const Te=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Te.clippingPlanes=Q.uniform),Nl(y,pe),G.needsLights=ad(y),G.lightsStateVersion=we,G.needsLights&&(Te.ambientLightColor.value=W.state.ambient,Te.lightProbe.value=W.state.probe,Te.sunLights.value=W.state.sun,Te.sunLightShadows.value=W.state.sunShadow,Te.directionalLights.value=W.state.directional,Te.directionalLightShadows.value=W.state.directionalShadow,Te.spotLights.value=W.state.spot,Te.spotLightShadows.value=W.state.spotShadow,Te.rectAreaLights.value=W.state.rectArea,Te.ltc_1.value=W.state.rectAreaLTC1,Te.ltc_2.value=W.state.rectAreaLTC2,Te.pointLights.value=W.state.point,Te.pointLightShadows.value=W.state.pointShadow,Te.hemisphereLights.value=W.state.hemi,Te.sunShadowMatrix.value=W.state.sunShadowMatrix,Te.sunShadowCascade.value=W.state.sunShadowCascade,Te.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Te.spotLightMatrix.value=W.state.spotLightMatrix,Te.spotLightMap.value=W.state.spotLightMap,Te.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Ll(E.state.lightProbeGridArray),G.currentProgram=Ze,G.uniformsList=null,Ze}function id(y,N,K,G,W){const ge=Fe.get(y),we=ge.currentProgram.id+","+G+","+W;let pe=ge.programVariants.get(we);return pe===void 0?(pe=hs(y,N,K),ge.programVariants.set(we,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=G,ge.toneMapping=W),pe}function Dl(y){if(y.uniformsList===null){const N=y.currentProgram.getUniforms();y.uniformsList=Or.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Nl(y,N){const K=Fe.get(y);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function sd(y,N,K,G,W){N.isScene!==!0&&(N=an),Ge.resetTextureUnits();const ge=N.fog,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,pe=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Qe.workingColorSpace,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ce=T.get(G.envMap||we,Me),He=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ze=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Te=!!K.morphAttributes.position,$e=!!K.morphAttributes.normal,Mt=!!K.morphAttributes.color;let ht=Wn;G.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ht=R.toneMapping);const ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Gt=ct!==void 0?ct.length:0,Ae=Fe.get(G),qt=E.state.lights;if(ft===!0&&(St===!0||y!==k)){const gt=y===k&&G.id===P;Q.setState(G,y,gt)}let nt=!1,mi=!1;G.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==qt.state.version||W.isBatchedMesh&&Ae.batching===!1||!W.isBatchedMesh&&Ae.batching===!0||W.isBatchedMesh&&Ae.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ae.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ae.instancing===!1||!W.isInstancedMesh&&Ae.instancing===!0||W.isSkinnedMesh&&Ae.skinning===!1||!W.isSkinnedMesh&&Ae.skinning===!0||W.isInstancedMesh&&Ae.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ae.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ae.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ae.instancingMorph===!1&&W.morphTexture!==null||Ae.envMap!==Ce||G.fog===!0&&Ae.fog!==ge||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Q.numPlanes||Ae.numIntersection!==Q.numIntersection)||Ae.vertexAlphas!==He||Ae.vertexTangents!==Ze||Ae.morphTargets!==Te||Ae.morphNormals!==$e||Ae.morphColors!==Mt||Ae.morphTargetsCount!==Gt||Ae.numLightProbeGrids!==Ll(E.state.lightProbeGridArray)?nt=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==ht)&&(mi=!0):(nt=!0,Ae.__version=G.version);let Ht=Ae.currentProgram;(nt===!0||mi===!0)&&(Ht=mi===!0?id(G,N,W,pe,ht):hs(G,N,W),U&&G.isNodeMaterial&&U.onUpdateProgram(G,Ht,Ae));let js=!1,Jn=!1,gi=!1;const et=Ht.getUniforms(),kt=Ae.uniforms;if(xe.useProgram(Ht.program)&&(js=!0,Jn=!0,gi=!0),G.id!==P&&(P=G.id,Jn=!0),js||k!==y){xe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),et.setValue(F,"projectionMatrix",y.projectionMatrix),et.setValue(F,"viewMatrix",y.matrixWorldInverse);const Dt=et.map.cameraPosition;Dt!==void 0&&Dt.setValue(F,Pt.setFromMatrixPosition(y.matrixWorld)),mt.logarithmicDepthBuffer&&et.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&et.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),k!==y&&(k=y,Jn=!0,gi=!0)}if(Ae.needsLights&&(qt.state.sunShadowMap.length>0&&et.setValue(F,"sunShadowMap",qt.state.sunShadowMap,Ge),qt.state.directionalShadowMap.length>0&&et.setValue(F,"directionalShadowMap",qt.state.directionalShadowMap,Ge),qt.state.spotShadowMap.length>0&&et.setValue(F,"spotShadowMap",qt.state.spotShadowMap,Ge),qt.state.pointShadowMap.length>0&&et.setValue(F,"pointShadowMap",qt.state.pointShadowMap,Ge)),W.isSkinnedMesh){et.setOptional(F,W,"bindMatrix"),et.setOptional(F,W,"bindMatrixInverse");const gt=W.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),et.setValue(F,"boneTexture",gt.boneTexture,Ge))}W.isBatchedMesh&&(et.setOptional(F,W,"batchingTexture"),et.setValue(F,"batchingTexture",W._matricesTexture,Ge),et.setOptional(F,W,"batchingIdTexture"),et.setValue(F,"batchingIdTexture",W._indirectTexture,Ge),et.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&et.setValue(F,"batchingColorTexture",W._colorsTexture,Ge));const pn=K.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&j.update(W,K,Ht),(Jn||Ae.receiveShadow!==W.receiveShadow)&&(Ae.receiveShadow=W.receiveShadow,et.setValue(F,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(kt.envMapIntensity.value=N.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Wx()),Jn){if(et.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&rd(kt,gi),ge&&G.fog===!0&&he.refreshFogUniforms(kt,ge),he.refreshMaterialUniforms(kt,G,ne,oe,E.state.transmissionRenderTarget[y.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const gt=v;let Dt=0;for(const Un of E.state.lightProbeGridArray)Un.texture!==null&&(gt.textures[Dt]=Un.texture,gt.min[Dt]=Un.boundingBox.min,gt.max[Dt]=Un.boundingBox.max,gt.resolution[Dt]=Un.resolution,Dt++);for(const Un in gt)gt[Un].length=Dt;kt.probesSH.value=gt.textures,kt.probesMin.value=gt.min,kt.probesMax.value=gt.max,kt.probesResolution.value=gt.resolution}Or.upload(F,Dl(Ae),kt,Ge)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Or.upload(F,Dl(Ae),kt,Ge),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&et.setValue(F,"center",W.center),et.setValue(F,"modelViewMatrix",W.modelViewMatrix),et.setValue(F,"normalMatrix",W.normalMatrix),et.setValue(F,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){const gt=G.uniformsGroups;for(let Dt=0,Un=gt.length;Dt<Un;Dt++){const Fl=gt[Dt];Ie.update(Fl,Ht),Ie.bind(Fl,Ht)}}return Ht}function rd(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function ad(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(y,N,K){const G=Fe.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Fe.get(y.texture).__webglTexture=N,Fe.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){const K=Fe.get(y);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,K=0){ie=y,Y=N,X=K;let G=null,W=!1,ge=!1;if(y){const pe=Fe.get(y);if(pe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(F.FRAMEBUFFER,pe.__webglFramebuffer),B.copy(y.viewport),te.copy(y.scissor),se=y.scissorTest,xe.viewport(B),xe.scissor(te),xe.setScissorTest(se),P=-1;return}else if(pe.__webglFramebuffer===void 0)Ge.setupRenderTarget(y);else if(pe.__hasExternalTextures)Ge.rebindTextures(y,Fe.get(y.texture).__webglTexture,Fe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const He=y.depthTexture;if(pe.__boundDepthTexture!==He){if(He!==null&&Fe.has(He)&&(y.width!==He.image.width||y.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(y)}}const Me=y.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ge=!0);const Ce=Fe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ce[N])?G=Ce[N][K]:G=Ce[N],W=!0):y.samples>0&&Ge.useMultisampledRTT(y)===!1?G=Fe.get(y).__webglMultisampledFramebuffer:Array.isArray(Ce)?G=Ce[K]:G=Ce,B.copy(y.viewport),te.copy(y.scissor),se=y.scissorTest}else B.copy(be).multiplyScalar(ne).floor(),te.copy(De).multiplyScalar(ne).floor(),se=Be;if(K!==0&&(G=V),xe.bindFramebuffer(F.FRAMEBUFFER,G)&&xe.drawBuffers(y,G),xe.viewport(B),xe.scissor(te),xe.setScissorTest(se),W){const pe=Fe.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,pe.__webglTexture,K)}else if(ge){const pe=N;for(let Me=0;Me<y.textures.length;Me++){const Ce=Fe.get(y.textures[Me]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,K,pe)}}else if(y!==null&&K!==0){const pe=Fe.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,K)}P=-1};function Ul(y){const N=Fe.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=mt.textureFormatReadable(y.format),N.__typeReadable=mt.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,K,G,W,ge,we,pe=0){if(!(y&&y.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me){xe.bindFramebuffer(F.FRAMEBUFFER,Me);try{const Ce=y.textures[pe],He=Ce.format,Ze=Ce.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pe);const Te=Ul(Ce);if(Te.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-G&&K>=0&&K<=y.height-W&&F.readPixels(N,K,G,W,ce.convert(He),ce.convert(Ze),ge)}finally{const Ce=ie!==null?Fe.get(ie).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(y,N,K,G,W,ge,we,pe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me)if(N>=0&&N<=y.width-G&&K>=0&&K<=y.height-W){xe.bindFramebuffer(F.FRAMEBUFFER,Me);const Ce=y.textures[pe],He=Ce.format,Ze=Ce.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pe);const Te=Ul(Ce);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,$e),F.bufferData(F.PIXEL_PACK_BUFFER,ge.byteLength,F.STREAM_READ),F.readPixels(N,K,G,W,ce.convert(He),ce.convert(Ze),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Mt=ie!==null?Fe.get(ie).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Mt);const ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Vd(F,ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,$e),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ge),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer($e),F.deleteSync(ht),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,K=0){const G=Math.pow(2,-K),W=Math.floor(y.image.width*G),ge=Math.floor(y.image.height*G),we=N!==null?N.x:0,pe=N!==null?N.y:0;Ge.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,we,pe,W,ge),xe.unbindTexture()},this.copyTextureToTexture=function(y,N,K=null,G=null,W=0,ge=0){let we,pe,Me,Ce,He,Ze,Te,$e,Mt;const ht=y.isCompressedTexture?y.mipmaps[ge]:y.image;if(K!==null)we=K.max.x-K.min.x,pe=K.max.y-K.min.y,Me=K.isBox3?K.max.z-K.min.z:1,Ce=K.min.x,He=K.min.y,Ze=K.isBox3?K.min.z:0;else{const et=Math.pow(2,-W);we=Math.floor(ht.width*et),pe=Math.floor(ht.height*et),y.isDataArrayTexture?Me=ht.depth:y.isData3DTexture?Me=Math.floor(ht.depth*et):Me=1,Ce=0,He=0,Ze=0}G!==null?(Te=G.x,$e=G.y,Mt=G.z):(Te=0,$e=0,Mt=0);const ct=ce.convert(N.format),Gt=ce.convert(N.type);let Ae;N.isData3DTexture?(Ge.setTexture3D(N,0),Ae=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),Ae=F.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),Ae=F.TEXTURE_2D),xe.activeTexture(F.TEXTURE0),xe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),xe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xe.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const qt=xe.getParameter(F.UNPACK_ROW_LENGTH),nt=xe.getParameter(F.UNPACK_IMAGE_HEIGHT),mi=xe.getParameter(F.UNPACK_SKIP_PIXELS),Ht=xe.getParameter(F.UNPACK_SKIP_ROWS),js=xe.getParameter(F.UNPACK_SKIP_IMAGES);xe.pixelStorei(F.UNPACK_ROW_LENGTH,ht.width),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht.height),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ce),xe.pixelStorei(F.UNPACK_SKIP_ROWS,He),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,Ze);const Jn=y.isDataArrayTexture||y.isData3DTexture,gi=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){const et=Fe.get(y),kt=Fe.get(N),pn=Fe.get(et.__renderTarget),gt=Fe.get(kt.__renderTarget);xe.bindFramebuffer(F.READ_FRAMEBUFFER,pn.__webglFramebuffer),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Dt=0;Dt<Me;Dt++)Jn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(y).__webglTexture,W,Ze+Dt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(N).__webglTexture,ge,Mt+Dt)),F.blitFramebuffer(Ce,He,Ce+we,He+pe,Te,$e,Te+we,$e+pe,F.DEPTH_BUFFER_BIT,F.NEAREST);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||Fe.has(y)){const et=Fe.get(y),kt=Fe.get(N);xe.bindFramebuffer(F.READ_FRAMEBUFFER,C),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let pn=0;pn<Me;pn++)Jn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.__webglTexture,W,Ze+pn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,et.__webglTexture,W),gi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.__webglTexture,ge,Mt+pn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,ge),W!==0?F.blitFramebuffer(Ce,He,Ce+we,He+pe,Te,$e,Te+we,$e+pe,F.COLOR_BUFFER_BIT,F.NEAREST):gi?F.copyTexSubImage3D(Ae,ge,Te,$e,Mt+pn,Ce,He,we,pe):F.copyTexSubImage2D(Ae,ge,Te,$e,Ce,He,we,pe);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else gi?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Ae,ge,Te,$e,Mt,we,pe,Me,ct,Gt,ht.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,ge,Te,$e,Mt,we,pe,Me,ct,ht.data):F.texSubImage3D(Ae,ge,Te,$e,Mt,we,pe,Me,ct,Gt,ht):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ge,Te,$e,we,pe,ct,Gt,ht.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ge,Te,$e,ht.width,ht.height,ct,ht.data):F.texSubImage2D(F.TEXTURE_2D,ge,Te,$e,we,pe,ct,Gt,ht);xe.pixelStorei(F.UNPACK_ROW_LENGTH,qt),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,nt),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,mi),xe.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,js),ge===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Ae),xe.unbindTexture()},this.initRenderTarget=function(y){Fe.get(y).__webglFramebuffer===void 0&&Ge.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ge.setTextureCube(y,0):y.isData3DTexture?Ge.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ge.setTexture2DArray(y,0):Ge.setTexture2D(y,0),xe.unbindTexture()},this.resetState=function(){Y=0,X=0,ie=null,xe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const Xc=10,qx=350,Xi=56;class Yx{constructor(e,t){this.el=e,this.stickBase=t,this.stickKnob=t.querySelector(".knob"),e.addEventListener("pointerdown",n=>this.down(n)),window.addEventListener("pointermove",n=>this.move(n),{passive:!1}),window.addEventListener("pointerup",n=>this.up(n,!1)),window.addEventListener("pointercancel",n=>this.up(n,!0)),window.addEventListener("keydown",n=>this.key(n,!0)),window.addEventListener("keyup",n=>this.key(n,!1)),window.addEventListener("blur",()=>this.clear()),e.addEventListener("contextmenu",n=>n.preventDefault())}enabled=!1;keys=new Set;ptrs=new Map;lookDX=0;lookDY=0;stick={x:0,y:0};pull=0;onTap=()=>{};onInteractKey=()=>{};onPauseKey=()=>{};onCardKey=()=>{};onOtherKey=()=>!1;stickBase;stickKnob;down(e){if(!this.enabled)return;e.preventDefault();const t=this.el.getBoundingClientRect(),n=e.pointerType!=="mouse",s=[...this.ptrs.values()].some(o=>o.kind==="stick"),a=n&&e.clientX<t.width*.5&&!s?"stick":"look";if(!(e.pointerType==="mouse"&&e.button!==0)){this.ptrs.set(e.pointerId,{id:e.pointerId,kind:a,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,t0:e.timeStamp,moved:0,type:e.pointerType});try{this.el.setPointerCapture(e.pointerId)}catch{}a==="stick"&&(this.stickBase.classList.add("active"),this.stickBase.style.left=e.clientX-Xi+"px",this.stickBase.style.top=e.clientY-Xi+"px",this.stickBase.style.bottom="auto",this.setKnob(0,0))}}move(e){const t=this.ptrs.get(e.pointerId);if(!t)return;const n=e.clientX-t.x,s=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,t.moved=Math.max(t.moved,Math.hypot(t.x-t.x0,t.y-t.y0)),t.kind==="look"){if(t.moved>Xc||t.type==="mouse"){const r=t.type==="mouse"?.0036:.0055;this.lookDX+=n*r,this.lookDY+=s*r}}else{let r=(t.x-t.x0)/Xi,a=(t.y-t.y0)/Xi;const o=Math.hypot(r,a);this.pull=o,o>1&&(r/=o,a/=o),this.stick.x=r,this.stick.y=a,this.setKnob(r*Xi,a*Xi)}}up(e,t){const n=this.ptrs.get(e.pointerId);if(!n)return;this.ptrs.delete(e.pointerId),n.kind==="stick"&&this.resetStick();const s=e.timeStamp-n.t0<qx||n.type==="mouse";!t&&this.enabled&&n.kind==="look"&&n.moved<=Xc&&s&&this.onTap(e.clientX,e.clientY)}key(e,t){const n=e.key.toLowerCase();if(t&&!e.repeat){if(n==="escape"||n==="p"){this.onPauseKey();return}if(!this.enabled)return;if(this.onOtherKey(n)){e.preventDefault();return}if(n==="e"||n==="enter"){this.onInteractKey();return}if(n==="c"||n==="tab"){e.preventDefault(),this.onCardKey();return}}!this.enabled&&t||["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(n)&&(t?this.keys.add(n):this.keys.delete(n),e.preventDefault())}setKnob(e,t){this.stickKnob.style.transform=`translate(${e}px, ${t}px)`}resetStick(){this.stick.x=this.stick.y=this.pull=0,this.setKnob(0,0),this.stickBase.classList.remove("active"),this.stickBase.style.left="",this.stickBase.style.top="",this.stickBase.style.bottom=""}get moveVec(){let e=0,t=0;(this.keys.has("w")||this.keys.has("arrowup"))&&(t+=1),(this.keys.has("s")||this.keys.has("arrowdown"))&&(t-=1),this.keys.has("d")&&(e+=1),this.keys.has("a")&&(e-=1),e+=this.stick.x,t-=this.stick.y;const n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{x:e,y:t}}get keyTurn(){return(this.keys.has("arrowright")?1:0)-(this.keys.has("arrowleft")?1:0)}consumeLook(){const e={dx:this.lookDX,dy:this.lookDY};return this.lookDX=this.lookDY=0,e}clear(){this.keys.clear();for(const e of this.ptrs.values())try{this.el.releasePointerCapture(e.id)}catch{}this.ptrs.clear(),this.lookDX=this.lookDY=0,this.resetStick()}setEnabled(e){this.enabled!==e&&this.clear(),this.enabled=e}get activePointers(){return this.ptrs.size}}class pu{constructor(e,t,n){this.box=e,this.w=t,this.h=n,this.fit()}k=1;cx=0;cz=0;get least(){return Math.min(this.w/(this.box.x1-this.box.x0),this.h/(this.box.z1-this.box.z0))*.94}fit(){this.k=this.least,this.cx=(this.box.x0+this.box.x1)/2,this.cz=(this.box.z0+this.box.z1)/2}size(e,t){this.w=e,this.h=t,this.k=Math.max(this.k,this.least),this.hold()}toScreen(e){return{x:this.w/2+(e.x-this.cx)*this.k,y:this.h/2-(e.z-this.cz)*this.k}}toWorld(e){return{x:this.cx+(e.x-this.w/2)/this.k,z:this.cz-(e.y-this.h/2)/this.k}}drag(e,t){this.cx-=e/this.k,this.cz+=t/this.k,this.hold()}zoom(e,t){const n=this.toWorld(t);this.k=Math.max(this.least,Math.min(this.least*12,this.k*e));const s=this.toWorld(t);this.cx+=n.x-s.x,this.cz+=n.z-s.z,this.hold()}hold(){const e=(t,n,s,r)=>s-n<=r?(n+s)/2:Math.max(n+r/2,Math.min(s-r/2,t));this.cx=e(this.cx,this.box.x0,this.box.x1,this.w/this.k),this.cz=e(this.cz,this.box.z0,this.box.z1,this.h/this.k)}}function Fo(i,e){let t=1/0;for(let n=1;n<e.length;n++){const s=e[n-1],r=e[n],a=r.x-s.x,o=r.z-s.z,l=Math.max(0,Math.min(1,((i.x-s.x)*a+(i.z-s.z)*o)/(a*a+o*o||1)));t=Math.min(t,Math.hypot(i.x-s.x-a*l,i.z-s.z-o*l))}return t}function qc(i,e,t="",n=14){let s="",r=n;for(const a of e){if(!a.name)continue;const o=Fo(i,a.line)-(a.name===t?2.5:0);o<r&&(r=o,s=a.name)}return s}const Qt=(i,...e)=>({h:i,ring:e}),Kx={credit:null,box:{x0:-104,x1:104,z0:-84,z1:84},start:{x:1,z:-40,face:0},bike:{x:4,z:-36,face:0},roads:[{name:"North Row",w:11,line:[[-84,64],[84,64]]},{name:"South Row",w:11,line:[[-84,-64],[84,-64]]},{name:"Mill Side",w:11,line:[[-84,-64],[-84,64]]},{name:"Orchard Side",w:11,line:[[84,-64],[84,64]]},{name:"Long Street",w:10,line:[[1,-64],[1,-20],[3,20],[1,64]]},{name:"Cross Lane",w:9,line:[[-84,0],[2,0],[84,2]]},{name:"Needle Passage",w:3,line:[[-42,0],[-40,64]]}],open:[{name:"Old Square",ring:[[7,-57],[77,-57],[77,-4],[7,-5]]}],houses:[Qt(10,[-104,70],[104,70],[104,84],[-104,84]),Qt(9,[-104,-84],[104,-84],[104,-70],[-104,-70]),Qt(11,[-104,-72],[-90,-72],[-90,72],[-104,72]),Qt(9.5,[90,-72],[104,-72],[104,72],[90,72]),Qt(9,[-78,5],[-44,5],[-43,28],[-78,28]),Qt(12,[-78,28.5],[-43,28.5],[-42,58],[-60,58],[-60,42],[-78,42]),Qt(8,[-40,5],[-5,5],[-3,20],[-3,30],[-39,30]),Qt(10,[-39,31],[-3,31],[-4,58],[-38,58]),Qt(9,[-78,-58],[-40,-58],[-40,-5],[-52,-5],[-52,-40],[-66,-40],[-66,-5],[-78,-5]),Qt(13,[-36,-58],[-5,-58],[-5,-34],[-20,-26],[-36,-34]),Qt(8,[-36,-24],[-20,-17],[-5,-24],[-5,-5],[-36,-5]),{h:24,name:"The Tall Hall",ring:[[12,10],[66,12],[66,26],[62,26],[62,30],[12,29]]},Qt(9,[10,36],[40,36],[40,58],[8,58]),Qt(11,[48,37],[78,40],[78,58],[48,58]),Qt(4,[36,-36],[48,-36],[50,-28],[42,-24],[34,-28])]},Kt={cruise:4.2,fast:5.6,go:1.9,coast:.7,brake:4.2,turn:2.6,side:3.6,r:.45,lean:.42,reach:1.7,off:1.4},Yc=i=>(i%=Math.PI*2,i>Math.PI?i-Math.PI*2:i<-Math.PI?i+Math.PI*2:i);class Zx{x=0;z=0;face=0;v=0;lean=0;wheel=0;pedal=0;ridden=!1;wall=null;kept=0;place(e,t,n){Object.assign(this,{x:e,z:t,face:n,v:0,lean:0,wall:null})}update(e,t,n,s){if(e=Math.min(e,.1),this.wall&&(this.kept-=e)<0&&(this.wall=null),t&&this.wall){const _=this.wall,m=t.x*_.x+t.z*_.z,p=t.x-_.x*m,S=t.z-_.z*m,w=Math.hypot(p,S),v=Math.hypot(t.x,t.z);m<0&&w>v*.15&&(t={x:p/w*v+_.x*v*.12,z:S/w*v+_.z*v*.12})}const r=t?Math.min(1,Math.hypot(t.x,t.z)):0;let a=0,o=!1;if(r>.05){const _=Yc(Math.atan2(t.x,t.z)-this.face);if(o=Math.abs(_)>2.3&&this.v>.6,!o){const p=Math.min(Kt.turn,Kt.side/Math.max(this.v,.8))*e;a=Math.max(-p,Math.min(p,_*Math.min(1,e*6))),this.face=Yc(this.face+a)}const m=(n?Kt.fast:Kt.cruise)*r*(Math.abs(_)>1?.55:1);this.v=o?Math.max(0,this.v-Kt.brake*e):this.v<m?Math.min(m,this.v+Kt.go*e):Math.max(m,this.v-Kt.coast*2*e)}else this.v=Math.max(0,this.v-Kt.coast*e);const l=Math.sin(this.face),c=Math.cos(this.face),u=this.x,h=this.z,d=s.move(this,l*this.v*e,c*this.v*e,Kt.r);this.x=d.x,this.z=d.z;const f=Math.hypot(d.x-u,d.z-h);if(d.hit){this.wall=d.hit,this.kept=.5;const _=-(l*d.hit.x+c*d.hit.z);_>0&&(this.v*=Math.max(0,1-_*_*Math.min(1,e*14)))}this.wheel+=f/.34,r>.05&&!o&&(this.pedal+=f/.9);const g=e?Math.max(-.42,Math.min(Kt.lean,this.v*a/e/9.8)):0;this.lean+=(g-this.lean)*Math.min(1,e*7)}canMount(e){return!this.ridden&&Math.hypot(e.x-this.x,e.z-this.z)<=Kt.reach}mount(){this.ridden=!0,this.v=0}canLeave(){return this.ridden&&this.v<=Kt.off}leave(e,t=.3){if(!this.canLeave())return null;for(const[n,s]of[[-Math.PI/2,.75],[Math.PI/2,.75],[Math.PI,1.3]]){const r=this.x+Math.sin(this.face+n)*s,a=this.z+Math.cos(this.face+n)*s;if(!e.push(r,a,t).hit&&!e.inside(r,a))return this.ridden=!1,this.v=0,{x:r,z:a}}return null}}const Gn={walk:3.2,run:5.8,far:1.45,up:3.5,g:10.5,land:.16,wind:.08};class $x{run=0;hop=0;vy=0;rest=0;crouch=0;get air(){return this.hop>0||this.vy>0||this.crouch>0}get wind(){return this.crouch>0}get up(){return this.vy}get squat(){return this.rest/Gn.land}jump(){return this.air||this.rest>0?!1:(this.crouch=Gn.wind,!0)}update(e,t,n,s){const r=t&&n&&s?1:0,a=1-Math.exp(-e*(r?6:10));if(this.run+=(r-this.run)*a,Math.abs(r-this.run)<.004&&(this.run=r),this.rest=Math.max(0,this.rest-e),!this.air)return;let o=Math.min(e,.25);if(this.crouch>0){const l=Math.min(o,this.crouch);if(this.crouch-=l,o-=l,this.crouch>1e-6)return;this.crouch=0,this.vy=Gn.up}for(;o>0;){const l=Math.min(o,.01);if(this.vy-=Gn.g*l,this.hop+=this.vy*l,o-=l,this.hop<=0){this.hop=0,this.vy=0,this.rest=Gn.land;break}}}get speed(){return Gn.walk+(Gn.run-Gn.walk)*this.run}stop(){this.run=this.hop=this.vy=this.rest=this.crouch=0}}const Rr=(i,e,t)=>(e.x-i.x)*(t.z-i.z)-(e.z-i.z)*(t.x-i.x),mu=i=>Math.sign(i.reduce((e,t,n)=>{const s=i[(n+1)%i.length];return e+t.x*s.z-s.x*t.z},0))||1;function ko(i){const e=i.map((n,s)=>s);mu(i)<0&&e.reverse();const t=[];for(;e.length>3;){let n=-1;for(let s=0;s<e.length;s++){const r=i[e[(s+e.length-1)%e.length]],a=i[e[s]],o=i[e[(s+1)%e.length]];if(!(Rr(r,a,o)<=1e-9)&&!e.some(l=>{const c=i[l];return c!==r&&c!==a&&c!==o&&Rr(r,a,c)>=0&&Rr(a,o,c)>=0&&Rr(o,r,c)>=0})){n=s;break}}n<0&&(n=0),t.push(e[(n+e.length-1)%e.length],e[n],e[(n+1)%e.length]),e.splice(n,1)}return t.concat(e)}function Oo(i,e){const t=[],n=[],s=[],r=mu(i)<0?[...i].reverse():i;let a=0;r.forEach((l,c)=>{const u=r[(c+1)%r.length],h=t.length/3,d=Math.hypot(u.x-l.x,u.z-l.z);t.push(l.x,0,-l.z,u.x,0,-u.z,u.x,e,-u.z,l.x,e,-l.z),n.push(a,0,a+d,0,a+d,e,a,e),a+=d,s.push(h,h+1,h+2,h,h+2,h+3)});const o=t.length/3;for(const l of r)t.push(l.x,e,-l.z),n.push(l.x,l.z);for(const l of ko(r))s.push(o+l);return{pos:t,uv:n,index:s}}const ii=8,Kc=(i,e)=>i*100003+e,Zc=(i,e,t)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){const a=i[s],o=i[r];a.z>t!=o.z>t&&e<(o.x-a.x)*(t-a.z)/(o.z-a.z)+a.x&&(n=!n)}return n};class gu{grid=new Map;rings=[];constructor(e){for(const t of e)this.add(t)}add(e,t=[]){if(e.length<3)return;const n=e.map(r=>r.x),s=e.map(r=>r.z);this.rings.push({ring:e,holes:t,x0:Math.min(...n),x1:Math.max(...n),z0:Math.min(...s),z1:Math.max(...s)});for(const r of[e,...t])r.forEach((a,o)=>{const l=r[(o+1)%r.length],c={a,b:l};if(!(a.x===l.x&&a.z===l.z))for(let u=Math.floor(Math.min(a.x,l.x)/ii);u<=Math.floor(Math.max(a.x,l.x)/ii);u++)for(let h=Math.floor(Math.min(a.z,l.z)/ii);h<=Math.floor(Math.max(a.z,l.z)/ii);h++){const d=Kc(u,h),f=this.grid.get(d);f?f.push(c):this.grid.set(d,[c])}})}near(e,t,n){const s=new Set;for(let r=Math.floor((e-n)/ii);r<=Math.floor((e+n)/ii);r++)for(let a=Math.floor((t-n)/ii);a<=Math.floor((t+n)/ii);a++)for(const o of this.grid.get(Kc(r,a))??[])s.add(o);return s}inside(e,t){return this.rings.some(n=>e<n.x0||e>n.x1||t<n.z0||t>n.z1?!1:Zc(n.ring,e,t)&&!n.holes.some(s=>Zc(s,e,t)))}push(e,t,n){let s=null;for(let r=0;r<4;r++){let a=!1;for(const{a:o,b:l}of this.near(e,t,n)){const c=l.x-o.x,u=l.z-o.z,h=Math.max(0,Math.min(1,((e-o.x)*c+(t-o.z)*u)/(c*c+u*u))),d=e-o.x-c*h,f=t-o.z-u*h,g=Math.hypot(d,f);if(g>=n-1e-6)continue;const _=Math.hypot(c,u),m=g>1e-6?d/g:u/_,p=g>1e-6?f/g:-c/_;e+=m*(n-g),t+=p*(n-g),s={x:m,z:p},a=!0}if(!a)break}return{x:e,z:t,hit:s}}reach(e,t,n=.2){const s=t.x-e.x,r=t.z-e.z,a=Math.hypot(s,r);if(a<1e-6)return 1;let o=1;for(const l of this.near((e.x+t.x)/2,(e.z+t.z)/2,a/2+n)){const c=l.b.x-l.a.x,u=l.b.z-l.a.z,h=s*u-r*c;if(Math.abs(h)<1e-9)continue;const d=l.a.x-e.x,f=l.a.z-e.z,g=(d*u-f*c)/h,_=(d*r-f*s)/h,m=n/Math.hypot(c,u),p=Math.abs(h)/(a*Math.hypot(c,u));g<0||_<-m||_>1+m||(o=Math.min(o,g-n/Math.max(p,.2)/a))}return Math.max(0,o)}move(e,t,n,s){let{x:r,z:a}=e,o=null;const l=Math.max(1,Math.ceil(Math.hypot(t,n)/(s*.5)));for(let c=0;c<l;c++){const u=this.push(r+t/l,a+n/l,s);if(this.inside(u.x,u.z))return{x:r,z:a,hit:o??{x:-Math.sign(t),z:-Math.sign(n)}};r=u.x,a=u.z,o=u.hit??o}return{x:r,z:a,hit:o}}}const Ot=i=>i.map(([e,t])=>({x:e,z:t})),Jx=i=>{const e=new gu([]);for(const t of i.houses)e.add(Ot(t.ring),(t.holes??[]).map(Ot));for(const t of i.fences??[])for(const n of xu(t))e.add(n);for(const[t,n]of i.trees??[])e.add([{x:t-.25,z:n-.25},{x:t+.25,z:n-.25},{x:t+.25,z:n+.25},{x:t-.25,z:n+.25}]);return e},$c=i=>/Chapel|Saint|\bSt\b|Trinity|screen/.test(i.name??""),xu=i=>i.line.slice(1).flatMap((e,t)=>{const n=i.line[t],s=Math.hypot(e[0]-n[0],e[1]-n[1]);if(s<.05)return[];const r=(e[0]-n[0])/s*.15,a=(e[1]-n[1])/s*.15;return[[{x:n[0]-r-a,z:n[1]-a+r},{x:n[0]-r+a,z:n[1]-a-r},{x:e[0]+r+a,z:e[1]+a-r},{x:e[0]+r-a,z:e[1]+a+r}]]}),_u=i=>i.roads.map(e=>({name:e.name,line:Ot(e.line)})),vu=()=>({pos:[],uv:[],index:[],tint:[]}),ka=()=>({...vu(),look:[],span:[]}),Jc=[[0,[1,.96,.86]],[0,[.92,.88,.78]],[1,[.95,.9,.86]],[0,[1.04,1,.92]],[3,[1,.99,.95]],[2,[.96,.93,.86]],[1,[.86,.76,.7]],[3,[.95,.9,.78]],[0,[.84,.8,.72]]],Br=[1,.96,.88],Qx=(i,e,t,n,s)=>i.roads.some(r=>r.name&&r.w>=5&&r.line.slice(1).some((a,o)=>{const l=r.line[o],c=a[0]-l[0],u=a[1]-l[1],h=Math.max(0,Math.min(1,((e-l[0])*c+(t-l[1])*u)/(c*c+u*u||1))),d=l[0]+c*h-e,f=l[1]+u*h-t,g=Math.hypot(d,f);return g<r.w/2+7&&(d*n+f*s)/(g||1)>.75})),vs=55;function jx(i,e,t,n){const s=i.roof;if(!s)return;const r=s.v.length/s.w,a=new gu([]);a.add(Ot(i.ring),(i.holes??[]).map(Ot));const o=e.pos.length/3,l=[],c=(h,d)=>{if(h<0||d<0||h+1>=s.w||d+1>=r)return 0;const f=d*s.w+h,g=[f,f+1,f+s.w+1,f+s.w];if(!g.every(m=>l[m]))return 0;const _=g.map(m=>s.v[m]).sort((m,p)=>m-p);return _[2]>vs?_[2]:0},u=h=>i.h+h/10;for(let h=0;h<r;h++)for(let d=0;d<s.w;d++){const f=s.x+d*s.s,g=s.z+h*s.s;l.push(a.inside(f,g)),e.pos.push(f,i.h+Math.min(vs,s.v[h*s.w+d])/10+.03,-g),e.uv.push(f,g),e.tint.push(n,n*.97,n*.92)}for(let h=0;h+1<r;h++)for(let d=0;d+1<s.w;d++){const f=h*s.w+d,g=[f,f+1,f+s.w+1,f+s.w],_=g.every(m=>l[m])?c(d,h):0;if(_){const m=s.x+d*s.s,p=s.z+h*s.s,S=m+s.s,w=p+s.s,v=u(_),A=E=>{const x=t.pos.length/3;for(const b of E)t.pos.push(b[0],b[1],-b[2]),t.uv.push(b[0]+b[2],b[1]),t.tint.push(n*Br[0],n*Br[1],n*Br[2]),t.look.push(2,0,30,0),t.span.push(0,2,0);t.index.push(x,x+1,x+2,x,x+2,x+3)};A([[m,v,p],[S,v,p],[S,v,w],[m,v,w]]);for(const[E,x,b,I]of[[0,-1,[m,p],[S,p]],[1,0,[S,p],[S,w]],[0,1,[S,w],[m,w]],[-1,0,[m,w],[m,p]]]){const R=c(d+E,h+x);if(R<_){const D=R?u(R):i.h;A([[b[0],D,b[1]],[I[0],D,I[1]],[I[0],v,I[1]],[b[0],v,b[1]]])}}continue}if(!(!g.every(m=>l[m])||!g.some(m=>s.v[m]>1))){if(g.some(m=>s.v[m]>vs)){const m=Math.min(...g.map(S=>s.v[S])),p=e.pos.length/3;for(const S of g){const w=s.x+S%s.w*s.s,v=s.z+Math.floor(S/s.w)*s.s;e.pos.push(w,i.h+(s.v[S]>vs?Math.min(m,vs):s.v[S])/10+.03,-v),e.uv.push(w,v),e.tint.push(n,n*.97,n*.92)}e.index.push(p,p+1,p+2,p,p+2,p+3);continue}e.index.push(o+g[0],o+g[1],o+g[2],o+g[0],o+g[2],o+g[3])}}}const e_=["King's College Chapel","Wilkins' screen"],Cr={x0:-37.8,x1:-26,z0:253,z1:267.6},t_=(i,e)=>i>Cr.x0&&i<Cr.x1&&e>Cr.z0&&e<Cr.z1,n_=i=>{if(!i.college||i.name)return!1;const e=i.ring.reduce((n,s)=>n+s[0],0)/i.ring.length,t=i.ring.reduce((n,s)=>n+s[1],0)/i.ring.length;return e<0&&t>190&&t<352||e<-40&&e>-92&&t<-88};function i_(i,e=50){const t=new Map;return i.houses.forEach((n,s)=>{if(n.name&&e_.includes(n.name))return;const r=Ot(n.ring),a=r.reduce((b,I)=>b+I.x,0)/r.length,o=r.reduce((b,I)=>b+I.z,0)/r.length,l=Math.floor(a/e),c=Math.floor(o/e),u=`${l},${c}`;let h=t.get(u);h||t.set(u,h={x:(l+.5)*e,z:(c+.5)*e,wall:ka(),stone:ka(),plain:ka(),roof:vu()});const d=Oo(r,n.h),f=(n.holes??[]).map(Ot),g=r.length*4,_=.86+s*7919%13/13*.14,[m,p]=n.name||n.college?[2,Br]:Jc[(s*31+7)%Jc.length],S=$c(n)?h.stone:h.wall,w=(b,I,R,D,U,V=[1,.97,.92])=>{const C=b.pos.length/3-I;b.pos.push(...d.pos.slice(I*3,R*3)),b.uv.push(...d.uv.slice(I*2,R*2));const q=d.index.slice(D,U);for(let Y=0;Y<q.length;Y+=3)q.slice(Y,Y+3).every(X=>t_(d.pos[X*3],-d.pos[X*3+2]))||b.index.push(q[Y]+C,q[Y+1]+C,q[Y+2]+C);for(let Y=I;Y<R;Y++)b.tint.push(_*V[0],_*V[1],_*V[2])};jx(n,h.roof,h.plain,_);const v=(b,I,R,D=1)=>{for(let U=0;U<R;U++){const[V,,C,q,,Y]=b.slice(U*12,U*12+6),X=I[U*8+2]-I[U*8],ie=(Y-C)/(X||1)*-D,P=(q-V)/(X||1)*-D,k=!n.name&&!n.college&&D>0&&X>3.6&&n.h>5.5&&Qx(i,(V+q)/2,-(C+Y)/2,ie,P)?1:0;for(let B=0;B<4;B++)S.look.push(m,$c(n)?2:n_(n)?1.4:1,n.h,s%97),S.span.push(I[U*8],X,k)}};if(w(S,0,g,0,r.length*6,p),v(d.pos,d.uv,r.length),!f.length)return w(h.roof,g,g+r.length,r.length*6,d.index.length);for(const b of f){const I=Oo(b,n.h),R=b.length,D=S.pos.length/3;S.pos.push(...I.pos.slice(0,R*12)),S.uv.push(...I.uv.slice(0,R*8)),v(I.pos,I.uv,R,-1);for(let U=0;U<R*6;U+=3)S.index.push(D+I.index[U],D+I.index[U+2],D+I.index[U+1]);for(let U=0;U<R*4;U++)S.tint.push(_*p[0],_*p[1],_*p[2])}const A=b=>b.map(I=>new Je(I.x,I.z)),E=[r,...f].flat(),x=h.roof.pos.length/3;for(const b of E)h.roof.pos.push(b.x,n.h,-b.z),h.roof.uv.push(b.x,b.z),h.roof.tint.push(_,_*.97,_*.92);for(const[b,I,R]of cl.triangulateShape(A(r),f.map(A))){const[D,U,V]=[E[b],E[I],E[R]],C=(U.x-D.x)*(V.z-D.z)-(U.z-D.z)*(V.x-D.x)>0;h.roof.index.push(x+b,x+(C?I:R),x+(C?R:I))}}),[...t.values()]}const Oa=.3,Ba={walk:{y:1.55,far:4.6},ride:{y:1.75,far:6.2}},Es={min:-.95,max:.12,up:.9,rest:-.24},Ms=i=>(i%=Math.PI*2,i>Math.PI?i-Math.PI*2:i<-Math.PI?i+Math.PI*2:i),Pr={see:2.4,back:2.1,up:.75};class s_{constructor(e){this.block=e,this.walls=Jx(e),this.roads=_u(e),this.x=e.start.x,this.z=e.start.z,this.face=this.yaw=e.start.face,this.bike.place(e.bike.x,e.bike.z,e.bike.face),this.where=qc(this,this.roads)}others=null;peek=0;walls;roads;legs=new $x;bike=new Zx;x;z;face;vx=0;vz=0;stride=0;yaw;pitch=Es.rest;dist=Ba.walk.far;where="";first=!1;stopping=!1;stuck=!1;still=9;seen=0;get riding(){return this.bike.ridden}get speed(){return this.riding?this.bike.v:Math.hypot(this.vx,this.vz)}get offer(){return this.riding?"off":this.bike.canMount(this)||this.close?"ride":null}get close(){return this.seen>0&&Math.hypot(this.x-this.bike.x,this.z-this.bike.z)<3.4}press(){this.riding?(this.stopping=!this.stopping,this.stuck=!1):this.offer==="ride"&&(this.seen=0,this.bike.mount(),this.legs.stop(),this.x=this.bike.x,this.z=this.bike.z,this.vx=this.vz=0)}update(e,t){e=Math.min(e,.1),this.still=t.dx||t.dy?0:this.still+e,this.yaw=Ms(this.yaw+t.dx),this.pitch=Math.max(Es.min,Math.min(this.first?Es.up:Es.max,this.pitch-t.dy));const n=Math.sin(this.yaw),s=Math.cos(this.yaw),r={x:n*t.y+s*t.x,z:s*t.y-n*t.x},a=Math.hypot(r.x,r.z)>.05,o=t.pull>Gn.far;if(this.riding){const u=this.bike,h=this.others?.slow(u.x,u.z,u.face)??99;if(u.v>h&&(u.v=Math.max(h,u.v-Kt.brake*1.4*e)),u.update(e,a&&!this.stopping&&(u.v<h||h>1)?r:null,o,this.walls),u.v>h&&h<1&&(u.v=Math.max(0,u.v-Kt.brake*e)),this.stopping){u.v=Math.max(0,u.v-Kt.brake*e);const d=u.leave(this.walls,Oa);d?(this.x=d.x,this.z=d.z,this.face=u.face,this.stopping=!1):u.v===0&&(this.stopping=!1,this.stuck=!0)}this.riding&&(this.x=u.x,this.z=u.z,this.face=u.face)}else{this.legs.update(e,o,a,!0);const u=this.legs.speed,h=1-Math.exp(-e*(a?9:13));this.vx+=(r.x*u-this.vx)*h,this.vz+=(r.z*u-this.vz)*h,!a&&this.speed<.03&&(this.vx=this.vz=0);const d=this.walls.move(this,this.vx*e,this.vz*e,Oa),f=Math.hypot(d.x-this.x,d.z-this.z);this.stride+=f,this.x=d.x,this.z=d.z,this.speed>.15&&(this.face=Ms(this.face+Math.max(-9.5*e,Math.min(9.5*e,Ms(Math.atan2(this.vx,this.vz)-this.face)*Math.min(1,e*12)))))}if(this.others){const u=this.riding?.4:Oa,h=this.others.push(this.x,this.z,u);if(h.x!==this.x||h.z!==this.z){const d=this.walls.push(h.x,h.z,u);this.walls.inside(d.x,d.z)||(this.x=d.x,this.z=d.z,this.riding&&(this.bike.x=d.x,this.bike.z=d.z))}}const l=Ms(this.face-this.yaw);this.still>.9&&this.speed>.6&&Math.abs(l)<2.2&&(this.yaw=Ms(this.yaw+l*Math.min(1,e*(this.riding?2.2:.9)))),this.seen=this.bike.canMount(this)?2.5:Math.max(0,this.seen-e);{const u={x:this.x+Math.sin(this.face)*Pr.see,z:this.z+Math.cos(this.face)*Pr.see},h=this.first&&this.riding?1-this.walls.reach(this,u,.05):0;this.peek+=((h>.3||h>.1&&this.peek>.5?1:0)-this.peek)*Math.min(1,e*3)}const c=this.room();this.dist=c<this.dist?c:this.dist+(c-this.dist)*Math.min(1,e*3.5),this.where=qc(this,this.roads,this.where)||""}get eye(){return this.riding?Ba.ride:Ba.walk}room(){const e=this.eye,t=e.far*Math.cos(this.pitch);return e.far*this.walls.reach(this,{x:this.x-Math.sin(this.yaw)*t,z:this.z-Math.cos(this.yaw)*t},.2)}get camera(){if(this.first){const n=.3+this.peek*Pr.back,s=this.riding&&this.peek>.02?this.walls.reach(this,{x:this.x-Math.sin(this.yaw)*n,z:this.z-Math.cos(this.yaw)*n},.2):1,r=this.riding?-n*s:.12,a=this.riding?1.52+this.peek*Pr.up:1.6+this.legs.hop,o=this.x+Math.sin(this.yaw)*r,l=this.z+Math.cos(this.yaw)*r,c=Math.cos(this.pitch);return{x:o,y:a,z:l,to:{x:o+Math.sin(this.yaw)*c,y:a+Math.sin(this.pitch),z:l+Math.cos(this.yaw)*c}}}const e=this.eye.y,t=Math.cos(this.pitch)*this.dist;return{x:this.x-Math.sin(this.yaw)*t,y:Math.max(.35,e-Math.sin(this.pitch)*this.dist),z:this.z-Math.cos(this.yaw)*t,to:{x:this.x,y:e,z:this.z}}}}const ys=(i,e,t,n=!1)=>{i.beginPath(),Ot(t).forEach((s,r)=>{const a=e.toScreen(s);r?i.lineTo(a.x,a.y):i.moveTo(a.x,a.y)}),n&&i.closePath()};function Mu(i,e,t,n,s,r,a=[]){const o=i.canvas.width/e.w;i.setTransform(o,0,0,o,0,0),i.fillStyle="#e9e3d3",i.fillRect(0,0,e.w,e.h),i.lineCap=i.lineJoin="round",i.fillStyle="#c9d6a8";for(const c of t.green??[])ys(i,e,c,!0),i.fill();i.fillStyle="#fffaf0";for(const c of t.open)ys(i,e,c.ring,!0),i.fill();i.strokeStyle="#fffaf0";for(const c of t.roads)ys(i,e,c.line),i.lineWidth=Math.max(1.5,c.w*e.k),i.stroke();for(const c of t.houses){ys(i,e,c.ring,!0);for(const u of c.holes??[])Ot(u).forEach((h,d)=>{const f=e.toScreen(h);d?i.lineTo(f.x,f.y):i.moveTo(f.x,f.y)}),i.closePath();i.fillStyle=c.name?"#c08a5a":"#c4b8a0",i.fill("evenodd")}i.lineWidth=Math.max(1,.4*e.k);for(const c of t.fences??[])ys(i,e,c.line),i.strokeStyle=c.kind==="hedge"?"#5f7d49":c.kind==="board"?"#c2702b":"#9a8b70",i.stroke();r!==null&&r_(i,e,t,n,r,a);for(const c of a){const u=e.toScreen(c);i.fillStyle=c.color,i.strokeStyle="#fffaf0",i.lineWidth=2,i.beginPath(),i.arc(u.x,u.y,6,0,7),i.fill(),i.stroke()}if(s){const c=e.toScreen(s);i.fillStyle="#1f7a5c",i.strokeStyle="#fff",i.lineWidth=2,i.beginPath(),i.arc(c.x,c.y,5.5,0,7),i.fill(),i.stroke()}const l=e.toScreen(n);i.save(),i.translate(l.x,l.y),i.rotate(n.yaw),i.beginPath(),i.moveTo(0,-11),i.lineTo(7.5,8),i.lineTo(0,4),i.lineTo(-7.5,8),i.closePath(),i.fillStyle="#c2352b",i.strokeStyle="#fff",i.lineWidth=2.5,i.stroke(),i.fill(),i.restore()}const Qc=i=>i.reduce((e,t,n)=>n?e+Math.hypot(t[0]-i[n-1][0],t[1]-i[n-1][1]):0,0);function r_(i,e,t,n,s,r){const a=e.toScreen(n),o=[{...a,r:16},{x:e.w-45,y:36,r:40},{x:e.w-90,y:e.h-12,r:16},{x:e.w-190,y:e.h-12,r:16}];i.textAlign="center",i.textBaseline="middle",i.lineWidth=4,i.strokeStyle="#fffaf0",i.fillStyle="#2b2a33";const l=(f,g)=>{const _=i.measureText(f).width/2;for(const[m,p,S]of g){const w=[];for(let v=-_;v<=_+.1;v+=Math.max(6,_/6))w.push({x:m+Math.cos(S)*v,y:p+Math.sin(S)*v,r:9});if(!w.some(v=>v.x<8||v.y<10||v.x>e.w-8||v.y>e.h-10||o.some(A=>Math.hypot(A.x-v.x,A.y-v.y)<A.r+v.r)))return o.push(...w),i.save(),i.translate(m,p),i.rotate(S),i.strokeText(f,0,0),i.fillText(f,0,0),i.restore(),!0}return!1},c=(f,g)=>{const _=Ot(f).map(E=>e.toScreen(E)),m=_.map(E=>E.x),p=_.map(E=>E.y),S=i.measureText(g).width/2+12,w=Math.max(S,Math.min(e.w-S,(Math.min(...m)+Math.max(...m))/2)),v=(Math.min(...p)+Math.max(...p))/2,A=(Math.max(...p)-Math.min(...p))/2+12;return[[w,v,0],[w,v-A,0],[w,v+A,0],[w-S,v,0],[w+S,v,0]]},u=f=>Math.abs(f.reduce((g,_,m)=>{const p=f[(m+1)%f.length];return g+_[0]*p[1]-p[0]*_[1]},0));i.font="600 14px system-ui, sans-serif";const h=new Set,d=f=>{i.font="13px system-ui, sans-serif";for(const g of[...f].sort((_,m)=>m.w-_.w||Qc(m.line)-Qc(_.line))){if(h.has(g.name))continue;const _=[];for(let m=1;m<g.line.length;m++){const[p,S]=[g.line[m-1],g.line[m]].map(([v,A])=>e.toScreen({x:v,z:A}));let w=Math.atan2(S.y-p.y,S.x-p.x);w>Math.PI/2&&(w-=Math.PI),w<-Math.PI/2&&(w+=Math.PI);for(const v of[.5,.2,.8])_.push([p.x+(S.x-p.x)*v,p.y+(S.y-p.y)*v,w])}l(g.name,_)&&h.add(g.name)}};for(const f of r){const g=e.toScreen(f);o.push({...g,r:9})}i.font="700 15px system-ui, sans-serif";for(const f of r){const g=e.toScreen(f),_=i.measureText(f.name).width/2+20;l(f.name,[[g.x+_,g.y,0],[g.x-_,g.y,0],[g.x,g.y-20,0],[g.x,g.y+20,0],[g.x+_+8,g.y-14,0],[g.x+_+8,g.y+14,0],[g.x-_-24,g.y,0]])}d(t.roads.filter(f=>f.name&&f.name===s)),i.font="600 14px system-ui, sans-serif";for(const f of t.houses.filter(g=>g.name).sort((g,_)=>u(_.ring)*_.h-u(g.ring)*g.h)){const g=f.name.split(",")[0];!h.has(g)&&l(g,c(f.ring,g))&&h.add(g)}d(t.roads.filter(f=>f.name));for(const f of t.open)f.name&&!h.has(f.name)&&l(f.name,c(f.ring,f.name))&&h.add(f.name)}const jc={stone:[2,[1,.95,.84]],stone2:[5,[.72,.68,.58]],shade:[5,[.42,.36,.27]],brick:[1,[.86,.72,.64]],glass:[4,[1,1,1]],glass2:[6,[1,1,1]],dark:[5,[.03,.032,.036]],wood:[5,[.085,.055,.035]],wood2:[5,[.05,.032,.022]],lead:[5,[.36,.38,.4]],red:[5,[.5,.05,.04]],blue:[5,[.05,.1,.36]],gold:[5,[.72,.48,.12]],white:[5,[.78,.76,.7]],black:[5,[.02,.02,.022]]};function a_(i){const e=new DataView(i).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=new Int16Array(i,4+e,t.n*3),s=4+e+Math.ceil(t.n*6/4)*4,r=t.parts.reduce((g,[,_])=>g+_,0),a=t.wide?new Uint32Array(i,s,r):new Uint16Array(i,s,r),o=new Float32Array(r*3),l=new Int8Array(r*3),c=new Float32Array(r*2),u=new Float32Array(r*4),h=new Uint8Array(r*3);let d=0;for(const[g,_]of t.parts){const[m,p]=jc[g]??jc.stone;for(const S=d+_;d<S;d+=3){const w=[0,1,2].map(U=>[0,1,2].map(V=>n[a[d+U]*3+V]/100)),[v,A,E]=w,x=(A[1]-v[1])*(E[2]-v[2])-(A[2]-v[2])*(E[1]-v[1]),b=(A[2]-v[2])*(E[0]-v[0])-(A[0]-v[0])*(E[2]-v[2]),I=(A[0]-v[0])*(E[1]-v[1])-(A[1]-v[1])*(E[0]-v[0]),R=Math.hypot(x,b,I)||1,D=Math.hypot(x,I)||1;for(let U=0;U<3;U++){const V=d+U;o.set(w[U],V*3),l.set([x/R*127,b/R*127,I/R*127],V*3),Math.abs(b/R)>.9?c.set([w[U][0],w[U][2]],V*2):c.set([(w[U][0]*I-w[U][2]*x)/D,w[U][1]],V*2),u.set([m,0,99,5],V*4),h.set(p.map(C=>C*255),V*3)}}}const f=new At;return f.setAttribute("position",new vt(o,3)),f.setAttribute("normal",new vt(l,3,!0)),f.setAttribute("uv0",new vt(c,2)),f.setAttribute("look",new vt(u,4)),f.setAttribute("span",new vt(new Uint8Array(r*3),3)),f.setAttribute("color",new vt(h,3,!0)),f}const eh=42;function o_(i,e,t,n){return Math.hypot(Math.max(i.min.x-e,0,e-i.max.x),Math.max(i.min.z-t,0,t-i.max.z))<(n?eh+6:eh)}const th=async(i,e)=>{const t=await fetch(`${i}${e}.bin`);if(!t.ok)throw new Error(`${e} ${t.status}`);return a_(await t.arrayBuffer())},l_=(i="./marks/")=>Promise.all(["chapel","kings","trinity"].map(async e=>{const[t,n]=await Promise.all([th(i,e),th(i,e+"-far")]);return t.computeBoundingBox(),{near:t,far:n}}));async function c_(i="./skin/"){const e=async m=>{const p=new Image;return p.src=`${i}${m}.jpg`,await p.decode(),p},[t,n,s,r,a,o,l]=await Promise.all(["yellow","red","stone","paving","asphalt","slate","sky"].map(e)),c=512,u=document.createElement("canvas");u.width=u.height=c;const h=u.getContext("2d",{willReadFrequently:!0}),d=new Uint8Array(c*c*4*3);[t,n,s].forEach((m,p)=>{h.drawImage(m,0,0,c,c),d.set(h.getImageData(0,0,c,c).data,p*c*c*4)});const f=new nl(d,c,c,3);f.format=fn,f.colorSpace=Et,f.wrapS=f.wrapT=Ai,f.minFilter=Vn,f.magFilter=$t,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0;const g=m=>{const p=new zt(m);return p.wrapS=p.wrapT=Ai,p.colorSpace=Et,p.anisotropy=8,p.needsUpdate=!0,p},_=g(l);return _.wrapT=Tn,{walls:f,paving:g(r),asphalt:g(a),slate:g(o),sky:_}}function h_(i){const e={value:0},t=new $i({vertexColors:!0,roughness:.92}),n=new $i({vertexColors:!0,roughness:.92,side:nn});return t.onBeforeCompile=s=>{s.uniforms.uWalls={value:i.walls},s.uniforms.uNight=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uv0; attribute vec4 look; attribute vec3 span; varying vec2 vU; flat varying vec4 vLook; flat varying vec3 vSpan; varying vec3 vP, vN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU = uv0; vLook = look; vSpan = span; vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normalize(mat3(modelMatrix) * normal);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; uniform sampler2DArray uWalls; uniform float uNight; varying vec2 vU; flat varying vec4 vLook; flat varying vec3 vSpan; varying vec3 vP, vN;
float h1(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
float inside(vec2 q, vec2 h) { vec2 d = abs(q) - h; return max(d.x, d.y); }
/* 尖顶窗:下面是直的,上面两段圆弧碰头 */ float arch(vec2 q, float w, float top) { float x = abs(q.x); if (q.y < top) return max(x - w, -q.y); return length(vec2(x + w * .9, (q.y - top))) - w * 1.9; }
vec3 glow = vec3(0.); float rough = .92, bump = 0., flatly = 0.;
float px = .01;
/* 细条的边按一个像素化开,远了不闪。px 在最前头算好:分支里头求导会出坏点 */ float line(float d, float w) { return (1. - smoothstep(w - px * .5, w + px * .5, d)) * min(1., w * 2.2 / px); }
/* 方石:一层一层错开,缝细,每块深浅略不同 */ vec3 ashlar(vec2 u, float id) { float row = floor(u.y / .36), x = u.x / .82 + mod(row, 2.) * .5 + h1(vec2(row, id)) * .2, col = floor(x); vec2 e = vec2(min(fract(x), 1. - fract(x)) * .82, min(fract(u.y / .36), 1. - fract(u.y / .36)) * .36); float joint = line(min(e.x, e.y), .008), k = .92 + .13 * h1(vec2(col, row)) + .07 * (soft(u * 9.) - .5) + .05 * (soft(u * 31.) - .5); return vec3(.80, .705, .545) * k * mix(1., .74, joint); }
/* 窗后面的屋子:沿视线走到后墙、侧墙、天花板 */ vec3 room(vec2 at, vec3 d, vec2 cell, vec2 size, float id, out float lit) { vec3 deep = vec3(size, 3.2); vec2 c = clamp(at, -size * .49, size * .49); vec3 t = vec3((sign(d.x) * size.x * .5 - c.x) / (abs(d.x) < 1e-4 ? 1e-4 : d.x), (sign(d.y) * size.y * .5 - c.y) / (abs(d.y) < 1e-4 ? 1e-4 : d.y), deep.z / max(d.z, 1e-3)); float k = min(t.x, min(t.y, t.z)); vec3 hit = vec3(c, 0.) + d * k; float r = h1(cell + id); vec3 paint = mix(vec3(.74, .66, .54), vec3(.58, .62, .6), h1(cell * 3.1 + id)); if (k == t.z) { float f = step(.2, abs(hit.x + .3)) * 1.; paint *= mix(.55, 1., f); if (hit.y < -size.y * .22) paint *= .5; } else if (k == t.y) paint *= d.y > 0. ? 1.15 : .45; else paint *= .8; lit = step(r, .42); vec3 warm = mix(vec3(1., .72, .42), vec3(1., .86, .66), h1(cell + 7. + id)); float fall = 1. / (1. + dot(hit - vec3(0., size.y * .32, 1.4), hit - vec3(0., size.y * .32, 1.4)) * .35); return paint * mix(vec3(.035, .04, .05) * (1. - uNight * .7), warm * fall * 1.5, lit * uNight); }`).replace("#include <map_fragment>",`{ float kind = vLook.x, H = vLook.z, id = vLook.w; vec2 u = vU; float layer = kind < 2.5 ? kind : 2.; vec3 T = normalize(cross(vec3(0., 1., 0.), vN)); vec3 dx = dFdx(vP), dy = dFdy(vP); if (dot(dx, T) * dFdx(u.x) + dot(dy, T) * dFdy(u.x) < 0.) T = -T; vec3 V = normalize(vP - cameraPosition); vec3 d = vec3(dot(V, T), V.y, max(.08, -dot(V, vN)));
        px = clamp(max(length(dFdx(u)), length(dFdy(u))), 1e-4, 1.); vec3 brick = texture(uWalls, vec3(u / (kind > 1.5 ? 2.6 : 1.45), layer)).rgb; float far = clamp(length(vP - cameraPosition) / 70., 0., 1.); if (kind > 1.5 && kind < 2.5) brick = ashlar(u, id); if (kind < .5) brick = mix(vec3(dot(brick, vec3(.33))), brick, .62) * 1.12; if (kind > 2.5) brick = mix(vec3(.80, .77, .70), vec3(.72, .70, .64), soft(u * 1.7)); 
        float dirt = soft(u * vec2(.35, .22) + id) * .6 + soft(u * vec2(2.3, .5) + id) * .4; vec3 base = brick * vColor.rgb * mix(.74, 1.1, dirt); base *= mix(.62, 1., smoothstep(0., 1.3, u.y + soft(u * 3.) * .4)); base *= 1. - .22 * smoothstep(H - 1.4, H, u.y); bump = dot(brick, vec3(.33)); flatly = H > 90. ? 0. : (1. - far) * (kind > 1.5 ? .3 : 1.);
        vec3 trim = kind < 1.5 ? vec3(.74, .69, .58) : vec3(.70, .65, .55); trim *= mix(.82, 1.06, soft(u * 4.)); float x = u.x - vSpan.x, len = vSpan.y; bool shop = vSpan.z > .5; float g = shop ? 3.5 : .75;
#ifndef MARK
        if (vLook.y > .5 && vLook.y < 1.5 && len > 1.5) { /* 屋檐、腰线 */ if (u.y > H - .42) { base = trim * (u.y > H - .12 ? 1.05 : .86); flatly = 0.; } else if (u.y > H - .5) base *= .55;
          bool old = vLook.y > 1.2; float n = max(1., floor(len / (old ? 3.3 : 2.55))), cw = len / n, i = min(n - 1., floor(x / cw)), fx = x - (i + .5) * cw, up = H - .65 - g, m = max(1., floor(up / 2.85)), sh = up / m, j = floor((u.y - g) / sh), fy = u.y - g - (j + .5) * sh;
          if (u.y > g && j < m) { vec2 h = vec2(min(.52, cw * .28), min(sh * .33, j > m - 1.5 && m > 2. ? .62 : .92)); if (old) h = vec2(min(.78, cw * .33), min(sh * .29, .74)); vec2 q = vec2(fx, fy + .06); float e = inside(q, h); vec2 lint = vec2(fx, fy - h.y + .06 - .13); if (e < 0.) { /* 窗洞:往里凹 13 厘米 */ vec2 p2 = q + d.xy / d.z * .13; float e2 = inside(p2, h); if (e2 > 0.) { base = trim * .52; rough = .9; } else { vec2 a = abs(p2); float frame = max(line(-e2, .055), max(line(a.y, .035), max(line(a.x, .014), line(abs(a.y - h.y * .5), .014)))); if (old) { float w3 = h.x * 2. / 3., lx = mod(p2.x + h.x, w3) - w3 * .5, top = p2.y - h.y + .24; frame = max(line(-e2, .07), line(w3 * .5 - abs(lx), .045)); if (top > 0.) frame = max(frame, line(w3 * .5 - .045 - length(vec2(lx, top * .8)), .0)); } { float lit; vec2 cell = vec2(i, j) + floor(vSpan.x) * 3.; vec3 r = room(p2, d, cell, vec2(cw, sh), id, lit); float curt = step(h.x * (.45 + .4 * h1(cell + 4.)), a.x); r = mix(r, mix(vec3(.10, .09, .085), vec3(.62, .43, .27) * 1.1, lit * uNight), curt * (old ? 0. : .85)); if (old) r *= .8 + .2 * step(.12, abs(fract((p2.x + p2.y) * 5.) - .5)) * step(.12, abs(fract((p2.x - p2.y) * 5.) - .5)); float fr = .06 + .6 * pow(1. - d.z, 4.); base = vec3(.03, .035, .04); glow = r * (1. - fr) * (1. - frame); base = mix(base, old ? trim * .96 : vec3(.80, .79, .74), frame); rough = mix(.06, .6, frame); } } flatly = 0.; }
            else if (old && (inside(q, h + .17) < 0. || inside(q - vec2(0., h.y + .2), vec2(h.x + .27, .055)) < 0.)) { base = trim * (inside(q, h + .17) < 0. ? 1.08 : .9); flatly = 0.; } else if (old) { if (abs(u.y - g - (j + 1.) * sh) < .08) base = trim * 1.02; else if (abs(u.y - g - (j + 1.) * sh + .13) < .05) base *= .7; } else if (inside(lint, vec2(h.x + .16, .13)) < 0.) { base = trim * .97; flatly = 0.; } else if (inside(vec2(fx, fy + h.y + .06 + .07), vec2(h.x + .13, .07)) < 0.) { base = trim * 1.04; flatly = 0.; } else if (inside(vec2(fx, fy + h.y + .06 + .22), vec2(h.x + .1, .09)) < 0.) base *= .72; }
          else if (shop) { /* 一层店面:立柱、招牌板、大玻璃 */ float bays = max(1., floor(len / 4.6)), bw = len / bays, b = min(bays - 1., floor(x / bw)), bx = x - (b + .5) * bw; float pick = h1(vec2(b + id, id * 1.7)); vec3 paint = pick < .22 ? vec3(.035, .10, .075) : pick < .42 ? vec3(.03, .055, .12) : pick < .58 ? vec3(.16, .03, .035) : pick < .78 ? vec3(.03) : vec3(.62, .58, .48); paint *= mix(.85, 1.1, soft(u * 5.)); base = paint; rough = .5; flatly = 0.;
            if (u.y > 3.28) base = trim * .8; else if (u.y > 2.72) { base = paint * 1.15; if (abs(u.y - 3.) > .22) base = paint * .55; } else { vec2 q = vec2(bx, u.y - 1.52), h = vec2(bw * .5 - .24, 1.02); bool door = abs(bx - bw * .5 + .85) < .48; if (door) { q = vec2(bx - bw * .5 + .85, u.y - 1.28); h = vec2(.40, 1.2); } float e = inside(q, h); if (e < 0.) { vec2 p2 = q + d.xy / d.z * .1; float e2 = inside(p2, h); if (e2 > 0.) base = paint * .45; else if (e2 > -.045 || (!door && abs(p2.y - .62) < .025) || (door && p2.y < -.75)) base = paint * .8; else { float lit; vec2 cell = vec2(b, 90.); vec3 r = room(p2, d, cell, vec2(bw, 2.5), id, lit); vec3 dep = vec3(p2, 0.) + d * (.7 / d.z); /* 橱窗里摆的东西 */ float slot = floor(dep.x * 3.4 + 60.), low = dep.y > -.3 ? -.3 : -1.02, ht = low + .16 + .34 * h1(vec2(slot + low * 9., id + b)); if (!door && abs(dep.y - low) < .03) r = vec3(.30, .21, .13) * mix(.6, 1.2, uNight); else if (!door && dep.y > low && dep.y < ht && abs(fract(dep.x * 3.4) - .5) < .34) r = mix(vec3(.45, .40, .33), mix(vec3(.42, .24, .17), vec3(.22, .30, .34), h1(vec2(slot * 1.3, id))), .55) * mix(.35, 1.1, uNight); else r = mix(r + vec3(.16, .115, .07) * (.5 + .5 * smoothstep(-1., 1., p2.y)), vec3(.95, .74, .48) * (.4 + .35 * smoothstep(-1., 1., p2.y)) * mix(.8, 1.05, soft(dep.xy * 3.)), uNight * .8); float fr = .06 + .6 * pow(1. - d.z, 4.); base = vec3(.03); glow = r * (1. - fr); rough = .05; } } } }
          else if (u.y < .55) { base = trim * .72; } }
        else if (vLook.y > 1.5 && len > 2.4) { /* 教堂:一格一扇大窗,格子之间是扶壁 */ float n = max(1., floor(len / 4.4 + .3)), cw = len / n, i = min(n - 1., floor(x / cw)), fx = x - (i + .5) * cw, sill = min(2.4, H * .24), w = min(1.35, cw * .3), top = max(.6, H * .82 - sill - w * 1.5); vec2 q = vec2(fx, u.y - sill); float e = arch(q, w, top); if (cw * .5 - abs(fx) < .42) { base *= mix(.74, 1.12, step(fx, 0.)); base = mix(base, trim * 1.02, .4); } if (u.y > H - .5) base = trim * (fract(x / 1.1) < .55 || u.y < H - .3 ? 1. : .6); if (abs(u.y - sill + .22) < .09) base = trim * 1.05;
          if (e < .16 && e > 0.) base = trim * 1.06; if (e < 0.) { vec2 p2 = q + d.xy / d.z * .32; float e2 = arch(p2, w, top); if (e2 > 0.) base = trim * .55; else { float mu = abs(fract(p2.x / (w * .5) + .5) - .5) * w * .5, tr = abs(p2.y - top * .52); float bar = max(line(mu, .045), max(line(tr, .06), p2.y > top ? line(abs(length(vec2(abs(fract(p2.x / w) - .5) * w, p2.y - top - .2)) - w * .3), .05) : 0.)); { vec2 pane = floor(p2 * vec2(7., 5.)); vec3 gl = mix(vec3(.10, .16, .30), vec3(.42, .12, .08), h1(pane)); gl = mix(gl, vec3(.42, .33, .12), step(.7, h1(pane + 3.))); base = vec3(.035, .04, .05); glow = gl * mix(.05, .75, uNight) * (1. - bar); base = mix(base, trim * .8, bar); rough = .2; } } flatly = 0.; } }
        
#else
        if (kind > 3.5) { flatly = 0.; if (kind < 4.5) { vec2 pane = floor(u * vec2(6., 4.)); vec3 gl = mix(vec3(.08, .15, .34), vec3(.45, .10, .07), h1(pane)); gl = mix(gl, vec3(.50, .38, .13), step(.72, h1(pane + 3.))); gl *= .55 + .9 * soft(u * .8); base = vec3(.04, .05, .065); glow = gl * mix(.05, .6, uNight); rough = .18; } else if (kind < 5.5) { base = vColor.rgb * mix(.85, 1.08, soft(u * 5.)); rough = .7; } else { vec2 g = abs(fract(u * vec2(4., 3.)) - .5); float b = max(line(.5 - g.x, .06), line(.5 - g.y, .05)); base = mix(vec3(.05, .055, .06), vec3(.62, .6, .54), b); glow = vec3(1., .74, .42) * uNight * .5 * (1. - b) * step(h1(floor(u * vec2(.35, .3))), .55); rough = mix(.08, .6, b); } }

#endif
        diffuseColor.rgb = base; }`).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = rough; bump *= 1.;").replace("#include <normal_fragment_maps>","{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); float bx = clamp(dFdx(bump), -.12, .12) * .012 * flatly, by = clamp(dFdy(bump), -.12, .12) * .012 * flatly; vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); normal = normalize(abs(det) * normal - sign(det) * (bx * r1 + by * r2)); }").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += glow;")},n.onBeforeCompile=t.onBeforeCompile,n.defines={...n.defines,MARK:""},{m:t,both:n,night:e}}function u_(i){const e={uSky:{value:i.sky},uDark:{value:0},uWarm:{value:0}},t=new hi({side:Jt,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 vD; void main() { vD = position; vec4 q = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = q.xyww; }",fragmentShader:`uniform sampler2D uSky; uniform float uDark, uWarm; varying vec3 vD; float h(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
void main() { vec3 d = normalize(vD); float up = max(d.y, 0.), a = atan(d.z, d.x) / 6.2831853 + .5; vec3 day = textureLod(uSky, vec2(a, clamp(1. - acos(clamp(d.y, -1., 1.)) / 3.14159265 / .56, .115, 1.)), 0.).rgb; vec3 haze = vec3(.70, .76, .80); day = mix(day, haze, smoothstep(.16, -.02, d.y)); day *= mix(vec3(1.), mix(vec3(1.25, .82, .55), vec3(.85, .8, .95), smoothstep(0., .6, d.y)), uWarm);
vec3 night = mix(vec3(.050, .052, .075), vec3(.006, .010, .024), smoothstep(0., .45, up)) + vec3(.16, .085, .035) * exp(-up * 9.); vec2 g = floor(vec2(a * 900., d.y * 300.)); night += step(.9985, h(g)) * smoothstep(.12, .5, up) * .5; gl_FragColor = vec4(mix(day, night, uDark), 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),n=new dt(new Gs(1,32,24),t);return n.frustumCulled=!1,n.renderOrder=-10,{q:n,u:e}}const za=i=>new Si({color:i}),nh=i=>{const e=new At;return e.setAttribute("position",new tt(i.pos,3)),e.setAttribute("uv",new tt(i.uv,2)),e.setAttribute("color",new tt(i.tint,3)),i.look&&i.span&&(e.setAttribute("uv0",new tt(i.uv,2)),e.setAttribute("look",new tt(i.look,4)),e.setAttribute("span",new tt(i.span,3))),e.setIndex(i.index),e.computeVertexNormals(),e},ih=300;function d_(i,e,t,n=[]){const s=new cf,r=new Yf("#dfe9f7","#8f8574",1.5),a=new il("#b9c4cb",70,ih),o=u_(t),l=new $f("#fff0d2",3),c=h_(t);s.fog=a,s.add(r,l,l.target,o.q),l.castShadow=!0,l.shadow.mapSize.set(2048,2048);{const P=l.shadow.camera;P.left=P.bottom=-62,P.right=P.top=62,P.near=1,P.far=260}l.shadow.bias=-6e-4,l.shadow.normalBias=.12;const u=(P,k,B="#ffffff",te=.95)=>{const se=P.clone();return se.repeat.set(1/k,1/k),se.needsUpdate=!0,new $i({map:se,color:B,roughness:te})},h=u(t.slate,2.4,"#a7a2a0");h.vertexColors=!0;const d=i_(i).map(P=>{const k=new rn;for(const[B,te]of[[P.wall,c.m],[P.stone,c.m],[P.plain,c.m],[P.roof,h]])if(B.index.length){const se=new dt(nh(B),te);se.castShadow=se.receiveShadow=!0,k.add(se)}return s.add(k),{x:P.x,z:P.z,g:k}}),f=n.map(P=>{const[k,B]=[P.near,P.far].map(te=>{const se=new dt(te,c.both);return se.castShadow=se.receiveShadow=!0,s.add(se),se});return B.visible=!1,{near:k,far:B,box:P.near.boundingBox}}),g=60,_=i.box.x1-i.box.x0+g*2,m=i.box.z1-i.box.z0+g*2,p=new dt(new qn(_,m).rotateX(-Math.PI/2),(()=>{const P=u(Ga(t.paving),1,"#cfcac0");return P.map.repeat.set(_/1.8,m/1.8),P})());p.receiveShadow=!0,p.position.set((i.box.x0+i.box.x1)/2,0,-(i.box.z0+i.box.z1)/2),s.add(p);const S=(P,k,B,te)=>{const se=new At,O=new Float32Array(P.length),Z=[];for(let oe=1;oe<O.length;oe+=3)O[oe]=1;for(let oe=0;oe<P.length;oe+=3)Z.push(P[oe],P[oe+2]);se.setAttribute("position",new tt(P,3)),se.setAttribute("normal",new vt(O,3)),se.setAttribute("uv",new tt(Z,2));for(let oe=0;oe<k.length;oe+=3){const[ne,ye,ke]=[k[oe]*3,k[oe+1]*3,k[oe+2]*3];if((P[ye+2]-P[ne+2])*(P[ke]-P[ne])-(P[ye]-P[ne])*(P[ke+2]-P[ne+2])<0){const be=k[oe+1];k[oe+1]=k[oe+2],k[oe+2]=be}}se.setIndex(k);const re=new dt(se,B);return re.position.y=te,re.receiveShadow=!0,B.polygonOffset=!0,B.polygonOffsetFactor=-te*60,B.polygonOffsetUnits=-te*200,s.add(re),re};{const P=[],k=[];for(const B of i.open){const te=Ot(B.ring),se=P.length/3;for(const O of te)P.push(O.x,0,-O.z);for(const O of ko(te))k.push(se+O)}k.length&&S(P,k,u(Ga(t.paving),2.2,"#c2bdb4"),.02)}let w;for(const P of[!1,!0]){const k=[],B=[];for(const te of i.roads){if(te.w>=5!==P)continue;const se=Ot(te.line),O=te.w/2;se.forEach((Z,re)=>{const oe=k.length/3;k.push(Z.x,0,-Z.z);for(let Ke=0;Ke<=12;Ke++){const ft=Ke/12*Math.PI*2;k.push(Z.x+Math.cos(ft)*O,0,-Z.z+Math.sin(ft)*O),Ke&&B.push(oe,oe+Ke,oe+Ke+1)}if(!re)return;const ne=se[re-1],ye=Z.x-ne.x,ke=Z.z-ne.z,be=Math.hypot(ye,ke)||1,De=-ke/be*O,Be=ye/be*O,Re=k.length/3;k.push(ne.x+De,0,-ne.z-Be,ne.x-De,0,-ne.z+Be,Z.x-De,0,-Z.z+Be,Z.x+De,0,-Z.z-Be),B.push(Re,Re+1,Re+2,Re,Re+2,Re+3)})}P?(w=u(t.asphalt,3,"#ffffff",.9),w.color.setRGB(1.5,1.47,1.42),S(k,B,w,.04)):S(k,B,u(Ga(t.paving),1.1,"#a9a297"),.035)}{const P=[],k=[];for(const B of i.green??[]){const te=Ot(B),se=P.length/3;for(const O of te)P.push(O.x,0,-O.z);for(const O of ko(te))k.push(se+O)}k.length&&S(P,k,f_(),.03)}{const P=[],k=[],B=new z,te=new Ln,se=new z,O=new z(0,1,0);for(const Z of i.roads){if(Z.w<5)continue;const re=Ot(Z.line);for(let oe=1;oe<re.length;oe++){const ne=re[oe-1],ye=re[oe],ke=Math.hypot(ye.x-ne.x,ye.z-ne.z),be=Math.max(1,Math.round(ke/1.6)),De=(ye.x-ne.x)/(ke||1),Be=(ye.z-ne.z)/(ke||1);if(!(ke<.3)){te.setFromAxisAngle(O,Math.atan2(De,-Be));for(let Re=0;Re<be;Re++)for(const Ke of[-1,1]){const ft=(Re+.5)/be,St=ne.x+(ye.x-ne.x)*ft+Be*Ke*Z.w/2,lt=ne.z+(ye.z-ne.z)*ft-De*Ke*Z.w/2;if(!(e.inside(St,lt)||i.roads.some(Pt=>Pt!==Z&&Pt.w>=3.5&&Fo({x:St,z:lt},Ot(Pt.line))<Pt.w/2-.05))&&(P.push(new We().compose(B.set(St,.05,-lt),te,se.set(1,1,ke/be+.02))),Z.w>=6))for(const Pt of[.32,.5])k.push(new We().compose(B.set(St-Be*Ke*Pt,.052,-(lt+De*Ke*Pt)),te,se.set(1,1,ke/be+.02)))}}}}for(const[Z,re,oe]of[[P,new ci(.16,.1,1),new $i({color:"#a39d92",roughness:.9})],[k,new qn(.07,1).rotateX(-Math.PI/2),new $i({color:"#c79a2c",roughness:.8,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-20})]])if(Z.length){const ne=new kr(re,oe,Z.length);Z.forEach((ye,ke)=>ne.setMatrixAt(ke,ye)),ne.computeBoundingSphere(),ne.receiveShadow=!0,s.add(ne)}}for(const[P,k]of[["wall","#b59f80"],["hedge","#4f6b3c"],["board","#d5cdbb"]]){const B={pos:[],uv:[],index:[],tint:[]};for(const te of i.fences??[])if(te.kind===P)for(const se of xu(te)){const O=Oo(se,te.h),Z=B.pos.length/3;B.pos.push(...O.pos),B.uv.push(...O.uv);for(const re of O.index)B.index.push(Z+re);for(let re=0;re<O.pos.length;re++)B.tint.push(1)}if(B.index.length){P==="wall"&&(B.look=B.pos.flatMap((se,O)=>O%3?[]:[2,0,30,0]),B.span=B.pos.flatMap((se,O)=>O%3?[]:[0,2,0]));const te=new dt(nh(B),P==="wall"?c.m:za(k));te.castShadow=te.receiveShadow=!0,s.add(te)}}if(i.trees?.length){const P=i.trees,k=(oe,ne,ye)=>{const ke=new kr(oe,ne,P.length);P.forEach((be,De)=>{ke.setMatrixAt(De,ye(be,De)),ke.castShadow=ke.receiveShadow=!0,ne!==B&&ke.setColorAt(De,new Ue().setHSL(.22+De*37%10/130,.34,.3+De*53%10/90))}),ke.computeBoundingSphere(),s.add(ke)},B=za("#5b4a3c"),te=m_(),se=new z,O=new Ln,Z=new z(0,1,0),re=new z;k(new Yr(.14,.24,1,6),B,([oe,ne,ye])=>new We().compose(se.set(oe,ye*.3,-ne),O.identity(),re.set(1,ye*.6,1)));for(const[oe,ne,ye,ke]of[[0,0,.66,1],[.45,.2,.5,.72],[-.4,.3,.55,.68]])k(p_(),te,([be,De,Be,Re],Ke)=>new We().compose(se.set(be+oe*Re,Be*ye,-De+ne*Re),O.setFromAxisAngle(Z,Ke*1.7),re.set(Re*ke,Be*.34*ke,Re*ke)))}const v=[];for(const P of i.roads){if(P.w<4)continue;const k=Ot(P.line);let B=12,te=1;for(let se=1;se<k.length;se++){const O=k[se-1],Z=k[se],re=Math.hypot(Z.x-O.x,Z.z-O.z);for(;B<re;B+=24,te=-te){const oe=B/re,ne=(Z.z-O.z)/re*te,ye=-(Z.x-O.x)/re*te,ke=O.x+(Z.x-O.x)*oe,be=O.z+(Z.z-O.z)*oe;let De=P.w/2+.2;for(;De<P.w/2+3.5&&!e.push(ke+ne*(De+.3),be+ye*(De+.3),.45).hit&&!e.inside(ke+ne*(De+.3),be+ye*(De+.3));)De+=.3;const Be=ke+ne*De,Re=be+ye*De;Math.hypot(Be-i.start.x,Re-i.start.z)<6||Math.hypot(Be-i.bike.x,Re-i.bike.z)<2.5||i.roads.some(Ke=>Ke!==P&&Ke.w>=4&&Fo({x:Be,z:Re},Ot(Ke.line))<Ke.w/2-.2)||!e.inside(Be,Re)&&!e.push(Be,Re,.4).hit&&!v.some(Ke=>Math.hypot(Ke.x-Be,Ke.z-Re)<12)&&v.push({x:Be,z:Re})}B-=re}}const A=new We,E=(P,k,B)=>{const te=new kr(P,k,Math.max(1,v.length));return te.count=v.length,v.forEach((se,O)=>te.setMatrixAt(O,A.makeTranslation(se.x,B,-se.z))),te.computeBoundingSphere(),s.add(te),te},x=new Fs({color:"#d8d2c4"}),b=(()=>{const P=document.createElement("canvas");P.width=P.height=128;const k=P.getContext("2d"),B=k.createRadialGradient(64,64,0,64,64,64);B.addColorStop(0,"#ffc777"),B.addColorStop(.35,"#7a5526"),B.addColorStop(1,"#000"),k.fillStyle=B,k.fillRect(0,0,128,128);const te=new Ii(P);return te.colorSpace=Et,te})(),I={map:b,transparent:!0,blending:Gr,depthWrite:!1,fog:!1};E(new Yr(.05,.08,4,6),za("#33383d"),2),E(new ci(.28,.4,.28),x,4.1);const R=E(new qn(13,13).rotateX(-Math.PI/2),new Fs({...I,opacity:.55}),.07),D=new Vh(new At().setAttribute("position",new tt(v.flatMap(P=>[P.x,4.1,-P.z]),3)),new ll({...I,size:2.6}));s.add(D);const U=[0,1,2,3].map(()=>{const P=new tu("#ffb765",0,17,1.5);return s.add(P),P}),V=[...v.map(P=>({x:P.x,y:3.9,z:P.z,k:1})),...[[-43.6,-54],[-44.6,-45.6],[-24.4,257],[-24.2,263.4],[-46.6,0],[-47.6,7]].map(([P,k])=>({x:P,y:1.2,z:k,k:2.6}))];let C=0,q={x:1e9,z:1e9};function Y(P,k,B){const te=(P-k)/(B-k),se=Math.sin(Math.max(0,Math.min(1,te))*Math.PI),O=Math.max(k-P,P-B),Z=Math.max(0,Math.min(1,(O+12)/38)),re=Math.max(0,1-se*2.4)*(1-Z),oe=(te-.5)*2.2,ne=.2+se*.55;C=Z;const ye=new Ue("#b4c1ca").lerp(new Ue("#d9b38e"),re*.55).lerp(new Ue("#12151f"),Z);a.color.copy(ye),a.near=70-25*Z,o.u.uDark.value=Z,o.u.uWarm.value=re,c.night.value=Math.min(1,Z*1.3),r.color.set("#dfe9f7").lerp(new Ue("#7486b8"),Z),r.groundColor.set("#8f8574").lerp(new Ue("#4a3a2c"),Z),r.intensity=1.5+.5*Z,l.color.set("#fff3dc").lerp(new Ue("#ffb877"),re).lerp(new Ue("#93a8d8"),Z),l.intensity=3*(1-Z)+.35*Z,X.set(-Math.sin(oe)*.9,ne,Math.cos(oe)*.8).normalize(),x.color.set(Z>.3?"#ffe3ad":"#d8d2c4"),R.visible=D.visible=Z>.3,w.roughness=.9-.42*Z,q.x=1e9}const X=new z(.4,.6,.7);function ie(P,k,B){if(Math.hypot(P-q.x,k-q.z)<5)return;q={x:P,z:k},l.target.position.set(P,0,-k),l.position.set(P,0,-k).addScaledVector(X,130),B.shadowMap.needsUpdate=!0;const te=[...V].sort((se,O)=>Math.hypot(se.x-P,se.z-k)-Math.hypot(O.x-P,O.z-k));U.forEach((se,O)=>{const Z=te[O];Z&&se.position.set(Z.x,Z.y,-Z.z),se.intensity=C*26*(Z?.k??0),se.distance=Z&&Z.k>1?30:17})}return{scene:s,clock:Y,follow:ie,get dark(){return C},hide(P,k){for(const B of f)B.near.visible=o_(B.box,P,-k,B.near.visible),B.far.visible=!B.near.visible;for(const B of d)B.g.visible=Math.hypot(B.x-P,B.z-k)<ih+60}}}function f_(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.fillStyle="#5f7d3a",e.fillRect(0,0,256,256),e.fillStyle="#6a8942",e.fillRect(0,0,128,256);for(let n=0;n<9e3;n++){const s=n*97.13%256,r=(n*57.77+n*n*.013)%256;e.fillStyle=["#4f6c2f","#76954b","#587636","#6f8f45"][n%4],e.fillRect(s,r,1,2.4)}const t=new Ii(i);return t.wrapS=t.wrapT=Ai,t.repeat.set(1/3,1/3),t.colorSpace=Et,t.anisotropy=8,new $i({map:t,roughness:1})}function Ga(i){const e=i.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0);const s=n.getImageData(0,0,t.width,t.height);for(let a=0;a<s.data.length;a+=4){const o=(s.data[a]+s.data[a+1]+s.data[a+2])/3;for(let l=0;l<3;l++)s.data[a+l]=Math.min(255,(o+(s.data[a+l]-o)*.3)*1.35)}n.putImageData(s,0,0);const r=new Ii(t);return r.wrapS=r.wrapT=Ai,r.colorSpace=Et,r.anisotropy=8,r}function p_(){const i=[],e=[],t=[],n=[],s=new Ln,r=new z,a=new z;for(let l=0;l<42;l++){const c=1-2*(l+.5)/42,u=l*2.39996,h=Math.sqrt(1-c*c),d=.62+l*37%11/40;a.set(Math.cos(u)*h*d,c*d,Math.sin(u)*h*d),s.setFromEuler(new yn(l*1.3,l*2.1,l*.7));const f=i.length/3;for(const[g,_]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.set(g*.46,_*.46,0).applyQuaternion(s).add(a),i.push(r.x,r.y,r.z),r.normalize(),e.push(r.x,r.y*.8+.25,r.z),t.push((g+1)/2,(_+1)/2);n.push(f,f+1,f+2,f,f+2,f+3)}const o=new At;return o.setAttribute("position",new tt(i,3)),o.setAttribute("normal",new tt(e,3)),o.setAttribute("uv",new tt(t,2)),o.setIndex(n),o}function m_(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");for(let s=0;s<330;s++){const r=s*2.39996,a=Math.sqrt(s/330)*58,o=150+s*53%100;e.fillStyle=`rgb(${o},${o},${o*.86|0})`,e.save(),e.translate(64+Math.cos(r)*a,64+Math.sin(r)*a),e.rotate(s*1.9),e.beginPath(),e.ellipse(0,0,4.4,2.2,0,0,Math.PI*2),e.fill(),e.restore()}const t=new Ii(i);t.colorSpace=Et;const n=new Si({map:t,alphaTest:.45,side:nn});return n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;")},n}const _t={kerb:1.35,left:{cycle:2.1,car:1.45,van:1.45},speed:{cycle:3.6,car:5.6,van:3.4},nose:{cycle:.95,car:1.98,van:2.42},half:{cycle:.35,car:.95,van:1},unseen:60,brake:4.5,go:1.5,body:.28};class yu{constructor(e){this.pts=e;for(let t=1;t<e.length;t++)this.at.push(this.at[t-1]+Math.hypot(e[t].x-e[t-1].x,e[t].z-e[t-1].z));this.len=this.at[this.at.length-1]}at=[0];len;get(e){e=Math.max(0,Math.min(this.len,e));let t=1;for(;t<this.at.length-1&&this.at[t]<e;)t++;const n=this.pts[t-1],s=this.pts[t],r=this.at[t]-this.at[t-1]||1,a=(e-this.at[t-1])/r;return{x:n.x+(s.x-n.x)*a,z:n.z+(s.z-n.z)*a,face:Math.atan2(s.x-n.x,s.z-n.z)}}side(e,t=3){const n=[];for(let s=0;s<=this.len;s+=t){const r=this.get(s),a=this.get(s-2).face,o=this.get(s+2).face,l=Math.atan2(Math.sin(a)+Math.sin(o),Math.cos(a)+Math.cos(o));n.push({x:r.x+Math.cos(l)*e,z:r.z-Math.sin(l)*e})}return n}}const Su=["Trumpington Street","King's Parade","Senate House Hill","Trinity Street","St John's Street"];function g_(i){const e=(a,o)=>Math.hypot(a.x-o.x,a.z-o.z)<.6,t=_u(i).filter(a=>Su.includes(a.name)).map(a=>a.line),n=t.findIndex(a=>a.some(o=>o.z<i.box.z0));let s=t.splice(Math.max(0,n),1)[0]??[{x:i.start.x,z:i.start.z},{x:i.start.x,z:i.start.z+1}];s[0].z>s[s.length-1].z&&(s=[...s].reverse());const r=(a,o)=>{const l=a[a.length-1];let c=a;return o.forEach((u,h)=>{for(const d of[u,[...u].reverse()])if(e(d[0],l)&&d[d.length-1].z>l.z){const f=r([...a,...d.slice(1)],o.filter((g,_)=>_!==h));f[f.length-1].z>c[c.length-1].z&&(c=f)}}),c};return s=r(s,t),new yu(s.filter((a,o,l)=>{const c=u=>!!u&&u.z>i.box.z0+4&&u.z<i.box.z1-4;return c(a)||c(l[o-1])||c(l[o+1])}).map((a,o,l)=>{const c=i.box.z0+6,u=i.box.z1-6,h=a.z<c?l[o+1]:a.z>u?l[o-1]:null;if(!h)return a;const d=a.z<c?c:u,f=(d-a.z)/(h.z-a.z||1);return{x:a.x+(h.x-a.x)*f,z:d}}))}function x_(i,e,t){const n=[];for(const s of[-1,1]){let r=[];const a=()=>{r.length>12&&n.push(new yu(r)),r=[]};for(let o=0;o<=i.len;o+=3){const l=i.side((t(o)+_t.kerb)*s,3)[Math.round(o/3)];if(!l)break;const c=e.push(l.x,l.z,.45),u=r[r.length-1],h=Math.hypot(c.x-l.x,c.z-l.z)<1&&!e.inside(c.x,c.z),d=!u||Math.hypot(c.x-u.x,c.z-u.z)<5&&e.reach(u,c,.25)===1;(!h||!d)&&a(),h&&r.push({x:c.x,z:c.z})}a()}return n}const Ha=(i,e,t)=>{let n=(e-i)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),i+n*Math.min(1,t)};class __{constructor(e,t,n={walk:9,cycle:3,car:0,van:1}){this.walls=t;const s=this.way=g_(e),r=e.roads.filter(l=>Su.includes(l.name)),a=l=>{const c=s.get(l);let u=9,h=3.5;for(const d of r)for(const[f,g]of d.line){const _=Math.hypot(f-c.x,g-c.z);_<u&&(u=_,h=d.w/2)}return h};this.paths=x_(s,t,a);const o=this.paths.reduce((l,c)=>l+c.len,0);for(let l=0;l<n.walk&&o>40;l++){let c=o*((l+.35)/n.walk),u=0;for(;c>this.paths[u].len;)c-=this.paths[u++].len;this.walkers.push({way:this.paths[u],s:c,dir:l%2?1:-1,pace:1.15+l*37%10*.035,v:0,x:0,z:0,face:0,stride:l,aside:0,look:l,wait:0})}s.len>80&&["cycle","car","cycle","van","cycle"].forEach((l,c)=>{this.riders.filter(u=>u.kind===l).length<n[l]&&this.riders.push({kind:l,s:s.len*((c*.37+.12)%1),dir:l==="cycle"&&c%4?-1:1,v:_t.speed[l],x:0,z:0,face:0,wheel:0,lean:0,look:c,out:!1})});for(const l of this.walkers)this.put(l,9);for(const l of this.riders)this.set(l,9)}way;paths;walkers=[];riders=[];lanes=new Map;left(e,t,n){const s=e+t;let r=this.lanes.get(s);if(!r){const l=[];for(let u=0;u<=this.way.len+3;u+=3){const h=this.way.get(u),d=t>0?h.face:h.face+Math.PI;let f=_t.left[e];for(;f>0;f-=.1){const g=h.x-Math.cos(d)*f,_=h.z+Math.sin(d)*f;if(!this.walls.push(g,_,_t.half[e]+.25).hit&&!this.walls.inside(g,_))break}l.push(Math.max(0,f))}const c=l.map((u,h)=>Math.min(...l.slice(Math.max(0,h-2),h+3)));r=c.map((u,h)=>{const d=c.slice(Math.max(0,h-2),h+3);return Math.min(c[h]+.12,d.reduce((f,g)=>f+g,0)/d.length)}),this.lanes.set(s,r)}const a=Math.max(0,Math.min(r.length-2,Math.floor(n/3))),o=n/3-a;return r[a]+(r[a+1]-r[a])*Math.min(1,o)}put(e,t){const n=e.way.get(e.s),s=e.dir>0?n.face:n.face+Math.PI,r=n.x+Math.cos(s)*e.aside,a=n.z-Math.sin(s)*e.aside;e.x=r,e.z=a,e.face=Ha(e.face,s,t*5)}set(e,t){const n=this.way.get(e.s),s=e.dir>0?n.face:n.face+Math.PI,r=-this.left(e.kind,e.dir,e.s),a=n.x+Math.cos(s)*r,o=n.z-Math.sin(s)*r,l=e.face;e.x=a,e.z=o,e.face=Ha(e.face,s,t*(e.kind==="cycle"?3:2.2)),t>0&&t<1&&(e.lean+=(Math.max(-.2,Math.min(.2,(e.face-l)/t*e.v/9.8))-e.lean)*Math.min(1,t*5))}busy=1;hour(e){const t=e/60;this.busy=t>=7.5&&t<19?1:t>=6&&t<23.5?.55:.12}on(e,t){return e<Math.ceil(t*this.busy)}update(e,t){e=Math.min(e,.1);const n=this.walkers.filter((s,r)=>this.on(r,this.walkers.length));for(const s of n){const r=Math.sin(s.face),a=Math.cos(s.face);let o=!1,l=0;for(const f of[t,...n]){if(f===s)continue;const g=f.x-s.x,_=f.z-s.z,m=g*r+_*a,p=g*a-_*r;m>0&&m<2.6&&Math.abs(p)<.75&&(l=p-s.aside*0>0?-.6:.6,m<.75&&Math.abs(p)<.5&&(o=!0))}const c=s.aside+l,u=l===0||!this.walls.push(s.x+a*Math.sign(l)*.35,s.z-r*Math.sign(l)*.35,.3).hit,h=l===0?0:u?Math.max(-.8,Math.min(.8,c)):s.aside;s.aside+=Math.max(-.7*e,Math.min(.7*e,h-s.aside)),s.wait=o?s.wait+e:0;const d=o&&s.wait<4?0:s.pace;s.v+=(d-s.v)*Math.min(1,e*6),o&&s.wait>=4&&(s.dir=s.dir>0?-1:1,s.aside=-s.aside,s.wait=0),s.s+=s.v*s.dir*e,s.stride+=s.v*e,(s.s<=0||s.s>=s.way.len)&&(s.s=Math.max(0,Math.min(s.way.len,s.s)),s.dir=s.dir>0?-1:1,s.aside=-s.aside),this.put(s,e)}for(const s of this.riders){const r=_t.nose[s.kind],a=_t.half[s.kind],o=Math.sin(s.face),l=Math.cos(s.face);if(s.out){if(Math.hypot(s.x-t.x,s.z-t.z)>_t.unseen){const _=s.dir>0?0:this.way.len,m=this.way.get(_);Math.hypot(m.x-t.x,m.z-t.z)>_t.unseen&&!this.riders.some(p=>p!==s&&!p.out&&Math.abs(p.s-_)<14)&&(s.s=_,s.out=!1,s.v=_t.speed[s.kind],this.set(s,9))}continue}let c=60;const u=(_,m,p)=>{const S=_.x-s.x,w=_.z-s.z,v=S*o+w*l,A=Math.abs(S*l-w*o);v>0&&A<a+p&&(c=Math.min(c,v-r-m))};u(t,t.riding?.95:.35,.55);for(const _ of n)u(_,.35,.35);for(const _ of this.riders)_!==s&&!_.out&&_.dir===s.dir&&u(_,_t.nose[_.kind],_t.half[_.kind]+.2);const h=Math.abs(Ha(0,this.way.get(s.s+s.dir*7).face-this.way.get(s.s).face,1)),d=_t.speed[s.kind]*(h>.35?.5:1),f=Math.max(0,c-1.6),g=Math.min(d,Math.sqrt(2*_t.brake*.7*f));s.v=g<s.v?Math.max(g,s.v-_t.brake*2*e):Math.min(g,s.v+_t.go*e),s.s+=s.v*s.dir*e,s.wheel+=s.v*e/(s.kind==="cycle"?.34:.315),(s.s<=0||s.s>=this.way.len)&&(s.s=Math.max(0,Math.min(this.way.len,s.s)),s.out=!0),this.set(s,e)}}push(e,t,n){for(let s=0;s<this.walkers.length;s++){if(!this.on(s,this.walkers.length))continue;const r=this.walkers[s],a=e-r.x,o=t-r.z,l=Math.hypot(a,o),c=n+_t.body;if(l<c){const u=l>1e-4?c/l:0;e=u?r.x+a*u:r.x+c,t=u?r.z+o*u:r.z}}for(const s of this.riders){if(s.out)continue;const r=Math.sin(s.face),a=Math.cos(s.face),o=e-s.x,l=t-s.z,c=o*r+l*a,u=o*a-l*r,h=_t.nose[s.kind]+n,d=_t.half[s.kind]+n;if(Math.abs(c)<h&&Math.abs(u)<d){const f=h-Math.abs(c),g=d-Math.abs(u),_=f<g?c+Math.sign(c||1)*f:c,m=f<g?u:u+Math.sign(u||1)*g;e=s.x+r*_+a*m,t=s.z+a*_-r*m}}return{x:e,z:t}}slow(e,t,n){const s=Math.sin(n),r=Math.cos(n);let a=60,o=0;const l=(c,u,h,d,f)=>{const g=c.x-e,_=c.z-t,m=g*s+_*r,p=Math.abs(g*r-_*s);m>0&&p<.35+h&&m-u<a&&(a=m-u,o=Math.max(0,d*Math.cos(f-n)))};this.walkers.forEach((c,u)=>{this.on(u,this.walkers.length)&&l(c,.35,.4,c.v,c.face)});for(const c of this.riders)c.out||l(c,_t.nose[c.kind],_t.half[c.kind],c.v,c.face);return o+Math.sqrt(2*2.6*Math.max(0,a-1.5))}}function v_(i){const e=new DataView(i).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n={};let s=4+e;const r=()=>{s+=(4-s%4)%4};for(const a of t.parts){const o=new Int16Array(i,s,a.n*3);s+=a.n*6,r();const l=new Int8Array(i,s,a.n*3);s+=a.n*3;const c=new Uint8Array(i,s,a.n*4);s+=a.n*4,r();const u=new Uint16Array(i,s,a.i);s+=a.i*2,r();const h=new At,d=new Uint8Array(a.n),f=new Uint16Array(a.n*4),g=new Float32Array(a.n*4);for(let _=0;_<a.n;_++)d[_]=c[_*4],f[_*4]=c[_*4+1],f[_*4+1]=c[_*4+2],g[_*4+1]=c[_*4+3]/255,g[_*4]=1-g[_*4+1];h.setAttribute("position",new vt(Float32Array.from(o,_=>_/1e3),3)),h.setAttribute("normal",new vt(Float32Array.from(l,_=>_/120),3)),h.setAttribute("skinIndex",new vt(f,4)),h.setAttribute("skinWeight",new vt(g,4)),h.setIndex(new vt(u,1)),n[a.name]={g:h,slot:d}}return{slots:t.slots,part:n}}const M_=async(i="./marks/things.bin")=>{const e=await fetch(i);if(!e.ok)throw new Error(`things ${e.status}`);return v_(await e.arrayBuffer())},y_={skin:"#d9a688",hair:"#3d2a20",top:"#397397",under:"#ece4d6",leg:"#2b3244",shoe:"#2a221e",bag:"#5d4f36",scarf:"#a24330",hat:"#6d2c38",eye:"#17120f",lip:"#a5675a",paint:"#1f6b52",tyre:"#19191b",metal:"#aeb3b8",leather:"#5b3a22",wicker:"#a97e49",lamp:"#f6f2e4",tail:"#8c1410",glass:"#1d262d",dark:"#17181b",plate:"#dfe0da"};function Ji(i,e,t={},n=[],s){const{g:r,slot:a}=i.part[e],o=new At;for(const m of["position","normal","skinIndex","skinWeight"])o.setAttribute(m,r.getAttribute(m));const l=i.slots.map(m=>new Ue(t[m]??y_[m]??"#888")),c=new Float32Array(a.length*3);a.forEach((m,p)=>{l[m].toArray(c,p*3)}),o.setAttribute("color",new vt(c,3));const u=new Set(n.map(m=>i.slots.indexOf(m))),h=r.index.array,d=r.getAttribute("skinIndex").array,f=r.getAttribute("skinWeight").array,g=m=>d[m*4+(f[m*4+1]>.5?1:0)],_=[];for(let m=0;m<h.length;m+=3)!u.has(a[h[m]])&&(!s||[0,1,2].some(p=>s.includes(g(h[m+p]))))&&_.push(h[m],h[m+1],h[m+2]);return o.setIndex(_),o}const S_=new Si({vertexColors:!0,side:nn}),Cs=new Qh({vertexColors:!0,shininess:60,specular:"#3a3f44",side:nn}),Ps=.92,Bo=.49,b_=.98,w_=1.5,zo=1.41,Go=1.14,E_=Ps-Bo,T_=.41,A_=zo-Go,R_=.27,sh=[["hips",null,0,Ps,0],["top","hips",0,b_,0],["head","top",0,w_,0],["legL","hips",-.09,Ps,0],["shinL","legL",-.092,Bo,0],["legR","hips",.09,Ps,0],["shinR","legR",.092,Bo,0],["armL","top",-.19,zo,0],["foreL","armL",-.2,Go,0],["armR","top",.19,zo,0],["foreR","armR",.2,Go,0]],rh=new z(0,-1,0),C_=new Ln;function ah(i,e,t,n,s,r){const a=s.clone().sub(i.position),o=Math.min(t+n-.002,Math.max(.05,a.length()));a.normalize();const l=(o*o+t*t-n*n)/(2*o),c=Math.sqrt(Math.max(0,t*t-l*l)),u=r.clone().addScaledVector(a,-r.dot(a)).normalize(),h=a.clone().multiplyScalar(l).addScaledVector(u,c),d=a.clone().multiplyScalar(o).sub(h).normalize();i.quaternion.setFromUnitVectors(rh,h.normalize()),e.quaternion.copy(i.quaternion).invert().multiply(C_.setFromUnitVectors(rh,d))}const Zt={crank:{y:.29,z:.05,r:.17},wheels:[-.53,.52],axle:.343,grip:{x:.272,y:1.055,z:-.13},seat:.2,hip:1.035};function Zr(i,e,t){const n=new rn,s={},r=sh.map(([v,A,E,x,b])=>{const I=s[v]=new Hh,R=sh.find(D=>D[0]===A);return I.position.set(E-(R?.[2]??0),x-(R?.[3]??0),b-(R?.[4]??0)),A&&s[A].add(I),I}),a=new _f(Ji(i,e.body,e.paint,e.skip,t),S_);a.add(s.hips),a.updateMatrixWorld(!0),a.bind(new al(r)),a.frustumCulled=!1,n.add(a),n.scale.setScalar(e.tall??1);const{hips:o,top:l,head:c,legL:u,shinL:h,legR:d,shinR:f,armL:g,foreL:_,armR:m,foreR:p}=s,S=new z,w=()=>{for(const v of r)v.rotation.set(0,0,0)};return{all:n,bone:s,mesh:a,walk(v,A){w();const E=v*4.2,x=Math.min(1,A*1.25),b=Math.sin(E)*.46*x;o.position.y=Ps-Math.abs(Math.sin(E))*.045*x,o.rotation.y=-Math.sin(E)*.06*x,l.rotation.set(-.03-.05*A,Math.sin(E)*.14*x,0),c.rotation.y=-Math.sin(E)*.08*x;for(const[I,R,D]of[[d,f,1],[u,h,-1]])I.rotation.x=b*D+.03*x,R.rotation.x=-.04-Math.max(0,Math.cos(E)*D)*.95*x;for(const[I,R,D]of[[m,p,1],[g,_,-1]])I.rotation.set(-b*D*.85,0,D*.045),R.rotation.x=.16+Math.max(0,-b*D)*.7+.25*A*x},ride(v){w();const A=Zt.crank;o.position.y=Zt.hip,l.rotation.x=-.2,c.rotation.x=.14;for(const[x,b,I,R]of[[u,h,-.11,v],[d,f,.11,v+Math.PI]])ah(x,b,E_,T_,S.set(I,A.y+Math.cos(R)*A.r+.09-Zt.hip,A.z-Zt.seat-Math.sin(R)*A.r+.05),new z(I*.6,.2,-1));l.updateMatrix();const E=l.matrix.clone().invert();for(const[x,b,I]of[[g,_,-1],[m,p,1]])ah(x,b,A_,R_,S.set(I*(Zt.grip.x-.012),Zt.grip.y+.05-Zt.hip,Zt.grip.z-Zt.seat+.075).applyMatrix4(E),new z(I*.22,-1,.3))}}}function bu(i,e="#1f6b52",t){const n=new rn;n.add(new dt(Ji(i,"bike",{paint:e}),Cs));const s=Ji(i,"wheel"),r=Zt.wheels.map(l=>{const c=new dt(s,Cs);return c.position.set(0,Zt.axle,l),n.add(c),c}),a=new dt(Ji(i,"crank"),Cs);a.position.set(0,Zt.crank.y,Zt.crank.z),n.add(a);const o=t?Zr(i,t,[8,10]):null;return o&&(o.ride(0),o.all.position.z=Zt.seat,o.all.visible=!1,n.add(o.all)),{all:n,arms:o?.all??new rn,reach(l){o?.ride(l)},roll(l,c=0){for(const u of r)u.rotation.x=-l;a.rotation.x=-c}}}const P_={car:[.76,1.24,-1.2],van:[.8,1.55,-1.5]};function I_(i,e,t){const n=new rn,s=Ji(i,"carwheel",{metal:"#8d9196"});n.add(new dt(Ji(i,e,{paint:t}),Cs));const[r,a,o]=P_[e],l=[a,o].flatMap(c=>[1,-1].map(u=>{const h=new rn,d=new dt(s,Cs);return h.position.set(r*u,.315,-c),h.rotation.y=u>0?0:Math.PI,h.add(d),n.add(h),{w:d,s:u}}));return{all:n,roll(c){for(const{w:u,s:h}of l)u.rotation.x=-c*h}}}const Ir=[{body:"woman",paint:{top:"#8a5b3c",leg:"#22242b",hair:"#5a3420"},skip:["bag","hat"]},{body:"man",paint:{top:"#2e3a34",leg:"#3a4458",hair:"#1d1714",skin:"#8a5a3f"},skip:["scarf","hat"]},{body:"woman",paint:{top:"#29324a",leg:"#2a2a30",hair:"#17130f",skin:"#e0b394",bag:"#7b3a35"},skip:["scarf","hat"]},{body:"man",paint:{top:"#6f6a5e",leg:"#2f2d2c",hair:"#b9b4ab",skin:"#dcae92"},skip:["bag","hat"],tall:.97},{body:"man",paint:{top:"#7b2f34",leg:"#33415c",hair:"#6b4a2c"},skip:["bag","scarf"],tall:1.03},{body:"woman",paint:{top:"#55705f",leg:"#3b2f2a",hair:"#231a16",skin:"#a8714e",scarf:"#d2a545"},skip:["bag","hat"],tall:.96},{body:"man",paint:{top:"#22262c",leg:"#514a3f",hair:"#2a1e18",skin:"#c98d6b",bag:"#2c3d52"},skip:["scarf","hat"]},{body:"woman",paint:{top:"#b79a6e",leg:"#2c3140",hair:"#a5773f",hat:"#4d5b73"},skip:["bag","scarf"]},{body:"man",paint:{top:"#4a5a77",leg:"#25262b",hair:"#4a2f1f"},skip:["bag","scarf","hat"]}],L_={car:"#8a969f",van:"#dfe2df"},oh=["#7a2f2a","#23262b","#4d6b86"];function zr(i,e){const t=document.createElement("canvas");t.width=t.height=64;const n=t.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,"rgba(0,0,0,.62)"),s.addColorStop(.55,"rgba(0,0,0,.4)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const r=new dt(new qn(i,e).rotateX(-Math.PI/2),new Fs({map:new Ii(t),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8}));return r.position.y=.03,r.renderOrder=2,r}const wu=zr,D_={cycle:[[0,.745,-.63,0],[0,.705,.645,1]],car:[[-.56,.66,-1.9,0],[.56,.66,-1.9,0],[-.66,.74,1.97,1],[.66,.74,1.97,1]],van:[[-.62,.86,-2.33,0],[.62,.86,-2.33,0],[-.78,.92,2.44,1],[.78,.92,2.44,1]]};let Va=null;function N_(i){if(!Va){const s=document.createElement("canvas");s.width=s.height=64;const r=s.getContext("2d"),a=r.createRadialGradient(32,32,1,32,32,32);a.addColorStop(0,"#fff"),a.addColorStop(.18,"rgba(255,255,255,.75)"),a.addColorStop(.45,"rgba(255,255,255,.16)"),a.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=a,r.fillRect(0,0,64,64),Va=new Ii(s)}const e=D_[i],t=new At;t.setAttribute("position",new tt(e.flatMap(s=>s.slice(0,3)),3)),t.setAttribute("color",new tt(e.flatMap(s=>s[3]?[1,.1,.06]:[1,.94,.8]),3));const n=new Vh(t,new ll({map:Va,vertexColors:!0,size:i==="cycle"?.45:.95,transparent:!0,depthWrite:!1,blending:Gr,toneMapped:!1}));return n.visible=!1,n}function U_(i,e,t){const s=e.walkers.map(o=>{const l=Zr(i,Ir[o.look%Ir.length]);return l.all.add(zr(.75,.75)),t.add(l.all),l}),r=e.riders.map(o=>{const l=new rn;l.rotation.order="YXZ";let c;if(o.kind==="cycle"){const h=bu(i,oh[o.look%oh.length]),d=Zr(i,Ir[(o.look*3+4)%Ir.length]);d.all.position.z=Zt.seat,l.add(h.all,d.all,zr(.8,2.1)),c=f=>{h.roll(f,f*.38),d.ride(f*.38)}}else{const h=I_(i,o.kind,L_[o.kind]);l.add(h.all,zr(_t.half[o.kind]*2.7,_t.nose[o.kind]*2.5)),c=h.roll}const u=N_(o.kind);return l.add(u),t.add(l),{g:l,roll:c,lamp:u}});let a=!1;return{night(o){a=o},draw(o,l){e.walkers.forEach((c,u)=>{const h=s[u];h.all.visible=e.on(u,e.walkers.length)&&Math.hypot(c.x-o,c.z-l)<130,h.all.visible&&(h.all.position.set(c.x,0,-c.z),h.all.rotation.y=-c.face,h.walk(c.stride,c.v/1.6))}),e.riders.forEach((c,u)=>{const h=r[u];h.g.visible=!c.out&&Math.hypot(c.x-o,c.z-l)<130,h.g.visible&&(h.g.position.set(c.x,0,-c.z),h.g.rotation.set(0,-c.face,c.kind==="cycle"?-c.lean:0),h.roll(c.wheel),h.lamp.visible=a)})},all:[...s.map(o=>o.all),...r.map(o=>o.g)]}}const Ft=1440,ss=i=>{const[e,t]=i.split(":").map(Number);return e*60+t},Eu=i=>{const e=(Math.floor(i)%Ft+Ft)%Ft;return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`},Xt=i=>Math.floor(i/Ft)+1;function F_(i,e){const t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())),n=s=>(s+6)%7;return t.setUTCDate(t.getUTCDate()+n(i.town.firstWeekday)-n(t.getUTCDay())),t.toISOString().slice(0,10)}function cs(i,e){const t=new Date(i+"T00:00:00Z");return t.setUTCDate(t.getUTCDate()+Xt(e)-1),t}function Tu(i,e,t){const[n,s]=i.time.sun[cs(e,t).getUTCMonth()].map(ss);return{rise:n,set:s}}function k_(i,e,t,n){return n>=i.time.idleStopSeconds?e:e+t/60*i.time.scale}function O_(i,e){const t=i.time.sleep,n=ss(t.until),s=e%Ft,r=e-s+n+(s<n?0:Ft);return[...t.hours.map(a=>({id:`h${a}`,wake:e+a*60})),{id:"morning",wake:r}]}const B_=(i,e)=>{const t=e%Ft;return t<ss(i.time.sleep.earliest)&&t>=ss(i.time.sleep.until)},z_="one",G_={en:"the town",zh:"小镇"},H_={en:"coins",zh:"币"},V_=1e4,W_={min:18,max:80},X_=4,q_=3,Y_={说明:"这个镇的名字、币名、开局。镇名币名先占位,老板挑好后只改这里。1 币照 1 英镑标价。note 里只写价目表的第几节,不写真店名(会打进包里)",id:z_,name:G_,coin:H_,start:V_,ages:W_,firstWeekday:X_,days:q_},K_=10,Z_=180,$_=7,J_={from:"05:00",street:"22:00",gap:1.5,visit:20,passMin:2.5,passMax:6,passers:6},Q_=45,j_={hours:[6,8],until:"07:00",earliest:"20:00"},ev=60,tv=30,nv=[["08:02","16:13"],["07:17","17:10"],["06:16","18:01"],["06:03","19:55"],["05:04","20:46"],["04:36","21:22"],["04:54","21:16"],["05:41","20:27"],["06:31","19:17"],["07:22","18:07"],["07:19","16:08"],["08:02","15:46"]],iv="每月 15 号,用公式算的(tools/sun.mjs),当地钟点,含夏令时;没和官方日出表对过",sv={说明:"时间比例只写在这一处。真实 1 分钟 = 游戏几分钟",scale:K_,idleStopSeconds:Z_,longWaitShrink:$_,wait:J_,startBeforeSunset:Q_,sleep:j_,duskBeforeSunset:ev,duskAfterSunset:tv,sun:nv,sunNote:iv},rv=5,av=[{id:"shared",rent:500,bills:"included",note:"二版·一,合租单间约数,摘要"},{id:"lane",rent:740,bills:"own",band:"A",note:"二版·一,统计局 2026-11 全区平均"},{id:"river",rent:971,bills:"own",band:"B",note:"二版·一,统计局 2026-11 全区平均;市政税档是估的"}],ov={说明:"房源虚构。rent 是月租。押金 = 月租 × 12 ÷ 52 × depositWeeks(法定上限五周)",depositWeeks:rv,homes:av},lv={A:1653.26,B:1928.8,singleShare:.75,how:"snippet"},cv={month:100.65,how:"page"},hv={month:35.02,how:"page"},uv={month:24,how:"page"},dv={month:10,how:"page"},fv={month:138,how:"snippet"},pv={说明:"每月账单。council 是一年的数,独住打 singleShare。how: page=打开过网页 snippet=只看到摘要 est=我们估的",council:lv,energy:cv,water:hv,broadband:uv,phone:dv,food:fv},mv=1.1,gv={cook:30,ready:10,how:"est"},xv=[{id:"milk",price:1.65,sell:!0,unit:"ml",size:2272,how:"snippet"},{id:"eggs",price:1.8,sell:!0,unit:"each",size:6,how:"snippet"},{id:"bread",price:.8,sell:!0,unit:"slice",size:18,how:"snippet"},{id:"rice",price:1.25,sell:!0,unit:"g",size:1e3,how:"snippet"},{id:"potatoes",price:1.32,sell:!0,unit:"g",size:2e3,how:"snippet"},{id:"chicken",price:10,sell:!0,ready:!0,unit:"meal",size:1,how:"snippet"},{id:"soup",price:4.95,sell:!1,ready:!0,unit:"meal",size:1,how:"snippet"},{id:"toastie",price:5.95,sell:!1,ready:!0,unit:"meal",size:1,how:"snippet"}],_v=[{id:"lamp",price:18,how:"est"},{id:"rug",price:28,how:"est"}],vv=[{id:"eggs-toast",uses:{eggs:2,bread:2}},{id:"egg-rice",uses:{eggs:1,rice:75}},{id:"eggs-potatoes",uses:{eggs:2,potatoes:300}},{id:"milk-toast",uses:{milk:200,bread:2}}],Mv={说明:"绿门店的货架。price 是网查价,待核;sell=false 只摆不卖。packs 是一包有多少(size 的单位在 unit)。factor:街角小店比表里的大店价贵多少,1.1 = 贵一成,估的,待核",factor:mv,minutes:gv,items:xv,things:_v,recipes:vv},yv=[{from:16,wage:8},{from:18,wage:10.85},{from:21,wage:12.71}],Sv={说明:"每小时最低工资,按游戏里的年龄;政府网站,2026-04 起",wages:yv},bv=3,wv=[{from:"street",to:"shared",minutes:0,how:"est"},{from:"street",to:"lane",minutes:3,how:"est"},{from:"street",to:"river",minutes:8,how:"est"},{from:"home",to:"supermarket",minutes:30,how:"est"}],Ev={说明:"地方之间真实走几分钟。游戏里走几秒由时间比例算,不写在这里。老板走过的以他为准",streetSpeed:bv,routes:wv},Tv=[{id:"cook",minutesLess:1,floor:1},{id:"figures",breakEven:!0},{id:"golf",asks:"putting"},{id:"learn",jobFirst:"tea"}],Av={说明:"开局选的拿手本事。不多给钱,只有四处小用处。minutesLess:第三天卖热食,头一份少等几分钟,最少等 floor 分钟;breakEven:定价时显示回本份数;asks:第二天老摊主多问一句(文字的编号);jobFirst:招工板先翻开哪张",skills:Tv},Rv=2,Cv=!0,Pv={times:["11:00","15:00"],early:10,late:10,gone:60,book:15,spare:5,minutes:20,how:"est",说明:"今天明天各两格。early:提前几分钟就能进;late:晚几分钟还算准时;gone:过多久算没去;book:离开始不到这些分钟就不给约了;spare:纸条上出发时间多留几分钟。minutes:面试聊多久。都是估的"},Iv={start:"08:00",week:3,grace:10,gone:60,wake:60,leave:30,pay:"18:00",how:"est",说明:"排班。start:几点开工;week:一周最多几班;grace:晚几分钟内不算迟;gone:晚这么多分钟算没来;wake、leave:有班那天睡觉和干等先停在开工前几分钟;pay:周五几点发钱。都是估的游戏规矩"},Lv=[{id:"cleaner",hours:8,training:!1,open:!1},{id:"security",hours:8,training:!0,open:!1},{id:"porter",hours:8,training:!1,open:!0},{id:"tea",hours:1,training:!1,open:!0}],Dv={extra:.5},Nv={说明:"绿门边的招工板。时薪按年龄查 work.json,不写在这里。open=false 印「下一步开放」。店名是虚构暂名,写在文字表里。from:第几天早上贴出来。tea 是第一块里唯一能接的,一回",from:Rv,hiring:Cv,interview:Pv,rota:Iv,jobs:Lv,market:Dv},Uv=60,Fv=[{id:"shop",likes:"toastie",budget:6.5,lunch:"12:30",stay:10,here:["07:00","18:00"],how:"est"},{id:"trader",likes:"soup",budget:5,lunch:"11:00",stay:30,here:["07:00","16:00"],how:"est"}],kv={说明:"两位街坊。budget:一顿午饭最多肯花多少,估的,摆摊那天按它算;likes:爱吃什么;lunch:几点吃饭;stay:歇几分钟;here:几点到几点在街上;again:谢绝以后至少隔几分钟(游戏里)才再问",again:Uv,folk:Fv},Ov=20,Bv=3,zv=7,Gv={from:"11:30",to:"12:15",off:.1,walk:.9,how:"est"},Hv="11:00",Vv="14:00",Wv="est",Xv=[11,12,1,2,3],qv=40,Yv=[{id:"food",cost:2.2,worth:6.3,minutes:5,eat:!0,hot:!0},{id:"drink",cost:.6,worth:4,minutes:2,hot:!0},{id:"sweet",cost:1.1,worth:5,minutes:1,eat:!0},{id:"made",cost:5,worth:11,minutes:1},{id:"used",cost:2,worth:7,minutes:1}],Kv=[{id:"trader",at:"11:00",wait:30,likes:["food","drink"]},{id:"postie",at:"11:04",wait:12,purse:1.02,likes:["drink","food","used"]},{id:"shopper",at:"11:10",wait:12,purse:1.1,likes:["sweet","made","used"]},{id:"teacher",at:"11:16",wait:12,purse:1,likes:["food","drink","sweet","used"]},{id:"walker",at:"11:25",wait:10,purse:.9,likes:["food","drink","used"]},{id:"painter",at:"11:31",wait:12,purse:1.08,likes:["drink","sweet","made"]},{id:"student",at:"11:40",wait:6,purse:.93,likes:["drink","sweet","used","made"]},{id:"farmer",at:"11:46",wait:14,purse:1.12,likes:["food","drink","used"]},{id:"baker",at:"11:55",wait:10,purse:1.15,likes:["food","sweet"]},{id:"florist",at:"12:00",wait:12,purse:1.02,likes:["sweet","drink","made","food"]},{id:"collector",at:"12:05",wait:10,purse:1.2,likes:["made","used","drink"]},{id:"builder",at:"12:14",wait:15,purse:1.05,likes:["food","drink"]},{id:"driver",at:"12:17",wait:15,purse:.92,likes:["food","drink","sweet"]},{id:"cyclist",at:"12:20",wait:15,purse:1.25,likes:["food","drink"]},{id:"nurse",at:"12:24",wait:14,purse:.95,likes:["food","drink","sweet","made"]},{id:"porter",at:"12:27",wait:16,purse:1,likes:["food"]},{id:"shop",at:"12:30",likes:["food","sweet"]},{id:"friend",at:"12:44",wait:12,purse:1.1,likes:["food","drink","sweet","made"],copies:!0},{id:"clerk",at:"12:49",wait:14,purse:.95,likes:["food","drink","sweet","used","made"]},{id:"gardener",at:"12:55",wait:10,purse:.8,likes:["food","drink","used"]},{id:"musician",at:"13:00",wait:14,purse:1.05,likes:["food","drink","used"]},{id:"reader",at:"13:05",wait:10,purse:.9,likes:["sweet","made","used","drink"]},{id:"runner",at:"13:10",wait:12,purse:1.02,likes:["drink","sweet","food"]},{id:"granny",at:"13:15",wait:14,purse:.95,likes:["sweet","made","drink","used"]},{id:"visitor",at:"13:20",wait:12,purse:1.1,likes:["sweet","made"]},{id:"tailor",at:"13:27",wait:12,purse:1,likes:["food","sweet","used","drink"]},{id:"guard",at:"13:33",wait:12,purse:1.04,likes:["food","drink"]},{id:"uncle",at:"13:40",wait:10,purse:1,likes:["food","sweet","used"],eaten:!0},{id:"neighbour",at:"13:48",wait:12,purse:1.1,likes:["food","made","sweet"]},{id:"browser",at:"14:00",wait:10,purse:1.3,likes:["used","made"]},{id:"knitter",at:"14:10",wait:10,purse:1,likes:["drink","sweet","made"]}],Zv={说明:"摆一天摊。摊租、五类成本、人们大约肯花多少、做一份几分钟、来的人,全是我们估的,待核。cost 进货价,worth 一般人肯花的价,every 隔几天一个集日。deal:有客人问两份能不能便宜点,from-to 这段时间里问,off 每份减几成,walk 原价超过他肯花的几成就不买了。客人肯花 = worth × 他的 purse(两位街坊按 folk.json 的 budget 折算)。at 几点到摊前,wait 最多等几分钟",fee:Ov,day:Bv,every:zv,deal:Gv,open:Hv,latest:Vv,how:Wv,coldMonths:Xv,maxQty:qv,kinds:Yv,people:Kv},st={town:Y_,time:sv,homes:ov,bills:pv,shop:Mv,work:Sv,routes:Ev,skills:Av,jobs:Nv,folk:kv,stall:Zv},Mn=i=>Math.round(i*100);function Au(i,e){const t=i.homes.homes.find(n=>n.id===e);if(!t)throw new Error("没有这处房子:"+e);return t}function Ru(i,e,t){const n=Au(i,e),s=Mn(n.rent),r=Math.round(s*12/52*i.homes.depositWeeks),a=s+r;return{rent:s,deposit:r,total:a,left:t-a}}function $v(i,e,t){const n=Ru(i,e,0);return[{t,kind:"rent",amount:-n.rent,what:e},{t,kind:"deposit",amount:-n.deposit,what:e}]}function fl(i,e){const t=Au(i,e),n=i.bills,s=o=>t.bills==="included"?null:Mn(o),r=t.band?n.council[t.band]*n.council.singleShare/12:0,a=[{bill:"rent",amount:Mn(t.rent)},{bill:"council",amount:s(r)},{bill:"energy",amount:s(n.energy.month)},{bill:"water",amount:s(n.water.month)},{bill:"broadband",amount:s(n.broadband.month)},{bill:"phone",amount:Mn(n.phone.month)},{bill:"food",amount:Mn(n.food.month)}];return{rows:a,total:a.reduce((o,l)=>o+(l.amount??0),0)}}const Jv=()=>({noted:!1,at:null,missed:!1,days:[],eight:null,sign:!1,trial:!1}),qs=(i,e)=>e.reduce((t,n)=>t+n.amount,Mn(i.town.start));function Qv(i,e,t){const n=t.reduce((r,a)=>r-a.amount,0),s=qs(i,e);return n>s?{ok:!1,short:n-s}:{ok:!0,book:[...e,...t]}}const jv=i=>i.reduce((e,t)=>e+Math.max(0,-t.amount),0),eM=i=>i.reduce((e,t)=>e+Math.max(0,t.amount),0);function Cu(i,e){const t=i.work.wages.filter(n=>e>=n.from).at(-1);if(!t)throw new Error("没有这个岁数的时薪");return Mn(t.wage)}const Ys=(i,e)=>{const t=i.shop.items.find(n=>n.id===e);if(!t)throw new Error("货架上没有:"+e);return t},pl=(i,e)=>Math.round(Mn(Ys(i,e).price)*i.shop.factor);function Pu(i,e){let t=0;for(const[n,s]of Object.entries(e)){if(!Ys(i,n).sell)throw new Error("价格待核,不能买:"+n);if(!Number.isInteger(s)||s<0)throw new Error("件数不对:"+n);t+=pl(i,n)*s}return t}function tM(i,e,t){return Pu(i,e),Object.entries(e).filter(([,n])=>n>0).map(([n,s])=>({t,kind:Ys(i,n).ready?"ready":"groceries",amount:-pl(i,n)*s,what:`${n}×${s}`}))}function nM(i,e,t){const n={...e};for(const[s,r]of Object.entries(t))r&&(n[s]=(n[s]??0)+Ys(i,s).size*r);return n}function ml(i,e){return[...i.shop.items.filter(t=>t.ready&&(e[t.id]??0)>=1).map(t=>t.id),...i.shop.recipes.filter(t=>Object.entries(t.uses).every(([n,s])=>(e[n]??0)>=s)).map(t=>t.id)]}function Iu(i,e,t){if(!ml(i,e).includes(t))throw new Error("做不了:"+t);const n=i.shop.recipes.find(r=>r.id===t)?.uses??{[t]:1},s={...e};for(const[r,a]of Object.entries(n))s[r]-=a;return s}const iM=i=>Math.round(Mn(i.bills.food.month)*12/365),bi=(i,e)=>{const t=new Date(i+"T00:00:00Z");return t.setUTCDate(t.getUTCDate()+e-1),t.toISOString().slice(0,10)};function gl(i,e){if(e<=i)return!1;const[t,n,s]=e.split("-").map(Number),r=new Date(Date.UTC(t,n,0)).getUTCDate();return s===Math.min(Number(i.slice(8)),r)}const xl=(i,e)=>{const t=e.find(n=>n.kind==="rent");return t?bi(i,Xt(t.t)):i},Lu=(i,e)=>fl(i,e).rows.filter(t=>t.bill!=="food"&&t.amount).map(t=>t.bill==="rent"?{kind:"rent",what:e,amount:t.amount}:{kind:"bills",what:t.bill,amount:t.amount}),sM=i=>i.reduce((e,t)=>e-t.amount,0);function Du(i,e,t,n){if(t===1||t===n)return{pantry:e,cost:0};const s=ml(i,e)[0];return s?{pantry:Iu(i,e,s),cost:0}:{pantry:e,cost:iM(i)}}function rM(i,e,t,n,s){const r={...n,book:[...n.book],owed:[...n.owed]},a={bills:0,short:0,out:0,shared:!1},o=xl(e,r.book);let l=qs(i,r.book);for(;r.paid<Xt(s);r.paid++){const c=Du(i,r.pantry,r.paid,r.ate);if(r.pantry=c.pantry,c.cost&&c.cost<=l?(r.book.push({t:r.paid*Ft-1,kind:"out",amount:-c.cost}),l-=c.cost,a.out+=c.cost):c.cost&&(a.shared=!0),t&&gl(o,bi(e,r.paid+1)))for(const u of Lu(i,t)){const h=r.paid*Ft,d=Math.min(l,u.amount);d&&(r.book.push({t:h,kind:u.kind,amount:-d,what:u.what}),l-=d,a.bills+=d),d<u.amount&&(r.owed.push({t:h,kind:u.kind,amount:d-u.amount,what:u.what}),a.short+=u.amount-d)}}return{life:r,news:a}}function aM(i,e,t,n){const s=[...e,n],r=[];let a=qs(i,s),o=0;for(const l of t){const c=Math.min(a,-l.amount);c&&(s.push({...l,t:n.t,amount:-c}),a-=c,o+=c),c<-l.amount&&r.push({...l,amount:l.amount+c})}return{book:s,owed:r,back:o}}function oM(i,e,t,n,s,r=t,a={},o=0){const l=Lu(i,e).reduce((h,d)=>h+d.amount,0),c=Xt(n);let u=a;for(let h=c;h<c+36500;h++){const d=Du(i,u,h,o);if(u=d.pantry,s-=d.cost,s<0)return bi(t,Math.max(c,h-1));if(gl(r,bi(t,h+1))&&(s-=l),s<0)return bi(t,h)}return bi(t,c+36500)}const lM=()=>({hired:!1,shifts:[],no:[],seen:0}),cM=480,hM=(i,e)=>cs(i,(e-1)*Ft).getUTCDay();function lh(i,e,t){const n=ss(i.jobs.rota.pay),s=Xt(t);for(let r=s;;r++){const a=(r-1)*Ft+n;if(hM(e,r)===5&&a>=t)return a}}const uM=i=>i.shifts.filter(e=>e.state==="booked").sort((e,t)=>e.at-t.at);function dM(i,e,t){const n=uM(e).find(s=>s.at>t);return n?[n.at-i.jobs.rota.wake,n.at-i.jobs.rota.leave,n.at].find(s=>s>t)??null:null}const fM=i=>Math.round(i.rate*cM/60),ch=i=>i.shifts.filter(e=>e.state==="done"&&e.paid===null);function pM(i,e,t,n,s,r){let a=n,o=s;const l={bills:0,short:0,out:0,shared:!1,back:0},c=u=>{const h=rM(i,e,t,a,u);a=h.life,l.bills+=h.news.bills,l.short+=h.news.short,l.out+=h.news.out,l.shared||=h.news.shared};for(;;){const u=Math.min(...ch(o).map(f=>lh(i,e,f.end)));if(!(u<=r))break;const h=ch(o).filter(f=>lh(i,e,f.end)===u);c(u);const d=aM(i,a.book,a.owed,{t:u,kind:"wages",amount:h.reduce((f,g)=>f+fM(g),0),what:"shift"});a={...a,book:d.book,owed:d.owed},l.back+=d.back,o={...o,shifts:o.shifts.map(f=>h.includes(f)?{...f,paid:u}:f)}}return c(r),{life:a,rota:o,news:l}}function mM(i,e,t){const n=xl(i,e);let s=Xt(t)+1;for(;!gl(n,bi(i,s));)s++;return s}const Nu="cambridge.save",Hs="shared",gM=26,xM={minutes:60},_M=i=>Math.max(ss("08:00"),Math.ceil((Tu(st,i,0).rise+20)/10)*10),Uu=(i,e=F_(st,i))=>({v:1,start:e,t:_M(e),age:gM,home:null,days:{book:[],pantry:{},owed:[],paid:1,ate:0},hunt:Jv(),rota:lM(),hire:0,me:null,bike:null}),_l=i=>qs(st,i.days.book),vl=(i,e)=>{const t=Qv(st,i.days.book,e);return t.ok?{ok:!0,s:{...i,days:{...i.days,book:t.book}}}:t};function Fu(i,e){const t=pM(st,i.start,i.home,i.days,i.rota,e);return{s:{...i,t:e,days:t.life,rota:t.rota},news:t.news}}function vM(i){if(i.home)return{ok:!0,s:i};const e=vl(i,$v(st,Hs,i.t));return e.ok?{ok:!0,s:{...e.s,home:Hs}}:e}function MM(i,e){const t=vl(i,tM(st,e,i.t));return t.ok?{ok:!0,s:{...t.s,days:{...t.s.days,pantry:nM(st,t.s.days.pantry,e)}}}:t}function yM(i,e){const t=st.shop.items.some(r=>r.id===e&&r.ready),n=st.shop.minutes[t?"ready":"cook"],s={...i.days,pantry:Iu(st,i.days.pantry,e),ate:Xt(i.t)};return Fu({...i,days:s},i.t+n)}const SM=i=>dM(st,i.rota,i.t),Ml=i=>i.t<i.hire;function bM(i){if(Ml(i))return{ok:!0,s:i};const e=vl(i,[{t:i.t,kind:"travel",amount:-100,what:"bike"}]);return e.ok?{ok:!0,s:{...e.s,hire:i.t+xM.minutes}}:e}const wi=Number.isFinite,hh=i=>i===null||!!i&&wi(i.x)&&wi(i.z)&&wi(i.face),uh=i=>Array.isArray(i)&&i.every(e=>wi(e?.t)&&Number.isInteger(e?.amount)&&typeof e?.kind=="string");function wM(i){try{const e=JSON.parse(i.getItem(Nu)??"null");return!e||e.v!==1||!/^\d{4}-\d\d-\d\d$/.test(e.start)||!wi(e.t)||e.t<0||!Number.isInteger(e.age)||e.home!==null&&e.home!==Hs||!wi(e.hire)||!hh(e.me)||!hh(e.bike)||!uh(e.days?.book)||!uh(e.days?.owed)||!Number.isInteger(e.days.paid)||e.days.paid<1||e.days.paid>Xt(e.t)||!Number.isInteger(e.days.ate)||!e.days.pantry||!Object.entries(e.days.pantry).every(([t,n])=>Ys(st,t)&&wi(n)&&n>=0)||!Array.isArray(e.rota?.shifts)||!e.hunt?null:e}catch{return null}}function EM(i,e){try{i.setItem(Nu,JSON.stringify(e))}catch{}}const dh={home:{from:{x:-25.4,z:-50},to:{x:0,z:-51}},grocer:{from:{x:-16.6,z:16},to:{x:10,z:14}},tea:{from:{x:95.5,z:66},to:{x:130,z:69}}};function TM(i){return Object.keys(dh).map(e=>{const{from:t,to:n}=dh[e],s=i.reach(t,n,.01),r=t.x+(n.x-t.x)*s,a=t.z+(n.z-t.z)*s,o=i.push(r,a,.3).hit;if(s>=1||!o)throw new Error("这儿没有墙:"+e);return{id:e,x:r,z:a,nx:o.x,nz:o.z}})}const AM=4.5,RM=(i,e)=>i.map(t=>({f:t,d:Math.hypot(t.x-e.x,t.z-e.z)})).filter(t=>t.d<AM).sort((t,n)=>t.d-n.d)[0]?.f??null,CM={home:{door:"#2f5fa8",awning:null,sign:"Rooms to let"},grocer:{door:"#2b4a38",awning:"#2f7d4f",sign:"Fruit & Groceries"},tea:{door:"#6b3f2a",awning:"#d9b27c",sign:"Tea Room"}};function PM(i,e){const t=document.createElement("canvas");t.width=512,t.height=80;const n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,512,80),n.fillStyle="#fff6e2",n.font="600 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,256,43);const s=new Ii(t);return s.colorSpace=Et,s.anisotropy=4,s}function IM(i,e){const t=a=>new Si({color:a}),n=new Fs({color:"#d8cdb4"}),s=new Si({color:"#51606b",emissive:"#e0a557",emissiveIntensity:0}),r=[];for(const a of e){const o=CM[a.id],l=new rn,c=(A,E,x,b,I,R,D)=>{const U=new dt(new ci(A,E,x),b);return U.position.set(I,R,D),l.add(U),U};l.position.set(a.x,0,-a.z),l.rotation.y=Math.atan2(a.nx,-a.nz);const u=o.awning?5.2:1.9;c(u,3.1,.12,t(o.awning?"#efe6d2":"#e8e0cf"),0,1.55,.04);const h=o.awning?1.7:0,d=t("#d9cfba"),f=t(o.door),g=t("#"+new Ue(o.door).multiplyScalar(.62).getHexString()),_=new Qh({color:"#c79a3f",shininess:70,specular:"#7a6a40"}),m=t("#14171b");c(1.12,2.62,.04,m,h,1.31,.09);for(const A of[-1,1])c(.13,2.7,.22,d,h+A*.6,1.35,.14);c(1.5,.18,.3,d,h,2.7,.17),c(1.09,.06,.16,d,h,2.22,.13),c(1.07,.38,.03,s,h,2.44,.12);for(const A of[-.18,.18])c(.025,.38,.05,d,h+A,2.44,.13);c(1.02,2.08,.06,f,h,1.14,.13);for(const A of[-.245,.245])for(const[E,x]of[[.6,.62],[1.6,.9]])c(.38,x,.02,g,h+A,E,.162),c(.29,x-.1,.03,f,h+A,E,.17);c(.27,.075,.03,_,h,1.02,.175),c(.22,.02,.04,m,h,1.02,.18);const p=(A,E,x,b,I)=>{const R=new dt(new Gs(A,12,8),I);return R.position.set(E,x,b),l.add(R),R};p(.04,h-.43,1.06,.22,_);const S=new dt(new hl(.055,.012,6,16),_);if(S.position.set(h,1.62,.19),l.add(S),p(.022,h,1.68,.19,_),c(1.3,.12,.5,t("#a49c8c"),h,.06,.25),o.awning){c(2.9,1.6,.08,s,-.75,1.45,.12);const A=c(5.3,.08,1.3,t(o.awning),0,2.72,.7);if(A.rotation.x=.28,a.id==="grocer"){const E=t("#a07a4e"),x=t("#7d5c3a"),b=new Gs(.062,8,6),I=new We,R=new Ue,D=new kr(b,new Si({color:"#ffffff"}),140),U=["#b8382c","#dd8a2c","#6f9a3f","#d9b640","#8f4a2f"];let V=0;for(let C=0;C<5;C++){const q=-2+C*.6;for(const[Y,X,ie,P]of[[.54,.02,0,.23],[.54,.02,0,-.23],[.02,.46,.27,0],[.02,.46,-.27,0]])c(Y,.17,X,E,q+ie,.63-P*.3,.55+P);for(let Y=0;Y<28;Y++){const X=Y%7,ie=Math.floor(Y/7),P=-.17+ie*.115;I.makeScale(1,C===2?.8:1,1).setPosition(q-.21+X*.07+ie%2*.02,.69-P*.3+(X*5+ie*3)%4*.012,.55+P),D.setMatrixAt(V,I),D.setColorAt(V++,R.set(U[C]).multiplyScalar(.8+(X*7+ie*11)%5*.09))}}l.add(D);for(const C of[-2.2,-.8,.6])c(.06,.55,.4,x,C,.27,.55);c(3,.05,.5,x,-.8,.52,.55)}if(a.id==="grocer")c(3,.04,.42,t("#7d5c3a"),-.8,.14,.55);else for(const E of[-1.7,-.4])c(.7,.05,.7,t("#f1ead9"),E,.75,1.3),c(.07,.75,.07,t("#4b4640"),E,.37,1.3)}const w=new dt(new qn(o.awning?3.6:1.5,o.awning?.56:.24),new Si({map:PM(o.sign,o.door)}));w.position.set(0,o.awning?3.35:2.95,.2),l.add(w),o.awning&&c(3.8,.66,.1,t(o.door),0,3.35,.12),c(.24,.32,.24,n,h,o.awning?2.5:3.3,.24);const v=new tu("#ffbe74",0,11,1.4);v.position.set(h,2.4,1.1),l.add(v),r.push(v),i.add(l)}return{night(a){for(const o of r)o.intensity=a?4:0;n.color.set(a?"#ffd890":"#d8cdb4"),s.emissiveIntensity=a?.9:0}}}const LM=(i,e,t)=>Math.ceil(fl(i,e).total/(Cu(i,t)*8)),DM=["rent","deposit","bills","groceries","ready","out","things","pitch","stock","wages","takings"];function NM(i,e){const t=DM.map(n=>({kind:n,amount:e.filter(s=>s.kind===n).reduce((s,r)=>s+r.amount,0)})).filter(n=>n.amount);return{start:Mn(i.town.start),rows:t,out:jv(e),in:eM(e),left:qs(i,e)}}function UM(i,e,t,n,s,r,a=n,o={},l=0){return{...fl(i,e),shifts:LM(i,e,t),until:oM(i,e,n,s,r,a,o,l)}}function FM(i,e,t){let n=Mn(i.town.start);const s=[];for(const r of t){const a=cs(e,r.t),o=s.at(-1);n+=r.amount,o&&o.kind===r.kind&&(r.kind==="out"||r.kind==="takings"&&+o.day==+a)?(o.day=a,o.n++,o.amount+=r.amount,o.left=n):s.push({day:a,kind:r.kind,what:r.what,amount:r.amount,left:n,n:1})}return s}const kM={coat:"#526e80",panel:"#71909c",seam:"#3f5665",collar:"#d9cbb8",trim:"#e9e0cd",trouser:"#343e48",boot:"#4a3a33"};[...Object.keys(kM)];const OM={age:["How old would you like to be in {town}?","来到{town}，你想当几岁的自己？"],ageHint:["Just pick an age for your character.","这里选的是游戏里的年龄。"],years:["{age}","{age} 岁"],look:["Your look","你的样子"],woman:["Woman","女"],man:["Man","男"],lookAge:["Look {age}","约 {age} 岁"],harbour:["Harbour","海港"],oat:["Oat","燕麦"],berry:["Berry","浆果"],lilac:["Lilac","丁香"],lookPay:["Age {age} · Your look won't change your pay.","实岁 {age} · 样子不影响工钱。"],lookOk:["Looks good","就这样"],lookWait:["Getting changed…","正在换…"],lookGone:["That one didn't load. Tap it again to retry.","那个没下载下来，先留着这位。再点可以重试。"],other:["Choose another age","自选年龄"],wage:["Minimum hourly pay at {age}, before tax · {wage} {coin}","{age} 岁的最低时薪（税前）· {wage} {coin}"],ageOk:["That's me","就这个岁数"],skill:["What can you do?","你会什么？"],skillHint:["You can learn the others later.","别的以后也能学。"],cook:["I can cook.","我会做饭"],figures:["I'm good with figures.","我会算账"],golf:["I play golf.","我会打高尔夫"],learn:["I'll learn here.","我来了再学"],cookUse:["Day 3 · Your first hot meal at the stall is ready a minute sooner.","第三天摆摊卖热食，头一份少等一分钟。"],figuresUse:["Day 3 · Set a price and see how many sales you need to break even.","第三天定价时，能看到卖多少才回本。"],golfUse:["Day 2 · The trader on the bench asks how your putting's coming along.","第二天，长凳上的老摊主会问你推杆练得怎么样。"],learnUse:["Day 2 · The tea round comes up first on the jobs board.","第二天，招工板先显示送茶的活。"],next:["Continue","继续"],back:["Back","返回"],title:["{Town} · Day 1 · Dusk","{town} · 第一天 · 傍晚"],pocket:["In my pocket · {n} {coin}","口袋里 · {n} {coin}"],scrapA:["TO LET · Available tonight","招租 · 今晚可住"],scrapB:["Three notices on the board by the green door.","绿门边的布告板上贴着三张招租纸。"],scrapScene:["A scrap of paper skids to a stop against your shoe.","一张纸贴着地面滑过来，停在鞋尖。"],turn:["Turn it over","翻过来"],keepIt:["Keep it","收好"],call:["Need a bed tonight? Three places on the board!","今晚没地方住？板上有三间空房。"],see:["See the notices","去看招租纸"],board:["To let in {town}","{town} 招租"],shared:["Room in a shared flat above the market","市场楼上合租单间"],sharedMore:["Your own room, with water, gas and electricity included.","单独住一间，房租包水、电和燃气。"],lane:["One-bedroom flat down the lane","小巷一居室"],laneMore:["A kitchen all to yourself, with bills on top of the rent.","厨房自己用，账单另付。"],river:["Two-bedroom flat by the river","河边两居室"],riverMore:["The spare room would make a good workshop. Bills are extra.","空房正好做工作间。账单另付。"],rent:["Monthly rent · {n} {coin}","月租 · {n} {coin}"],deposit:["Deposit · {n} {coin}","押金 · {n} {coin}"],left:["Left after paying · {n} {coin}","付完还剩 · {n} {coin}"],homesNote:["The homes are fictional. Rents reflect local rates.","房源虚构，租金参考当地行情。"],ons:["Rent figures for the one- and two-bedroom flats · Office for National Statistics, November 2026.","一居、两居租金参考 · 英国统计局，2026 年 11 月。"],ogl:["Contains public sector information licensed under the Open Government Licence v3.0.","含依据开放政府许可第 3.0 版使用的公共部门信息。"],take:["I'll take this one.","就这间。"],first:["First rent payment · {n} {coin}","首笔房租 · {n} {coin}"],ask:["Pay {n} {coin} now, including the deposit?","现在连押金一起付 {n} {coin}？"],pay:["Pay rent and deposit","付房租和押金"],others:["Look at the others","再看看别的"],close:["Close","关上"],paid:["Rent and deposit paid · {n} {coin}","已付房租和押金 · {n} {coin}"],lit:["One window lights up in the place you've chosen.","选中的住处亮起一扇窗。"],mine:["That's my window.","那扇窗是我的了。"],enter:["Go in","进店"],homeward:["Go home","回家"],serve:["Cooking tonight, or shall I wrap something up?","今晚自己做，还是给你包一份带走？"],groceries:["Groceries","买菜"],ready:["Ready to eat","现成的吃食"],milk:["Milk · 4 pints","牛奶 · 4 品脱"],eggs:["Eggs · box of 6","鸡蛋 · 6 个装"],bread:["White bread · 800 g loaf","白面包 · 800 克一条"],rice:["Rice · 1 kg bag","大米 · 1 千克一袋"],potatoes:["Potatoes · 2 kg bag","土豆 · 2 千克一袋"],chicken:["Boneless fried chicken meal · serves one","无骨炸鸡套餐 · 单人份"],soup:["Tomato soup · one cup","番茄汤 · 一杯"],toastie:["Cheese toastie","热奶酪三明治"],each:["{n} {coin} each","单价 {n} {coin}"],unpriced:["Price to be checked","价格待核"],add:["Add to basket","放进篮子"],less:["Put one back","放回一份"],source:["Groceries about {pct}% above online supermarket prices. Chicken meal estimated. Both to be checked.","食材比超市网价高约 {pct}%，炸鸡套餐另行估价。两项均待核。"],total:["Food subtotal · {n} {coin}","食物小计 · {n} {coin}"],payNow:["Pay {n} {coin}","付 {n} {coin}"],toStreet:["Back to the street","回街上"],short:["I haven't got enough for that.","我手头的钱不够。"],opening:["Opening the door…","正在开门…"],lamp:["Bedside lamp","床头灯"],rug:["Bedside rug","床边毯"],thingTag:["{what} · {n} {coin}","{what} · {n} {coin}"],lampBag:["Drag here to buy","拖到这里购买"],lampShort:["{n} {coin} short","还差 {n} {coin}"],thingsMine:["The lamp and the rug are both at home now.","灯和毯子都在家里了。"],rugTap:["The new rug is here. Tap it to roll it out.","新毯子送到了，点一下铺开。"],rugDone:["That's nicer underfoot.","脚下舒服多了。"],spotAsk:["Could you bring mine over?","能给我送过来吗？"],spotSame:["Same spot as last time?","还送到老地方吗？"],spotTa:["Ta. That's warmed my hands up.","暖到手指头了。"],spotTaFood:["Ta. Saved me getting up!","谢谢，省得我起来了。"],spotTaAgain:["You remembered. Lovely.","你还记得，真好。"],spotOff:["Off you go. Your stall's waiting.","去吧，你的摊子等着呢。"],lampHome:["For home","给家添点东西"],thingPaid:["{what} delivered · {n} {coin} paid","{what}已送到家 · 已付 {n} {coin}"],lampTap:["Tap the lamp to switch it on or off.","点一下床头灯，能关能开。"],bkThings:["Things for my room","屋里添的东西"],bkTravel:["Getting about","出行"],bought:["Paid · {n} {coin}","已付 · {n} {coin}"],supper:["Make supper","做晚饭"],bite:["Something to eat","吃点东西"],hot:["Eat while it's hot","趁热吃"],save:["Save the rest for tomorrow","剩下的留到明天"],bare:["Nothing to cook yet. Try the shop with the green door.","柜子还空着，去绿门那家店看看吧。"],"eggs-toast":["Eggs on toast","鸡蛋配吐司"],"egg-rice":["Egg fried rice","蛋炒饭"],"eggs-potatoes":["Eggs and potatoes","鸡蛋土豆"],"milk-toast":["Toast and a glass of milk","吐司配牛奶"],"chicken-hot":["Fried chicken","炸鸡"],lights:["Sleep","睡觉"],sleep:["How long shall I sleep?","睡多久呢？"],hours:["{hours} hours","睡 {hours} 小时"],morning:["Until morning","睡到早上"],wake:["Wake at {wake}","{wake} 醒"],cost:["Living costs still add up while you sleep.","睡觉跳过的时间照样算生活费。"],early:["Fancy an early night?","想早点睡吗？"],stayUp:["Stay up","先不睡"],walkHome:["Walked home in {n} minutes","走了 {n} 分钟到家"],talk:["Have a chat","聊聊"],askStall:["Ask about the stall","问摆摊的事"],yes:["Accept","接受"],no:["Not now","不聊"],bye:["See you later.","回头见。"],shopName:["Shop assistant","绿门店员"],traderName:["Old market trader","老摊主"],shopAsk1:["Got a minute while the kettle boils?","水还没开，聊两句吗？"],shopAsk2:["Fancy a quick word about the market?","想聊两句集市的事吗？"],traderAsk1:["Room for one more on here. Fancy a chat?","这儿还坐得下一个。聊聊吗？"],traderAsk2:["Care to hear what I used to have for lunch here?","想听听我从前在这儿午饭吃什么吗？"],shopNo1:["Right you are. I'll get back to the till.","好呀，我回去看收银台了。"],shopNo2:["Another time, then. Mind that puddle!","那下次吧。当心那摊水！"],traderNo1:["Fair enough. I'll stretch my legs.","行，我也去活动活动腿脚。"],traderNo2:["Off you go, love. I'll be off too.","你忙吧，我也走走。"],shopHiMarket:["It's market day. I've only got ten minutes for lunch.","今天赶集，我只有十分钟吃午饭。"],shopHiNew:["Looking for a room? Try the board by the green door.","找住处吗？看看绿门旁的招租板吧。"],shopHiFirst:["Found yourself a place, then?","住处定下来啦？"],shopHi:["Did you spot your window from the street last night?","昨晚在街上看见自家那扇窗了吗？"],traderHi:["Glad you could join me.","你能来陪我坐坐，真好。"],putting:["How's your putting?","推杆练得怎么样？"],"shop:break":["Half twelve. I get ten minutes for lunch, then it's back to the till.","十二点半。吃十分钟午饭，就得回去收银了。"],"shop:spend":["I'd go up to {budget} {coin} for my favourite. A cheese toastie with those lovely crispy edges.","要是我最爱的奶酪热三明治，我最多肯花 {budget} {coin}。就爱那圈脆边。"],"trader:break":["Eleven suits me. I'll have a nose round the stalls then.","十一点我有空，正好去摊子上转转。"],"trader:spend":["Tomato soup in a big mug. Warms both hands. I'd pay up to {budget} {coin} for a full one.","番茄汤，得用大杯装，两只手都能捂暖。满满一杯我最多出 {budget} {coin}。"],aiOff:["The AI is offline. You can still ask the usual things.","AI 不在线，还可以照原来那样问。"],tapHint:["Tap the ground twice to run there. Tap a person twice to talk.","点两下地面就跑过去，点两下人就和他说话。"],busyNow:["Sorry, got to dash. Catch you later!","不好意思，赶时间，回头聊！"],moveHint:["Push further to run. Tap with two fingers to jump.","手指推远一点就跑，两根手指一起点就跳。"],keyHint:["WASD to walk, hold Shift to run, Space to jump.","WASD 走，按住 Shift 跑，空格跳。"],moira:["Moira","莫伊拉"],toolCloth:["Soft cloth","软布"],toolMop:["Mop","拖把"],shGlass:["Soft cloth for the glass. Press and wipe across, like this.","玻璃用软布。像这样，按住横着擦。"],shCase:["Wipe the glass on the counter next.","再擦柜台那块玻璃。"],shBack:["Boxes on the shelf, bags by the back door.","纸箱上架，垃圾袋拎到后门。"],shMuddle:["These got muddled. Pop them back in the case.","这几样放乱了，放回柜里去。"],shWantCloth:["Try the soft cloth on that.","这儿换软布试试。"],shWantMop:["Use the mop on the tiles.","地砖用拖把拖。"],shTiles:["Use the mop on the tiles.","地砖用拖把拖。"],shMud:["Oh dear, I've brought half the garden in.","哎哟，鞋底的泥全带进来了。"],shSign:["Sign out first. Leave a dry way through, then mop up.","先摆牌，留条干路，再拖泥水。"],shPut:["Put the sign out","摆好警示牌"],shPast:["Can I get past here?","从这儿能过去吗？"],shWay:["This way, please. It's dry here.","请走这边，这儿地是干的。"],shTa:["Ta, love.","谢啦。"],shPrint:["There's a boot print here.","这儿还有个鞋印。"],shThumb:["You've missed a thumbprint there.","那儿还有个手指印。"],shHelp:["I'll do this bit. You finish that side.","这块我来，你把那边收个尾。"],shDry:["All dry now. You can bring the sign in.","地干了，牌子可以收了。"],shDone:["That's us done. I'll let Jo know.","齐活了，我去跟乔说一声。"],shSlip:["Paid trial · {h} hours","带薪试班 · {h} 小时"],shPay:["Gross pay due · {pay} {coin}","税前待发 · {pay} {coin}"],rotaTrial:["Paid trial · {date} · {time}","带薪试班 · {date} · {time}"],rotaPay:["{pay} {coin} before tax · Payday {date}, 18:00","税前 {pay} {coin} · {date} 18:00 到账"],rotaTake:["Take the shift","接这班"],rotaOther:["Try another day","换一天"],rotaDays:["Update availability","改可上班的日子"],rotaLater:["Come back later","回头再来"],rotaHired:["You've got the job.","以后就来这儿干吧。"],rotaMine:["My rota","我的班表"],rotaThis:["This week","本周"],rotaNext:["Next week","下周"],rotaCell:["{date} · {place} · {time}","{date} · {place} · {time}"],rotaBooked:["Booked","已排好"],rotaMissed:["Missed","没上成"],rotaDue:["Pay due · {date} at 18:00","待发 · {date} 18:00"],rotaPaid:["Paid","已付"],rotaNone:["No shifts this week.","这周没有班。"],rotaFirst:["You get first pick next week.","下周的班你先挑。"],rotaPick:["Pick up to {n}, then I'll check each one.","最多挑 {n} 班，挑好我一格一格跟你对。"],rotaPicked:["These, please","就这几天"],rotaTooLate:["This shift pays after rent is due.","这班的工资交租后才到。"],rotaGapWith:["Counting booked shifts, I'll be {gap} {coin} short on rent day.","算上已排好的班，交租那天还差 {gap} {coin}。"],rotaGap:["I'll be {gap} {coin} short on rent day.","交租那天还差 {gap} {coin}。"],rotaAsk:["Ask about shifts","问问排班"],rotaAsk1:["Shall I put you down for {day}?","{day}这班，给你留吗？"],rotaYes:["Yes, please","好，给我留着"],rotaNo:["I can't do {day}","{day}不行"],rotaCut:["One less shift this week. No fine.","这周少排一班，不罚钱。"],rotaCutNext:["One less shift next week. No fine.","下周少排一班，不罚钱。"],shStart:["Start my shift","上工"],shTomorrow:["Green Door tomorrow at eight.","明早八点，绿门。"],shOff:["Best set off now. You start at eight.","该出门了，八点开工。"],shEarly:["You're early. You start at eight.","来早了，八点才开工。"],shWait:["Wait till eight","等到八点"],shOut:["Pop out","出去转转"],shLate:["You're late. Can you stay till {end}?","来晚了，能干到 {end} 吗？"],shStay:["I can stay","能"],shMove:["Rearrange","另约一天"],shMissed:["You missed your shift. Speak to Jo.","错过这班了，找乔再约。"],shWork:["Green Door · {h} hours","绿门 · {h} 小时"],wagesIn:["Wages in · +{n} {coin}","工钱到账 · +{n} {coin}"],wagesLeft:["Balance · {balance} {coin}","余额 · {balance} {coin}"],paySlip:["View payslip","看工资条"],slipHead:["Payslip · Week ending {date}","工资条 · 截至 {date}"],slipTrial:["{date} · {place} trial · 8 hrs × {rate}","{date} · {place}试班 · 8 小时 × {rate}"],slipRow:["{date} · {place} · 8 hrs × {rate}","{date} · {place} · 8 小时 × {rate}"],slipSum:["Gross pay {gross} · Paid {paid} {coin}","税前 {gross} · 到账 {paid} {coin}"],slipTax:["No income tax or National Insurance is deducted in the game.","游戏里暂不扣个税和国民保险费。"],jobNote:["Note the address","记下地址"],jobWhere:["Green door · Ask at the till","绿门里，找收银台"],jobAsk:["Ask about the job","问问清洁的活"],jobMine:["I saw the notice outside. Do you still need a cleaner?","我看见外头的招工纸了。还招人做清洁吗？"],jobWhen:["We do. Jo's the manager. When can you pop in for a chat?","招呢。店长叫乔，你什么时候方便来跟她聊聊？"],slotToday:["Today · {t}","今天 · {t}"],slotTomorrow:["Tomorrow · {t}","明天 · {t}"],slotGone:["Gone","已过"],slipWhat:["Cleaning interview with Jo","找乔面试清洁工"],slipWhere:["Green door · Till · {date} at {time}","绿门店里 · 收银台 · {date} {time}"],slipLeave:["Leave by {leave}","最迟 {leave} 出发"],jobEarly:["You're early. Feel free to have a look round till {time}.","来早了，先逛逛吧，{time} 再过来。"],jobHere:["I'm here to see Jo","我来面试"],jobLate:["Jo's had to get on. Shall we find another time?","乔先去忙了。咱们另约个时间？"],jobMissed:["I missed my interview. I can book another at the till.","我错过面试了，去收银台还能再约。"],jobAgain:["Pick another time","另约时间"],joName:["Jo · Manager","乔 · 店长"],joDays:["Which days suit you?","哪几天方便来？"],daysOk:["These days work for me","这几天都行"],joEight:["Can you get here for eight in the morning?","早上八点能到吗？"],eightYes:["Yes, I can","能"],eightNo:["I need a later start","我得晚点来"],joNoFit:["Nothing fits just yet. Shall we check the days again?","眼下没合适的班，再看看哪天能来？"],own_door:["Could you wipe the glass door?","麻烦擦一下玻璃门。"],own_case:["Put things back, then wipe the glass.","先摆好东西，再擦柜玻璃。"],own_floor:["Could you mop the tiles?","麻烦拖一下地砖。"],own_mud:["Sign first, then leave a dry path as you mop.","先摆牌，留条干路再拖。"],own_back:["Boxes on the shelf, bags to the back door.","箱子上架，袋子拎到后门。"],own_stock:["Could you put more jars and bread in the window?","帮忙把窗边的罐子和面包补齐。"],own_out:["Table and chairs out before we open, please.","开门前麻烦把桌椅摆出去。"],own_tags:["Could you wipe the milk off the price tags?","帮忙擦掉价签上的奶渍。"],mate_door:["You take the door, I'll do the windows.","门归你，窗归我。"],mate_case:["I'll mind the till while you sort the display.","我看收银台，柜里交给你。"],mate_floor:["I'll keep out of your way while you mop.","你拖地，我给你让路。"],mate_mud:["Mud again! Put the sign out. I'll show people in.","又是泥！你摆牌，我来领路。"],mate_back:["I've left the back room to you.","后屋就交给你啦。"],mate_stock:["Our window's looking a bit bare again.","咱们窗边又快卖空啦。"],mate_out:["You set up outside, I'll get the kettle on.","你摆外座，我烧壶水。"],mate_tags:["Those price tags could use your touch again.","那几张价签又得劳你擦擦啦。"],nudgeWipe:["Hold down and wipe across the mark.","按住软布，横着擦过印子。"],nudgeMop:["Hold down and mop over the footprints.","按住拖把，拖过脚印。"],nudgeMove:["Drag the item to the matching outline.","拖到形状相同的空位。"],nudgeSign:["Tap the sign to leave a dry way through.","点一下摆牌，留条干路。"],jo3:["Jo: Thanks for taking care of the shop today.","乔：今天店里辛苦你了。"],jo5:["Jo: That window looks full again, thanks.","乔：橱窗又摆满了，多谢。"],jo8:["Jo: Glad it was you on with me today.","乔：今天跟你搭班，真好。"],joNext:["Got it","知道了"],joWet:["Wet floor, someone coming in. What do you do first?","门口地湿了，有人进来。你先做什么？"],wetSign:["Put the sign out","先摆警示牌"],wetMop:["Start mopping","先拖地"],wetShow:["Show me, please","你示范一下吧"],joSign:["Sign first. See this dry bit? Leave it clear so people can get past.","先摆牌。看见这块干地了吗？留出来让人走。"],joAgain:["Your turn. What comes first?","换你来。先做什么？"],joRight:["That's it. Leave a dry way through, then mop up.","对，留条干路给人走，再拖地。"],joTrial:["It's an eight-hour paid trial. I'll show you the pay date when we pick a day.","愿意试一班吗？八小时，有工钱。挑日子时就能看到哪天发。"],takeTrial:["Take this trial shift","接这班试试"],seeJobs:["Jobs board","招工板"],looking:["Looking for work?","找份工吗？"],later:["Available in the next update","下一步开放"],cleaner:["Cleaner · Wipe the counter and mop the shop floor.","清洁 · 擦柜台，拖净店里的地。"],cleanerAt:["Green Door Grocers · Ask at the till","绿门杂货店 · 到收银台问"],security:["Security guard · Check passes and open the door for visitors.","保安 · 核对通行证，帮来客开门。"],securityAt:["Three Reeds Hall · Main entrance","三芦会馆 · 正门"],porter:["Market porter · Take crates to the shop and stall by handcart.","市场搬运 · 装好手推车，把箱子送到店里和摊位。"],porterAt:["Market · Ask the stallholder on the bench","市场摊位 · 找长凳上的老摊主"],porterTry:["Ask about a trial","问问试班"],porterAway:["The stallholder's on the bench, 7 till 4.","老摊主早上七点到下午四点在长凳那边。"],porterMine:["Ask the stallholder about shifts","排班找长凳上的老摊主"],bossName:["Stallholder","老摊主"],placeGreen:["Green Door","绿门"],placeMarket:["Market porter","市场搬运"],shTomorrowMarket:["Market porter tomorrow at eight.","明早八点，市场搬运。"],shMissedMarket:["You missed your shift. Speak to the stallholder.","错过这班了，找老摊主再约。"],shWorkMarket:["Market porter · {h} hours","市场搬运 · {h} 小时"],tea:["One-off tea round · Take a pot of tea and three cups to the trader on the bench.","送茶零工 · 给长凳上的老摊主送一壶茶、三只杯。"],teaAt:["Green Door Grocers · Table by the door","绿门杂货店 · 门边小桌"],payFree:["{wage} {coin} an hour before tax · 8 hours · No training needed beforehand","税前时薪 {wage} {coin} · 8 小时一班 · 不用先培训"],payTrain:["{wage} {coin} an hour before tax · 8 hours · Training required first","税前时薪 {wage} {coin} · 8 小时一班 · 须先培训"],payTea:["{wage} {coin} an hour before tax · 1 hour · No training needed · Paid on delivery","税前时薪 {wage} {coin} · 1 小时 · 不用培训 · 送到即付"],takeJob:["Take this job","接这份活"],pitchFree:["Pitch available for today","今日有空摊位"],takePitch:["Take this pitch","选这个摊位"],stallKind:["What's on the stall?","摊上卖什么？"],food:["Hot food","热食"],drink:["Hot drinks","热饮"],sweet:["Sweet treats","甜点"],made:["Handmade goods","手工制品"],used:["Second-hand goods","二手货"],signLabel:["What are you selling, in your own words?","用自己的话说说，想卖什么？"],signWhat:["What's going on the sign?","招牌上写什么？"],costEach:["Cost per item · {cost} {coin}","每份成本 · {cost} {coin}"],priceMine:["My price per item","每份卖价"],qtyFood:["Portions to make","备多少份"],qtyDrink:["Cups to make","备多少杯"],qtyThing:["Items to bring","备多少件"],cheaper:["Charge less","便宜点"],dearer:["Charge more","贵一点"],fewer:["One fewer","少一份"],moreOf:["One more","多一份"],pitchFee:["Pitch fee for the day · {fee} {coin}","一天摊租 · {fee} {coin}"],stallTotal:["Pitch and stock · {total} {coin}","摊租和备货共 · {total} {coin}"],openPay:["Pay {total} {coin} and open","付 {total} {coin}，开摊"],leavePitch:["Leave the pitch for someone else","把空摊留给别人"],priceBad:["Price must be above zero.","售价得大于零。"],qtyBad:["Whole items only, at least one.","数量得是整数，至少一份。"],stallShort:["I'm short by {short} {coin}. Could I bring less?","还差 {short} {coin}，少备点呢？"],even:["Break-even sales · {n}","回本份数 · {n}"],evenLoss:["Even if you sell out, you'll make a loss.","全卖光也得亏钱。"],simple:["Figures are simplified. A profit here doesn't guarantee one in real life.","这里的数是简化的，游戏里赚到不等于现实能赚到。"],estimated:["We still need to check our estimates for the pitch fee and stock costs.","摊租和进货成本都是估算的，还得核实。"],openToday:["Open today","今日开张"],priceOnly:["{price} {coin}","{price} {coin}"],saleLine:["Sold · +{price} {coin}","成交 · +{price} {coin}"],count:["Sold · {sold}   Left · {remaining}","已卖 {sold}　还剩 {remaining}"],soldOut:["Sold out for today","今天卖完啦"],serveNext:["Serve next customer","招呼下一位"],packUp:["Pack up","收摊"],packAsk:["Still {remaining} left. Pack up now?","还剩 {remaining}，现在收摊吗？"],stayOpen:["Stay open","再摆一会儿"],closeDay:["Close for the day","今天就到这儿"],quiet:["That's everyone for today.","今天的客人都来过了。"],done:["Done","好了"],dear1:["More than I've got on me, sorry.","抱歉，我身上没带够。"],dear2:["Lovely, but a bit steep for me.","挺喜欢的，就是我嫌贵。"],dear3:["At that price I'd have to leave it.","这个价，我就先不买了。"],slow1:["Sorry, I haven't got time to wait.","抱歉，我没时间等了。"],slow2:["My break's nearly over and the queue's barely moved.","快歇完了，队还没怎么动。"],slow3:["I'd miss my train if I waited.","再等就赶不上火车了。"],fancy1:["Just what I fancied for lunch. One, please.","午饭正想吃这个，来一份。"],fancy2:["I've been craving one all morning. Yes, please!","我馋了一早上了，来一个！"],fancy3:["I was hoping someone would have these. I'll take one.","就盼着有人卖这个呢，我要一份。"],taste1:["Not really my thing, thanks.","这类我不太喜欢，谢谢。"],taste2:["My sister loves these. Me, not so much.","我姐姐喜欢这种，我就算了。"],taste3:["I've tried those before. Not for me, I'm afraid.","我试过这种，实在喜欢不来。"],cold1:["Something hot on a day like this? Yes, please.","这天气能来点热的？给我一份。"],cold2:["I'm frozen through. One to warm me up, please.","冻透了，来一份暖暖身。"],cold3:["I saw the steam and came straight over. One, please.","一见热气我就过来了，来一份。"],eaten1:["I've just had lunch, thanks.","刚吃过午饭，谢谢。"],eaten2:["Smells good, but I'm full.","闻着真香，可我吃饱了。"],eaten3:["I'd love one, but I've just eaten.","是想来一份，可惜刚吃过。"],copy1:["I saw someone buy one. Could I have one too?","我看见有人买了，也给我来一个。"],copy3:["My mate got one here. Now I want one too.","朋友在这儿买了一个，瞧得我也想买了。"],plain1:["I'll have that one, please.","麻烦给我拿这个。"],plain2:["Oh, that'll do nicely. Cheers!","哎，这个正合适。谢啦！"],setup:["Setting up · Opens at {open}","正在备货，{open} 开摊"],wakeDay:["{at} on {day}","{day} {at}"],teaWhere:["The pot's on the table by the green door. The old trader likes three.","壶在绿门旁的桌上。老摊主习惯要三只杯子。"],pot:["Pick up the pot","拿茶壶"],cup:["Take a cup","拿一只杯子"],cupBack:["Put a cup back","放回一只杯子"],setDown:["Set the tea down","放下茶"],noPot:["We've got a table. Any chance of a pot of tea?","桌子倒是有了，能再来壶茶吗？"],noCups:["Three cups, please. The rings are still there, look.","劳驾，三只杯子。瞧，杯印还在呢。"],oneCup:["One for me. Two more from the green door, if you would.","我这一只够了。劳驾去绿门再拿两只。"],twoCups:["One more, love. See that last ring?","还差一只。看见最后那个杯印了吗？"],ok:["Three. There we are. Just where they used to sit.","三只，齐了。正好摆在他们从前坐的地方。"],company:["Expecting company?","还等人来吗？"],flask:["On wet days the three of us used to share one flask.","一下雨，我们仨就分一壶热茶喝。"],teaHour:["That's your hour. Here's your {wage} {coin}.","一小时算满了。这是你的 {wage} {coin}。"],teaPaid:["Tea delivery paid · +{wage} {coin}","送茶工钱到账 · +{wage} {coin}"],noTea:["That's the tea round done for today, thanks.","今天的茶送完啦，多谢。"],teaOff:["The tea's gone cold. Let's leave it till tomorrow.","茶凉了，明天再说吧。"],frontPage:["Main menu","主菜单"],spotAgain:["Your usual spot, then?","还坐老位子？"],spotFirst:["Saved you the dry end. Tea?","干的这头给你留着呢。喝茶吗？"],goOn:["Go on, then.","那就来一杯。"],nextTime:["Next time","下回想改的事"],early12:["Have the shop assistant's lunch ready by 12.30","十二点半前给店员备好午饭"],lessNext:["Bring a little less","少备一点"],priceNext:["Try a lower price","把价钱调低一点试试"],sitNext:["Sit down for a chat on the bench","去长凳上坐下聊聊"],soldAll:["Sold out this time.","这回卖光了。"],sameNext:["Try the same price again","照这个价再试一次"],fold:["Fold it up","折好收起"],inPocket:["I'll keep this in my pocket.","这张我揣兜里了。"],blank:["I can leave it blank for now.","先空着也行。"],"shop?break":["When can you leave the till?","几点有人替你收银？"],"shop?spend":["What's lunch worth to you?","午饭你舍得花多少？"],"trader?spend":["What warms you up out here?","坐这儿靠什么暖身？"],"trader?break":["When can you pop by?","你几点能来逛逛？"],hail0a:["Hi, does soup count as lunch?","嗨，光喝汤算吃午饭吗？"],hail0b:["Ever packed a spoon and forgotten the soup?","你有没有带了勺子却忘了带汤？"],hail1a:["Hi there! One last letter and I'm free!","嗨，再送一封我就收工啦！"],hail1b:["Still like getting birthday cards in the post?","你还喜欢收到寄来的生日卡吗？"],hail2a:["Do you ever peek at the last page?","你看书会偷看最后一页吗？"],hail2b:["Page three and I think I've solved the murder!","才读到第三页，我好像就破案了！"],hail3a:["Hi! Did that sound confident?","嗨！这声招呼听着有底气吗？"],hail3b:["Do you get nervous talking to a camera too?","你对着镜头说话也紧张吗？"],hail4a:["Do you go for the biggest bread roll too?","你挑面包也挑最大的那个吗？"],hail4b:["Hello! Can you smell the bread on me?","你好，闻到我身上的面包香了吗？"],hail5a:["Hello! Do you grow herbs at home?","你好，你在家种香草吗？"],hail5b:["Can you tell mint from basil just by looking?","光看叶子，你分得清薄荷和罗勒吗？"],mem0a:["Hello again. How are you keeping?","又见面啦，最近还好吗？"],mem0b:["We keep meeting. I should bring an extra spoon.","老碰见你，我该多带把勺子了。"],mem1a:["You again! One letter to go!","又是你！还差一封！"],mem1b:["We keep crossing paths. Race you?","咱俩老碰上。比一程？"],mem2a:["I know that face. Yes, I'm quite sure.","这张脸我认得。嗯，肯定。"],mem2b:["We've met a few times. No mystery there.","咱们见过几回了，这倒没悬念。"],mem3a:["Um, hi again. There's that 'um'.","呃，又见面了。又说了个“呃”。"],mem3b:["Hey, you again! Look, no 'um'!","嘿，又碰上了！瞧，这回没说“呃”！"],mem4a:["Hello again, love. Mind the flour.","又见面啦，当心面粉。"],mem4b:["There you are again! Still wrestling with that last roll.","又碰见啦！我还在跟最后那个面团较劲呢。"],mem5a:["Oh, hello again. I know you at least.","啊，又见面了。起码你我认得。"],mem5b:["By now even the mint would know you.","见了这么多回，连薄荷都认得你啦。"],memBuy:["Back for more? What can I get you?","又来啦！这回想买点什么？"],memOnTime:["Right on time for that shift. Thanks!","那班来得真准时，谢谢啦！"],memLate:["Bit late for that shift. Good to see you.","那班晚了点。见到你真好。"],memTea:["That tea you brought me hit the spot.","上回你送的茶，真解乏。"],memSold:["Sold the lot on Saturday! How did that feel?","周六全卖光了！滋味怎么样？"],memLeft:["Had some left on Saturday? Happens to us all.","周六还有剩？摆摊的都碰过。"],memMissed:["We missed you on shift. All right?","那班没见着你，还好吗？"],doorShop:["Walk in","走进去"],doorWork:["Start work","进去上工"],doorHome:["Go home","回家"],wayTea:["I'll say hello at the green door.","去绿门口跟店员打个招呼。"],teaOffer:["Hello! Fancy an hour's work? One tea round, {wage} {coin}.","你好！想送趟茶吗？一小时的活，{wage} {coin}。"],teaGo:["Take the tea to the old trader on the bench.","把茶送给长凳上的老摊主。"],teaTake:["I'll take it · {wage}","这活我接 · {wage}"],teaRound:["Tea round · +{wage} {coin}. Money should last until {to}.","送茶 +{wage} {coin} · 预计能撑到 {to}"],teaRoundMore:["Tea round · +{wage} {coin}. Money should last until {from} → {to}.","送茶 +{wage} {coin} · 预计能撑到 {from} → {to}"],way2:["No market yet. I'll say hello by the jobs board.","还没到集日，去招工板那边跟街坊打个招呼吧。"],way3:["Market day! I can set up in front of the green door.","今天是集日，绿门前的空摊能摆了。"],way4met:["The old trader's on the bench, with room beside him.","老摊主坐在长凳上，身边还有个空位。"],way4:["Looks like someone's sitting on the bench.","长凳上好像坐着个人。"],toBench:["I wonder what the old trader on the bench thinks.","不知道长凳上那位老摊主怎么想。"],toJobs:["I could check the jobs board for a tea round.","去招工板看看有没有送茶的活儿吧。"],idle0:["I could do with a cuppa on that bench.","真想坐那张长凳上喝杯茶。"],idle1:["Wonder what's in the window by the green door today.","不知绿门边的橱窗里今天摆了什么。"],idle2:["Wonder if there's anything new on the jobs board.","猜猜招工板上今天有没有新纸条。"],waitHere:["Wait here a while","在这儿待一会儿"],waitRate:["Ten minutes pass here for every minute you wait.","你等一分钟，镇上过十分钟。"],waitCost:["Living costs still count. You won't earn anything for waiting.","等着也要花生活费，这段时间不挣工钱。"],waitUntil:["Waiting until {time}","等到 {time}"],waitTomorrow:["Waiting until {time} tomorrow","等到明天 {time}"],waitStop:["Stop waiting","不等了"],waitTen:["Ten already. I'd better head home.","都晚上十点了，该回家了。"],waitNight:["If I wait here overnight, that counts as a night's sleep.","在家等到天亮，也算睡了一觉。"],waitSlept:["I slept through the night.","一觉睡到了天亮。"],waitAwake:["Please keep your phone unlocked.","请别让手机锁屏。"],waitPause:["Locking your phone or switching apps pauses the clock.","锁屏或切到别的应用，钟就停了。"],dear4:["That's a bit beyond my budget.","比我打算花的多了点。"],dear5:["I was hoping to spend a bit less.","我还想少花点呢。"],slow4:["I'm due back at work. Sorry!","得赶回去上班了，抱歉！"],slow5:["Can't stop. I'm late as it is.","等不了啦，本来就迟了。"],fancy4:["Oh, you've read my mind. One, please.","哎，正合我心意。来一份。"],fancy5:["That's lunch sorted. I'll have one.","午饭就吃这个了，来一份。"],cold4:["Can barely feel my fingers. One, please.","手指都冻麻了，来一份。"],cold5:["That'll warm me up on the way home. I'll take one.","回家路上正好暖暖身，来一份。"],copy2:["Everyone's getting one. I'll have one too.","看你们都买，我也来一个。"],copy4:["Any more like that one? I'll take one too.","刚才那样的还有吗？我也要一个。"],copy5:["Go on then, make that two of us.","得，我也跟着买一个。"],plain3:["I'll take one, cheers.","给我来一个，谢啦。"],plain4:["That's the one for me.","我就要这个了。"],plain5:["Just the one, thanks.","只要一个，谢谢。"],taste4:["I'm after something a bit different.","我想挑点别的。"],taste5:["I'll pass. More my brother's sort of thing.","我就算了，我弟倒会喜欢。"],eaten4:["I've only just put my fork down!","我这才刚放下叉子呢！"],eaten5:["Couldn't manage another bite, thanks.","一口都吃不下了，谢谢。"],saveAsk:["One left. Save it for the shop assistant?","剩一份了，给店员留吗？"],saveIt:["Save it","留给店员"],sellNow:["Sell it now","现在卖掉"],aside:["1 set aside","留了 1 份"],dealHot:["One for me, one for my mate. Any cheaper for two?","我和朋友一人一份，拿两份能便宜点吗？"],dealSweet:["I fancy a second one for later. Any deal on two?","还想留一个晚点吃，买两个能便宜点吗？"],dealThing:["I like both of these. Would you take less for the pair?","这两件我都喜欢，一起拿能少点吗？"],dealGive:["Give a discount","便宜点卖"],dealGiveSmall:["{total} {coin} for two · {price} off each","两份共 {total} {coin} · 每份减 {price} {coin}"],dealStick:["Stick to the price","按原价卖"],dealStickSmall:["{total} {coin} for two · May buy one or none","两份原价 {total} {coin} · 可能只买一份或不买"],dealYes:["Lovely, I'll take both. Cheers!","好嘞，两个都要了。谢啦！"],dealOne:["Fair enough. Just the one, then.","行，那就拿一个吧。"],dealLeft:["Bit much for me, then. Thanks anyway.","那就有点贵了，还是谢谢你。"],noteTwo:["{time} · Customer · Bought two at a discount · +{n} {coin}","{time} · 客人 · 折价买了两份 · +{n} {coin}"],noteOne:["{time} · Customer · Bought one at full price · +{n} {coin}","{time} · 客人 · 原价买了一份 · +{n} {coin}"],noteLeft:["{time} · Customer · Asked for a discount and left · {n} {coin}","{time} · 客人 · 没谈拢，没买 · {n} {coin}"],keptSold:["{arrival} · Shop assistant · Saved lunch collected · +{price} {coin}","{arrival} · 店员 · 买走了留的午饭 · +{price} {coin}"],keptBack:["{arrival} · Shop assistant · Lunch set aside · Over budget","{arrival} · 店员 · 留了没买 · 超出预算"],keptNot:["Shop assistant · Last one sold before her break","店员 · 午休前最后一份已卖出"],goneEarly:["Sold out before the shop assistant's break","店员午休前已售罄"],notes:["My notes from last time","上回勾的几条"],noNotes:["Nothing ticked. I can still set up.","上回没勾，也能摆摊。"],myself:["I'll set the price and quantity myself.","定什么价、备多少，我自己拿主意。"],twoDays:["Two Saturdays at the market","两个周六的摊账"],lastTime:["Last time · {date}","上回 · {date}"],thisTime:["This time · {date}","这回 · {date}"],compareDays:["Compare days","对比两次"],vsGave:["I made {n} {coin} more. Last time I took {n} off the pair.","这回多赚了 {n} {coin}，上回两份共让了 {n} {coin}。"],vPrice:["List price","标价"],vQty:["Brought","备货"],vSold:["Sold","卖出"],vLeft:["Left over","剩下"],vTakings:["Takings","卖货收入"],vStock:["Stock costs","备货成本"],vFee:["Pitch fee","摊租"],vGain:["Profit or loss","盈亏"],vs_more:["I made {n} {coin} more this time.","这回多赚了 {n} {coin}。"],vs_same:["Much the same as last time.","跟上回差不多。"],vs_less:["I made {n} {coin} less this time.","这回少赚了 {n} {coin}。"],vs_better:["I'm {n} {coin} better off than last time.","跟上回比，这回少亏了 {n} {coin}。"],vs_worse:["I'm {n} {coin} worse off than last time.","跟上回比，这回多亏了 {n} {coin}。"],vs_even:["I broke even this time.","这回正好回本。"],vs_turnedUp:["I made a profit this time, after a loss last time.","上回亏了，这回赚了。"],vs_turnedDown:["I made a loss this time, after a profit last time.","上回赚了，这回亏了。"],emptyPitch:["Empty pitch","空摊"],sharedMeal:["I was short of cash, so a neighbour shared their dinner with me.","饭钱不够，街坊把晚饭分了我一份。"],myBook:["My account book","我的账本"],bkBills:["Household bills","家里的账单"],bkOut:["Meals out","在外面吃的"],owedRow:["Still owed","还欠着"],owedNote:["My next earnings go towards this first.","下回有钱进来，先还这笔。"],billsPaid:["Rent and bills paid · {n} {coin}","房租和账单付了 · {n} {coin}"],billsShort:["I couldn't cover the rent and bills. I still owe {n} {coin}.","房租和账单没付够，还欠 {n} {coin}。"],ateOut:["The cupboard was bare, so I ate out · {n} {coin} (estimate)","柜子空了，在外面吃了一顿 · {n} {coin}（估算）"],paidBack:["Paid back · {n} {coin}","还欠款 · {n} {coin}"],threeDays:["Three days in {town}","在{town}的头三天"],arrived:["Cash on arrival","到镇时的钱"],bkRent:["Rent paid in advance","预付房租"],bkDeposit:["Deposit held","押金占用"],bkReady:["Ready-made meals","现成饭食"],bkWages:["Wages","工钱"],leftTonight:["Cash left","还剩多少"],untilIf:["With {home}, I'd have enough until {date}.","假如换{home}，钱能撑到 {date}。"],sharedIf:["a shared place","合租"],laneIf:["a one-bed","一居室"],riverIf:["a two-bed","两居室"],until:["At this rate, my money should last until {date}.","照这样花，钱能撑到 {date}。"],needJob:["I'll need a job to stay here.","想住下去，得找份工。"],monthLike:["What I'd spend in a month","照这样过，一个月要花多少"],shiftsFor:["At {wage} {coin} an hour before tax, I'd need about {n} eight-hour shifts to cover a month's rent, bills and food.","税前每小时挣 {wage} {coin}，一天干八小时，得干大约 {n} 天才够付一个月的房租、账单和伙食费。"],bill_rent:["Monthly rent","月租"],bill_council:["Council tax","市政税"],bill_energy:["Gas and electricity","燃气和电"],bill_water:["Water","水费"],bill_broadband:["Broadband","宽带"],bill_phone:["Mobile phone","手机"],bill_food:["Food at home","在家吃饭"],included:["Included in rent","房租已包"],soFar:["That's just the costs we know so far.","这里只算了目前知道的开销。"],newLook:["Change my look","换样子"],sharedShort:["Shared","合租"],laneShort:["One-bed","一居室"],riverShort:["Two-bed","两居室"],trying:["Just seeing what it'd cost to move.","先算算换个住处要花多少，暂时不搬。"],entries:["See all entries","查看全部明细"],accounts:["Today's accounts","今天的账"],colDate:["Date","日期"],colWhat:["What it was for","事由"],colOut:["Money out","支出"],colIn:["Money in","收入"],colLeft:["Balance · {coin}","余额 · {coin}"],closeBook:["Close the book","合上账本"],noteDeposit:["The deposit ties up cash, but it isn't a monthly bill.","押金占着钱，不是每月都要交。"],noteIncome:["I can't count on regular work delivering tea or running a stall.","送茶和摆摊都不一定有活儿，不能当固定收入算。"],noteFood:["If there's any food left in the cupboard, I can use it on day four.","柜里要是还有吃的，第四天还能接着吃。"],noteAdd:["I still need to allow for travel and public liability insurance for the stall.","还得算上交通费和摆摊的公众责任险。"],shopBuys:["Just in time for lunch. Thanks!","正好赶上午饭，谢谢！"],shopLate:["My break's up. I'll have some bread back at the shop.","午休结束了，我回店里吃点面包吧。"],shopDear:["Sorry, that's a bit more than I can spend today.","不好意思，今天我花不了这么多。"],shopGone:["All gone? I'll head back, then.","卖完啦？那我先回去了。"],noteLate:["{arrival} · Shop assistant · Break over before lunch was ready","{arrival} · 店员 · 午休结束，没等到午饭"],noteSold:["{arrival} · Shop assistant · Lunch sold · +{price} {coin}","{arrival} · 店员 · 买了午饭 · +{price} {coin}"],noteDear:["{arrival} · Shop assistant · Over budget","{arrival} · 店员 · 超出预算"],noteGone:["{arrival} · Shop assistant · Sold out","{arrival} · 店员 · 已售完"],stallDay:["My day at the market","我的一天摊账"],stockAt:["Stock at opening","开摊备货量"],soldN:["Number sold","卖出数量"],unsold:["Unsold stock","未卖数量"],priceEach:["Price per item","每份售价"],takings:["Stall takings","卖货收入"],pitchWord:["Pitch fee","摊租"],stockWord:["Stock and ingredients","货物和原料"],gain:["The stall made {gain} {coin} today.","今天摆摊赚了 {gain} {coin}。"],loss:["The stall came up {loss} {coin} short today.","今天摆摊亏了 {loss} {coin}。"],evens:["The takings covered the day's costs exactly.","今天卖的钱刚好抵了本。"],day:["Day {day}","第 {day} 天"],rest:["Clock paused. Tap to carry on.","钟停了，点一下接着玩。"],sideways:["Turn your phone sideways to play.","把手机横过来玩。"],broken:["The street didn't load. Please reopen the page.","街没载进来，请重新打开这一页。"]};let Ks="en";const BM=i=>{Ks=i,document.documentElement.lang=i==="zh"?"zh-CN":"en"};function Le(i,e={},t=Ks){const n=t==="zh"?1:0,s=n?"zh":"en",r=st.town.name[s],a={town:r,Town:r[0].toUpperCase()+r.slice(1),coin:st.town.coin[s],...e};return OM[i][n].replace(/\{(\w+)\}/g,(o,l)=>{if(!(l in a))throw new Error(`${i} 缺 ${l}`);return String(a[l])})}const wt=i=>(i/100).toLocaleString("en-GB",i%100?{minimumFractionDigits:2}:{maximumFractionDigits:0}),ku=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],Ou="日一二三四五六",Bu=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],zu=i=>Ks==="zh"?"周"+Ou[i.getUTCDay()]:ku[i.getUTCDay()],fh=i=>Ks==="zh"?`${i.getUTCFullYear()}年${i.getUTCMonth()+1}月${i.getUTCDate()}日`:`${i.getUTCDate()} ${Bu[i.getUTCMonth()]} ${i.getUTCFullYear()}`,Gu=i=>{const e=i.getUTCDay(),t=i.getUTCMonth(),n=i.getUTCDate();return Ks==="zh"?`${t+1}月${n}日 周${Ou[e]}`:`${ku[e]} ${n} ${Bu[t]}`},$r=()=>document.getElementById("panel");function Pe(i,e="",...t){const n=document.createElement(i);return e&&(n.className=e),n.append(...t),n}function Ut(i,e,t){const n=Pe("button",i,e);return n.type="button",n.addEventListener("click",t),n}const rs=(i,...e)=>{const t=$r(),n=Pe("section","sheet "+i,...e);n.setAttribute("role","dialog"),t.replaceChildren(n),t.hidden=!1},yl=()=>{$r().hidden=!0,$r().replaceChildren()},Sl=()=>!$r().hidden,zM=(i,e)=>new Promise(t=>{const n={},s=Pe("p","num sum"),r=Pe("p","warn"," "),a=Ut("main","",()=>t(n)),o=[],l=()=>{const d=Pu(st,n);s.textContent=Le("total",{n:wt(d)}),a.textContent=Le("payNow",{n:wt(d)}),a.disabled=!d||d>i,r.textContent=d>i?Le("short"):" ",o.forEach(f=>f())},c=d=>{const f=Pe("div","item",Pe("b","",Le(d.id)),Pe("span","num",d.sell?Le("each",{n:wt(pl(st,d.id))}):Le("unpriced")));if(f.dataset.id=d.id,!d.sell)return f.classList.add("off"),f;const g=Pe("i","num","0"),_=Ut("step","+",()=>{n[d.id]=Math.min(9,(n[d.id]??0)+1),l()}),m=Ut("step","−",()=>{n[d.id]=Math.max(0,(n[d.id]??0)-1),l()});return _.setAttribute("aria-label",Le("add")),m.setAttribute("aria-label",Le("less")),o.push(()=>{g.textContent=String(n[d.id]??0),m.disabled=!n[d.id],_.disabled=n[d.id]===9}),f.append(Pe("div","count",m,g,_)),f},u=(d,f)=>Pe("div","col",Pe("h2","",Le(d)),...st.shop.items.filter(g=>!!g.ready===f).map(c)),h=u("ready",!0);rs("shelf",Pe("p","serve",Le("serve")),Pe("div","shelves",u("groceries",!1),h),Pe("p","small",Le("source",{pct:Math.round((st.shop.factor-1)*100)})),Pe("div","foot",Ut("plain",Le("toStreet"),()=>t(null)),Pe("div","due",s,r),a)),l()}),GM=(i,e,t,n={cap:null})=>new Promise(s=>{const r=c=>st.shop.items.some(u=>u.id===c&&u.ready),a=(e%Ft+Ft)%Ft,o=()=>{const c=ml(st,t),u=c.map(h=>{const d=Ut("card",Pe("b","",Le(r(h)?h+"-hot":h)),()=>s({eat:h}));return r(h)&&d.append(Pe("span","",Le("hot"))),d.dataset.id=h,d});rs("room",Pe("header","",Pe("h1","",Le(a>=960||a<240?"supper":"bite")),Ut("plain",Le("newLook"),()=>s("look"))),...n.note?[Pe("p","note",n.note)]:[],c.length?Pe("div","cards",...u):Pe("p","",Le("bare")),Pe("div","foot",Ut("plain",Le("toStreet"),()=>s(null)),...Xt(e)>=3?[Ut("plain",Le("accounts"),()=>s("book"))]:[],...Xt(e)>=2?[Ut("plain",Le("waitHere"),()=>s("wait"))]:[],Ut("main",Le("lights"),l)))},l=()=>{const c=O_(st,e).map(u=>{const h={...u,wake:Math.min(u.wake,n.cap??1/0)},d=cs(i,h.wake),f=Eu(Math.floor(h.wake/10)*10),g=Xt(h.wake)>Xt(e)?Le("wakeDay",{at:f,day:zu(d)}):f,_=Ut("card",Pe("b","",h.id==="morning"?Le("morning"):Le("hours",{hours:Number(h.id.slice(1))})),()=>s({sleep:h.wake}));return _.append(Pe("span","num",Le("wake",{wake:g}))),_.dataset.id=h.id,_});rs("bed",Pe("h1","",Le("sleep")),...n.note?[Pe("p","note",n.note)]:[],...B_(st,e)?[Pe("p","",Le("early"))]:[],Pe("div","cards three",...c),Pe("p","",Le("cost")),Pe("div","foot",Ut("plain",Le("stayUp"),o)))};o()}),ph={rent:"bkRent",deposit:"bkDeposit",groceries:"groceries",ready:"bkReady",pitch:"pitchWord",stock:"stockWord",wages:"bkWages",takings:"takings",out:"bkOut",bills:"bkBills",things:"bkThings",travel:"bkTravel"},qi=(i,e,t="")=>Pe("div","line "+t,Pe("span","",i),Pe("b","num",e)),HM=i=>(i<0?"−":"+")+wt(Math.abs(i)),VM=(i,e,t,n,s,r)=>new Promise(a=>{const o=NM(st,i);let l=e;const c=sM(r.owed),u=()=>Le(Xt(s)>3?"myBook":"threeDays"),h=Xt(s)<=3&&Object.values(r.pantry).some(g=>g>0),d=()=>{const g=UM(st,l,t,n,s,o.left,r.moved,r.pantry,r.ate),_=new Date(g.until+"T00:00:00Z"),m=st.homes.homes.map(p=>p.id).map(p=>{const S=Ut("chip",Le(p+"Short"),()=>{l=p,d()});return S.dataset.id=p,S.classList.toggle("on",p===l),S});rs("ledger",Pe("header","",Pe("h1","",u()),Ut("plain",Le("entries"),f),Ut("main",Le("closeBook"),()=>a())),Pe("div","cols",Pe("div","wallet",qi(Le("arrived"),wt(o.start)),...o.rows.map(p=>qi(Le(ph[p.kind]),HM(p.amount))),qi(Le("leftTonight"),wt(o.left),"sum"),...c?[qi(Le("owedRow"),wt(c),"owed"),Pe("p","",Le("owedNote"))]:[],...c&&l===e?[]:[Pe("p","until",l===e?Le("until",{date:fh(_)}):Le("untilIf",{home:Le(l+"If"),date:fh(_)}))],Pe("p","",Le("needJob"))),Pe("div","month",Pe("div","tryon",...m),...g.rows.map(p=>qi(Le("bill_"+p.bill),p.amount===null?Le("included"):wt(p.amount))),qi(Le("monthLike"),wt(g.total),"sum"),Pe("p","",Le("shiftsFor",{wage:wt(Cu(st,t)),n:g.shifts})),Pe("p","small",Le(l===e?"soFar":"trying")))))},f=()=>{const g=p=>Pe("tr","",...p.map((S,w)=>Pe(w>1?"td":"th",w>1?"num":"",S))),_=Pe("table","",g([Le("colDate"),Le("colWhat"),Le("colOut"),Le("colIn"),Le("colLeft")]),...FM(st,n,i).map(p=>g([Gu(p.day),Le(p.kind==="bills"?"bill_"+p.what:ph[p.kind])+(p.kind==="out"&&p.n>1?` × ${p.n}`:""),p.amount<0?wt(-p.amount):"",p.amount>0?wt(p.amount):"",wt(p.left)])));rs("entries",Pe("header","",Pe("h1","",u()),Ut("main",Le("back"),d)),_,...["noteDeposit","noteIncome",...h?["noteFood"]:[],"noteAdd","simple"].map(p=>Pe("p","small",Le(p)+" ")));const m=_.parentElement;m&&(m.scrollTop=m.scrollHeight)};d()}),ot=i=>document.querySelector(i),Zs=new URLSearchParams(location.search),bl=(Zs.get("lang")??navigator.language).startsWith("zh");BM(bl?"zh":"en");const Nn=!Zs.get("fake"),ze=bl?{goOn:"接着过",anew:"重新开一局",sure:"真要重来?再点一次",home:"蓝门合租屋",grocer:"绿篷杂货铺",tea:"茶室",see:"看房间",in:"回家",buy:"买菜",hire:"租车 · 1 币",poor:"钱不够,还差 {n} 币。",shut:"茶室还在收拾,过几天再来。",bare:"柜子还空着。往北走,绿篷那家卖菜。",welcome:"先去蓝门看看房间吧,就在前面右手边。",rentHead:"蓝门合租屋,一间房",month:"头一个月房租(水电网全包)",dep:"押金(搬走时退)",total:"今天要付",left:"付完还剩",next:"下次交租",yes:"租下来",no:"再想想",moved:"租好了。北边绿篷可以买菜,回来做饭。",bought:"买好了,回蓝门就能做饭。",ate:"吃好了。",woke:"早上好。",up:"睡醒了。",hired:"租好了,一小时内上下车不再收钱。",dues:"到期的账付了 {n} 币。",owe:"钱不够,还欠 {n} 币。",out:"昨天在外面吃,花了 {n} 币。",wait:"歇了一小时。",first:"第一人称",third:"看背影",ride:"骑车",off:"下车",stop:"停车中…",tight:"这儿太窄,往前一点再下",map:"地图",close:"关上",go:"出发",how:`左半边滑动走路,推远就跑;右半边滑动转头。
走到绿色自行车旁边可以骑。点小地图看整张。`,keys:`WASD 走路,按住 Shift 跑,拖动鼠标转头,E 上下车,M 看地图。
走到绿色自行车旁边可以骑。`,fake:"试手感用的假街区"}:{goOn:"Carry on",anew:"Start again",sure:"Really start again? Tap once more",home:"Blue door",grocer:"Green awning",tea:"Tea room",see:"See the room",in:"Go in",buy:"Shop",hire:"Hire · 1 coin",poor:"Not enough. {n} coins short.",shut:"The tea room is still getting ready. Try again in a few days.",bare:"Nothing to cook yet. The green awning up the street sells food.",welcome:"Have a look at the room first. The blue door, just ahead on the right.",rentHead:"Blue door, one room in a shared house",month:"First month, bills included",dep:"Deposit, back when you leave",total:"To pay today",left:"Left after that",next:"Next rent day",yes:"Take the room",no:"Not yet",moved:"It is yours. The green awning up the street sells food to cook.",bought:"Got it. Cook it back at the blue door.",ate:"That was good.",woke:"Good morning.",up:"Awake again.",hired:"Hired. Get on and off free for an hour.",dues:"Bills paid: {n} coins.",owe:"Not enough for the bills. You owe {n} coins.",out:"You ate out yesterday: {n} coins.",wait:"An hour went by.",first:"My eyes",third:"From behind",ride:"Ride",off:"Get off",stop:"Stopping…",tight:"Too narrow here. Roll on a little.",map:"Map",close:"Close",go:"Start",how:`Slide on the left to walk, further to run. Slide on the right to look around.
Walk up to the green bicycle to ride. Tap the small map to open it.`,keys:`WASD to walk, hold Shift to run, drag to look, E for the bicycle, M for the map.
Walk up to the green bicycle to ride.`,fake:"Made-up streets for testing"},jt=Zs.get("fake")?Kx:await(await fetch("./street.json")).json(),Se=new s_(jt),[WM,XM,wl]=await Promise.all([c_(),l_(),M_()]),Cn=d_(jt,Se.walls,WM,XM),Hu=ot("#view"),Dn=new Xx({canvas:Hu,antialias:!0,powerPreference:"high-performance"}),Hn=new un(55,1,.1,320),Vu={body:"man",skip:["bag","scarf","hat"]},wn=Zr(wl,Vu),Ts=bu(wl,"#1f7a5c",Vu),as=new rn,ta=new __(jt,Se.walls),Wu=U_(wl,ta,Cn.scene);Se.others=ta;wn.all.add(wu(.75,.75));as.add(wu(.7,2));Dn.toneMapping=qo;Dn.shadowMap.enabled=!0;Dn.shadowMap.type=As;Dn.shadowMap.autoUpdate=!1;wn.all.rotation.order="YXZ";as.rotation.order="YXZ";as.add(Ts.all);Cn.scene.add(as,wn.all);const An=new Yx(Hu,ot("#joystick"));let na=!1;addEventListener("keydown",i=>{i.key==="Shift"&&(na=!0)});addEventListener("keyup",i=>{i.key==="Shift"&&(na=!1)});addEventListener("blur",()=>{na=!1});for(const i of document.querySelectorAll(".credit"))if(!jt.credit)i.textContent=ze.fake;else if(i.closest("button"))i.textContent="© OpenStreetMap";else{const e=document.createElement("a");e.href="https://www.openstreetmap.org/copyright",e.target="_blank",e.rel="noopener",e.textContent="Map data from OpenStreetMap (ODbL)",i.append(e),i.closest("#open")&&i.append(document.createElement("br"),"Heights: © Environment Agency copyright and/or database right 2022. All rights reserved. Open Government Licence v3.0.",document.createElement("br"),"Brick, stone and road pictures: ambientCG. Sky: Poly Haven. (CC0)")}const qM=()=>{ot("#how").textContent=matchMedia("(pointer: coarse)").matches?ze.how:ze.keys,ot("#go").hidden=!1};ot("#go").textContent=ze.go;ot("#close").textContent=ze.close;ot("#mini").setAttribute("aria-label",ze.map);const Xu=ot("#mini canvas"),ri=ot("#map canvas"),yi=new pu(jt.box,124,124),Ei=new pu(jt.box,800,380),Ho=()=>Math.min(devicePixelRatio,2),mh=(i,e)=>{i.width=Math.round(e.w*Ho()),i.height=Math.round(e.h*Ho())},El=Nn?TM(Se.walls):[],YM=IM(Cn.scene,El),KM={home:"#2f5fa8",grocer:"#2f7d4f",tea:"#b0702f"},qu=El.map(i=>({x:i.x,z:i.z,name:ze[i.id],color:KM[i.id]}));let Vs=null;try{Vs=localStorage}catch{}let Ee=Nn&&Vs&&wM(Vs)||Uu(new Date);const ZM=!!Ee.me;if(Ee.me){const i=Se.walls.push(Ee.me.x,Ee.me.z,.3);Se.walls.inside(i.x,i.z)||(Se.x=i.x,Se.z=i.z,Se.face=Se.yaw=Ee.me.face)}Ee.bike&&Se.bike.place(Ee.bike.x,Ee.bike.z,Ee.bike.face);const Kn=()=>{!Nn||!Zn||!Vs||(Ee.me={x:Se.x,z:Se.z,face:Se.face},Ee.bike={x:Se.bike.x,z:Se.bike.z,face:Se.bike.face},EM(Vs,Ee))},Qi=(i,e)=>i.replace("{n}",wt(e));let gh=0,Wa=0;function Yn(i,e=5){ot("#line").textContent=i,ot("#line").hidden=!1,clearTimeout(gh),gh=window.setTimeout(()=>{ot("#line").hidden=!0},e*1e3)}function Vo(i,e=""){const t=Fu(Ee,i);Ee=t.s,Yu(t.news,e)}function Yu(i,e=""){const t=[e,i.out?Qi(ze.out,i.out):"",i.bills?Qi(ze.dues,i.bills):"",i.short?Qi(ze.owe,i.short):""].filter(Boolean).join(" ");t&&Yn(t,7)}async function $M(){const i=_l(Ee),e=Ru(st,Hs,i),t=(a,o,l="")=>Pe("tr",l,Pe("td","",a),Pe("td","",o)),n=mM(Ee.start,[{t:Ee.t,kind:"rent",amount:-e.rent}],Ee.t),s=await new Promise(a=>{const o=Ut("main",ze.yes,()=>a(!0));o.disabled=e.left<0,rs("rentnow",Pe("h1","",ze.rentHead),Pe("table","",t(ze.month,wt(e.rent)),t(ze.dep,wt(e.deposit)),t(ze.total,wt(e.total),"sum"),t(ze.left,wt(e.left)),t(ze.next,Gu(cs(Ee.start,(n-1)*Ft)))),Pe("div","foot",Ut("plain",ze.no,()=>a(!1)),o))});if(yl(),!s)return;const r=vM(Ee);r.ok?(Ee=r.s,Kn(),Yn(ze.moved,7)):Yn(Qi(ze.poor,r.short))}async function JM(){let i="";for(;;){const e=GM(Ee.start,Ee.t,Ee.days.pantry,{cap:SM(Ee),...i?{note:i}:{}}),t=document.querySelector("#panel .room > p:not(.note)");t&&(t.textContent=ze.bare);const n=await e;if(!n||n==="look")break;if(n==="book"){await VM(Ee.days.book,Hs,Ee.age,Ee.start,Ee.t,{owed:Ee.days.owed,moved:Ee.days.book.length?QM():Ee.start,pantry:Ee.days.pantry,ate:Ee.days.ate});continue}if(n==="wait")Vo(Ee.t+60,ze.wait);else if("eat"in n){const s=yM(Ee,n.eat);Ee=s.s,Yu(s.news,ze.ate),i=ze.ate}else Vo(n.sleep,Ee.t%Ft>=300&&Ee.t%Ft<720?ze.woke:ze.up);if(Kn(),$s(),ia(),typeof n=="object"&&"sleep"in n)break}yl()}const QM=()=>xl(Ee.start,Ee.days.book);async function jM(){const i=await zM(_l(Ee));if(yl(),!i)return;const e=MM(Ee,i);e.ok?(Ee=e.s,Kn(),Yn(Ee.home?ze.bought:ze.welcome)):Yn(Qi(ze.poor,e.short))}const Ku=()=>Nn&&Zn&&!Se.riding?RM(El,Se):null,ey=()=>{const i=Se.offer;if(i==="ride"&&Nn&&!Ml(Ee))return ze.hire;if(i)return Se.stopping?ze.stop:Se.stuck?ze.tight:ze[i];const e=Ku();return e?e.id==="home"?Ee.home?ze.in:ze.see:e.id==="grocer"?ze.buy:ze.tea:""};async function Zu(){if(Sl()||!Zn)return;if(Se.offer){if(Se.offer==="ride"&&Nn&&!Ml(Ee)){const e=bM(Ee);if(!e.ok){Yn(Qi(ze.poor,e.short));return}Ee=e.s,Yn(ze.hired)}Se.press(),Kn(),ed=0;return}const i=Ku();if(i){if(i.id==="tea"){Yn(ze.shut);return}An.setEnabled(!1),await(i.id==="grocer"?jM():Ee.home?JM():$M()),An.setEnabled(!0),ia()}}const ia=()=>{Nn&&(ot("#day").hidden=!Zn,Wo(ot("#day"),`${zu(cs(Ee.start,Ee.t))} ${Eu(Math.floor(Ee.t/10)*10)} · ${wt(_l(Ee))} ${bl?"币":"coins"}`))};let xh=-1;const $s=()=>{const i=Nn?Ee.t%Ft:Zs.get("night")==="1"?1320:720;if(Math.abs(i-xh)<4)return;xh=i,ta.hour(i);const{rise:e,set:t}=Tu(st,Ee.start,Ee.t);Cn.clock(i,e,t),YM.night(Cn.dark>.3),Wu.night(Cn.dark>.3)},$u=()=>({x:Se.x,z:Se.z,yaw:Se.face}),Ju=()=>Se.riding?null:Se.bike,Jr=()=>Mu(ri.getContext("2d"),Ei,jt,$u(),Ju(),Se.where,qu);let Ws=!1,Zn=!1;function Qu(){Dn.setPixelRatio(Ho()),Dn.setSize(innerWidth,innerHeight,!1),Hn.aspect=innerWidth/innerHeight,Hn.updateProjectionMatrix(),Ei.size(innerWidth,innerHeight),mh(ri,Ei),mh(Xu,yi),Ws&&Jr()}addEventListener("resize",Qu);Qu();function Js(i){!Zn||i===Ws||i&&Sl()||(Ws=i,ot("#map").hidden=!i,An.setEnabled(!i),i&&(Ei.fit(),Jr()))}{const i=new Map;ri.addEventListener("pointerdown",t=>{i.set(t.pointerId,{x:t.clientX,y:t.clientY}),ri.setPointerCapture(t.pointerId)});const e=t=>i.delete(t.pointerId);ri.addEventListener("pointerup",e),ri.addEventListener("pointercancel",e),ri.addEventListener("pointermove",t=>{const n=i.get(t.pointerId);if(!n)return;const s=[...i.values()],r=()=>Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y),a=s.length>1?r():0,o=t.clientX-n.x,l=t.clientY-n.y;n.x=t.clientX,n.y=t.clientY,Ei.drag(o/s.length,l/s.length),a>1&&Ei.zoom(r()/a,{x:(s[0].x+s[1].x)/2,y:(s[0].y+s[1].y)/2}),Jr()}),ri.addEventListener("wheel",t=>{t.preventDefault(),Ei.zoom(Math.exp(-t.deltaY*.0015),{x:t.clientX,y:t.clientY}),Jr()},{passive:!1})}ot("#go").onclick=()=>{Zn=!0,ot("#open").hidden=!0,An.setEnabled(!0),ia(),Kn(),Nn&&!Ee.home&&Yn(ze.welcome,8)};if(ZM){ot("#go").textContent=ze.goOn;const i=ot("#anew");i.hidden=!1,i.textContent=ze.anew,i.onclick=()=>{if(i.textContent!==ze.sure){i.textContent=ze.sure;return}Ee=Uu(new Date),Se.x=jt.start.x,Se.z=jt.start.z,Se.face=Se.yaw=jt.start.face,Se.bike.place(jt.bike.x,jt.bike.z,jt.bike.face),$s(),ot("#go").click()}}addEventListener("pagehide",Kn);document.addEventListener("visibilitychange",()=>{document.hidden&&Kn()});ot("#mini").onclick=()=>Js(!0);ot("#close").addEventListener("pointerup",()=>setTimeout(()=>Js(!1)));ot("#close").onclick=()=>Js(!1);ot("#eye").onclick=()=>ju(!Se.first);ot("#act").onclick=()=>void Zu();An.onInteractKey=()=>void Zu();An.onPauseKey=()=>Js(!1);addEventListener("keydown",i=>{i.key.toLowerCase()==="m"&&!i.repeat&&Js(!Ws)});function ju(i){Se.first=i,Se.pitch=i?Zn?-.08:.07:Es.rest,ot("#eye").textContent=i?ze.third:ze.first}ju(Zs.get("view")!=="back");Ee.me||(Se.yaw-=.15);$s();const Wo=(i,e)=>{i.textContent!==e&&(i.textContent=e)};let _h=performance.now(),ed=0,ty=0;function td(i){const e=Math.min(.1,(i-_h)/1e3);if(_h=i,Ws||Sl())return;const t=An.moveVec,n=An.consumeLook();if(ta.update(e,Se),Se.update(e,{...t,pull:na?2:An.pull,dx:n.dx+An.keyTurn*1.9*e,dy:n.dy}),Nn&&Zn){Wa=t.x||t.y||n.dx||n.dy?0:Wa+e;const l=k_(st,Ee.t,e,Wa);Xt(l)>Xt(Ee.t)?(Vo(l),Kn()):Ee.t=l}const s=Se.bike;as.position.set(s.x,0,-s.z),as.rotation.set(0,-s.face,Se.riding?-s.lean:.12),Ts.roll(s.wheel,s.pedal),wn.all.position.set(Se.x,0,-Se.z),wn.all.rotation.set(0,-Se.face,Se.riding?-s.lean:0),Se.riding?(wn.ride(s.pedal),wn.all.translateZ(.2)):(wn.walk(Se.stride,Math.min(1,Se.speed/2.4)),wn.all.position.y=Se.legs.hop);const r=Se.camera;Hn.position.set(r.x,r.y,-r.z),Hn.lookAt(r.to.x,r.to.y,-r.to.z);const a=Se.first&&Se.riding&&Se.peek>.45;wn.all.visible=a||!Se.first&&Se.dist>.9,Ts.arms.visible=Se.first&&Se.riding&&!a;const o=Se.first?72:55;if(Hn.fov!==o&&(Hn.fov=o,Hn.updateProjectionMatrix()),Wu.draw(Se.x,Se.z),Ts.arms.visible&&Ts.reach(s.pedal),Cn.hide(Se.x,Se.z),Cn.follow(Se.x,Se.z,Dn),Dn.render(Cn.scene,Hn),ed++%6===0){Wo(ot("#where"),Se.where);const l=ey();ot("#act").hidden=!Zn||!l,l&&Wo(ot("#act"),l),ia(),$s(),ty++%50===0&&Kn(),yi.k=yi.least*2.6,yi.cx=Se.x,yi.cz=Se.z,yi.drag(0,0),Mu(Xu.getContext("2d"),yi,jt,$u(),Ju(),null,qu)}}$s();await Dn.compileAsync(Cn.scene,Hn);td(performance.now());Dn.setAnimationLoop(td);qM();
