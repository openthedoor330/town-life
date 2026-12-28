(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wo="187",xu=0,fl=1,vu=2,Ms=1,Mu=2,gs=3,yi=0,Kt=1,fn=2,Xi=0,Ss=1,Ea=2,pl=3,ml=4,Su=5,Wi=100,yu=101,bu=102,wu=103,Eu=104,Tu=200,Au=201,Ru=202,Cu=203,kc=204,Bc=205,Pu=206,Lu=207,Iu=208,Du=209,Nu=210,Uu=211,Fu=212,Ou=213,ku=214,Ta=0,Aa=1,Ra=2,bs=3,Ca=4,Pa=5,La=6,Ia=7,Eo=0,Bu=1,zu=2,Hn=0,zc=1,Gc=2,Hc=3,To=4,Vc=5,Wc=6,Xc=7,qc=300,Zi=301,ws=302,Xr=303,qr=304,bi=1e3,wn=1001,Da=1002,Nt=1003,Gu=1004,qs=1005,Yt=1006,Yr=1007,Gn=1008,tn=1009,Yc=1010,Kc=1011,Es=1012,Ao=1013,An=1014,mn=1015,Rn=1016,Ro=1017,Co=1018,$i=1020,Zc=35902,$c=35899,Jc=1021,Qc=1022,gn=1023,li=1026,ri=1027,Po=1028,Lo=1029,wi=1030,Io=1031,Do=1033,Sr=33776,yr=33777,br=33778,wr=33779,Na=35840,Ua=35841,Fa=35842,Oa=35843,ka=36196,Ba=37492,za=37496,Ga=37488,Ha=37489,Rr=37490,Va=37491,Wa=37808,Xa=37809,qa=37810,Ya=37811,Ka=37812,Za=37813,$a=37814,Ja=37815,Qa=37816,ja=37817,eo=37818,to=37819,no=37820,io=37821,so=36492,ro=36494,ao=36495,oo=36283,lo=36284,Cr=36285,co=36286,Hu=3200,Pr=0,Vu=1,si="",yt="srgb",Lr="srgb-linear",Ir="linear",at="srgb",Kr=7680,Wu=519,Xu=512,qu=513,Yu=514,jc=515,Ku=516,Zu=517,eh=518,th=519,$u=35044,gl="300 es",_n=2e3,Ts=2001;function Ju(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qu(){const n=Dr("canvas");return n.style.display="block",n}const _l={};function xl(...n){const e="THREE."+n.shift();console.log(e,...n)}function nh(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=nh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=nh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Er(...n){const e=n.join(" ");e in _l||(_l[e]=!0,Oe(...n))}function ju(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const ed={[Ta]:Ta,[Ra]:La,[Ca]:Ca,[bs]:Pa,[Aa]:Aa,[La]:Ra,[Ia]:Ia,[Pa]:bs};class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zr=Math.PI/180,ho=180/Math.PI;function Us(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function td(n,e){return(n%e+e)%e}function $r(n,e,t){return(1-t)*n+t*e}function nd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function No(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function id(n,e){if(e.constructor===Float32Array)return n;const t=No(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function sd(n,e){if(e.constructor===Float32Array)return n;const t=No(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class Je{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||c!==h||l!==f||u!==g){let m=c*h+l*f+u*g+d*x;m<0&&(h=-h,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){const y=Math.acos(m),w=Math.sin(y);p=Math.sin(p*y)/w,o=Math.sin(o*y)/w,c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+x*o}else{c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+x*o;const y=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=y,l*=y,u*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),h=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jr.copy(this).projectOnVector(e),this.sub(Jr)}reflect(e){return this.sub(Jr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jr=new z,vl=new Xn;class He{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],y=s[1],w=s[4],S=s[7],A=s[2],T=s[5],_=s[8];return r[0]=a*x+o*y+c*A,r[3]=a*m+o*w+c*T,r[6]=a*p+o*S+c*_,r[1]=l*x+u*y+d*A,r[4]=l*m+u*w+d*T,r[7]=l*p+u*S+d*_,r[2]=h*x+f*y+g*A,r[5]=h*m+f*w+g*T,r[8]=h*p+f*S+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(s*l-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qr.makeScale(e,t)),this}rotate(e){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qr.makeRotation(-e)),this}translate(e,t){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qr=new He,Ml=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){const n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:e,whitePoint:i,transfer:Ir,toXYZ:Ml,fromXYZ:Sl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Ml,fromXYZ:Sl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),n}const Ze=rd();function Vn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ci;class ad{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ci===void 0&&(Ci=Dr("canvas")),Ci.width=e.width,Ci.height=e.height;const s=Ci.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ci}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Dr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vn(t[i]/255)*255):t[i]=Vn(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let od=0;class Uo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jr(s[a].image)):r.push(jr(s[a]))}else r=jr(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function jr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ad.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}let ld=0;const ea=new z;class Ut extends Ti{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,i=wn,s=wn,r=Yt,a=Gn,o=gn,c=tn,l=Ut.DEFAULT_ANISOTROPY,u=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Us(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=qc;Ut.DEFAULT_ANISOTROPY=1;class gt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(l+1)/2,S=(f+1)/2,A=(p+1)/2,T=(u+h)/4,_=(d+x)/4,b=(g+m)/4;return w>S&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=_/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=b/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cd extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ut({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Uo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends cd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Fo extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hd extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class je{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,u,d,h,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,d,h,f,g,x,m)}set(e,t,i,s,r,a,o,c,l,u,d,h,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),a=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,f=a*d,g=o*u,x=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h+x*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h-x*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,f=a*d,g=o*u,x=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){const h=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,dd)}lookAt(e,t,i){const s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),$n.crossVectors(i,Jt),$n.lengthSq()===0&&(Math.abs(i.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),$n.crossVectors(i,Jt)),$n.normalize(),Ys.crossVectors(Jt,$n),s[0]=$n.x,s[4]=Ys.x,s[8]=Jt.x,s[1]=$n.y,s[5]=Ys.y,s[9]=Jt.y,s[2]=$n.z,s[6]=Ys.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],w=i[7],S=i[11],A=i[15],T=s[0],_=s[4],b=s[8],L=s[12],R=s[1],N=s[5],U=s[9],W=s[13],C=s[2],Y=s[6],Z=s[10],q=s[14],F=s[3],D=s[7],B=s[11],X=s[15];return r[0]=a*T+o*R+c*C+l*F,r[4]=a*_+o*N+c*Y+l*D,r[8]=a*b+o*U+c*Z+l*B,r[12]=a*L+o*W+c*q+l*X,r[1]=u*T+d*R+h*C+f*F,r[5]=u*_+d*N+h*Y+f*D,r[9]=u*b+d*U+h*Z+f*B,r[13]=u*L+d*W+h*q+f*X,r[2]=g*T+x*R+m*C+p*F,r[6]=g*_+x*N+m*Y+p*D,r[10]=g*b+x*U+m*Z+p*B,r[14]=g*L+x*W+m*q+p*X,r[3]=y*T+w*R+S*C+A*F,r[7]=y*_+w*N+S*Y+A*D,r[11]=y*b+w*U+S*Z+A*B,r[15]=y*L+w*W+S*q+A*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],y=c*f-l*h,w=o*f-l*d,S=o*h-c*d,A=a*f-l*u,T=a*h-c*u,_=a*d-o*u;return t*(x*y-m*w+p*S)-i*(g*y-m*A+p*T)+s*(g*w-x*A+p*_)-r*(g*S-x*T+m*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=t*o-i*a,w=t*c-s*a,S=t*l-r*a,A=i*c-s*o,T=i*l-r*o,_=s*l-r*c,b=u*x-d*g,L=u*m-h*g,R=u*p-f*g,N=d*m-h*x,U=d*p-f*x,W=h*p-f*m,C=y*W-w*U+S*N+A*R-T*L+_*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/C;return e[0]=(o*W-c*U+l*N)*Y,e[1]=(s*U-i*W-r*N)*Y,e[2]=(x*_-m*T+p*A)*Y,e[3]=(h*T-d*_-f*A)*Y,e[4]=(c*R-a*W-l*L)*Y,e[5]=(t*W-s*R+r*L)*Y,e[6]=(m*S-g*_-p*w)*Y,e[7]=(u*_-h*S+f*w)*Y,e[8]=(a*U-o*R+l*b)*Y,e[9]=(i*R-t*U-r*b)*Y,e[10]=(g*T-x*S+p*y)*Y,e[11]=(d*S-u*T-f*y)*Y,e[12]=(o*L-a*N-c*b)*Y,e[13]=(t*N-i*L+s*b)*Y,e[14]=(x*w-g*A-m*y)*Y,e[15]=(u*A-d*w+h*y)*Y,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,x=a*u,m=a*d,p=o*d,y=c*l,w=c*u,S=c*d,A=i.x,T=i.y,_=i.z;return s[0]=(1-(x+p))*A,s[1]=(f+S)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(h+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+w)*_,s[9]=(m-y)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Pi.set(s[0],s[1],s[2]).length();const o=Pi.set(s[4],s[5],s[6]).length(),c=Pi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hn.copy(this);const l=1/a,u=1/o,d=1/c;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,t.setFromRotationMatrix(hn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=_n,c=!1){const l=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s);let g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===_n)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ts)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=_n,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===_n)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ts)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Pi=new z,hn=new je,ud=new z(0,0,0),dd=new z(1,1,1),$n=new z,Ys=new z,Jt=new z,yl=new je,bl=new Xn;class Cn{constructor(e=0,t=0,i=0,s=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bl.setFromEuler(this),this.setFromQuaternion(bl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class ih{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fd=0;const wl=new z,Li=new Xn,Dn=new je,Ks=new z,as=new z,pd=new z,md=new Xn,El=new z(1,0,0),Tl=new z(0,1,0),Al=new z(0,0,1),Rl={type:"added"},gd={type:"removed"},Ii={type:"childadded",child:null},ta={type:"childremoved",child:null};class Lt extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new z,t=new Cn,i=new Xn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new He}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(Tl,e)}rotateZ(e){return this.rotateOnAxis(Al,e)}translateOnAxis(e,t){return wl.copy(e).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(Tl,e)}translateZ(e){return this.translateOnAxis(Al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ks.copy(e):Ks.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(as,Ks,this.up):Dn.lookAt(Ks,as,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Dn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gd),ta.child=e,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,pd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,md,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Lt.DEFAULT_UP=new z(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class qt extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _d={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_d)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function ia(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=td(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ia(a,r,e+1/3),this.g=ia(a,r,e),this.b=ia(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function i(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){const i=sh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Ze.workingToColorSpace(Bt.copy(this),e),Math.round($e(Bt.r*255,0,255))*65536+Math.round($e(Bt.g*255,0,255))*256+Math.round($e(Bt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Bt.copy(this),t);const i=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=yt){Ze.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,i=Bt.g,s=Bt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Zs);const i=$r(Jn.h,Zs.h,t),s=$r(Jn.s,Zs.s,t),r=$r(Jn.l,Zs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new ke;ke.NAMES=sh;class Oo{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new Oo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xd extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const un=new z,Nn=new z,sa=new z,Un=new z,Di=new z,Ni=new z,Cl=new z,ra=new z,aa=new z,oa=new z,la=new gt,ca=new gt,ha=new gt;class pn{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),un.subVectors(e,t),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){un.subVectors(s,t),Nn.subVectors(i,t),sa.subVectors(e,t);const a=un.dot(un),o=un.dot(Nn),c=un.dot(sa),l=Nn.dot(Nn),u=Nn.dot(sa),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(a,Un.y),c.addScaledVector(o,Un.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return la.setScalar(0),ca.setScalar(0),ha.setScalar(0),la.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,i),ha.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(la,r.x),a.addScaledVector(ca,r.y),a.addScaledVector(ha,r.z),a}static isFrontFacing(e,t,i,s){return un.subVectors(i,t),Nn.subVectors(e,t),un.cross(Nn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),un.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return pn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Di.subVectors(s,i),Ni.subVectors(r,i),ra.subVectors(e,i);const c=Di.dot(ra),l=Ni.dot(ra);if(c<=0&&l<=0)return t.copy(i);aa.subVectors(e,s);const u=Di.dot(aa),d=Ni.dot(aa);if(u>=0&&d<=u)return t.copy(s);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Di,a);oa.subVectors(e,r);const f=Di.dot(oa),g=Ni.dot(oa);if(g>=0&&f<=g)return t.copy(r);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Ni,o);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Cl.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Cl,o);const p=1/(m+x+h);return a=x*p,o=h*p,t.copy(i).addScaledVector(Di,a).addScaledVector(Ni,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ai{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$s.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$s.copy(i.boundingBox)),$s.applyMatrix4(e.matrixWorld),this.union($s)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),Js.subVectors(this.max,os),Ui.subVectors(e.a,os),Fi.subVectors(e.b,os),Oi.subVectors(e.c,os),Qn.subVectors(Fi,Ui),jn.subVectors(Oi,Fi),pi.subVectors(Ui,Oi);let t=[0,-Qn.z,Qn.y,0,-jn.z,jn.y,0,-pi.z,pi.y,Qn.z,0,-Qn.x,jn.z,0,-jn.x,pi.z,0,-pi.x,-Qn.y,Qn.x,0,-jn.y,jn.x,0,-pi.y,pi.x,0];return!ua(t,Ui,Fi,Oi,Js)||(t=[1,0,0,0,1,0,0,0,1],!ua(t,Ui,Fi,Oi,Js))?!1:(Qs.crossVectors(Qn,jn),t=[Qs.x,Qs.y,Qs.z],ua(t,Ui,Fi,Oi,Js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fn=[new z,new z,new z,new z,new z,new z,new z,new z],dn=new z,$s=new Ai,Ui=new z,Fi=new z,Oi=new z,Qn=new z,jn=new z,pi=new z,os=new z,Js=new z,Qs=new z,mi=new z;function ua(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){mi.fromArray(n,r);const o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),c=e.dot(mi),l=t.dot(mi),u=i.dot(mi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const xt=new z,js=new Je;let vd=0;class Xt extends Ti{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$u,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?No(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)js.fromBufferAttribute(this,t),js.applyMatrix3(e),this.setXY(t,js.x,js.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):id(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):sd(e,this.array)}}class rh extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ah extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class st extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Md=new Ai,ls=new z,da=new z;class ns{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Md.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ls.subVectors(e,this.center);const t=ls.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ls,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ls.copy(e.center).add(da)),this.expandByPoint(ls.copy(e.center).sub(da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Sd=0;const on=new je,fa=new Lt,ki=new z,Qt=new Ai,cs=new Ai,Ct=new z;class Ht extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ju(e)?ah:rh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,i){return on.makeTranslation(e,t,i),this.applyMatrix4(on),this}scale(e,t,i){return on.makeScale(e,t,i),this.applyMatrix4(on),this}lookAt(e){return fa.lookAt(e),fa.updateMatrix(),this.applyMatrix4(fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Qt.min,cs.min),Qt.expandByPoint(Ct),Ct.addVectors(Qt.max,cs.max),Qt.expandByPoint(Ct)):(Qt.expandByPoint(cs.min),Qt.expandByPoint(cs.max))}Qt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ct));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ct.fromBufferAttribute(o,l),c&&(ki.fromBufferAttribute(e,l),Ct.add(ki)),s=Math.max(s,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new z,c[L]=new z;const u=new z,d=new z,h=new z,f=new Je,g=new Je,x=new Je,m=new z,p=new z;function y(L,R,N){l[L]=l[R]=l[N]=1,u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,N),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),d.sub(u),h.sub(u),g.sub(f),x.sub(f);const U=1/(g.x*x.y-x.x*g.y);isFinite(U)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(U),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(U),o[L].add(m),o[R].add(m),o[N].add(m),c[L].add(p),c[R].add(p),c[N].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,R=w.length;L<R;++L){const N=w[L],U=N.start,W=N.count;for(let C=U,Y=U+W;C<Y;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const S=new z,A=new z,T=new z,_=new z;function b(L){T.fromBufferAttribute(s,L),_.copy(T);const R=o[L];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),A.crossVectors(_,R);const U=A.dot(c[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,U)}for(let L=0,R=i.count;L<R;++L)l[L]&&b(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,u=new z,d=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new Xt(h,u,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pa=new z,yd=new z,bd=new He;class ni{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=pa.subVectors(i,t).cross(yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(pa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bd.getNormalMatrix(e),s=this.coplanarPoint(pa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let wd=0;class Ri extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ss,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=Bc,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const On=new z,ma=new z,er=new z,tr=new z;class oh{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ma.copy(e).add(t).multiplyScalar(.5),er.copy(t).sub(e).normalize(),tr.copy(this.origin).sub(ma);const r=e.distanceTo(t)*.5,a=-this.direction.dot(er),o=tr.dot(this.direction),c=-tr.dot(er),l=tr.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){const x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ma).addScaledVector(er,h),f}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);const i=On.dot(this.direction),s=On.dot(On)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,p=i.x-a.x,y=i.y-a.y,w=i.z-a.z,S=Math.abs(c),A=Math.abs(l),T=Math.abs(u);let _,b,L,R,N,U,W,C,Y,Z,q,F;if(S>=A&&S>=T?(L=c,U=d,Y=g,F=p,c>=0?(_=l,b=u,R=h,N=f,W=x,C=m,Z=y,q=w):(_=u,b=l,R=f,N=h,W=m,C=x,Z=w,q=y)):A>=T?(L=l,U=h,Y=x,F=y,l>=0?(_=u,b=c,R=f,N=d,W=m,C=g,Z=w,q=p):(_=c,b=u,R=d,N=f,W=g,C=m,Z=p,q=w)):(L=u,U=f,Y=m,F=w,u>=0?(_=c,b=l,R=d,N=h,W=g,C=x,Z=p,q=y):(_=l,b=c,R=h,N=d,W=x,C=g,Z=y,q=p)),L===0)return null;const D=_/L,B=b/L,X=1/L,te=R-D*U,re=N-B*U,k=W-D*Y,ne=C-B*Y,ie=Z-D*F,le=q-B*F,se=ie*ne-le*k,Se=te*le-re*ie,qe=k*re-ne*te;if(s){if(se<0||Se<0||qe<0)return null}else if((se<0||Se<0||qe<0)&&(se>0||Se>0||qe>0))return null;const xe=se+Se+qe;if(xe===0)return null;const Fe=X*(se*U+Se*Y+qe*F);return(xe>0?Fe<0:Fe>0)?null:this.at(Fe/xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nr extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pl=new je,gi=new oh,nr=new ns,Ll=new z,ir=new z,sr=new z,rr=new z,ga=new z,ar=new z,Il=new z,or=new z;class bt extends Lt{constructor(e=new Ht,t=new Nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ar.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],d=r[c];u!==0&&(ga.fromBufferAttribute(d,e),a?ar.addScaledVector(ga,u):ar.addScaledVector(ga.sub(t),u))}t.add(ar)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nr.copy(i.boundingSphere),nr.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(nr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(nr,Ll)===null||gi.origin.distanceToSquared(Ll)>(e.far-e.near)**2))&&(Pl.copy(r).invert(),gi.copy(e.ray).applyMatrix4(Pl),!(i.boundingBox!==null&&gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,A=w;S<A;S+=3){const T=o.getX(S),_=o.getX(S+1),b=o.getX(S+2);s=lr(this,p,e,i,l,u,d,T,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=lr(this,a,e,i,l,u,d,y,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,A=w;S<A;S+=3){const T=S,_=S+1,b=S+2;s=lr(this,p,e,i,l,u,d,T,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=m,w=m+1,S=m+2;s=lr(this,a,e,i,l,u,d,y,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Ed(n,e,t,i,s,r,a,o){let c;if(e.side===Kt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===yi,o),c===null)return null;or.copy(o),or.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(or);return l<t.near||l>t.far?null:{distance:l,point:or.clone(),object:n}}function lr(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,ir),n.getVertexPosition(c,sr),n.getVertexPosition(l,rr);const u=Ed(n,e,t,i,ir,sr,rr,Il);if(u){const d=new z;pn.getBarycoord(Il,ir,sr,rr,d),s&&(u.uv=pn.getInterpolatedAttribute(s,o,c,l,d,new Je)),r&&(u.uv1=pn.getInterpolatedAttribute(r,o,c,l,d,new Je)),a&&(u.normal=pn.getInterpolatedAttribute(a,o,c,l,d,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new z,materialIndex:0};pn.getNormal(ir,sr,rr,h.normal),u.face=h,u.barycoord=d}return u}class lh extends Ut{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Nt,u=Nt,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dl extends Xt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bi=new je,Nl=new je,cr=[],Ul=new Ai,Td=new je,hs=new bt,us=new ns;class _a extends bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Td)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bi),Ul.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Ul)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bi),us.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(i),e.ray.intersectsSphere(us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),Nl.multiplyMatrices(i,Bi),hs.matrixWorld=Nl,hs.raycast(e,cr);for(let a=0,o=cr.length;a<o;a++){const c=cr[a];c.instanceId=r,c.object=this,t.push(c)}cr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new lh(new Float32Array(s*this.count),s,this.count,Po,mn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _i=new ns,Ad=new Je(.5,.5),hr=new z;class As{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_n,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],w=r[13],S=r[14],A=r[15];if(s[0].setComponents(l-a,f-u,p-g,A-y).normalize(),s[1].setComponents(l+a,f+u,p+g,A+y).normalize(),s[2].setComponents(l+o,f+d,p+x,A+w).normalize(),s[3].setComponents(l-o,f-d,p-x,A-w).normalize(),i)s[4].setComponents(c,h,m,S).normalize(),s[5].setComponents(l-c,f-h,p-m,A-S).normalize();else if(s[4].setComponents(l-c,f-h,p-m,A-S).normalize(),t===_n)s[5].setComponents(l+c,f+h,p+m,A+S).normalize();else if(t===Ts)s[5].setComponents(c,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);const t=Ad.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(hr.x=s.normal.x>0?e.max.x:e.min.x,hr.y=s.normal.y>0?e.max.y:e.min.y,hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Fl=new je;class ko{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Fl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new As),i[s].setFromProjectionMatrix(Fl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new As),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new ko().copy(this)}}class ch extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ol=new je,uo=new oh,ur=new ns,dr=new z;class Rd extends Lt{constructor(e=new Ht,t=new ch){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere),ur.applyMatrix4(s),ur.radius+=r,e.ray.intersectsSphere(ur)===!1)return;Ol.copy(s).invert(),uo.copy(e.ray).applyMatrix4(Ol);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,x=f;g<x;g++){const m=l.getX(g);dr.fromBufferAttribute(d,m),kl(dr,m,c,s,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,x=f;g<x;g++)dr.fromBufferAttribute(d,g),kl(dr,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function kl(n,e,t,i,s,r,a){const o=uo.distanceSqToPoint(n);if(o<t){const c=new z;uo.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class hh extends Ut{constructor(e=[],t=Zi,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fs extends Ut{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ji extends Ut{constructor(e,t,i=An,s,r,a,o=Nt,c=Nt,l,u=li,d=1){if(u!==li&&u!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class uh extends Ji{constructor(e,t=An,i=Zi,s,r,a=Nt,o=Nt,c,l=li){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class dh extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qn extends Ht{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function g(x,m,p,y,w,S,A,T,_,b,L){const R=S/_,N=A/b,U=S/2,W=A/2,C=T/2,Y=_+1,Z=b+1;let q=0,F=0;const D=new z;for(let B=0;B<Z;B++){const X=B*N-W;for(let te=0;te<Y;te++){const re=te*R-U;D[x]=re*y,D[m]=X*w,D[p]=C,l.push(D.x,D.y,D.z),D[x]=0,D[m]=0,D[p]=T>0?1:-1,u.push(D.x,D.y,D.z),d.push(te/_),d.push(1-B/b),q+=1}}for(let B=0;B<b;B++)for(let X=0;X<_;X++){const te=h+X+Y*B,re=h+X+Y*(B+1),k=h+(X+1)+Y*(B+1),ne=h+(X+1)+Y*B;c.push(te,re,ne),c.push(re,k,ne),F+=6}o.addGroup(f,F,L),f+=F,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ur extends Ht{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let g=0;const x=[],m=i/2;let p=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(f,2));function y(){const S=new z,A=new z;let T=0;const _=(t-e)/i;for(let b=0;b<=r;b++){const L=[],R=b/r,N=R*(t-e)+e;for(let U=0;U<=s;U++){const W=U/s,C=W*c+o,Y=Math.sin(C),Z=Math.cos(C);A.x=N*Y,A.y=-R*i+m,A.z=N*Z,d.push(A.x,A.y,A.z),S.set(Y,_,Z).normalize(),h.push(S.x,S.y,S.z),f.push(W,1-R),L.push(g++)}x.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){const R=x[L][b],N=x[L+1][b],U=x[L+1][b+1],W=x[L][b+1];(e>0||L!==0)&&(u.push(R,N,W),T+=3),(t>0||L!==r-1)&&(u.push(N,U,W),T+=3)}l.addGroup(p,T,0),p+=T}function w(S){const A=g,T=new Je,_=new z;let b=0;const L=S===!0?e:t,R=S===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),g++;const N=g;for(let U=0;U<=s;U++){const C=U/s*c+o,Y=Math.cos(C),Z=Math.sin(C);_.x=L*Z,_.y=m*R,_.z=L*Y,d.push(_.x,_.y,_.z),h.push(0,R,0),T.x=Y*.5+.5,T.y=Z*.5*R+.5,f.push(T.x,T.y),g++}for(let U=0;U<s;U++){const W=A+U,C=N+U;S===!0?u.push(C,C+1,W):u.push(C+1,C,W),b+=3}l.addGroup(p,b,S===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}function Cd(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=fh(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Nd(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let u=o,d=c;for(let h=t;h<s;h+=t){const f=n[h],g=n[h+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>d&&(d=g)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return Rs(r,a,t,o,c,l,0),a}function fh(n,e,t,i,s){let r;if(s===Xd(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Bl(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Bl(a/i|0,n[a],n[a+1],r);return r&&Qi(r,r.next)&&(Ps(r),r=r.next),r}function Ei(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Qi(t,t.next)||mt(t.prev,t,t.next)===0)){if(Ps(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Rs(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Bd(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Ld(n,i,s,r):Pd(n)){e.push(c.i,n.i,l.i),Ps(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Id(Ei(n),e),Rs(n,e,t,i,s,r,2)):a===2&&Dd(n,e,t,i,s,r):Rs(Ei(n),e,t,i,s,r,1);break}}}function Pd(n){const e=n.prev,t=n,i=n.next;if(mt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&_s(s,o,r,c,a,l,g.x,g.y)&&mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ld(n,e,t,i){const s=n.prev,r=n,a=n.next;if(mt(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),g=Math.min(u,d,h),x=Math.max(o,c,l),m=Math.max(u,d,h),p=fo(f,g,e,t,i),y=fo(x,m,e,t,i);let w=n.prevZ,S=n.nextZ;for(;w&&w.z>=p&&S&&S.z<=y;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&_s(o,u,c,d,l,h,w.x,w.y)&&mt(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&_s(o,u,c,d,l,h,S.x,S.y)&&mt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&_s(o,u,c,d,l,h,w.x,w.y)&&mt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&_s(o,u,c,d,l,h,S.x,S.y)&&mt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Id(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Qi(i,s)&&mh(i,t,t.next,s)&&Cs(i,s)&&Cs(s,i)&&(e.push(i.i,t.i,s.i),Ps(t),Ps(t.next),t=n=s),t=t.next}while(t!==n);return Ei(t)}function Dd(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hd(a,o)){let c=gh(a,o);a=Ei(a,a.next),c=Ei(c,c.next),Rs(a,e,t,i,s,r,0),Rs(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Nd(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=fh(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Gd(l))}s.sort(Ud);for(let r=0;r<s.length;r++)t=Fd(s[r],t);return t}function Ud(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Fd(n,e){const t=Od(n,e);if(!t)return e;const i=gh(t,n);return Ei(i,i.next),Ei(t,t.next)}function Od(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(Qi(n,t))return t;do{if(Qi(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&ph(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const d=Math.abs(s-t.y)/(i-t.x);Cs(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&kd(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function kd(n,e){return mt(n.prev,n,e.prev)<0&&mt(e.next,n,n.next)<0}function Bd(n,e,t,i){let s=n;do s.z===0&&(s.z=fo(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zd(s)}function zd(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function fo(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Gd(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ph(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function _s(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&ph(n,e,t,i,s,r,a,o)}function Hd(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Vd(n,e)&&(Cs(n,e)&&Cs(e,n)&&Wd(n,e)&&(mt(n.prev,n,e.prev)||mt(n,e.prev,e))||Qi(n,e)&&mt(n.prev,n,n.next)>0&&mt(e.prev,e,e.next)>0)}function mt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Qi(n,e){return n.x===e.x&&n.y===e.y}function mh(n,e,t,i){const s=pr(mt(n,e,t)),r=pr(mt(n,e,i)),a=pr(mt(t,i,n)),o=pr(mt(t,i,e));return!!(s!==r&&a!==o||s===0&&fr(n,t,e)||r===0&&fr(n,i,e)||a===0&&fr(t,n,i)||o===0&&fr(t,e,i))}function fr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function pr(n){return n>0?1:n<0?-1:0}function Vd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&mh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Cs(n,e){return mt(n.prev,n,n.next)<0?mt(n,e,n.next)>=0&&mt(n,n.prev,e)>=0:mt(n,e,n.prev)<0||mt(n,n.next,e)<0}function Wd(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function gh(n,e){const t=po(n.i,n.x,n.y),i=po(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Bl(n,e,t,i){const s=po(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ps(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function po(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xd(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class qd{static triangulate(e,t,i=2){return Cd(e,t,i)}}class Bo{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Bo.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];zl(e),Gl(i,e);let a=e.length;t.forEach(zl);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Gl(i,t[c]);const o=qd.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function zl(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Gl(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ai extends Ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const y=p*h-a;for(let w=0;w<l;w++){const S=w*d-r;g.push(S,-y,0),x.push(0,0,1),m.push(w/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const w=y+l*p,S=y+l*(p+1),A=y+1+l*(p+1),T=y+1+l*p;f.push(w,S,T),f.push(S,A,T)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.width,e.height,e.widthSegments,e.heightSegments)}}class zo extends Ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new z,h=new z,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const y=[],w=p/i,S=a+w*o,A=e*Math.cos(S),T=Math.sqrt(e*e-A*A);let _=0;p===0&&a===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const L=b/t,R=s+L*r;d.x=-T*Math.cos(R),d.y=A,d.z=T*Math.sin(R),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(L+_,1-w),y.push(l++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const w=u[p][y+1],S=u[p][y],A=u[p+1][y],T=u[p+1][y+1];(p!==0||a>0)&&f.push(w,S,T),(p!==i-1||c<Math.PI)&&f.push(S,A,T)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Go extends Ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],l=[],u=[],d=[],h=new z,f=new z,g=new z;for(let x=0;x<=i;x++){const m=a+x/i*o;for(let p=0;p<=s;p++){const y=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){const p=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,S=(s+1)*x+m;c.push(p,y,S),c.push(y,w,S)}this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ji(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Hl(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Hl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Wt(n){const e={};for(let t=0;t<n.length;t++){const i=ji(n[t]);for(const s in i)e[s]=i[s]}return e}function Hl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Yd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _h(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Kd={clone:ji,merge:Wt};var Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Jd extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Yi extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ys extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Eo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qd extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jd extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ho extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ef extends Ho{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const xa=new je,Vl=new z,Wl=new z;class xh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vl),Wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const mr=new z,gr=new Xn,Sn=new z;class vh extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mr,gr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,Sn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(mr,gr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,Sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ei=new z,Xl=new Je,ql=new Je;class ln extends vh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,Xl,ql),t.subVectors(ql,Xl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class tf extends xh{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class Mh extends Ho{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Sh extends vh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class nf extends xh{constructor(){super(new Sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sf extends Ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new nf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const zi=-90,Gi=1;class mo extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(zi,Gi,e,t);s.layers=this.layers,this.add(s);const r=new ln(zi,Gi,e,t);r.layers=this.layers,this.add(r);const a=new ln(zi,Gi,e,t);a.layers=this.layers,this.add(a);const o=new ln(zi,Gi,e,t);o.layers=this.layers,this.add(o);const c=new ln(zi,Gi,e,t);c.layers=this.layers,this.add(c);const l=new ln(zi,Gi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===_n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ts)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class rf extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Yl(n,e,t,i){const s=af(i);switch(t){case Jc:return n*e;case Po:return n*e/s.components*s.byteLength;case Lo:return n*e/s.components*s.byteLength;case wi:return n*e*2/s.components*s.byteLength;case Io:return n*e*2/s.components*s.byteLength;case Qc:return n*e*3/s.components*s.byteLength;case gn:return n*e*4/s.components*s.byteLength;case Do:return n*e*4/s.components*s.byteLength;case Sr:case yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case br:case wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ua:case Oa:return Math.max(n,16)*Math.max(e,8)/4;case Na:case Fa:return Math.max(n,8)*Math.max(e,8)/2;case ka:case Ba:case Ga:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case za:case Rr:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Za:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case $a:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case eo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case to:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case no:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case io:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case so:case ro:case ao:return Math.ceil(n/4)*Math.ceil(e/4)*16;case oo:case lo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cr:case co:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function af(n){switch(n){case tn:case Yc:return{byteLength:1,components:1};case Es:case Kc:case Rn:return{byteLength:2,components:1};case Ro:case Co:return{byteLength:2,components:4};case An:case Ao:case mn:return{byteLength:4,components:1};case Zc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wo}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yh(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function of(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const x=d[f];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cf=`#ifdef USE_ALPHAHASH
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
#endif`,hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pf=`#ifdef USE_AOMAP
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
#endif`,mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gf=`#ifdef USE_BATCHING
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
#endif`,_f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sf=`#ifdef USE_IRIDESCENCE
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
#endif`,yf=`#ifdef USE_BUMPMAP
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lf=`#define PI 3.141592653589793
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
} // validated`,If=`vec3 transformedNormal = objectNormal;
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
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kf=`#ifdef USE_GRADIENTMAP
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
}`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jf=`#ifdef USE_ENVMAP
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
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`uniform sampler2D dfgLUT;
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
}`,ap=`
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_p=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sp=`#if defined( USE_MORPHCOLORS )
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
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pp=`#ifdef USE_NORMALMAP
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
#endif`,Lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qp=`float getShadowMask() {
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
}`,Yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,Zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform float backgroundBlurriness;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,bm=`#define LAMBERT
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
}`,wm=`#define LAMBERT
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define NORMAL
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
}`,Cm=`#define PHONG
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
}`,Pm=`#define PHONG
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
}`,Lm=`#define STANDARD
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
}`,Im=`#define STANDARD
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
}`,Dm=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Um=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,km=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:lf,alphahash_pars_fragment:cf,alphamap_fragment:hf,alphamap_pars_fragment:uf,alphatest_fragment:df,alphatest_pars_fragment:ff,aomap_fragment:pf,aomap_pars_fragment:mf,batching_pars_vertex:gf,batching_vertex:_f,begin_vertex:xf,beginnormal_vertex:vf,bsdfs:Mf,iridescence_fragment:Sf,bumpmap_pars_fragment:yf,clipping_planes_fragment:bf,clipping_planes_pars_fragment:wf,clipping_planes_pars_vertex:Ef,clipping_planes_vertex:Tf,color_fragment:Af,color_pars_fragment:Rf,color_pars_vertex:Cf,color_vertex:Pf,common:Lf,defaultnormal_vertex:If,displacementmap_pars_vertex:Df,displacementmap_vertex:Nf,emissivemap_fragment:Uf,emissivemap_pars_fragment:Ff,colorspace_fragment:Of,colorspace_pars_fragment:kf,envmap_fragment:Bf,envmap_common_pars_fragment:zf,envmap_pars_fragment:Gf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:jf,envmap_vertex:Vf,fog_vertex:Wf,fog_pars_vertex:Xf,fog_fragment:qf,fog_pars_fragment:Yf,gradientmap_pars_fragment:Kf,lightmap_pars_fragment:Zf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Jf,lights_pars_begin:Qf,lights_toon_fragment:ep,lights_toon_pars_fragment:tp,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:ap,lights_fragment_maps:op,lights_fragment_end:lp,lightprobes_pars_fragment:cp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:fp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:_p,metalnessmap_fragment:xp,metalnessmap_pars_fragment:vp,morphinstance_vertex:Mp,morphcolor_vertex:Sp,morphnormal_vertex:yp,morphtarget_pars_vertex:bp,morphtarget_vertex:wp,normal_fragment_begin:Ep,normal_fragment_maps:Tp,normal_pars_fragment:Ap,normal_pars_vertex:Rp,normal_vertex:Cp,normalmap_pars_fragment:Pp,clearcoat_normal_fragment_begin:Lp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Np,opaque_fragment:Up,packing:Fp,premultiplied_alpha_fragment:Op,project_vertex:kp,dithering_fragment:Bp,dithering_pars_fragment:zp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:qp,skinbase_vertex:Yp,skinning_pars_vertex:Kp,skinning_vertex:Zp,skinnormal_vertex:$p,specularmap_fragment:Jp,specularmap_pars_fragment:Qp,tonemapping_fragment:jp,tonemapping_pars_fragment:em,transmission_fragment:tm,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:am,background_vert:om,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:um,cube_frag:dm,depth_vert:fm,depth_frag:pm,distance_vert:mm,distance_frag:gm,equirect_vert:_m,equirect_frag:xm,linedashed_vert:vm,linedashed_frag:Mm,meshbasic_vert:Sm,meshbasic_frag:ym,meshlambert_vert:bm,meshlambert_frag:wm,meshmatcap_vert:Em,meshmatcap_frag:Tm,meshnormal_vert:Am,meshnormal_frag:Rm,meshphong_vert:Cm,meshphong_frag:Pm,meshphysical_vert:Lm,meshphysical_frag:Im,meshtoon_vert:Dm,meshtoon_frag:Nm,points_vert:Um,points_frag:Fm,shadow_vert:Om,shadow_frag:km,sprite_vert:Bm,sprite_frag:zm},Me={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},bn={basic:{uniforms:Wt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Wt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Wt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Wt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Wt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ke(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Wt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Wt([Me.points,Me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Wt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Wt([Me.common,Me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Wt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Wt([Me.sprite,Me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Wt([Me.common,Me.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Wt([Me.lights,Me.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};bn.physical={uniforms:Wt([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const _r={r:0,b:0,g:0},Gm=new je,bh=new He;bh.set(-1,0,0,0,1,0,0,0,1);function Hm(n,e,t,i,s,r){const a=new ke(0);let o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){const S=y.backgroundBlurriness>0;w=e.get(w,S)}return w}function g(y){let w=!1;const S=f(y);S===null?m(a,o):S&&S.isColor&&(m(S,1),w=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,w){const S=f(w);S&&S.isCubeTexture?(l===void 0&&(l=new bt(new qn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:ji(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bh),l.material.toneMapped=Ze.getTransfer(S.colorSpace)!==at,(u!==S||d!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new bt(new ai(2,2),new ci({name:"BackgroundMaterial",uniforms:ji(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(S.colorSpace)!==at,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,w){y.getRGB(_r,_h(n)),t.buffers.color.setClear(_r.r,_r.g,_r.b,w,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:x,dispose:p}}function Vm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(N,U,W,C,Y){let Z=!1;const q=d(N,C,W,U);r!==q&&(r=q,l(r.object)),Z=f(N,C,W,Y),Z&&g(N,C,W,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(N,U,W,C),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function d(N,U,W,C){const Y=C.wireframe===!0;let Z=i[U.id];Z===void 0&&(Z={},i[U.id]=Z);const q=N.isInstancedMesh===!0?N.id:0;let F=Z[q];F===void 0&&(F={},Z[q]=F);let D=F[W.id];D===void 0&&(D={},F[W.id]=D);let B=D[Y];return B===void 0&&(B=h(c()),D[Y]=B),B}function h(N){const U=[],W=[],C=[];for(let Y=0;Y<t;Y++)U[Y]=0,W[Y]=0,C[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:C,object:N,attributes:{},index:null}}function f(N,U,W,C){const Y=r.attributes,Z=U.attributes;let q=0;const F=W.getAttributes();for(const D in F)if(F[D].location>=0){const X=Y[D];let te=Z[D];if(te===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(te=N.instanceColor)),X===void 0||X.attribute!==te||te&&X.data!==te.data)return!0;q++}return r.attributesNum!==q||r.index!==C}function g(N,U,W,C){const Y={},Z=U.attributes;let q=0;const F=W.getAttributes();for(const D in F)if(F[D].location>=0){let X=Z[D];X===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(X=N.instanceColor));const te={};te.attribute=X,X&&X.data&&(te.data=X.data),Y[D]=te,q++}r.attributes=Y,r.attributesNum=q,r.index=C}function x(){const N=r.newAttributes;for(let U=0,W=N.length;U<W;U++)N[U]=0}function m(N){p(N,0)}function p(N,U){const W=r.newAttributes,C=r.enabledAttributes,Y=r.attributeDivisors;W[N]=1,C[N]===0&&(n.enableVertexAttribArray(N),C[N]=1),Y[N]!==U&&(n.vertexAttribDivisor(N,U),Y[N]=U)}function y(){const N=r.newAttributes,U=r.enabledAttributes;for(let W=0,C=U.length;W<C;W++)U[W]!==N[W]&&(n.disableVertexAttribArray(W),U[W]=0)}function w(N,U,W,C,Y,Z,q){q===!0?n.vertexAttribIPointer(N,U,W,Y,Z):n.vertexAttribPointer(N,U,W,C,Y,Z)}function S(N,U,W,C){x();const Y=C.attributes,Z=W.getAttributes(),q=U.defaultAttributeValues;for(const F in Z){const D=Z[F];if(D.location>=0){let B=Y[F];if(B===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(B=N.instanceColor)),B!==void 0){const X=B.normalized,te=B.itemSize,re=e.get(B);if(re===void 0)continue;const k=re.buffer,ne=re.type,ie=re.bytesPerElement,le=ne===n.INT||ne===n.UNSIGNED_INT||B.gpuType===Ao;if(B.isInterleavedBufferAttribute){const se=B.data,Se=se.isInterleavedBuffer===!0?se.stride:se.itemSize,qe=B.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let xe=0;xe<D.locationSize;xe++)p(D.location+xe,se.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let xe=0;xe<D.locationSize;xe++)m(D.location+xe);n.bindBuffer(n.ARRAY_BUFFER,k);for(let xe=0;xe<D.locationSize;xe++)w(D.location+xe,te/D.locationSize,ne,X,Se*ie,(qe+te/D.locationSize*xe)*ie,le)}else{if(B.isInstancedBufferAttribute){for(let se=0;se<D.locationSize;se++)p(D.location+se,B.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let se=0;se<D.locationSize;se++)m(D.location+se);n.bindBuffer(n.ARRAY_BUFFER,k);for(let se=0;se<D.locationSize;se++)w(D.location+se,te/D.locationSize,ne,X,te*ie,te/D.locationSize*se*ie,le)}}else if(q!==void 0){const X=q[F];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(D.location,X);break;case 3:n.vertexAttrib3fv(D.location,X);break;case 4:n.vertexAttrib4fv(D.location,X);break;default:n.vertexAttrib1fv(D.location,X)}}}}y()}function A(){L();for(const N in i){const U=i[N];for(const W in U){const C=U[W];for(const Y in C){const Z=C[Y];for(const q in Z)u(Z[q].object),delete Z[q];delete C[Y]}}delete i[N]}}function T(N){if(i[N.id]===void 0)return;const U=i[N.id];for(const W in U){const C=U[W];for(const Y in C){const Z=C[Y];for(const q in Z)u(Z[q].object),delete Z[q];delete C[Y]}}delete i[N.id]}function _(N){for(const U in i){const W=i[U];for(const C in W){const Y=W[C];if(Y[N.id]===void 0)continue;const Z=Y[N.id];for(const q in Z)u(Z[q].object),delete Z[q];delete Y[N.id]}}}function b(N){for(const U in i){const W=i[U],C=N.isInstancedMesh===!0?N.id:0,Y=W[C];if(Y!==void 0){for(const Z in Y){const q=Y[Z];for(const F in q)u(q[F].object),delete q[F];delete Y[Z]}delete W[C],Object.keys(W).length===0&&delete i[U]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Wm(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==gn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==tn&&_!==mn&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Oe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:T}}function qm(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new ni,o=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const y=r?0:i,w=y*4;let S=p.clippingState||null;c.value=S,S=u(g,h,w,f);for(let A=0;A!==w;++A)S[A]=t[A];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=f+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,S=f;w!==x;++w,S+=4)a.copy(d[w]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class Vo extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new hh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:ji(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Xi});r.uniforms.tEquirect.value=t;const a=new bt(s,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Yt),new mo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Kl=256,Ym=3,Km=20,wh=256,Eh=16,Zm=3,$m=new z,Jm=new ke;class Fr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new bt(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=$m}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Jm));const m=new mo(i,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kl,nd(e))}_fromTexture(e,t){e.mapping===Zi||e.mapping===ws?this._setSize(e.image.length===0?Kl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Zl(e,!1,!1),i=Math.log2(e)-Ym;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Zi||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$l()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qm(),this._integrationMaterial=jm());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Eh);for(let a=0;a<=i;a++){const o=Fr.lodToRoughness(a,i);if(a>i-Zm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(wh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=eg());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Zl(n,e,t){return new Vo(n,{minFilter:Gn,generateMipmaps:e,type:Rn,colorSpace:Lr,depthBuffer:t})}function Os(n,e,t){return new ci({name:n,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:Kt,blending:Xi,depthTest:!1,depthWrite:!1})}function Qm(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wh}u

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
	`)}function jm(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eh}},`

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
	`)}function eg(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Km}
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
	`)}function $l(){return Os("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jl(){return Os("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===Xr||f===qr)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const x=new Vo(g.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,g=f===Xr||f===qr,x=f===Zi||f===ws;if(g||x){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Fr(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const y=h.image;return g&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new Fr(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Xr?h.mapping=Zi:f===qr&&(h.mapping=ws),h}function c(h){let f=0;const g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function l(h){const f=h.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function ng(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Er("WebGLRenderer: "+i+" extension not supported."),s}}}function ig(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const m in x)e.update(x[m],n.ARRAY_BUFFER)}function d(g){const x=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const y=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?ah:rh,S=new w(Math.ceil(y/3)*6,1),A=S.array;if(x!==null){const _=x.array;p=x.version;for(let b=0,L=0;b<y;b+=3){const R=_[b+0],N=_[b+1],U=_[b+2];A[L++]=R,A[L++]=N,A[L++]=N,A[L++]=U,A[L++]=U,A[L++]=R}}else{p=m.version;for(let _=0,b=0;_<y;_+=3){const L=_+0,R=_+1,N=_+2;A[b++]=L,A[b++]=R,A[b++]=R,A[b++]=N,A[b++]=N,A[b++]=L}}S.version=p;const T=r.get(g);T&&e.remove(T),r.set(g,S)}function h(g){const x=r.get(g);if(x){const m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(const g in s){const x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function sg(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function l(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function rg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ag(n,e,t){const i=new WeakMap,s=new gt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let L=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let w=0;f===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let S=o.attributes.position.count*w,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const T=new Float32Array(S*A*4*d),_=new Fo(T,S,A,d);_.type=mn,_.needsUpdate=!0;const b=w*4;for(let R=0;R<d;R++){const N=m[R],U=p[R],W=y[R],C=S*A*4*R;for(let Y=0;Y<N.count;Y++){const Z=Y*b;f===!0&&(s.fromBufferAttribute(N,Y),T[C+Z+0]=s.x,T[C+Z+1]=s.y,T[C+Z+2]=s.z,T[C+Z+3]=0),g===!0&&(s.fromBufferAttribute(U,Y),T[C+Z+4]=s.x,T[C+Z+5]=s.y,T[C+Z+6]=s.z,T[C+Z+7]=0),x===!0&&(s.fromBufferAttribute(W,Y),T[C+Z+8]=s.x,T[C+Z+9]=s.y,T[C+Z+10]=s.z,T[C+Z+11]=W.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new Je(S,A)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function og(n,e,t,i,s){let r=new WeakMap;function a(l){const u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const lg={[zc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[Xc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function cg(n,e,t,i,s,r){const a=new Tn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new Ht;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));const d=new Jd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new bt(u,d),f=new Sh(-1,1,1,-1,0,1);let g=null,x=null,m=!1,p,y=null,w=[],S=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),c!==null&&c.setSize(A,T);for(let _=0;_<w.length;_++){const b=w[_];b.setSize&&b.setSize(A,T)}},this.setEffects=function(A){w=A,S=w.length>0&&w[0].isRenderPass===!0;const T=a.width,_=a.height;w.length>0&&o===null&&(o=new Tn(T,_,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(T,_,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&w.some(L=>L.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new Ji(T,_),r===!0&&(l.format=ri,l.type=$i)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let L=0;L<w.length;L++){const R=w[L];R.setSize&&R.setSize(T,_),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(A,T){if(m||A.toneMapping===Hn&&w.length===0)return!1;if(y=T,T!==null){const _=T.width,b=T.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return S===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Hn,!0},this.hasRenderPass=function(){return S},this.end=function(A,T){A.toneMapping=p,m=!0;let _=a,b=o;for(let L=0;L<w.length;L++){const R=w[L];R.enabled!==!1&&(R.render(A,b,_,T),R.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(g!==A.outputColorSpace||x!==A.toneMapping){g=A.outputColorSpace,x=A.toneMapping,d.defines={},Ze.getTransfer(g)===at&&(d.defines.SRGB_TRANSFER="");const L=lg[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(h,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const Th=new Ut,Ah=new Ji(1,1),Rh=new uh(1),Ch=new Fo,Ph=new hd,Lh=new hh,Ql=[],jl=[],ec=new Float32Array(16),tc=new Float32Array(9),nc=new Float32Array(4);function is(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Ql[s];if(r===void 0&&(r=new Float32Array(s),Ql[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Et(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Br(n,e){let t=jl[e];t===void 0&&(t=new Int32Array(e),jl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),Et(t,e)}}function dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),Et(t,e)}}function fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),Et(t,e)}}function pg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,i))return;nc.set(i),n.uniformMatrix2fv(this.addr,!1,nc),Et(t,i)}}function mg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,i))return;tc.set(i),n.uniformMatrix3fv(this.addr,!1,tc),Et(t,i)}}function gg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,i))return;ec.set(i),n.uniformMatrix4fv(this.addr,!1,ec),Et(t,i)}}function _g(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),Et(t,e)}}function vg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),Et(t,e)}}function Mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),Et(t,e)}}function Sg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),Et(t,e)}}function bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),Et(t,e)}}function wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),Et(t,e)}}function zr(n){return n.version===0&&(n.compareFunction=th,n.needsUpdate=!0),n}function Eg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=zr(Ah):r=Th,t.setTexture2D(e||r,s)}function Tg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ph,s)}function Ag(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zr(Rh):r=Lh,t.setTextureCube(e||r,s)}function Rg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ch,s)}function Cg(n){switch(n){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return xg;case 35668:case 35672:return vg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return yg;case 36295:return bg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(n,e){n.uniform1fv(this.addr,e)}function Lg(n,e){const t=is(e,this.size,2);n.uniform2fv(this.addr,t)}function Ig(n,e){const t=is(e,this.size,3);n.uniform3fv(this.addr,t)}function Dg(n,e){const t=is(e,this.size,4);n.uniform4fv(this.addr,t)}function Ng(n,e){const t=is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ug(n,e){const t=is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fg(n,e){const t=is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Og(n,e){n.uniform1iv(this.addr,e)}function kg(n,e){n.uniform2iv(this.addr,e)}function Bg(n,e){n.uniform3iv(this.addr,e)}function zg(n,e){n.uniform4iv(this.addr,e)}function Gg(n,e){n.uniform1uiv(this.addr,e)}function Hg(n,e){n.uniform2uiv(this.addr,e)}function Vg(n,e){n.uniform3uiv(this.addr,e)}function Wg(n,e){n.uniform4uiv(this.addr,e)}function Xg(n,e,t){const i=this.cache,s=e.length,r=Br(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=zr(Ah):a=Th;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function qg(n,e,t){const i=this.cache,s=e.length,r=Br(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ph,r[a])}function Yg(n,e,t){const i=this.cache,s=e.length,r=Br(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zr(Rh):a=Lh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Kg(n,e,t){const i=this.cache,s=e.length,r=Br(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ch,r[a])}function Zg(n){switch(n){case 5126:return Pg;case 35664:return Lg;case 35665:return Ig;case 35666:return Dg;case 35674:return Ng;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return kg;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return Gg;case 36294:return Hg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Kg}}class $g{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}}class Jg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zg(t.type)}}class Qg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const va=/(\w+)(\])?(\[|\.)?/g;function ic(n,e){n.seq.push(e),n.map[e.id]=e}function jg(n,e,t){const i=n.name,s=i.length;for(va.lastIndex=0;;){const r=va.exec(i),a=va.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ic(t,l===void 0?new $g(o,n,e):new Jg(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Qg(o),ic(t,d)),t=d}}}class Tr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);jg(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function sc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const e0=37297;let t0=0;function n0(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const rc=new He;function i0(n){Ze._getMatrix(rc,Ze.workingColorSpace,n);const e=`mat3( ${rc.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case Ir:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ac(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+n0(n.getShaderSource(e),o)}else return r}function s0(n,e){const t=i0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const r0={[zc]:"Linear",[Gc]:"Reinhard",[Hc]:"Cineon",[To]:"ACESFilmic",[Wc]:"AgX",[Xc]:"Neutral",[Vc]:"Custom"};function a0(n,e){const t=r0[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xr=new z;function o0(){Ze.getLuminanceCoefficients(xr);const n=xr.x.toFixed(4),e=xr.y.toFixed(4),t=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function c0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function h0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xs(n){return n!==""}function oc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function go(n){return n.replace(u0,d0)}function d0(n,e){const t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return go(t)}const f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(n){return n.replace(f0,p0)}function p0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const m0={[Ms]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function g0(n){return m0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _0={[ws]:"ENVMAP_MODE_REFRACTION"};function x0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":_0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const v0={[Eo]:"ENVMAP_BLENDING_MULTIPLY",[Bu]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function M0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":v0[n.combine]||"ENVMAP_BLENDING_NONE"}function S0(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=g0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=x0(t),d=M0(t),h=l0(t),f=c0(r),g=s.createProgram();let x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xs).join(`
`),m.length>0&&(m+=`
`)):(x=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),m=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Hn?a0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,s0("linearToOutputTexel",t.outputColorSpace),o0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),a=go(a),a=oc(a,t),a=lc(a,t),o=go(o),o=oc(o,t),o=lc(o,t),a=cc(a),o=cc(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=p+x+a,w=p+m+o,S=sc(s,s.VERTEX_SHADER,y),A=sc(s,s.FRAGMENT_SHADER,w);s.attachShader(g,S),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(S)||"",W=s.getShaderInfoLog(A)||"",C=N.trim(),Y=U.trim(),Z=W.trim();let q=!0,F=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,A);else{const D=ac(s,S,"vertex"),B=ac(s,A,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+D+`
`+B)}else C!==""?Oe("WebGLProgram: Program Info Log:",C):(Y===""||Z==="")&&(F=!1);F&&(R.diagnostics={runnable:q,programLog:C,vertexShader:{log:Y,prefix:x},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(S),s.deleteShader(A),_=new Tr(s,g),b=h0(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,e0)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}let y0=0;class b0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new w0(e),t.set(e,i)),i}}class w0{constructor(e){this.id=y0++,this.code=e,this.usedTimes=0}}function E0(n){return n===wi||n===Rr||n===Cr}function T0(n,e,t,i,s,r){const a=new ih,o=new b0,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,L,R,N,U){const W=R.fog,C=N.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=e.get(_.envMap||Y,Z),F=h[_.type];let D=i.precision;_.precision!==null&&(D=i.getMaxPrecision(_.precision),D!==_.precision&&Oe("WebGLProgram.getParameters:",_.precision,"not supported, using",D,"instead."));const B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,X=B!==void 0?B.length:0;let te=0;C.morphAttributes.position!==void 0&&(te=1),C.morphAttributes.normal!==void 0&&(te=2),C.morphAttributes.color!==void 0&&(te=3);let re,k,ne,ie;if(F){const ve=bn[F];re=ve.vertexShader,k=ve.fragmentShader}else{re=_.vertexShader,k=_.fragmentShader;const ve=o.getVertexShaderStage(_),rt=o.getFragmentShaderStage(_);o.update(_,ve,rt),ne=ve.id,ie=rt.id}const le=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),Se=N.isInstancedMesh===!0,qe=N.isBatchedMesh===!0,xe=!!_.map,Fe=!!_.matcap,Ne=!!q,Ce=Ne&&q.isPMREMTexture===!0,ft=!!_.aoMap,ht=!!_.lightMap,vt=!!_.bumpMap&&_.wireframe===!1,et=!!_.normalMap,Mn=!!_.displacementMap,Tt=!!_.emissiveMap,nn=!!_.metalnessMap,sn=!!_.roughnessMap,rn=_.anisotropy>0,O=_.clearcoat>0,an=_.diffuseRoughness>0,ut=_.dispersion>0,dt=_.retroreflectivity>0,_e=_.iridescence>0,Mt=_.sheen>0,Ue=_.transmission>0,Be=rn&&!!_.anisotropyMap,E=O&&!!_.clearcoatMap,v=O&&!!_.clearcoatNormalMap,H=O&&!!_.clearcoatRoughnessMap,ae=an&&!!_.diffuseRoughnessMap,ee=_e&&!!_.iridescenceMap,he=_e&&!!_.iridescenceThicknessMap,me=Mt&&!!_.sheenColorMap,J=Mt&&!!_.sheenRoughnessMap,Q=!!_.specularMap,de=!!_.specularColorMap,P=!!_.specularIntensityMap,j=Ue&&!!_.transmissionMap,$=Ue&&!!_.thicknessMap,fe=!!_.gradientMap,ce=!!_.alphaMap,ue=_.alphaTest>0,Le=!!_.alphaHash,We=!!_.extensions;let oe=Hn;_.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(oe=n.toneMapping);const De=Ce?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ve={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:k,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:ie,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:D,batching:qe,batchingColor:qe&&N._colorsTexture!==null,instancing:Se,instancingColor:Se&&N.instanceColor!==null,instancingMorph:Se&&N.morphTexture!==null,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:xe,matcap:Fe,envMap:Ne,envMapMode:Ne&&q.mapping,envMapPMREM:Ce,envMapMaxLod:Ce?De.length-1:null,envMapSize:Ce?De[0].width:null,aoMap:ft,lightMap:ht,bumpMap:vt,normalMap:et,displacementMap:Mn,emissiveMap:Tt,normalMapObjectSpace:et&&_.normalMapType===Vu,normalMapTangentSpace:et&&_.normalMapType===Pr,packedNormalMap:et&&_.normalMapType===Pr&&E0(_.normalMap.format),metalnessMap:nn,roughnessMap:sn,anisotropy:rn,anisotropyMap:Be,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:H,diffuseRoughness:an,diffuseRoughnessMap:ae,dispersion:ut,retroreflection:dt,iridescence:_e,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Mt,sheenColorMap:me,sheenRoughnessMap:J,specularMap:Q,specularColorMap:de,specularIntensityMap:P,transmission:Ue,transmissionMap:j,thicknessMap:$,gradientMap:fe,opaque:_.transparent===!1&&_.blending===Ss&&_.alphaToCoverage===!1,alphaMap:ce,alphaTest:ue,alphaHash:Le,combine:_.combine,mapUv:xe&&f(_.map.channel),aoMapUv:ft&&f(_.aoMap.channel),lightMapUv:ht&&f(_.lightMap.channel),bumpMapUv:vt&&f(_.bumpMap.channel),normalMapUv:et&&f(_.normalMap.channel),displacementMapUv:Mn&&f(_.displacementMap.channel),emissiveMapUv:Tt&&f(_.emissiveMap.channel),metalnessMapUv:nn&&f(_.metalnessMap.channel),roughnessMapUv:sn&&f(_.roughnessMap.channel),anisotropyMapUv:Be&&f(_.anisotropyMap.channel),clearcoatMapUv:E&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:de&&f(_.specularColorMap.channel),specularIntensityMapUv:P&&f(_.specularIntensityMap.channel),transmissionMapUv:j&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:ce&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(et||rn),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!C.attributes.uv&&(xe||ce),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:te,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:xe&&_.map.isVideoTexture===!0&&Ze.getTransfer(_.map.colorSpace)===at,decodeVideoTextureEmissive:Tt&&_.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(_.emissiveMap.colorSpace)===at,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fn,flipSided:_.side===Kt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)b.push(L),b.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){const b=h[_.type];let L;if(b){const R=bn[b];L=Kd.clone(R.uniforms)}else L=_.uniforms;return L}function w(_,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new S0(n,b,_,s),l.push(L),u.set(b,L)),L}function S(_){if(--_.usedTimes===0){const b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:T}}function A0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function R0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function uc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,x,m,p){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:p},n[e]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=g,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=p),e++,y}function c(h,f,g,x,m,p,y){y.reversedDepth===!0&&(m=-m);const w=o(h,f,g,x,m,p);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):t.push(w)}function l(h,f,g,x,m,p){const y=o(h,f,g,x,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,f){t.length>1&&t.sort(h||R0),i.length>1&&i.sort(f||uc),s.length>1&&s.sort(f||uc)}function d(){for(let h=e,f=n.length;h<f;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function C0(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new dc,n.set(i,[a])):s>=r.length?(a=new dc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function P0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new ke};break;case"SpotLight":t={position:new z,direction:new z,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function L0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let I0=0;function D0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function N0(n){const e=new P0,t=L0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);const s=new z,r=new je,a=new je;function o(l){let u=0,d=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,w=0,S=0,A=0,T=0,_=0,b=0,L=0,R=0;l.sort(D0);for(let U=0,W=l.length;U<W;U++){const C=l[U],Y=C.color,Z=C.intensity,q=C.distance;let F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===wi?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=Y.r*Z,d+=Y.g*Z,h+=Y.b*Z;else if(C.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(C.sh.coefficients[D],Z);R++}else if(C.isSunLight){const D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const B=C.shadow,X=t.get(C);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[g]=X,i.sunShadowMap[g]=F;const te=B.getViewportCount();for(let re=0;re<te;re++)i.sunShadowMatrix[x+re]=B.getMatrix(re),i.sunShadowCascade[x+re]=B._cascadeData[re];x+=te,g++}i.sun[f]=D,f++}else if(C.isDirectionalLight){const D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const B=C.shadow,X=t.get(C);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=C.shadow.matrix,A++}i.directional[m]=D,m++}else if(C.isSpotLight){const D=e.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(Y).multiplyScalar(Z),D.distance=q,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,i.spot[y]=D;const B=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,B.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[y]=B.matrix,C.castShadow){const X=t.get(C);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.spotShadow[y]=X,i.spotShadowMap[y]=F,_++}y++}else if(C.isRectAreaLight){const D=e.get(C);D.color.copy(Y).multiplyScalar(Z),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),i.rectArea[w]=D,w++}else if(C.isPointLight){const D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){const B=C.shadow,X=t.get(C);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,i.pointShadow[p]=X,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=C.shadow.matrix,T++}i.point[p]=D,p++}else if(C.isHemisphereLight){const D=e.get(C);D.skyColor.copy(C.color).multiplyScalar(Z),D.groundColor.copy(C.groundColor).multiplyScalar(Z),i.hemi[S]=D,S++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const N=i.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==y||N.rectAreaLength!==w||N.hemiLength!==S||N.numSunShadows!==g||N.numDirectionalShadows!==A||N.numPointShadows!==T||N.numSpotShadows!==_||N.numSpotMaps!==b||N.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=y,N.rectAreaLength=w,N.hemiLength=S,N.numSunShadows=g,N.numDirectionalShadows=A,N.numPointShadows=T,N.numSpotShadows=_,N.numSpotMaps=b,N.numLightProbes=R,i.version=I0++)}function c(l,u){let d=0,h=0,f=0,g=0,x=0,m=0;const p=u.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){const S=l[y];if(S.isSunLight){const A=i.sun[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),d++}else if(S.isDirectionalLight){const A=i.directional[h];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(S.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(S.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const A=i.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const A=i.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function fc(n){const e=new N0(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function U0(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new fc(n),e.set(s,[o])):r>=a.length?(o=new fc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const F0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O0=`uniform sampler2D shadow_pass;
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
}`,k0=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],B0=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],pc=new je,ds=new z,Ma=new z;function z0(n,e,t){let i=new As;const s=new Je,r=new Je,a=new gt,o=new Qd,c=new jd,l={},u=t.maxTextureSize,d={[yi]:Kt,[Kt]:yi,[fn]:fn},h=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:F0,fragmentShader:O0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ht;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new bt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ms;let p=this.type;this.render=function(T,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Mu&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ms);const L=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Xi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const W=p!==this.type;W&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(Y=>Y.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,Y=T.length;C<Y;C++){const Z=T[C],q=Z.shadow;if(q===void 0){Oe("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const F=q.getFrameExtents();s.multiply(F),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,q.mapSize.y=r.y));const D=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=D,q.map===null||W===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===gs){if(Z.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Tn(s.x,s.y,{format:wi,type:Rn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new Ji(s.x,s.y,mn),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=li,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Nt,q.map.depthTexture.magFilter=Nt}else Z.isPointLight?(q.map=new Vo(s.x),q.map.depthTexture=new uh(s.x,An)):(q.map=new Tn(s.x,s.y),q.map.depthTexture=new Ji(s.x,s.y,An)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=li,this.type===Ms?(q.map.depthTexture.compareFunction=D?eh:jc,q.map.depthTexture.minFilter=Yt,q.map.depthTexture.magFilter=Yt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Nt,q.map.depthTexture.magFilter=Nt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);const B=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,b);const X=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let te=0;te<B;te++){const re=q.getCamera(te);if(Z.isPointLight){const k=q.camera,ne=q.matrix,ie=Z.distance||k.far;ie!==k.far&&(k.far=ie,k.updateProjectionMatrix()),ds.setFromMatrixPosition(Z.matrixWorld),k.position.copy(ds),Ma.copy(k.position),Ma.add(k0[te]),k.up.copy(B0[te]),k.lookAt(Ma),k.updateMatrixWorld(),ne.makeTranslation(-ds.x,-ds.y,-ds.z),pc.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q._frustum.setFromProjectionMatrix(pc,k.coordinateSystem,k.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,te),n.clear();else{te===0&&(n.setRenderTarget(q.map),n.clear());const k=q.getViewport(te);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),U.viewport(a)}i=q.getFrustum(te),S(_,b,re,Z,X,this.type)}q.isPointLightShadow!==!0&&this.type===gs&&y(q,b),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,R,N)};function y(T,_){const b=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Tn(s.x,s.y,{format:wi,type:Rn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,b,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,b,f,x,null)}function w(T,_,b,L){let R=null;const N=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=R.uuid,W=_.uuid;let C=l[U];C===void 0&&(C={},l[U]=C);let Y=C[W];Y===void 0&&(Y=R.clone(),C[W]=Y,_.addEventListener("dispose",A)),R=Y}if(R.visible=_.visible,R.wireframe=_.wireframe,L===gs?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=n.properties.get(R);U.light=b}return R}function S(T,_,b,L,R,N){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===gs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const C=e.update(T),Y=T.material;if(Array.isArray(Y)){const Z=C.groups;for(let q=0,F=Z.length;q<F;q++){const D=Z[q],B=Y[D.materialIndex];if(B&&B.visible){const X=w(T,B,L,N);T.onBeforeShadow(n,T,_,b,C,X,D),n.renderBufferDirect(b,null,C,X,T,D),T.onAfterShadow(n,T,_,b,C,X,D)}}}else if(Y.visible){const Z=w(T,Y,L,N);T.onBeforeShadow(n,T,_,b,C,Z,null),n.renderBufferDirect(b,null,C,Z,T,null),T.onAfterShadow(n,T,_,b,C,Z,null)}}const W=T.children;for(let C=0,Y=W.length;C<Y;C++)S(W[C],_,b,L,R,N)}function A(T){T.target.removeEventListener("dispose",A);for(const b in l){const L=l[b],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function G0(n,e){function t(){let P=!1;const j=new gt;let $=null;const fe=new gt(0,0,0,0);return{setMask:function(ce){$!==ce&&!P&&(n.colorMask(ce,ce,ce,ce),$=ce)},setLocked:function(ce){P=ce},setClear:function(ce,ue,Le,We,oe){oe===!0&&(ce*=We,ue*=We,Le*=We),j.set(ce,ue,Le,We),fe.equals(j)===!1&&(n.clearColor(ce,ue,Le,We),fe.copy(j))},reset:function(){P=!1,$=null,fe.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,$=null,fe=null,ce=null;return{setReversed:function(ue){if(j!==ue){const Le=e.get("EXT_clip_control");ue?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),j=ue;const We=ce;ce=null,this.setClear(We)}},getReversed:function(){return j},setTest:function(ue){ue?se(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(ue){$!==ue&&!P&&(n.depthMask(ue),$=ue)},setFunc:function(ue){if(j&&(ue=ed[ue]),fe!==ue){switch(ue){case Ta:n.depthFunc(n.NEVER);break;case Aa:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case bs:n.depthFunc(n.LEQUAL);break;case Ca:n.depthFunc(n.EQUAL);break;case Pa:n.depthFunc(n.GEQUAL);break;case La:n.depthFunc(n.GREATER);break;case Ia:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=ue}},setLocked:function(ue){P=ue},setClear:function(ue){ce!==ue&&(ce=ue,j&&(ue=1-ue),n.clearDepth(ue))},reset:function(){P=!1,$=null,fe=null,ce=null,j=!1}}}function s(){let P=!1,j=null,$=null,fe=null,ce=null,ue=null,Le=null,We=null,oe=null;return{setTest:function(De){P||(De?se(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(De){j!==De&&!P&&(n.stencilMask(De),j=De)},setFunc:function(De,Ve,ve){($!==De||fe!==Ve||ce!==ve)&&(n.stencilFunc(De,Ve,ve),$=De,fe=Ve,ce=ve)},setOp:function(De,Ve,ve){(ue!==De||Le!==Ve||We!==ve)&&(n.stencilOp(De,Ve,ve),ue=De,Le=Ve,We=ve)},setLocked:function(De){P=De},setClear:function(De){oe!==De&&(n.clearStencil(De),oe=De)},reset:function(){P=!1,j=null,$=null,fe=null,ce=null,ue=null,Le=null,We=null,oe=null}}}const r=new t,a=new i,o=new s;let c={};const l=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,w=null,S=null,A=null,T=null,_=null,b=new ke(0,0,0),L=0,R=!1,N=null,U=null,W=null,C=null,Y=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,F=0;const D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(D)[1]),q=F>=1):D.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),q=F>=2);let B=null,X={};const te=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),k=new gt().fromArray(te),ne=new gt().fromArray(re);function ie(P,j,$,fe){const ce=new Uint8Array(4),ue=n.createTexture();n.bindTexture(P,ue),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<$;Le++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(j+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ue}const le={};le[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(bs),vt(!1),et(fl),se(n.CULL_FACE),ft(Xi);function se(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Se(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function qe(P,j){return h[P]!==j?(n.bindFramebuffer(P,j),h[P]=j,P===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=j),P===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=j),!0):!1}function xe(P,j){let $=g,fe=!1;if(P){$=f.get(j),$===void 0&&($=[],f.set(j,$));const ce=P.textures;if($.length!==ce.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Le=ce.length;ue<Le;ue++)$[ue]=n.COLOR_ATTACHMENT0+ue;$.length=ce.length,fe=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,fe=!0);fe&&n.drawBuffers($)}function Fe(P){return x!==P?(n.useProgram(P),x=P,!0):!1}const Ne={[Wi]:n.FUNC_ADD,[yu]:n.FUNC_SUBTRACT,[bu]:n.FUNC_REVERSE_SUBTRACT};Ne[wu]=n.MIN,Ne[Eu]=n.MAX;const Ce={[Tu]:n.ZERO,[Au]:n.ONE,[Ru]:n.SRC_COLOR,[kc]:n.SRC_ALPHA,[Nu]:n.SRC_ALPHA_SATURATE,[Iu]:n.DST_COLOR,[Pu]:n.DST_ALPHA,[Cu]:n.ONE_MINUS_SRC_COLOR,[Bc]:n.ONE_MINUS_SRC_ALPHA,[Du]:n.ONE_MINUS_DST_COLOR,[Lu]:n.ONE_MINUS_DST_ALPHA,[Uu]:n.CONSTANT_COLOR,[Fu]:n.ONE_MINUS_CONSTANT_COLOR,[Ou]:n.CONSTANT_ALPHA,[ku]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(P,j,$,fe,ce,ue,Le,We,oe,De){if(P===Xi){m===!0&&(Se(n.BLEND),m=!1);return}if(m===!1&&(se(n.BLEND),m=!0),P!==Su){if(P!==p||De!==R){if((y!==Wi||A!==Wi)&&(n.blendEquation(n.FUNC_ADD),y=Wi,A=Wi),De)switch(P){case Ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ea:n.blendFunc(n.ONE,n.ONE);break;case pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ml:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pl:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",P);break}w=null,S=null,T=null,_=null,b.set(0,0,0),L=0,p=P,R=De}return}ce=ce||j,ue=ue||$,Le=Le||fe,(j!==y||ce!==A)&&(n.blendEquationSeparate(Ne[j],Ne[ce]),y=j,A=ce),($!==w||fe!==S||ue!==T||Le!==_)&&(n.blendFuncSeparate(Ce[$],Ce[fe],Ce[ue],Ce[Le]),w=$,S=fe,T=ue,_=Le),(We.equals(b)===!1||oe!==L)&&(n.blendColor(We.r,We.g,We.b,oe),b.copy(We),L=oe),p=P,R=!1}function ht(P,j){P.side===fn?Se(n.CULL_FACE):se(n.CULL_FACE);let $=P.side===Kt;j&&($=!$),vt($),P.blending===Ss&&P.transparent===!1?ft(Xi):ft(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const fe=P.stencilWrite;o.setTest(fe),fe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Tt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(P){N!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),N=P)}function et(P){P!==xu?(se(n.CULL_FACE),P!==U&&(P===fl?n.cullFace(n.BACK):P===vu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),U=P}function Mn(P){P!==W&&(q&&n.lineWidth(P),W=P)}function Tt(P,j,$){P?(se(n.POLYGON_OFFSET_FILL),(C!==j||Y!==$)&&(C=j,Y=$,a.getReversed()&&(j=-j,$=-$),n.polygonOffset(j,$))):Se(n.POLYGON_OFFSET_FILL)}function nn(P){P?se(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function sn(P){P===void 0&&(P=n.TEXTURE0+Z-1),B!==P&&(n.activeTexture(P),B=P)}function rn(P,j,$){$===void 0&&(B===null?$=n.TEXTURE0+Z-1:$=B);let fe=X[$];fe===void 0&&(fe={type:void 0,texture:void 0},X[$]=fe),(fe.type!==P||fe.texture!==j)&&(B!==$&&(n.activeTexture($),B=$),n.bindTexture(P,j||le[P]),fe.type=P,fe.texture=j)}function O(){const P=X[B];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function an(){try{n.compressedTexImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function ut(){try{n.compressedTexImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function dt(){try{n.texSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function _e(){try{n.texSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function Mt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function Be(){try{n.texStorage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function E(){try{n.texStorage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function v(){try{n.texImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function H(){try{n.texImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function ae(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function ee(P,j){d[P]!==j&&(n.pixelStorei(P,j),d[P]=j)}function he(P){k.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),k.copy(P))}function me(P){ne.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ne.copy(P))}function J(P,j){let $=l.get(j);$===void 0&&($=new WeakMap,l.set(j,$));let fe=$.get(P);fe===void 0&&(fe=n.getUniformBlockIndex(j,P.name),n.uniformBlockBinding(j,fe,fe),$.set(P,fe))}function Q(P,j,$){const ce=l.get(j).get(P);c[ce]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,$),c[ce]=$)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},B=null,X={},h={},c={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,w=null,S=null,A=null,T=null,_=null,b=new ke(0,0,0),L=0,R=!1,N=null,U=null,W=null,C=null,Y=null,k.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Se,bindFramebuffer:qe,drawBuffers:xe,useProgram:Fe,setBlending:ft,setMaterial:ht,setFlipSided:vt,setCullFace:et,setLineWidth:Mn,setPolygonOffset:Tt,setScissorTest:nn,activeTexture:sn,bindTexture:rn,unbindTexture:O,compressedTexImage2D:an,compressedTexImage3D:ut,texImage2D:v,texImage3D:H,pixelStorei:ee,getParameter:ae,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Be,texStorage3D:E,texSubImage2D:dt,texSubImage3D:_e,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Ue,scissor:he,viewport:me,reset:de}}function H0(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap,d=new Set;let h;const f=new WeakMap,g=new Set,x=new FinalizationRegistry(E=>g.delete(E));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,v){return m?new OffscreenCanvas(E,v):Dr("canvas")}function y(E,v,H){let ae=1;const ee=Be(E);if((ee.width>H||ee.height>H)&&(ae=H/Math.max(ee.width,ee.height)),ae<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const he=Math.floor(ae*ee.width),me=Math.floor(ae*ee.height);h===void 0&&(h=p(he,me));const J=v?p(he,me):h;return J.width=he,J.height=me,J.getContext("2d").drawImage(E,0,0,he,me),Oe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+me+")."),J}else return"data"in E&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function w(E){return E.generateMipmaps}function S(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,v,H,ae,ee,he=!1){if(E!==null){if(n[E]!==void 0)return n[E];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let me;ae&&(me=e.get("EXT_texture_norm16"),me||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8),H===n.UNSIGNED_SHORT&&me&&(J=me.R16_EXT),H===n.SHORT&&me&&(J=me.R16_SNORM_EXT)),v===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),v===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8),H===n.UNSIGNED_SHORT&&me&&(J=me.RG16_EXT),H===n.SHORT&&me&&(J=me.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),v===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),v===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),v===n.RGB&&(H===n.UNSIGNED_SHORT&&me&&(J=me.RGB16_EXT),H===n.SHORT&&me&&(J=me.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),v===n.RGBA){const Q=he?Ir:Ze.getTransfer(ee);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=Q===at?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&me&&(J=me.RGBA16_EXT),H===n.SHORT&&me&&(J=me.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(E,v){let H;return E?v===null||v===An||v===$i?H=n.DEPTH24_STENCIL8:v===mn?H=n.DEPTH32F_STENCIL8:v===Es&&(H=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===An||v===$i?H=n.DEPTH_COMPONENT24:v===mn?H=n.DEPTH_COMPONENT32F:v===Es&&(H=n.DEPTH_COMPONENT16),H}function b(E,v){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Nt&&E.minFilter!==Yt?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function L(E){const v=new WeakRef(E);i.get(E).__ref=v,g.add(v),x.register(E,v,v)}function R(E){const v=i.get(E).__ref;v!==void 0&&(g.delete(v),x.unregister(v))}function N(E){W(E.target)}function U(E){C(E.target)}function W(E){E.removeEventListener("dispose",N),R(E),Z(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&d.delete(E)}function C(E){E.removeEventListener("dispose",U),R(E),F(E)}function Y(){for(const E of g){const v=E.deref();v!==void 0&&(v.isRenderTarget===!0?C(v):W(v))}g.clear(),d.clear()}function Z(E){const v=i.get(E);if(v.__webglInit===void 0)return;const H=E.source,ae=f.get(H);if(ae){const ee=ae[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&q(E),Object.keys(ae).length===0&&f.delete(H)}i.remove(E)}function q(E){const v=i.get(E);n.deleteTexture(v.__webglTexture);const H=E.source,ae=f.get(H);delete ae[v.__cacheKey],a.memory.textures--}function F(E){const v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();const H=E.depthTexture;if(H&&H.renderTarget===E&&W(H),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(v.__webglFramebuffer[ee]))for(let he=0;he<v.__webglFramebuffer[ee].length;he++)n.deleteFramebuffer(v.__webglFramebuffer[ee][he]);else n.deleteFramebuffer(v.__webglFramebuffer[ee]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ee])}else{if(Array.isArray(v.__webglFramebuffer))for(let ee=0;ee<v.__webglFramebuffer.length;ee++)n.deleteFramebuffer(v.__webglFramebuffer[ee]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ee=0;ee<v.__webglColorRenderbuffer.length;ee++)v.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ee]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const ae=E.textures;for(let ee=0,he=ae.length;ee<he;ee++){const me=i.get(ae[ee]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(ae[ee])}i.remove(E)}let D=0;function B(){D=0}function X(){return D}function te(E){D=E}function re(){const E=D;return E>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,E}function k(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function ne(E,v){const H=i.get(E);if(E.isVideoTexture&&Mt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){const ae=E.image;if(ae===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(H,E,v);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+v)}function ie(E,v){const H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){ht(H,E,v);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+v)}function le(E,v){const H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){ht(H,E,v);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+v)}function se(E,v){const H=i.get(E);if(E.version>0&&H.__version!==E.version){vt(H,E,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+v)}const Se={[bi]:n.REPEAT,[wn]:n.CLAMP_TO_EDGE,[Da]:n.MIRRORED_REPEAT},qe={[Nt]:n.NEAREST,[Gu]:n.NEAREST_MIPMAP_NEAREST,[qs]:n.NEAREST_MIPMAP_LINEAR,[Yt]:n.LINEAR,[Yr]:n.LINEAR_MIPMAP_NEAREST,[Gn]:n.LINEAR_MIPMAP_LINEAR},xe={[Xu]:n.NEVER,[th]:n.ALWAYS,[qu]:n.LESS,[jc]:n.LEQUAL,[Yu]:n.EQUAL,[eh]:n.GEQUAL,[Ku]:n.GREATER,[Zu]:n.NOTEQUAL};function Fe(E,v){if(v.type===mn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Yt||v.magFilter===Yr||v.magFilter===qs||v.magFilter===Gn||v.minFilter===Yt||v.minFilter===Yr||v.minFilter===qs||v.minFilter===Gn)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Se[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Se[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Se[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,qe[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,qe[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,xe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Nt||v.minFilter!==qs&&v.minFilter!==Gn||v.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Ne(E,v){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",N),L(v));const ae=v.source;let ee=f.get(ae);ee===void 0&&(ee={},f.set(ae,ee));const he=k(v);if(he!==E.__cacheKey){ee[he]===void 0&&(ee[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[he].usedTimes++;const me=ee[E.__cacheKey];me!==void 0&&(ee[E.__cacheKey].usedTimes--,me.usedTimes===0&&q(v)),E.__cacheKey=he,E.__webglTexture=ee[he].texture}return H}function Ce(E,v,H){return Math.floor(Math.floor(E/H)/v)}function ft(E,v,H,ae){const he=E.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,H,ae,v.data);else{he.sort((P,j)=>P.start-j.start);let me=0;for(let P=1;P<he.length;P++){const j=he[me],$=he[P],fe=j.start+j.count,ce=Ce($.start,v.width,4),ue=Ce(j.start,v.width,4);$.start<=fe+1&&ce===ue&&Ce($.start+$.count-1,v.width,4)===ce?j.count=Math.max(j.count,$.start+$.count-j.start):(++me,he[me]=$)}he.length=me+1;const J=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let P=0,j=he.length;P<j;P++){const $=he[P],fe=Math.floor($.start/4),ce=Math.ceil($.count/4),ue=fe%v.width,Le=Math.floor(fe/v.width),We=ce,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,ue,Le,We,oe,H,ae,v.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function ht(E,v,H){let ae=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=n.TEXTURE_3D);const ee=Ne(E,v),he=v.source;t.bindTexture(ae,E.__webglTexture,n.TEXTURE0+H);const me=i.get(he);if(he.version!==me.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const oe=Ze.getPrimaries(Ze.workingColorSpace),De=v.colorSpace===si?null:Ze.getPrimaries(v.colorSpace),Ve=v.colorSpace===si||oe===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let Q=y(v.image,!1,s.maxTextureSize);Q=Ue(v,Q);const de=r.convert(v.format,v.colorSpace),P=r.convert(v.type);let j=T(v.internalFormat,de,P,v.normalized,v.colorSpace,v.isVideoTexture);Fe(ae,v);let $;const fe=v.mipmaps,ce=v.isVideoTexture!==!0,ue=me.__version===void 0||ee===!0,Le=he.dataReady,We=b(v,Q);if(v.isDepthTexture)j=_(v.format===ri,v.type),ue&&(ce?t.texStorage2D(n.TEXTURE_2D,1,j,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,j,Q.width,Q.height,0,de,P,null));else if(v.isDataTexture)if(fe.length>0){ce&&ue&&t.texStorage2D(n.TEXTURE_2D,We,j,fe[0].width,fe[0].height);for(let oe=0,De=fe.length;oe<De;oe++)$=fe[oe],ce?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,P,$.data):t.texImage2D(n.TEXTURE_2D,oe,j,$.width,$.height,0,de,P,$.data);v.generateMipmaps=!1}else ce?(ue&&t.texStorage2D(n.TEXTURE_2D,We,j,Q.width,Q.height),Le&&ft(v,Q,de,P)):t.texImage2D(n.TEXTURE_2D,0,j,Q.width,Q.height,0,de,P,Q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ce&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,j,fe[0].width,fe[0].height,Q.depth);for(let oe=0,De=fe.length;oe<De;oe++)if($=fe[oe],v.format!==gn)if(de!==null)if(ce){if(Le)if(v.layerUpdates.size>0){const Ve=Yl($.width,$.height,v.format,v.type);for(const ve of v.layerUpdates){const rt=$.data.subarray(ve*Ve/$.data.BYTES_PER_ELEMENT,(ve+1)*Ve/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ve,$.width,$.height,1,de,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Q.depth,de,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,j,$.width,$.height,Q.depth,0,$.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Q.depth,de,P,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,j,$.width,$.height,Q.depth,0,de,P,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ce&&ue&&t.texStorage2D(n.TEXTURE_2D,We,j,fe[0].width,fe[0].height);for(let oe=0,De=fe.length;oe<De;oe++)$=fe[oe],v.format!==gn?de!==null?ce?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,$.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,j,$.width,$.height,0,$.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,P,$.data):t.texImage2D(n.TEXTURE_2D,oe,j,$.width,$.height,0,de,P,$.data)}else if(v.isDataArrayTexture)if(ce){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,j,Q.width,Q.height,Q.depth),Le)if(v.layerUpdates.size>0){const oe=Yl(Q.width,Q.height,v.format,v.type);for(const De of v.layerUpdates){const Ve=Q.data.subarray(De*oe/Q.data.BYTES_PER_ELEMENT,(De+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,Q.width,Q.height,1,de,P,Ve)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,de,P,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,de,P,Q.data);else if(v.isData3DTexture)ce?(ue&&t.texStorage3D(n.TEXTURE_3D,We,j,Q.width,Q.height,Q.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,de,P,Q.data)):t.texImage3D(n.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,de,P,Q.data);else if(v.isFramebufferTexture){if(ue)if(ce)t.texStorage2D(n.TEXTURE_2D,We,j,Q.width,Q.height);else{let oe=Q.width,De=Q.height;for(let Ve=0;Ve<We;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,j,oe,De,0,de,P,null),oe>>=1,De>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){const oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Q.parentNode!==oe){oe.appendChild(Q),d.add(v),oe.onpaint=De=>{const Ve=De.changedElements;for(const ve of d)Ve.includes(ve.image)&&(ve.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{const Ve=n.RGBA,ve=n.RGBA,rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,ve,rt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ce&&ue){const oe=Be(fe[0]);t.texStorage2D(n.TEXTURE_2D,We,j,oe.width,oe.height)}for(let oe=0,De=fe.length;oe<De;oe++)$=fe[oe],ce?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,de,P,$):t.texImage2D(n.TEXTURE_2D,oe,j,de,P,$);v.generateMipmaps=!1}else if(ce){if(ue){const oe=Be(Q);t.texStorage2D(n.TEXTURE_2D,We,j,oe.width,oe.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,P,Q)}else t.texImage2D(n.TEXTURE_2D,0,j,de,P,Q);w(v)&&v.mipmapsAutoUpdate===!0&&S(ae),me.__version=he.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function vt(E,v,H){if(v.image.length!==6)return;const ae=Ne(E,v),ee=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+H);const he=i.get(ee);if(ee.version!==he.__version||ae===!0){t.activeTexture(n.TEXTURE0+H);const me=Ze.getPrimaries(Ze.workingColorSpace),J=v.colorSpace===si?null:Ze.getPrimaries(v.colorSpace),Q=v.colorSpace===si||me===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const de=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,j=[];for(let ve=0;ve<6;ve++)!de&&!P?j[ve]=y(v.image[ve],!0,s.maxCubemapSize):j[ve]=P?v.image[ve].image:v.image[ve],j[ve]=Ue(v,j[ve]);const $=j[0],fe=r.convert(v.format,v.colorSpace),ce=r.convert(v.type);let ue=T(v.internalFormat,fe,ce,v.normalized,v.colorSpace);const Le=v.isVideoTexture!==!0,We=he.__version===void 0||ae===!0,oe=ee.dataReady;let De=b(v,$);Fe(n.TEXTURE_CUBE_MAP,v);let Ve;if(v.isDepthTexture){if(ue=_(v.format===ri,v.type),We)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,$.width,$.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,$.width,$.height,0,fe,ce,null)}else if(de){Le&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ue,$.width,$.height);for(let ve=0;ve<6;ve++){Ve=j[ve].mipmaps;for(let rt=0;rt<Ve.length;rt++){const At=Ve[rt];v.format!==gn?fe!==null?Le?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt,0,0,At.width,At.height,fe,At.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt,ue,At.width,At.height,0,At.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt,0,0,At.width,At.height,fe,ce,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt,ue,At.width,At.height,0,fe,ce,At.data)}}}else{if(Ve=v.mipmaps,Le&&We){Ve.length>0&&De++;const ve=Be(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ue,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(P){Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,j[ve].width,j[ve].height,fe,ce,j[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,j[ve].width,j[ve].height,0,fe,ce,j[ve].data);for(let rt=0;rt<Ve.length;rt++){const Kn=Ve[rt].image[ve].image;Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt+1,0,0,Kn.width,Kn.height,fe,ce,Kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt+1,ue,Kn.width,Kn.height,0,fe,ce,Kn.data)}}else{Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,fe,ce,j[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,fe,ce,j[ve]);for(let rt=0;rt<Ve.length;rt++){const At=Ve[rt];Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt+1,0,0,fe,ce,At.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt+1,ue,fe,ce,At.image[ve])}}}w(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),he.__version=ee.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function et(E,v,H,ae,ee,he){const me=r.convert(H.format,H.colorSpace),J=r.convert(H.type),Q=T(H.internalFormat,me,J,H.normalized,H.colorSpace),de=i.get(v),P=i.get(H);if(P.__renderTarget=v,!de.__hasExternalTextures){const j=Math.max(1,v.width>>he),$=Math.max(1,v.height>>he);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,Q,j,$,v.depth,0,me,J,null):t.texImage2D(ee,he,Q,j,$,0,me,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),_e(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ee,P.__webglTexture,0,dt(v)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ee,P.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mn(E,v,H){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){const ae=v.depthTexture,ee=ae&&ae.isDepthTexture?ae.type:null,he=_(v.stencilBuffer,ee),me=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(v),he,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(v),he,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,he,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,E)}else{const ae=v.textures;for(let ee=0;ee<ae.length;ee++){const he=ae[ee],me=r.convert(he.format,he.colorSpace),J=r.convert(he.type),Q=T(he.internalFormat,me,J,he.normalized,he.colorSpace);_e(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(v),Q,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(v),Q,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Q,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(E,v,H){const ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(v.depthTexture);ee.__renderTarget=v;const he=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ee.__webglTexture||he.width!==v.width||he.height!==v.height)&&(he.width=v.width,he.height=v.height,v.depthTexture.needsUpdate=!0),ae?se(v.depthTexture,0):ne(v.depthTexture,0);const me=ee.__webglTexture,J=dt(v),Q=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,de=v.depthTexture.format===ri?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===li)_e(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,Q,me,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,de,Q,me,0);else if(v.depthTexture.format===ri)_e(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,Q,me,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,de,Q,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(E){const v=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const ae=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){const ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ee)};ae.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=ae}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)Tt(v.__webglFramebuffer[ae],E,ae);else E.texture.mipmaps.length>0?Tt(v.__webglFramebuffer[0],E,0):Tt(v.__webglFramebuffer,E,0);else if(H){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=n.createRenderbuffer(),Mn(v.__webglDepthbuffer[ae],E,!1);else{const ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Mn(v.__webglDepthbuffer,E,!1);else{const ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function sn(E,v,H){const ae=i.get(E);v!==void 0&&et(ae.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&nn(E)}function rn(E){const v=E.texture,H=i.get(E),ae=i.get(v);E.addEventListener("dispose",U),L(E);const ee=E.textures,he=E.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=v.version,a.memory.textures++),he){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let Q=0;Q<v.mipmaps.length;Q++)H.__webglFramebuffer[J][Q]=n.createFramebuffer()}else H.__webglFramebuffer[J]=n.createFramebuffer()}else{if(v.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)H.__webglFramebuffer[J]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(me)for(let J=0,Q=ee.length;J<Q;J++){const de=i.get(ee[J]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&_e(E)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){const Q=ee[J];H.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[J]);const de=r.convert(Q.format,Q.colorSpace),P=r.convert(Q.type),j=T(Q.internalFormat,de,P,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),$=dt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,j,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,H.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Mn(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let Q=0;Q<v.mipmaps.length;Q++)et(H.__webglFramebuffer[J][Q],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else et(H.__webglFramebuffer[J],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(me){for(let J=0,Q=ee.length;J<Q;J++){const de=ee[J],P=i.get(de);let j=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,P.__webglTexture),Fe(j,de),et(H.__webglFramebuffer,E,de,n.COLOR_ATTACHMENT0+J,j,0),w(de)&&S(j)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ae.__webglTexture),Fe(J,v),v.mipmaps.length>0)for(let Q=0;Q<v.mipmaps.length;Q++)et(H.__webglFramebuffer[Q],E,v,n.COLOR_ATTACHMENT0,J,Q);else et(H.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,J,0);w(v)?S(J):v.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&nn(E)}function O(E){const v=E.textures;for(let H=0,ae=v.length;H<ae;H++){const ee=v[H];if(w(ee)&&ee.mipmapsAutoUpdate===!0){const he=A(E),me=i.get(ee).__webglTexture;t.bindTexture(he,me),S(he),t.unbindTexture()}}}const an=[];function ut(E){if(E.samples>0){if(_e(E)===!1){const v=E.textures,H=E.width,ae=E.height;let ee=n.COLOR_BUFFER_BIT;const he=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(E),J=v.length>1;if(J)for(let de=0;de<v.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let de=0;de<v.length;de++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[de]);const P=i.get(v[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,H,ae,0,0,H,ae,ee,n.NEAREST),c===!0&&(an.length=0,an.push(n.COLOR_ATTACHMENT0+de),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&an.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let de=0;de<v.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,me.__webglColorRenderbuffer[de]);const P=i.get(v[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){const v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function dt(E){return Math.min(s.maxSamples,E.samples)}function _e(E){const v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Mt(E){const v=a.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function Ue(E,v){const H=E.colorSpace,ae=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==Lr&&H!==si&&(Ze.getTransfer(H)===at?(ae!==gn||ee!==tn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",H)),v}function Be(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=B,this.getTextureUnits=X,this.setTextureUnits=te,this.setTexture2D=ne,this.setTexture2DArray=ie,this.setTexture3D=le,this.setTextureCube=se,this.rebindTextures=sn,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=et,this.useMultisampledRTT=_e,this.dispose=Y}function V0(n,e){function t(i,s=si){let r;const a=Ze.getTransfer(s);if(i===tn)return n.UNSIGNED_BYTE;if(i===Ro)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Co)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$c)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yc)return n.BYTE;if(i===Kc)return n.SHORT;if(i===Es)return n.UNSIGNED_SHORT;if(i===Ao)return n.INT;if(i===An)return n.UNSIGNED_INT;if(i===mn)return n.FLOAT;if(i===Rn)return n.HALF_FLOAT;if(i===Jc)return n.ALPHA;if(i===Qc)return n.RGB;if(i===gn)return n.RGBA;if(i===li)return n.DEPTH_COMPONENT;if(i===ri)return n.DEPTH_STENCIL;if(i===Po)return n.RED;if(i===Lo)return n.RED_INTEGER;if(i===wi)return n.RG;if(i===Io)return n.RG_INTEGER;if(i===Do)return n.RGBA_INTEGER;if(i===Sr||i===yr||i===br||i===wr)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Na||i===Ua||i===Fa||i===Oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ka||i===Ba||i===za||i===Ga||i===Ha||i===Rr||i===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ka||i===Ba)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===za)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ga)return r.COMPRESSED_R11_EAC;if(i===Ha)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Rr)return r.COMPRESSED_RG11_EAC;if(i===Va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wa||i===Xa||i===qa||i===Ya||i===Ka||i===Za||i===$a||i===Ja||i===Qa||i===ja||i===eo||i===to||i===no||i===io)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ya)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ka)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Za)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$a)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ja)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ja)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===to)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===no)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===io)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===so||i===ro||i===ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===so)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oo||i===lo||i===Cr||i===co)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===oo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$i?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const W0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X0=`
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

}`;class q0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new dh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ci({vertexShader:W0,fragmentShader:X0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Y0 extends Ti{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new q0,p={},y=t.getContextAttributes();let w=null,S=null;const A=[],T=[],_=new Je;let b=null,L=null;const R=new ln;R.viewport=new gt;const N=new ln;N.viewport=new gt;const U=[R,N],W=new rf;let C=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ne=A[k];return ne===void 0&&(ne=new na,A[k]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(k){let ne=A[k];return ne===void 0&&(ne=new na,A[k]=ne),ne.getGripSpace()},this.getHand=function(k){let ne=A[k];return ne===void 0&&(ne=new na,A[k]=ne),ne.getHandSpace()};function Z(k){const ne=T.indexOf(k.inputSource);if(ne===-1)return;const ie=A[ne];ie!==void 0&&(ie.update(k.inputSource,k.frame,l||a),ie.dispatchEvent({type:k.type,data:k.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",F);for(let k=0;k<A.length;k++){const ne=T[k];ne!==null&&(T[k]=null,A[k].disconnect(ne))}C=null,Y=null,m.reset();for(const k in p)delete p[k];if(e.setRenderTarget(w),f=null,h=null,d=null,s=null,S=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),L!==null){const k=L.camera;k.fov=L.fov,k.zoom=L.zoom,k.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,le=null,se=null;y.depth&&(se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=y.stencil?ri:li,le=y.stencil?$i:An);const Se={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Se),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Tn(h.textureWidth,h.textureHeight,{format:gn,type:tn,depthTexture:new Ji(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ie={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Tn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(k){for(let ne=0;ne<k.removed.length;ne++){const ie=k.removed[ne],le=T.indexOf(ie);le>=0&&(T[le]=null,A[le].disconnect(ie))}for(let ne=0;ne<k.added.length;ne++){const ie=k.added[ne];let le=T.indexOf(ie);if(le===-1){for(let Se=0;Se<A.length;Se++)if(Se>=T.length){T.push(ie),le=Se;break}else if(T[Se]===null){T[Se]=ie,le=Se;break}if(le===-1)break}const se=A[le];se&&se.connect(ie)}}function D(k,ne){ne===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ne.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let ne=k.near,ie=k.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),W.near=N.near=R.near=ne,W.far=N.far=R.far=ie,(C!==W.near||Y!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),C=W.near,Y=W.far),W.layers.mask=k.layers.mask|6,R.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;const le=k.parent,se=W.cameras;D(W,le);for(let Se=0;Se<se.length;Se++)D(se[Se],le);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&k.isPerspectiveCamera&&(L={camera:k,fov:k.fov,zoom:k.zoom}),B(k,W,le)};function B(k,ne,ie){ie===null?k.matrix.copy(ne.matrixWorld):(k.matrix.copy(ie.matrixWorld),k.matrix.invert(),k.matrix.multiply(ne.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ne.projectionMatrix),k.projectionMatrixInverse.copy(ne.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ho*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(k){c=k,h!==null&&(h.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(k){return p[k]};let X=null;function te(k,ne){if(u=ne.getViewerPose(l||a),g=ne,u!==null){const ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let le=!1;ie.length!==W.cameras.length&&(W.cameras.length=0,le=!0);for(let xe=0;xe<ie.length;xe++){const Fe=ie[xe];let Ne=null;if(f!==null)Ne=f.getViewport(Fe);else{const ft=d.getViewSubImage(h,Fe);Ne=ft.viewport,xe===0&&(e.setRenderTargetTextures(S,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(S))}let Ce=U[xe];Ce===void 0&&(Ce=new ln,Ce.layers.enable(xe),Ce.viewport=new gt,U[xe]=Ce),Ce.matrix.fromArray(Fe.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Fe.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),xe===0&&(W.matrix.copy(Ce.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),le===!0&&W.cameras.push(Ce)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const xe=d.getDepthInformation(ie[0]);xe&&xe.isValid&&xe.texture&&m.init(xe,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let xe=0;xe<ie.length;xe++){const Fe=ie[xe].camera;if(Fe){let Ne=p[Fe];Ne||(Ne=new dh,p[Fe]=Ne);const Ce=d.getCameraImage(Fe);Ne.sourceTexture=Ce}}}}for(let ie=0;ie<A.length;ie++){const le=T[ie],se=A[ie];le!==null&&se!==void 0&&se.update(le,ne,l||a)}X&&X(k,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const re=new yh;re.setAnimationLoop(te),this.setAnimationLoop=function(k){X=k},this.dispose=function(){}}}const K0=new je,Ih=new He;Ih.set(-1,0,0,0,1,0,0,0,1);function Z0(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,_h(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,w,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),w=y.envMap,S=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(K0.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ih),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $0(n,e,t,i){let s={},r={};function a(y,w){const S=w.program;i.uniformBlockBinding(y,S,s[y.id])}function o(y,w){let S=s[y.id];S===void 0&&(g(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",m));const A=w.program;i.updateUBOMapping(y,A);const T=e.render.frame;r[y.id]!==T&&(l(y),r[y.id]=T)}function c(y){const w=n.createBuffer(),S=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(y){const w=s[y.id],S=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,_=S.length;T<_;T++){const b=S[T];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)u(b[L],T,L,A);else u(b,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,w,S,A){if(h(y,w,S,A)===!0){const T=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let L=0;L<_.length;L++){const R=_[L],N=x(R,!0);d(R,y.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function d(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function h(y,w,S,A){const T=y.value,_=w+"_"+S;if(Array.isArray(T)){A[_]===void 0&&(A[_]=[]);const b=A[_];let L=!1;for(let R=0;R<T.length;R++)f(T[R],b,R)===!0&&(L=!0);return L}return f(T,A,_)}function f(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{const A=w[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){const w=y.uniforms;let S=0;const A=16;for(let _=0,b=w.length;_<b;_++){const L=Array.isArray(w[_])?w[_]:[w[_]];for(let R=0,N=L.length;R<N;R++){const U=L[R],W=Array.isArray(U.value)?U.value:[U.value],C=Array.isArray(w[_])||Array.isArray(U.value);let Y=S;for(let q=0,F=W.length;q<F;q++){const D=W[q],B=x(D,C),X=S%A,te=X%B.boundary,re=X+te;S+=te,re!==0&&A-re<B.storage&&(S+=A-re),q===0&&(Y=S),S+=B.storage}const Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((S-Y)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Y}}const T=S%A;return T>0&&(S+=A-T),y.__size=S,y.__cache={},this}function x(y,w){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){const w=y.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}const J0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yn=null;function Q0(){return yn===null&&(yn=new lh(J0,16,16,wi,Rn),yn.name="DFG_LUT",yn.minFilter=Yt,yn.magFilter=Yt,yn.wrapS=wn,yn.wrapT=wn,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}class j0{constructor(e={}){const{canvas:t=Qu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=tn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=f,m=new Set([Do,Io,Lo]),p=new Set([tn,An,Es,$i,Ro,Co]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const _=[],b=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,U=null,W=null,C=null,Y=null;this._outputColorSpace=yt;let Z=0,q=0,F=null,D=-1,B=null;const X=new gt,te=new gt;let re=null;const k=new ke(0);let ne=0,ie=t.width,le=t.height,se=1,Se=null,qe=null;const xe=new gt(0,0,ie,le),Fe=new gt(0,0,ie,le);let Ne=!1;const Ce=new As,ft=new ko;let ht=!1,vt=!1;const et=new je,Mn=new z,Tt=new gt,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let sn=!1;function rn(){return F===null?se:1}let O=i;function an(M,I){return t.getContext(M,I)}let ut,dt,_e,Mt,Ue,Be,E,v,H,ae,ee,he,me,J,Q,de,P,j,$,fe,ce,ue,Le;try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wo}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",ve,!1),O===null){const I="webgl2";if(O=an(I,M),O===null)throw an(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(M){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),nt("WebGLRenderer: "+M.message),M}function We(){ut=new ng(O),ut.init(),ce=new V0(O,ut),dt=new Xm(O,ut,e,ce),_e=new G0(O,ut),dt.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),W=O.createFramebuffer(),C=O.createFramebuffer(),Y=O.createFramebuffer(),Mt=new rg(O),Ue=new A0,Be=new H0(O,ut,_e,Ue,dt,ce,Mt),E=new tg(R),v=new of(O),ue=new Vm(O,v),H=new ig(O,v,Mt,ue),ae=new og(O,H,v,ue,Mt),j=new ag(O,dt,Be),Q=new qm(Ue),ee=new T0(R,E,ut,dt,ue,Q),he=new Z0(R,Ue),me=new C0,J=new U0(ut),P=new Hm(R,E,_e,ae,g,c),de=new z0(R,ae,dt),Le=new $0(O,Mt,dt,_e),$=new Wm(O,ut,Mt),fe=new sg(O,ut,Mt),Mt.programs=ee.programs,R.capabilities=dt,R.extensions=ut,R.properties=Ue,R.renderLists=me,R.shadowMap=de,R.state=_e,R.info=Mt}x!==tn&&(L=new cg(x,t.width,t.height,o,s,r));const oe=new Y0(R,O);this.xr=oe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const M=ut.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=ut.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(M){M!==void 0&&(se=M,this.setSize(ie,le,!1))},this.getSize=function(M){return M.set(ie,le)},this.setSize=function(M,I,K=!0){if(oe.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=M,le=I,t.width=Math.floor(M*se),t.height=Math.floor(I*se),K===!0&&(t.style.width=M+"px",t.style.height=I+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(ie*se,le*se).floor()},this.setDrawingBufferSize=function(M,I,K){ie=M,le=I,se=K,t.width=Math.floor(M*K),t.height=Math.floor(I*K),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(x===tn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(X)},this.getViewport=function(M){return M.copy(xe)},this.setViewport=function(M,I,K,G){M.isVector4?xe.set(M.x,M.y,M.z,M.w):xe.set(M,I,K,G),_e.viewport(X.copy(xe).multiplyScalar(rn()).round())},this.getScissor=function(M){return M.copy(Fe)},this.setScissor=function(M,I,K,G){M.isVector4?Fe.set(M.x,M.y,M.z,M.w):Fe.set(M,I,K,G),_e.scissor(te.copy(Fe).multiplyScalar(rn()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(M){_e.setScissorTest(Ne=M)},this.setOpaqueSort=function(M){Se=M},this.setTransparentSort=function(M){qe=M},this.getClearColor=function(M){return M.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,K=!0){let G=0;if(M){let V=!1;if(F!==null){const ge=F.texture.format;V=m.has(ge)}if(V){const ge=F.texture.type,be=p.has(ge),pe=P.getClearColor(),ye=P.getClearAlpha(),Re=pe.r,Ge=pe.g,Ye=pe.b;be?(y[0]=Re,y[1]=Ge,y[2]=Ye,y[3]=ye,O.clearBufferuiv(O.COLOR,0,y)):(w[0]=Re,w[1]=Ge,w[2]=Ye,w[3]=ye,O.clearBufferiv(O.COLOR,0,w))}else G|=O.COLOR_BUFFER_BIT}I&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),P.dispose(),me.dispose(),J.dispose(),Be.dispose(),Ue.dispose(),E.dispose(),ae.dispose(),H.dispose(),ue.dispose(),Le.dispose(),ee.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",il),oe.removeEventListener("sessionend",sl),ui.stop()};function De(M){M.preventDefault(),xl("WebGLRenderer: Context Lost."),N=!0}function Ve(){xl("WebGLRenderer: Context Restored."),N=!1;const M=Mt.autoReset,I=de.enabled,K=de.autoUpdate,G=de.needsUpdate,V=de.type;We(),Mt.autoReset=M,de.enabled=I,de.autoUpdate=K,de.needsUpdate=G,de.type=V}function ve(M){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function rt(M){const I=M.target;I.removeEventListener("dispose",rt),At(I)}function At(M){Kn(M),Ue.remove(M)}function Kn(M){const I=Ue.get(M).programs;I!==void 0&&(I.forEach(function(K){ee.releaseProgram(K)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,K,G,V,ge){I===null&&(I=nn);const be=V.isMesh&&V.matrixWorld.determinantAffine()<0,pe=mu(M,I,K,G,V);_e.setMaterial(G,be);let ye=K.index,Re=1;if(G.wireframe===!0){if(ye=H.getWireframeAttribute(K),ye===void 0)return;Re=2}const Ge=K.drawRange,Ye=K.attributes.position;let we=Ge.start*Re,Ke=(Ge.start+Ge.count)*Re;ge!==null&&(we=Math.max(we,ge.start*Re),Ke=Math.min(Ke,(ge.start+ge.count)*Re)),ye!==null?(we=Math.max(we,0),Ke=Math.min(Ke,ye.count)):Ye!=null&&(we=Math.max(we,0),Ke=Math.min(Ke,Ye.count));const _t=Ke-we;if(_t<0||_t===1/0)return;ue.setup(V,G,pe,K,ye);let ct,lt=$;if(ye!==null&&(ct=v.get(ye),lt=fe,lt.setIndex(ct)),V.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*rn()),lt.setMode(O.LINES)):lt.setMode(O.TRIANGLES);else if(V.isLine){let Ft=G.linewidth;Ft===void 0&&(Ft=1),_e.setLineWidth(Ft*rn()),V.isLineSegments?lt.setMode(O.LINES):V.isLineLoop?lt.setMode(O.LINE_LOOP):lt.setMode(O.LINE_STRIP)}else V.isPoints?lt.setMode(O.POINTS):V.isSprite&&lt.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))lt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ft=V._multiDrawStarts,Ee=V._multiDrawCounts,Vt=V._multiDrawCount,tt=ye?v.get(ye).bytesPerElement:1,di=Ue.get(G).currentProgram.getUniforms();for(let Ot=0;Ot<Vt;Ot++)di.setValue(O,"_gl_DrawID",Ot),lt.render(Ft[Ot]/tt,Ee[Ot])}else if(V.isInstancedMesh)lt.renderInstances(we,_t,V.count);else if(K.isInstancedBufferGeometry){const Ft=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ee=Math.min(K.instanceCount,Ft);lt.renderInstances(we,_t,Ee)}else lt.render(we,_t)};function nl(M,I,K,G){U!==null&&M.isNodeMaterial&&U.setObject(G,M),ht===!0&&Q.setState(M,K,!1),M.transparent===!0&&M.side===fn&&M.forceSinglePass===!1?(M.side=Kt,M.needsUpdate=!0,rs(M,I,G),M.side=yi,M.needsUpdate=!0,rs(M,I,G),M.side=fn):rs(M,I,G)}this.compile=function(M,I,K=null){K===null&&(K=M),U!==null&&U.renderStart(M,I,K),T=J.get(K),T.init(I),b.push(T),K.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),M!==K&&M.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),vt=this.localClippingEnabled,ht=Q.init(this.clippingPlanes,vt),ht===!0&&Q.setGlobalState(this.clippingPlanes,I),U!==null&&de.render(T.state.shadowsArray,K,I);const G=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ge=V.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){const pe=ge[be];nl(pe,K,I,V),G.add(pe)}else nl(ge,K,I,V),G.add(ge)}),T=b.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(M,I,K=null){const G=this.compile(M,I,K);return new Promise(V=>{function ge(){if(G.forEach(function(be){const ye=Ue.get(be).currentProgram;(ye===void 0||ye.isReady())&&G.delete(be)}),G.size===0){V(M);return}setTimeout(ge,10)}ut.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Vr=null;function fu(M){Vr&&Vr(M)}function il(){ui.stop()}function sl(){ui.start()}const ui=new yh;ui.setAnimationLoop(fu),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(M){Vr=M,oe.setAnimationLoop(M),M===null?ui.stop():ui.start()},oe.addEventListener("sessionstart",il),oe.addEventListener("sessionend",sl),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(M,I);const K=oe.enabled===!0&&oe.isPresenting===!0,G=L!==null&&(F===null||K)&&L.begin(R,F);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(I),I=oe.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,I,F),T=J.get(M,b.length),T.init(I),T.state.textureUnits=Be.getTextureUnits(),b.push(T),et.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ft.setFromArrayCamera(I):Ce.setFromProjectionMatrix(et,_n,I.reversedDepth),vt=this.localClippingEnabled,ht=Q.init(this.clippingPlanes,vt),A=me.get(M,_.length),A.init(),_.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const be=R.xr.getDepthSensingMesh();be!==null&&Wr(be,I,-1/0,R.sortObjects)}Wr(M,I,0,R.sortObjects),A.finish(),U!==null&&U.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(Se,qe),sn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,sn&&P.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),ht===!0&&Q.beginShadows();const V=T.state.shadowsArray;if(de.render(V,M,I),ht===!0&&Q.endShadows(),(G&&L.hasRenderPass())===!1){const be=A.opaque,pe=A.transmissive;if(T.setupLights(),I.isArrayCamera){const ye=I.cameras;if(pe.length>0)for(let Re=0,Ge=ye.length;Re<Ge;Re++){const Ye=ye[Re];al(be,pe,M,Ye)}sn&&P.render(M);for(let Re=0,Ge=ye.length;Re<Ge;Re++){const Ye=ye[Re];rl(A,M,Ye,Ye.viewport)}}else pe.length>0&&al(be,pe,M,I),sn&&P.render(M),rl(A,M,I)}F!==null&&q===0&&(Be.updateMultisampleRenderTarget(F),Be.updateRenderTargetMipmap(F)),G&&L.end(R),M.isScene===!0&&M.onAfterRender(R,M,I),ue.resetDefaultState(),D=-1,B=null,b.pop(),b.length>0?(T=b[b.length-1],Be.setTextureUnits(T.state.textureUnits),ht===!0&&Q.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,U!==null&&U.renderEnd()};function Wr(M,I,K,G){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){const be=I.isArrayCamera?ft:Ce;if(!M.frustumCulled||M.intersectsFrustum(be)){G&&Tt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(et);const pe=ae.update(M),ye=M.material;ye.visible&&A.push(M,pe,ye,K,Tt.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){const be=I.isArrayCamera?ft:Ce;if(!M.frustumCulled||M.intersectsFrustum(be)){const pe=ae.update(M),ye=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Tt.copy(M.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Tt.copy(pe.boundingSphere.center)),Tt.applyMatrix4(M.matrixWorld).applyMatrix4(et)),Array.isArray(ye)){const Re=pe.groups;for(let Ge=0,Ye=Re.length;Ge<Ye;Ge++){const we=Re[Ge],Ke=ye[we.materialIndex];Ke&&Ke.visible&&A.push(M,pe,Ke,K,Tt.z,we,I)}}else ye.visible&&A.push(M,pe,ye,K,Tt.z,null,I)}}}const ge=M.children;for(let be=0,pe=ge.length;be<pe;be++)Wr(ge[be],I,K,G)}function rl(M,I,K,G){const{opaque:V,transmissive:ge,transparent:be}=M;T.setupLightsView(K),ht===!0&&Q.setGlobalState(R.clippingPlanes,K),G&&_e.viewport(X.copy(G)),V.length>0&&Ws(V,I,K),ge.length>0&&Ws(ge,I,K),be.length>0&&Ws(be,I,K),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function al(M,I,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){const we=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Tn(1,1,{generateMipmaps:!0,type:we?Rn:tn,minFilter:Gn,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const ge=T.state.transmissionRenderTarget[G.id],be=G.viewport||X;ge.setSize(be.z*R.transmissionResolutionScale,be.w*R.transmissionResolutionScale);const pe=R.getRenderTarget(),ye=R.getActiveCubeFace(),Re=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(k),ne=R.getClearAlpha(),ne<1&&R.setClearColor(16777215,.5),R.clear(),sn&&P.render(K);const Ge=R.toneMapping;R.toneMapping=Hn;const Ye=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),ht===!0&&Q.setGlobalState(R.clippingPlanes,G),Ws(M,K,G),Be.updateMultisampleRenderTarget(ge),Be.updateRenderTargetMipmap(ge),ut.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Ke=0,_t=I.length;Ke<_t;Ke++){const ct=I[Ke],{object:lt,geometry:Ft,material:Ee,group:Vt}=ct;if(Ee.side===fn&&lt.layers.test(G.layers)){const tt=Ee.side;Ee.side=Kt,Ee.needsUpdate=!0,ol(lt,K,G,Ft,Ee,Vt),Ee.side=tt,Ee.needsUpdate=!0,we=!0}}we===!0&&(Be.updateMultisampleRenderTarget(ge),Be.updateRenderTargetMipmap(ge))}R.setRenderTarget(pe,ye,Re),R.setClearColor(k,ne),Ye!==void 0&&(G.viewport=Ye),R.toneMapping=Ge}function Ws(M,I,K){const G=I.isScene===!0?I.overrideMaterial:null;for(let V=0,ge=M.length;V<ge;V++){const be=M[V],{object:pe,geometry:ye,group:Re}=be;let Ge=be.material;Ge.allowOverride===!0&&G!==null&&(Ge=G),pe.layers.test(K.layers)&&ol(pe,I,K,ye,Ge,Re)}}function ol(M,I,K,G,V,ge){U!==null&&V.isNodeMaterial&&U.setObject(M,V),M.onBeforeRender(R,I,K,G,V,ge),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(R,I,K,G,M,ge),V.transparent===!0&&V.side===fn&&V.forceSinglePass===!1?(V.side=Kt,V.needsUpdate=!0,R.renderBufferDirect(K,I,G,V,M,ge),V.side=yi,V.needsUpdate=!0,R.renderBufferDirect(K,I,G,V,M,ge),V.side=fn):R.renderBufferDirect(K,I,G,V,M,ge),M.onAfterRender(R,I,K,G,V,ge)}function ll(M){let I=0;for(const K of M)K.texture!==null&&I++;return I}function rs(M,I,K){I.isScene!==!0&&(I=nn);const G=Ue.get(M),V=T.state.lights,ge=T.state.shadowsArray,be=V.state.version,pe=ee.getParameters(M,V.state,ge,I,K,T.state.lightProbeGridArray),ye=ee.getProgramCacheKey(pe);let Re=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,G.fog=I.fog;const Ge=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=E.get(M.envMap||G.environment,Ge),G.envMapRotation=G.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Re===void 0&&(M.addEventListener("dispose",rt),Re=new Map,G.programs=Re,G.programVariants=new Map);let Ye=Re.get(ye);if(Ye!==void 0){if(G.currentProgram===Ye&&G.lightsStateVersion===be)return hl(M,pe),Ye}else pe.uniforms=ee.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,K,pe),M.onBeforeCompile(pe,R),Ye=ee.acquireProgram(pe,ye),Re.set(ye,Ye),G.uniforms=pe.uniforms;const we=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(we.clippingPlanes=Q.uniform),hl(M,pe),G.needsLights=_u(M),G.lightsStateVersion=be,G.needsLights&&(we.ambientLightColor.value=V.state.ambient,we.lightProbe.value=V.state.probe,we.sunLights.value=V.state.sun,we.sunLightShadows.value=V.state.sunShadow,we.directionalLights.value=V.state.directional,we.directionalLightShadows.value=V.state.directionalShadow,we.spotLights.value=V.state.spot,we.spotLightShadows.value=V.state.spotShadow,we.rectAreaLights.value=V.state.rectArea,we.ltc_1.value=V.state.rectAreaLTC1,we.ltc_2.value=V.state.rectAreaLTC2,we.pointLights.value=V.state.point,we.pointLightShadows.value=V.state.pointShadow,we.hemisphereLights.value=V.state.hemi,we.sunShadowMatrix.value=V.state.sunShadowMatrix,we.sunShadowCascade.value=V.state.sunShadowCascade,we.directionalShadowMatrix.value=V.state.directionalShadowMatrix,we.spotLightMatrix.value=V.state.spotLightMatrix,we.spotLightMap.value=V.state.spotLightMap,we.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=ll(T.state.lightProbeGridArray),G.currentProgram=Ye,G.uniformsList=null,Ye}function pu(M,I,K,G,V){const ge=Ue.get(M),be=ge.currentProgram.id+","+G+","+V;let pe=ge.programVariants.get(be);return pe===void 0?(pe=rs(M,I,K),ge.programVariants.set(be,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=G,ge.toneMapping=V),pe}function cl(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=Tr.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function hl(M,I){const K=Ue.get(M);K.outputColorSpace=I.outputColorSpace,K.batching=I.batching,K.batchingColor=I.batchingColor,K.instancing=I.instancing,K.instancingColor=I.instancingColor,K.instancingMorph=I.instancingMorph,K.skinning=I.skinning,K.morphTargets=I.morphTargets,K.morphNormals=I.morphNormals,K.morphColors=I.morphColors,K.morphTargetsCount=I.morphTargetsCount,K.numClippingPlanes=I.numClippingPlanes,K.numIntersection=I.numClipIntersection,K.vertexAlphas=I.vertexAlphas,K.vertexTangents=I.vertexTangents,K.toneMapping=I.toneMapping}function mu(M,I,K,G,V){I.isScene!==!0&&(I=nn),Be.resetTextureUnits();const ge=I.fog,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?I.environment:null,pe=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ze.workingColorSpace,ye=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Re=E.get(G.envMap||be,ye),Ge=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ye=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!K.morphAttributes.position,Ke=!!K.morphAttributes.normal,_t=!!K.morphAttributes.color;let ct=Hn;G.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ct=R.toneMapping);const lt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ft=lt!==void 0?lt.length:0,Ee=Ue.get(G),Vt=T.state.lights;if(ht===!0&&(vt===!0||M!==B)){const pt=M===B&&G.id===D;Q.setState(G,M,pt)}let tt=!1,di=!1;G.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Vt.state.version||V.isBatchedMesh&&Ee.batching===!1||!V.isBatchedMesh&&Ee.batching===!0||V.isBatchedMesh&&Ee.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ee.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ee.instancing===!1||!V.isInstancedMesh&&Ee.instancing===!0||V.isSkinnedMesh&&Ee.skinning===!1||!V.isSkinnedMesh&&Ee.skinning===!0||V.isInstancedMesh&&Ee.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ee.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ee.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ee.instancingMorph===!1&&V.morphTexture!==null||Ee.envMap!==Re||G.fog===!0&&Ee.fog!==ge||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Q.numPlanes||Ee.numIntersection!==Q.numIntersection)||Ee.vertexAlphas!==Ge||Ee.vertexTangents!==Ye||Ee.morphTargets!==we||Ee.morphNormals!==Ke||Ee.morphColors!==_t||Ee.morphTargetsCount!==Ft||Ee.numLightProbeGrids!==ll(T.state.lightProbeGridArray)?tt=!0:(Ee.outputColorSpace!==pe||Ee.toneMapping!==ct)&&(di=!0):(tt=!0,Ee.__version=G.version);let Ot=Ee.currentProgram;(tt===!0||di===!0)&&(Ot=di===!0?pu(G,I,V,pe,ct):rs(G,I,V),U&&G.isNodeMaterial&&U.onUpdateProgram(G,Ot,Ee));let Xs=!1,Zn=!1,fi=!1;const Qe=Ot.getUniforms(),It=Ee.uniforms;if(_e.useProgram(Ot.program)&&(Xs=!0,Zn=!0,fi=!0),G.id!==D&&(D=G.id,Zn=!0),Xs||B!==M){_e.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Qe.setValue(O,"projectionMatrix",M.projectionMatrix),Qe.setValue(O,"viewMatrix",M.matrixWorldInverse);const Rt=Qe.map.cameraPosition;Rt!==void 0&&Rt.setValue(O,Mn.setFromMatrixPosition(M.matrixWorld)),dt.logarithmicDepthBuffer&&Qe.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Qe.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),B!==M&&(B=M,Zn=!0,fi=!0)}if(Ee.needsLights&&(Vt.state.sunShadowMap.length>0&&Qe.setValue(O,"sunShadowMap",Vt.state.sunShadowMap,Be),Vt.state.directionalShadowMap.length>0&&Qe.setValue(O,"directionalShadowMap",Vt.state.directionalShadowMap,Be),Vt.state.spotShadowMap.length>0&&Qe.setValue(O,"spotShadowMap",Vt.state.spotShadowMap,Be),Vt.state.pointShadowMap.length>0&&Qe.setValue(O,"pointShadowMap",Vt.state.pointShadowMap,Be)),V.isSkinnedMesh){Qe.setOptional(O,V,"bindMatrix"),Qe.setOptional(O,V,"bindMatrixInverse");const pt=V.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),Qe.setValue(O,"boneTexture",pt.boneTexture,Be))}V.isBatchedMesh&&(Qe.setOptional(O,V,"batchingTexture"),Qe.setValue(O,"batchingTexture",V._matricesTexture,Be),Qe.setOptional(O,V,"batchingIdTexture"),Qe.setValue(O,"batchingIdTexture",V._indirectTexture,Be),Qe.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&Qe.setValue(O,"batchingColorTexture",V._colorsTexture,Be));const cn=K.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&j.update(V,K,Ot),(Zn||Ee.receiveShadow!==V.receiveShadow)&&(Ee.receiveShadow=V.receiveShadow,Qe.setValue(O,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&I.environment!==null&&(It.envMapIntensity.value=I.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=Q0()),Zn){if(Qe.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&gu(It,fi),ge&&G.fog===!0&&he.refreshFogUniforms(It,ge),he.refreshMaterialUniforms(It,G,se,le,T.state.transmissionRenderTarget[M.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const pt=S;let Rt=0;for(const In of T.state.lightProbeGridArray)In.texture!==null&&(pt.textures[Rt]=In.texture,pt.min[Rt]=In.boundingBox.min,pt.max[Rt]=In.boundingBox.max,pt.resolution[Rt]=In.resolution,Rt++);for(const In in pt)pt[In].length=Rt;It.probesSH.value=pt.textures,It.probesMin.value=pt.min,It.probesMax.value=pt.max,It.probesResolution.value=pt.resolution}Tr.upload(O,cl(Ee),It,Be)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Tr.upload(O,cl(Ee),It,Be),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Qe.setValue(O,"center",V.center),Qe.setValue(O,"modelViewMatrix",V.modelViewMatrix),Qe.setValue(O,"normalMatrix",V.normalMatrix),Qe.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const pt=G.uniformsGroups;for(let Rt=0,In=pt.length;Rt<In;Rt++){const dl=pt[Rt];Le.update(dl,Ot),Le.bind(dl,Ot)}}return Ot}function gu(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function _u(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,I,K){const G=Ue.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ue.get(M.texture).__webglTexture=I,Ue.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){const K=Ue.get(M);K.__webglFramebuffer=I,K.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,K=0){F=M,Z=I,q=K;let G=null,V=!1,ge=!1;if(M){const pe=Ue.get(M);if(pe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(O.FRAMEBUFFER,pe.__webglFramebuffer),X.copy(M.viewport),te.copy(M.scissor),re=M.scissorTest,_e.viewport(X),_e.scissor(te),_e.setScissorTest(re),D=-1;return}else if(pe.__webglFramebuffer===void 0)Be.setupRenderTarget(M);else if(pe.__hasExternalTextures)Be.rebindTextures(M,Ue.get(M.texture).__webglTexture,Ue.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ge=M.depthTexture;if(pe.__boundDepthTexture!==Ge){if(Ge!==null&&Ue.has(Ge)&&(M.width!==Ge.image.width||M.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(M)}}const ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ge=!0);const Re=Ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Re[I])?G=Re[I][K]:G=Re[I],V=!0):M.samples>0&&Be.useMultisampledRTT(M)===!1?G=Ue.get(M).__webglMultisampledFramebuffer:Array.isArray(Re)?G=Re[K]:G=Re,X.copy(M.viewport),te.copy(M.scissor),re=M.scissorTest}else X.copy(xe).multiplyScalar(se).floor(),te.copy(Fe).multiplyScalar(se).floor(),re=Ne;if(K!==0&&(G=W),_e.bindFramebuffer(O.FRAMEBUFFER,G)&&_e.drawBuffers(M,G),_e.viewport(X),_e.scissor(te),_e.setScissorTest(re),V){const pe=Ue.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+I,pe.__webglTexture,K)}else if(ge){const pe=I;for(let ye=0;ye<M.textures.length;ye++){const Re=Ue.get(M.textures[ye]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ye,Re.__webglTexture,K,pe)}}else if(M!==null&&K!==0){const pe=Ue.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pe.__webglTexture,K)}D=-1};function ul(M){const I=Ue.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=dt.textureFormatReadable(M.format),I.__typeReadable=dt.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,K,G,V,ge,be,pe=0){if(!(M&&M.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&be!==void 0&&(ye=ye[be],Array.isArray(ye)&&(ye=ye[0])),ye){_e.bindFramebuffer(O.FRAMEBUFFER,ye);try{const Re=M.textures[pe],Ge=Re.format,Ye=Re.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);const we=ul(Re);if(we.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-G&&K>=0&&K<=M.height-V&&O.readPixels(I,K,G,V,ce.convert(Ge),ce.convert(Ye),ge)}finally{const Re=F!==null?Ue.get(F).__webglFramebuffer:null;_e.bindFramebuffer(O.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(M,I,K,G,V,ge,be,pe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&be!==void 0&&(ye=ye[be],Array.isArray(ye)&&(ye=ye[0])),ye)if(I>=0&&I<=M.width-G&&K>=0&&K<=M.height-V){_e.bindFramebuffer(O.FRAMEBUFFER,ye);const Re=M.textures[pe],Ge=Re.format,Ye=Re.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);const we=ul(Re);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.bufferData(O.PIXEL_PACK_BUFFER,ge.byteLength,O.STREAM_READ),O.readPixels(I,K,G,V,ce.convert(Ge),ce.convert(Ye),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const _t=F!==null?Ue.get(F).__webglFramebuffer:null;_e.bindFramebuffer(O.FRAMEBUFFER,_t);const ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ju(O,ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ge),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ke),O.deleteSync(ct),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,K=0){const G=Math.pow(2,-K),V=Math.floor(M.image.width*G),ge=Math.floor(M.image.height*G),be=I!==null?I.x:0,pe=I!==null?I.y:0;Be.setTexture2D(M,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,be,pe,V,ge),_e.unbindTexture()},this.copyTextureToTexture=function(M,I,K=null,G=null,V=0,ge=0){let be,pe,ye,Re,Ge,Ye,we,Ke,_t;const ct=M.isCompressedTexture?M.mipmaps[ge]:M.image;if(K!==null)be=K.max.x-K.min.x,pe=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Re=K.min.x,Ge=K.min.y,Ye=K.isBox3?K.min.z:0;else{const Qe=Math.pow(2,-V);be=Math.floor(ct.width*Qe),pe=Math.floor(ct.height*Qe),M.isDataArrayTexture?ye=ct.depth:M.isData3DTexture?ye=Math.floor(ct.depth*Qe):ye=1,Re=0,Ge=0,Ye=0}G!==null?(we=G.x,Ke=G.y,_t=G.z):(we=0,Ke=0,_t=0);const lt=ce.convert(I.format),Ft=ce.convert(I.type);let Ee;I.isData3DTexture?(Be.setTexture3D(I,0),Ee=O.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Be.setTexture2DArray(I,0),Ee=O.TEXTURE_2D_ARRAY):(Be.setTexture2D(I,0),Ee=O.TEXTURE_2D),_e.activeTexture(O.TEXTURE0),_e.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,I.flipY),_e.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),_e.pixelStorei(O.UNPACK_ALIGNMENT,I.unpackAlignment);const Vt=_e.getParameter(O.UNPACK_ROW_LENGTH),tt=_e.getParameter(O.UNPACK_IMAGE_HEIGHT),di=_e.getParameter(O.UNPACK_SKIP_PIXELS),Ot=_e.getParameter(O.UNPACK_SKIP_ROWS),Xs=_e.getParameter(O.UNPACK_SKIP_IMAGES);_e.pixelStorei(O.UNPACK_ROW_LENGTH,ct.width),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct.height),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,Re),_e.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,Ye);const Zn=M.isDataArrayTexture||M.isData3DTexture,fi=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){const Qe=Ue.get(M),It=Ue.get(I),cn=Ue.get(Qe.__renderTarget),pt=Ue.get(It.__renderTarget);_e.bindFramebuffer(O.READ_FRAMEBUFFER,cn.__webglFramebuffer),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Rt=0;Rt<ye;Rt++)Zn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(M).__webglTexture,V,Ye+Rt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(I).__webglTexture,ge,_t+Rt)),O.blitFramebuffer(Re,Ge,Re+be,Ge+pe,we,Ke,we+be,Ke+pe,O.DEPTH_BUFFER_BIT,O.NEAREST);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||Ue.has(M)){const Qe=Ue.get(M),It=Ue.get(I);_e.bindFramebuffer(O.READ_FRAMEBUFFER,C),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,Y);for(let cn=0;cn<ye;cn++)Zn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.__webglTexture,V,Ye+cn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qe.__webglTexture,V),fi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.__webglTexture,ge,_t+cn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,It.__webglTexture,ge),V!==0?O.blitFramebuffer(Re,Ge,Re+be,Ge+pe,we,Ke,we+be,Ke+pe,O.COLOR_BUFFER_BIT,O.NEAREST):fi?O.copyTexSubImage3D(Ee,ge,we,Ke,_t+cn,Re,Ge,be,pe):O.copyTexSubImage2D(Ee,ge,we,Ke,Re,Ge,be,pe);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else fi?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(Ee,ge,we,Ke,_t,be,pe,ye,lt,Ft,ct.data):I.isCompressedArrayTexture?O.compressedTexSubImage3D(Ee,ge,we,Ke,_t,be,pe,ye,lt,ct.data):O.texSubImage3D(Ee,ge,we,Ke,_t,be,pe,ye,lt,Ft,ct):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ge,we,Ke,be,pe,lt,Ft,ct.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ge,we,Ke,ct.width,ct.height,lt,ct.data):O.texSubImage2D(O.TEXTURE_2D,ge,we,Ke,be,pe,lt,Ft,ct);_e.pixelStorei(O.UNPACK_ROW_LENGTH,Vt),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,tt),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,di),_e.pixelStorei(O.UNPACK_SKIP_ROWS,Ot),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,Xs),ge===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&O.generateMipmap(Ee),_e.unbindTexture()},this.initRenderTarget=function(M){Ue.get(M).__webglFramebuffer===void 0&&Be.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Be.setTextureCube(M,0):M.isData3DTexture?Be.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Be.setTexture2DArray(M,0):Be.setTexture2D(M,0),_e.unbindTexture()},this.resetState=function(){Z=0,q=0,F=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const mc=10,e_=350,Hi=56;class t_{constructor(e,t){this.el=e,this.stickBase=t,this.stickKnob=t.querySelector(".knob"),e.addEventListener("pointerdown",i=>this.down(i)),window.addEventListener("pointermove",i=>this.move(i),{passive:!1}),window.addEventListener("pointerup",i=>this.up(i,!1)),window.addEventListener("pointercancel",i=>this.up(i,!0)),window.addEventListener("keydown",i=>this.key(i,!0)),window.addEventListener("keyup",i=>this.key(i,!1)),window.addEventListener("blur",()=>this.clear()),e.addEventListener("contextmenu",i=>i.preventDefault())}enabled=!1;keys=new Set;ptrs=new Map;lookDX=0;lookDY=0;stick={x:0,y:0};pull=0;onTap=()=>{};onInteractKey=()=>{};onPauseKey=()=>{};onCardKey=()=>{};onOtherKey=()=>!1;stickBase;stickKnob;down(e){if(!this.enabled)return;e.preventDefault();const t=this.el.getBoundingClientRect(),i=e.pointerType!=="mouse",s=[...this.ptrs.values()].some(o=>o.kind==="stick"),a=i&&e.clientX<t.width*.5&&!s?"stick":"look";if(!(e.pointerType==="mouse"&&e.button!==0)){this.ptrs.set(e.pointerId,{id:e.pointerId,kind:a,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,t0:e.timeStamp,moved:0,type:e.pointerType});try{this.el.setPointerCapture(e.pointerId)}catch{}a==="stick"&&(this.stickBase.classList.add("active"),this.stickBase.style.left=e.clientX-Hi+"px",this.stickBase.style.top=e.clientY-Hi+"px",this.stickBase.style.bottom="auto",this.setKnob(0,0))}}move(e){const t=this.ptrs.get(e.pointerId);if(!t)return;const i=e.clientX-t.x,s=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,t.moved=Math.max(t.moved,Math.hypot(t.x-t.x0,t.y-t.y0)),t.kind==="look"){if(t.moved>mc||t.type==="mouse"){const r=t.type==="mouse"?.0036:.0055;this.lookDX+=i*r,this.lookDY+=s*r}}else{let r=(t.x-t.x0)/Hi,a=(t.y-t.y0)/Hi;const o=Math.hypot(r,a);this.pull=o,o>1&&(r/=o,a/=o),this.stick.x=r,this.stick.y=a,this.setKnob(r*Hi,a*Hi)}}up(e,t){const i=this.ptrs.get(e.pointerId);if(!i)return;this.ptrs.delete(e.pointerId),i.kind==="stick"&&this.resetStick();const s=e.timeStamp-i.t0<e_||i.type==="mouse";!t&&this.enabled&&i.kind==="look"&&i.moved<=mc&&s&&this.onTap(e.clientX,e.clientY)}key(e,t){const i=e.key.toLowerCase();if(t&&!e.repeat){if(i==="escape"||i==="p"){this.onPauseKey();return}if(!this.enabled)return;if(this.onOtherKey(i)){e.preventDefault();return}if(i==="e"||i==="enter"){this.onInteractKey();return}if(i==="c"||i==="tab"){e.preventDefault(),this.onCardKey();return}}!this.enabled&&t||["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(i)&&(t?this.keys.add(i):this.keys.delete(i),e.preventDefault())}setKnob(e,t){this.stickKnob.style.transform=`translate(${e}px, ${t}px)`}resetStick(){this.stick.x=this.stick.y=this.pull=0,this.setKnob(0,0),this.stickBase.classList.remove("active"),this.stickBase.style.left="",this.stickBase.style.top="",this.stickBase.style.bottom=""}get moveVec(){let e=0,t=0;(this.keys.has("w")||this.keys.has("arrowup"))&&(t+=1),(this.keys.has("s")||this.keys.has("arrowdown"))&&(t-=1),this.keys.has("d")&&(e+=1),this.keys.has("a")&&(e-=1),e+=this.stick.x,t-=this.stick.y;const i=Math.hypot(e,t);return i>1&&(e/=i,t/=i),{x:e,y:t}}get keyTurn(){return(this.keys.has("arrowright")?1:0)-(this.keys.has("arrowleft")?1:0)}consumeLook(){const e={dx:this.lookDX,dy:this.lookDY};return this.lookDX=this.lookDY=0,e}clear(){this.keys.clear();for(const e of this.ptrs.values())try{this.el.releasePointerCapture(e.id)}catch{}this.ptrs.clear(),this.lookDX=this.lookDY=0,this.resetStick()}setEnabled(e){this.enabled!==e&&this.clear(),this.enabled=e}get activePointers(){return this.ptrs.size}}class Dh{constructor(e,t,i){this.box=e,this.w=t,this.h=i,this.fit()}k=1;cx=0;cz=0;get least(){return Math.min(this.w/(this.box.x1-this.box.x0),this.h/(this.box.z1-this.box.z0))*.94}fit(){this.k=this.least,this.cx=(this.box.x0+this.box.x1)/2,this.cz=(this.box.z0+this.box.z1)/2}size(e,t){this.w=e,this.h=t,this.k=Math.max(this.k,this.least),this.hold()}toScreen(e){return{x:this.w/2+(e.x-this.cx)*this.k,y:this.h/2-(e.z-this.cz)*this.k}}toWorld(e){return{x:this.cx+(e.x-this.w/2)/this.k,z:this.cz-(e.y-this.h/2)/this.k}}drag(e,t){this.cx-=e/this.k,this.cz+=t/this.k,this.hold()}zoom(e,t){const i=this.toWorld(t);this.k=Math.max(this.least,Math.min(this.least*12,this.k*e));const s=this.toWorld(t);this.cx+=i.x-s.x,this.cz+=i.z-s.z,this.hold()}hold(){const e=(t,i,s,r)=>s-i<=r?(i+s)/2:Math.max(i+r/2,Math.min(s-r/2,t));this.cx=e(this.cx,this.box.x0,this.box.x1,this.w/this.k),this.cz=e(this.cz,this.box.z0,this.box.z1,this.h/this.k)}}function _o(n,e){let t=1/0;for(let i=1;i<e.length;i++){const s=e[i-1],r=e[i],a=r.x-s.x,o=r.z-s.z,c=Math.max(0,Math.min(1,((n.x-s.x)*a+(n.z-s.z)*o)/(a*a+o*o||1)));t=Math.min(t,Math.hypot(n.x-s.x-a*c,n.z-s.z-o*c))}return t}function gc(n,e,t="",i=14){let s="",r=i;for(const a of e){if(!a.name)continue;const o=_o(n,a.line)-(a.name===t?2.5:0);o<r&&(r=o,s=a.name)}return s}const Zt=(n,...e)=>({h:n,ring:e}),n_={credit:null,box:{x0:-104,x1:104,z0:-84,z1:84},start:{x:1,z:-40,face:0},bike:{x:4,z:-36,face:0},roads:[{name:"North Row",w:11,line:[[-84,64],[84,64]]},{name:"South Row",w:11,line:[[-84,-64],[84,-64]]},{name:"Mill Side",w:11,line:[[-84,-64],[-84,64]]},{name:"Orchard Side",w:11,line:[[84,-64],[84,64]]},{name:"Long Street",w:10,line:[[1,-64],[1,-20],[3,20],[1,64]]},{name:"Cross Lane",w:9,line:[[-84,0],[2,0],[84,2]]},{name:"Needle Passage",w:3,line:[[-42,0],[-40,64]]}],open:[{name:"Old Square",ring:[[7,-57],[77,-57],[77,-4],[7,-5]]}],houses:[Zt(10,[-104,70],[104,70],[104,84],[-104,84]),Zt(9,[-104,-84],[104,-84],[104,-70],[-104,-70]),Zt(11,[-104,-72],[-90,-72],[-90,72],[-104,72]),Zt(9.5,[90,-72],[104,-72],[104,72],[90,72]),Zt(9,[-78,5],[-44,5],[-43,28],[-78,28]),Zt(12,[-78,28.5],[-43,28.5],[-42,58],[-60,58],[-60,42],[-78,42]),Zt(8,[-40,5],[-5,5],[-3,20],[-3,30],[-39,30]),Zt(10,[-39,31],[-3,31],[-4,58],[-38,58]),Zt(9,[-78,-58],[-40,-58],[-40,-5],[-52,-5],[-52,-40],[-66,-40],[-66,-5],[-78,-5]),Zt(13,[-36,-58],[-5,-58],[-5,-34],[-20,-26],[-36,-34]),Zt(8,[-36,-24],[-20,-17],[-5,-24],[-5,-5],[-36,-5]),{h:24,name:"The Tall Hall",ring:[[12,10],[66,12],[66,26],[62,26],[62,30],[12,29]]},Zt(9,[10,36],[40,36],[40,58],[8,58]),Zt(11,[48,37],[78,40],[78,58],[48,58]),Zt(4,[36,-36],[48,-36],[50,-28],[42,-24],[34,-28])]},jt={cruise:4.2,fast:5.6,go:1.9,coast:.7,brake:4.2,turn:2.6,side:3.6,r:.45,lean:.42,reach:1.7,off:1.4},_c=n=>(n%=Math.PI*2,n>Math.PI?n-Math.PI*2:n<-Math.PI?n+Math.PI*2:n);class i_{x=0;z=0;face=0;v=0;lean=0;wheel=0;pedal=0;ridden=!1;place(e,t,i){Object.assign(this,{x:e,z:t,face:i,v:0,lean:0})}update(e,t,i,s){e=Math.min(e,.1);const r=t?Math.min(1,Math.hypot(t.x,t.z)):0;let a=0,o=!1;if(r>.05){const x=_c(Math.atan2(t.x,t.z)-this.face);if(o=Math.abs(x)>2.3&&this.v>.6,!o){const p=Math.min(jt.turn,jt.side/Math.max(this.v,.8))*e;a=Math.max(-p,Math.min(p,x*Math.min(1,e*6))),this.face=_c(this.face+a)}const m=(i?jt.fast:jt.cruise)*r*(Math.abs(x)>1?.55:1);this.v=o?Math.max(0,this.v-jt.brake*e):this.v<m?Math.min(m,this.v+jt.go*e):Math.max(m,this.v-jt.coast*2*e)}else this.v=Math.max(0,this.v-jt.coast*e);const c=Math.sin(this.face),l=Math.cos(this.face),u=this.x,d=this.z,h=s.move(this,c*this.v*e,l*this.v*e,jt.r);this.x=h.x,this.z=h.z;const f=Math.hypot(h.x-u,h.z-d);if(h.hit){const x=-(c*h.hit.x+l*h.hit.z);x>0&&(this.v*=Math.max(0,1-x*x*Math.min(1,e*14)))}this.wheel+=f/.34,r>.05&&!o&&(this.pedal+=f/.9);const g=e?Math.max(-.42,Math.min(jt.lean,this.v*a/e/9.8)):0;this.lean+=(g-this.lean)*Math.min(1,e*7)}canMount(e){return!this.ridden&&Math.hypot(e.x-this.x,e.z-this.z)<=jt.reach}mount(){this.ridden=!0,this.v=0}canLeave(){return this.ridden&&this.v<=jt.off}leave(e,t=.3){if(!this.canLeave())return null;for(const[i,s]of[[-Math.PI/2,.75],[Math.PI/2,.75],[Math.PI,1.3]]){const r=this.x+Math.sin(this.face+i)*s,a=this.z+Math.cos(this.face+i)*s;if(!e.push(r,a,t).hit&&!e.inside(r,a))return this.ridden=!1,this.v=0,{x:r,z:a}}return null}}const kn={walk:3.2,run:5.8,far:1.45,up:3.5,g:10.5,land:.16,wind:.08};class s_{run=0;hop=0;vy=0;rest=0;crouch=0;get air(){return this.hop>0||this.vy>0||this.crouch>0}get wind(){return this.crouch>0}get up(){return this.vy}get squat(){return this.rest/kn.land}jump(){return this.air||this.rest>0?!1:(this.crouch=kn.wind,!0)}update(e,t,i,s){const r=t&&i&&s?1:0,a=1-Math.exp(-e*(r?6:10));if(this.run+=(r-this.run)*a,Math.abs(r-this.run)<.004&&(this.run=r),this.rest=Math.max(0,this.rest-e),!this.air)return;let o=Math.min(e,.25);if(this.crouch>0){const c=Math.min(o,this.crouch);if(this.crouch-=c,o-=c,this.crouch>1e-6)return;this.crouch=0,this.vy=kn.up}for(;o>0;){const c=Math.min(o,.01);if(this.vy-=kn.g*c,this.hop+=this.vy*c,o-=c,this.hop<=0){this.hop=0,this.vy=0,this.rest=kn.land;break}}}get speed(){return kn.walk+(kn.run-kn.walk)*this.run}stop(){this.run=this.hop=this.vy=this.rest=this.crouch=0}}const vr=(n,e,t)=>(e.x-n.x)*(t.z-n.z)-(e.z-n.z)*(t.x-n.x),Nh=n=>Math.sign(n.reduce((e,t,i)=>{const s=n[(i+1)%n.length];return e+t.x*s.z-s.x*t.z},0))||1;function xo(n){const e=n.map((i,s)=>s);Nh(n)<0&&e.reverse();const t=[];for(;e.length>3;){let i=-1;for(let s=0;s<e.length;s++){const r=n[e[(s+e.length-1)%e.length]],a=n[e[s]],o=n[e[(s+1)%e.length]];if(!(vr(r,a,o)<=1e-9)&&!e.some(c=>{const l=n[c];return l!==r&&l!==a&&l!==o&&vr(r,a,l)>=0&&vr(a,o,l)>=0&&vr(o,r,l)>=0})){i=s;break}}i<0&&(i=0),t.push(e[(i+e.length-1)%e.length],e[i],e[(i+1)%e.length]),e.splice(i,1)}return t.concat(e)}function vo(n,e){const t=[],i=[],s=[],r=Nh(n)<0?[...n].reverse():n;let a=0;r.forEach((c,l)=>{const u=r[(l+1)%r.length],d=t.length/3,h=Math.hypot(u.x-c.x,u.z-c.z);t.push(c.x,0,-c.z,u.x,0,-u.z,u.x,e,-u.z,c.x,e,-c.z),i.push(a,0,a+h,0,a+h,e,a,e),a+=h,s.push(d,d+1,d+2,d,d+2,d+3)});const o=t.length/3;for(const c of r)t.push(c.x,e,-c.z),i.push(c.x,c.z);for(const c of xo(r))s.push(o+c);return{pos:t,uv:i,index:s}}const ti=8,xc=(n,e)=>n*100003+e,vc=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){const a=n[s],o=n[r];a.z>t!=o.z>t&&e<(o.x-a.x)*(t-a.z)/(o.z-a.z)+a.x&&(i=!i)}return i};class Uh{grid=new Map;rings=[];constructor(e){for(const t of e)this.add(t)}add(e,t=[]){if(e.length<3)return;const i=e.map(r=>r.x),s=e.map(r=>r.z);this.rings.push({ring:e,holes:t,x0:Math.min(...i),x1:Math.max(...i),z0:Math.min(...s),z1:Math.max(...s)});for(const r of[e,...t])r.forEach((a,o)=>{const c=r[(o+1)%r.length],l={a,b:c};if(!(a.x===c.x&&a.z===c.z))for(let u=Math.floor(Math.min(a.x,c.x)/ti);u<=Math.floor(Math.max(a.x,c.x)/ti);u++)for(let d=Math.floor(Math.min(a.z,c.z)/ti);d<=Math.floor(Math.max(a.z,c.z)/ti);d++){const h=xc(u,d),f=this.grid.get(h);f?f.push(l):this.grid.set(h,[l])}})}near(e,t,i){const s=new Set;for(let r=Math.floor((e-i)/ti);r<=Math.floor((e+i)/ti);r++)for(let a=Math.floor((t-i)/ti);a<=Math.floor((t+i)/ti);a++)for(const o of this.grid.get(xc(r,a))??[])s.add(o);return s}inside(e,t){return this.rings.some(i=>e<i.x0||e>i.x1||t<i.z0||t>i.z1?!1:vc(i.ring,e,t)&&!i.holes.some(s=>vc(s,e,t)))}push(e,t,i){let s=null;for(let r=0;r<4;r++){let a=!1;for(const{a:o,b:c}of this.near(e,t,i)){const l=c.x-o.x,u=c.z-o.z,d=Math.max(0,Math.min(1,((e-o.x)*l+(t-o.z)*u)/(l*l+u*u))),h=e-o.x-l*d,f=t-o.z-u*d,g=Math.hypot(h,f);if(g>=i-1e-6)continue;const x=Math.hypot(l,u),m=g>1e-6?h/g:u/x,p=g>1e-6?f/g:-l/x;e+=m*(i-g),t+=p*(i-g),s={x:m,z:p},a=!0}if(!a)break}return{x:e,z:t,hit:s}}reach(e,t,i=.2){const s=t.x-e.x,r=t.z-e.z,a=Math.hypot(s,r);if(a<1e-6)return 1;let o=1;for(const c of this.near((e.x+t.x)/2,(e.z+t.z)/2,a/2+i)){const l=c.b.x-c.a.x,u=c.b.z-c.a.z,d=s*u-r*l;if(Math.abs(d)<1e-9)continue;const h=c.a.x-e.x,f=c.a.z-e.z,g=(h*u-f*l)/d,x=(h*r-f*s)/d,m=i/Math.hypot(l,u),p=Math.abs(d)/(a*Math.hypot(l,u));g<0||x<-m||x>1+m||(o=Math.min(o,g-i/Math.max(p,.2)/a))}return Math.max(0,o)}move(e,t,i,s){let{x:r,z:a}=e,o=null;const c=Math.max(1,Math.ceil(Math.hypot(t,i)/(s*.5)));for(let l=0;l<c;l++){const u=this.push(r+t/c,a+i/c,s);if(this.inside(u.x,u.z))return{x:r,z:a,hit:o??{x:-Math.sign(t),z:-Math.sign(i)}};r=u.x,a=u.z,o=u.hit??o}return{x:r,z:a,hit:o}}}const Dt=n=>n.map(([e,t])=>({x:e,z:t})),r_=n=>{const e=new Uh([]);for(const t of n.houses)e.add(Dt(t.ring),(t.holes??[]).map(Dt));for(const t of n.fences??[])for(const i of Fh(t))e.add(i);for(const[t,i]of n.trees??[])e.add([{x:t-.25,z:i-.25},{x:t+.25,z:i-.25},{x:t+.25,z:i+.25},{x:t-.25,z:i+.25}]);return e},Mc=n=>/Chapel|Saint|\bSt\b|Trinity|screen/.test(n.name??""),Fh=n=>n.line.slice(1).flatMap((e,t)=>{const i=n.line[t],s=Math.hypot(e[0]-i[0],e[1]-i[1]);if(s<.05)return[];const r=(e[0]-i[0])/s*.15,a=(e[1]-i[1])/s*.15;return[[{x:i[0]-r-a,z:i[1]-a+r},{x:i[0]-r+a,z:i[1]-a-r},{x:e[0]+r+a,z:e[1]+a-r},{x:e[0]+r-a,z:e[1]+a+r}]]}),a_=n=>n.roads.map(e=>({name:e.name,line:Dt(e.line)})),Oh=()=>({pos:[],uv:[],index:[],tint:[]}),Sa=()=>({...Oh(),look:[],span:[]}),Sc=[[0,[1,.96,.86]],[0,[.92,.88,.78]],[1,[.95,.9,.86]],[0,[1.04,1,.92]],[3,[1,.99,.95]],[2,[.96,.93,.86]],[1,[.86,.76,.7]],[3,[.95,.9,.78]],[0,[.84,.8,.72]]],Ar=[1,.96,.88],o_=(n,e,t,i,s)=>n.roads.some(r=>r.name&&r.w>=5&&r.line.slice(1).some((a,o)=>{const c=r.line[o],l=a[0]-c[0],u=a[1]-c[1],d=Math.max(0,Math.min(1,((e-c[0])*l+(t-c[1])*u)/(l*l+u*u||1))),h=c[0]+l*d-e,f=c[1]+u*d-t,g=Math.hypot(h,f);return g<r.w/2+7&&(h*i+f*s)/(g||1)>.75})),fs=55;function l_(n,e,t,i){const s=n.roof;if(!s)return;const r=s.v.length/s.w,a=new Uh([]);a.add(Dt(n.ring),(n.holes??[]).map(Dt));const o=e.pos.length/3,c=[],l=(d,h)=>{if(d<0||h<0||d+1>=s.w||h+1>=r)return 0;const f=h*s.w+d,g=[f,f+1,f+s.w+1,f+s.w];if(!g.every(m=>c[m]))return 0;const x=g.map(m=>s.v[m]).sort((m,p)=>m-p);return x[2]>fs?x[2]:0},u=d=>n.h+d/10;for(let d=0;d<r;d++)for(let h=0;h<s.w;h++){const f=s.x+h*s.s,g=s.z+d*s.s;c.push(a.inside(f,g)),e.pos.push(f,n.h+Math.min(fs,s.v[d*s.w+h])/10+.03,-g),e.uv.push(f,g),e.tint.push(i,i*.97,i*.92)}for(let d=0;d+1<r;d++)for(let h=0;h+1<s.w;h++){const f=d*s.w+h,g=[f,f+1,f+s.w+1,f+s.w],x=g.every(m=>c[m])?l(h,d):0;if(x){const m=s.x+h*s.s,p=s.z+d*s.s,y=m+s.s,w=p+s.s,S=u(x),A=T=>{const _=t.pos.length/3;for(const b of T)t.pos.push(b[0],b[1],-b[2]),t.uv.push(b[0]+b[2],b[1]),t.tint.push(i*Ar[0],i*Ar[1],i*Ar[2]),t.look.push(2,0,30,0),t.span.push(0,2,0);t.index.push(_,_+1,_+2,_,_+2,_+3)};A([[m,S,p],[y,S,p],[y,S,w],[m,S,w]]);for(const[T,_,b,L]of[[0,-1,[m,p],[y,p]],[1,0,[y,p],[y,w]],[0,1,[y,w],[m,w]],[-1,0,[m,w],[m,p]]]){const R=l(h+T,d+_);if(R<x){const N=R?u(R):n.h;A([[b[0],N,b[1]],[L[0],N,L[1]],[L[0],S,L[1]],[b[0],S,b[1]]])}}continue}if(!(!g.every(m=>c[m])||!g.some(m=>s.v[m]>1))){if(g.some(m=>s.v[m]>fs)){const m=Math.min(...g.map(y=>s.v[y])),p=e.pos.length/3;for(const y of g){const w=s.x+y%s.w*s.s,S=s.z+Math.floor(y/s.w)*s.s;e.pos.push(w,n.h+(s.v[y]>fs?Math.min(m,fs):s.v[y])/10+.03,-S),e.uv.push(w,S),e.tint.push(i,i*.97,i*.92)}e.index.push(p,p+1,p+2,p,p+2,p+3);continue}e.index.push(o+g[0],o+g[1],o+g[2],o+g[0],o+g[2],o+g[3])}}}const c_=["King's College Chapel","Wilkins' screen"],Mr={x0:-37.8,x1:-26,z0:253,z1:267.6},h_=(n,e)=>n>Mr.x0&&n<Mr.x1&&e>Mr.z0&&e<Mr.z1;function u_(n,e=50){const t=new Map;return n.houses.forEach((i,s)=>{if(i.name&&c_.includes(i.name))return;const r=Dt(i.ring),a=r.reduce((b,L)=>b+L.x,0)/r.length,o=r.reduce((b,L)=>b+L.z,0)/r.length,c=Math.floor(a/e),l=Math.floor(o/e),u=`${c},${l}`;let d=t.get(u);d||t.set(u,d={x:(c+.5)*e,z:(l+.5)*e,wall:Sa(),stone:Sa(),plain:Sa(),roof:Oh()});const h=vo(r,i.h),f=(i.holes??[]).map(Dt),g=r.length*4,x=.86+s*7919%13/13*.14,[m,p]=i.name||i.college?[2,Ar]:Sc[(s*31+7)%Sc.length],y=Mc(i)?d.stone:d.wall,w=(b,L,R,N,U,W=[1,.97,.92])=>{const C=b.pos.length/3-L;b.pos.push(...h.pos.slice(L*3,R*3)),b.uv.push(...h.uv.slice(L*2,R*2));const Y=h.index.slice(N,U);for(let Z=0;Z<Y.length;Z+=3)Y.slice(Z,Z+3).every(q=>h_(h.pos[q*3],-h.pos[q*3+2]))||b.index.push(Y[Z]+C,Y[Z+1]+C,Y[Z+2]+C);for(let Z=L;Z<R;Z++)b.tint.push(x*W[0],x*W[1],x*W[2])};l_(i,d.roof,d.plain,x);const S=(b,L,R,N=1)=>{for(let U=0;U<R;U++){const[W,,C,Y,,Z]=b.slice(U*12,U*12+6),q=L[U*8+2]-L[U*8],F=(Z-C)/(q||1)*-N,D=(Y-W)/(q||1)*-N,B=!i.name&&!i.college&&N>0&&q>3.6&&i.h>5.5&&o_(n,(W+Y)/2,-(C+Z)/2,F,D)?1:0;for(let X=0;X<4;X++)y.look.push(m,Mc(i)?2:1,i.h,s%97),y.span.push(L[U*8],q,B)}};if(w(y,0,g,0,r.length*6,p),S(h.pos,h.uv,r.length),!f.length)return w(d.roof,g,g+r.length,r.length*6,h.index.length);for(const b of f){const L=vo(b,i.h),R=b.length,N=y.pos.length/3;y.pos.push(...L.pos.slice(0,R*12)),y.uv.push(...L.uv.slice(0,R*8)),S(L.pos,L.uv,R,-1);for(let U=0;U<R*6;U+=3)y.index.push(N+L.index[U],N+L.index[U+2],N+L.index[U+1]);for(let U=0;U<R*4;U++)y.tint.push(x*p[0],x*p[1],x*p[2])}const A=b=>b.map(L=>new Je(L.x,L.z)),T=[r,...f].flat(),_=d.roof.pos.length/3;for(const b of T)d.roof.pos.push(b.x,i.h,-b.z),d.roof.uv.push(b.x,b.z),d.roof.tint.push(x,x*.97,x*.92);for(const[b,L,R]of Bo.triangulateShape(A(r),f.map(A))){const[N,U,W]=[T[b],T[L],T[R]],C=(U.x-N.x)*(W.z-N.z)-(U.z-N.z)*(W.x-N.x)>0;d.roof.index.push(_+b,_+(C?L:R),_+(C?R:L))}}),[...t.values()]}const yc=.3,ya={walk:{y:1.55,far:4.6},ride:{y:1.75,far:6.2}},vs={min:-.95,max:.12,up:.9,rest:-.24},ps=n=>(n%=Math.PI*2,n>Math.PI?n-Math.PI*2:n<-Math.PI?n+Math.PI*2:n);class d_{constructor(e){this.block=e,this.walls=r_(e),this.roads=a_(e),this.x=e.start.x,this.z=e.start.z,this.face=this.yaw=e.start.face,this.bike.place(e.bike.x,e.bike.z,e.bike.face),this.where=gc(this,this.roads)}walls;roads;legs=new s_;bike=new i_;x;z;face;vx=0;vz=0;stride=0;yaw;pitch=vs.rest;dist=ya.walk.far;where="";first=!1;stopping=!1;stuck=!1;still=9;seen=0;get riding(){return this.bike.ridden}get speed(){return this.riding?this.bike.v:Math.hypot(this.vx,this.vz)}get offer(){return this.riding?"off":this.bike.canMount(this)||this.close?"ride":null}get close(){return this.seen>0&&Math.hypot(this.x-this.bike.x,this.z-this.bike.z)<3.4}press(){this.riding?(this.stopping=!this.stopping,this.stuck=!1):this.offer==="ride"&&(this.seen=0,this.bike.mount(),this.legs.stop(),this.x=this.bike.x,this.z=this.bike.z,this.vx=this.vz=0)}update(e,t){e=Math.min(e,.1),this.still=t.dx||t.dy?0:this.still+e,this.yaw=ps(this.yaw+t.dx),this.pitch=Math.max(vs.min,Math.min(this.first?vs.up:vs.max,this.pitch-t.dy));const i=Math.sin(this.yaw),s=Math.cos(this.yaw),r={x:i*t.y+s*t.x,z:s*t.y-i*t.x},a=Math.hypot(r.x,r.z)>.05,o=t.pull>kn.far;if(this.riding){const u=this.bike;if(u.update(e,a&&!this.stopping?r:null,o,this.walls),this.stopping){u.v=Math.max(0,u.v-jt.brake*e);const d=u.leave(this.walls,yc);d?(this.x=d.x,this.z=d.z,this.face=u.face,this.stopping=!1):u.v===0&&(this.stopping=!1,this.stuck=!0)}this.riding&&(this.x=u.x,this.z=u.z,this.face=u.face)}else{this.legs.update(e,o,a,!0);const u=this.legs.speed,d=1-Math.exp(-e*(a?9:13));this.vx+=(r.x*u-this.vx)*d,this.vz+=(r.z*u-this.vz)*d,!a&&this.speed<.03&&(this.vx=this.vz=0);const h=this.walls.move(this,this.vx*e,this.vz*e,yc),f=Math.hypot(h.x-this.x,h.z-this.z);this.stride+=f,this.x=h.x,this.z=h.z,this.speed>.15&&(this.face=ps(this.face+Math.max(-9.5*e,Math.min(9.5*e,ps(Math.atan2(this.vx,this.vz)-this.face)*Math.min(1,e*12)))))}const c=ps(this.face-this.yaw);this.still>.9&&this.speed>.6&&Math.abs(c)<2.2&&(this.yaw=ps(this.yaw+c*Math.min(1,e*(this.riding?2.2:.9)))),this.seen=this.bike.canMount(this)?2.5:Math.max(0,this.seen-e);const l=this.room();this.dist=l<this.dist?l:this.dist+(l-this.dist)*Math.min(1,e*3.5),this.where=gc(this,this.roads,this.where)||""}get eye(){return this.riding?ya.ride:ya.walk}room(){const e=this.eye,t=e.far*Math.cos(this.pitch);return e.far*this.walls.reach(this,{x:this.x-Math.sin(this.yaw)*t,z:this.z-Math.cos(this.yaw)*t},.2)}get camera(){if(this.first){const i=this.riding?-.3:.12,s=this.riding?1.52:1.6+this.legs.hop,r=this.x+Math.sin(this.yaw)*i,a=this.z+Math.cos(this.yaw)*i,o=Math.cos(this.pitch);return{x:r,y:s,z:a,to:{x:r+Math.sin(this.yaw)*o,y:s+Math.sin(this.pitch),z:a+Math.cos(this.yaw)*o}}}const e=this.eye.y,t=Math.cos(this.pitch)*this.dist;return{x:this.x-Math.sin(this.yaw)*t,y:Math.max(.35,e-Math.sin(this.pitch)*this.dist),z:this.z-Math.cos(this.yaw)*t,to:{x:this.x,y:e,z:this.z}}}}const ms=(n,e,t,i=!1)=>{n.beginPath(),Dt(t).forEach((s,r)=>{const a=e.toScreen(s);r?n.lineTo(a.x,a.y):n.moveTo(a.x,a.y)}),i&&n.closePath()};function kh(n,e,t,i,s,r,a=[]){const o=n.canvas.width/e.w;n.setTransform(o,0,0,o,0,0),n.fillStyle="#e9e3d3",n.fillRect(0,0,e.w,e.h),n.lineCap=n.lineJoin="round",n.fillStyle="#c9d6a8";for(const l of t.green??[])ms(n,e,l,!0),n.fill();n.fillStyle="#fffaf0";for(const l of t.open)ms(n,e,l.ring,!0),n.fill();n.strokeStyle="#fffaf0";for(const l of t.roads)ms(n,e,l.line),n.lineWidth=Math.max(1.5,l.w*e.k),n.stroke();for(const l of t.houses){ms(n,e,l.ring,!0);for(const u of l.holes??[])Dt(u).forEach((d,h)=>{const f=e.toScreen(d);h?n.lineTo(f.x,f.y):n.moveTo(f.x,f.y)}),n.closePath();n.fillStyle=l.name?"#c08a5a":"#c4b8a0",n.fill("evenodd")}n.lineWidth=Math.max(1,.4*e.k);for(const l of t.fences??[])ms(n,e,l.line),n.strokeStyle=l.kind==="hedge"?"#5f7d49":l.kind==="board"?"#c2702b":"#9a8b70",n.stroke();r!==null&&f_(n,e,t,i,r,a);for(const l of a){const u=e.toScreen(l);n.fillStyle=l.color,n.strokeStyle="#fffaf0",n.lineWidth=2,n.beginPath(),n.arc(u.x,u.y,6,0,7),n.fill(),n.stroke()}if(s){const l=e.toScreen(s);n.fillStyle="#1f7a5c",n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.arc(l.x,l.y,5.5,0,7),n.fill(),n.stroke()}const c=e.toScreen(i);n.save(),n.translate(c.x,c.y),n.rotate(i.yaw),n.beginPath(),n.moveTo(0,-11),n.lineTo(7.5,8),n.lineTo(0,4),n.lineTo(-7.5,8),n.closePath(),n.fillStyle="#c2352b",n.strokeStyle="#fff",n.lineWidth=2.5,n.stroke(),n.fill(),n.restore()}const bc=n=>n.reduce((e,t,i)=>i?e+Math.hypot(t[0]-n[i-1][0],t[1]-n[i-1][1]):0,0);function f_(n,e,t,i,s,r){const a=e.toScreen(i),o=[{...a,r:16},{x:e.w-45,y:36,r:40},{x:e.w-90,y:e.h-12,r:16},{x:e.w-190,y:e.h-12,r:16}];n.textAlign="center",n.textBaseline="middle",n.lineWidth=4,n.strokeStyle="#fffaf0",n.fillStyle="#2b2a33";const c=(f,g)=>{const x=n.measureText(f).width/2;for(const[m,p,y]of g){const w=[];for(let S=-x;S<=x+.1;S+=Math.max(6,x/6))w.push({x:m+Math.cos(y)*S,y:p+Math.sin(y)*S,r:9});if(!w.some(S=>S.x<8||S.y<10||S.x>e.w-8||S.y>e.h-10||o.some(A=>Math.hypot(A.x-S.x,A.y-S.y)<A.r+S.r)))return o.push(...w),n.save(),n.translate(m,p),n.rotate(y),n.strokeText(f,0,0),n.fillText(f,0,0),n.restore(),!0}return!1},l=(f,g)=>{const x=Dt(f).map(T=>e.toScreen(T)),m=x.map(T=>T.x),p=x.map(T=>T.y),y=n.measureText(g).width/2+12,w=Math.max(y,Math.min(e.w-y,(Math.min(...m)+Math.max(...m))/2)),S=(Math.min(...p)+Math.max(...p))/2,A=(Math.max(...p)-Math.min(...p))/2+12;return[[w,S,0],[w,S-A,0],[w,S+A,0],[w-y,S,0],[w+y,S,0]]},u=f=>Math.abs(f.reduce((g,x,m)=>{const p=f[(m+1)%f.length];return g+x[0]*p[1]-p[0]*x[1]},0));n.font="600 14px system-ui, sans-serif";const d=new Set,h=f=>{n.font="13px system-ui, sans-serif";for(const g of[...f].sort((x,m)=>m.w-x.w||bc(m.line)-bc(x.line))){if(d.has(g.name))continue;const x=[];for(let m=1;m<g.line.length;m++){const[p,y]=[g.line[m-1],g.line[m]].map(([S,A])=>e.toScreen({x:S,z:A}));let w=Math.atan2(y.y-p.y,y.x-p.x);w>Math.PI/2&&(w-=Math.PI),w<-Math.PI/2&&(w+=Math.PI);for(const S of[.5,.2,.8])x.push([p.x+(y.x-p.x)*S,p.y+(y.y-p.y)*S,w])}c(g.name,x)&&d.add(g.name)}};for(const f of r){const g=e.toScreen(f);o.push({...g,r:9})}n.font="700 15px system-ui, sans-serif";for(const f of r){const g=e.toScreen(f),x=n.measureText(f.name).width/2+20;c(f.name,[[g.x+x,g.y,0],[g.x-x,g.y,0],[g.x,g.y-20,0],[g.x,g.y+20,0],[g.x+x+8,g.y-14,0],[g.x+x+8,g.y+14,0],[g.x-x-24,g.y,0]])}h(t.roads.filter(f=>f.name&&f.name===s)),n.font="600 14px system-ui, sans-serif";for(const f of t.houses.filter(g=>g.name).sort((g,x)=>u(x.ring)*x.h-u(g.ring)*g.h)){const g=f.name.split(",")[0];!d.has(g)&&c(g,l(f.ring,g))&&d.add(g)}h(t.roads.filter(f=>f.name));for(const f of t.open)f.name&&!d.has(f.name)&&c(f.name,l(f.ring,f.name))&&d.add(f.name)}async function p_(n="./skin/"){const e=async m=>{const p=new Image;return p.src=`${n}${m}.jpg`,await p.decode(),p},[t,i,s,r,a,o,c]=await Promise.all(["yellow","red","stone","paving","asphalt","slate","sky"].map(e)),l=512,u=document.createElement("canvas");u.width=u.height=l;const d=u.getContext("2d",{willReadFrequently:!0}),h=new Uint8Array(l*l*4*3);[t,i,s].forEach((m,p)=>{d.drawImage(m,0,0,l,l),h.set(d.getImageData(0,0,l,l).data,p*l*l*4)});const f=new Fo(h,l,l,3);f.format=gn,f.colorSpace=yt,f.wrapS=f.wrapT=bi,f.minFilter=Gn,f.magFilter=Yt,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0;const g=m=>{const p=new Ut(m);return p.wrapS=p.wrapT=bi,p.colorSpace=yt,p.anisotropy=8,p.needsUpdate=!0,p},x=g(c);return x.wrapT=wn,{walls:f,paving:g(r),asphalt:g(a),slate:g(o),sky:x}}function m_(n){const e={value:0},t=new Yi({vertexColors:!0,roughness:.92}),i=new Yi({vertexColors:!0,roughness:.92,side:fn});return t.onBeforeCompile=s=>{s.uniforms.uWalls={value:n.walls},s.uniforms.uNight=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uv0; attribute vec4 look; attribute vec3 span; varying vec2 vU; varying vec4 vLook; varying vec3 vSpan, vP, vN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU = uv0; vLook = look; vSpan = span; vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normalize(mat3(modelMatrix) * normal);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; uniform sampler2DArray uWalls; uniform float uNight; varying vec2 vU; varying vec4 vLook; varying vec3 vSpan, vP, vN;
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
          float n = max(1., floor(len / 2.55)), cw = len / n, i = min(n - 1., floor(x / cw)), fx = x - (i + .5) * cw, up = H - .65 - g, m = max(1., floor(up / 2.85)), sh = up / m, j = floor((u.y - g) / sh), fy = u.y - g - (j + .5) * sh;
          if (u.y > g && j < m) { vec2 h = vec2(min(.52, cw * .28), min(sh * .33, j > m - 1.5 && m > 2. ? .62 : .92)), q = vec2(fx, fy + .06); float e = inside(q, h); vec2 lint = vec2(fx, fy - h.y + .06 - .13); if (e < 0.) { /* 窗洞:往里凹 13 厘米 */ vec2 p2 = q + d.xy / d.z * .13; float e2 = inside(p2, h); if (e2 > 0.) { base = trim * .52; rough = .9; } else { vec2 a = abs(p2); float frame = max(line(-e2, .055), max(line(a.y, .035), max(line(a.x, .014), line(abs(a.y - h.y * .5), .014)))); { float lit; vec2 cell = vec2(i, j) + floor(vSpan.x) * 3.; vec3 r = room(p2, d, cell, vec2(cw, sh), id, lit); float curt = step(h.x * (.45 + .4 * h1(cell + 4.)), a.x); r = mix(r, mix(vec3(.10, .09, .085), vec3(.62, .43, .27) * 1.1, lit * uNight), curt * .85); float fr = .06 + .6 * pow(1. - d.z, 4.); base = vec3(.03, .035, .04); glow = r * (1. - fr) * (1. - frame); base = mix(base, vec3(.80, .79, .74), frame); rough = mix(.06, .6, frame); } } flatly = 0.; }
            else if (inside(lint, vec2(h.x + .16, .13)) < 0.) { base = trim * .97; flatly = 0.; } else if (inside(vec2(fx, fy + h.y + .06 + .07), vec2(h.x + .13, .07)) < 0.) { base = trim * 1.04; flatly = 0.; } else if (inside(vec2(fx, fy + h.y + .06 + .22), vec2(h.x + .1, .09)) < 0.) base *= .72; }
          else if (shop) { /* 一层店面:立柱、招牌板、大玻璃 */ float bays = max(1., floor(len / 4.6)), bw = len / bays, b = min(bays - 1., floor(x / bw)), bx = x - (b + .5) * bw; float pick = h1(vec2(b + id, id * 1.7)); vec3 paint = pick < .22 ? vec3(.035, .10, .075) : pick < .42 ? vec3(.03, .055, .12) : pick < .58 ? vec3(.16, .03, .035) : pick < .78 ? vec3(.03) : vec3(.62, .58, .48); paint *= mix(.85, 1.1, soft(u * 5.)); base = paint; rough = .5; flatly = 0.;
            if (u.y > 3.28) base = trim * .8; else if (u.y > 2.72) { base = paint * 1.15; if (abs(u.y - 3.) > .22) base = paint * .55; } else { vec2 q = vec2(bx, u.y - 1.52), h = vec2(bw * .5 - .24, 1.02); bool door = abs(bx - bw * .5 + .85) < .48; if (door) { q = vec2(bx - bw * .5 + .85, u.y - 1.28); h = vec2(.40, 1.2); } float e = inside(q, h); if (e < 0.) { vec2 p2 = q + d.xy / d.z * .1; float e2 = inside(p2, h); if (e2 > 0.) base = paint * .45; else if (e2 > -.045 || (!door && abs(p2.y - .62) < .025) || (door && p2.y < -.75)) base = paint * .8; else { float lit; vec2 cell = vec2(b, 90.); vec3 r = room(p2, d, cell, vec2(bw, 2.5), id, lit); vec3 dep = vec3(p2, 0.) + d * (.7 / d.z); /* 橱窗里摆的东西 */ float slot = floor(dep.x * 3.4 + 60.), low = dep.y > -.3 ? -.3 : -1.02, ht = low + .16 + .34 * h1(vec2(slot + low * 9., id + b)); if (!door && abs(dep.y - low) < .03) r = vec3(.30, .21, .13) * mix(.6, 1.2, uNight); else if (!door && dep.y > low && dep.y < ht && abs(fract(dep.x * 3.4) - .5) < .34) r = mix(vec3(.45, .40, .33), mix(vec3(.42, .24, .17), vec3(.22, .30, .34), h1(vec2(slot * 1.3, id))), .55) * mix(.35, 1.1, uNight); else r = mix(r + vec3(.16, .115, .07) * (.5 + .5 * smoothstep(-1., 1., p2.y)), vec3(.95, .74, .48) * (.4 + .35 * smoothstep(-1., 1., p2.y)) * mix(.8, 1.05, soft(dep.xy * 3.)), uNight * .8); float fr = .06 + .6 * pow(1. - d.z, 4.); base = vec3(.03); glow = r * (1. - fr); rough = .05; } } } }
          else if (u.y < .55) { base = trim * .72; } }
        else if (vLook.y > 1.5 && len > 2.4) { /* 教堂:一格一扇大窗,格子之间是扶壁 */ float n = max(1., floor(len / 4.4 + .3)), cw = len / n, i = min(n - 1., floor(x / cw)), fx = x - (i + .5) * cw, sill = min(2.4, H * .24), w = min(1.35, cw * .3), top = max(.6, H * .82 - sill - w * 1.5); vec2 q = vec2(fx, u.y - sill); float e = arch(q, w, top); if (cw * .5 - abs(fx) < .42) { base *= mix(.74, 1.12, step(fx, 0.)); base = mix(base, trim * 1.02, .4); } if (u.y > H - .5) base = trim * (fract(x / 1.1) < .55 || u.y < H - .3 ? 1. : .6); if (abs(u.y - sill + .22) < .09) base = trim * 1.05;
          if (e < .16 && e > 0.) base = trim * 1.06; if (e < 0.) { vec2 p2 = q + d.xy / d.z * .32; float e2 = arch(p2, w, top); if (e2 > 0.) base = trim * .55; else { float mu = abs(fract(p2.x / (w * .5) + .5) - .5) * w * .5, tr = abs(p2.y - top * .52); float bar = max(line(mu, .045), max(line(tr, .06), p2.y > top ? line(abs(length(vec2(abs(fract(p2.x / w) - .5) * w, p2.y - top - .2)) - w * .3), .05) : 0.)); { vec2 pane = floor(p2 * vec2(7., 5.)); vec3 gl = mix(vec3(.10, .16, .30), vec3(.42, .12, .08), h1(pane)); gl = mix(gl, vec3(.42, .33, .12), step(.7, h1(pane + 3.))); base = vec3(.035, .04, .05); glow = gl * mix(.05, .75, uNight) * (1. - bar); base = mix(base, trim * .8, bar); rough = .2; } } flatly = 0.; } }
        
#else
        if (kind > 3.5) { flatly = 0.; if (kind < 4.5) { vec2 pane = floor(u * vec2(6., 4.)); vec3 gl = mix(vec3(.08, .15, .34), vec3(.45, .10, .07), h1(pane)); gl = mix(gl, vec3(.50, .38, .13), step(.72, h1(pane + 3.))); gl *= .55 + .9 * soft(u * .8); base = vec3(.04, .05, .065); glow = gl * mix(.05, .6, uNight); rough = .18; } else if (kind < 5.5) { base = vColor.rgb * mix(.85, 1.08, soft(u * 5.)); rough = .7; } else { vec2 g = abs(fract(u * vec2(4., 3.)) - .5); float b = max(line(.5 - g.x, .06), line(.5 - g.y, .05)); base = mix(vec3(.05, .055, .06), vec3(.62, .6, .54), b); glow = vec3(1., .74, .42) * uNight * .5 * (1. - b) * step(h1(floor(u * vec2(.35, .3))), .55); rough = mix(.08, .6, b); } }

#endif
        diffuseColor.rgb = base; }`).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = rough; bump *= 1.;").replace("#include <normal_fragment_maps>","{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); float bx = clamp(dFdx(bump), -.12, .12) * .012 * flatly, by = clamp(dFdy(bump), -.12, .12) * .012 * flatly; vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); normal = normalize(abs(det) * normal - sign(det) * (bx * r1 + by * r2)); }").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += glow;")},i.onBeforeCompile=t.onBeforeCompile,i.defines={...i.defines,MARK:""},{m:t,both:i,night:e}}function g_(n){const e={uSky:{value:n.sky},uDark:{value:0},uWarm:{value:0}},t=new ci({side:Kt,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 vD; void main() { vD = position; vec4 q = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = q.xyww; }",fragmentShader:`uniform sampler2D uSky; uniform float uDark, uWarm; varying vec3 vD; float h(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
void main() { vec3 d = normalize(vD); float up = max(d.y, 0.), a = atan(d.z, d.x) / 6.2831853 + .5; vec3 day = textureLod(uSky, vec2(a, clamp(1. - acos(clamp(d.y, -1., 1.)) / 3.14159265 / .56, .115, 1.)), 0.).rgb; vec3 haze = vec3(.70, .76, .80); day = mix(day, haze, smoothstep(.16, -.02, d.y)); day *= mix(vec3(1.), mix(vec3(1.25, .82, .55), vec3(.85, .8, .95), smoothstep(0., .6, d.y)), uWarm);
vec3 night = mix(vec3(.050, .052, .075), vec3(.006, .010, .024), smoothstep(0., .45, up)) + vec3(.16, .085, .035) * exp(-up * 9.); vec2 g = floor(vec2(a * 900., d.y * 300.)); night += step(.9985, h(g)) * smoothstep(.12, .5, up) * .5; gl_FragColor = vec4(mix(day, night, uDark), 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),i=new bt(new zo(1,32,24),t);return i.frustumCulled=!1,i.renderOrder=-10,{q:i,u:e}}const xn=n=>new ys({color:n}),wc=n=>{const e=new Ht;return e.setAttribute("position",new st(n.pos,3)),e.setAttribute("uv",new st(n.uv,2)),e.setAttribute("color",new st(n.tint,3)),n.look&&n.span&&(e.setAttribute("uv0",new st(n.uv,2)),e.setAttribute("look",new st(n.look,4)),e.setAttribute("span",new st(n.span,3))),e.setIndex(n.index),e.computeVertexNormals(),e},Ec=300;function __(n,e,t,i=[]){const s=new xd,r=new ef("#dfe9f7","#8f8574",1.5),a=new Oo("#b9c4cb",70,Ec),o=g_(t),c=new sf("#fff0d2",3),l=m_(t);s.fog=a,s.add(r,c,c.target,o.q),c.castShadow=!0,c.shadow.mapSize.set(2048,2048);{const F=c.shadow.camera;F.left=F.bottom=-62,F.right=F.top=62,F.near=1,F.far=260}c.shadow.bias=-6e-4,c.shadow.normalBias=.12;const u=(F,D,B="#ffffff",X=.95)=>{const te=F.clone();return te.repeat.set(1/D,1/D),te.needsUpdate=!0,new Yi({map:te,color:B,roughness:X})},d=u(t.slate,2.4,"#a7a2a0");d.vertexColors=!0;const h=u_(n).map(F=>{const D=new qt;for(const[B,X]of[[F.wall,l.m],[F.stone,l.m],[F.plain,l.m],[F.roof,d]])if(B.index.length){const te=new bt(wc(B),X);te.castShadow=te.receiveShadow=!0,D.add(te)}return s.add(D),{x:F.x,z:F.z,g:D}});for(const F of i){const D=new bt(F,l.both);D.castShadow=D.receiveShadow=!0,s.add(D)}const f=60,g=n.box.x1-n.box.x0+f*2,x=n.box.z1-n.box.z0+f*2,m=new bt(new ai(g,x).rotateX(-Math.PI/2),(()=>{const F=u(ba(t.paving),1,"#cfcac0");return F.map.repeat.set(g/1.8,x/1.8),F})());m.receiveShadow=!0,m.position.set((n.box.x0+n.box.x1)/2,0,-(n.box.z0+n.box.z1)/2),s.add(m);const p=(F,D,B,X)=>{const te=new Ht,re=new Float32Array(F.length),k=[];for(let ie=1;ie<re.length;ie+=3)re[ie]=1;for(let ie=0;ie<F.length;ie+=3)k.push(F[ie],F[ie+2]);te.setAttribute("position",new st(F,3)),te.setAttribute("normal",new Xt(re,3)),te.setAttribute("uv",new st(k,2));for(let ie=0;ie<D.length;ie+=3){const[le,se,Se]=[D[ie]*3,D[ie+1]*3,D[ie+2]*3];if((F[se+2]-F[le+2])*(F[Se]-F[le])-(F[se]-F[le])*(F[Se+2]-F[le+2])<0){const qe=D[ie+1];D[ie+1]=D[ie+2],D[ie+2]=qe}}te.setIndex(D);const ne=new bt(te,B);return ne.position.y=X,ne.receiveShadow=!0,B.polygonOffset=!0,B.polygonOffsetFactor=-X*60,B.polygonOffsetUnits=-X*200,s.add(ne),ne};{const F=[],D=[];for(const B of n.open){const X=Dt(B.ring),te=F.length/3;for(const re of X)F.push(re.x,0,-re.z);for(const re of xo(X))D.push(te+re)}D.length&&p(F,D,u(ba(t.paving),2.2,"#c2bdb4"),.02)}let y;for(const F of[!1,!0]){const D=[],B=[];for(const X of n.roads){if(X.w>=5!==F)continue;const te=Dt(X.line),re=X.w/2;te.forEach((k,ne)=>{const ie=D.length/3;D.push(k.x,0,-k.z);for(let Ce=0;Ce<=12;Ce++){const ft=Ce/12*Math.PI*2;D.push(k.x+Math.cos(ft)*re,0,-k.z+Math.sin(ft)*re),Ce&&B.push(ie,ie+Ce,ie+Ce+1)}if(!ne)return;const le=te[ne-1],se=k.x-le.x,Se=k.z-le.z,qe=Math.hypot(se,Se)||1,xe=-Se/qe*re,Fe=se/qe*re,Ne=D.length/3;D.push(le.x+xe,0,-le.z-Fe,le.x-xe,0,-le.z+Fe,k.x-xe,0,-k.z+Fe,k.x+xe,0,-k.z-Fe),B.push(Ne,Ne+1,Ne+2,Ne,Ne+2,Ne+3)})}F?(y=u(t.asphalt,3,"#ffffff",.9),y.color.setRGB(1.5,1.47,1.42),p(D,B,y,.04)):p(D,B,u(ba(t.paving),1.1,"#a9a297"),.035)}{const F=[],D=[];for(const B of n.green??[]){const X=Dt(B),te=F.length/3;for(const re of X)F.push(re.x,0,-re.z);for(const re of xo(X))D.push(te+re)}D.length&&p(F,D,x_(),.03)}{const F=[],D=[],B=new z,X=new Xn,te=new z,re=new z(0,1,0);for(const k of n.roads){if(k.w<5)continue;const ne=Dt(k.line);for(let ie=1;ie<ne.length;ie++){const le=ne[ie-1],se=ne[ie],Se=Math.hypot(se.x-le.x,se.z-le.z),qe=Math.max(1,Math.round(Se/1.6)),xe=(se.x-le.x)/(Se||1),Fe=(se.z-le.z)/(Se||1);if(!(Se<.3)){X.setFromAxisAngle(re,Math.atan2(xe,-Fe));for(let Ne=0;Ne<qe;Ne++)for(const Ce of[-1,1]){const ft=(Ne+.5)/qe,ht=le.x+(se.x-le.x)*ft+Fe*Ce*k.w/2,vt=le.z+(se.z-le.z)*ft-xe*Ce*k.w/2;if(!(e.inside(ht,vt)||n.roads.some(et=>et!==k&&et.w>=3.5&&_o({x:ht,z:vt},Dt(et.line))<et.w/2-.05))&&(F.push(new je().compose(B.set(ht,.05,-vt),X,te.set(1,1,Se/qe+.02))),k.w>=6))for(const et of[.32,.5])D.push(new je().compose(B.set(ht-Fe*Ce*et,.052,-(vt+xe*Ce*et)),X,te.set(1,1,Se/qe+.02)))}}}}for(const[k,ne,ie]of[[F,new qn(.16,.1,1),new Yi({color:"#a39d92",roughness:.9})],[D,new ai(.07,1).rotateX(-Math.PI/2),new Yi({color:"#c79a2c",roughness:.8,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-20})]])if(k.length){const le=new _a(ne,ie,k.length);k.forEach((se,Se)=>le.setMatrixAt(Se,se)),le.computeBoundingSphere(),le.receiveShadow=!0,s.add(le)}}for(const[F,D]of[["wall","#b59f80"],["hedge","#4f6b3c"],["board","#d5cdbb"]]){const B={pos:[],uv:[],index:[],tint:[]};for(const X of n.fences??[])if(X.kind===F)for(const te of Fh(X)){const re=vo(te,X.h),k=B.pos.length/3;B.pos.push(...re.pos),B.uv.push(...re.uv);for(const ne of re.index)B.index.push(k+ne);for(let ne=0;ne<re.pos.length;ne++)B.tint.push(1)}if(B.index.length){F==="wall"&&(B.look=B.pos.flatMap((te,re)=>re%3?[]:[2,0,30,0]),B.span=B.pos.flatMap((te,re)=>re%3?[]:[0,2,0]));const X=new bt(wc(B),F==="wall"?l.m:xn(D));X.castShadow=X.receiveShadow=!0,s.add(X)}}if(n.trees?.length){const F=n.trees,D=(ie,le,se)=>{const Se=new _a(ie,le,F.length);F.forEach((qe,xe)=>{Se.setMatrixAt(xe,se(qe,xe)),Se.castShadow=Se.receiveShadow=!0,le!==B&&Se.setColorAt(xe,new ke().setHSL(.22+xe*37%10/130,.34,.3+xe*53%10/90))}),Se.computeBoundingSphere(),s.add(Se)},B=xn("#5b4a3c"),X=M_(),te=new z,re=new Xn,k=new z(0,1,0),ne=new z;D(new Ur(.14,.24,1,6),B,([ie,le,se])=>new je().compose(te.set(ie,se*.3,-le),re.identity(),ne.set(1,se*.6,1)));for(const[ie,le,se,Se]of[[0,0,.66,1],[.45,.2,.5,.72],[-.4,.3,.55,.68]])D(v_(),X,([qe,xe,Fe,Ne],Ce)=>new je().compose(te.set(qe+ie*Ne,Fe*se,-xe+le*Ne),re.setFromAxisAngle(k,Ce*1.7),ne.set(Ne*Se,Fe*.34*Se,Ne*Se)))}const w=[];for(const F of n.roads){if(F.w<4)continue;const D=Dt(F.line);let B=12,X=1;for(let te=1;te<D.length;te++){const re=D[te-1],k=D[te],ne=Math.hypot(k.x-re.x,k.z-re.z);for(;B<ne;B+=24,X=-X){const ie=B/ne,le=(k.z-re.z)/ne*X,se=-(k.x-re.x)/ne*X,Se=re.x+(k.x-re.x)*ie,qe=re.z+(k.z-re.z)*ie;let xe=F.w/2+.2;for(;xe<F.w/2+3.5&&!e.push(Se+le*(xe+.3),qe+se*(xe+.3),.45).hit&&!e.inside(Se+le*(xe+.3),qe+se*(xe+.3));)xe+=.3;const Fe=Se+le*xe,Ne=qe+se*xe;Math.hypot(Fe-n.start.x,Ne-n.start.z)<6||Math.hypot(Fe-n.bike.x,Ne-n.bike.z)<2.5||n.roads.some(Ce=>Ce!==F&&Ce.w>=4&&_o({x:Fe,z:Ne},Dt(Ce.line))<Ce.w/2-.2)||!e.inside(Fe,Ne)&&!e.push(Fe,Ne,.4).hit&&!w.some(Ce=>Math.hypot(Ce.x-Fe,Ce.z-Ne)<12)&&w.push({x:Fe,z:Ne})}B-=ne}}const S=new je,A=(F,D,B)=>{const X=new _a(F,D,Math.max(1,w.length));return X.count=w.length,w.forEach((te,re)=>X.setMatrixAt(re,S.makeTranslation(te.x,B,-te.z))),X.computeBoundingSphere(),s.add(X),X},T=new Nr({color:"#d8d2c4"}),_=(()=>{const F=document.createElement("canvas");F.width=F.height=128;const D=F.getContext("2d"),B=D.createRadialGradient(64,64,0,64,64,64);B.addColorStop(0,"#ffc777"),B.addColorStop(.35,"#7a5526"),B.addColorStop(1,"#000"),D.fillStyle=B,D.fillRect(0,0,128,128);const X=new Fs(F);return X.colorSpace=yt,X})(),b={map:_,transparent:!0,blending:Ea,depthWrite:!1,fog:!1};A(new Ur(.05,.08,4,6),xn("#33383d"),2),A(new qn(.28,.4,.28),T,4.1);const L=A(new ai(13,13).rotateX(-Math.PI/2),new Nr({...b,opacity:.55}),.07),R=new Rd(new Ht().setAttribute("position",new st(w.flatMap(F=>[F.x,4.1,-F.z]),3)),new ch({...b,size:2.6}));s.add(R);const N=[0,1,2,3].map(()=>{const F=new Mh("#ffb765",0,17,1.5);return s.add(F),F}),U=[...w.map(F=>({x:F.x,y:3.9,z:F.z,k:1})),...[[-43.6,-54],[-44.6,-45.6],[-24.4,257],[-24.2,263.4],[-46.6,0],[-47.6,7]].map(([F,D])=>({x:F,y:1.2,z:D,k:2.6}))];let W=0,C={x:1e9,z:1e9};function Y(F,D,B){const X=(F-D)/(B-D),te=Math.sin(Math.max(0,Math.min(1,X))*Math.PI),re=Math.max(D-F,F-B),k=Math.max(0,Math.min(1,(re+12)/38)),ne=Math.max(0,1-te*2.4)*(1-k),ie=(X-.5)*2.2,le=.2+te*.55;W=k;const se=new ke("#b4c1ca").lerp(new ke("#d9b38e"),ne*.55).lerp(new ke("#12151f"),k);a.color.copy(se),a.near=70-25*k,o.u.uDark.value=k,o.u.uWarm.value=ne,l.night.value=Math.min(1,k*1.3),r.color.set("#dfe9f7").lerp(new ke("#7486b8"),k),r.groundColor.set("#8f8574").lerp(new ke("#4a3a2c"),k),r.intensity=1.5+.5*k,c.color.set("#fff3dc").lerp(new ke("#ffb877"),ne).lerp(new ke("#93a8d8"),k),c.intensity=3*(1-k)+.35*k,Z.set(-Math.sin(ie)*.9,le,Math.cos(ie)*.8).normalize(),T.color.set(k>.3?"#ffe3ad":"#d8d2c4"),L.visible=R.visible=k>.3,y.roughness=.9-.42*k,C.x=1e9}const Z=new z(.4,.6,.7);function q(F,D,B){if(Math.hypot(F-C.x,D-C.z)<5)return;C={x:F,z:D},c.target.position.set(F,0,-D),c.position.set(F,0,-D).addScaledVector(Z,130),B.shadowMap.needsUpdate=!0;const X=[...U].sort((te,re)=>Math.hypot(te.x-F,te.z-D)-Math.hypot(re.x-F,re.z-D));N.forEach((te,re)=>{const k=X[re];k&&te.position.set(k.x,k.y,-k.z),te.intensity=W*26*(k?.k??0),te.distance=k&&k.k>1?30:17})}return{scene:s,clock:Y,follow:q,get dark(){return W},hide(F,D){for(const B of h)B.g.visible=Math.hypot(B.x-F,B.z-D)<Ec+60}}}function x_(){const n=document.createElement("canvas");n.width=n.height=256;const e=n.getContext("2d");e.fillStyle="#5f7d3a",e.fillRect(0,0,256,256),e.fillStyle="#6a8942",e.fillRect(0,0,128,256);for(let i=0;i<9e3;i++){const s=i*97.13%256,r=(i*57.77+i*i*.013)%256;e.fillStyle=["#4f6c2f","#76954b","#587636","#6f8f45"][i%4],e.fillRect(s,r,1,2.4)}const t=new Fs(n);return t.wrapS=t.wrapT=bi,t.repeat.set(1/3,1/3),t.colorSpace=yt,t.anisotropy=8,new Yi({map:t,roughness:1})}function ba(n){const e=n.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0);const s=i.getImageData(0,0,t.width,t.height);for(let a=0;a<s.data.length;a+=4){const o=(s.data[a]+s.data[a+1]+s.data[a+2])/3;for(let c=0;c<3;c++)s.data[a+c]=Math.min(255,(o+(s.data[a+c]-o)*.3)*1.35)}i.putImageData(s,0,0);const r=new Fs(t);return r.wrapS=r.wrapT=bi,r.colorSpace=yt,r.anisotropy=8,r}function v_(){const n=[],e=[],t=[],i=[],s=new Xn,r=new z,a=new z;for(let c=0;c<42;c++){const l=1-2*(c+.5)/42,u=c*2.39996,d=Math.sqrt(1-l*l),h=.62+c*37%11/40;a.set(Math.cos(u)*d*h,l*h,Math.sin(u)*d*h),s.setFromEuler(new Cn(c*1.3,c*2.1,c*.7));const f=n.length/3;for(const[g,x]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.set(g*.46,x*.46,0).applyQuaternion(s).add(a),n.push(r.x,r.y,r.z),r.normalize(),e.push(r.x,r.y*.8+.25,r.z),t.push((g+1)/2,(x+1)/2);i.push(f,f+1,f+2,f,f+2,f+3)}const o=new Ht;return o.setAttribute("position",new st(n,3)),o.setAttribute("normal",new st(e,3)),o.setAttribute("uv",new st(t,2)),o.setIndex(i),o}function M_(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");for(let s=0;s<330;s++){const r=s*2.39996,a=Math.sqrt(s/330)*58,o=150+s*53%100;e.fillStyle=`rgb(${o},${o},${o*.86|0})`,e.save(),e.translate(64+Math.cos(r)*a,64+Math.sin(r)*a),e.rotate(s*1.9),e.beginPath(),e.ellipse(0,0,4.4,2.2,0,0,Math.PI*2),e.fill(),e.restore()}const t=new Fs(n);t.colorSpace=yt;const i=new ys({map:t,alphaTest:.45,side:fn});return i.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;")},i}const $t=(n,e,t,i,s,r,a)=>{const o=new bt(new qn(n,e,t),i);return o.position.set(s,r,a),o};function S_(){const n=new qt,e=xn("#397397"),t=xn("#25364e"),i=xn("#d9a688"),s=xn("#3a2a22"),r=[-.1,.1].map(c=>{const l=new qt,u=new qt;return l.position.set(c,.86,0),u.position.y=-.42,l.add($t(.15,.44,.17,t,0,-.21,0),u),u.add($t(.13,.42,.15,t,0,-.2,0),$t(.14,.08,.26,s,0,-.4,-.05)),n.add(l),{g:l,low:u}}),a=[-.27,.27].map(c=>{const l=new qt;return l.position.set(c,1.36,0),l.add($t(.11,.56,.13,e,0,-.26,0),$t(.09,.1,.1,i,0,-.58,0)),n.add(l),l}),o=new qt;return o.position.y=.84,o.add($t(.42,.58,.25,e,0,.29,0),$t(.21,.24,.22,i,0,.72,0),$t(.24,.13,.25,s,0,.83,.02),$t(.24,.2,.08,s,0,.72,.12)),n.add(o),{all:n,walk(c,l){const u=Math.sin(c*4.2)*.62*l;r.forEach((d,h)=>{const f=h?-u:u;d.g.rotation.x=f,d.low.rotation.x=-Math.max(0,-f)*1.2*l-.04}),a.forEach((d,h)=>{d.rotation.x=(h?u:-u)*.8}),o.rotation.x=0,n.position.y=0},ride(c){n.position.y=.14,r.forEach((l,u)=>{const d=c+u*Math.PI;l.g.rotation.x=.95+Math.sin(d)*.38,l.low.rotation.x=-1.15-Math.cos(d)*.35}),o.rotation.x=-.32,a.forEach(l=>{l.rotation.x=1.05})}}}function y_(){const n=new qt,e=xn("#2a2a2e"),t=xn("#1f7a5c"),i=[-.52,.52].map(c=>{const l=new qt;l.position.set(0,.34,c),l.add(new bt(new Go(.32,.025,6,24).rotateY(Math.PI/2),e));for(let u=0;u<4;u++){const d=$t(.012,.62,.012,e,0,0,0);d.rotation.x=u*Math.PI/4,l.add(d)}return n.add(l),l}),s=(c,l,u=t)=>{const d=new z(...c),h=new z(...l),f=$t(.04,d.distanceTo(h),.04,u,0,0,0);f.position.copy(d).add(h).multiplyScalar(.5),f.quaternion.setFromUnitVectors(new z(0,1,0),h.sub(d).normalize()),n.add(f)};s([0,.34,.52],[0,.32,.05]),s([0,.32,.05],[0,.9,.22]),s([0,.34,.52],[0,.78,.18]),s([0,.32,.05],[0,.8,-.36]),s([0,.78,.18],[0,.82,-.36]),s([0,.34,-.52],[0,1.02,-.38]),s([-.26,1.03,-.36],[.26,1.03,-.36],e),n.add($t(.15,.06,.26,e,0,.93,.24));const r=new qt,a=xn("#397397"),o=xn("#d9a688");for(const c of[-1,1]){const l=new z(c*.33,1.2,.12),u=new z(c*.22,1.08,-.3),d=$t(.1,l.distanceTo(u),.1,a,0,0,0);d.position.copy(l).add(u).multiplyScalar(.5),d.quaternion.setFromUnitVectors(new z(0,1,0),u.clone().sub(l).normalize()),r.add(d,$t(.1,.09,.12,o,c*.215,1.065,-.35))}return r.visible=!1,n.add(r),{all:n,arms:r,roll(c){for(const l of i)l.rotation.x=-c}}}const Gt=1440,es=n=>{const[e,t]=n.split(":").map(Number);return e*60+t},Bh=n=>{const e=(Math.floor(n)%Gt+Gt)%Gt;return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`},zt=n=>Math.floor(n/Gt)+1;function b_(n,e){const t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())),i=s=>(s+6)%7;return t.setUTCDate(t.getUTCDate()+i(n.town.firstWeekday)-i(t.getUTCDay())),t.toISOString().slice(0,10)}function ss(n,e){const t=new Date(n+"T00:00:00Z");return t.setUTCDate(t.getUTCDate()+zt(e)-1),t}function zh(n,e,t){const[i,s]=n.time.sun[ss(e,t).getUTCMonth()].map(es);return{rise:i,set:s}}function w_(n,e,t,i){return i>=n.time.idleStopSeconds?e:e+t/60*n.time.scale}function E_(n,e){const t=n.time.sleep,i=es(t.until),s=e%Gt,r=e-s+i+(s<i?0:Gt);return[...t.hours.map(a=>({id:`h${a}`,wake:e+a*60})),{id:"morning",wake:r}]}const T_=(n,e)=>{const t=e%Gt;return t<es(n.time.sleep.earliest)&&t>=es(n.time.sleep.until)},A_="one",R_={en:"the town",zh:"小镇"},C_={en:"coins",zh:"币"},P_=1e4,L_={min:18,max:80},I_=4,D_=3,N_={说明:"这个镇的名字、币名、开局。镇名币名先占位,老板挑好后只改这里。1 币照 1 英镑标价。note 里只写价目表的第几节,不写真店名(会打进包里)",id:A_,name:R_,coin:C_,start:P_,ages:L_,firstWeekday:I_,days:D_},U_=10,F_=180,O_=7,k_={from:"05:00",street:"22:00",gap:1.5,visit:20,passMin:2.5,passMax:6,passers:6},B_=45,z_={hours:[6,8],until:"07:00",earliest:"20:00"},G_=60,H_=30,V_=[["08:02","16:13"],["07:17","17:10"],["06:16","18:01"],["06:03","19:55"],["05:04","20:46"],["04:36","21:22"],["04:54","21:16"],["05:41","20:27"],["06:31","19:17"],["07:22","18:07"],["07:19","16:08"],["08:02","15:46"]],W_="每月 15 号,用公式算的(tools/sun.mjs),当地钟点,含夏令时;没和官方日出表对过",X_={说明:"时间比例只写在这一处。真实 1 分钟 = 游戏几分钟",scale:U_,idleStopSeconds:F_,longWaitShrink:O_,wait:k_,startBeforeSunset:B_,sleep:z_,duskBeforeSunset:G_,duskAfterSunset:H_,sun:V_,sunNote:W_},q_=5,Y_=[{id:"shared",rent:500,bills:"included",note:"二版·一,合租单间约数,摘要"},{id:"lane",rent:740,bills:"own",band:"A",note:"二版·一,统计局 2026-11 全区平均"},{id:"river",rent:971,bills:"own",band:"B",note:"二版·一,统计局 2026-11 全区平均;市政税档是估的"}],K_={说明:"房源虚构。rent 是月租。押金 = 月租 × 12 ÷ 52 × depositWeeks(法定上限五周)",depositWeeks:q_,homes:Y_},Z_={A:1653.26,B:1928.8,singleShare:.75,how:"snippet"},$_={month:100.65,how:"page"},J_={month:35.02,how:"page"},Q_={month:24,how:"page"},j_={month:10,how:"page"},ex={month:138,how:"snippet"},tx={说明:"每月账单。council 是一年的数,独住打 singleShare。how: page=打开过网页 snippet=只看到摘要 est=我们估的",council:Z_,energy:$_,water:J_,broadband:Q_,phone:j_,food:ex},nx=1.1,ix={cook:30,ready:10,how:"est"},sx=[{id:"milk",price:1.65,sell:!0,unit:"ml",size:2272,how:"snippet"},{id:"eggs",price:1.8,sell:!0,unit:"each",size:6,how:"snippet"},{id:"bread",price:.8,sell:!0,unit:"slice",size:18,how:"snippet"},{id:"rice",price:1.25,sell:!0,unit:"g",size:1e3,how:"snippet"},{id:"potatoes",price:1.32,sell:!0,unit:"g",size:2e3,how:"snippet"},{id:"chicken",price:10,sell:!0,ready:!0,unit:"meal",size:1,how:"snippet"},{id:"soup",price:4.95,sell:!1,ready:!0,unit:"meal",size:1,how:"snippet"},{id:"toastie",price:5.95,sell:!1,ready:!0,unit:"meal",size:1,how:"snippet"}],rx=[{id:"lamp",price:18,how:"est"},{id:"rug",price:28,how:"est"}],ax=[{id:"eggs-toast",uses:{eggs:2,bread:2}},{id:"egg-rice",uses:{eggs:1,rice:75}},{id:"eggs-potatoes",uses:{eggs:2,potatoes:300}},{id:"milk-toast",uses:{milk:200,bread:2}}],ox={说明:"绿门店的货架。price 是网查价,待核;sell=false 只摆不卖。packs 是一包有多少(size 的单位在 unit)。factor:街角小店比表里的大店价贵多少,1.1 = 贵一成,估的,待核",factor:nx,minutes:ix,items:sx,things:rx,recipes:ax},lx=[{from:16,wage:8},{from:18,wage:10.85},{from:21,wage:12.71}],cx={说明:"每小时最低工资,按游戏里的年龄;政府网站,2026-04 起",wages:lx},hx=3,ux=[{from:"street",to:"shared",minutes:0,how:"est"},{from:"street",to:"lane",minutes:3,how:"est"},{from:"street",to:"river",minutes:8,how:"est"},{from:"home",to:"supermarket",minutes:30,how:"est"}],dx={说明:"地方之间真实走几分钟。游戏里走几秒由时间比例算,不写在这里。老板走过的以他为准",streetSpeed:hx,routes:ux},fx=[{id:"cook",minutesLess:1,floor:1},{id:"figures",breakEven:!0},{id:"golf",asks:"putting"},{id:"learn",jobFirst:"tea"}],px={说明:"开局选的拿手本事。不多给钱,只有四处小用处。minutesLess:第三天卖热食,头一份少等几分钟,最少等 floor 分钟;breakEven:定价时显示回本份数;asks:第二天老摊主多问一句(文字的编号);jobFirst:招工板先翻开哪张",skills:fx},mx=2,gx=!0,_x={times:["11:00","15:00"],early:10,late:10,gone:60,book:15,spare:5,minutes:20,how:"est",说明:"今天明天各两格。early:提前几分钟就能进;late:晚几分钟还算准时;gone:过多久算没去;book:离开始不到这些分钟就不给约了;spare:纸条上出发时间多留几分钟。minutes:面试聊多久。都是估的"},xx={start:"08:00",week:3,grace:10,gone:60,wake:60,leave:30,pay:"18:00",how:"est",说明:"排班。start:几点开工;week:一周最多几班;grace:晚几分钟内不算迟;gone:晚这么多分钟算没来;wake、leave:有班那天睡觉和干等先停在开工前几分钟;pay:周五几点发钱。都是估的游戏规矩"},vx=[{id:"cleaner",hours:8,training:!1,open:!1},{id:"security",hours:8,training:!0,open:!1},{id:"porter",hours:8,training:!1,open:!0},{id:"tea",hours:1,training:!1,open:!0}],Mx={extra:.5},Sx={说明:"绿门边的招工板。时薪按年龄查 work.json,不写在这里。open=false 印「下一步开放」。店名是虚构暂名,写在文字表里。from:第几天早上贴出来。tea 是第一块里唯一能接的,一回",from:mx,hiring:gx,interview:_x,rota:xx,jobs:vx,market:Mx},yx=60,bx=[{id:"shop",likes:"toastie",budget:6.5,lunch:"12:30",stay:10,here:["07:00","18:00"],how:"est"},{id:"trader",likes:"soup",budget:5,lunch:"11:00",stay:30,here:["07:00","16:00"],how:"est"}],wx={说明:"两位街坊。budget:一顿午饭最多肯花多少,估的,摆摊那天按它算;likes:爱吃什么;lunch:几点吃饭;stay:歇几分钟;here:几点到几点在街上;again:谢绝以后至少隔几分钟(游戏里)才再问",again:yx,folk:bx},Ex=20,Tx=3,Ax=7,Rx={from:"11:30",to:"12:15",off:.1,walk:.9,how:"est"},Cx="11:00",Px="14:00",Lx="est",Ix=[11,12,1,2,3],Dx=40,Nx=[{id:"food",cost:2.2,worth:6.3,minutes:5,eat:!0,hot:!0},{id:"drink",cost:.6,worth:4,minutes:2,hot:!0},{id:"sweet",cost:1.1,worth:5,minutes:1,eat:!0},{id:"made",cost:5,worth:11,minutes:1},{id:"used",cost:2,worth:7,minutes:1}],Ux=[{id:"trader",at:"11:00",wait:30,likes:["food","drink"]},{id:"postie",at:"11:04",wait:12,purse:1.02,likes:["drink","food","used"]},{id:"shopper",at:"11:10",wait:12,purse:1.1,likes:["sweet","made","used"]},{id:"teacher",at:"11:16",wait:12,purse:1,likes:["food","drink","sweet","used"]},{id:"walker",at:"11:25",wait:10,purse:.9,likes:["food","drink","used"]},{id:"painter",at:"11:31",wait:12,purse:1.08,likes:["drink","sweet","made"]},{id:"student",at:"11:40",wait:6,purse:.93,likes:["drink","sweet","used","made"]},{id:"farmer",at:"11:46",wait:14,purse:1.12,likes:["food","drink","used"]},{id:"baker",at:"11:55",wait:10,purse:1.15,likes:["food","sweet"]},{id:"florist",at:"12:00",wait:12,purse:1.02,likes:["sweet","drink","made","food"]},{id:"collector",at:"12:05",wait:10,purse:1.2,likes:["made","used","drink"]},{id:"builder",at:"12:14",wait:15,purse:1.05,likes:["food","drink"]},{id:"driver",at:"12:17",wait:15,purse:.92,likes:["food","drink","sweet"]},{id:"cyclist",at:"12:20",wait:15,purse:1.25,likes:["food","drink"]},{id:"nurse",at:"12:24",wait:14,purse:.95,likes:["food","drink","sweet","made"]},{id:"porter",at:"12:27",wait:16,purse:1,likes:["food"]},{id:"shop",at:"12:30",likes:["food","sweet"]},{id:"friend",at:"12:44",wait:12,purse:1.1,likes:["food","drink","sweet","made"],copies:!0},{id:"clerk",at:"12:49",wait:14,purse:.95,likes:["food","drink","sweet","used","made"]},{id:"gardener",at:"12:55",wait:10,purse:.8,likes:["food","drink","used"]},{id:"musician",at:"13:00",wait:14,purse:1.05,likes:["food","drink","used"]},{id:"reader",at:"13:05",wait:10,purse:.9,likes:["sweet","made","used","drink"]},{id:"runner",at:"13:10",wait:12,purse:1.02,likes:["drink","sweet","food"]},{id:"granny",at:"13:15",wait:14,purse:.95,likes:["sweet","made","drink","used"]},{id:"visitor",at:"13:20",wait:12,purse:1.1,likes:["sweet","made"]},{id:"tailor",at:"13:27",wait:12,purse:1,likes:["food","sweet","used","drink"]},{id:"guard",at:"13:33",wait:12,purse:1.04,likes:["food","drink"]},{id:"uncle",at:"13:40",wait:10,purse:1,likes:["food","sweet","used"],eaten:!0},{id:"neighbour",at:"13:48",wait:12,purse:1.1,likes:["food","made","sweet"]},{id:"browser",at:"14:00",wait:10,purse:1.3,likes:["used","made"]},{id:"knitter",at:"14:10",wait:10,purse:1,likes:["drink","sweet","made"]}],Fx={说明:"摆一天摊。摊租、五类成本、人们大约肯花多少、做一份几分钟、来的人,全是我们估的,待核。cost 进货价,worth 一般人肯花的价,every 隔几天一个集日。deal:有客人问两份能不能便宜点,from-to 这段时间里问,off 每份减几成,walk 原价超过他肯花的几成就不买了。客人肯花 = worth × 他的 purse(两位街坊按 folk.json 的 budget 折算)。at 几点到摊前,wait 最多等几分钟",fee:Ex,day:Tx,every:Ax,deal:Rx,open:Cx,latest:Px,how:Lx,coldMonths:Ix,maxQty:Dx,kinds:Nx,people:Ux},it={town:N_,time:X_,homes:K_,bills:tx,shop:ox,work:cx,routes:dx,skills:px,jobs:Sx,folk:wx,stall:Fx},vn=n=>Math.round(n*100);function Gh(n,e){const t=n.homes.homes.find(i=>i.id===e);if(!t)throw new Error("没有这处房子:"+e);return t}function Hh(n,e,t){const i=Gh(n,e),s=vn(i.rent),r=Math.round(s*12/52*n.homes.depositWeeks),a=s+r;return{rent:s,deposit:r,total:a,left:t-a}}function Ox(n,e,t){const i=Hh(n,e,0);return[{t,kind:"rent",amount:-i.rent,what:e},{t,kind:"deposit",amount:-i.deposit,what:e}]}function Wo(n,e){const t=Gh(n,e),i=n.bills,s=o=>t.bills==="included"?null:vn(o),r=t.band?i.council[t.band]*i.council.singleShare/12:0,a=[{bill:"rent",amount:vn(t.rent)},{bill:"council",amount:s(r)},{bill:"energy",amount:s(i.energy.month)},{bill:"water",amount:s(i.water.month)},{bill:"broadband",amount:s(i.broadband.month)},{bill:"phone",amount:vn(i.phone.month)},{bill:"food",amount:vn(i.food.month)}];return{rows:a,total:a.reduce((o,c)=>o+(c.amount??0),0)}}const kx=()=>({noted:!1,at:null,missed:!1,days:[],eight:null,sign:!1,trial:!1}),ks=(n,e)=>e.reduce((t,i)=>t+i.amount,vn(n.town.start));function Bx(n,e,t){const i=t.reduce((r,a)=>r-a.amount,0),s=ks(n,e);return i>s?{ok:!1,short:i-s}:{ok:!0,book:[...e,...t]}}const zx=n=>n.reduce((e,t)=>e+Math.max(0,-t.amount),0),Gx=n=>n.reduce((e,t)=>e+Math.max(0,t.amount),0);function Vh(n,e){const t=n.work.wages.filter(i=>e>=i.from).at(-1);if(!t)throw new Error("没有这个岁数的时薪");return vn(t.wage)}const Bs=(n,e)=>{const t=n.shop.items.find(i=>i.id===e);if(!t)throw new Error("货架上没有:"+e);return t},Xo=(n,e)=>Math.round(vn(Bs(n,e).price)*n.shop.factor);function Wh(n,e){let t=0;for(const[i,s]of Object.entries(e)){if(!Bs(n,i).sell)throw new Error("价格待核,不能买:"+i);if(!Number.isInteger(s)||s<0)throw new Error("件数不对:"+i);t+=Xo(n,i)*s}return t}function Hx(n,e,t){return Wh(n,e),Object.entries(e).filter(([,i])=>i>0).map(([i,s])=>({t,kind:Bs(n,i).ready?"ready":"groceries",amount:-Xo(n,i)*s,what:`${i}×${s}`}))}function Vx(n,e,t){const i={...e};for(const[s,r]of Object.entries(t))r&&(i[s]=(i[s]??0)+Bs(n,s).size*r);return i}function qo(n,e){return[...n.shop.items.filter(t=>t.ready&&(e[t.id]??0)>=1).map(t=>t.id),...n.shop.recipes.filter(t=>Object.entries(t.uses).every(([i,s])=>(e[i]??0)>=s)).map(t=>t.id)]}function Xh(n,e,t){if(!qo(n,e).includes(t))throw new Error("做不了:"+t);const i=n.shop.recipes.find(r=>r.id===t)?.uses??{[t]:1},s={...e};for(const[r,a]of Object.entries(i))s[r]-=a;return s}const Wx=n=>Math.round(vn(n.bills.food.month)*12/365),vi=(n,e)=>{const t=new Date(n+"T00:00:00Z");return t.setUTCDate(t.getUTCDate()+e-1),t.toISOString().slice(0,10)};function Yo(n,e){if(e<=n)return!1;const[t,i,s]=e.split("-").map(Number),r=new Date(Date.UTC(t,i,0)).getUTCDate();return s===Math.min(Number(n.slice(8)),r)}const Ko=(n,e)=>{const t=e.find(i=>i.kind==="rent");return t?vi(n,zt(t.t)):n},qh=(n,e)=>Wo(n,e).rows.filter(t=>t.bill!=="food"&&t.amount).map(t=>t.bill==="rent"?{kind:"rent",what:e,amount:t.amount}:{kind:"bills",what:t.bill,amount:t.amount}),Xx=n=>n.reduce((e,t)=>e-t.amount,0);function Yh(n,e,t,i){if(t===1||t===i)return{pantry:e,cost:0};const s=qo(n,e)[0];return s?{pantry:Xh(n,e,s),cost:0}:{pantry:e,cost:Wx(n)}}function qx(n,e,t,i,s){const r={...i,book:[...i.book],owed:[...i.owed]},a={bills:0,short:0,out:0,shared:!1},o=Ko(e,r.book);let c=ks(n,r.book);for(;r.paid<zt(s);r.paid++){const l=Yh(n,r.pantry,r.paid,r.ate);if(r.pantry=l.pantry,l.cost&&l.cost<=c?(r.book.push({t:r.paid*Gt-1,kind:"out",amount:-l.cost}),c-=l.cost,a.out+=l.cost):l.cost&&(a.shared=!0),t&&Yo(o,vi(e,r.paid+1)))for(const u of qh(n,t)){const d=r.paid*Gt,h=Math.min(c,u.amount);h&&(r.book.push({t:d,kind:u.kind,amount:-h,what:u.what}),c-=h,a.bills+=h),h<u.amount&&(r.owed.push({t:d,kind:u.kind,amount:h-u.amount,what:u.what}),a.short+=u.amount-h)}}return{life:r,news:a}}function Yx(n,e,t,i){const s=[...e,i],r=[];let a=ks(n,s),o=0;for(const c of t){const l=Math.min(a,-c.amount);l&&(s.push({...c,t:i.t,amount:-l}),a-=l,o+=l),l<-c.amount&&r.push({...c,amount:c.amount+l})}return{book:s,owed:r,back:o}}function Kx(n,e,t,i,s,r=t,a={},o=0){const c=qh(n,e).reduce((d,h)=>d+h.amount,0),l=zt(i);let u=a;for(let d=l;d<l+36500;d++){const h=Yh(n,u,d,o);if(u=h.pantry,s-=h.cost,s<0)return vi(t,Math.max(l,d-1));if(Yo(r,vi(t,d+1))&&(s-=c),s<0)return vi(t,d)}return vi(t,l+36500)}const Zx=()=>({hired:!1,shifts:[],no:[],seen:0}),$x=480,Jx=(n,e)=>ss(n,(e-1)*Gt).getUTCDay();function Tc(n,e,t){const i=es(n.jobs.rota.pay),s=zt(t);for(let r=s;;r++){const a=(r-1)*Gt+i;if(Jx(e,r)===5&&a>=t)return a}}const Qx=n=>n.shifts.filter(e=>e.state==="booked").sort((e,t)=>e.at-t.at);function jx(n,e,t){const i=Qx(e).find(s=>s.at>t);return i?[i.at-n.jobs.rota.wake,i.at-n.jobs.rota.leave,i.at].find(s=>s>t)??null:null}const ev=n=>Math.round(n.rate*$x/60),Ac=n=>n.shifts.filter(e=>e.state==="done"&&e.paid===null);function tv(n,e,t,i,s,r){let a=i,o=s;const c={bills:0,short:0,out:0,shared:!1,back:0},l=u=>{const d=qx(n,e,t,a,u);a=d.life,c.bills+=d.news.bills,c.short+=d.news.short,c.out+=d.news.out,c.shared||=d.news.shared};for(;;){const u=Math.min(...Ac(o).map(f=>Tc(n,e,f.end)));if(!(u<=r))break;const d=Ac(o).filter(f=>Tc(n,e,f.end)===u);l(u);const h=Yx(n,a.book,a.owed,{t:u,kind:"wages",amount:d.reduce((f,g)=>f+ev(g),0),what:"shift"});a={...a,book:h.book,owed:h.owed},c.back+=h.back,o={...o,shifts:o.shifts.map(f=>d.includes(f)?{...f,paid:u}:f)}}return l(r),{life:a,rota:o,news:c}}function nv(n,e,t){const i=Ko(n,e);let s=zt(t)+1;for(;!Yo(i,vi(n,s));)s++;return s}const Kh="cambridge.save",Ls="shared",iv=26,sv={minutes:60},rv=n=>Math.max(es("08:00"),Math.ceil((zh(it,n,0).rise+20)/10)*10),Zh=(n,e=b_(it,n))=>({v:1,start:e,t:rv(e),age:iv,home:null,days:{book:[],pantry:{},owed:[],paid:1,ate:0},hunt:kx(),rota:Zx(),hire:0,me:null,bike:null}),Zo=n=>ks(it,n.days.book),$o=(n,e)=>{const t=Bx(it,n.days.book,e);return t.ok?{ok:!0,s:{...n,days:{...n.days,book:t.book}}}:t};function $h(n,e){const t=tv(it,n.start,n.home,n.days,n.rota,e);return{s:{...n,t:e,days:t.life,rota:t.rota},news:t.news}}function av(n){if(n.home)return{ok:!0,s:n};const e=$o(n,Ox(it,Ls,n.t));return e.ok?{ok:!0,s:{...e.s,home:Ls}}:e}function ov(n,e){const t=$o(n,Hx(it,e,n.t));return t.ok?{ok:!0,s:{...t.s,days:{...t.s.days,pantry:Vx(it,t.s.days.pantry,e)}}}:t}function lv(n,e){const t=it.shop.items.some(r=>r.id===e&&r.ready),i=it.shop.minutes[t?"ready":"cook"],s={...n.days,pantry:Xh(it,n.days.pantry,e),ate:zt(n.t)};return $h({...n,days:s},n.t+i)}const cv=n=>jx(it,n.rota,n.t),Jo=n=>n.t<n.hire;function hv(n){if(Jo(n))return{ok:!0,s:n};const e=$o(n,[{t:n.t,kind:"travel",amount:-100,what:"bike"}]);return e.ok?{ok:!0,s:{...e.s,hire:n.t+sv.minutes}}:e}const Mi=Number.isFinite,Rc=n=>n===null||!!n&&Mi(n.x)&&Mi(n.z)&&Mi(n.face),Cc=n=>Array.isArray(n)&&n.every(e=>Mi(e?.t)&&Number.isInteger(e?.amount)&&typeof e?.kind=="string");function uv(n){try{const e=JSON.parse(n.getItem(Kh)??"null");return!e||e.v!==1||!/^\d{4}-\d\d-\d\d$/.test(e.start)||!Mi(e.t)||e.t<0||!Number.isInteger(e.age)||e.home!==null&&e.home!==Ls||!Mi(e.hire)||!Rc(e.me)||!Rc(e.bike)||!Cc(e.days?.book)||!Cc(e.days?.owed)||!Number.isInteger(e.days.paid)||e.days.paid<1||e.days.paid>zt(e.t)||!Number.isInteger(e.days.ate)||!e.days.pantry||!Object.entries(e.days.pantry).every(([t,i])=>Bs(it,t)&&Mi(i)&&i>=0)||!Array.isArray(e.rota?.shifts)||!e.hunt?null:e}catch{return null}}function dv(n,e){try{n.setItem(Kh,JSON.stringify(e))}catch{}}const Pc={home:{from:{x:-25.4,z:-50},to:{x:0,z:-51}},grocer:{from:{x:-16.6,z:16},to:{x:10,z:14}},tea:{from:{x:95.5,z:66},to:{x:130,z:69}}};function fv(n){return Object.keys(Pc).map(e=>{const{from:t,to:i}=Pc[e],s=n.reach(t,i,.01),r=t.x+(i.x-t.x)*s,a=t.z+(i.z-t.z)*s,o=n.push(r,a,.3).hit;if(s>=1||!o)throw new Error("这儿没有墙:"+e);return{id:e,x:r,z:a,nx:o.x,nz:o.z}})}const pv=4.5,mv=(n,e)=>n.map(t=>({f:t,d:Math.hypot(t.x-e.x,t.z-e.z)})).filter(t=>t.d<pv).sort((t,i)=>t.d-i.d)[0]?.f??null,gv={home:{door:"#2f5fa8",awning:null,sign:"Rooms to let"},grocer:{door:"#2b4a38",awning:"#2f7d4f",sign:"Fruit & Groceries"},tea:{door:"#6b3f2a",awning:"#d9b27c",sign:"Tea Room"}};function _v(n,e){const t=document.createElement("canvas");t.width=512,t.height=80;const i=t.getContext("2d");i.fillStyle=e,i.fillRect(0,0,512,80),i.fillStyle="#fff6e2",i.font="600 46px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,256,43);const s=new Fs(t);return s.colorSpace=yt,s.anisotropy=4,s}function xv(n,e){const t=a=>new ys({color:a}),i=new Nr({color:"#d8cdb4"}),s=new ys({color:"#51606b",emissive:"#e0a557",emissiveIntensity:0}),r=[];for(const a of e){const o=gv[a.id],c=new qt,l=(g,x,m,p,y,w,S)=>{const A=new bt(new qn(g,x,m),p);return A.position.set(y,w,S),c.add(A),A};c.position.set(a.x,0,-a.z),c.rotation.y=Math.atan2(a.nx,-a.nz);const u=o.awning?5.2:1.9;l(u,3.1,.12,t(o.awning?"#efe6d2":"#e8e0cf"),0,1.55,.04);const d=o.awning?1.7:0;if(l(1.05,2.2,.1,t(o.door),d,1.12,.12),l(.08,.08,.1,t("#d9b45a"),d-.38,1.1,.2),l(1.3,.12,.5,t("#a49c8c"),d,.06,.25),o.awning){l(2.9,1.6,.08,s,-.75,1.45,.12);const g=l(5.3,.08,1.3,t(o.awning),0,2.72,.7);g.rotation.x=.28;for(let x=0;x<5;x++)a.id==="grocer"&&l(.5,.28,.4,t(["#c8553d","#e0a03c","#7fa650","#d8c25a","#a8583f"][x]),-2+x*.6,.62,.5);if(a.id==="grocer")l(3.1,.5,.45,t("#8a6a48"),-.8,.25,.5);else for(const x of[-1.7,-.4])l(.7,.05,.7,t("#f1ead9"),x,.75,1.3),l(.07,.75,.07,t("#4b4640"),x,.37,1.3)}const h=new bt(new ai(o.awning?3.6:1.5,o.awning?.56:.24),new ys({map:_v(o.sign,o.door)}));h.position.set(0,o.awning?3.35:2.42,.2),c.add(h),o.awning&&l(3.8,.66,.1,t(o.door),0,3.35,.12),l(.24,.32,.24,i,d,o.awning?2.5:2.85,.34);const f=new Mh("#ffbe74",0,11,1.4);f.position.set(d,2.4,1.1),c.add(f),r.push(f),n.add(c)}return{night(a){for(const o of r)o.intensity=a?7:0;i.color.set(a?"#ffd890":"#d8cdb4"),s.emissiveIntensity=a?.9:0}}}const Lc={stone:[2,[1,.95,.84]],stone2:[5,[.72,.68,.58]],shade:[5,[.42,.36,.27]],brick:[1,[.86,.72,.64]],glass:[4,[1,1,1]],glass2:[6,[1,1,1]],dark:[5,[.03,.032,.036]],wood:[5,[.085,.055,.035]],wood2:[5,[.05,.032,.022]],lead:[5,[.36,.38,.4]],red:[5,[.5,.05,.04]],blue:[5,[.05,.1,.36]],gold:[5,[.72,.48,.12]],white:[5,[.78,.76,.7]],black:[5,[.02,.02,.022]]};function vv(n){const e=new DataView(n).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=new Int16Array(n,4+e,t.n*3),s=4+e+Math.ceil(t.n*6/4)*4,r=t.parts.reduce((g,[,x])=>g+x,0),a=t.wide?new Uint32Array(n,s,r):new Uint16Array(n,s,r),o=new Float32Array(r*3),c=new Int8Array(r*3),l=new Float32Array(r*2),u=new Float32Array(r*4),d=new Uint8Array(r*3);let h=0;for(const[g,x]of t.parts){const[m,p]=Lc[g]??Lc.stone;for(const y=h+x;h<y;h+=3){const w=[0,1,2].map(U=>[0,1,2].map(W=>i[a[h+U]*3+W]/100)),[S,A,T]=w,_=(A[1]-S[1])*(T[2]-S[2])-(A[2]-S[2])*(T[1]-S[1]),b=(A[2]-S[2])*(T[0]-S[0])-(A[0]-S[0])*(T[2]-S[2]),L=(A[0]-S[0])*(T[1]-S[1])-(A[1]-S[1])*(T[0]-S[0]),R=Math.hypot(_,b,L)||1,N=Math.hypot(_,L)||1;for(let U=0;U<3;U++){const W=h+U;o.set(w[U],W*3),c.set([_/R*127,b/R*127,L/R*127],W*3),Math.abs(b/R)>.9?l.set([w[U][0],w[U][2]],W*2):l.set([(w[U][0]*L-w[U][2]*_)/N,w[U][1]],W*2),u.set([m,0,99,5],W*4),d.set(p.map(C=>C*255),W*3)}}}const f=new Ht;return f.setAttribute("position",new Xt(o,3)),f.setAttribute("normal",new Xt(c,3,!0)),f.setAttribute("uv0",new Xt(l,2)),f.setAttribute("look",new Xt(u,4)),f.setAttribute("span",new Xt(new Uint8Array(r*3),3)),f.setAttribute("color",new Xt(d,3,!0)),f}const Mv=(n="./marks/")=>Promise.all(["chapel","kings","trinity"].map(async e=>{const t=await fetch(`${n}${e}.bin`);if(!t.ok)throw new Error(`${e} ${t.status}`);return vv(await t.arrayBuffer())})),Sv=(n,e,t)=>Math.ceil(Wo(n,e).total/(Vh(n,t)*8)),yv=["rent","deposit","bills","groceries","ready","out","things","pitch","stock","wages","takings"];function bv(n,e){const t=yv.map(i=>({kind:i,amount:e.filter(s=>s.kind===i).reduce((s,r)=>s+r.amount,0)})).filter(i=>i.amount);return{start:vn(n.town.start),rows:t,out:zx(e),in:Gx(e),left:ks(n,e)}}function wv(n,e,t,i,s,r,a=i,o={},c=0){return{...Wo(n,e),shifts:Sv(n,e,t),until:Kx(n,e,i,s,r,a,o,c)}}function Ev(n,e,t){let i=vn(n.town.start);const s=[];for(const r of t){const a=ss(e,r.t),o=s.at(-1);i+=r.amount,o&&o.kind===r.kind&&(r.kind==="out"||r.kind==="takings"&&+o.day==+a)?(o.day=a,o.n++,o.amount+=r.amount,o.left=i):s.push({day:a,kind:r.kind,what:r.what,amount:r.amount,left:i,n:1})}return s}const Tv={coat:"#526e80",panel:"#71909c",seam:"#3f5665",collar:"#d9cbb8",trim:"#e9e0cd",trouser:"#343e48",boot:"#4a3a33"};[...Object.keys(Tv)];const Av={age:["How old would you like to be in {town}?","来到{town}，你想当几岁的自己？"],ageHint:["Just pick an age for your character.","这里选的是游戏里的年龄。"],years:["{age}","{age} 岁"],look:["Your look","你的样子"],woman:["Woman","女"],man:["Man","男"],lookAge:["Look {age}","约 {age} 岁"],harbour:["Harbour","海港"],oat:["Oat","燕麦"],berry:["Berry","浆果"],lilac:["Lilac","丁香"],lookPay:["Age {age} · Your look won't change your pay.","实岁 {age} · 样子不影响工钱。"],lookOk:["Looks good","就这样"],lookWait:["Getting changed…","正在换…"],lookGone:["That one didn't load. Tap it again to retry.","那个没下载下来，先留着这位。再点可以重试。"],other:["Choose another age","自选年龄"],wage:["Minimum hourly pay at {age}, before tax · {wage} {coin}","{age} 岁的最低时薪（税前）· {wage} {coin}"],ageOk:["That's me","就这个岁数"],skill:["What can you do?","你会什么？"],skillHint:["You can learn the others later.","别的以后也能学。"],cook:["I can cook.","我会做饭"],figures:["I'm good with figures.","我会算账"],golf:["I play golf.","我会打高尔夫"],learn:["I'll learn here.","我来了再学"],cookUse:["Day 3 · Your first hot meal at the stall is ready a minute sooner.","第三天摆摊卖热食，头一份少等一分钟。"],figuresUse:["Day 3 · Set a price and see how many sales you need to break even.","第三天定价时，能看到卖多少才回本。"],golfUse:["Day 2 · The trader on the bench asks how your putting's coming along.","第二天，长凳上的老摊主会问你推杆练得怎么样。"],learnUse:["Day 2 · The tea round comes up first on the jobs board.","第二天，招工板先显示送茶的活。"],next:["Continue","继续"],back:["Back","返回"],title:["{Town} · Day 1 · Dusk","{town} · 第一天 · 傍晚"],pocket:["In my pocket · {n} {coin}","口袋里 · {n} {coin}"],scrapA:["TO LET · Available tonight","招租 · 今晚可住"],scrapB:["Three notices on the board by the green door.","绿门边的布告板上贴着三张招租纸。"],scrapScene:["A scrap of paper skids to a stop against your shoe.","一张纸贴着地面滑过来，停在鞋尖。"],turn:["Turn it over","翻过来"],keepIt:["Keep it","收好"],call:["Need a bed tonight? Three places on the board!","今晚没地方住？板上有三间空房。"],see:["See the notices","去看招租纸"],board:["To let in {town}","{town} 招租"],shared:["Room in a shared flat above the market","市场楼上合租单间"],sharedMore:["Your own room, with water, gas and electricity included.","单独住一间，房租包水、电和燃气。"],lane:["One-bedroom flat down the lane","小巷一居室"],laneMore:["A kitchen all to yourself, with bills on top of the rent.","厨房自己用，账单另付。"],river:["Two-bedroom flat by the river","河边两居室"],riverMore:["The spare room would make a good workshop. Bills are extra.","空房正好做工作间。账单另付。"],rent:["Monthly rent · {n} {coin}","月租 · {n} {coin}"],deposit:["Deposit · {n} {coin}","押金 · {n} {coin}"],left:["Left after paying · {n} {coin}","付完还剩 · {n} {coin}"],homesNote:["The homes are fictional. Rents reflect local rates.","房源虚构，租金参考当地行情。"],ons:["Rent figures for the one- and two-bedroom flats · Office for National Statistics, November 2026.","一居、两居租金参考 · 英国统计局，2026 年 11 月。"],ogl:["Contains public sector information licensed under the Open Government Licence v3.0.","含依据开放政府许可第 3.0 版使用的公共部门信息。"],take:["I'll take this one.","就这间。"],first:["First rent payment · {n} {coin}","首笔房租 · {n} {coin}"],ask:["Pay {n} {coin} now, including the deposit?","现在连押金一起付 {n} {coin}？"],pay:["Pay rent and deposit","付房租和押金"],others:["Look at the others","再看看别的"],close:["Close","关上"],paid:["Rent and deposit paid · {n} {coin}","已付房租和押金 · {n} {coin}"],lit:["One window lights up in the place you've chosen.","选中的住处亮起一扇窗。"],mine:["That's my window.","那扇窗是我的了。"],enter:["Go in","进店"],homeward:["Go home","回家"],serve:["Cooking tonight, or shall I wrap something up?","今晚自己做，还是给你包一份带走？"],groceries:["Groceries","买菜"],ready:["Ready to eat","现成的吃食"],milk:["Milk · 4 pints","牛奶 · 4 品脱"],eggs:["Eggs · box of 6","鸡蛋 · 6 个装"],bread:["White bread · 800 g loaf","白面包 · 800 克一条"],rice:["Rice · 1 kg bag","大米 · 1 千克一袋"],potatoes:["Potatoes · 2 kg bag","土豆 · 2 千克一袋"],chicken:["Boneless fried chicken meal · serves one","无骨炸鸡套餐 · 单人份"],soup:["Tomato soup · one cup","番茄汤 · 一杯"],toastie:["Cheese toastie","热奶酪三明治"],each:["{n} {coin} each","单价 {n} {coin}"],unpriced:["Price to be checked","价格待核"],add:["Add to basket","放进篮子"],less:["Put one back","放回一份"],source:["Groceries about {pct}% above online supermarket prices. Chicken meal estimated. Both to be checked.","食材比超市网价高约 {pct}%，炸鸡套餐另行估价。两项均待核。"],total:["Food subtotal · {n} {coin}","食物小计 · {n} {coin}"],payNow:["Pay {n} {coin}","付 {n} {coin}"],toStreet:["Back to the street","回街上"],short:["I haven't got enough for that.","我手头的钱不够。"],opening:["Opening the door…","正在开门…"],lamp:["Bedside lamp","床头灯"],rug:["Bedside rug","床边毯"],thingTag:["{what} · {n} {coin}","{what} · {n} {coin}"],lampBag:["Drag here to buy","拖到这里购买"],lampShort:["{n} {coin} short","还差 {n} {coin}"],thingsMine:["The lamp and the rug are both at home now.","灯和毯子都在家里了。"],rugTap:["The new rug is here. Tap it to roll it out.","新毯子送到了，点一下铺开。"],rugDone:["That's nicer underfoot.","脚下舒服多了。"],spotAsk:["Could you bring mine over?","能给我送过来吗？"],spotSame:["Same spot as last time?","还送到老地方吗？"],spotTa:["Ta. That's warmed my hands up.","暖到手指头了。"],spotTaFood:["Ta. Saved me getting up!","谢谢，省得我起来了。"],spotTaAgain:["You remembered. Lovely.","你还记得，真好。"],spotOff:["Off you go. Your stall's waiting.","去吧，你的摊子等着呢。"],lampHome:["For home","给家添点东西"],thingPaid:["{what} delivered · {n} {coin} paid","{what}已送到家 · 已付 {n} {coin}"],lampTap:["Tap the lamp to switch it on or off.","点一下床头灯，能关能开。"],bkThings:["Things for my room","屋里添的东西"],bkTravel:["Getting about","出行"],bought:["Paid · {n} {coin}","已付 · {n} {coin}"],supper:["Make supper","做晚饭"],bite:["Something to eat","吃点东西"],hot:["Eat while it's hot","趁热吃"],save:["Save the rest for tomorrow","剩下的留到明天"],bare:["Nothing to cook yet. Try the shop with the green door.","柜子还空着，去绿门那家店看看吧。"],"eggs-toast":["Eggs on toast","鸡蛋配吐司"],"egg-rice":["Egg fried rice","蛋炒饭"],"eggs-potatoes":["Eggs and potatoes","鸡蛋土豆"],"milk-toast":["Toast and a glass of milk","吐司配牛奶"],"chicken-hot":["Fried chicken","炸鸡"],lights:["Sleep","睡觉"],sleep:["How long shall I sleep?","睡多久呢？"],hours:["{hours} hours","睡 {hours} 小时"],morning:["Until morning","睡到早上"],wake:["Wake at {wake}","{wake} 醒"],cost:["Living costs still add up while you sleep.","睡觉跳过的时间照样算生活费。"],early:["Fancy an early night?","想早点睡吗？"],stayUp:["Stay up","先不睡"],walkHome:["Walked home in {n} minutes","走了 {n} 分钟到家"],talk:["Have a chat","聊聊"],askStall:["Ask about the stall","问摆摊的事"],yes:["Accept","接受"],no:["Not now","不聊"],bye:["See you later.","回头见。"],shopName:["Shop assistant","绿门店员"],traderName:["Old market trader","老摊主"],shopAsk1:["Got a minute while the kettle boils?","水还没开，聊两句吗？"],shopAsk2:["Fancy a quick word about the market?","想聊两句集市的事吗？"],traderAsk1:["Room for one more on here. Fancy a chat?","这儿还坐得下一个。聊聊吗？"],traderAsk2:["Care to hear what I used to have for lunch here?","想听听我从前在这儿午饭吃什么吗？"],shopNo1:["Right you are. I'll get back to the till.","好呀，我回去看收银台了。"],shopNo2:["Another time, then. Mind that puddle!","那下次吧。当心那摊水！"],traderNo1:["Fair enough. I'll stretch my legs.","行，我也去活动活动腿脚。"],traderNo2:["Off you go, love. I'll be off too.","你忙吧，我也走走。"],shopHiMarket:["It's market day. I've only got ten minutes for lunch.","今天赶集，我只有十分钟吃午饭。"],shopHiNew:["Looking for a room? Try the board by the green door.","找住处吗？看看绿门旁的招租板吧。"],shopHiFirst:["Found yourself a place, then?","住处定下来啦？"],shopHi:["Did you spot your window from the street last night?","昨晚在街上看见自家那扇窗了吗？"],traderHi:["Glad you could join me.","你能来陪我坐坐，真好。"],putting:["How's your putting?","推杆练得怎么样？"],"shop:break":["Half twelve. I get ten minutes for lunch, then it's back to the till.","十二点半。吃十分钟午饭，就得回去收银了。"],"shop:spend":["I'd go up to {budget} {coin} for my favourite. A cheese toastie with those lovely crispy edges.","要是我最爱的奶酪热三明治，我最多肯花 {budget} {coin}。就爱那圈脆边。"],"trader:break":["Eleven suits me. I'll have a nose round the stalls then.","十一点我有空，正好去摊子上转转。"],"trader:spend":["Tomato soup in a big mug. Warms both hands. I'd pay up to {budget} {coin} for a full one.","番茄汤，得用大杯装，两只手都能捂暖。满满一杯我最多出 {budget} {coin}。"],aiOff:["The AI is offline. You can still ask the usual things.","AI 不在线，还可以照原来那样问。"],tapHint:["Tap the ground twice to run there. Tap a person twice to talk.","点两下地面就跑过去，点两下人就和他说话。"],busyNow:["Sorry, got to dash. Catch you later!","不好意思，赶时间，回头聊！"],moveHint:["Push further to run. Tap with two fingers to jump.","手指推远一点就跑，两根手指一起点就跳。"],keyHint:["WASD to walk, hold Shift to run, Space to jump.","WASD 走，按住 Shift 跑，空格跳。"],moira:["Moira","莫伊拉"],toolCloth:["Soft cloth","软布"],toolMop:["Mop","拖把"],shGlass:["Soft cloth for the glass. Press and wipe across, like this.","玻璃用软布。像这样，按住横着擦。"],shCase:["Wipe the glass on the counter next.","再擦柜台那块玻璃。"],shBack:["Boxes on the shelf, bags by the back door.","纸箱上架，垃圾袋拎到后门。"],shMuddle:["These got muddled. Pop them back in the case.","这几样放乱了，放回柜里去。"],shWantCloth:["Try the soft cloth on that.","这儿换软布试试。"],shWantMop:["Use the mop on the tiles.","地砖用拖把拖。"],shTiles:["Use the mop on the tiles.","地砖用拖把拖。"],shMud:["Oh dear, I've brought half the garden in.","哎哟，鞋底的泥全带进来了。"],shSign:["Sign out first. Leave a dry way through, then mop up.","先摆牌，留条干路，再拖泥水。"],shPut:["Put the sign out","摆好警示牌"],shPast:["Can I get past here?","从这儿能过去吗？"],shWay:["This way, please. It's dry here.","请走这边，这儿地是干的。"],shTa:["Ta, love.","谢啦。"],shPrint:["There's a boot print here.","这儿还有个鞋印。"],shThumb:["You've missed a thumbprint there.","那儿还有个手指印。"],shHelp:["I'll do this bit. You finish that side.","这块我来，你把那边收个尾。"],shDry:["All dry now. You can bring the sign in.","地干了，牌子可以收了。"],shDone:["That's us done. I'll let Jo know.","齐活了，我去跟乔说一声。"],shSlip:["Paid trial · {h} hours","带薪试班 · {h} 小时"],shPay:["Gross pay due · {pay} {coin}","税前待发 · {pay} {coin}"],rotaTrial:["Paid trial · {date} · {time}","带薪试班 · {date} · {time}"],rotaPay:["{pay} {coin} before tax · Payday {date}, 18:00","税前 {pay} {coin} · {date} 18:00 到账"],rotaTake:["Take the shift","接这班"],rotaOther:["Try another day","换一天"],rotaDays:["Update availability","改可上班的日子"],rotaLater:["Come back later","回头再来"],rotaHired:["You've got the job.","以后就来这儿干吧。"],rotaMine:["My rota","我的班表"],rotaThis:["This week","本周"],rotaNext:["Next week","下周"],rotaCell:["{date} · {place} · {time}","{date} · {place} · {time}"],rotaBooked:["Booked","已排好"],rotaMissed:["Missed","没上成"],rotaDue:["Pay due · {date} at 18:00","待发 · {date} 18:00"],rotaPaid:["Paid","已付"],rotaNone:["No shifts this week.","这周没有班。"],rotaFirst:["You get first pick next week.","下周的班你先挑。"],rotaPick:["Pick up to {n}, then I'll check each one.","最多挑 {n} 班，挑好我一格一格跟你对。"],rotaPicked:["These, please","就这几天"],rotaTooLate:["This shift pays after rent is due.","这班的工资交租后才到。"],rotaGapWith:["Counting booked shifts, I'll be {gap} {coin} short on rent day.","算上已排好的班，交租那天还差 {gap} {coin}。"],rotaGap:["I'll be {gap} {coin} short on rent day.","交租那天还差 {gap} {coin}。"],rotaAsk:["Ask about shifts","问问排班"],rotaAsk1:["Shall I put you down for {day}?","{day}这班，给你留吗？"],rotaYes:["Yes, please","好，给我留着"],rotaNo:["I can't do {day}","{day}不行"],rotaCut:["One less shift this week. No fine.","这周少排一班，不罚钱。"],rotaCutNext:["One less shift next week. No fine.","下周少排一班，不罚钱。"],shStart:["Start my shift","上工"],shTomorrow:["Green Door tomorrow at eight.","明早八点，绿门。"],shOff:["Best set off now. You start at eight.","该出门了，八点开工。"],shEarly:["You're early. You start at eight.","来早了，八点才开工。"],shWait:["Wait till eight","等到八点"],shOut:["Pop out","出去转转"],shLate:["You're late. Can you stay till {end}?","来晚了，能干到 {end} 吗？"],shStay:["I can stay","能"],shMove:["Rearrange","另约一天"],shMissed:["You missed your shift. Speak to Jo.","错过这班了，找乔再约。"],shWork:["Green Door · {h} hours","绿门 · {h} 小时"],wagesIn:["Wages in · +{n} {coin}","工钱到账 · +{n} {coin}"],wagesLeft:["Balance · {balance} {coin}","余额 · {balance} {coin}"],paySlip:["View payslip","看工资条"],slipHead:["Payslip · Week ending {date}","工资条 · 截至 {date}"],slipTrial:["{date} · {place} trial · 8 hrs × {rate}","{date} · {place}试班 · 8 小时 × {rate}"],slipRow:["{date} · {place} · 8 hrs × {rate}","{date} · {place} · 8 小时 × {rate}"],slipSum:["Gross pay {gross} · Paid {paid} {coin}","税前 {gross} · 到账 {paid} {coin}"],slipTax:["No income tax or National Insurance is deducted in the game.","游戏里暂不扣个税和国民保险费。"],jobNote:["Note the address","记下地址"],jobWhere:["Green door · Ask at the till","绿门里，找收银台"],jobAsk:["Ask about the job","问问清洁的活"],jobMine:["I saw the notice outside. Do you still need a cleaner?","我看见外头的招工纸了。还招人做清洁吗？"],jobWhen:["We do. Jo's the manager. When can you pop in for a chat?","招呢。店长叫乔，你什么时候方便来跟她聊聊？"],slotToday:["Today · {t}","今天 · {t}"],slotTomorrow:["Tomorrow · {t}","明天 · {t}"],slotGone:["Gone","已过"],slipWhat:["Cleaning interview with Jo","找乔面试清洁工"],slipWhere:["Green door · Till · {date} at {time}","绿门店里 · 收银台 · {date} {time}"],slipLeave:["Leave by {leave}","最迟 {leave} 出发"],jobEarly:["You're early. Feel free to have a look round till {time}.","来早了，先逛逛吧，{time} 再过来。"],jobHere:["I'm here to see Jo","我来面试"],jobLate:["Jo's had to get on. Shall we find another time?","乔先去忙了。咱们另约个时间？"],jobMissed:["I missed my interview. I can book another at the till.","我错过面试了，去收银台还能再约。"],jobAgain:["Pick another time","另约时间"],joName:["Jo · Manager","乔 · 店长"],joDays:["Which days suit you?","哪几天方便来？"],daysOk:["These days work for me","这几天都行"],joEight:["Can you get here for eight in the morning?","早上八点能到吗？"],eightYes:["Yes, I can","能"],eightNo:["I need a later start","我得晚点来"],joNoFit:["Nothing fits just yet. Shall we check the days again?","眼下没合适的班，再看看哪天能来？"],own_door:["Could you wipe the glass door?","麻烦擦一下玻璃门。"],own_case:["Put things back, then wipe the glass.","先摆好东西，再擦柜玻璃。"],own_floor:["Could you mop the tiles?","麻烦拖一下地砖。"],own_mud:["Sign first, then leave a dry path as you mop.","先摆牌，留条干路再拖。"],own_back:["Boxes on the shelf, bags to the back door.","箱子上架，袋子拎到后门。"],own_stock:["Could you put more jars and bread in the window?","帮忙把窗边的罐子和面包补齐。"],own_out:["Table and chairs out before we open, please.","开门前麻烦把桌椅摆出去。"],own_tags:["Could you wipe the milk off the price tags?","帮忙擦掉价签上的奶渍。"],mate_door:["You take the door, I'll do the windows.","门归你，窗归我。"],mate_case:["I'll mind the till while you sort the display.","我看收银台，柜里交给你。"],mate_floor:["I'll keep out of your way while you mop.","你拖地，我给你让路。"],mate_mud:["Mud again! Put the sign out. I'll show people in.","又是泥！你摆牌，我来领路。"],mate_back:["I've left the back room to you.","后屋就交给你啦。"],mate_stock:["Our window's looking a bit bare again.","咱们窗边又快卖空啦。"],mate_out:["You set up outside, I'll get the kettle on.","你摆外座，我烧壶水。"],mate_tags:["Those price tags could use your touch again.","那几张价签又得劳你擦擦啦。"],nudgeWipe:["Hold down and wipe across the mark.","按住软布，横着擦过印子。"],nudgeMop:["Hold down and mop over the footprints.","按住拖把，拖过脚印。"],nudgeMove:["Drag the item to the matching outline.","拖到形状相同的空位。"],nudgeSign:["Tap the sign to leave a dry way through.","点一下摆牌，留条干路。"],jo3:["Jo: Thanks for taking care of the shop today.","乔：今天店里辛苦你了。"],jo5:["Jo: That window looks full again, thanks.","乔：橱窗又摆满了，多谢。"],jo8:["Jo: Glad it was you on with me today.","乔：今天跟你搭班，真好。"],joNext:["Got it","知道了"],joWet:["Wet floor, someone coming in. What do you do first?","门口地湿了，有人进来。你先做什么？"],wetSign:["Put the sign out","先摆警示牌"],wetMop:["Start mopping","先拖地"],wetShow:["Show me, please","你示范一下吧"],joSign:["Sign first. See this dry bit? Leave it clear so people can get past.","先摆牌。看见这块干地了吗？留出来让人走。"],joAgain:["Your turn. What comes first?","换你来。先做什么？"],joRight:["That's it. Leave a dry way through, then mop up.","对，留条干路给人走，再拖地。"],joTrial:["It's an eight-hour paid trial. I'll show you the pay date when we pick a day.","愿意试一班吗？八小时，有工钱。挑日子时就能看到哪天发。"],takeTrial:["Take this trial shift","接这班试试"],seeJobs:["Jobs board","招工板"],looking:["Looking for work?","找份工吗？"],later:["Available in the next update","下一步开放"],cleaner:["Cleaner · Wipe the counter and mop the shop floor.","清洁 · 擦柜台，拖净店里的地。"],cleanerAt:["Green Door Grocers · Ask at the till","绿门杂货店 · 到收银台问"],security:["Security guard · Check passes and open the door for visitors.","保安 · 核对通行证，帮来客开门。"],securityAt:["Three Reeds Hall · Main entrance","三芦会馆 · 正门"],porter:["Market porter · Take crates to the shop and stall by handcart.","市场搬运 · 装好手推车，把箱子送到店里和摊位。"],porterAt:["Market · Ask the stallholder on the bench","市场摊位 · 找长凳上的老摊主"],porterTry:["Ask about a trial","问问试班"],porterAway:["The stallholder's on the bench, 7 till 4.","老摊主早上七点到下午四点在长凳那边。"],porterMine:["Ask the stallholder about shifts","排班找长凳上的老摊主"],bossName:["Stallholder","老摊主"],placeGreen:["Green Door","绿门"],placeMarket:["Market porter","市场搬运"],shTomorrowMarket:["Market porter tomorrow at eight.","明早八点，市场搬运。"],shMissedMarket:["You missed your shift. Speak to the stallholder.","错过这班了，找老摊主再约。"],shWorkMarket:["Market porter · {h} hours","市场搬运 · {h} 小时"],tea:["One-off tea round · Take a pot of tea and three cups to the trader on the bench.","送茶零工 · 给长凳上的老摊主送一壶茶、三只杯。"],teaAt:["Green Door Grocers · Table by the door","绿门杂货店 · 门边小桌"],payFree:["{wage} {coin} an hour before tax · 8 hours · No training needed beforehand","税前时薪 {wage} {coin} · 8 小时一班 · 不用先培训"],payTrain:["{wage} {coin} an hour before tax · 8 hours · Training required first","税前时薪 {wage} {coin} · 8 小时一班 · 须先培训"],payTea:["{wage} {coin} an hour before tax · 1 hour · No training needed · Paid on delivery","税前时薪 {wage} {coin} · 1 小时 · 不用培训 · 送到即付"],takeJob:["Take this job","接这份活"],pitchFree:["Pitch available for today","今日有空摊位"],takePitch:["Take this pitch","选这个摊位"],stallKind:["What's on the stall?","摊上卖什么？"],food:["Hot food","热食"],drink:["Hot drinks","热饮"],sweet:["Sweet treats","甜点"],made:["Handmade goods","手工制品"],used:["Second-hand goods","二手货"],signLabel:["What are you selling, in your own words?","用自己的话说说，想卖什么？"],signWhat:["What's going on the sign?","招牌上写什么？"],costEach:["Cost per item · {cost} {coin}","每份成本 · {cost} {coin}"],priceMine:["My price per item","每份卖价"],qtyFood:["Portions to make","备多少份"],qtyDrink:["Cups to make","备多少杯"],qtyThing:["Items to bring","备多少件"],cheaper:["Charge less","便宜点"],dearer:["Charge more","贵一点"],fewer:["One fewer","少一份"],moreOf:["One more","多一份"],pitchFee:["Pitch fee for the day · {fee} {coin}","一天摊租 · {fee} {coin}"],stallTotal:["Pitch and stock · {total} {coin}","摊租和备货共 · {total} {coin}"],openPay:["Pay {total} {coin} and open","付 {total} {coin}，开摊"],leavePitch:["Leave the pitch for someone else","把空摊留给别人"],priceBad:["Price must be above zero.","售价得大于零。"],qtyBad:["Whole items only, at least one.","数量得是整数，至少一份。"],stallShort:["I'm short by {short} {coin}. Could I bring less?","还差 {short} {coin}，少备点呢？"],even:["Break-even sales · {n}","回本份数 · {n}"],evenLoss:["Even if you sell out, you'll make a loss.","全卖光也得亏钱。"],simple:["Figures are simplified. A profit here doesn't guarantee one in real life.","这里的数是简化的，游戏里赚到不等于现实能赚到。"],estimated:["We still need to check our estimates for the pitch fee and stock costs.","摊租和进货成本都是估算的，还得核实。"],openToday:["Open today","今日开张"],priceOnly:["{price} {coin}","{price} {coin}"],saleLine:["Sold · +{price} {coin}","成交 · +{price} {coin}"],count:["Sold · {sold}   Left · {remaining}","已卖 {sold}　还剩 {remaining}"],soldOut:["Sold out for today","今天卖完啦"],serveNext:["Serve next customer","招呼下一位"],packUp:["Pack up","收摊"],packAsk:["Still {remaining} left. Pack up now?","还剩 {remaining}，现在收摊吗？"],stayOpen:["Stay open","再摆一会儿"],closeDay:["Close for the day","今天就到这儿"],quiet:["That's everyone for today.","今天的客人都来过了。"],done:["Done","好了"],dear1:["More than I've got on me, sorry.","抱歉，我身上没带够。"],dear2:["Lovely, but a bit steep for me.","挺喜欢的，就是我嫌贵。"],dear3:["At that price I'd have to leave it.","这个价，我就先不买了。"],slow1:["Sorry, I haven't got time to wait.","抱歉，我没时间等了。"],slow2:["My break's nearly over and the queue's barely moved.","快歇完了，队还没怎么动。"],slow3:["I'd miss my train if I waited.","再等就赶不上火车了。"],fancy1:["Just what I fancied for lunch. One, please.","午饭正想吃这个，来一份。"],fancy2:["I've been craving one all morning. Yes, please!","我馋了一早上了，来一个！"],fancy3:["I was hoping someone would have these. I'll take one.","就盼着有人卖这个呢，我要一份。"],taste1:["Not really my thing, thanks.","这类我不太喜欢，谢谢。"],taste2:["My sister loves these. Me, not so much.","我姐姐喜欢这种，我就算了。"],taste3:["I've tried those before. Not for me, I'm afraid.","我试过这种，实在喜欢不来。"],cold1:["Something hot on a day like this? Yes, please.","这天气能来点热的？给我一份。"],cold2:["I'm frozen through. One to warm me up, please.","冻透了，来一份暖暖身。"],cold3:["I saw the steam and came straight over. One, please.","一见热气我就过来了，来一份。"],eaten1:["I've just had lunch, thanks.","刚吃过午饭，谢谢。"],eaten2:["Smells good, but I'm full.","闻着真香，可我吃饱了。"],eaten3:["I'd love one, but I've just eaten.","是想来一份，可惜刚吃过。"],copy1:["I saw someone buy one. Could I have one too?","我看见有人买了，也给我来一个。"],copy3:["My mate got one here. Now I want one too.","朋友在这儿买了一个，瞧得我也想买了。"],plain1:["I'll have that one, please.","麻烦给我拿这个。"],plain2:["Oh, that'll do nicely. Cheers!","哎，这个正合适。谢啦！"],setup:["Setting up · Opens at {open}","正在备货，{open} 开摊"],wakeDay:["{at} on {day}","{day} {at}"],teaWhere:["The pot's on the table by the green door. The old trader likes three.","壶在绿门旁的桌上。老摊主习惯要三只杯子。"],pot:["Pick up the pot","拿茶壶"],cup:["Take a cup","拿一只杯子"],cupBack:["Put a cup back","放回一只杯子"],setDown:["Set the tea down","放下茶"],noPot:["We've got a table. Any chance of a pot of tea?","桌子倒是有了，能再来壶茶吗？"],noCups:["Three cups, please. The rings are still there, look.","劳驾，三只杯子。瞧，杯印还在呢。"],oneCup:["One for me. Two more from the green door, if you would.","我这一只够了。劳驾去绿门再拿两只。"],twoCups:["One more, love. See that last ring?","还差一只。看见最后那个杯印了吗？"],ok:["Three. There we are. Just where they used to sit.","三只，齐了。正好摆在他们从前坐的地方。"],company:["Expecting company?","还等人来吗？"],flask:["On wet days the three of us used to share one flask.","一下雨，我们仨就分一壶热茶喝。"],teaHour:["That's your hour. Here's your {wage} {coin}.","一小时算满了。这是你的 {wage} {coin}。"],teaPaid:["Tea delivery paid · +{wage} {coin}","送茶工钱到账 · +{wage} {coin}"],noTea:["That's the tea round done for today, thanks.","今天的茶送完啦，多谢。"],teaOff:["The tea's gone cold. Let's leave it till tomorrow.","茶凉了，明天再说吧。"],frontPage:["Main menu","主菜单"],spotAgain:["Your usual spot, then?","还坐老位子？"],spotFirst:["Saved you the dry end. Tea?","干的这头给你留着呢。喝茶吗？"],goOn:["Go on, then.","那就来一杯。"],nextTime:["Next time","下回想改的事"],early12:["Have the shop assistant's lunch ready by 12.30","十二点半前给店员备好午饭"],lessNext:["Bring a little less","少备一点"],priceNext:["Try a lower price","把价钱调低一点试试"],sitNext:["Sit down for a chat on the bench","去长凳上坐下聊聊"],soldAll:["Sold out this time.","这回卖光了。"],sameNext:["Try the same price again","照这个价再试一次"],fold:["Fold it up","折好收起"],inPocket:["I'll keep this in my pocket.","这张我揣兜里了。"],blank:["I can leave it blank for now.","先空着也行。"],"shop?break":["When can you leave the till?","几点有人替你收银？"],"shop?spend":["What's lunch worth to you?","午饭你舍得花多少？"],"trader?spend":["What warms you up out here?","坐这儿靠什么暖身？"],"trader?break":["When can you pop by?","你几点能来逛逛？"],hail0a:["Hi, does soup count as lunch?","嗨，光喝汤算吃午饭吗？"],hail0b:["Ever packed a spoon and forgotten the soup?","你有没有带了勺子却忘了带汤？"],hail1a:["Hi there! One last letter and I'm free!","嗨，再送一封我就收工啦！"],hail1b:["Still like getting birthday cards in the post?","你还喜欢收到寄来的生日卡吗？"],hail2a:["Do you ever peek at the last page?","你看书会偷看最后一页吗？"],hail2b:["Page three and I think I've solved the murder!","才读到第三页，我好像就破案了！"],hail3a:["Hi! Did that sound confident?","嗨！这声招呼听着有底气吗？"],hail3b:["Do you get nervous talking to a camera too?","你对着镜头说话也紧张吗？"],hail4a:["Do you go for the biggest bread roll too?","你挑面包也挑最大的那个吗？"],hail4b:["Hello! Can you smell the bread on me?","你好，闻到我身上的面包香了吗？"],hail5a:["Hello! Do you grow herbs at home?","你好，你在家种香草吗？"],hail5b:["Can you tell mint from basil just by looking?","光看叶子，你分得清薄荷和罗勒吗？"],mem0a:["Hello again. How are you keeping?","又见面啦，最近还好吗？"],mem0b:["We keep meeting. I should bring an extra spoon.","老碰见你，我该多带把勺子了。"],mem1a:["You again! One letter to go!","又是你！还差一封！"],mem1b:["We keep crossing paths. Race you?","咱俩老碰上。比一程？"],mem2a:["I know that face. Yes, I'm quite sure.","这张脸我认得。嗯，肯定。"],mem2b:["We've met a few times. No mystery there.","咱们见过几回了，这倒没悬念。"],mem3a:["Um, hi again. There's that 'um'.","呃，又见面了。又说了个“呃”。"],mem3b:["Hey, you again! Look, no 'um'!","嘿，又碰上了！瞧，这回没说“呃”！"],mem4a:["Hello again, love. Mind the flour.","又见面啦，当心面粉。"],mem4b:["There you are again! Still wrestling with that last roll.","又碰见啦！我还在跟最后那个面团较劲呢。"],mem5a:["Oh, hello again. I know you at least.","啊，又见面了。起码你我认得。"],mem5b:["By now even the mint would know you.","见了这么多回，连薄荷都认得你啦。"],memBuy:["Back for more? What can I get you?","又来啦！这回想买点什么？"],memOnTime:["Right on time for that shift. Thanks!","那班来得真准时，谢谢啦！"],memLate:["Bit late for that shift. Good to see you.","那班晚了点。见到你真好。"],memTea:["That tea you brought me hit the spot.","上回你送的茶，真解乏。"],memSold:["Sold the lot on Saturday! How did that feel?","周六全卖光了！滋味怎么样？"],memLeft:["Had some left on Saturday? Happens to us all.","周六还有剩？摆摊的都碰过。"],memMissed:["We missed you on shift. All right?","那班没见着你，还好吗？"],doorShop:["Walk in","走进去"],doorWork:["Start work","进去上工"],doorHome:["Go home","回家"],wayTea:["I'll say hello at the green door.","去绿门口跟店员打个招呼。"],teaOffer:["Hello! Fancy an hour's work? One tea round, {wage} {coin}.","你好！想送趟茶吗？一小时的活，{wage} {coin}。"],teaGo:["Take the tea to the old trader on the bench.","把茶送给长凳上的老摊主。"],teaTake:["I'll take it · {wage}","这活我接 · {wage}"],teaRound:["Tea round · +{wage} {coin}. Money should last until {to}.","送茶 +{wage} {coin} · 预计能撑到 {to}"],teaRoundMore:["Tea round · +{wage} {coin}. Money should last until {from} → {to}.","送茶 +{wage} {coin} · 预计能撑到 {from} → {to}"],way2:["No market yet. I'll say hello by the jobs board.","还没到集日，去招工板那边跟街坊打个招呼吧。"],way3:["Market day! I can set up in front of the green door.","今天是集日，绿门前的空摊能摆了。"],way4met:["The old trader's on the bench, with room beside him.","老摊主坐在长凳上，身边还有个空位。"],way4:["Looks like someone's sitting on the bench.","长凳上好像坐着个人。"],toBench:["I wonder what the old trader on the bench thinks.","不知道长凳上那位老摊主怎么想。"],toJobs:["I could check the jobs board for a tea round.","去招工板看看有没有送茶的活儿吧。"],idle0:["I could do with a cuppa on that bench.","真想坐那张长凳上喝杯茶。"],idle1:["Wonder what's in the window by the green door today.","不知绿门边的橱窗里今天摆了什么。"],idle2:["Wonder if there's anything new on the jobs board.","猜猜招工板上今天有没有新纸条。"],waitHere:["Wait here a while","在这儿待一会儿"],waitRate:["Ten minutes pass here for every minute you wait.","你等一分钟，镇上过十分钟。"],waitCost:["Living costs still count. You won't earn anything for waiting.","等着也要花生活费，这段时间不挣工钱。"],waitUntil:["Waiting until {time}","等到 {time}"],waitTomorrow:["Waiting until {time} tomorrow","等到明天 {time}"],waitStop:["Stop waiting","不等了"],waitTen:["Ten already. I'd better head home.","都晚上十点了，该回家了。"],waitNight:["If I wait here overnight, that counts as a night's sleep.","在家等到天亮，也算睡了一觉。"],waitSlept:["I slept through the night.","一觉睡到了天亮。"],waitAwake:["Please keep your phone unlocked.","请别让手机锁屏。"],waitPause:["Locking your phone or switching apps pauses the clock.","锁屏或切到别的应用，钟就停了。"],dear4:["That's a bit beyond my budget.","比我打算花的多了点。"],dear5:["I was hoping to spend a bit less.","我还想少花点呢。"],slow4:["I'm due back at work. Sorry!","得赶回去上班了，抱歉！"],slow5:["Can't stop. I'm late as it is.","等不了啦，本来就迟了。"],fancy4:["Oh, you've read my mind. One, please.","哎，正合我心意。来一份。"],fancy5:["That's lunch sorted. I'll have one.","午饭就吃这个了，来一份。"],cold4:["Can barely feel my fingers. One, please.","手指都冻麻了，来一份。"],cold5:["That'll warm me up on the way home. I'll take one.","回家路上正好暖暖身，来一份。"],copy2:["Everyone's getting one. I'll have one too.","看你们都买，我也来一个。"],copy4:["Any more like that one? I'll take one too.","刚才那样的还有吗？我也要一个。"],copy5:["Go on then, make that two of us.","得，我也跟着买一个。"],plain3:["I'll take one, cheers.","给我来一个，谢啦。"],plain4:["That's the one for me.","我就要这个了。"],plain5:["Just the one, thanks.","只要一个，谢谢。"],taste4:["I'm after something a bit different.","我想挑点别的。"],taste5:["I'll pass. More my brother's sort of thing.","我就算了，我弟倒会喜欢。"],eaten4:["I've only just put my fork down!","我这才刚放下叉子呢！"],eaten5:["Couldn't manage another bite, thanks.","一口都吃不下了，谢谢。"],saveAsk:["One left. Save it for the shop assistant?","剩一份了，给店员留吗？"],saveIt:["Save it","留给店员"],sellNow:["Sell it now","现在卖掉"],aside:["1 set aside","留了 1 份"],dealHot:["One for me, one for my mate. Any cheaper for two?","我和朋友一人一份，拿两份能便宜点吗？"],dealSweet:["I fancy a second one for later. Any deal on two?","还想留一个晚点吃，买两个能便宜点吗？"],dealThing:["I like both of these. Would you take less for the pair?","这两件我都喜欢，一起拿能少点吗？"],dealGive:["Give a discount","便宜点卖"],dealGiveSmall:["{total} {coin} for two · {price} off each","两份共 {total} {coin} · 每份减 {price} {coin}"],dealStick:["Stick to the price","按原价卖"],dealStickSmall:["{total} {coin} for two · May buy one or none","两份原价 {total} {coin} · 可能只买一份或不买"],dealYes:["Lovely, I'll take both. Cheers!","好嘞，两个都要了。谢啦！"],dealOne:["Fair enough. Just the one, then.","行，那就拿一个吧。"],dealLeft:["Bit much for me, then. Thanks anyway.","那就有点贵了，还是谢谢你。"],noteTwo:["{time} · Customer · Bought two at a discount · +{n} {coin}","{time} · 客人 · 折价买了两份 · +{n} {coin}"],noteOne:["{time} · Customer · Bought one at full price · +{n} {coin}","{time} · 客人 · 原价买了一份 · +{n} {coin}"],noteLeft:["{time} · Customer · Asked for a discount and left · {n} {coin}","{time} · 客人 · 没谈拢，没买 · {n} {coin}"],keptSold:["{arrival} · Shop assistant · Saved lunch collected · +{price} {coin}","{arrival} · 店员 · 买走了留的午饭 · +{price} {coin}"],keptBack:["{arrival} · Shop assistant · Lunch set aside · Over budget","{arrival} · 店员 · 留了没买 · 超出预算"],keptNot:["Shop assistant · Last one sold before her break","店员 · 午休前最后一份已卖出"],goneEarly:["Sold out before the shop assistant's break","店员午休前已售罄"],notes:["My notes from last time","上回勾的几条"],noNotes:["Nothing ticked. I can still set up.","上回没勾，也能摆摊。"],myself:["I'll set the price and quantity myself.","定什么价、备多少，我自己拿主意。"],twoDays:["Two Saturdays at the market","两个周六的摊账"],lastTime:["Last time · {date}","上回 · {date}"],thisTime:["This time · {date}","这回 · {date}"],compareDays:["Compare days","对比两次"],vsGave:["I made {n} {coin} more. Last time I took {n} off the pair.","这回多赚了 {n} {coin}，上回两份共让了 {n} {coin}。"],vPrice:["List price","标价"],vQty:["Brought","备货"],vSold:["Sold","卖出"],vLeft:["Left over","剩下"],vTakings:["Takings","卖货收入"],vStock:["Stock costs","备货成本"],vFee:["Pitch fee","摊租"],vGain:["Profit or loss","盈亏"],vs_more:["I made {n} {coin} more this time.","这回多赚了 {n} {coin}。"],vs_same:["Much the same as last time.","跟上回差不多。"],vs_less:["I made {n} {coin} less this time.","这回少赚了 {n} {coin}。"],vs_better:["I'm {n} {coin} better off than last time.","跟上回比，这回少亏了 {n} {coin}。"],vs_worse:["I'm {n} {coin} worse off than last time.","跟上回比，这回多亏了 {n} {coin}。"],vs_even:["I broke even this time.","这回正好回本。"],vs_turnedUp:["I made a profit this time, after a loss last time.","上回亏了，这回赚了。"],vs_turnedDown:["I made a loss this time, after a profit last time.","上回赚了，这回亏了。"],emptyPitch:["Empty pitch","空摊"],sharedMeal:["I was short of cash, so a neighbour shared their dinner with me.","饭钱不够，街坊把晚饭分了我一份。"],myBook:["My account book","我的账本"],bkBills:["Household bills","家里的账单"],bkOut:["Meals out","在外面吃的"],owedRow:["Still owed","还欠着"],owedNote:["My next earnings go towards this first.","下回有钱进来，先还这笔。"],billsPaid:["Rent and bills paid · {n} {coin}","房租和账单付了 · {n} {coin}"],billsShort:["I couldn't cover the rent and bills. I still owe {n} {coin}.","房租和账单没付够，还欠 {n} {coin}。"],ateOut:["The cupboard was bare, so I ate out · {n} {coin} (estimate)","柜子空了，在外面吃了一顿 · {n} {coin}（估算）"],paidBack:["Paid back · {n} {coin}","还欠款 · {n} {coin}"],threeDays:["Three days in {town}","在{town}的头三天"],arrived:["Cash on arrival","到镇时的钱"],bkRent:["Rent paid in advance","预付房租"],bkDeposit:["Deposit held","押金占用"],bkReady:["Ready-made meals","现成饭食"],bkWages:["Wages","工钱"],leftTonight:["Cash left","还剩多少"],untilIf:["With {home}, I'd have enough until {date}.","假如换{home}，钱能撑到 {date}。"],sharedIf:["a shared place","合租"],laneIf:["a one-bed","一居室"],riverIf:["a two-bed","两居室"],until:["At this rate, my money should last until {date}.","照这样花，钱能撑到 {date}。"],needJob:["I'll need a job to stay here.","想住下去，得找份工。"],monthLike:["What I'd spend in a month","照这样过，一个月要花多少"],shiftsFor:["At {wage} {coin} an hour before tax, I'd need about {n} eight-hour shifts to cover a month's rent, bills and food.","税前每小时挣 {wage} {coin}，一天干八小时，得干大约 {n} 天才够付一个月的房租、账单和伙食费。"],bill_rent:["Monthly rent","月租"],bill_council:["Council tax","市政税"],bill_energy:["Gas and electricity","燃气和电"],bill_water:["Water","水费"],bill_broadband:["Broadband","宽带"],bill_phone:["Mobile phone","手机"],bill_food:["Food at home","在家吃饭"],included:["Included in rent","房租已包"],soFar:["That's just the costs we know so far.","这里只算了目前知道的开销。"],newLook:["Change my look","换样子"],sharedShort:["Shared","合租"],laneShort:["One-bed","一居室"],riverShort:["Two-bed","两居室"],trying:["Just seeing what it'd cost to move.","先算算换个住处要花多少，暂时不搬。"],entries:["See all entries","查看全部明细"],accounts:["Today's accounts","今天的账"],colDate:["Date","日期"],colWhat:["What it was for","事由"],colOut:["Money out","支出"],colIn:["Money in","收入"],colLeft:["Balance · {coin}","余额 · {coin}"],closeBook:["Close the book","合上账本"],noteDeposit:["The deposit ties up cash, but it isn't a monthly bill.","押金占着钱，不是每月都要交。"],noteIncome:["I can't count on regular work delivering tea or running a stall.","送茶和摆摊都不一定有活儿，不能当固定收入算。"],noteFood:["If there's any food left in the cupboard, I can use it on day four.","柜里要是还有吃的，第四天还能接着吃。"],noteAdd:["I still need to allow for travel and public liability insurance for the stall.","还得算上交通费和摆摊的公众责任险。"],shopBuys:["Just in time for lunch. Thanks!","正好赶上午饭，谢谢！"],shopLate:["My break's up. I'll have some bread back at the shop.","午休结束了，我回店里吃点面包吧。"],shopDear:["Sorry, that's a bit more than I can spend today.","不好意思，今天我花不了这么多。"],shopGone:["All gone? I'll head back, then.","卖完啦？那我先回去了。"],noteLate:["{arrival} · Shop assistant · Break over before lunch was ready","{arrival} · 店员 · 午休结束，没等到午饭"],noteSold:["{arrival} · Shop assistant · Lunch sold · +{price} {coin}","{arrival} · 店员 · 买了午饭 · +{price} {coin}"],noteDear:["{arrival} · Shop assistant · Over budget","{arrival} · 店员 · 超出预算"],noteGone:["{arrival} · Shop assistant · Sold out","{arrival} · 店员 · 已售完"],stallDay:["My day at the market","我的一天摊账"],stockAt:["Stock at opening","开摊备货量"],soldN:["Number sold","卖出数量"],unsold:["Unsold stock","未卖数量"],priceEach:["Price per item","每份售价"],takings:["Stall takings","卖货收入"],pitchWord:["Pitch fee","摊租"],stockWord:["Stock and ingredients","货物和原料"],gain:["The stall made {gain} {coin} today.","今天摆摊赚了 {gain} {coin}。"],loss:["The stall came up {loss} {coin} short today.","今天摆摊亏了 {loss} {coin}。"],evens:["The takings covered the day's costs exactly.","今天卖的钱刚好抵了本。"],day:["Day {day}","第 {day} 天"],rest:["Clock paused. Tap to carry on.","钟停了，点一下接着玩。"],sideways:["Turn your phone sideways to play.","把手机横过来玩。"],broken:["The street didn't load. Please reopen the page.","街没载进来，请重新打开这一页。"]};let zs="en";const Rv=n=>{zs=n,document.documentElement.lang=n==="zh"?"zh-CN":"en"};function Ie(n,e={},t=zs){const i=t==="zh"?1:0,s=i?"zh":"en",r=it.town.name[s],a={town:r,Town:r[0].toUpperCase()+r.slice(1),coin:it.town.coin[s],...e};return Av[n][i].replace(/\{(\w+)\}/g,(o,c)=>{if(!(c in a))throw new Error(`${n} 缺 ${c}`);return String(a[c])})}const St=n=>(n/100).toLocaleString("en-GB",n%100?{minimumFractionDigits:2}:{maximumFractionDigits:0}),Jh=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],Qh="日一二三四五六",jh=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],eu=n=>zs==="zh"?"周"+Qh[n.getUTCDay()]:Jh[n.getUTCDay()],Ic=n=>zs==="zh"?`${n.getUTCFullYear()}年${n.getUTCMonth()+1}月${n.getUTCDate()}日`:`${n.getUTCDate()} ${jh[n.getUTCMonth()]} ${n.getUTCFullYear()}`,tu=n=>{const e=n.getUTCDay(),t=n.getUTCMonth(),i=n.getUTCDate();return zs==="zh"?`${t+1}月${i}日 周${Qh[e]}`:`${Jh[e]} ${i} ${jh[t]}`},Or=()=>document.getElementById("panel");function Pe(n,e="",...t){const i=document.createElement(n);return e&&(i.className=e),i.append(...t),i}function Pt(n,e,t){const i=Pe("button",n,e);return i.type="button",i.addEventListener("click",t),i}const ts=(n,...e)=>{const t=Or(),i=Pe("section","sheet "+n,...e);i.setAttribute("role","dialog"),t.replaceChildren(i),t.hidden=!1},Qo=()=>{Or().hidden=!0,Or().replaceChildren()},jo=()=>!Or().hidden,Cv=(n,e)=>new Promise(t=>{const i={},s=Pe("p","num sum"),r=Pe("p","warn"," "),a=Pt("main","",()=>t(i)),o=[],c=()=>{const h=Wh(it,i);s.textContent=Ie("total",{n:St(h)}),a.textContent=Ie("payNow",{n:St(h)}),a.disabled=!h||h>n,r.textContent=h>n?Ie("short"):" ",o.forEach(f=>f())},l=h=>{const f=Pe("div","item",Pe("b","",Ie(h.id)),Pe("span","num",h.sell?Ie("each",{n:St(Xo(it,h.id))}):Ie("unpriced")));if(f.dataset.id=h.id,!h.sell)return f.classList.add("off"),f;const g=Pe("i","num","0"),x=Pt("step","+",()=>{i[h.id]=Math.min(9,(i[h.id]??0)+1),c()}),m=Pt("step","−",()=>{i[h.id]=Math.max(0,(i[h.id]??0)-1),c()});return x.setAttribute("aria-label",Ie("add")),m.setAttribute("aria-label",Ie("less")),o.push(()=>{g.textContent=String(i[h.id]??0),m.disabled=!i[h.id],x.disabled=i[h.id]===9}),f.append(Pe("div","count",m,g,x)),f},u=(h,f)=>Pe("div","col",Pe("h2","",Ie(h)),...it.shop.items.filter(g=>!!g.ready===f).map(l)),d=u("ready",!0);ts("shelf",Pe("p","serve",Ie("serve")),Pe("div","shelves",u("groceries",!1),d),Pe("p","small",Ie("source",{pct:Math.round((it.shop.factor-1)*100)})),Pe("div","foot",Pt("plain",Ie("toStreet"),()=>t(null)),Pe("div","due",s,r),a)),c()}),Pv=(n,e,t,i={cap:null})=>new Promise(s=>{const r=l=>it.shop.items.some(u=>u.id===l&&u.ready),a=(e%Gt+Gt)%Gt,o=()=>{const l=qo(it,t),u=l.map(d=>{const h=Pt("card",Pe("b","",Ie(r(d)?d+"-hot":d)),()=>s({eat:d}));return r(d)&&h.append(Pe("span","",Ie("hot"))),h.dataset.id=d,h});ts("room",Pe("header","",Pe("h1","",Ie(a>=960||a<240?"supper":"bite")),Pt("plain",Ie("newLook"),()=>s("look"))),...i.note?[Pe("p","note",i.note)]:[],l.length?Pe("div","cards",...u):Pe("p","",Ie("bare")),Pe("div","foot",Pt("plain",Ie("toStreet"),()=>s(null)),...zt(e)>=3?[Pt("plain",Ie("accounts"),()=>s("book"))]:[],...zt(e)>=2?[Pt("plain",Ie("waitHere"),()=>s("wait"))]:[],Pt("main",Ie("lights"),c)))},c=()=>{const l=E_(it,e).map(u=>{const d={...u,wake:Math.min(u.wake,i.cap??1/0)},h=ss(n,d.wake),f=Bh(Math.floor(d.wake/10)*10),g=zt(d.wake)>zt(e)?Ie("wakeDay",{at:f,day:eu(h)}):f,x=Pt("card",Pe("b","",d.id==="morning"?Ie("morning"):Ie("hours",{hours:Number(d.id.slice(1))})),()=>s({sleep:d.wake}));return x.append(Pe("span","num",Ie("wake",{wake:g}))),x.dataset.id=d.id,x});ts("bed",Pe("h1","",Ie("sleep")),...i.note?[Pe("p","note",i.note)]:[],...T_(it,e)?[Pe("p","",Ie("early"))]:[],Pe("div","cards three",...l),Pe("p","",Ie("cost")),Pe("div","foot",Pt("plain",Ie("stayUp"),o)))};o()}),Dc={rent:"bkRent",deposit:"bkDeposit",groceries:"groceries",ready:"bkReady",pitch:"pitchWord",stock:"stockWord",wages:"bkWages",takings:"takings",out:"bkOut",bills:"bkBills",things:"bkThings",travel:"bkTravel"},Vi=(n,e,t="")=>Pe("div","line "+t,Pe("span","",n),Pe("b","num",e)),Lv=n=>(n<0?"−":"+")+St(Math.abs(n)),Iv=(n,e,t,i,s,r)=>new Promise(a=>{const o=bv(it,n);let c=e;const l=Xx(r.owed),u=()=>Ie(zt(s)>3?"myBook":"threeDays"),d=zt(s)<=3&&Object.values(r.pantry).some(g=>g>0),h=()=>{const g=wv(it,c,t,i,s,o.left,r.moved,r.pantry,r.ate),x=new Date(g.until+"T00:00:00Z"),m=it.homes.homes.map(p=>p.id).map(p=>{const y=Pt("chip",Ie(p+"Short"),()=>{c=p,h()});return y.dataset.id=p,y.classList.toggle("on",p===c),y});ts("ledger",Pe("header","",Pe("h1","",u()),Pt("plain",Ie("entries"),f),Pt("main",Ie("closeBook"),()=>a())),Pe("div","cols",Pe("div","wallet",Vi(Ie("arrived"),St(o.start)),...o.rows.map(p=>Vi(Ie(Dc[p.kind]),Lv(p.amount))),Vi(Ie("leftTonight"),St(o.left),"sum"),...l?[Vi(Ie("owedRow"),St(l),"owed"),Pe("p","",Ie("owedNote"))]:[],...l&&c===e?[]:[Pe("p","until",c===e?Ie("until",{date:Ic(x)}):Ie("untilIf",{home:Ie(c+"If"),date:Ic(x)}))],Pe("p","",Ie("needJob"))),Pe("div","month",Pe("div","tryon",...m),...g.rows.map(p=>Vi(Ie("bill_"+p.bill),p.amount===null?Ie("included"):St(p.amount))),Vi(Ie("monthLike"),St(g.total),"sum"),Pe("p","",Ie("shiftsFor",{wage:St(Vh(it,t)),n:g.shifts})),Pe("p","small",Ie(c===e?"soFar":"trying")))))},f=()=>{const g=p=>Pe("tr","",...p.map((y,w)=>Pe(w>1?"td":"th",w>1?"num":"",y))),x=Pe("table","",g([Ie("colDate"),Ie("colWhat"),Ie("colOut"),Ie("colIn"),Ie("colLeft")]),...Ev(it,i,n).map(p=>g([tu(p.day),Ie(p.kind==="bills"?"bill_"+p.what:Dc[p.kind])+(p.kind==="out"&&p.n>1?` × ${p.n}`:""),p.amount<0?St(-p.amount):"",p.amount>0?St(p.amount):"",St(p.left)])));ts("entries",Pe("header","",Pe("h1","",u()),Pt("main",Ie("back"),h)),x,...["noteDeposit","noteIncome",...d?["noteFood"]:[],"noteAdd","simple"].map(p=>Pe("p","small",Ie(p)+" ")));const m=x.parentElement;m&&(m.scrollTop=m.scrollHeight)};h()}),ot=n=>document.querySelector(n),Gs=new URLSearchParams(location.search),el=(Gs.get("lang")??navigator.language).startsWith("zh");Rv(el?"zh":"en");const Ln=!Gs.get("fake"),ze=el?{goOn:"接着过",anew:"重新开一局",sure:"真要重来?再点一次",home:"蓝门合租屋",grocer:"绿篷杂货铺",tea:"茶室",see:"看房间",in:"回家",buy:"买菜",hire:"租车 · 1 币",poor:"钱不够,还差 {n} 币。",shut:"茶室还在收拾,过几天再来。",bare:"柜子还空着。往北走,绿篷那家卖菜。",welcome:"先去蓝门看看房间吧,就在前面右手边。",rentHead:"蓝门合租屋,一间房",month:"头一个月房租(水电网全包)",dep:"押金(搬走时退)",total:"今天要付",left:"付完还剩",next:"下次交租",yes:"租下来",no:"再想想",moved:"租好了。北边绿篷可以买菜,回来做饭。",bought:"买好了,回蓝门就能做饭。",ate:"吃好了。",woke:"早上好。",hired:"租好了,一小时内上下车不再收钱。",dues:"到期的账付了 {n} 币。",owe:"钱不够,还欠 {n} 币。",out:"昨天在外面吃,花了 {n} 币。",wait:"歇了一小时。",first:"第一人称",third:"看背影",ride:"骑车",off:"下车",stop:"停车中…",tight:"这儿太窄,往前一点再下",map:"地图",close:"关上",go:"出发",how:`左半边滑动走路,推远就跑;右半边滑动转头。
走到绿色自行车旁边可以骑。点小地图看整张。`,keys:`WASD 走路,按住 Shift 跑,拖动鼠标转头,E 上下车,M 看地图。
走到绿色自行车旁边可以骑。`,fake:"试手感用的假街区"}:{goOn:"Carry on",anew:"Start again",sure:"Really start again? Tap once more",home:"Blue door",grocer:"Green awning",tea:"Tea room",see:"See the room",in:"Go in",buy:"Shop",hire:"Hire · 1 coin",poor:"Not enough. {n} coins short.",shut:"The tea room is still getting ready. Try again in a few days.",bare:"Nothing to cook yet. The green awning up the street sells food.",welcome:"Have a look at the room first. The blue door, just ahead on the right.",rentHead:"Blue door, one room in a shared house",month:"First month, bills included",dep:"Deposit, back when you leave",total:"To pay today",left:"Left after that",next:"Next rent day",yes:"Take the room",no:"Not yet",moved:"It is yours. The green awning up the street sells food to cook.",bought:"Got it. Cook it back at the blue door.",ate:"That was good.",woke:"Good morning.",hired:"Hired. Get on and off free for an hour.",dues:"Bills paid: {n} coins.",owe:"Not enough for the bills. You owe {n} coins.",out:"You ate out yesterday: {n} coins.",wait:"An hour went by.",first:"My eyes",third:"From behind",ride:"Ride",off:"Get off",stop:"Stopping…",tight:"Too narrow here. Roll on a little.",map:"Map",close:"Close",go:"Start",how:`Slide on the left to walk, further to run. Slide on the right to look around.
Walk up to the green bicycle to ride. Tap the small map to open it.`,keys:`WASD to walk, hold Shift to run, drag to look, E for the bicycle, M for the map.
Walk up to the green bicycle to ride.`,fake:"Made-up streets for testing"},en=Gs.get("fake")?n_:await(await fetch("./street.json")).json(),Te=new d_(en),oi=__(en,Te.walls,...await Promise.all([p_(),Mv()])),nu=ot("#view"),Pn=new j0({canvas:nu,antialias:!0,powerPreference:"high-performance"}),zn=new ln(55,1,.1,320),Bn=S_(),Mo=y_(),Is=new qt;Pn.toneMapping=To;Pn.shadowMap.enabled=!0;Pn.shadowMap.type=Ms;Pn.shadowMap.autoUpdate=!1;Bn.all.rotation.order="YXZ";Is.rotation.order="YXZ";Is.add(Mo.all);oi.scene.add(Is,Bn.all);const En=new t_(nu,ot("#joystick"));let Gr=!1;addEventListener("keydown",n=>{n.key==="Shift"&&(Gr=!0)});addEventListener("keyup",n=>{n.key==="Shift"&&(Gr=!1)});addEventListener("blur",()=>{Gr=!1});for(const n of document.querySelectorAll(".credit"))if(!en.credit)n.textContent=ze.fake;else if(n.closest("button"))n.textContent="© OpenStreetMap";else{const e=document.createElement("a");e.href="https://www.openstreetmap.org/copyright",e.target="_blank",e.rel="noopener",e.textContent="Map data from OpenStreetMap (ODbL)",n.append(e),n.closest("#open")&&n.append(document.createElement("br"),"Heights: © Environment Agency copyright and/or database right 2022. All rights reserved.")}const Dv=()=>{ot("#how").textContent=matchMedia("(pointer: coarse)").matches?ze.how:ze.keys,ot("#go").hidden=!1};ot("#go").textContent=ze.go;ot("#close").textContent=ze.close;ot("#mini").setAttribute("aria-label",ze.map);const iu=ot("#mini canvas"),ii=ot("#map canvas"),xi=new Dh(en.box,124,124),Si=new Dh(en.box,800,380),So=()=>Math.min(devicePixelRatio,2),Nc=(n,e)=>{n.width=Math.round(e.w*So()),n.height=Math.round(e.h*So())},tl=Ln?fv(Te.walls):[],Nv=xv(oi.scene,tl),Uv={home:"#2f5fa8",grocer:"#2f7d4f",tea:"#b0702f"},su=tl.map(n=>({x:n.x,z:n.z,name:ze[n.id],color:Uv[n.id]}));let Ds=null;try{Ds=localStorage}catch{}let Ae=Ln&&Ds&&uv(Ds)||Zh(new Date);const Fv=!!Ae.me;if(Ae.me){const n=Te.walls.push(Ae.me.x,Ae.me.z,.3);Te.walls.inside(n.x,n.z)||(Te.x=n.x,Te.z=n.z,Te.face=Te.yaw=Ae.me.face)}Ae.bike&&Te.bike.place(Ae.bike.x,Ae.bike.z,Ae.bike.face);const Yn=()=>{!Ln||!hi||!Ds||(Ae.me={x:Te.x,z:Te.z,face:Te.face},Ae.bike={x:Te.bike.x,z:Te.bike.z,face:Te.bike.face},dv(Ds,Ae))},Ki=(n,e)=>n.replace("{n}",St(e));let Uc=0,wa=0;function Wn(n,e=5){ot("#line").textContent=n,ot("#line").hidden=!1,clearTimeout(Uc),Uc=window.setTimeout(()=>{ot("#line").hidden=!0},e*1e3)}function yo(n,e=""){const t=$h(Ae,n);Ae=t.s,ru(t.news,e)}function ru(n,e=""){const t=[e,n.out?Ki(ze.out,n.out):"",n.bills?Ki(ze.dues,n.bills):"",n.short?Ki(ze.owe,n.short):""].filter(Boolean).join(" ");t&&Wn(t,7)}async function Ov(){const n=Zo(Ae),e=Hh(it,Ls,n),t=(a,o,c="")=>Pe("tr",c,Pe("td","",a),Pe("td","",o)),i=nv(Ae.start,[{t:Ae.t,kind:"rent",amount:-e.rent}],Ae.t),s=await new Promise(a=>{const o=Pt("main",ze.yes,()=>a(!0));o.disabled=e.left<0,ts("rentnow",Pe("h1","",ze.rentHead),Pe("table","",t(ze.month,St(e.rent)),t(ze.dep,St(e.deposit)),t(ze.total,St(e.total),"sum"),t(ze.left,St(e.left)),t(ze.next,tu(ss(Ae.start,(i-1)*Gt)))),Pe("div","foot",Pt("plain",ze.no,()=>a(!1)),o))});if(Qo(),!s)return;const r=av(Ae);r.ok?(Ae=r.s,Yn(),Wn(ze.moved,7)):Wn(Ki(ze.poor,r.short))}async function kv(){for(;;){const n=Pv(Ae.start,Ae.t,Ae.days.pantry,{cap:cv(Ae)}),e=document.querySelector("#panel .room > p:not(.note)");e&&(e.textContent=ze.bare);const t=await n;if(!t||t==="look")break;if(t==="book"){await Iv(Ae.days.book,Ls,Ae.age,Ae.start,Ae.t,{owed:Ae.days.owed,moved:Ae.days.book.length?Bv():Ae.start,pantry:Ae.days.pantry,ate:Ae.days.ate});continue}if(t==="wait")yo(Ae.t+60,ze.wait);else if("eat"in t){const i=lv(Ae,t.eat);Ae=i.s,ru(i.news,ze.ate)}else yo(t.sleep,ze.woke);if(Yn(),Hs(),Hr(),typeof t=="object"&&"sleep"in t)break}Qo()}const Bv=()=>Ko(Ae.start,Ae.days.book);async function zv(){const n=await Cv(Zo(Ae));if(Qo(),!n)return;const e=ov(Ae,n);e.ok?(Ae=e.s,Yn(),Wn(Ae.home?ze.bought:ze.welcome)):Wn(Ki(ze.poor,e.short))}const au=()=>Ln&&hi&&!Te.riding?mv(tl,Te):null,Gv=()=>{const n=Te.offer;if(n==="ride"&&Ln&&!Jo(Ae))return ze.hire;if(n)return Te.stopping?ze.stop:Te.stuck?ze.tight:ze[n];const e=au();return e?e.id==="home"?Ae.home?ze.in:ze.see:e.id==="grocer"?ze.buy:ze.tea:""};async function ou(){if(jo()||!hi)return;if(Te.offer){if(Te.offer==="ride"&&Ln&&!Jo(Ae)){const e=hv(Ae);if(!e.ok){Wn(Ki(ze.poor,e.short));return}Ae=e.s,Wn(ze.hired)}Te.press(),Yn();return}const n=au();if(n){if(n.id==="tea"){Wn(ze.shut);return}En.setEnabled(!1),await(n.id==="grocer"?zv():Ae.home?kv():Ov()),En.setEnabled(!0),Hr()}}const Hr=()=>{Ln&&(ot("#day").hidden=!hi,bo(ot("#day"),`${eu(ss(Ae.start,Ae.t))} ${Bh(Math.floor(Ae.t/10)*10)} · ${St(Zo(Ae))} ${el?"币":"coins"}`))};let Fc=-1;const Hs=()=>{const n=Ln?Ae.t%Gt:Gs.get("night")==="1"?1320:720;if(Math.abs(n-Fc)<4)return;Fc=n;const{rise:e,set:t}=zh(it,Ae.start,Ae.t);oi.clock(n,e,t),Nv.night(oi.dark>.3)},lu=()=>({x:Te.x,z:Te.z,yaw:Te.face}),cu=()=>Te.riding?null:Te.bike,kr=()=>kh(ii.getContext("2d"),Si,en,lu(),cu(),Te.where,su);let Ns=!1,hi=!1;function hu(){Pn.setPixelRatio(So()),Pn.setSize(innerWidth,innerHeight,!1),zn.aspect=innerWidth/innerHeight,zn.updateProjectionMatrix(),Si.size(innerWidth,innerHeight),Nc(ii,Si),Nc(iu,xi),Ns&&kr()}addEventListener("resize",hu);hu();function Vs(n){!hi||n===Ns||n&&jo()||(Ns=n,ot("#map").hidden=!n,En.setEnabled(!n),n&&(Si.fit(),kr()))}{const n=new Map;ii.addEventListener("pointerdown",t=>{n.set(t.pointerId,{x:t.clientX,y:t.clientY}),ii.setPointerCapture(t.pointerId)});const e=t=>n.delete(t.pointerId);ii.addEventListener("pointerup",e),ii.addEventListener("pointercancel",e),ii.addEventListener("pointermove",t=>{const i=n.get(t.pointerId);if(!i)return;const s=[...n.values()],r=()=>Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y),a=s.length>1?r():0,o=t.clientX-i.x,c=t.clientY-i.y;i.x=t.clientX,i.y=t.clientY,Si.drag(o/s.length,c/s.length),a>1&&Si.zoom(r()/a,{x:(s[0].x+s[1].x)/2,y:(s[0].y+s[1].y)/2}),kr()}),ii.addEventListener("wheel",t=>{t.preventDefault(),Si.zoom(Math.exp(-t.deltaY*.0015),{x:t.clientX,y:t.clientY}),kr()},{passive:!1})}ot("#go").onclick=()=>{hi=!0,ot("#open").hidden=!0,En.setEnabled(!0),Hr(),Yn(),Ln&&!Ae.home&&Wn(ze.welcome,8)};if(Fv){ot("#go").textContent=ze.goOn;const n=ot("#anew");n.hidden=!1,n.textContent=ze.anew,n.onclick=()=>{if(n.textContent!==ze.sure){n.textContent=ze.sure;return}Ae=Zh(new Date),Te.x=en.start.x,Te.z=en.start.z,Te.face=Te.yaw=en.start.face,Te.bike.place(en.bike.x,en.bike.z,en.bike.face),Hs(),ot("#go").click()}}addEventListener("pagehide",Yn);document.addEventListener("visibilitychange",()=>{document.hidden&&Yn()});ot("#mini").onclick=()=>Vs(!0);ot("#close").addEventListener("pointerup",()=>setTimeout(()=>Vs(!1)));ot("#close").onclick=()=>Vs(!1);ot("#eye").onclick=()=>uu(!Te.first);ot("#act").onclick=()=>void ou();En.onInteractKey=()=>void ou();En.onPauseKey=()=>Vs(!1);addEventListener("keydown",n=>{n.key.toLowerCase()==="m"&&!n.repeat&&Vs(!Ns)});function uu(n){Te.first=n,Te.pitch=n?-.2:vs.rest,ot("#eye").textContent=n?ze.third:ze.first}uu(Gs.get("view")!=="back");Hs();const bo=(n,e)=>{n.textContent!==e&&(n.textContent=e)};let Oc=performance.now(),Hv=0,Vv=0;function du(n){const e=Math.min(.1,(n-Oc)/1e3);if(Oc=n,Ns||jo())return;const t=En.moveVec,i=En.consumeLook();if(Te.update(e,{...t,pull:Gr?2:En.pull,dx:i.dx+En.keyTurn*1.9*e,dy:i.dy}),Ln&&hi){wa=t.x||t.y||i.dx||i.dy?0:wa+e;const o=w_(it,Ae.t,e,wa);zt(o)>zt(Ae.t)?(yo(o),Yn()):Ae.t=o}const s=Te.bike;Is.position.set(s.x,0,-s.z),Is.rotation.set(0,-s.face,Te.riding?-s.lean:.12),Mo.roll(s.wheel),Bn.all.position.set(Te.x,0,-Te.z),Bn.all.rotation.set(0,-Te.face,Te.riding?-s.lean:0),Te.riding?(Bn.ride(s.pedal),Bn.all.translateZ(.2)):(Bn.walk(Te.stride,Math.min(1,Te.speed/2.4)),Bn.all.position.y=Te.legs.hop);const r=Te.camera;zn.position.set(r.x,r.y,-r.z),zn.lookAt(r.to.x,r.to.y,-r.to.z),Bn.all.visible=!Te.first&&Te.dist>.9,Mo.arms.visible=Te.first&&Te.riding;const a=Te.first?72:55;if(zn.fov!==a&&(zn.fov=a,zn.updateProjectionMatrix()),oi.hide(Te.x,Te.z),oi.follow(Te.x,Te.z,Pn),Pn.render(oi.scene,zn),Hv++%6===0){bo(ot("#where"),Te.where);const o=Gv();ot("#act").hidden=!hi||!o,o&&bo(ot("#act"),o),Hr(),Hs(),Vv++%50===0&&Yn(),xi.k=xi.least*2.6,xi.cx=Te.x,xi.cz=Te.z,xi.drag(0,0),kh(iu.getContext("2d"),xi,en,lu(),cu(),null,su)}}Hs();await Pn.compileAsync(oi.scene,zn);du(performance.now());Pn.setAnimationLoop(du);Dv();
