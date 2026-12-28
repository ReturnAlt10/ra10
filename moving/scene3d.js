var PR3D=(()=>{var oo=Object.defineProperty;var Au=Object.getOwnPropertyDescriptor;var Eu=Object.getOwnPropertyNames;var Ru=Object.prototype.hasOwnProperty;var Cu=(i,t)=>{for(var e in t)oo(i,e,{get:t[e],enumerable:!0})},Iu=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Eu(t))!Ru.call(i,s)&&s!==e&&oo(i,s,{get:()=>t[s],enumerable:!(n=Au(t,s))||n.enumerable});return i};var Pu=i=>Iu(oo({},"__esModule",{value:!0}),i);var Wg={};Cu(Wg,{create:()=>Hg});var Lc=0,Vo=1,Uc=2;var Ds=1,Nc=2,Wi=3,ti=0,Ee=1,Je=2,mi=0,Xi=1,Ls=2,Ho=3,Wo=4,Fc=5;var gi=100,Oc=101,Bc=102,zc=103,kc=104,Gc=200,Vc=201,Hc=202,Wc=203,Xo=204,qo=205,Xc=206,qc=207,Yc=208,Zc=209,$c=210,Jc=211,Kc=212,Qc=213,jc=214,Ar=0,Er=1,Rr=2,Fi=3,Cr=4,Ir=5,Pr=6,Dr=7,na=0,th=1,eh=2,En=0,Yo=1,Zo=2,$o=3,Jo=4,Ko=5,Qo=6,jo=7;var tl=300,kn=301,ei=302,Us=303,Ns=304,Lr=1e3,vn=1001,Ur=1002,fe=1003,ia=1004;var el=1005;var ke=1006,nh=1007;var _i=1008;var He=1009,nl=1010,il=1011,qi=1012,sa=1013,fn=1014,Ke=1015,pn=1016,ra=1017,aa=1018,xi=1020,sl=35902,rl=35899,al=1021,ol=1022,mn=1023,Mn=1026,Rn=1027,oa=1028,la=1029,ni=1030,ca=1031;var ha=1033,Fs=33776,Os=33777,Bs=33778,zs=33779,ua=35840,da=35841,fa=35842,pa=35843,ma=36196,ga=37492,_a=37496,xa=37488,va=37489,ks=37490,ya=37491,Ma=37808,Sa=37809,ba=37810,wa=37811,Ta=37812,Aa=37813,Ea=37814,Ra=37815,Ca=37816,Ia=37817,Pa=37818,Da=37819,La=37820,Ua=37821,Na=36492,Fa=36494,Oa=36495,Ba=36283,za=36284,Gs=36285,ka=36286;var ls=2300,Nr=2301,wr=2302,Lo=2303,Uo=2400,No=2401,Fo=2402;var ih=3200;var Vs=0,sh=1,Gn="",De="srgb",cs="srgb-linear",hs="linear",Kt="srgb";var Tr=7680;var rh=519,ah=512,oh=513,lh=514,ll=515,ch=516,hh=517,cl=518,hl=519,uh=35044;var ul="300 es",tn=2e3,Oi=2001;function Du(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Lu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lu.Float16Array=Float16Array);function Uu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dh(){let i=us("canvas");return i.style.display="block",i}var ic={},Bi=null;function dl(...i){let t="THREE."+i.shift();Bi?Bi("log",t,...i):console.log(t,...i)}function fh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=fh(i);let t="THREE."+i.shift();if(Bi)Bi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=fh(i);let t="THREE."+i.shift();if(Bi)Bi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function yn(...i){let t=i.join(" ");t in ic||(ic[t]=!0,Nt(...i))}function ph(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mh={[Ar]:Ar,[Rr]:Pr,[Cr]:Cr,[Fi]:Ir,[Er]:Er,[Pr]:Rr,[Dr]:Dr,[Ir]:Fi},Sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lo=Math.PI/180,Fr=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Nu(i,t){return(i%t+t)%t}function co(i,t,e){return(1-e)*i+e*t}function Ga(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ou(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xl=class xl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xl.prototype.isVector2=!0;var zt=xl,bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==m||u!==_){let g=l*h+c*m+u*_+d*y;g<0&&(h=-h,m=-m,_=-_,y=-y,g=-g);let p=1-o;if(g<.9995){let M=Math.acos(g),T=Math.sin(M);p=Math.sin(p*M)/T,o=Math.sin(o*M)/T,l=l*p+h*o,c=c*p+m*o,u=u*p+_*o,d=d*p+y*o}else{l=l*p+h*o,c=c*p+m*o,u=u*p+_*o,d=d*p+y*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+u*d+l*m-c*h,t[e+1]=l*_+u*h+c*d-o*m,t[e+2]=c*_+u*m+o*h-l*d,t[e+3]=u*_-o*d-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*_,this._y=c*m*d-h*u*_,this._z=c*u*_+h*m*d,this._w=c*u*d-h*m*_;break;case"YXZ":this._x=h*u*d+c*m*_,this._y=c*m*d-h*u*_,this._z=c*u*_-h*m*d,this._w=c*u*d+h*m*_;break;case"ZXY":this._x=h*u*d-c*m*_,this._y=c*m*d+h*u*_,this._z=c*u*_+h*m*d,this._w=c*u*d-h*m*_;break;case"ZYX":this._x=h*u*d-c*m*_,this._y=c*m*d+h*u*_,this._z=c*u*_-h*m*d,this._w=c*u*d+h*m*_;break;case"YZX":this._x=h*u*d+c*m*_,this._y=c*m*d+h*u*_,this._z=c*u*_-h*m*d,this._w=c*u*d-h*m*_;break;case"XZY":this._x=h*u*d-c*m*_,this._y=c*m*d-h*u*_,this._z=c*u*_+h*m*d,this._w=c*u*d+h*m*_;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vl=class vl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ho.copy(this).projectOnVector(t),this.sub(ho)}reflect(t){return this.sub(ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vl.prototype.isVector3=!0;var H=vl,ho=new H,sc=new bn,yl=class yl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],m=n[5],_=n[8],y=s[0],g=s[3],p=s[6],M=s[1],T=s[4],A=s[7],C=s[2],w=s[5],f=s[8];return r[0]=a*y+o*M+l*C,r[3]=a*g+o*T+l*w,r[6]=a*p+o*A+l*f,r[1]=c*y+u*M+d*C,r[4]=c*g+u*T+d*w,r[7]=c*p+u*A+d*f,r[2]=h*y+m*M+_*C,r[5]=h*g+m*T+_*w,r[8]=h*p+m*A+_*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,_=e*d+n*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uo.makeScale(t,e)),this}rotate(t){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uo.makeRotation(-t)),this}translate(t,e){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yl.prototype.isMatrix3=!0;var Ot=yl,uo=new Ot,rc=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bu(){let i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?hs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:t,whitePoint:n,transfer:hs,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),i}var Yt=Bu();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mi,Or=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mi===void 0&&(Mi=us("canvas")),Mi.width=t.width,Mi.height=t.height;let s=Mi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=us("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zu=0,zi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fo(s[a].image)):r.push(fo(s[a]))}else r=fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Or.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var ku=0,po=new H,Ae=class i extends Sn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vn,s=vn,r=ke,a=_i,o=mn,l=He,c=i.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Hs(),this.name="",this.source=new zi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case Ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case Ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=tl;Ae.DEFAULT_ANISOTROPY=1;var Ml=class Ml{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],_=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,A=(m+1)/2,C=(p+1)/2,w=(u+h)/4,f=(d+y)/4,b=(_+g)/4;return T>A&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=f/n):A>C?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=w/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=f/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-_)*(g-_)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-_)/M,this.y=(d-y)/M,this.z=(h-u)/M,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ml.prototype.isVector4=!0;var le=Ml,Br=class extends Sn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ae({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Br{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ds=class extends Ae{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fe,this.minFilter=fe,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zr=class extends Ae{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fe,this.minFilter=fe,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ea=class ea{constructor(t,e,n,s,r,a,o,l,c,u,d,h,m,_,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,m,_,y,g)}set(t,e,n,s,r,a,o,l,c,u,d,h,m,_,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=m,p[7]=_,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ea().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),a=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,m=a*d,_=o*u,y=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,m=l*d,_=c*u,y=c*d;e[0]=h+y*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,m=l*d,_=c*u,y=c*d;e[0]=h-y*o,e[4]=-a*d,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,m=a*d,_=o*u,y=o*d;e[0]=l*u,e[4]=_*c-m,e[8]=h*c+y,e[1]=l*d,e[5]=y*c+h,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,m=a*c,_=o*l,y=o*c;e[0]=l*u,e[4]=y-h*d,e[8]=_*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*d+_,e[10]=h-y*d}else if(t.order==="XZY"){let h=a*l,m=a*c,_=o*l,y=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+y,e[5]=a*u,e[9]=m*d-_,e[2]=_*d-m,e[6]=o*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gu,t,Vu)}lookAt(t,e,n){let s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Wn.crossVectors(n,We),Wn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Wn.crossVectors(n,We)),Wn.normalize(),Js.crossVectors(We,Wn),s[0]=Wn.x,s[4]=Js.x,s[8]=We.x,s[1]=Wn.y,s[5]=Js.y,s[9]=We.y,s[2]=Wn.z,s[6]=Js.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],m=n[13],_=n[2],y=n[6],g=n[10],p=n[14],M=n[3],T=n[7],A=n[11],C=n[15],w=s[0],f=s[4],b=s[8],F=s[12],I=s[1],B=s[5],U=s[9],E=s[13],L=s[2],z=s[6],Z=s[10],N=s[14],O=s[3],k=s[7],q=s[11],j=s[15];return r[0]=a*w+o*I+l*L+c*O,r[4]=a*f+o*B+l*z+c*k,r[8]=a*b+o*U+l*Z+c*q,r[12]=a*F+o*E+l*N+c*j,r[1]=u*w+d*I+h*L+m*O,r[5]=u*f+d*B+h*z+m*k,r[9]=u*b+d*U+h*Z+m*q,r[13]=u*F+d*E+h*N+m*j,r[2]=_*w+y*I+g*L+p*O,r[6]=_*f+y*B+g*z+p*k,r[10]=_*b+y*U+g*Z+p*q,r[14]=_*F+y*E+g*N+p*j,r[3]=M*w+T*I+A*L+C*O,r[7]=M*f+T*B+A*z+C*k,r[11]=M*b+T*U+A*Z+C*q,r[15]=M*F+T*E+A*N+C*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],m=t[14],_=t[3],y=t[7],g=t[11],p=t[15],M=l*m-c*h,T=o*m-c*d,A=o*h-l*d,C=a*m-c*u,w=a*h-l*u,f=a*d-o*u;return e*(y*M-g*T+p*A)-n*(_*M-g*C+p*w)+s*(_*T-y*C+p*f)-r*(_*A-y*w+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],m=t[11],_=t[12],y=t[13],g=t[14],p=t[15],M=e*o-n*a,T=e*l-s*a,A=e*c-r*a,C=n*l-s*o,w=n*c-r*o,f=s*c-r*l,b=u*y-d*_,F=u*g-h*_,I=u*p-m*_,B=d*g-h*y,U=d*p-m*y,E=h*p-m*g,L=M*E-T*U+A*B+C*I-w*F+f*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(o*E-l*U+c*B)*z,t[1]=(s*U-n*E-r*B)*z,t[2]=(y*f-g*w+p*C)*z,t[3]=(h*w-d*f-m*C)*z,t[4]=(l*I-a*E-c*F)*z,t[5]=(e*E-s*I+r*F)*z,t[6]=(g*A-_*f-p*T)*z,t[7]=(u*f-h*A+m*T)*z,t[8]=(a*U-o*I+c*b)*z,t[9]=(n*I-e*U-r*b)*z,t[10]=(_*w-y*A+p*M)*z,t[11]=(d*A-u*w-m*M)*z,t[12]=(o*F-a*B-l*b)*z,t[13]=(e*B-n*F+s*b)*z,t[14]=(y*T-_*C-g*M)*z,t[15]=(u*C-d*T+h*M)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,_=r*d,y=a*u,g=a*d,p=o*d,M=l*c,T=l*u,A=l*d,C=n.x,w=n.y,f=n.z;return s[0]=(1-(y+p))*C,s[1]=(m+A)*C,s[2]=(_-T)*C,s[3]=0,s[4]=(m-A)*w,s[5]=(1-(h+p))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(_+T)*f,s[9]=(g-M)*f,s[10]=(1-(h+y))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Si.set(s[0],s[1],s[2]).length(),o=Si.set(s[4],s[5],s[6]).length(),l=Si.set(s[8],s[9],s[10]).length();r<0&&(a=-a),on.copy(this);let c=1/a,u=1/o,d=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,e.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=tn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),m=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===tn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Oi)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=tn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),m=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===tn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Oi)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ea.prototype.isMatrix4=!0;var jt=ea,Si=new H,on=new jt,Gu=new H(0,0,0),Vu=new H(1,1,1),Wn=new H,Js=new H,We=new H,oc=new jt,lc=new bn,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lc.setFromEuler(this),this.setFromQuaternion(lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hu=0,cc=new H,bi=new bn,Pn=new jt,Ks=new H,ns=new H,Wu=new H,Xu=new bn,hc=new H(1,0,0),uc=new H(0,1,0),dc=new H(0,0,1),fc={type:"added"},qu={type:"removed"},wi={type:"childadded",child:null},mo={type:"childremoved",child:null},go=!0,_o=!0,ye=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new wn,n=new bn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ot}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=go,this.matrixWorldAutoUpdate=_o,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(hc,t)}rotateY(t){return this.rotateOnAxis(uc,t)}rotateZ(t){return this.rotateOnAxis(dc,t)}translateOnAxis(t,e){return cc.copy(t).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hc,t)}translateY(t){return this.translateOnAxis(uc,t)}translateZ(t){return this.translateOnAxis(dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(ns,Ks,this.up):Pn.lookAt(Ks,ns,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(Pn),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fc),wi.child=t,this.dispatchEvent(wi),wi.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qu),mo.child=t,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fc),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,Wu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Xu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),go}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),go=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_o}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_o=t}};ye.DEFAULT_UP=new H(0,1,0);var dn=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yu={type:"move"},ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},ai={h:0,s:0,l:0};function xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Nu(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xo(a,r,t+1/3),this.g=xo(a,r,t),this.b=xo(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return Yt.workingToColorSpace(Pe.copy(this),t),Math.round(Zt(Pe.r*255,0,255))*65536+Math.round(Zt(Pe.g*255,0,255))*256+Math.round(Zt(Pe.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Pe.copy(this),e);let n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=De){Yt.workingToColorSpace(Pe.copy(this),t);let e=Pe.r,n=Pe.g,s=Pe.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(ai),ln.s===0&&(ln.h=ai.h),ai.s===0&&(ai.h=ln.h);let n=co(ln.h,ai.h,e),s=co(ln.s,ai.s,e),r=co(ln.l,ai.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pe=new Lt;Lt.NAMES=gh;var ps=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ui=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},cn=new H,Dn=new H,vo=new H,Ln=new H,Ti=new H,Ai=new H,pc=new H,yo=new H,Mo=new H,So=new H,bo=new le,wo=new le,To=new le,ms=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cn.subVectors(t,e),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cn.subVectors(s,e),Dn.subVectors(n,e),vo.subVectors(t,e);let a=cn.dot(cn),o=cn.dot(Dn),l=cn.dot(vo),c=Dn.dot(Dn),u=Dn.dot(vo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return bo.setScalar(0),wo.setScalar(0),To.setScalar(0),bo.fromBufferAttribute(t,e),wo.fromBufferAttribute(t,n),To.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bo,r.x),a.addScaledVector(wo,r.y),a.addScaledVector(To,r.z),a}static isFrontFacing(t,e,n,s){return cn.subVectors(n,e),Dn.subVectors(t,e),cn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),cn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ti.subVectors(s,n),Ai.subVectors(r,n),yo.subVectors(t,n);let l=Ti.dot(yo),c=Ai.dot(yo);if(l<=0&&c<=0)return e.copy(n);Mo.subVectors(t,s);let u=Ti.dot(Mo),d=Ai.dot(Mo);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ti,a);So.subVectors(t,r);let m=Ti.dot(So),_=Ai.dot(So);if(_>=0&&m<=_)return e.copy(r);let y=m*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ai,o);let g=u*_-m*d;if(g<=0&&d-u>=0&&m-_>=0)return pc.subVectors(r,s),o=(d-u)/(d-u+(m-_)),e.copy(s).addScaledVector(pc,o);let p=1/(g+y+h);return a=y*p,o=h*p,e.copy(n).addScaledVector(Ti,a).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(is),js.subVectors(this.max,is),Ei.subVectors(t.a,is),Ri.subVectors(t.b,is),Ci.subVectors(t.c,is),!Ao(Zu,Ei,Ri,Ci,js)))return!1;Xn.subVectors(Ri,Ei),qn.subVectors(Ci,Ri),oi.subVectors(Ei,Ci);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-oi.z,oi.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,oi.z,0,-oi.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-oi.y,oi.x,0];return Ao(e,Ei,Ri,Ci,js)?(tr.crossVectors(Xn,qn),e=[tr.x,tr.y,tr.z],Ao(e,Ei,Ri,Ci,js)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new H,new H,new H,new H,new H,new H,new H,new H],hn=new H,Qs=new Tn,Ei=new H,Ri=new H,Ci=new H,Xn=new H,qn=new H,oi=new H,is=new H,js=new H,tr=new H,li=new H,Zu=[1,0,0,0,1,0,0,0,1];function Ao(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){li.fromArray(i,r);let o=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=t.dot(li),c=e.dot(li),u=n.dot(li);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ge=new H,er=new zt,$u=0,Ve=class extends Sn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$u++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?fl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.array)}};var gs=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _s=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ze=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ju=new Tn,ss=new H,Eo=new H,On=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ju.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ss.subVectors(t,this.center);let e=ss.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ss.copy(t.center).add(Eo)),this.expandByPoint(ss.copy(t.center).sub(Eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ku=0,je=new jt,Ro=new ye,Ii=new H,Xe=new Tn,rs=new Tn,_n=new H,nr=new H,ir=new H,en=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Du(t)?_s:gs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(nr.addVectors(this.boundingBox.min,Xe.min),ir.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(nr),this.boundingBox.expandByPoint(ir)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];rs.setFromBufferAttribute(o),this.morphTargetsRelative?(nr.addVectors(Xe.min,rs.min),ir.addVectors(Xe.max,rs.max),Xe.expandByPoint(nr),Xe.expandByPoint(ir)):(Xe.expandByPoint(rs.min),Xe.expandByPoint(rs.max))}Xe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)_n.fromBufferAttribute(o,c),l&&(Ii.fromBufferAttribute(t,c),_n.add(Ii)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new H,l[F]=new H;let u=new H,d=new H,h=new H,m=new zt,_=new zt,y=new zt,g=new H,p=new H;function M(F,I,B){c[F]=c[I]=c[B]=1,u.fromBufferAttribute(n,F),d.fromBufferAttribute(n,I),h.fromBufferAttribute(n,B),m.fromBufferAttribute(r,F),_.fromBufferAttribute(r,I),y.fromBufferAttribute(r,B),d.sub(u),h.sub(u),_.sub(m),y.sub(m);let U=1/(_.x*y.y-y.x*_.y);isFinite(U)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(h,-_.y).multiplyScalar(U),p.copy(h).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(U),o[F].add(g),o[I].add(g),o[B].add(g),l[F].add(p),l[I].add(p),l[B].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,I=T.length;F<I;++F){let B=T[F],U=B.start,E=B.count;for(let L=U,z=Math.min(t.count,U+E);L<z;L+=3)M(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let A=new H,C=new H,w=new H,f=new H;function b(F){w.fromBufferAttribute(s,F),f.copy(w);let I=o[F];A.copy(I),A.sub(w.multiplyScalar(w.dot(I))).normalize(),A.lengthSq()===0&&(Math.abs(f.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(f,A).normalize()),C.crossVectors(f,I);let U=C.dot(l[F])<0?-1:1;a.setXYZW(F,A.x,A.y,A.z,U)}for(let F=0,I=n.count;F<I;++F)c[F]&&b(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,d=new H;if(t)for(let h=0,m=t.count;h<m;h+=3){let _=t.getX(h+0),y=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,_=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*u;for(let p=0;p<u;p++)h[_++]=c[m++]}return new Ve(h,u,d)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=t(h,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Co=new H,Qu=new H,ju=new Ot,un=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Co.subVectors(n,e).cross(Qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Co),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ju.getNormalMatrix(t),s=this.coplanarPoint(Co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},td=0,An=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Xi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=qo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Nn=new H,Io=new H,sr=new H,rr=new H,xs=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Io.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),rr.copy(this.origin).sub(Io);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sr),o=rr.dot(this.direction),l=-rr.dot(sr),c=rr.lengthSq(),u=Math.abs(1-a*a),d,h,m,_;if(u>0)if(d=a*l-o,h=a*o-l,_=r*u,d>=0)if(h>=-_)if(h<=_){let y=1/u;d*=y,h*=y,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Io).addScaledVector(sr,h),m}intersectSphere(t,e){if(t.radius<0)return null;Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,m=t.z-a.z,_=e.x-a.x,y=e.y-a.y,g=e.z-a.z,p=n.x-a.x,M=n.y-a.y,T=n.z-a.z,A=Math.abs(l),C=Math.abs(c),w=Math.abs(u),f,b,F,I,B,U,E,L,z,Z,N,O;if(A>=C&&A>=w?(F=l,U=d,z=_,O=p,l>=0?(f=c,b=u,I=h,B=m,E=y,L=g,Z=M,N=T):(f=u,b=c,I=m,B=h,E=g,L=y,Z=T,N=M)):C>=w?(F=c,U=h,z=y,O=M,c>=0?(f=u,b=l,I=m,B=d,E=g,L=_,Z=T,N=p):(f=l,b=u,I=d,B=m,E=_,L=g,Z=p,N=T)):(F=u,U=m,z=g,O=T,u>=0?(f=l,b=c,I=d,B=h,E=_,L=y,Z=p,N=M):(f=c,b=l,I=h,B=d,E=y,L=_,Z=M,N=p)),F===0)return null;let k=f/F,q=b/F,j=1/F,st=I-k*U,Tt=B-q*U,Y=E-k*z,tt=L-q*z,ft=Z-k*O,bt=N-q*O,lt=ft*tt-bt*Y,vt=st*bt-Tt*ft,Wt=Y*Tt-tt*st;if(s){if(lt<0||vt<0||Wt<0)return null}else if((lt<0||vt<0||Wt<0)&&(lt>0||vt>0||Wt>0))return null;let Et=lt+vt+Wt;if(Et===0)return null;let Xt=j*(lt*U+vt*z+Wt*O);return(Et>0?Xt<0:Xt>0)?null:this.at(Xt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mc=new jt,ci=new xs,ar=new On,gc=new H,or=new H,lr=new H,cr=new H,_c=new H,xc=new H,vc=new H,hr=new zt,ur=new zt,dr=new zt,Po=new le,fr=new le,yc=new H,pr=new H,ue=class extends ye{constructor(t=new en,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){fr.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Po.fromBufferAttribute(a[c],e),o?fr.addScaledVector(Po,d):fr.addScaledVector(Po.sub(n),d))}n.add(fr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),ci.copy(t.ray).recast(t.near),!(ar.containsPoint(ci.origin)===!1&&(ci.intersectSphere(ar,gc)===null||ci.origin.distanceToSquared(gc)>(t.far-t.near)**2))&&(mc.copy(r).invert(),ci.copy(t.ray).applyMatrix4(mc),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){let g=h[_],p=a[g.materialIndex],M=Math.max(g.start,m.start),T=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let A=M,C=T;A<C;A+=3){let w=o.getX(A),f=o.getX(A+1),b=o.getX(A+2);s=mr(this,p,t,n,c,u,d,w,f,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let g=_,p=y;g<p;g+=3){let M=o.getX(g),T=o.getX(g+1),A=o.getX(g+2);s=mr(this,a,t,n,c,u,d,M,T,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){let g=h[_],p=a[g.materialIndex],M=Math.max(g.start,m.start),T=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let A=M,C=T;A<C;A+=3){let w=A,f=A+1,b=A+2;s=mr(this,p,t,n,c,u,d,w,f,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=_,p=y;g<p;g+=3){let M=g,T=g+1,A=g+2;s=mr(this,a,t,n,c,u,d,M,T,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ed(i,t,e,n,s,r,a,o){let l;if(t.side===Ee?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ti,o),l===null)return null;pr.copy(o),pr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pr);return c<e.near||c>e.far?null:{distance:c,point:pr.clone(),object:i}}function mr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,or),i.getVertexAttribute("position",l,lr),i.getVertexAttribute("position",c,cr);let u=ed(i,t,e,n,or,lr,cr,yc);if(u){let d=new H;ms.getBarycoord(yc,or,lr,cr,d),s&&(i.getVertexAttribute("uv",o,hr),i.getVertexAttribute("uv",l,ur),i.getVertexAttribute("uv",c,dr),u.uv=new zt().addScaledVector(hr,d.x).addScaledVector(ur,d.y).addScaledVector(dr,d.z)),r&&(i.getVertexAttribute("uv1",o,hr),i.getVertexAttribute("uv1",l,ur),i.getVertexAttribute("uv1",c,dr),u.uv1=new zt().addScaledVector(hr,d.x).addScaledVector(ur,d.y).addScaledVector(dr,d.z)),a&&(i.getVertexAttribute("normal",o,_c),i.getVertexAttribute("normal",l,xc),i.getVertexAttribute("normal",c,vc),u.normal=new H().addScaledVector(_c,d.x).addScaledVector(xc,d.y).addScaledVector(vc,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};ms.getNormal(or,lr,cr,h.normal),u.face=h,u.barycoord=d}return u}var vs=class extends Ae{constructor(t=null,e=1,n=1,s,r,a,o,l,c=fe,u=fe,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pi=new jt,Mc=new jt,gr=[],Sc=new Tn,nd=new jt,as=new ue,os=new On,di=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),Sc.copy(t.boundingBox).applyMatrix4(Pi),this.boundingBox.union(Sc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),os.copy(t.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),t.ray.intersectsSphere(os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pi),Mc.multiplyMatrices(n,Pi),as.matrixWorld=Mc,as.raycast(t,gr);for(let a=0,o=gr.length;a<o;a++){let l=gr[a];l.instanceId=r,l.object=this,e.push(l)}gr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(s*this.count),s,this.count,oa,Ke));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hi=new On,id=new zt(.5,.5),_r=new H,Zn=class{constructor(t=new un,e=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],_=r[8],y=r[9],g=r[10],p=r[11],M=r[12],T=r[13],A=r[14],C=r[15];if(s[0].setComponents(c-a,m-u,p-_,C-M).normalize(),s[1].setComponents(c+a,m+u,p+_,C+M).normalize(),s[2].setComponents(c+o,m+d,p+y,C+T).normalize(),s[3].setComponents(c-o,m-d,p-y,C-T).normalize(),n)s[4].setComponents(l,h,g,A).normalize(),s[5].setComponents(c-l,m-h,p-g,C-A).normalize();else if(s[4].setComponents(c-l,m-h,p-g,C-A).normalize(),e===tn)s[5].setComponents(c+l,m+h,p+g,C+A).normalize();else if(e===Oi)s[5].setComponents(l,h,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){hi.center.set(0,0,0);let e=id.distanceTo(t.center);return hi.radius=.7071067811865476+e,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bc=new jt,kr=class i{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zn),n[s].setFromProjectionMatrix(bc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Gi=class extends An{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wc=new jt,Oo=new xs,xr=new On,vr=new H,Ms=class extends ye{constructor(t=new en,e=new Gi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(s),xr.radius+=r,t.ray.intersectsSphere(xr)===!1)return;wc.copy(s).invert(),Oo.copy(t.ray).applyMatrix4(wc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=h,y=m;_<y;_++){let g=c.getX(_);vr.fromBufferAttribute(d,g),Tc(vr,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=h,y=m;_<y;_++)vr.fromBufferAttribute(d,_),Tc(vr,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tc(i,t,e,n,s,r,a){let o=Oo.distanceSqToPoint(i);if(o<e){let l=new H;Oo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ss=class extends Ae{constructor(t=[],e=kn,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$n=class extends Ae{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zn=class extends Ae{constructor(t,e,n=fn,s,r,a,o=fe,l=fe,c,u=Mn,d=1){if(u!==Mn&&u!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},bs=class extends zn{constructor(t,e=fn,n=kn,s,r,a=fe,o=fe,l,c=Mn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ws=class extends Ae{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ye=class i extends en{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(d,2));function _(y,g,p,M,T,A,C,w,f,b,F){let I=A/f,B=C/b,U=A/2,E=C/2,L=w/2,z=f+1,Z=b+1,N=0,O=0,k=new H;for(let q=0;q<Z;q++){let j=q*B-E;for(let st=0;st<z;st++){let Tt=st*I-U;k[y]=Tt*M,k[g]=j*T,k[p]=L,c.push(k.x,k.y,k.z),k[y]=0,k[g]=0,k[p]=w>0?1:-1,u.push(k.x,k.y,k.z),d.push(st/f),d.push(1-q/b),N+=1}}for(let q=0;q<b;q++)for(let j=0;j<f;j++){let st=h+j+z*q,Tt=h+j+z*(q+1),Y=h+(j+1)+z*(q+1),tt=h+(j+1)+z*q;l.push(st,Tt,tt),l.push(Tt,Y,tt),O+=6}o.addGroup(m,O,F),m+=O,h+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var nn=class i extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,m=[],_=[],y=[],g=[];for(let p=0;p<u;p++){let M=p*h-a;for(let T=0;T<c;T++){let A=T*d-r;_.push(A,-M,0),y.push(0,0,1),g.push(T/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let T=M+c*p,A=M+c*(p+1),C=M+1+c*(p+1),w=M+1+c*p;m.push(T,A,w),m.push(A,C,w)}this.setIndex(m),this.setAttribute("position",new ze(_,3)),this.setAttribute("normal",new ze(y,3)),this.setAttribute("uv",new ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ts=class i extends en{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new H,h=new H,m=[],_=[],y=[],g=[];for(let p=0;p<=n;p++){let M=[],T=p/n,A=a+T*o,C=t*Math.cos(A),w=Math.sqrt(t*t-C*C),f=0;p===0&&a===0?f=.5/e:p===n&&l===Math.PI&&(f=-.5/e);for(let b=0;b<=e;b++){let F=b/e,I=s+F*r;d.x=-w*Math.cos(I),d.y=C,d.z=w*Math.sin(I),_.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),g.push(F+f,1-T),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let T=u[p][M+1],A=u[p][M],C=u[p+1][M],w=u[p+1][M+1];(p!==0||a>0)&&m.push(T,A,w),(p!==n-1||l<Math.PI)&&m.push(A,C,w)}this.setIndex(m),this.setAttribute("position",new ze(_,3)),this.setAttribute("normal",new ze(y,3)),this.setAttribute("uv",new ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ac(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ac(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ue(i){let t={};for(let e=0;e<i.length;e++){let n=vi(i[e]);for(let s in n)t[s]=n[s]}return t}function Ac(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var _h={clone:vi,merge:Ue},rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rd,this.fragmentShader=ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vi(t.uniforms),this.uniformsGroups=sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gr=class extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jn=class extends An{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fi=class extends An{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=na,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vr=class extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hr=class extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Di(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Kn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wr=class extends Kn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uo,endingEnd:Uo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case No:r=t,o=2*e-n;break;case Fo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case No:a=t,l=2*n-e;break;case Fo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),y=_*_,g=y*_,p=-h*g+2*h*y-h*_,M=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*_+1,T=(-1-m)*g+(1.5+m)*y+.5*_,A=m*g-m*y;for(let C=0;C!==o;++C)r[C]=p*a[u+C]+M*a[c+C]+T*a[l+C]+A*a[d+C];return r}},Xr=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},qr=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yr=class extends Kn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let _=(n-e)/(s-e),y=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*_;return r}let h=o*2,m=t-1;for(let _=0;_!==o;++_){let y=a[c+_],g=a[l+_],p=m*h+_*2,M=d[p],T=d[p+1],A=t*h+_*2,C=u[A],w=u[A+1],f=ld(n,e,M,C,s);r[_]=xh(f,y,T,w,g)}return r}};function xh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function od(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ld(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=od(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $e=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Di(e,this.TimeBufferType),this.values=Di(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Di(t.times,Array),values:Di(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yr(t.settings)&&(n.settings={inTangents:Di(t.settings.inTangents,Array),outTangents:Di(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ls:e=this.InterpolantFactoryMethodDiscrete;break;case Nr:e=this.InterpolantFactoryMethodLinear;break;case wr:e=this.InterpolantFactoryMethodSmooth;break;case Lo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return Nr;case this.InterpolantFactoryMethodSmooth:return wr;case this.InterpolantFactoryMethodBezier:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yr(this.settings)&&(Ec(this.settings.inTangents,t),Ec(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yr(this.settings)&&(Rc(this.settings.inTangents,t),Rc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Uu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,m=d+n;for(let _=0;_!==n;++_){let y=e[d+_];if(y!==e[h+_]||y!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let m=0;m!==n;++m)e[h+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ec(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Rc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}$e.prototype.ValueTypeName="";$e.prototype.TimeBufferType=Float32Array;$e.prototype.ValueBufferType=Float32Array;$e.prototype.DefaultInterpolation=Nr;var Qn=class extends $e{constructor(t,e,n){super(t,e,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=ls;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}};Zr.prototype.ValueTypeName="color";var $r=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}};$r.prototype.ValueTypeName="number";var Jr=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},As=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jr(this.times,this.values,this.getValueSize(),t)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends $e{constructor(t,e,n){super(t,e,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=ls;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}};Kr.prototype.ValueTypeName="vector";var Qr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vh=new Qr,jr=class{constructor(t){this.manager=t!==void 0?t:vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi=class extends ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Es=class extends Vi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Do=new jt,Cc=new H,Ic=new H,Rs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=He,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zn,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cc),Ic.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ic),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Do.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Do,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Oi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Do)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mr=new H,Sr=new bn,xn=new H,Cs=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mr,Sr,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,Sr,xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Mr,Sr,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,Sr,xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yn=new H,Pc=new zt,Dc=new zt,Le=class extends Cs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Pc,Dc),e.subVectors(Dc,Pc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bo=class extends Rs{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0}},pi=class extends Vi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Is=class extends Cs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zo=class extends Rs{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Vi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new zo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Li=-90,Ui=1,Hi=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(Li,Ui,t,e);s.layers=this.layers,this.add(s);let r=new Le(Li,Ui,t,e);r.layers=this.layers,this.add(r);let a=new Le(Li,Ui,t,e);a.layers=this.layers,this.add(a);let o=new Le(Li,Ui,t,e);o.layers=this.layers,this.add(o);let l=new Le(Li,Ui,t,e);l.layers=this.layers,this.add(l);let c=new Le(Li,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ta=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ml="\\[\\]\\.:\\/",cd=new RegExp("["+ml+"]","g"),gl="[^"+ml+"]",hd="[^"+ml.replace("\\.","")+"]",ud=/((?:WC+[\/:])*)/.source.replace("WC",gl),dd=/(WCOD+)?/.source.replace("WCOD",hd),fd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gl),pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gl),md=new RegExp("^"+ud+dd+fd+pd+"$"),gd=["material","materials","bones","map"],br=["__proto__","constructor","prototype"],ko=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cd,"")}static parseTrackName(t){let e=md.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(br.includes(n)||br.includes(e.objectIndex)||br.includes(s)||br.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=ko;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qg=new Float32Array(1);var Sl=class Sl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Sl.prototype.isMatrix2=!0;var Go=Sl;function _l(i,t,e,n){let s=_d(n);switch(e){case al:return i*t;case oa:return i*t/s.components*s.byteLength;case la:return i*t/s.components*s.byteLength;case ni:return i*t*2/s.components*s.byteLength;case ca:return i*t*2/s.components*s.byteLength;case ol:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case ha:return i*t*4/s.components*s.byteLength;case Fs:case Os:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bs:case zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:case pa:return Math.max(i,16)*Math.max(t,8)/4;case ua:case fa:return Math.max(i,8)*Math.max(t,8)/2;case ma:case ga:case xa:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case ks:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ba:case za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gs:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _d(i){switch(i){case He:case nl:return{byteLength:1,components:1};case qi:case il:case pn:return{byteLength:2,components:1};case ra:case aa:return{byteLength:2,components:4};case fn:case sa:case Ke:return{byteLength:4,components:1};case sl:case rl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vd(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let _=1;_<h.length;_++){let y=h[m],g=h[_];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++m,h[m]=g)}h.length=m+1;for(let _=0,y=h.length;_<y;_++){let g=h[_];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Md=`#ifdef USE_ALPHAHASH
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
#endif`,Sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ad=`#ifdef USE_AOMAP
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
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rd=`#ifdef USE_BATCHING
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
#endif`,Cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Ud=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hd=`#define PI 3.141592653589793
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
} // validated`,Wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,of=`#ifdef USE_GRADIENTMAP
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
}`,lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,df=`#ifdef USE_ANISOTROPY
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
#endif`,ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_f=`PhysicalMaterial material;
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
#endif`,xf=`uniform sampler2D dfgLUT;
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
}`,vf=`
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
#endif`,yf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,If=`#if defined( USE_POINTS_UV )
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
#endif`,Pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`#ifdef USE_MORPHTARGETS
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
#endif`,Of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hf=`#ifdef USE_NORMALMAP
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
#endif`,Wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rp=`float getShadowMask() {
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
}`,ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#ifdef USE_TRANSMISSION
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mp=`uniform sampler2D t2D;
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`uniform float backgroundBlurriness;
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`#include <common>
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,Rp=`#define DISTANCE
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
}`,Cp=`#define DISTANCE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`uniform float scale;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 diffuse;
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
}`,Fp=`#define LAMBERT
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
}`,Op=`#define LAMBERT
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
}`,Bp=`#define MATCAP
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
}`,zp=`#define MATCAP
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
}`,kp=`#define NORMAL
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
}`,Gp=`#define NORMAL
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
}`,Vp=`#define PHONG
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
}`,Hp=`#define PHONG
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define STANDARD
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
}`,qp=`#define TOON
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
}`,Yp=`#define TOON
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
}`,Zp=`uniform float size;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,Kp=`uniform vec3 color;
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
}`,Qp=`uniform float rotation;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:yd,alphahash_pars_fragment:Md,alphamap_fragment:Sd,alphamap_pars_fragment:bd,alphatest_fragment:wd,alphatest_pars_fragment:Td,aomap_fragment:Ad,aomap_pars_fragment:Ed,batching_pars_vertex:Rd,batching_vertex:Cd,begin_vertex:Id,beginnormal_vertex:Pd,bsdfs:Dd,iridescence_fragment:Ld,bumpmap_pars_fragment:Ud,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:Fd,clipping_planes_pars_vertex:Od,clipping_planes_vertex:Bd,color_fragment:zd,color_pars_fragment:kd,color_pars_vertex:Gd,color_vertex:Vd,common:Hd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Zd,colorspace_fragment:$d,colorspace_pars_fragment:Jd,envmap_fragment:Kd,envmap_common_pars_fragment:Qd,envmap_pars_fragment:jd,envmap_pars_vertex:tf,envmap_physical_pars_fragment:df,envmap_vertex:ef,fog_vertex:nf,fog_pars_vertex:sf,fog_fragment:rf,fog_pars_fragment:af,gradientmap_pars_fragment:of,lightmap_pars_fragment:lf,lights_lambert_fragment:cf,lights_lambert_pars_fragment:hf,lights_pars_begin:uf,lights_toon_fragment:ff,lights_toon_pars_fragment:pf,lights_phong_fragment:mf,lights_phong_pars_fragment:gf,lights_physical_fragment:_f,lights_physical_pars_fragment:xf,lights_fragment_begin:vf,lights_fragment_maps:yf,lights_fragment_end:Mf,lightprobes_pars_fragment:Sf,logdepthbuf_fragment:bf,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:Af,map_fragment:Ef,map_pars_fragment:Rf,map_particle_fragment:Cf,map_particle_pars_fragment:If,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:Df,morphinstance_vertex:Lf,morphcolor_vertex:Uf,morphnormal_vertex:Nf,morphtarget_pars_vertex:Ff,morphtarget_vertex:Of,normal_fragment_begin:Bf,normal_fragment_maps:zf,normal_pars_fragment:kf,normal_pars_vertex:Gf,normal_vertex:Vf,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Wf,clearcoat_normal_fragment_maps:Xf,clearcoat_pars_fragment:qf,iridescence_pars_fragment:Yf,opaque_fragment:Zf,packing:$f,premultiplied_alpha_fragment:Jf,project_vertex:Kf,dithering_fragment:Qf,dithering_pars_fragment:jf,roughnessmap_fragment:tp,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:np,shadowmap_pars_vertex:ip,shadowmap_vertex:sp,shadowmask_pars_fragment:rp,skinbase_vertex:ap,skinning_pars_vertex:op,skinning_vertex:lp,skinnormal_vertex:cp,specularmap_fragment:hp,specularmap_pars_fragment:up,tonemapping_fragment:dp,tonemapping_pars_fragment:fp,transmission_fragment:pp,transmission_pars_fragment:mp,uv_pars_fragment:gp,uv_pars_vertex:_p,uv_vertex:xp,worldpos_vertex:vp,background_vert:yp,background_frag:Mp,backgroundCube_vert:Sp,backgroundCube_frag:bp,cube_vert:wp,cube_frag:Tp,depth_vert:Ap,depth_frag:Ep,distance_vert:Rp,distance_frag:Cp,equirect_vert:Ip,equirect_frag:Pp,linedashed_vert:Dp,linedashed_frag:Lp,meshbasic_vert:Up,meshbasic_frag:Np,meshlambert_vert:Fp,meshlambert_frag:Op,meshmatcap_vert:Bp,meshmatcap_frag:zp,meshnormal_vert:kp,meshnormal_frag:Gp,meshphong_vert:Vp,meshphong_frag:Hp,meshphysical_vert:Wp,meshphysical_frag:Xp,meshtoon_vert:qp,meshtoon_frag:Yp,points_vert:Zp,points_frag:$p,shadow_vert:Jp,shadow_frag:Kp,sprite_vert:Qp,sprite_frag:jp},qs=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ss(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ee,blending:mi});r.uniforms.tEquirect.value=e;let a=new ue(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=ke),new Hi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hi(1,10,null),this._boxMesh=new ue(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===kn||t.mapping===ei?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xa(i,t,e){return new qs(i,{minFilter:_i,generateMipmaps:t,type:pn,colorSpace:cs,depthBuffer:e})}function $i(i,t,e){return new Ze({name:i,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:Ee,blending:mi,depthTest:!1,depthWrite:!1})}function yh(i){return $i(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mh(i){return $i(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tm=256,Sh=256,em=512,Tl=class{constructor(t){this._cubeMapGenerator=new Wa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ga(6/r),16),tm),o=Math.min(2*a,Sh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xa(a,!1,!1),n.texture.minFilter=ke);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=nm());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===kn||t.mapping===ei?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ga(s),Sh),em);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function nm(){return $i("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},In={basic:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ue([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ue([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ue([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ue([_t.points,_t.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ue([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ue([_t.common,_t.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ue([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ue([_t.sprite,_t.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Ue([_t.common,_t.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Ue([_t.lights,_t.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};In.physical={uniforms:Ue([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Va={r:0,b:0,g:0},im=new jt,Vh=new Ot;Vh.set(-1,0,0,0,1,0,0,0,1);function sm(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,m=new WeakMap,_=null;function y(C){let w=C.isScene===!0?C.background:null;if(w&&w.isTexture){let f=w.mapping;(f===kn||f===ei||f===Us||f===Ns)&&C.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(C):w=t.get(w)}return w}function g(C){let w=C.background,f=m.get(C);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(C,f));let b=C.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==b){let F=w.image;if(!(F&&(w.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;_===null&&(_=new Tl(i)),f.renderTarget=_.fromTexture(w,b,f.renderTarget),f.texture!==w&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),w.addEventListener("dispose",f.onTextureDispose),f.texture=w),f.version=w.pmremVersion,f.blurriness=b}return f.renderTarget.texture}function p(C){let w=!1,f=y(C);f===null?T(a,o):f&&f.isColor&&(T(f,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,w){let f=y(w);f&&f.isCubeTexture?(c===void 0&&(c=new ue(new Ye(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:vi(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vh),c.material.toneMapped=Yt.getTransfer(f.colorSpace)!==Kt,(u!==f||d!==f.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,d=f.version,h=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new ue(new nn(2,2),new Ze({name:"BackgroundMaterial",uniforms:vi(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(f.colorSpace)!==Kt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||d!==f.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,d=f.version,h=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,w){C.getRGB(Va,pl(i)),e.buffers.color.setClear(Va.r,Va.g,Va.b,w,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(C,w=1){a.set(C),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,T(a,o)},render:p,addToRenderList:M,dispose:A}}function rm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(B,U,E,L,z){let Z=!1,N=d(B,L,E,U);r!==N&&(r=N,c(r.object)),Z=m(B,L,E,z),Z&&_(B,L,E,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,A(B,U,E,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function d(B,U,E,L){let z=L.wireframe===!0,Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);let N=B.isInstancedMesh===!0?B.id:0,O=Z[N];O===void 0&&(O={},Z[N]=O);let k=O[E.id];k===void 0&&(k={},O[E.id]=k);let q=k[z];return q===void 0&&(q=h(l()),k[z]=q),q}function h(B){let U=[],E=[],L=[];for(let z=0;z<e;z++)U[z]=0,E[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:E,attributeDivisors:L,object:B,attributes:{},index:null}}function m(B,U,E,L){let z=r.attributes,Z=U.attributes,N=0,O=E.getAttributes();for(let k in O)if(O[k].location>=0){let j=z[k],st=Z[k];if(st===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&(st=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&(st=B.instanceColor)),j===void 0||j.attribute!==st||st&&j.data!==st.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function _(B,U,E,L){let z={},Z=U.attributes,N=0,O=E.getAttributes();for(let k in O)if(O[k].location>=0){let j=Z[k];j===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&(j=B.instanceColor));let st={};st.attribute=j,j&&j.data&&(st.data=j.data),z[k]=st,N++}r.attributes=z,r.attributesNum=N,r.index=L}function y(){let B=r.newAttributes;for(let U=0,E=B.length;U<E;U++)B[U]=0}function g(B){p(B,0)}function p(B,U){let E=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;E[B]=1,L[B]===0&&(i.enableVertexAttribArray(B),L[B]=1),z[B]!==U&&(i.vertexAttribDivisor(B,U),z[B]=U)}function M(){let B=r.newAttributes,U=r.enabledAttributes;for(let E=0,L=U.length;E<L;E++)U[E]!==B[E]&&(i.disableVertexAttribArray(E),U[E]=0)}function T(B,U,E,L,z,Z,N){N===!0?i.vertexAttribIPointer(B,U,E,z,Z):i.vertexAttribPointer(B,U,E,L,z,Z)}function A(B,U,E,L){y();let z=L.attributes,Z=E.getAttributes(),N=U.defaultAttributeValues;for(let O in Z){let k=Z[O];if(k.location>=0){let q=z[O];if(q===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(q=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(q=B.instanceColor)),q!==void 0){let j=q.normalized,st=q.itemSize,Tt=t.get(q);if(Tt===void 0)continue;let Y=Tt.buffer,tt=Tt.type,ft=Tt.bytesPerElement,bt=tt===i.INT||tt===i.UNSIGNED_INT||q.gpuType===sa;if(q.isInterleavedBufferAttribute){let lt=q.data,vt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Wt=q.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Et=0;Et<k.locationSize;Et++)p(k.location+Et,lt.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Et=0;Et<k.locationSize;Et++)g(k.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Et=0;Et<k.locationSize;Et++)T(k.location+Et,st/k.locationSize,tt,j,vt*ft,(Wt+st/k.locationSize*Et)*ft,bt)}else{if(q.isInstancedBufferAttribute){for(let lt=0;lt<k.locationSize;lt++)p(k.location+lt,q.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<k.locationSize;lt++)g(k.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let lt=0;lt<k.locationSize;lt++)T(k.location+lt,st/k.locationSize,tt,j,st*ft,st/k.locationSize*lt*ft,bt)}}else if(N!==void 0){let j=N[O];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(k.location,j);break;case 3:i.vertexAttrib3fv(k.location,j);break;case 4:i.vertexAttrib4fv(k.location,j);break;default:i.vertexAttrib1fv(k.location,j)}}}}M()}function C(){F();for(let B in n){let U=n[B];for(let E in U){let L=U[E];for(let z in L){let Z=L[z];for(let N in Z)u(Z[N].object),delete Z[N];delete L[z]}}delete n[B]}}function w(B){if(n[B.id]===void 0)return;let U=n[B.id];for(let E in U){let L=U[E];for(let z in L){let Z=L[z];for(let N in Z)u(Z[N].object),delete Z[N];delete L[z]}}delete n[B.id]}function f(B){for(let U in n){let E=n[U];for(let L in E){let z=E[L];if(z[B.id]===void 0)continue;let Z=z[B.id];for(let N in Z)u(Z[N].object),delete Z[N];delete z[B.id]}}}function b(B){for(let U in n){let E=n[U],L=B.isInstancedMesh===!0?B.id:0,z=E[L];if(z!==void 0){for(let Z in z){let N=z[Z];for(let O in N)u(N[O].object),delete N[O];delete z[Z]}delete E[L],Object.keys(E).length===0&&delete n[U]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function am(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function om(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==mn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let b=f===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==He&&f!==Ke&&!b&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:A,maxSamples:C,samples:w}}function lm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new un,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,m){let _=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?u(null):c();else{let M=r?0:n,T=M*4,A=p.clippingState||null;l.value=A,A=u(_,h,T,m);for(let C=0;C!==T;++C)A[C]=e[C];p.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,m,_){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,_!==!0||g===null){let p=m+y*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,A=m;T!==y;++T,A+=4)a.copy(d[T]).applyMatrix4(M,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var bh=256,cm=3,hm=20,Hh=256,Wh=16,um=3,dm=new H,fm=new Lt,Zi=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=dm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(fm));let g=new Hi(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=_,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bh,Ga(t))}_fromTexture(t,e){t.mapping===kn||t.mapping===ei?this._setSize(t.image.length===0?bh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xa(t,!1,!1),n=Math.log2(t)-cm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pm(),this._integrationMaterial=mm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-um)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function pm(){return $i("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hh}u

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
	`)}function mm(){return $i("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wh}},`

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
	`)}function gm(){return $i("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hm}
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
	`)}function _m(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Us||m===Ns)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let y=new qs(_.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,_=m===Us||m===Ns,y=m===kn||m===ei;if(_||y){let g=e.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Zi(i)),g=_?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return _&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Zi(i)),g=_?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,m){return m===Us?h.mapping=kn:m===Ns&&(h.mapping=ei),h}function l(h){let m=0,_=6;for(let y=0;y<_;y++)h[y]!==void 0&&m++;return m===_}function c(h){let m=h.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function xm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yn("WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(_){let y=_.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function d(_){let y=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,T=g.count>=65535?_s:gs,A=new T(Math.ceil(M/3)*6,1),C=A.array;if(y!==null){let f=y.array;p=y.version;for(let b=0,F=0;b<M;b+=3){let I=f[b+0],B=f[b+1],U=f[b+2];C[F++]=I,C[F++]=B,C[F++]=B,C[F++]=U,C[F++]=U,C[F++]=I}}else{p=g.version;for(let f=0,b=0;f<M;f+=3){let F=f+0,I=f+1,B=f+2;C[b++]=F,C[b++]=I,C[b++]=I,C[b++]=B,C[b++]=B,C[b++]=F}}A.version=p;let w=r.get(_);w&&t.remove(w),r.set(_,A)}function h(_){let y=r.get(_);if(y){let g=_.index;g!==null&&y.version<g.version&&d(_)}else d(_);return r.get(_)}function m(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function ym(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*a,m),e.update(h,n,m))}function u(d,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let y=0;for(let g=0;g<m;g++)y+=h[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Mm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sm(i,t,e){let n=new WeakMap,s=new le;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let F=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;m===!0&&(T=1),_===!0&&(T=2),y===!0&&(T=3);let A=o.attributes.position.count*T,C=1;A>t.maxTextureSize&&(C=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let w=new Float32Array(A*C*4*d),f=new ds(w,A,C,d);f.type=Ke,f.needsUpdate=!0;let b=T*4;for(let I=0;I<d;I++){let B=g[I],U=p[I],E=M[I],L=A*C*4*I;for(let z=0;z<B.count;z++){let Z=z*b;m===!0&&(s.fromBufferAttribute(B,z),w[L+Z+0]=s.x,w[L+Z+1]=s.y,w[L+Z+2]=s.z,w[L+Z+3]=0),_===!0&&(s.fromBufferAttribute(U,z),w[L+Z+4]=s.x,w[L+Z+5]=s.y,w[L+Z+6]=s.z,w[L+Z+7]=0),y===!0&&(s.fromBufferAttribute(E,z),w[L+Z+8]=s.x,w[L+Z+9]=s.y,w[L+Z+10]=s.z,w[L+Z+11]=E.itemSize===4?s.w:1)}}h={count:d,texture:f,size:new zt(A,C)},n.set(o,h),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function bm(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var wm={[Yo]:"LINEAR_TONE_MAPPING",[Zo]:"REINHARD_TONE_MAPPING",[$o]:"CINEON_TONE_MAPPING",[Jo]:"ACES_FILMIC_TONE_MAPPING",[Qo]:"AGX_TONE_MAPPING",[jo]:"NEUTRAL_TONE_MAPPING",[Ko]:"CUSTOM_TONE_MAPPING"};function Tm(i,t,e,n,s,r){let a=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new en;u.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ze([0,2,0,0,2,0],2));let d=new Gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ue(u,d),m=new Is(-1,1,1,-1,0,1),_=null,y=null,g=!1,p,M=null,T=[],A=!1,C=performance.now();this.setSize=function(w,f){a.setSize(w,f),o!==null&&o.setSize(w,f),l!==null&&l.setSize(w,f);for(let b=0;b<T.length;b++){let F=T[b];F.setSize&&F.setSize(w,f)}},this.setEffects=function(w){T=w,A=T.length>0&&T[0].isRenderPass===!0;let f=a.width,b=a.height;T.length>0&&o===null&&(o=new qe(f,b,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new qe(f,b,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&T.some(I=>I.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new zn(f,b),r===!0&&(c.format=Rn,c.type=xi)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let I=0;I<T.length;I++){let B=T[I];B.setSize&&B.setSize(f,b),F&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(w,f){if(g||w.toneMapping===En&&T.length===0)return!1;if(M=f,f!==null){let b=f.width,F=f.height;(a.width!==b||a.height!==F)&&this.setSize(b,F)}return A===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=En,!0},this.hasRenderPass=function(){return A},this.end=function(w){w.toneMapping=p,g=!0;let f=performance.now(),b=(f-C)/1e3;C=f;let F=a,I=o;for(let B=0;B<T.length;B++){let U=T[B];U.enabled!==!1&&(U.render(w,I,F,b),U.needsSwap!==!1&&(F=I,I=I===o?l:o))}if(_!==w.outputColorSpace||y!==w.toneMapping){_=w.outputColorSpace,y=w.toneMapping,d.defines={},Yt.getTransfer(_)===Kt&&(d.defines.SRGB_TRANSFER="");let B=wm[y];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,w.setRenderTarget(M),w.render(h,m),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Xh=new Ae,qh=new zn(1,1),Yh=new bs(1),Zh=new ds,$h=new zr,Jh=new Ss,wh=[],Th=[],Ah=new Float32Array(16),Eh=new Float32Array(9),Rh=new Float32Array(4);function Ji(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wh[s];if(r===void 0&&(r=new Float32Array(s),wh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ya(i,t){let e=Th[t];e===void 0&&(e=new Int32Array(t),Th[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Am(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Rh.set(n),i.uniformMatrix2fv(this.addr,!1,Rh),Se(e,n)}}function Pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Eh.set(n),i.uniformMatrix3fv(this.addr,!1,Eh),Se(e,n)}}function Dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Ah.set(n),i.uniformMatrix4fv(this.addr,!1,Ah),Se(e,n)}}function Lm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Om(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function Za(i){return i.version===0&&(i.compareFunction=hl,i.needsUpdate=!0),i}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Za(qh):r=Xh,e.setTexture2D(t||r,s)}function Vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$h,s)}function Hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Za(Yh):r=Jh,e.setTextureCube(t||r,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zh,s)}function Xm(i){switch(i){case 5126:return Am;case 35664:return Em;case 35665:return Rm;case 35666:return Cm;case 35674:return Im;case 35675:return Pm;case 35676:return Dm;case 5124:case 35670:return Lm;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return Bm;case 36295:return zm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Wm}}function qm(i,t){i.uniform1fv(this.addr,t)}function Ym(i,t){let e=Ji(t,this.size,2);i.uniform2fv(this.addr,e)}function Zm(i,t){let e=Ji(t,this.size,3);i.uniform3fv(this.addr,e)}function $m(i,t){let e=Ji(t,this.size,4);i.uniform4fv(this.addr,e)}function Jm(i,t){let e=Ji(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Km(i,t){let e=Ji(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qm(i,t){let e=Ji(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jm(i,t){i.uniform1iv(this.addr,t)}function t0(i,t){i.uniform2iv(this.addr,t)}function e0(i,t){i.uniform3iv(this.addr,t)}function n0(i,t){i.uniform4iv(this.addr,t)}function i0(i,t){i.uniform1uiv(this.addr,t)}function s0(i,t){i.uniform2uiv(this.addr,t)}function r0(i,t){i.uniform3uiv(this.addr,t)}function a0(i,t){i.uniform4uiv(this.addr,t)}function o0(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Za(qh):a=Xh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function l0(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$h,r[a])}function c0(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Za(Yh):a=Jh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function h0(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zh,r[a])}function u0(i){switch(i){case 5126:return qm;case 35664:return Ym;case 35665:return Zm;case 35666:return $m;case 35674:return Jm;case 35675:return Km;case 35676:return Qm;case 5124:case 35670:return jm;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return r0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}}var Al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xm(e.type)}},El=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u0(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function Ch(i,t){i.seq.push(t),i.map[t.id]=t}function d0(i,t,e){let n=i.name,s=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),a=bl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ch(e,c===void 0?new Al(o,i,t):new El(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Rl(o),Ch(e,d)),e=d}}}var Yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);d0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ih(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var f0=37297,p0=0;function m0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ph=new Ot;function g0(i){Yt._getMatrix(Ph,Yt.workingColorSpace,i);let t=`mat3( ${Ph.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case hs:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+m0(i.getShaderSource(t),o)}else return r}function _0(i,t){let e=g0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x0={[Yo]:"Linear",[Zo]:"Reinhard",[$o]:"Cineon",[Jo]:"ACESFilmic",[Qo]:"AgX",[jo]:"Neutral",[Ko]:"Custom"};function v0(i,t){let e=x0[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ha=new H;function y0(){Yt.getLuminanceCoefficients(Ha);let i=Ha.x.toFixed(4),t=Ha.y.toFixed(4),e=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function S0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Xs(i){return i!==""}function Lh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(i){return i.replace(w0,T0)}function T0(i,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cl(e)}var A0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(A0,E0)}function E0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var R0={[Ds]:"SHADOWMAP_TYPE_PCF",[Wi]:"SHADOWMAP_TYPE_VSM"};function C0(i){return R0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I0={[ei]:"ENVMAP_MODE_REFRACTION"};function P0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":I0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D0={[na]:"ENVMAP_BLENDING_MULTIPLY",[th]:"ENVMAP_BLENDING_MIX",[eh]:"ENVMAP_BLENDING_ADD"};function L0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":D0[i.combine]||"ENVMAP_BLENDING_NONE"}function U0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=C0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=P0(e),d=L0(e),h=M0(e),m=S0(r),_=s.createProgram(),y,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Xs).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Xs).join(`
`),g.length>0&&(g+=`
`)):(y=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),g=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?Vt.tonemapping_pars_fragment:"",e.toneMapping!==En?v0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Cl(a),a=Lh(a,e),a=Uh(a,e),o=Cl(o),o=Lh(o,e),o=Uh(o,e),a=Nh(a),o=Nh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=p+y+a,T=p+g+o,A=Ih(s,s.VERTEX_SHADER,M),C=Ih(s,s.FRAGMENT_SHADER,T);s.attachShader(_,A),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(I){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(A)||"",E=s.getShaderInfoLog(C)||"",L=B.trim(),z=U.trim(),Z=E.trim(),N=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,C);else{let k=Dh(s,A,"vertex"),q=Dh(s,C,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+k+`
`+q)}else L!==""?Nt("WebGLProgram: Program Info Log:",L):(z===""||Z==="")&&(O=!1);O&&(I.diagnostics={runnable:N,programLog:L,vertexShader:{log:z,prefix:y},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(A),s.deleteShader(C),f=new Yi(s,_),b=b0(s,_)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(_,f0)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=C,this}var N0=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pl(t),e.set(t,n)),n}},Pl=class{constructor(t){this.id=N0++,this.code=t,this.usedTimes=0}};function F0(i){return i===ni||i===ks||i===Gs}function O0(i,t,e,n,s,r){let a=new fs,o=new Il,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function _(f,b,F,I,B,U){let E=I.fog,L=B.geometry,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?I.environment:null,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,N=t.get(f.envMap||z,Z),O=h[f.type],k=n.precision;f.precision!==null&&(k=n.getMaxPrecision(f.precision),k!==f.precision&&Nt("WebGLProgram.getParameters:",f.precision,"not supported, using",k,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,j=q!==void 0?q.length:0,st=0;L.morphAttributes.position!==void 0&&(st=1),L.morphAttributes.normal!==void 0&&(st=2),L.morphAttributes.color!==void 0&&(st=3);let Tt,Y,tt,ft;if(O){let gt=In[O];Tt=gt.vertexShader,Y=gt.fragmentShader}else{Tt=f.vertexShader,Y=f.fragmentShader;let gt=o.getVertexShaderStage(f),Gt=o.getFragmentShaderStage(f);o.update(f,gt,Gt),tt=gt.id,ft=Gt.id}let bt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),vt=B.isInstancedMesh===!0,Wt=B.isBatchedMesh===!0,Et=!!f.map,Xt=!!f.matcap,Qt=!!N,Ft=Qt&&N.isPMREMTexture===!0,It=!!f.aoMap,ne=!!f.lightMap,xe=!!f.bumpMap&&f.wireframe===!1,ie=!!f.normalMap,we=!!f.displacementMap,de=!!f.emissiveMap,Ne=!!f.metalnessMap,Ge=!!f.roughnessMap,Fe=f.anisotropy>0,D=f.clearcoat>0,Oe=f.diffuseRoughness>0,se=f.dispersion>0,re=f.retroreflectivity>0,at=f.iridescence>0,ae=f.sheen>0,Ct=f.transmission>0,Bt=Fe&&!!f.anisotropyMap,S=D&&!!f.clearcoatMap,x=D&&!!f.clearcoatNormalMap,G=D&&!!f.clearcoatRoughnessMap,et=Oe&&!!f.diffuseRoughnessMap,Q=at&&!!f.iridescenceMap,ot=at&&!!f.iridescenceThicknessMap,ht=ae&&!!f.sheenColorMap,J=ae&&!!f.sheenRoughnessMap,K=!!f.specularMap,ct=!!f.specularColorMap,yt=!!f.specularIntensityMap,R=Ct&&!!f.transmissionMap,$=Ct&&!!f.thicknessMap,nt=!!f.gradientMap,rt=!!f.alphaMap,pt=f.alphaTest>0,mt=!!f.alphaHash,Pt=!!f.extensions,it=En;f.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(it=i.toneMapping);let kt=Ft?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,At={shaderID:O,shaderType:f.type,shaderName:f.name,vertexShader:Tt,fragmentShader:Y,defines:f.defines,customVertexShaderID:tt,customFragmentShaderID:ft,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:k,batching:Wt,batchingColor:Wt&&B._colorsTexture!==null,instancing:vt,instancingColor:vt&&B.instanceColor!==null,instancingMorph:vt&&B.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Et,matcap:Xt,envMap:Qt,envMapMode:Qt&&N.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?kt.length-1:null,envMapSize:Ft?kt[0].width:null,aoMap:It,lightMap:ne,bumpMap:xe,normalMap:ie,displacementMap:we,emissiveMap:de,normalMapObjectSpace:ie&&f.normalMapType===sh,normalMapTangentSpace:ie&&f.normalMapType===Vs,packedNormalMap:ie&&f.normalMapType===Vs&&F0(f.normalMap.format),metalnessMap:Ne,roughnessMap:Ge,anisotropy:Fe,anisotropyMap:Bt,clearcoat:D,clearcoatMap:S,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:Oe,diffuseRoughnessMap:et,dispersion:se,retroreflection:re,iridescence:at,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:ae,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:K,specularColorMap:ct,specularIntensityMap:yt,transmission:Ct,transmissionMap:R,thicknessMap:$,gradientMap:nt,opaque:f.transparent===!1&&f.blending===Xi&&f.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:mt,combine:f.combine,mapUv:Et&&m(f.map.channel),aoMapUv:It&&m(f.aoMap.channel),lightMapUv:ne&&m(f.lightMap.channel),bumpMapUv:xe&&m(f.bumpMap.channel),normalMapUv:ie&&m(f.normalMap.channel),displacementMapUv:we&&m(f.displacementMap.channel),emissiveMapUv:de&&m(f.emissiveMap.channel),metalnessMapUv:Ne&&m(f.metalnessMap.channel),roughnessMapUv:Ge&&m(f.roughnessMap.channel),anisotropyMapUv:Bt&&m(f.anisotropyMap.channel),clearcoatMapUv:S&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(f.sheenRoughnessMap.channel),specularMapUv:K&&m(f.specularMap.channel),specularColorMapUv:ct&&m(f.specularColorMap.channel),specularIntensityMapUv:yt&&m(f.specularIntensityMap.channel),transmissionMapUv:R&&m(f.transmissionMap.channel),thicknessMapUv:$&&m(f.thicknessMap.channel),alphaMapUv:rt&&m(f.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ie||Fe),vertexNormals:!!L.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!L.attributes.uv&&(Et||rt),fog:!!E,useFog:f.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||L.attributes.normal===void 0&&ie===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:st,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Et&&f.map.isVideoTexture===!0&&Yt.getTransfer(f.map.colorSpace)===Kt,decodeVideoTextureEmissive:de&&f.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(f.emissiveMap.colorSpace)===Kt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Je,flipSided:f.side===Ee,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Pt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&f.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function y(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let F in f.defines)b.push(F),b.push(f.defines[F]);return f.isRawShaderMaterial===!1&&(g(b,f),p(b,f)),b.push(f.customProgramCacheKey),b.join()}function g(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function p(f,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function M(f){let b=h[f.type],F;if(b){let I=In[b];F=_h.clone(I.uniforms)}else F=f.uniforms;return F}function T(f,b){let F=u.get(b);return F!==void 0?++F.usedTimes:(F=new U0(i,b,f,s),c.push(F),u.set(b,F)),F}function A(f){if(--f.usedTimes===0){let b=c.indexOf(f);c[b]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function C(f){o.remove(f)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:c,dispose:w}}function B0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function z0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Oh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,_,y,g,p){let M=i[t];return M===void 0?(M={id:h.id,object:h,geometry:m,material:_,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:p},i[t]=M):(M.id=h.id,M.object=h,M.geometry=m,M.material=_,M.materialVariant=a(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=g,M.group=p),t++,M}function l(h,m,_,y,g,p,M){M.reversedDepth===!0&&(g=-g);let T=o(h,m,_,y,g,p);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):e.push(T)}function c(h,m,_,y,g,p){let M=o(h,m,_,y,g,p);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function u(h,m){e.length>1&&e.sort(h||z0),n.length>1&&n.sort(m||Oh),s.length>1&&s.sort(m||Oh)}function d(){for(let h=t,m=i.length;h<m;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function k0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bh,i.set(n,[a])):s>=r.length?(a=new Bh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function G0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Lt};break;case"SpotLight":e={position:new H,direction:new H,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function V0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var H0=0;function W0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function X0(i){let t=new G0,e=V0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new jt,a=new jt;function o(c){let u=0,d=0,h=0,m=0,_=0,y=0,g=0,p=0,M=0,T=0,A=0,C=0,w=0,f=0,b=0,F=0;c.sort(W0);for(let B=0,U=c.length;B<U;B++){let E=c[B],L=E.color,z=E.intensity,Z=E.distance,N=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ni?N=E.shadow.map.texture:N=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=L.r*z,d+=L.g*z,h+=L.b*z;else if(E.isSunLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,q=e.get(E);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[_]=q,n.sunShadowMap[_]=N;let j=k.getViewportCount();for(let st=0;st<j;st++)n.sunShadowMatrix[y+st]=k.getMatrix(st),n.sunShadowCascade[y+st]=k._cascadeData[st];y+=j,_++}n.sun[m]=O,m++}else if(E.isDirectionalLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,q=e.get(E);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=N,n.directionalShadowMatrix[g]=E.shadow.matrix,C++}n.directional[g]=O,g++}else if(E.isSpotLight){let O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(L).multiplyScalar(z),O.distance=Z,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,n.spot[M]=O;let k=E.shadow;if(E.map&&(n.spotLightMap[b]=E.map,b++,k.updateMatrices(E),E.castShadow&&F++),n.spotLightMatrix[M]=k.matrix,E.castShadow){let q=e.get(E);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=N,f++}M++}else if(E.isRectAreaLight){let O=t.get(E);O.color.copy(L).multiplyScalar(z),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),n.rectArea[T]=O,T++}else if(E.isPointLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let k=E.shadow,q=e.get(E);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,q.shadowCameraNear=k.camera.near,q.shadowCameraFar=k.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=E.shadow.matrix,w++}n.point[p]=O,p++}else if(E.isHemisphereLight){let O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(z),O.groundColor.copy(E.groundColor).multiplyScalar(z),n.hemi[A]=O,A++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==m||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==M||I.rectAreaLength!==T||I.hemiLength!==A||I.numSunShadows!==_||I.numDirectionalShadows!==C||I.numPointShadows!==w||I.numSpotShadows!==f||I.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=g,n.spot.length=M,n.rectArea.length=T,n.point.length=p,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,I.sunLength=m,I.directionalLength=g,I.pointLength=p,I.spotLength=M,I.rectAreaLength=T,I.hemiLength=A,I.numSunShadows=_,I.numDirectionalShadows=C,I.numPointShadows=w,I.numSpotShadows=f,I.numSpotMaps=b,n.version=H0++)}function l(c,u){let d=0,h=0,m=0,_=0,y=0,g=0,p=u.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let A=c[M];if(A.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(p),d++}else if(A.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),h++}else if(A.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),_++}else if(A.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(A.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(p),m++}else if(A.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function zh(i){let t=new X0(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function q0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zh(i),t.set(s,[o])):r>=a.length?(o=new zh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z0=`uniform sampler2D shadow_pass;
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
}`,$0=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],J0=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],kh=new jt,Ws=new H,wl=new H;function K0(i,t,e){let n=new Zn,s=new zt,r=new zt,a=new le,o=new Vr,l=new Hr,c={},u=e.maxTextureSize,d={[ti]:Ee,[Ee]:ti,[Je]:Je},h=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Y0,fragmentShader:Z0}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let _=new en;_.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ue(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let p=this.type;this.render=function(w,f,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Nc&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),U=i.state;U.setBlending(mi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let E=p!==this.type;E&&f.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=w.length;L<z;L++){let Z=w[L],N=Z.shadow;if(N===void 0){Nt("WebGLShadowMap:",Z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let O=N.getFrameExtents();s.multiply(O),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,N.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=k,N.map===null||E===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Wi){if(Z.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new qe(s.x,s.y,{format:ni,type:pn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),N.map.texture.name=Z.name+".shadowMap",N.map.depthTexture=new zn(s.x,s.y,Ke),N.map.depthTexture.name=Z.name+".shadowMapDepth",N.map.depthTexture.format=Mn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=fe,N.map.depthTexture.magFilter=fe}else Z.isPointLight?(N.map=new qs(s.x),N.map.depthTexture=new bs(s.x,fn)):(N.map=new qe(s.x,s.y),N.map.depthTexture=new zn(s.x,s.y,fn)),N.map.depthTexture.name=Z.name+".shadowMap",N.map.depthTexture.format=Mn,this.type===Ds?(N.map.depthTexture.compareFunction=k?cl:ll,N.map.depthTexture.minFilter=ke,N.map.depthTexture.magFilter=ke):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=fe,N.map.depthTexture.magFilter=fe);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let q=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();Z.isPointLight!==!0&&N.updateMatrices(Z,b);let j=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:b.layers;for(let st=0;st<q;st++){let Tt=N.getCamera(st);if(Z.isPointLight){let Y=N.camera,tt=N.matrix,ft=Z.distance||Y.far;ft!==Y.far&&(Y.far=ft,Y.updateProjectionMatrix()),Ws.setFromMatrixPosition(Z.matrixWorld),Y.position.copy(Ws),wl.copy(Y.position),wl.add($0[st]),Y.up.copy(J0[st]),Y.lookAt(wl),Y.updateMatrixWorld(),tt.makeTranslation(-Ws.x,-Ws.y,-Ws.z),kh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),N._frustum.setFromProjectionMatrix(kh,Y.coordinateSystem,Y.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,st),i.clear();else{st===0&&(i.setRenderTarget(N.map),i.clear());let Y=N.getViewport(st);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(a)}n=N.getFrustum(st),A(f,b,Tt,Z,j,this.type)}N.isPointLightShadow!==!0&&this.type===Wi&&M(N,b),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(F,I,B)};function M(w,f){let b=t.update(y);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new qe(s.x,s.y,{format:ni,type:pn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(f,null,b,h,y,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(f,null,b,m,y,null)}function T(w,f,b,F){let I=null,B=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)I=B;else if(I=b.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let U=I.uuid,E=f.uuid,L=c[U];L===void 0&&(L={},c[U]=L);let z=L[E];z===void 0&&(z=I.clone(),L[E]=z,f.addEventListener("dispose",C)),I=z}if(I.visible=f.visible,I.wireframe=f.wireframe,F===Wi?I.side=f.shadowSide!==null?f.shadowSide:f.side:I.side=f.shadowSide!==null?f.shadowSide:d[f.side],I.alphaMap=f.alphaMap,I.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,I.map=f.map,I.clipShadows=f.clipShadows,I.clippingPlanes=f.clippingPlanes,I.clipIntersection=f.clipIntersection,I.displacementMap=f.displacementMap,I.displacementScale=f.displacementScale,I.displacementBias=f.displacementBias,I.wireframeLinewidth=f.wireframeLinewidth,I.linewidth=f.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=b}return I}function A(w,f,b,F,I,B){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===Wi)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let L=t.update(w),z=w.material;if(Array.isArray(z)){let Z=L.groups;for(let N=0,O=Z.length;N<O;N++){let k=Z[N],q=z[k.materialIndex];if(q&&q.visible){let j=T(w,q,F,B);w.onBeforeShadow(i,w,f,b,L,j,k),i.renderBufferDirect(b,null,L,j,w,k),w.onAfterShadow(i,w,f,b,L,j,k)}}}else if(z.visible){let Z=T(w,z,F,B);w.onBeforeShadow(i,w,f,b,L,Z,null),i.renderBufferDirect(b,null,L,Z,w,null),w.onAfterShadow(i,w,f,b,L,Z,null)}}let E=w.children;for(let L=0,z=E.length;L<z;L++)A(E[L],f,b,F,I,B)}function C(w){w.target.removeEventListener("dispose",C);for(let b in c){let F=c[b],I=w.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function Q0(i,t){function e(){let R=!1,$=new le,nt=null,rt=new le(0,0,0,0);return{setMask:function(pt){nt!==pt&&!R&&(i.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){R=pt},setClear:function(pt,mt,Pt,it,kt){kt===!0&&(pt*=it,mt*=it,Pt*=it),$.set(pt,mt,Pt,it),rt.equals($)===!1&&(i.clearColor(pt,mt,Pt,it),rt.copy($))},reset:function(){R=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let R=!1,$=!1,nt=null,rt=null,pt=null;return{setReversed:function(mt){if($!==mt){let Pt=t.get("EXT_clip_control");mt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),$=mt;let it=pt;pt=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(mt){mt?lt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!R&&(i.depthMask(mt),nt=mt)},setFunc:function(mt){if($&&(mt=mh[mt]),rt!==mt){switch(mt){case Ar:i.depthFunc(i.NEVER);break;case Er:i.depthFunc(i.ALWAYS);break;case Rr:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case Cr:i.depthFunc(i.EQUAL);break;case Ir:i.depthFunc(i.GEQUAL);break;case Pr:i.depthFunc(i.GREATER);break;case Dr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=mt}},setLocked:function(mt){R=mt},setClear:function(mt){pt!==mt&&(pt=mt,$&&(mt=1-mt),i.clearDepth(mt))},reset:function(){R=!1,nt=null,rt=null,pt=null,$=!1}}}function s(){let R=!1,$=null,nt=null,rt=null,pt=null,mt=null,Pt=null,it=null,kt=null;return{setTest:function(At){R||(At?lt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(At){$!==At&&!R&&(i.stencilMask(At),$=At)},setFunc:function(At,gt,Gt){(nt!==At||rt!==gt||pt!==Gt)&&(i.stencilFunc(At,gt,Gt),nt=At,rt=gt,pt=Gt)},setOp:function(At,gt,Gt){(mt!==At||Pt!==gt||it!==Gt)&&(i.stencilOp(At,gt,Gt),mt=At,Pt=gt,it=Gt)},setLocked:function(At){R=At},setClear:function(At){kt!==At&&(i.clearStencil(At),kt=At)},reset:function(){R=!1,$=null,nt=null,rt=null,pt=null,mt=null,Pt=null,it=null,kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},m=new WeakMap,_=[],y=null,g=!1,p=null,M=null,T=null,A=null,C=null,w=null,f=null,b=new Lt(0,0,0),F=0,I=!1,B=null,U=null,E=null,L=null,z=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=O>=2);let q=null,j={},st=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),Y=new le().fromArray(st),tt=new le().fromArray(Tt);function ft(R,$,nt,rt){let pt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(R,mt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<nt;Pt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D($+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return mt}let bt={};bt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Fi),ie(!1),we(Vo),lt(i.CULL_FACE),ne(mi);function lt(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function vt(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function Wt(R,$){return R===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===$&&h[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),h[i.DRAW_FRAMEBUFFER]=$,h[i.READ_FRAMEBUFFER]=$,!0):h[R]===$?!1:(i.bindFramebuffer(R,$),h[R]=$,!0)}function Et(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),h[R]||null}function Xt(R,$){let nt=_,rt=!1;if(R){nt=m.get($),nt===void 0&&(nt=[],m.set($,nt));let pt=R.textures;if(nt.length!==pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Pt=pt.length;mt<Pt;mt++)nt[mt]=i.COLOR_ATTACHMENT0+mt;nt.length=pt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function Qt(R){return y!==R?(i.useProgram(R),y=R,!0):!1}let Ft={[gi]:i.FUNC_ADD,[Oc]:i.FUNC_SUBTRACT,[Bc]:i.FUNC_REVERSE_SUBTRACT};Ft[zc]=i.MIN,Ft[kc]=i.MAX;let It={[Gc]:i.ZERO,[Vc]:i.ONE,[Hc]:i.SRC_COLOR,[Xo]:i.SRC_ALPHA,[$c]:i.SRC_ALPHA_SATURATE,[Yc]:i.DST_COLOR,[Xc]:i.DST_ALPHA,[Wc]:i.ONE_MINUS_SRC_COLOR,[qo]:i.ONE_MINUS_SRC_ALPHA,[Zc]:i.ONE_MINUS_DST_COLOR,[qc]:i.ONE_MINUS_DST_ALPHA,[Jc]:i.CONSTANT_COLOR,[Kc]:i.ONE_MINUS_CONSTANT_COLOR,[Qc]:i.CONSTANT_ALPHA,[jc]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(R,$,nt,rt,pt,mt,Pt,it,kt,At){if(R===mi){g===!0&&(vt(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),R!==Fc){if(R!==p||At!==I){if((M!==gi||C!==gi)&&(i.blendEquation(i.FUNC_ADD),M=gi,C=gi),At)switch(R){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFunc(i.ONE,i.ONE);break;case Ho:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",R);break}else switch(R){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ho:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wo:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",R);break}T=null,A=null,w=null,f=null,b.set(0,0,0),F=0,p=R,I=At}return}pt=pt||$,mt=mt||nt,Pt=Pt||rt,($!==M||pt!==C)&&(i.blendEquationSeparate(Ft[$],Ft[pt]),M=$,C=pt),(nt!==T||rt!==A||mt!==w||Pt!==f)&&(i.blendFuncSeparate(It[nt],It[rt],It[mt],It[Pt]),T=nt,A=rt,w=mt,f=Pt),(it.equals(b)===!1||kt!==F)&&(i.blendColor(it.r,it.g,it.b,kt),b.copy(it),F=kt),p=R,I=!1}function xe(R,$){R.side===Je?vt(i.CULL_FACE):lt(i.CULL_FACE);let nt=R.side===Ee;$&&(nt=!nt),ie(nt),R.blending===Xi&&R.transparent===!1?ne(mi):ne(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let rt=R.stencilWrite;o.setTest(rt),rt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ne(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(R){B!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),B=R)}function we(R){R!==Lc?(lt(i.CULL_FACE),R!==U&&(R===Vo?i.cullFace(i.BACK):R===Uc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),U=R}function de(R){R!==E&&(N&&i.lineWidth(R),E=R)}function Ne(R,$,nt){R?(lt(i.POLYGON_OFFSET_FILL),(L!==$||z!==nt)&&(L=$,z=nt,a.getReversed()&&($=-$,nt=-nt),i.polygonOffset($,nt))):vt(i.POLYGON_OFFSET_FILL)}function Ge(R){R?lt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Fe(R){R===void 0&&(R=i.TEXTURE0+Z-1),q!==R&&(i.activeTexture(R),q=R)}function D(R,$,nt){nt===void 0&&(q===null?nt=i.TEXTURE0+Z-1:nt=q);let rt=j[nt];rt===void 0&&(rt={type:void 0,texture:void 0},j[nt]=rt),(rt.type!==R||rt.texture!==$)&&(q!==nt&&(i.activeTexture(nt),q=nt),i.bindTexture(R,$||bt[R]),rt.type=R,rt.texture=$)}function Oe(){let R=j[q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(R){Dt("WebGLState:",R)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(R){Dt("WebGLState:",R)}}function at(){try{i.texSubImage2D(...arguments)}catch(R){Dt("WebGLState:",R)}}function ae(){try{i.texSubImage3D(...arguments)}catch(R){Dt("WebGLState:",R)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Dt("WebGLState:",R)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Dt("WebGLState:",R)}}function S(){try{i.texStorage2D(...arguments)}catch(R){Dt("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){Dt("WebGLState:",R)}}function G(){try{i.texImage2D(...arguments)}catch(R){Dt("WebGLState:",R)}}function et(){try{i.texImage3D(...arguments)}catch(R){Dt("WebGLState:",R)}}function Q(R){return d[R]!==void 0?d[R]:i.getParameter(R)}function ot(R,$){d[R]!==$&&(i.pixelStorei(R,$),d[R]=$)}function ht(R){Y.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Y.copy(R))}function J(R){tt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),tt.copy(R))}function K(R,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let rt=nt.get(R);rt===void 0&&(rt=i.getUniformBlockIndex($,R.name),i.uniformBlockBinding($,rt,rt),nt.set(R,rt))}function ct(R,$,nt){let pt=c.get($).get(R);l[pt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,nt),l[pt]=nt)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},q=null,j={},h={},l={},m=new WeakMap,_=[],y=null,g=!1,p=null,M=null,T=null,A=null,C=null,w=null,f=null,b=new Lt(0,0,0),F=0,I=!1,B=null,U=null,E=null,L=null,z=null,Y.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:vt,bindFramebuffer:Wt,getBoundFramebuffer:Et,drawBuffers:Xt,useProgram:Qt,setBlending:ne,setMaterial:xe,setFlipSided:ie,setCullFace:we,setLineWidth:de,setPolygonOffset:Ne,setScissorTest:Ge,activeTexture:Fe,bindTexture:D,unbindTexture:Oe,compressedTexImage2D:se,compressedTexImage3D:re,texImage2D:G,texImage3D:et,pixelStorei:ot,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:ct,texStorage2D:S,texStorage3D:x,texSubImage2D:at,texSubImage3D:ae,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Bt,scissor:ht,viewport:J,reset:yt}}function j0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,u=new WeakMap,d=new Set,h,m=new WeakMap,_=new Set,y=new FinalizationRegistry(S=>_.delete(S)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(S,x){return g?new OffscreenCanvas(S,x):us("canvas")}function M(S,x,G){let et=1,Q=Bt(S);if((Q.width>G||Q.height>G)&&(et=G/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ot=Math.floor(et*Q.width),ht=Math.floor(et*Q.height);h===void 0&&(h=p(ot,ht));let J=x?p(ot,ht):h;return J.width=ot,J.height=ht,J.getContext("2d").drawImage(S,0,0,ot,ht),Nt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+ht+")."),J}else return"data"in S&&Nt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),S;return S}function T(S){return S.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function A(S){i.generateMipmap(S)}function C(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(S,x,G,et,Q,ot=!1){if(S!==null){if(i[S]!==void 0)return i[S];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),G===i.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),x===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),G===i.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),G===i.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let K=ot?hs:Yt.getTransfer(Q);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=K===Kt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),G===i.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function f(S,x){let G;return S?x===null||x===fn||x===xi?G=i.DEPTH24_STENCIL8:x===Ke?G=i.DEPTH32F_STENCIL8:x===qi&&(G=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fn||x===xi?G=i.DEPTH_COMPONENT24:x===Ke?G=i.DEPTH_COMPONENT32F:x===qi&&(G=i.DEPTH_COMPONENT16),G}function b(S,x){return T(S)===!0||S.isFramebufferTexture&&S.minFilter!==fe&&S.minFilter!==ke?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function F(S){let x=new WeakRef(S);n.get(S).__ref=x,_.add(x),y.register(S,x,x)}function I(S){let x=n.get(S).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function B(S){E(S.target)}function U(S){L(S.target)}function E(S){S.removeEventListener("dispose",B),I(S),Z(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&d.delete(S)}function L(S){S.removeEventListener("dispose",U),I(S),O(S)}function z(){for(let S of _){let x=S.deref();x!==void 0&&(x.isRenderTarget===!0?L(x):E(x))}_.clear(),d.clear()}function Z(S){let x=n.get(S);if(x.__webglInit===void 0)return;let G=S.source,et=m.get(G);if(et){let Q=et[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&N(S),Object.keys(et).length===0&&m.delete(G)}n.remove(S)}function N(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let G=S.source,et=m.get(G);delete et[x.__cacheKey],a.memory.textures--}function O(S){let x=n.get(S);x.__depthDisposeCallback&&x.__depthDisposeCallback();let G=S.depthTexture;if(G&&G.renderTarget===S&&E(G),S.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let ot=0;ot<x.__webglFramebuffer[Q].length;ot++)i.deleteFramebuffer(x.__webglFramebuffer[Q][ot]);else i.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let et=S.textures;for(let Q=0,ot=et.length;Q<ot;Q++){let ht=n.get(et[Q]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(S)}let k=0;function q(){k=0}function j(){return k}function st(S){k=S}function Tt(){let S=k;return S>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,S}function Y(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.mipmapsAutoUpdate),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function tt(S,x){let G=n.get(S);if(S.isVideoTexture&&ae(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&G.__version!==S.version){let et=S.image;if(et===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,S,x);return}}else S.isExternalTexture&&(G.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function ft(S,x){let G=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&G.__version!==S.version){ne(G,S,x);return}else S.isExternalTexture&&(G.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function bt(S,x){let G=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&G.__version!==S.version){ne(G,S,x);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function lt(S,x){let G=n.get(S);if(S.version>0&&G.__version!==S.version){xe(G,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}let vt={[Lr]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},Wt={[fe]:i.NEAREST,[ia]:i.NEAREST_MIPMAP_NEAREST,[el]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[nh]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},Et={[ah]:i.NEVER,[hl]:i.ALWAYS,[oh]:i.LESS,[ll]:i.LEQUAL,[lh]:i.EQUAL,[cl]:i.GEQUAL,[ch]:i.GREATER,[hh]:i.NOTEQUAL};function Xt(S,x){let G=x.magFilter,et=x.minFilter;if(x.type===Ke&&x.format!==Mn&&x.format!==Rn&&t.has("OES_texture_float_linear")===!1&&((G!==fe||et!==fe&&et!==ia)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=fe,et=et!==fe&&et!==ke&&x.mipmaps.length>0?ia:fe),i.texParameteri(S,i.TEXTURE_WRAP_S,vt[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,vt[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,vt[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Wt[G]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Wt[et]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Et[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===fe||x.minFilter!==el&&x.minFilter!==_i||x.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Qt(S,x){let G=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",B),F(x));let et=x.source,Q=m.get(et);Q===void 0&&(Q={},m.set(et,Q));let ot=Y(x);if(ot!==S.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[ot].usedTimes++;let ht=Q[S.__cacheKey];ht!==void 0&&(Q[S.__cacheKey].usedTimes--,ht.usedTimes===0&&N(x)),S.__cacheKey=ot,S.__webglTexture=Q[ot].texture}return G}function Ft(S,x,G){return Math.floor(Math.floor(S/G)/x)}function It(S,x,G,et){let ot=S.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,et,x.data);else{ot.sort((yt,R)=>yt.start-R.start);let ht=0;for(let yt=1;yt<ot.length;yt++){let R=ot[ht],$=ot[yt],nt=R.start+R.count,rt=Ft($.start,x.width,4),pt=Ft(R.start,x.width,4);$.start<=nt+1&&rt===pt&&Ft($.start+$.count-1,x.width,4)===rt?R.count=Math.max(R.count,$.start+$.count-R.start):(++ht,ot[ht]=$)}ot.length=ht+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let yt=0,R=ot.length;yt<R;yt++){let $=ot[yt],nt=Math.floor($.start/4),rt=Math.ceil($.count/4),pt=nt%x.width,mt=Math.floor(nt/x.width),Pt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,pt,mt,Pt,it,G,et,x.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function ne(S,x,G){let et=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(et=i.TEXTURE_3D);let Q=Qt(S,x),ot=x.source;e.bindTexture(et,S.__webglTexture,i.TEXTURE0+G);let ht=n.get(ot);if(ot.version!==ht.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let it=Yt.getPrimaries(Yt.workingColorSpace),kt=x.colorSpace===Gn?null:Yt.getPrimaries(x.colorSpace),At=x.colorSpace===Gn||it===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=M(x.image,!1,s.maxTextureSize);K=Ct(x,K);let ct=r.convert(x.format,x.colorSpace),yt=r.convert(x.type),R=w(x.internalFormat,ct,yt,x.normalized,x.colorSpace,x.isVideoTexture);Xt(et,x);let $,nt=x.mipmaps,rt=x.isVideoTexture!==!0,pt=ht.__version===void 0||Q===!0,mt=ot.dataReady,Pt=b(x,K);if(x.isDepthTexture)R=f(x.format===Rn,x.type),pt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,R,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,R,K.width,K.height,0,ct,yt,null));else if(x.isDataTexture)if(nt.length>0){rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Pt,R,nt[0].width,nt[0].height);for(let it=0,kt=nt.length;it<kt;it++)$=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ct,yt,$.data):e.texImage2D(i.TEXTURE_2D,it,R,$.width,$.height,0,ct,yt,$.data);x.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(i.TEXTURE_2D,Pt,R,K.width,K.height),mt&&It(x,K,ct,yt)):e.texImage2D(i.TEXTURE_2D,0,R,K.width,K.height,0,ct,yt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,R,nt[0].width,nt[0].height,K.depth);for(let it=0,kt=nt.length;it<kt;it++)if($=nt[it],x.format!==mn)if(ct!==null)if(rt){if(mt)if(x.layerUpdates.size>0){let At=_l($.width,$.height,x.format,x.type);for(let gt of x.layerUpdates){let Gt=$.data.subarray(gt*At/$.data.BYTES_PER_ELEMENT,(gt+1)*At/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,$.width,$.height,1,ct,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,K.depth,ct,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,R,$.width,$.height,K.depth,0,$.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,K.depth,ct,yt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,R,$.width,$.height,K.depth,0,ct,yt,$.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Pt,R,nt[0].width,nt[0].height);for(let it=0,kt=nt.length;it<kt;it++)$=nt[it],x.format!==mn?ct!==null?rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ct,$.data):e.compressedTexImage2D(i.TEXTURE_2D,it,R,$.width,$.height,0,$.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ct,yt,$.data):e.texImage2D(i.TEXTURE_2D,it,R,$.width,$.height,0,ct,yt,$.data)}else if(x.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,R,K.width,K.height,K.depth),mt)if(x.layerUpdates.size>0){let it=_l(K.width,K.height,x.format,x.type);for(let kt of x.layerUpdates){let At=K.data.subarray(kt*it/K.data.BYTES_PER_ELEMENT,(kt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,kt,K.width,K.height,1,ct,yt,At)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ct,yt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,K.width,K.height,K.depth,0,ct,yt,K.data);else if(x.isData3DTexture)rt?(pt&&e.texStorage3D(i.TEXTURE_3D,Pt,R,K.width,K.height,K.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ct,yt,K.data)):e.texImage3D(i.TEXTURE_3D,0,R,K.width,K.height,K.depth,0,ct,yt,K.data);else if(x.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(i.TEXTURE_2D,Pt,R,K.width,K.height);else{let it=K.width,kt=K.height;for(let At=0;At<Pt;At++)e.texImage2D(i.TEXTURE_2D,At,R,it,kt,0,ct,yt,null),it>>=1,kt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),d.add(x),it.onpaint=Gt=>{let me=Gt.changedElements;for(let rn of d)me.includes(rn.image)&&(rn.needsUpdate=!0)},it.requestPaint();return}let kt;try{kt=it.getElementImageDefaultSize(K)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;it.requestPaint();return}let At=Math.ceil(kt.width),gt=Math.ceil(kt.height);if(At===0||gt===0)return;(pt||S.__width!==At||S.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=At,S.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:At,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&pt){let it=Bt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,R,it.width,it.height)}for(let it=0,kt=nt.length;it<kt;it++)$=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ct,yt,$):e.texImage2D(i.TEXTURE_2D,it,R,ct,yt,$);x.generateMipmaps=!1}else if(rt){if(pt){let it=Bt(K);e.texStorage2D(i.TEXTURE_2D,Pt,R,it.width,it.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,yt,K)}else e.texImage2D(i.TEXTURE_2D,0,R,ct,yt,K);T(x)&&x.mipmapsAutoUpdate===!0&&A(et),ht.__version=ot.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function xe(S,x,G){if(x.image.length!==6)return;let et=Qt(S,x),Q=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+G);let ot=n.get(Q);if(Q.version!==ot.__version||et===!0){e.activeTexture(i.TEXTURE0+G);let ht=Yt.getPrimaries(Yt.workingColorSpace),J=x.colorSpace===Gn?null:Yt.getPrimaries(x.colorSpace),K=x.colorSpace===Gn||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ct=x.isCompressedTexture||x.image[0].isCompressedTexture,yt=x.image[0]&&x.image[0].isDataTexture,R=[];for(let gt=0;gt<6;gt++)!ct&&!yt?R[gt]=M(x.image[gt],!0,s.maxCubemapSize):R[gt]=yt?x.image[gt].image:x.image[gt],R[gt]=Ct(x,R[gt]);let $=R[0],nt=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),pt=w(x.internalFormat,nt,rt,x.normalized,x.colorSpace),mt=x.isVideoTexture!==!0,Pt=ot.__version===void 0||et===!0,it=Q.dataReady,kt=b(x,$);Xt(i.TEXTURE_CUBE_MAP,x);let At;if(x.isDepthTexture){if(pt=f(x.format===Rn,x.type),Pt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,$.width,$.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,$.width,$.height,0,nt,rt,null)}else if(ct){mt&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,pt,$.width,$.height);for(let gt=0;gt<6;gt++){At=R[gt].mipmaps;for(let Gt=0;Gt<At.length;Gt++){let me=At[Gt];x.format!==mn?nt!==null?mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,me.width,me.height,nt,me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,pt,me.width,me.height,0,me.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,me.width,me.height,nt,rt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,pt,me.width,me.height,0,nt,rt,me.data)}}}else{if(At=x.mipmaps,mt&&Pt){At.length>0&&kt++;let gt=Bt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(yt){mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,R[gt].width,R[gt].height,nt,rt,R[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,R[gt].width,R[gt].height,0,nt,rt,R[gt].data);for(let Gt=0;Gt<At.length;Gt++){let rn=At[Gt].image[gt].image;mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,rn.width,rn.height,nt,rt,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,pt,rn.width,rn.height,0,nt,rt,rn.data)}}else{mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,rt,R[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,nt,rt,R[gt]);for(let Gt=0;Gt<At.length;Gt++){let me=At[Gt];mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,nt,rt,me.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,pt,nt,rt,me.image[gt])}}}T(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),ot.__version=Q.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function ie(S,x,G,et,Q,ot){let ht=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=w(G.internalFormat,ht,J,G.normalized,G.colorSpace),ct=n.get(x),yt=n.get(G);if(yt.__renderTarget=x,!ct.__hasExternalTextures){let R=Math.max(1,x.width>>ot),$=Math.max(1,x.height>>ot);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,K,R,$,x.depth,0,ht,J,null):e.texImage2D(Q,ot,K,R,$,0,ht,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),at(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,yt.__webglTexture,0,re(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,yt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function we(S,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let et=x.depthTexture,Q=et&&et.isDepthTexture?et.type:null,ot=f(x.stencilBuffer,Q),ht=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),ot,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),ot,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ot,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,S)}else{let et=x.textures;for(let Q=0;Q<et.length;Q++){let ot=et[Q],ht=r.convert(ot.format,ot.colorSpace),J=r.convert(ot.type),K=w(ot.internalFormat,ht,J,ot.normalized,ot.colorSpace);at(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),K,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(S,x,G){let et=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(x.depthTexture);Q.__renderTarget=x;let ot=et?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||ot.width!==x.width||ot.height!==x.height)&&(ot.width=x.width,ot.height=x.height,x.depthTexture.needsUpdate=!0),et?lt(x.depthTexture,0):tt(x.depthTexture,0);let ht=Q.__webglTexture,J=re(x),K=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ct=x.depthTexture.format===Rn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Mn)at(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,K,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ct,K,ht,0);else if(x.depthTexture.format===Rn)at(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,K,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ct,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(S){let x=n.get(S),G=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let et=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),et){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=et}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let et=0;et<6;et++)de(x.__webglFramebuffer[et],S,et);else S.texture.mipmaps.length>0?de(x.__webglFramebuffer[0],S,0):de(x.__webglFramebuffer,S,0);else if(G){x.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[et]),x.__webglDepthbuffer[et]===void 0)x.__webglDepthbuffer[et]=i.createRenderbuffer(),we(x.__webglDepthbuffer[et],S,!1);else{let Q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),we(x.__webglDepthbuffer,S,!1);else{let Q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(S,x,G){let et=n.get(S);x!==void 0&&ie(et.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ne(S)}function Fe(S){let x=S.texture,G=n.get(S),et=n.get(x);S.addEventListener("dispose",U),F(S);let Q=S.textures,ot=S.isWebGLCubeRenderTarget===!0,ht=Q.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=x.version,a.memory.textures++),ot){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<x.mipmaps.length;K++)G.__webglFramebuffer[J][K]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ht)for(let J=0,K=Q.length;J<K;J++){let ct=n.get(Q[J]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&at(S)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ct=r.convert(K.format,K.colorSpace),yt=r.convert(K.type),R=w(K.internalFormat,ct,yt,K.normalized,K.colorSpace,S.isXRRenderTarget===!0),$=re(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,R,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),we(G.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)ie(G.__webglFramebuffer[J][K],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else ie(G.__webglFramebuffer[J],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,K=Q.length;J<K;J++){let ct=Q[J],yt=n.get(ct),R=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(R=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,yt.__webglTexture),Xt(R,ct),ie(G.__webglFramebuffer,S,ct,i.COLOR_ATTACHMENT0+J,R,0),T(ct)&&A(R)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(J=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Xt(J,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)ie(G.__webglFramebuffer[K],S,x,i.COLOR_ATTACHMENT0,J,K);else ie(G.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,J,0);T(x)?A(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&Ne(S)}function D(S){let x=S.textures;for(let G=0,et=x.length;G<et;G++){let Q=x[G];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let ot=C(S),ht=n.get(Q).__webglTexture;e.bindTexture(ot,ht),A(ot),e.unbindTexture()}}}let Oe=[];function se(S){if(S.samples>0){if(at(S)===!1){let x=S.textures,G=S.width,et=S.height,Q=i.COLOR_BUFFER_BIT,ot=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(S),J=x.length>1;if(J)for(let ct=0;ct<x.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ct=0;ct<x.length;ct++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ct]);let yt=n.get(x[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,G,et,0,0,G,et,Q,i.NEAREST),l===!0&&(Oe.length=0,Oe.push(i.COLOR_ATTACHMENT0+ct),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&Oe.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ct=0;ct<x.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ct]);let yt=n.get(x[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function re(S){return Math.min(s.maxSamples,S.samples)}function at(S){let x=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ae(S){let x=a.render.frame;u.get(S)!==x&&(u.set(S,x),S.update())}function Ct(S,x){let G=S.colorSpace,et=S.format,Q=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||G!==cs&&G!==Gn&&(Yt.getTransfer(G)===Kt?(et!==mn||Q!==He)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",G)),x}function Bt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=q,this.getTextureUnits=j,this.setTextureUnits=st,this.setTexture2D=tt,this.setTexture2DArray=ft,this.setTexture3D=bt,this.setTextureCube=lt,this.rebindTextures=Ge,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=at,this.dispose=z}function tg(i,t){function e(n,s=Gn){let r,a=Yt.getTransfer(s);if(n===He)return i.UNSIGNED_BYTE;if(n===ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nl)return i.BYTE;if(n===il)return i.SHORT;if(n===qi)return i.UNSIGNED_SHORT;if(n===sa)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===al)return i.ALPHA;if(n===ol)return i.RGB;if(n===mn)return i.RGBA;if(n===Mn)return i.DEPTH_COMPONENT;if(n===Rn)return i.DEPTH_STENCIL;if(n===oa)return i.RED;if(n===la)return i.RED_INTEGER;if(n===ni)return i.RG;if(n===ca)return i.RG_INTEGER;if(n===ha)return i.RGBA_INTEGER;if(n===Fs||n===Os||n===Bs||n===zs)if(a===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===_a||n===xa||n===va||n===ks||n===ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ma||n===ga)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_a)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xa)return r.COMPRESSED_R11_EAC;if(n===va)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ks)return r.COMPRESSED_RG11_EAC;if(n===ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ma||n===Sa||n===ba||n===wa||n===Ta||n===Aa||n===Ea||n===Ra||n===Ca||n===Ia||n===Pa||n===Da||n===La||n===Ua)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Fa||n===Oa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===za||n===Gs||n===ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ws(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:eg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ll=class extends Sn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,_=null,y=typeof XRWebGLBinding<"u",g=new Dl,p={},M=e.getContextAttributes(),T=null,A=null,C=[],w=[],f=new zt,b=null,F=null,I=new Le;I.viewport=new le;let B=new Le;B.viewport=new le;let U=[I,B],E=new ta,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=C[Y];return tt===void 0&&(tt=new ki,C[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=C[Y];return tt===void 0&&(tt=new ki,C[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=C[Y];return tt===void 0&&(tt=new ki,C[Y]=tt),tt.getHandSpace()};function Z(Y){let tt=w.indexOf(Y.inputSource);if(tt===-1)return;let ft=C[tt];ft!==void 0&&(ft.update(Y.inputSource,Y.frame,c||a),ft.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let Y=0;Y<C.length;Y++){let tt=w[Y];tt!==null&&(w[Y]=null,C[Y].disconnect(tt))}L=null,z=null,g.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(T),m=null,h=null,d=null,s=null,A=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(f.width,f.height,!1),F!==null){let Y=F.camera;Y.fov=F.fov,Y.zoom=F.zoom,Y.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,bt=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=M.stencil?Rn:Mn,bt=M.stencil?xi:fn);let vt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(vt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),A=new qe(h.textureWidth,h.textureHeight,{format:mn,type:He,depthTexture:new zn(h.textureWidth,h.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ft={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new qe(m.framebufferWidth,m.framebufferHeight,{format:mn,type:He,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(Y){for(let tt=0;tt<Y.removed.length;tt++){let ft=Y.removed[tt],bt=w.indexOf(ft);bt>=0&&(w[bt]=null,C[bt].disconnect(ft))}for(let tt=0;tt<Y.added.length;tt++){let ft=Y.added[tt],bt=w.indexOf(ft);if(bt===-1){for(let vt=0;vt<C.length;vt++)if(vt>=w.length){w.push(ft),bt=vt;break}else if(w[vt]===null){w[vt]=ft,bt=vt;break}if(bt===-1)break}let lt=C[bt];lt&&lt.connect(ft)}}function k(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let tt=Y.near,ft=Y.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(ft=g.depthFar)),E.near=B.near=I.near=tt,E.far=B.far=I.far=ft,(L!==E.near||z!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,z=E.far),E.layers.mask=Y.layers.mask|6,I.layers.mask=E.layers.mask&-5,B.layers.mask=E.layers.mask&-3;let bt=Y.parent,lt=E.cameras;k(E,bt);for(let vt=0;vt<lt.length;vt++)k(lt[vt],bt);E.projectionMatrix.copy(I.projectionMatrix),E.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&Y.isPerspectiveCamera&&(F={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,E,bt)};function q(Y,tt,ft){ft===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(ft.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Fr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(Y){return p[Y]};let j=null;function st(Y,tt){if(u=tt.getViewerPose(c||a),_=tt,u!==null){let ft=u.views;m!==null&&(t.setRenderTargetFramebuffer(A,m.framebuffer),t.setRenderTarget(A));let bt=!1;ft.length!==E.cameras.length&&(E.cameras.length=0,bt=!0);for(let Et=0;Et<ft.length;Et++){let Xt=ft[Et],Qt=null;if(m!==null)Qt=m.getViewport(Xt);else{let It=d.getViewSubImage(h,Xt);Qt=It.viewport,Et===0&&(t.setRenderTargetTextures(A,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(A))}let Ft=U[Et];Ft===void 0&&(Ft=new Le,Ft.layers.enable(Et),Ft.viewport=new le,U[Et]=Ft),Ft.matrix.fromArray(Xt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Xt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Et===0&&(E.matrix.copy(Ft.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),bt===!0&&E.cameras.push(Ft)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Et=d.getDepthInformation(ft[0]);Et&&Et.isValid&&Et.texture&&g.init(Et,s.renderState)}if(lt&&lt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Et=0;Et<ft.length;Et++){let Xt=ft[Et].camera;if(Xt){let Qt=p[Xt];Qt||(Qt=new ws,p[Xt]=Qt);let Ft=d.getCameraImage(Xt);Qt.sourceTexture=Ft}}}}for(let ft=0;ft<C.length;ft++){let bt=w[ft],lt=C[ft];bt!==null&&lt!==void 0&&lt.update(bt,tt,c||a)}j&&j(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),_=null}let Tt=new Gh;Tt.setAnimationLoop(st),this.setAnimationLoop=function(Y){j=Y},this.dispose=function(){}}},ig=new jt,Kh=new Ot;Kh.set(-1,0,0,0,1,0,0,0,1);function sg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,pl(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,T,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&m(g,p,A)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,T):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ee&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ee&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),T=M.envMap,A=M.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(A)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kh),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=T*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,M){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ee&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rg(i,t,e,n){let s={},r={};function a(M,T){let A=T.program;n.uniformBlockBinding(M,A,s[M.id])}function o(M,T){let A=s[M.id];A===void 0&&(_(M),A=l(M),s[M.id]=A,M.addEventListener("dispose",g));let C=T.program;n.updateUBOMapping(M,C);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let T=i.createBuffer(),A=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],A=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,f=A.length;w<f;w++){let b=A[w];if(Array.isArray(b))for(let F=0,I=b.length;F<I;F++)u(b[F],w,F,C);else u(b,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,A,C){if(h(M,T,A,C)===!0){let w=M.__offset,f=M.value;if(Array.isArray(f)){let b=0;for(let F=0;F<f.length;F++){let I=f[F],B=y(I,!0);d(I,M.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function d(M,T,A){typeof M=="number"||typeof M=="boolean"?T[A]=M:M.isMatrix3?(T[A]=M.elements[0],T[A+1]=M.elements[1],T[A+2]=M.elements[2],T[A+3]=0,T[A+4]=M.elements[3],T[A+5]=M.elements[4],T[A+6]=M.elements[5],T[A+7]=0,T[A+8]=M.elements[6],T[A+9]=M.elements[7],T[A+10]=M.elements[8],T[A+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-A),A):M.toArray(T,A)}function h(M,T,A,C){let w=M.value,f=T+"_"+A;if(Array.isArray(w)){C[f]===void 0&&(C[f]=[]);let b=C[f],F=!1;for(let I=0;I<w.length;I++)m(w[I],b,I)===!0&&(F=!0);return F}return m(w,C,f)}function m(M,T,A){if(T[A]===void 0)return typeof M=="number"||typeof M=="boolean"?T[A]=M:ArrayBuffer.isView(M)?T[A]=M.slice():T[A]=M.clone(),!0;{let C=T[A];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return T[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function _(M){let T=M.uniforms,A=0,C=16;for(let f=0,b=T.length;f<b;f++){let F=Array.isArray(T[f])?T[f]:[T[f]];for(let I=0,B=F.length;I<B;I++){let U=F[I],E=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(T[f])||Array.isArray(U.value),z=A;for(let N=0,O=E.length;N<O;N++){let k=E[N],q=y(k,L),j=A%C,st=j%q.boundary,Tt=j+st;A+=st,Tt!==0&&C-Tt<q.storage&&(A+=C-Tt),N===0&&(z=A),A+=q.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((A-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let w=A%C;return w>0&&(A+=C-w),M.__size=A,M.__cache={},this}function y(M,T){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(M){let T=M.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var ag=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function og(){return Cn===null&&(Cn=new vs(ag,16,16,ni,pn),Cn.name="DFG_LUT",Cn.minFilter=ke,Cn.magFilter=ke,Cn.wrapS=vn,Cn.wrapT=vn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var qa=class{constructor(t={}){let{canvas:e=dh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=He}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=m,g=new Set([ha,ca,la]),p=new Set([He,fn,qi,xi,ra,aa]),M=new Uint32Array(4),T=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,f=[],b=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,B=!1,U=null,E=null,L=null,z=null;this._outputColorSpace=De;let Z=0,N=0,O=null,k=-1,q=null,j=new le,st=new le,Tt=null,Y=new Lt(0),tt=0,ft=e.width,bt=e.height,lt=1,vt=null,Wt=null,Et=new le(0,0,ft,bt),Xt=new le(0,0,ft,bt),Qt=!1,Ft=new Zn,It=new kr,ne=!1,xe=!1,ie=new jt,we=new H,de=new le,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Fe(){return O===null?lt:1}let D=n;function Oe(v,P){return e.getContext(v,P)}let se,re,at,ae,Ct,Bt,S,x,G,et,Q,ot,ht,J,K,ct,yt,R,$,nt,rt,pt,mt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",gt,!1),D===null){let P="webgl2";if(D=Oe(P,v),D===null)throw Oe(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(v){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt("WebGLRenderer: "+v.message),v}function Pt(){se=new xm(D),se.init(),rt=new tg(D,se),re=new om(D,se,t,rt),at=new Q0(D,se),re.reversedDepthBuffer&&h&&at.buffers.depth.setReversed(!0),E=D.createFramebuffer(),L=D.createFramebuffer(),z=D.createFramebuffer(),ae=new Mm(D),Ct=new B0,Bt=new j0(D,se,at,Ct,re,rt,ae),S=new _m(I),x=new vd(D),pt=new rm(D,x),G=new vm(D,x,ae,pt),et=new bm(D,G,x,pt,ae),R=new Sm(D,re,Bt),K=new lm(Ct),Q=new O0(I,S,se,re,pt,K),ot=new sg(I,Ct),ht=new k0,J=new q0(se),yt=new sm(I,S,at,et,_,l),ct=new K0(I,et,re),mt=new rg(D,ae,re,at),$=new am(D,se,ae),nt=new ym(D,se,ae),ae.programs=Q.programs,I.capabilities=re,I.extensions=se,I.properties=Ct,I.renderLists=ht,I.shadowMap=ct,I.state=at,I.info=ae}y!==He&&(F=new Tm(y,e.width,e.height,o,s,r));let it=new Ll(I,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=se.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=se.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(v){v===void 0||v===lt||(lt=v,this.setSize(ft,bt,!1))},this.getSize=function(v){return v.set(ft,bt)},this.setSize=function(v,P,X=!0){if(it.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=v,bt=P,e.width=Math.floor(v*lt),e.height=Math.floor(P*lt),X===!0&&(e.style.width=v+"px",e.style.height=P+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(ft*lt,bt*lt).floor()},this.setDrawingBufferSize=function(v,P,X){ft=v,bt=P,lt=X,e.width=Math.floor(v*X),e.height=Math.floor(P*X),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(y===He){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(Et)},this.setViewport=function(v,P,X,V){v.isVector4?Et.set(v.x,v.y,v.z,v.w):Et.set(v,P,X,V),at.viewport(j.copy(Et).multiplyScalar(Fe()).round())},this.getScissor=function(v){return v.copy(Xt)},this.setScissor=function(v,P,X,V){v.isVector4?Xt.set(v.x,v.y,v.z,v.w):Xt.set(v,P,X,V),at.scissor(st.copy(Xt).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(v){at.setScissorTest(Qt=v)},this.setOpaqueSort=function(v){vt=v},this.setTransparentSort=function(v){Wt=v},this.getClearColor=function(v){return v.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,X=!0){let V=0;if(v){let W=!1;if(O!==null){let ut=O.texture.format;W=g.has(ut)}if(W){let ut=O.texture.type,Mt=p.has(ut),dt=yt.getClearColor(),xt=yt.getClearAlpha(),Rt=dt.r,Ut=dt.g,qt=dt.b;Mt?(M[0]=Rt,M[1]=Ut,M[2]=qt,M[3]=xt,D.clearBufferuiv(D.COLOR,0,M)):(T[0]=Rt,T[1]=Ut,T[2]=qt,T[3]=xt,D.clearBufferiv(D.COLOR,0,T))}else V|=D.COLOR_BUFFER_BIT}P&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),F!==null&&F.dispose(),yt.dispose(),ht.dispose(),J.dispose(),Bt.dispose(),Ct.dispose(),S.dispose(),et.dispose(),G.dispose(),pt.dispose(),mt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Yl),it.removeEventListener("sessionend",Zl),ii.stop()};function kt(v){v.preventDefault(),dl("WebGLRenderer: Context Lost."),B=!0}function At(){dl("WebGLRenderer: Context Restored."),B=!1;let v=ae.autoReset,P=ct.enabled,X=ct.autoUpdate,V=ct.needsUpdate,W=ct.type;Pt(),ae.autoReset=v,ct.enabled=P,ct.autoUpdate=X,ct.needsUpdate=V,ct.type=W}function gt(v){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Gt(v){let P=v.target;P.removeEventListener("dispose",Gt),me(P)}function me(v){rn(v),Ct.remove(v)}function rn(v){let P=Ct.get(v).programs;P!==void 0&&(P.forEach(function(X){Q.releaseProgram(X)}),(v.isShaderMaterial||v.isNodeMaterial)&&Q.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,X,V,W,ut){P===null&&(P=Ne);let Mt=W.isMesh&&W.matrixWorld.determinantAffine()<0,dt=bu(v,P,X,V,W);at.setMaterial(V,Mt);let xt=X.index,Rt=1;if(V.wireframe===!0){if(xt=G.getWireframeAttribute(X),xt===void 0)return;Rt=2}let Ut=X.drawRange,qt=X.attributes.position,wt=Ut.start*Rt,Ht=(Ut.start+Ut.count)*Rt;ut!==null&&(wt=Math.max(wt,ut.start*Rt),Ht=Math.min(Ht,(ut.start+ut.count)*Rt)),xt!==null?(wt=Math.max(wt,0),Ht=Math.min(Ht,xt.count)):qt!=null&&(wt=Math.max(wt,0),Ht=Math.min(Ht,qt.count));let pe=Ht-wt;if(pe<0||pe===1/0)return;pt.setup(W,V,dt,X,xt);let oe,ee=$;if(xt!==null&&(oe=x.get(xt),ee=nt,ee.setIndex(oe)),W.isMesh)V.wireframe===!0?(at.setLineWidth(V.wireframeLinewidth*Fe()),ee.setMode(D.LINES)):ee.setMode(D.TRIANGLES);else if(W.isLine){let Re=V.linewidth;Re===void 0&&(Re=1),at.setLineWidth(Re*Fe()),W.isLineSegments?ee.setMode(D.LINES):W.isLineLoop?ee.setMode(D.LINE_LOOP):ee.setMode(D.LINE_STRIP)}else W.isPoints?ee.setMode(D.POINTS):W.isSprite&&ee.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(se.get("WEBGL_multi_draw"))ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Re=W._multiDrawStarts,St=W._multiDrawCounts,Be=W._multiDrawCount,Jt=xt?x.get(xt).bytesPerElement:1,si=Ct.get(V).currentProgram.getUniforms();for(let Ce=0;Ce<Be;Ce++)si.setValue(D,"_gl_DrawID",Ce),ee.render(Re[Ce]/Jt,St[Ce])}else if(W.isInstancedMesh)ee.renderInstances(wt,pe,W.count);else if(X.isInstancedBufferGeometry){let Re=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,St=Math.min(X.instanceCount,Re);ee.renderInstances(wt,pe,St)}else ee.render(wt,pe)};function ql(v,P,X,V){U!==null&&v.isNodeMaterial&&U.setObject(V,v),ne===!0&&K.setState(v,X,!1),v.transparent===!0&&v.side===Je&&v.forceSinglePass===!1?(v.side=Ee,v.needsUpdate=!0,es(v,P,V),v.side=ti,v.needsUpdate=!0,es(v,P,V),v.side=Je):es(v,P,V)}this.compile=function(v,P,X=null){X===null&&(X=v),U!==null&&U.renderStart(v,P,X),w=J.get(X),w.init(P),b.push(w),X.traverseVisible(function(W){W.isLight&&W.layers.test(P.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),v!==X&&v.traverseVisible(function(W){W.isLight&&W.layers.test(P.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),xe=this.localClippingEnabled,ne=K.init(this.clippingPlanes,xe),ne===!0&&K.setGlobalState(this.clippingPlanes,P),U!==null&&ct.render(w.state.shadowsArray,X,P);let V=new Set;return v.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){let dt=ut[Mt];ql(dt,X,P,W),V.add(dt)}else ql(ut,X,P,W),V.add(ut)}),w=b.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(v,P,X=null){let V=this.compile(v,P,X);return new Promise(W=>{function ut(){if(V.forEach(function(Mt){let xt=Ct.get(Mt).currentProgram;(xt===void 0||xt.isReady())&&V.delete(Mt)}),V.size===0){W(v);return}setTimeout(ut,10)}se.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ro=null;function Mu(v){ro&&ro(v)}function Yl(){ii.stop()}function Zl(){ii.start()}let ii=new Gh;ii.setAnimationLoop(Mu),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(v){ro=v,it.setAnimationLoop(v),v===null?ii.stop():ii.start()},it.addEventListener("sessionstart",Yl),it.addEventListener("sessionend",Zl),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;U!==null&&U.renderStart(v,P);let X=it.enabled===!0&&it.isPresenting===!0,V=F!==null&&(O===null||X)&&F.begin(I,O);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(P),P=it.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,P,O),w=J.get(v,b.length),w.init(P),w.state.textureUnits=Bt.getTextureUnits(),b.push(w),ie.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?It.setFromArrayCamera(P):Ft.setFromProjectionMatrix(ie,tn,P.reversedDepth),xe=this.localClippingEnabled,ne=K.init(this.clippingPlanes,xe),C=ht.get(v,f.length),C.init(),f.push(C),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Mt=I.xr.getDepthSensingMesh();Mt!==null&&ao(Mt,P,-1/0,I.sortObjects)}ao(v,P,0,I.sortObjects),C.finish(),U!==null&&U.updateLights(w.state.lightsArray),I.sortObjects===!0&&C.sort(vt,Wt),Ge=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ge&&yt.addToRenderList(C,v),this.info.autoReset===!0&&this.info.reset(),ne===!0&&K.beginShadows();let W=w.state.shadowsArray;if(ct.render(W,v,P),ne===!0&&K.endShadows(),(V&&F.hasRenderPass())===!1){let Mt=C.opaque,dt=C.transmissive;if(w.setupLights(),P.isArrayCamera){let xt=P.cameras;if(dt.length>0)for(let Rt=0,Ut=xt.length;Rt<Ut;Rt++){let qt=xt[Rt];Jl(Mt,dt,v,qt)}Ge&&yt.render(v);for(let Rt=0,Ut=xt.length;Rt<Ut;Rt++){let qt=xt[Rt];$l(C,v,qt,qt.viewport)}}else dt.length>0&&Jl(Mt,dt,v,P),Ge&&yt.render(v),$l(C,v,P)}O!==null&&N===0&&(Bt.updateMultisampleRenderTarget(O),Bt.updateRenderTargetMipmap(O)),V&&F.end(I),v.isScene===!0&&v.onAfterRender(I,v,P),pt.resetDefaultState(),k=-1,q=null,b.pop(),b.length>0?(w=b[b.length-1],Bt.setTextureUnits(w.state.textureUnits),ne===!0&&K.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,f.pop(),f.length>0?C=f[f.length-1]:C=null,U!==null&&U.renderEnd()};function ao(v,P,X,V){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)w.pushLight(v),v.castShadow&&w.pushShadow(v);else if(v.isSprite){let Mt=P.isArrayCamera?It:Ft;if(!v.frustumCulled||v.intersectsFrustum(Mt)){V&&de.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ie);let dt=et.update(v),xt=v.material;xt.visible&&C.push(v,dt,xt,X,de.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let Mt=P.isArrayCamera?It:Ft;if(!v.frustumCulled||v.intersectsFrustum(Mt)){let dt=et.update(v),xt=v.material;if(V&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),de.copy(v.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),de.copy(dt.boundingSphere.center)),de.applyMatrix4(v.matrixWorld).applyMatrix4(ie)),Array.isArray(xt)){let Rt=dt.groups;for(let Ut=0,qt=Rt.length;Ut<qt;Ut++){let wt=Rt[Ut],Ht=xt[wt.materialIndex];Ht&&Ht.visible&&C.push(v,dt,Ht,X,de.z,wt,P)}}else xt.visible&&C.push(v,dt,xt,X,de.z,null,P)}}}let ut=v.children;for(let Mt=0,dt=ut.length;Mt<dt;Mt++)ao(ut[Mt],P,X,V)}function $l(v,P,X,V){let{opaque:W,transmissive:ut,transparent:Mt}=v;w.setupLightsView(X),ne===!0&&K.setGlobalState(I.clippingPlanes,X),V&&at.viewport(j.copy(V)),W.length>0&&Zs(W,P,X),ut.length>0&&Zs(ut,P,X),Mt.length>0&&Zs(Mt,P,X),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Jl(v,P,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let wt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new qe(1,1,{generateMipmaps:!0,type:wt?pn:He,minFilter:_i,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let ut=w.state.transmissionRenderTarget[V.id],Mt=V.viewport||j;ut.setSize(Mt.z*I.transmissionResolutionScale,Mt.w*I.transmissionResolutionScale);let dt=I.getRenderTarget(),xt=I.getActiveCubeFace(),Rt=I.getActiveMipmapLevel();I.setRenderTarget(ut),I.getClearColor(Y),tt=I.getClearAlpha(),tt<1&&I.setClearColor(16777215,.5),I.clear(),Ge&&yt.render(X);let Ut=I.toneMapping;I.toneMapping=En;let qt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),ne===!0&&K.setGlobalState(I.clippingPlanes,V),Zs(v,X,V),Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut),se.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Ht=0,pe=P.length;Ht<pe;Ht++){let oe=P[Ht],{object:ee,geometry:Re,material:St,group:Be}=oe;if(St.side===Je&&ee.layers.test(V.layers)){let Jt=St.side;St.side=Ee,St.needsUpdate=!0,Kl(ee,X,V,Re,St,Be),St.side=Jt,St.needsUpdate=!0,wt=!0}}wt===!0&&(Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut))}I.setRenderTarget(dt,xt,Rt),I.setClearColor(Y,tt),qt!==void 0&&(V.viewport=qt),I.toneMapping=Ut}function Zs(v,P,X){let V=P.isScene===!0?P.overrideMaterial:null;for(let W=0,ut=v.length;W<ut;W++){let Mt=v[W],{object:dt,geometry:xt,group:Rt}=Mt,Ut=Mt.material;Ut.allowOverride===!0&&V!==null&&(Ut=V),dt.layers.test(X.layers)&&Kl(dt,P,X,xt,Ut,Rt)}}function Kl(v,P,X,V,W,ut){U!==null&&W.isNodeMaterial&&U.setObject(v,W),v.onBeforeRender(I,P,X,V,W,ut),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),W.onBeforeRender(I,P,X,V,v,ut),W.transparent===!0&&W.side===Je&&W.forceSinglePass===!1?(W.side=Ee,W.needsUpdate=!0,I.renderBufferDirect(X,P,V,W,v,ut),W.side=ti,W.needsUpdate=!0,I.renderBufferDirect(X,P,V,W,v,ut),W.side=Je):I.renderBufferDirect(X,P,V,W,v,ut),v.onAfterRender(I,P,X,V,W,ut)}function Ql(v){let P=0;for(let X of v)X.texture!==null&&P++;return P}function es(v,P,X){P.isScene!==!0&&(P=Ne);let V=Ct.get(v),W=w.state.lights,ut=w.state.shadowsArray,Mt=W.state.version,dt=Q.getParameters(v,W.state,ut,P,X,w.state.lightProbeGridArray),xt=Q.getProgramCacheKey(dt),Rt=V.programs;V.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,V.fog=P.fog;let Ut=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;V.envMap=S.get(v.envMap||V.environment,Ut),V.envMapRotation=V.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Rt===void 0&&(v.addEventListener("dispose",Gt),Rt=new Map,V.programs=Rt,V.programVariants=new Map);let qt=Rt.get(xt);if(qt!==void 0){if(V.currentProgram===qt&&V.lightsStateVersion===Mt)return tc(v,dt),qt}else dt.uniforms=Q.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,X,dt),v.onBeforeCompile(dt,I),qt=Q.acquireProgram(dt,xt),Rt.set(xt,qt),V.uniforms=dt.uniforms;let wt=V.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(wt.clippingPlanes=K.uniform),tc(v,dt),V.needsLights=Tu(v),V.lightsStateVersion=Mt,V.needsLights&&(wt.ambientLightColor.value=W.state.ambient,wt.sunLights.value=W.state.sun,wt.sunLightShadows.value=W.state.sunShadow,wt.directionalLights.value=W.state.directional,wt.directionalLightShadows.value=W.state.directionalShadow,wt.spotLights.value=W.state.spot,wt.spotLightShadows.value=W.state.spotShadow,wt.rectAreaLights.value=W.state.rectArea,wt.ltc_1.value=W.state.rectAreaLTC1,wt.ltc_2.value=W.state.rectAreaLTC2,wt.pointLights.value=W.state.point,wt.pointLightShadows.value=W.state.pointShadow,wt.hemisphereLights.value=W.state.hemi,wt.sunShadowMatrix.value=W.state.sunShadowMatrix,wt.sunShadowCascade.value=W.state.sunShadowCascade,wt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,wt.spotLightMatrix.value=W.state.spotLightMatrix,wt.spotLightMap.value=W.state.spotLightMap,wt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Ql(w.state.lightProbeGridArray),V.currentProgram=qt,V.uniformsList=null,qt}function Su(v,P,X,V,W){let ut=Ct.get(v),Mt=ut.currentProgram.id+","+V+","+W,dt=ut.programVariants.get(Mt);return dt===void 0?(dt=es(v,P,X),ut.programVariants.set(Mt,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=V,ut.toneMapping=W),dt}function jl(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Yi.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function tc(v,P){let X=Ct.get(v);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function bu(v,P,X,V,W){P.isScene!==!0&&(P=Ne),Bt.resetTextureUnits();let ut=P.fog,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?P.environment:null,dt=O===null?I.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Yt.workingColorSpace,xt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Rt=S.get(V.envMap||Mt,xt),Ut=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),wt=!!X.morphAttributes.position,Ht=!!X.morphAttributes.normal,pe=!!X.morphAttributes.color,oe=En;V.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(oe=I.toneMapping);let ee=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Re=ee!==void 0?ee.length:0,St=Ct.get(V),Be=w.state.lights;if(ne===!0&&(xe===!0||v!==q)){let ce=v===q&&V.id===k;K.setState(V,v,ce)}let Jt=!1,si=!1;V.version===St.__version?St.needsLights&&St.lightsStateVersion!==Be.state.version||W.isBatchedMesh&&St.batching===!1||!W.isBatchedMesh&&St.batching===!0||W.isBatchedMesh&&St.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&St.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&St.instancing===!1||!W.isInstancedMesh&&St.instancing===!0||W.isSkinnedMesh&&St.skinning===!1||!W.isSkinnedMesh&&St.skinning===!0||W.isInstancedMesh&&St.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&St.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&St.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&St.instancingMorph===!1&&W.morphTexture!==null||St.envMap!==Rt||V.fog===!0&&St.fog!==ut||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==K.numPlanes||St.numIntersection!==K.numIntersection)||St.vertexAlphas!==Ut||St.vertexTangents!==qt||St.morphTargets!==wt||St.morphNormals!==Ht||St.morphColors!==pe||St.morphTargetsCount!==Re||St.numLightProbeGrids!==Ql(w.state.lightProbeGridArray)?Jt=!0:(St.outputColorSpace!==dt||St.toneMapping!==oe)&&(si=!0):(Jt=!0,St.__version=V.version);let Ce=St.currentProgram;(Jt===!0||si===!0)&&(Ce=si===!0?Su(V,P,W,dt,oe):es(V,P,W),U&&V.isNodeMaterial&&U.onUpdateProgram(V,Ce,St));let $s=!1,Hn=!1,ri=!1,$t=Ce.getUniforms(),Te=St.uniforms;if(at.useProgram(Ce.program)&&($s=!0,Hn=!0,ri=!0),V.id!==k&&(k=V.id,Hn=!0),$s||q!==v){at.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),$t.setValue(D,"projectionMatrix",v.projectionMatrix),$t.setValue(D,"viewMatrix",v.matrixWorldInverse);let ve=$t.map.cameraPosition;ve!==void 0&&ve.setValue(D,we.setFromMatrixPosition(v.matrixWorld)),re.logarithmicDepthBuffer&&$t.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&$t.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),q!==v&&(q=v,Hn=!0,ri=!0)}if(St.needsLights&&(Be.state.sunShadowMap.length>0&&$t.setValue(D,"sunShadowMap",Be.state.sunShadowMap,Bt),Be.state.directionalShadowMap.length>0&&$t.setValue(D,"directionalShadowMap",Be.state.directionalShadowMap,Bt),Be.state.spotShadowMap.length>0&&$t.setValue(D,"spotShadowMap",Be.state.spotShadowMap,Bt),Be.state.pointShadowMap.length>0&&$t.setValue(D,"pointShadowMap",Be.state.pointShadowMap,Bt)),W.isSkinnedMesh){$t.setOptional(D,W,"bindMatrix"),$t.setOptional(D,W,"bindMatrixInverse");let ce=W.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),$t.setValue(D,"boneTexture",ce.boneTexture,Bt))}W.isBatchedMesh&&($t.setOptional(D,W,"batchingTexture"),$t.setValue(D,"batchingTexture",W._matricesTexture,Bt),$t.setOptional(D,W,"batchingIdTexture"),$t.setValue(D,"batchingIdTexture",W._indirectTexture,Bt),$t.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&$t.setValue(D,"batchingColorTexture",W._colorsTexture,Bt));let an=X.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&R.update(W,X,Ce),(Hn||St.receiveShadow!==W.receiveShadow)&&(St.receiveShadow=W.receiveShadow,$t.setValue(D,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&P.environment!==null&&(Te.envMapIntensity.value=P.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=og()),Hn){if($t.setValue(D,"toneMappingExposure",I.toneMappingExposure),St.needsLights&&wu(Te,ri),ut&&V.fog===!0&&ot.refreshFogUniforms(Te,ut),ot.refreshMaterialUniforms(Te,V,lt,bt,w.state.transmissionRenderTarget[v.id]),St.needsLights&&St.numLightProbeGrids>0){let ce=A,ve=0;for(let gn of w.state.lightProbeGridArray)gn.texture!==null&&(ce.textures[ve]=gn.texture,ce.min[ve]=gn.boundingBox.min,ce.max[ve]=gn.boundingBox.max,ce.resolution[ve]=gn.resolution,ce.intensity[ve]=gn.intensity,ve++);for(let gn in ce)ce[gn].length=ve;Te.probesSH.value=ce.textures,Te.probesMin.value=ce.min,Te.probesMax.value=ce.max,Te.probesResolution.value=ce.resolution,Te.probesIntensity.value=ce.intensity}Yi.upload(D,jl(St),Te,Bt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Yi.upload(D,jl(St),Te,Bt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&$t.setValue(D,"center",W.center),$t.setValue(D,"modelViewMatrix",W.modelViewMatrix),$t.setValue(D,"normalMatrix",W.normalMatrix),$t.setValue(D,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let ce=V.uniformsGroups;for(let ve=0,gn=ce.length;ve<gn;ve++){let nc=ce[ve];mt.update(nc,Ce),mt.bind(nc,Ce)}}return Ce}function wu(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Tu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(v,P,X){let V=Ct.get(v);V.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ct.get(v.texture).__webglTexture=P,Ct.get(v.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let X=Ct.get(v);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,X=0){O=v,Z=P,N=X;let V=null,W=!1,ut=!1;if(v){let dt=Ct.get(v);if(dt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(D.FRAMEBUFFER,dt.__webglFramebuffer),j.copy(v.viewport),st.copy(v.scissor),Tt=v.scissorTest,at.viewport(j),at.scissor(st),at.setScissorTest(Tt),k=-1;return}else if(dt.__webglFramebuffer===void 0)Bt.setupRenderTarget(v);else if(dt.__hasExternalTextures)Bt.rebindTextures(v,Ct.get(v.texture).__webglTexture,Ct.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ut=v.depthTexture;if(dt.__boundDepthTexture!==Ut){if(Ut!==null&&Ct.has(Ut)&&(v.width!==Ut.image.width||v.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(v)}}let xt=v.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ut=!0);let Rt=Ct.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Rt[P])?V=Rt[P][X]:V=Rt[P],W=!0):v.samples>0&&Bt.useMultisampledRTT(v)===!1?V=Ct.get(v).__webglMultisampledFramebuffer:Array.isArray(Rt)?V=Rt[X]:V=Rt,j.copy(v.viewport),st.copy(v.scissor),Tt=v.scissorTest}else j.copy(Et).multiplyScalar(lt).round(),st.copy(Xt).multiplyScalar(lt).round(),Tt=Qt;if(X!==0&&(V=E),at.bindFramebuffer(D.FRAMEBUFFER,V)&&at.drawBuffers(v,V),at.viewport(j),at.scissor(st),at.setScissorTest(Tt),W){let dt=Ct.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,dt.__webglTexture,X)}else if(ut){let dt=P;for(let xt=0;xt<v.textures.length;xt++){let Rt=Ct.get(v.textures[xt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+xt,Rt.__webglTexture,X,dt)}}else if(v!==null&&X!==0){let dt=Ct.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dt.__webglTexture,X)}k=-1};function ec(v){let P=Ct.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=re.textureFormatReadable(v.format),P.__typeReadable=re.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,X,V,W,ut,Mt,dt=0){if(!(v&&v.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ct.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Rt=at.getBoundFramebuffer(D.READ_FRAMEBUFFER);at.bindFramebuffer(D.READ_FRAMEBUFFER,xt);try{let Ut=v.textures[dt],qt=Ut.format,wt=Ut.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+dt);let Ht=ec(Ut);if(Ht.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-V&&X>=0&&X<=v.height-W&&D.readPixels(P,X,V,W,rt.convert(qt),rt.convert(wt),ut)}finally{at.bindFramebuffer(D.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(v,P,X,V,W,ut,Mt,dt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ct.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(P>=0&&P<=v.width-V&&X>=0&&X<=v.height-W){let Rt=at.getBoundFramebuffer(D.READ_FRAMEBUFFER);at.bindFramebuffer(D.READ_FRAMEBUFFER,xt);let Ut=v.textures[dt],qt=Ut.format,wt=Ut.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+dt);let Ht=ec(Ut);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,pe),D.bufferData(D.PIXEL_PACK_BUFFER,ut.byteLength,D.STREAM_READ),D.readPixels(P,X,V,W,rt.convert(qt),rt.convert(wt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(D.READ_FRAMEBUFFER,Rt);let oe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ph(D,oe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,pe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ut),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(pe),D.deleteSync(oe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,X=0){let V=Math.pow(2,-X),W=Math.floor(v.image.width*V),ut=Math.floor(v.image.height*V),Mt=P!==null?P.x:0,dt=P!==null?P.y:0;Bt.setTexture2D(v,0),at.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Mt,dt,W,ut),at.unbindTexture()},this.copyTextureToTexture=function(v,P,X=null,V=null,W=0,ut=0){let Mt,dt,xt,Rt,Ut,qt,wt,Ht,pe,oe=v.isCompressedTexture?v.mipmaps[ut]:v.image;if(X!==null)Mt=X.max.x-X.min.x,dt=X.max.y-X.min.y,xt=X.isBox3?X.max.z-X.min.z:1,Rt=X.min.x,Ut=X.min.y,qt=X.isBox3?X.min.z:0;else{let $t=Math.pow(2,-W);Mt=Math.floor(v.width*$t),dt=Math.floor(v.height*$t),v.isDataArrayTexture?xt=oe.depth:v.isData3DTexture?xt=Math.floor(oe.depth*$t):xt=1,Rt=0,Ut=0,qt=0}V!==null?(wt=V.x,Ht=V.y,pe=V.z):(wt=0,Ht=0,pe=0);let ee=rt.convert(P.format),Re=rt.convert(P.type),St;P.isData3DTexture?(Bt.setTexture3D(P,0),St=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Bt.setTexture2DArray(P,0),St=D.TEXTURE_2D_ARRAY):(Bt.setTexture2D(P,0),St=D.TEXTURE_2D),at.activeTexture(D.TEXTURE0),at.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),at.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),at.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let Be=at.getParameter(D.UNPACK_ROW_LENGTH),Jt=at.getParameter(D.UNPACK_IMAGE_HEIGHT),si=at.getParameter(D.UNPACK_SKIP_PIXELS),Ce=at.getParameter(D.UNPACK_SKIP_ROWS),$s=at.getParameter(D.UNPACK_SKIP_IMAGES);at.pixelStorei(D.UNPACK_ROW_LENGTH,oe.width),at.pixelStorei(D.UNPACK_IMAGE_HEIGHT,oe.height),at.pixelStorei(D.UNPACK_SKIP_PIXELS,Rt),at.pixelStorei(D.UNPACK_SKIP_ROWS,Ut),at.pixelStorei(D.UNPACK_SKIP_IMAGES,qt);let Hn=v.isDataArrayTexture||v.isData3DTexture,ri=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let $t=Ct.get(v),Te=Ct.get(P),an=Ct.get($t.__renderTarget),ce=Ct.get(Te.__renderTarget);at.bindFramebuffer(D.READ_FRAMEBUFFER,an.__webglFramebuffer),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ve=0;ve<xt;ve++)Hn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(v).__webglTexture,W,qt+ve),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(P).__webglTexture,ut,pe+ve)),D.blitFramebuffer(Rt,Ut,Rt+Mt,Ut+dt,wt,Ht,wt+Mt,Ht+dt,D.DEPTH_BUFFER_BIT,D.NEAREST);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||v.isRenderTargetTexture||Ct.has(v)){let $t=Ct.get(v),Te=Ct.get(P);at.bindFramebuffer(D.READ_FRAMEBUFFER,L),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,z);for(let an=0;an<xt;an++)Hn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.__webglTexture,W,qt+an):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$t.__webglTexture,W),ri?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Te.__webglTexture,ut,pe+an):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Te.__webglTexture,ut),W!==0?D.blitFramebuffer(Rt,Ut,Rt+Mt,Ut+dt,wt,Ht,wt+Mt,Ht+dt,D.COLOR_BUFFER_BIT,D.NEAREST):ri?D.copyTexSubImage3D(St,ut,wt,Ht,pe+an,Rt,Ut,Mt,dt):D.copyTexSubImage2D(St,ut,wt,Ht,Rt,Ut,Mt,dt);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ri?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(St,ut,wt,Ht,pe,Mt,dt,xt,ee,Re,oe.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(St,ut,wt,Ht,pe,oe.width,oe.height,xt,ee,oe.data):D.texSubImage3D(St,ut,wt,Ht,pe,Mt,dt,xt,ee,Re,oe):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ut,wt,Ht,Mt,dt,ee,Re,oe.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ut,wt,Ht,oe.width,oe.height,ee,oe.data):D.texSubImage2D(D.TEXTURE_2D,ut,wt,Ht,Mt,dt,ee,Re,oe);at.pixelStorei(D.UNPACK_ROW_LENGTH,Be),at.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Jt),at.pixelStorei(D.UNPACK_SKIP_PIXELS,si),at.pixelStorei(D.UNPACK_SKIP_ROWS,Ce),at.pixelStorei(D.UNPACK_SKIP_IMAGES,$s),ut===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(St),at.unbindTexture()},this.initRenderTarget=function(v){Ct.get(v).__webglFramebuffer===void 0&&Bt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Bt.setTextureCube(v,0):v.isData3DTexture?Bt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Bt.setTexture2DArray(v,0):Bt.setTexture2D(v,0),at.unbindTexture()},this.resetState=function(){Z=0,N=0,O=null,at.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Ys=new H;function sn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ys.copy(t),Ys[n]=0,Ys.normalize();let c=.5*a/(a+o),u=1-Ys.angleTo(i)/l;return Math.sign(Ys[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Ki=class i extends Ye{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new H,c=new H,u=new H(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,m=this.attributes.uv.array,_=d.length/6,y=new H,g=.5/a;for(let p=0,M=0;p<d.length;p+=3,M+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*r,d[p+1]=u.y*Math.sign(l.y)+c.y*r,d[p+2]=u.z*Math.sign(l.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/_)){case 0:y.set(1,0,0),m[M+0]=sn(y,c,"z","y",r,n),m[M+1]=1-sn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),m[M+0]=1-sn(y,c,"z","y",r,n),m[M+1]=1-sn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),m[M+0]=1-sn(y,c,"x","z",r,t),m[M+1]=sn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),m[M+0]=1-sn(y,c,"x","z",r,t),m[M+1]=1-sn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),m[M+0]=1-sn(y,c,"x","y",r,t),m[M+1]=1-sn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),m[M+0]=sn(y,c,"x","y",r,t),m[M+1]=1-sn(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var $a=class extends ui{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ye;t.deleteAttribute("uv");let e=new Jn({side:Ee}),n=new Jn,s=new pi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ue(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new di(t,n,6),o=new ye;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ue(t,Qi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ue(t,Qi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new ue(t,Qi(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new ue(t,Qi(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new ue(t,Qi(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let m=new ue(t,Qi(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Qi(i){return new fi({color:0,emissive:16777215,emissiveIntensity:i})}var Ja=class{constructor(i,t=5.5){this.omega=t,this.v=0,this.x=i,this.target=i}step(i){let t=this.omega,e=t*t*(this.target-this.x)-2*t*this.v;return this.v+=e*i,this.x+=this.v*i,this.x}snap(){this.x=this.target,this.v=0}};function Qh(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function yi(i){let t=Math.floor(i),e=i-t,n=e*e*(3-2*e);return Qh(t)*(1-n)+Qh(t+1)*n}var cu=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function lg(i,t){let e=cu(.38,.55,yi(i*.55+t*13.1)),n=Math.abs(Math.sin(i*Math.PI*(4.2+yi(i*.8+t)*1.6))),s=.55+.45*yi(i*3.1+t*7.7);return e*(.25+.75*n**1.6)*s}function cg(i,t){return cu(.3,.6,yi(i*.7+t*5.3))*(.2+.5*yi(i*5.3+t*3.7)+.3*yi(i*11.1+t))}function Ul(i,t,e,n=18,s=5){let r=t>i?n:s;return i+(t-i)*(1-Math.exp(-r*e))}var Vn=8,Gl=32,Nl=i=>Math.min(1,Math.max(0,i)),hu=class{constructor(i,t=!1){this.analyser=i,this.mic=t,this.lastRead=-1,this.peak=.05,this.db=-20,this.floorDb=-20,this.peakDb=-30,this.features={level:0,bands:new Float32Array(Vn)},i.fftSize=1024,i.smoothingTimeConstant=.6;let e=i.context.sampleRate/2,n=i.frequencyBinCount,s=r=>80*Math.pow(8e3/80,r/Vn);this.bins=Array.from({length:Vn},(r,a)=>{let o=Math.max(1,Math.floor(s(a)/e*n)),l=Math.max(o+1,Math.ceil(s(a+1)/e*n));return[o,Math.min(l,n)]}),this.freq=new Uint8Array(n),this.time=new Float32Array(i.fftSize)}read(i){let t=this.features;if(i===this.lastRead)return t;let e=this.lastRead<0?1/60:Math.min((i-this.lastRead)/1e3,.1);this.lastRead=i;let n=this.analyser;n.getFloatTimeDomainData(this.time);let s=0;for(let a=0;a<this.time.length;a++)s+=this.time[a]*this.time[a];let r=Math.sqrt(s/this.time.length);this.mic?t.level=this.micLevel(r,e):(this.peak=Math.max(r,this.peak*.998,.06),t.level=Nl((r-.01)/(this.peak-.01))**1.2),n.getByteFrequencyData(this.freq);for(let a=0;a<Vn;a++){let[o,l]=this.bins[a],c=0;for(let d=o;d<l;d++)c+=this.freq[d];let u=Nl(c/(l-o)/255*(1+a*.22))*Math.min(1,t.level*1.4);t.bands[a]+=(u-t.bands[a])*.5}return t}micLevel(i,t){let e=20*Math.log10(Math.max(i,1e-5));this.db+=(e-this.db)*(1-Math.exp(-t*30)),this.floorDb=Math.max(-65,this.db<this.floorDb?this.db:this.floorDb+t*.4);let n=this.floorDb+6;this.peakDb=Math.max(e,this.peakDb-t*2);let s=Math.min(30,Math.max(24,this.peakDb-n));return Nl((e-n)/s)}reset(){this.features.level=0,this.features.bands.fill(0)}},hg=class{constructor(){this.ctx=null,this.stream=null,this.analysis=null,this.status="off",this.listeners=new Set,this.idle={level:0,bands:new Float32Array(Vn)},this.subscribe=i=>(this.listeners.add(i),()=>this.listeners.delete(i)),this.getStatus=()=>this.status}get active(){return this.status==="on"}setStatus(i){this.status=i;for(let t of this.listeners)t()}async start(){if(!(this.status==="on"||this.status==="requesting")){this.setStatus("requesting");try{let i=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!0,autoGainControl:!1}}),t=new AudioContext;if(t.state==="suspended"){let n=()=>{t.resume()};for(let s of["pointerdown","keydown"])window.addEventListener(s,n,{once:!0})}let e=t.createAnalyser();t.createMediaStreamSource(i).connect(e),this.ctx=t,this.stream=i,this.analysis=new hu(e,!0),this.setStatus("on")}catch(i){this.cleanup(),this.setStatus(i?.name==="NotAllowedError"?"denied":"error")}}}stop(){this.cleanup(),this.setStatus("off")}cleanup(){this.stream?.getTracks().forEach(i=>i.stop()),this.ctx?.close().catch(()=>{}),this.stream=null,this.ctx=null,this.analysis=null}read(i){return this.analysis?.read(i)??this.idle}},Vl=new hg,Fl=null,jh=new WeakMap;function ug(i){let t=jh.get(i);if(t)return t;try{let e;if(i instanceof MediaStream||i instanceof HTMLMediaElement){Fl??(Fl=new AudioContext);let s=Fl;if(e=s.createAnalyser(),i instanceof MediaStream)s.createMediaStreamSource(i).connect(e);else{let r=s.createMediaElementSource(i);r.connect(e),r.connect(s.destination),i.addEventListener("play",()=>{s.resume().catch(()=>{})})}s.state==="suspended"&&s.resume().catch(()=>{})}else e=i.context.createAnalyser(),i.connect(e);let n=new hu(e);return jh.set(i,n),n}catch{return null}}function dg(i,t,e,n){for(let s=0;s<Vn;s++){let r=1-s*.07,a=e*r*(.35+.65*yi(i*(4+s*.9)+s*3.1+t*7));n[s]+=(a-n[s])*.35}}function fg(i,t,e,n){for(let s=0;s<Gl;s++){let r=s/(Gl-1)*2-1,a=0;for(let c=0;c<Vn;c++){let u=.8+c*.5,d=e*(.25+c*.05)*(c%2?1:-1),h=Math.sin(e*(3.1+c*1.3)+c*2.7);a+=i[c]*Math.sin(r*u*Math.PI+c*1.9+d)*h/(1+c*.3)}let o=1-r*r,l=Math.max(-1,Math.min(1,a*.7*o*(.35+t)));n[s]+=(l-n[s])*.2}}var to=5;function pg({l:i,c:t,h:e}){let n=e*Math.PI/180;return[i,t*Math.cos(n),t*Math.sin(n)]}function mg(i,t=new Float32Array(to*3)){let e=Math.max(1,Math.min(to,i.length));for(let n=0;n<to;n++){let s=pg(i[n%e]);t[n*3]=s[0],t[n*3+1]=s[1],t[n*3+2]=s[2]}return{data:t,count:e}}function Ol({l:i,c:t,h:e},n=1){let s=n<1?` / ${Ka(n,3)}`:"";return`oklch(${Ka(i,3)} ${Ka(t,3)} ${Ka(e,1)}${s})`}function Ka(i,t){let e=10**t;return Math.round(i*e)/e}var tu={idle:{speed:.55,warp:.85,swirl:0,scale:1,bright:0,voice:0,ambient:0,breathe:1,orbit:1},listening:{speed:1,warp:1,swirl:0,scale:1.025,bright:.035,voice:0,ambient:1,breathe:.3,orbit:.12},thinking:{speed:1.9,warp:1.35,swirl:.25,scale:.955,bright:.015,voice:0,ambient:0,breathe:0,orbit:1},speaking:{speed:1,warp:1,swirl:0,scale:1.025,bright:.035,voice:1,ambient:0,breathe:.3,orbit:.12}},uu=["listening","thinking","speaking"],du={listening:[{id:"inflow",label:"Inflow"},{id:"wobble",label:"Wobble"},{id:"lean",label:"Lean"}],thinking:[{id:"orbit",label:"Orbit swirl"},{id:"sparkle",label:"Synapse sparkle"},{id:"hue",label:"Hue cycle"},{id:"churn",label:"Churn"},{id:"deepen",label:"Deepening"}],speaking:[{id:"waveform",label:"Waveform"},{id:"eq",label:"Radial EQ"},{id:"bloom",label:"Bloom"}]},eo={listening:"inflow",thinking:"churn",speaking:"bloom"},ji=uu.flatMap(i=>du[i].map(t=>t.id)),gg=Object.fromEntries(ji.map((i,t)=>[i,t])),_g=Object.fromEntries(uu.flatMap(i=>du[i].map(t=>[t.id,i]))),xg={orbit:{swirl:1.4},sparkle:{swirl:.1,speed:1.4},hue:{swirl:.05,speed:1.3},churn:{swirl:.3,speed:2.4,warp:1.6,scale:.93},deepen:{swirl:.12,speed:1.6,warp:1.3,scale:.96}};function eu(i,t){return i==="idle"?tu.idle:{...tu[i],...xg[t[i]]}}function nu(i,t,e=eo){let n=eu("idle",e),s=eu(i,e),r={};for(let a in n){let o=a;r[o]=n[o]+(s[o]-n[o])*t}return r}var io={speed:.9,flow:.65,direction:90,drift:.35,turbulence:.4,intensity:1,grain:.1,softness:.4,dispersion:.5,rim:.15,rimSoftness:.1,whiteSpread:.1,toneMap:.15,vignette:.08,reactivity:1.25},iu={speed:2.48,flow:.36,direction:128,drift:.37,turbulence:.55},vg={listening:iu,speaking:iu},yg={waveform:{flow:.13,turbulence:.03,reactiveRim:!0}};var Qa=Object.keys(io),su=i=>gg[i],Mg=.86,ja=["speed","warp","swirl","scale","bright","voice","ambient","breathe","orbit"],Sg=class{constructor(i,t){this.state="idle",this.params=io,this.variantParams={},this.stateParams={},this.eff={...io},this.effSprings={},this.noise="simplex",this.field="noise",this.programKey="",this.motion=eo,this.audio="mic",this.voiceSource=null,this.voiceAnalysis=null,this.reactiveRim=!1,this.transitionSpeed=1,this.palette=new Float32Array(to*3),this.paletteCount=1,this.visible=!1,this.cssSize=0,this.px=0,this.slotX=0,this.slotY=0,this.dirty=!0,this.acc=0,this.springs={},this.clock=0,this.phase=0,this.flow=[0,0],this.orbitPhase=0,this.rot=0,this.lvl=0,this.warpLvl=0,this.talk=0,this.thinkTime=0,this.deep=0,this.fxSprings=ji.map(()=>new Ja(0,6)),this.fx=new Float32Array(ji.length),this.bands=new Float32Array(Vn),this.wave=new Float32Array(Gl),this.hue=0,this.detail=1,this.rimSpring=new Ja(0,6),this.rimReact=0,this.u={scale:1,warp:.5,swirl:0,bright:0,radius:.92},this.canvas=i,this.ctx=i.getContext("2d",{alpha:!0}),this.seed=t.seed??Math.random()*10,this.clock=this.seed*3.7,this.phase=this.seed*5.3,this.orbitPhase=this.phase;let e={...eo,...t.motion},n={...t.params,...au(ru(t.state,e,t.stateParams,t.variantParams))},s=nu(t.state,n.intensity,e);for(let r of ja)this.springs[r]=new Ja(s[r]);for(let r of Qa)this.effSprings[r]=new Ja(n[r],7);this.set(t);for(let r of Qa)this.effSprings[r].snap(),this.eff[r]=this.effSprings[r].x;this.fxSprings.forEach(r=>r.snap()),this.rimSpring.snap()}get clockTime(){return this.clock%3600}set(i){this.state=i.state,this.params=i.params,this.variantParams=i.variantParams??{},this.stateParams=i.stateParams??{},this.noise=i.noise??"simplex",this.field=i.field??"noise",this.programKey=`${this.noise}:${this.field}`,this.motion={...eo,...i.motion},this.audio=i.audio??"mic";let t=i.voice??null;t!==this.voiceSource&&(this.voiceSource=t,this.voiceAnalysis=t?ug(t):null);let e=ru(i.state,this.motion,this.stateParams,this.variantParams);this.reactiveRim=e?.reactiveRim??i.reactiveRim??!1;let n={...i.params,...au(e)};for(let a of Qa)this.effSprings[a].target=n[a];this.level=i.level,this.fps=i.fps,this.transitionSpeed=Math.max(.05,i.transitionSpeed??1),i.seed!==void 0&&(this.seed=i.seed),this.paletteCount=mg(i.palette,this.palette).count;let s=nu(i.state,n.intensity,this.motion);for(let a of ja)this.springs[a].target=s[a];ji.forEach((a,o)=>{let l=_g[a];this.fxSprings[o].target=this.state===l&&this.motion[l]===a?1:0});let r=this.state==="listening"||this.state==="speaking";this.rimSpring.target=this.reactiveRim&&r?1:0,this.dirty=!0}update(i,t,e){let n=this.springs,s=this.fx,r=i*this.transitionSpeed;if(t){for(let T of ja)n[T].snap();this.fxSprings.forEach((T,A)=>{T.snap(),s[A]=T.x}),this.rimSpring.snap()}else{for(let T of ja)n[T].step(r);this.fxSprings.forEach((T,A)=>s[A]=Math.max(0,T.step(r))),this.rimSpring.step(r),this.clock+=i}this.rimReact=Math.max(0,this.rimSpring.x);for(let T of Qa){let A=this.effSprings[T];t?A.snap():A.step(r),this.eff[T]=A.x}let a=this.eff,o=Math.min(1,n.voice.x+n.ambient.x),l=this.audio==="mic"&&Vl.active?Vl.read(e):null,c=this.voiceAnalysis?.read(e)??null,u;typeof this.level=="function"?u=this.level():typeof this.level=="number"?u=this.level:u=n.ambient.x*Math.min(1,(l?l.level:cg(this.clock,this.seed))*1.4)+n.voice.x*(c?c.level:lg(this.clock,this.seed));let d=a.reactivity;u=Math.max(0,Math.min(1,u*d)),this.lvl=t?0:Ul(this.lvl,u,i,10,4);let h=l&&n.ambient.x>.001,m=c&&n.voice.x>.001;if(h||m)for(let T=0;T<Vn;T++){let A=(h?l.bands[T]*n.ambient.x:0)+(m?c.bands[T]*n.voice.x:0);this.bands[T]+=(Math.min(1,A*d)-this.bands[T])*.6}else dg(this.clock,this.seed,this.lvl,this.bands);fg(this.bands,this.lvl,this.clock,this.wave),this.thinkTime=this.state==="thinking"?this.thinkTime+i:0;let _=Math.min(1,Math.max(0,(this.thinkTime-1.5)/10));if(this.deep=t?0:s[su("deepen")]*_*_*(3-2*_),!t){this.talk=Ul(this.talk,Math.min(1,this.lvl*3),i,6,1.2);let T=1-o*.8*(1-this.talk),A=i*(a.speed*n.speed.x*T*(1+this.deep*.9)+o*this.lvl*1.1);this.phase+=A;let C=a.direction*Math.PI/180;this.flow[0]+=Math.cos(C)*a.drift*A,this.flow[1]+=Math.sin(C)*a.drift*A,this.orbitPhase+=i*a.speed*n.speed.x*n.orbit.x,this.rot+=i*(n.swirl.x*1.1+this.deep*.5)*a.speed,this.hue+=i*.45*a.speed}this.detail=Math.min(1,Math.max(0,(this.cssSize-32)/64));let y=t?0:n.breathe.x*Math.sin(this.clock*1.4)*.012,g=s[su("bloom")];if(this.u.scale=n.scale.x*(1+this.lvl*.025+y+g*this.lvl*.04)*(1-this.deep*.035),this.warpLvl=Ul(this.warpLvl,this.lvl,i,1.5,.8),this.u.warp=a.flow*n.warp.x+this.warpLvl*(.06+o*.18)+this.deep*.35,this.u.swirl=n.swirl.x,this.u.bright=n.bright.x+this.deep*.03,this.u.radius=Mg,t){let T=this.dirty;return this.dirty=!1,T}let p=this.fps??(this.cssSize<48?30:60);this.acc+=i;let M=1/p;return this.acc+.002<M&&!this.dirty?!1:(this.acc=this.acc>=M*2?0:Math.max(0,this.acc-M),this.dirty=!1,!0)}};function ru(i,t,e,n){let s=i==="idle"?void 0:n?.[t[i]],r=e?.[i];return r||s?{...r,...s}:void 0}function au(i){if(!i)return{};let{reactiveRim:t,...e}=i;return e}var bg=["uColors","uCount","uTime","uRot","uWarp","uTurb","uSwirl","uScale","uBright","uLevel","uGrain","uSoft","uRim","uRimSoft","uWhite","uVignette","uDispersion","uDir","uFlow","uDrift","uSeed","uRadius","uPx","uFx","uBands","uWave","uRimReact","uHue","uDetail","uClock","uOrbit","uDeep","uToneMap"],wg=new Set(["uColors","uFx","uBands","uWave"]);function ou(i,t,e){let n=i.createShader(t);if(i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS)&&!i.isContextLost()){let s=i.getShaderInfoLog(n);throw i.deleteShader(n),new Error(`[orb] shader compile failed:
${s}`)}return n}function Tg(i,t,e){let n=ou(i,i.VERTEX_SHADER,t),s=ou(i,i.FRAGMENT_SHADER,e),r=i.createProgram();if(i.attachShader(r,n),i.attachShader(r,s),i.linkProgram(r),i.deleteShader(n),i.deleteShader(s),!i.getProgramParameter(r,i.LINK_STATUS)&&!i.isContextLost())throw new Error(`[orb] program link failed:
${i.getProgramInfoLog(r)}`);let a={};for(let o of bg)a[o]=i.getUniformLocation(r,wg.has(o)?`${o}[0]`:o);return{program:r,loc:a}}var Ag=ji.map((i,t)=>`#define FX_${i.toUpperCase()} ${t}`).join(`
`),Eg=`#version 300 es
out vec2 vPos;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vPos = p * 2.0 - 1.0;
  gl_Position = vec4(vPos, 0.0, 1.0);
}`,Rg=`
precision highp float;

in vec2 vPos;
out vec4 outColor;

uniform vec3 uColors[5];
uniform int uCount;
uniform float uTime;
uniform float uRot;
uniform float uWarp;
uniform float uTurb;
uniform float uSwirl;
uniform float uScale;
uniform float uBright;
uniform float uLevel;
uniform float uGrain;
uniform float uSoft;
uniform float uRim;
uniform float uRimSoft;
uniform float uWhite;
uniform float uVignette;
uniform float uDispersion;
uniform vec2  uDir;
uniform vec2  uFlow;
uniform float uDrift;
uniform float uSeed;
uniform float uRadius;
uniform float uPx;

uniform float uFx[${ji.length}];
uniform float uBands[8];
uniform float uWave[32];
uniform float uRimReact;
uniform float uHue;
uniform float uDetail;
uniform float uClock;
uniform float uOrbit;
uniform float uDeep;
uniform float uToneMap;

${Ag}

const float TAU = 6.28318530718;

vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0)) +
    i.y + vec4(0.0, i1.y, i2.y, 1.0)) +
    i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 hash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return -1.0 + 2.0 * fract((p.xxy + p.yxx) * p.zyx);
}
float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float perlin(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n000 = dot(hash33(i), f);
  float n100 = dot(hash33(i + vec3(1, 0, 0)), f - vec3(1, 0, 0));
  float n010 = dot(hash33(i + vec3(0, 1, 0)), f - vec3(0, 1, 0));
  float n110 = dot(hash33(i + vec3(1, 1, 0)), f - vec3(1, 1, 0));
  float n001 = dot(hash33(i + vec3(0, 0, 1)), f - vec3(0, 0, 1));
  float n101 = dot(hash33(i + vec3(1, 0, 1)), f - vec3(1, 0, 1));
  float n011 = dot(hash33(i + vec3(0, 1, 1)), f - vec3(0, 1, 1));
  float n111 = dot(hash33(i + vec3(1, 1, 1)), f - vec3(1, 1, 1));
  return 1.6 * mix(
    mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
    mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z);
}

float valueNoise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float v = mix(
    mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), u.x),
        mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), u.x), u.y),
    mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), u.x),
        mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), u.x), u.y), u.z);
  return v * 2.0 - 1.0;
}

float worley(vec3 p) {
  vec2 i = floor(p.xy), f = fract(p.xy);
  float d = 8.0;
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec3 h = hash33(vec3(i + g, 7.0));
    vec2 o = 0.5 + 0.45 * sin(p.z * 1.6 + TAU * h.xy);
    vec2 r = g + o - f;
    d = min(d, dot(r, r));
  }
  return sqrt(d) * 2.2 - 1.0;
}

float noise3(vec3 p) {
#if defined(NOISE_PERLIN)
  return perlin(p);
#elif defined(NOISE_VALUE)
  return valueNoise(p);
#elif defined(NOISE_WORLEY)
  return worley(p);
#else
  return snoise(p);
#endif
}

vec2 warpField(vec2 q, float f, float t, vec2 flow) {
#if defined(FIELD_RIPPLE) || defined(FIELD_SPIRAL)
  q += uDir * uDrift * 0.9;
#else
  q -= flow * 1.3;
#endif
#if defined(FIELD_SINE)
  vec2 w1 = vec2(sin(q.y * f * 4.2 + t * 1.3), sin(q.x * f * 4.2 - t * 1.1));
  vec2 q2 = q + w1 * uWarp * 0.5;
  vec2 w2 = vec2(sin((q2.x + q2.y) * f * 5.3 + t * 1.7), cos((q2.x - q2.y) * f * 4.7 - t * 1.5));
  return w1 * 0.62 + w2 * 0.28;
#elif defined(FIELD_RIPPLE)
  float r = length(q) + 1e-4;
  vec2 d = q / r;
  float c = smoothstep(0.0, 0.35, r);
  return c * (d * (sin(r * f * 7.0 - t * 2.2) * 0.38 + sin(r * f * 13.0 - t * 3.1) * 0.12)
       + vec2(-d.y, d.x) * sin(t * 0.7) * 0.1);
#elif defined(FIELD_SPIRAL)
  float r = length(q) + 1e-4;
  float a = atan(q.y, q.x);
  vec2 d = q / r;
  float c = smoothstep(0.0, 0.35, r);
  return c * (vec2(-d.y, d.x) * sin(r * f * 6.0 - t * 1.8 + a * 2.0) * 0.5 + d * sin(a * 3.0 + t) * 0.12);
#else
  vec2 w1 = vec2(noise3(vec3(q * f, t)), noise3(vec3(q * f + 7.31, t + 3.17)));
  vec2 q2 = q + w1 * uWarp * 0.55;
  vec2 w2 = vec2(noise3(vec3(q2 * f * 1.9 + 1.7, t * 1.4)), noise3(vec3(q2 * f * 1.9 - 4.1, t * 1.4 + 9.2)));
  return w1 * 0.55 + w2 * 0.22;
#endif
}

mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

vec3 oklabToLinear(vec3 c) {
  float l_ = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m_ = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s_ = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  float l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
  return vec3(
     4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s);
}
vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(12.92 * c, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
vec3 oklabToSrgb(vec3 c) { return linearToSrgb(oklabToLinear(c)); }

vec2 pixelCoord() { return floor((vPos * 0.5 + 0.5) * uPx); }

float bandAt(vec2 p) {
  float x = abs(atan(p.x, -p.y)) / 3.14159265 * 7.0;
  int i0 = int(floor(x));
  int i1 = min(i0 + 1, 7);
  return mix(uBands[i0], uBands[i1], smoothstep(0.0, 1.0, fract(x)));
}

float waveAt(float x) {
  float t = clamp(x * 0.5 + 0.5, 0.0, 1.0) * 31.0;
  int i0 = int(floor(t));
  int i1 = min(i0 + 1, 31);
  return mix(uWave[i0], uWave[i1], smoothstep(0.0, 1.0, fract(t)));
}

vec2 fxShape(vec2 p) {
  float wob = uFx[FX_WOBBLE];
  float eq = uFx[FX_EQ];
  if (wob + eq < 0.001) return p;
  float ang = atan(p.y, p.x);
  float b = bandAt(p);
  float d = 0.0;
  if (wob > 0.001) {
    float n = sin(ang * 3.0 + uClock * 1.3) * 0.6 + sin(ang * 5.0 - uClock * 1.9) * 0.4;
    d += wob * (0.012 + uLevel * 0.035) * (n + b * 1.2);
  }
  if (eq > 0.001) d += eq * b * mix(0.035, 0.065, uDetail);
  return p / (1.0 + d);
}

vec2 fxWarp(vec2 q) {
  vec2 w = vec2(0.0);
  float r = length(q) + 1e-4;
  vec2 d = q / r;
  float c = smoothstep(0.0, 0.3, r);
  float inflow = uFx[FX_INFLOW];
  if (inflow > 0.001) w += d * c * sin(r * 9.0 + uClock * 4.4) * inflow * (0.012 + uLevel * 0.26);
  float bloom = uFx[FX_BLOOM];
  if (bloom > 0.001) w += d * c * sin(r * 9.0 - uClock * 4.4) * bloom * (0.012 + uLevel * 0.26);
  float lean = uFx[FX_LEAN];
  if (lean > 0.001) w += vec2(0.0, 0.24) * lean * (0.4 + uLevel);
  return w;
}

float fxGlow(vec2 q) {
  float g = 0.0;
  float sparkle = uFx[FX_SPARKLE] + uDeep * 0.7;
  if (sparkle > 0.001) {
    float n = snoise(vec3(q * 7.0, uClock * 0.7 + uSeed));
    float m = snoise(vec3(q * 2.2 + 11.0, uClock * 0.35));
    g += smoothstep(0.64, 0.92, n) * smoothstep(-0.1, 0.45, m) * sparkle * 1.4;
  }
  return g;
}

vec3 fxColor(vec3 lab) {
  float hue = uFx[FX_HUE];
  if (hue > 0.001) lab.yz = mix(lab.yz, rot2(uHue) * lab.yz, hue);
  return lab;
}

vec3 paletteLinear(float u) {
  float x = clamp(u, 0.0, 1.0) * float(uCount - 1);
  int i0 = int(floor(x));
  int i1 = min(i0 + 1, uCount - 1);
  return mix(uColors[i0], uColors[i1], smoothstep(0.0, 1.0, fract(x)));
}

vec3 rimPass(vec3 lin, float r, float aa, vec2 p) {
  float e = max(1.0 - r, 0.0);
  float extra = 0.0;
  if (uRimReact > 0.001) extra += uRimReact * (0.2 + uLevel * 0.45 + bandAt(p) * 0.35);
  float eq = uFx[FX_EQ];
  if (eq > 0.001) extra += eq * bandAt(p) * 1.1;
  float v = pow(smoothstep(0.2, 1.0, r), 2.0) * uVignette;
  lin *= 1.0 - v * 0.75;
  float ws = exp(-e / mix(0.015, 0.5, uWhite)) * uWhite;
  lin = mix(lin, vec3(1.0), clamp(ws * 0.92, 0.0, 1.0));
  float line = exp(-e / max(mix(0.004, 0.09, uRimSoft) + extra * 0.035, aa)) * (uRim + extra);
  lin = mix(lin, lin * 1.9 + 0.28, clamp(line, 0.0, 1.0));
  return lin;
}
`,Cg=`${Rg}
vec2 envSample(vec2 s, vec2 warp) {
  vec2 q = s + warp;
  float w = mix(0.1, 0.42, uSoft);
  float wave = uFx[FX_WAVEFORM];
  float by = (q.y - waveAt(clamp(q.x * 0.4, -1.0, 1.0)) * 0.55 * wave) / (w * (1.0 - 0.2 * wave));
  float band = exp(-by * by) * (1.0 + 0.2 * wave);
  float glow = exp(-length(q * vec2(0.7, 0.95)) * 1.15);
  return vec2(band * 0.95 + glow * 1.1 + min(fxGlow(q * 0.75), 1.2) * 0.8, 0.5 - q.y * 0.55);
}

vec3 toneMap(vec3 c) {
  float peak = max(max(c.r, c.g), c.b);
  const float K = 0.8;
  if (peak <= K) return c;
  float mapped = K + (1.0 - K) * (1.0 - exp(-(peak - K) / (1.0 - K)));
  vec3 t = c * (mapped / peak);
  return mix(t, vec3(mapped), smoothstep(0.9, 2.6, peak) * 0.7);
}

void main() {
  float R = uRadius * uScale;
  vec2 p = fxShape(vPos / R);
  float r2 = dot(p, p);
  float r = sqrt(r2);
  float aa = fwidth(r) * 1.25;
  if (r > 1.3) { outColor = vec4(0.0); return; }

  float inside = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
  vec3 n = vec3(p, sqrt(max(1.0 - r2, 0.0)));
  vec3 I = vec3(0.0, 0.0, -1.0);

  float spread = 0.012 + uDispersion * 0.07;
  vec3 eta = 1.0 / (1.36 + vec3(-spread, 0.0, spread));
  float lensScale = mix(1.6, 2.8, uTurb);
  vec3 TR = refract(I, n, eta.r);
  vec3 TG = refract(I, n, eta.g);
  vec3 TB = refract(I, n, eta.b);
  vec2 sR = TR.xy / max(-TR.z, 0.15) * lensScale;
  vec2 sG = TG.xy / max(-TG.z, 0.15) * lensScale;
  vec2 sB = TB.xy / max(-TB.z, 0.15) * lensScale;

  vec2 warp = warpField(sG * 0.6 + vec2(uRot * 0.3, 0.0), mix(0.7, 1.6, uTurb), uTime * 0.32, uFlow * 0.32) * uWarp * 0.7
            + fxWarp(sG * 0.6) * 0.9;
  vec2 eR = envSample(sR, warp);
  vec2 eG = envSample(sG, warp);
  vec2 eB = envSample(sB, warp);
  float boost = 1.0 + uLevel * 0.3 + uBright * 3.0;
  vec3 lightCol = oklabToLinear(fxColor(paletteLinear(eG.y)));
  vec3 light = lightCol * vec3(eR.x, eG.x, eB.x) * boost;

  vec3 avg = vec3(0.0);
  float chroma = 0.0;
  for (int i = 0; i < 5; i++) { if (i >= uCount) break; avg += uColors[i]; chroma += length(uColors[i].yz); }
  avg /= float(uCount);
  chroma /= float(uCount);
  float split = smoothstep(0.0, 0.05, chroma);
  const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
  light = mix(vec3(dot(light, LUMA)), light, split);

  vec3 core = oklabToLinear(vec3(0.085, avg.yz * 0.45));

  float rimK = min(uRim / 0.3, 1.0);
  vec3 rimTint = mix(oklabToLinear(fxColor(paletteLinear(0.2))), vec3(1.0), 0.35);
  float fres = pow(1.0 - n.z, 3.0);
  vec3 rr = r * (1.0 + vec3(1.0, 0.0, -1.0) * (0.004 + uDispersion * 0.012));
  vec3 ed = (1.0 - rr) / max(0.03, aa * 2.0);
  vec3 edge = exp(-ed * ed) * (1.0 - smoothstep(1.0 - aa, 1.0 + aa, rr));
  edge = mix(vec3(dot(edge, vec3(1.0 / 3.0))), edge, split);

  float lensFalloff = 1.0 - smoothstep(0.55, 1.0, r) * 0.65;
  vec3 col = core + light * lensFalloff * 0.9 + rimTint * (fres * 0.7 * mix(0.35, 1.0, rimK) + edge * 0.9 * rimK);
  col *= inside;
  col = rimPass(col, r, aa, p) * inside;

  float halo = r > 1.0 ? exp(-(r - 1.0) * mix(38.0, 14.0, uSoft)) * 0.45 * rimK : 0.0;
  col += rimTint * halo;
  float alpha = clamp(max(inside, halo), 0.0, 1.0);

  float g = hash12(pixelCoord() + uSeed * 97.0) - 0.5;
  col *= 1.0 + g * uGrain * 0.5;

  vec3 straight = alpha > 0.001 ? col / alpha : vec3(0.0);
  if (uToneMap > 0.001) straight = mix(straight, toneMap(straight), uToneMap);
  outColor = vec4(linearToSrgb(straight) * alpha, alpha);
}`;function Ig(i,t){return`#version 300 es
#define NOISE_${i.toUpperCase()}
#define FIELD_${t.toUpperCase()}
${Cg}`}var Pg=3e3,Bl=512,zl=2,Dg=class{constructor(){this.canvas=null,this.gl=null,this.programs=new Map,this.instances=new Set,this.io=null,this.ro=null,this.byEl=new WeakMap,this.raf=0,this.last=0,this.teardownTimer=null,this.reduced=!1,this.mql=null,this.dprCap=2,this.supported=null,this.frames=0,this.cpuAcc=0,this.statsT=0,this.listeners=new Set,this.stats={supported:!0,contexts:0,total:0,active:0,drawn:0,fps:0,frameMs:0,atlas:[0,0],dprCap:2},this.subscribe=i=>(this.listeners.add(i),()=>this.listeners.delete(i)),this.getStats=()=>this.stats,this.onReducedChange=i=>{this.reduced=i.matches;for(let t of this.instances)t.dirty=!0;this.schedule()},this.frame=i=>{this.raf=0;let t=this.last?Math.min((i-this.last)/1e3,1/20):1/60;this.last=i;let e=performance.now(),n=[],s=0;for(let a of this.instances)!a.visible||a.px===0||(s++,a.update(t,this.reduced,i)&&n.push(a));n.length&&this.draw(n);let r=performance.now()-e;if(this.frames++,this.cpuAcc+=r,this.statsT||(this.statsT=i),i-this.statsT>=500){let a=(i-this.statsT)/1e3;this.stats={supported:this.supported!==!1,contexts:this.gl&&!this.gl.isContextLost()?1:0,total:this.instances.size,active:s,drawn:n.length,fps:Math.round(this.frames/a),frameMs:this.cpuAcc/Math.max(1,this.frames),atlas:this.canvas?[this.canvas.width,this.canvas.height]:[0,0],dprCap:this.dprCap},this.frames=0,this.cpuAcc=0,this.statsT=i;for(let o of this.listeners)o()}if(s>0&&!this.reduced)this.schedule();else if(this.last=0,this.statsT=0,this.frames=0,this.cpuAcc=0,this.stats.active!==s||this.stats.fps!==0){this.stats={...this.stats,active:s,total:this.instances.size,fps:0,drawn:n.length};for(let a of this.listeners)a()}}}isSupported(){if(this.supported!==null)return this.supported;if(typeof document>"u")return!0;try{let t=document.createElement("canvas").getContext("webgl2");this.supported=!!t,t?.getExtension("WEBGL_lose_context")?.loseContext()}catch{this.supported=!1}return this.supported}register(i){this.teardownTimer&&(clearTimeout(this.teardownTimer),this.teardownTimer=null),this.ensureObservers(),this.instances.add(i),this.byEl.set(i.canvas,i),this.io.observe(i.canvas),this.ro.observe(i.canvas),this.schedule()}unregister(i){this.instances.delete(i),this.io?.unobserve(i.canvas),this.ro?.unobserve(i.canvas),this.instances.size===0&&(this.teardownTimer=setTimeout(()=>this.teardown(),Pg))}invalidate(i){i.dirty=!0,this.schedule()}setDprCap(i){this.dprCap=i;for(let t of this.instances)this.measure(t,t.cssSize);this.schedule()}getDprCap(){return this.dprCap}ensureObservers(){this.io||(this.io=new IntersectionObserver(i=>{for(let t of i){let e=this.byEl.get(t.target);e&&(e.visible=t.isIntersecting,e.visible&&(e.dirty=!0))}this.schedule()},{rootMargin:"48px"}),this.ro=new ResizeObserver(i=>{for(let t of i){let e=this.byEl.get(t.target);e&&this.measure(e,t.contentRect.width)}this.schedule()}),this.mql=window.matchMedia("(prefers-reduced-motion: reduce)"),this.reduced=this.mql.matches,this.mql.addEventListener("change",this.onReducedChange))}measure(i,t){i.cssSize=t;let e=Math.min(window.devicePixelRatio||1,this.dprCap,t<48?1.5:1/0),n=Math.max(1,Math.round(t*e));n!==i.px&&(i.px=n,i.canvas.width=n,i.canvas.height=n,i.dirty=!0)}initGl(){if(this.gl&&!this.gl.isContextLost())return this.gl;this.canvas||(this.canvas=document.createElement("canvas"),this.canvas.width=Bl,this.canvas.height=Bl,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.programs.clear()}),this.canvas.addEventListener("webglcontextrestored",()=>{this.setupGl();for(let t of this.instances)t.dirty=!0;this.schedule()}));let i=this.canvas.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"low-power"});return i?(this.gl=i,this.setupGl(),i):(this.supported=!1,null)}setupGl(){let i=this.gl;i.bindVertexArray(i.createVertexArray()),i.disable(i.BLEND),i.disable(i.DEPTH_TEST)}program(i){let t=this.programs.get(i.programKey);if(t!==void 0)return t;let e=null;try{e=Tg(this.gl,Eg,Ig(i.noise,i.field))}catch(n){console.error(n)}return this.programs.set(i.programKey,e),e}schedule(){!this.raf&&typeof window<"u"&&(this.raf=requestAnimationFrame(this.frame))}draw(i){let t=this.initGl();if(!t)return;i.sort((d,h)=>h.px-d.px||(d.programKey<h.programKey?-1:1));let e=Math.max(Bl,i[0].px+zl),n=0,s=0,r=0;for(let d of i)n+d.px>e&&(n=0,s+=r+zl,r=0),d.slotX=n,d.slotY=s,n+=d.px+zl,r=Math.max(r,d.px);let a=s+r,o=this.canvas;(o.width<e||o.height<a)&&(o.width=Math.max(o.width,Math.ceil(e/256)*256),o.height=Math.max(o.height,Math.ceil(a/256)*256));let l=o.height,c=null,u=null;for(let d of i){if(d.programKey!==c&&(c=d.programKey,u=this.program(d),u&&t.useProgram(u.program)),!u)continue;let h=u.loc,m=d.eff,_=d.u;t.viewport(d.slotX,l-d.slotY-d.px,d.px,d.px),t.uniform3fv(h.uColors,d.palette),t.uniform1i(h.uCount,d.paletteCount),t.uniform1f(h.uTime,d.phase),t.uniform1f(h.uRot,d.rot),t.uniform1f(h.uWarp,_.warp),t.uniform1f(h.uTurb,m.turbulence),t.uniform1f(h.uSwirl,_.swirl),t.uniform1f(h.uScale,_.scale),t.uniform1f(h.uBright,_.bright),t.uniform1f(h.uLevel,d.lvl),t.uniform1f(h.uGrain,m.grain),t.uniform1f(h.uSoft,m.softness),t.uniform1f(h.uRim,m.rim),t.uniform1f(h.uRimSoft,m.rimSoftness),t.uniform1f(h.uWhite,m.whiteSpread),t.uniform1f(h.uVignette,m.vignette),t.uniform1f(h.uDispersion,m.dispersion);let y=m.direction*Math.PI/180;t.uniform2f(h.uDir,Math.cos(y),Math.sin(y)),t.uniform1f(h.uDrift,m.drift),t.uniform2f(h.uFlow,d.flow[0],d.flow[1]),t.uniform1f(h.uSeed,d.seed),t.uniform1f(h.uRadius,_.radius),t.uniform1f(h.uPx,d.px),t.uniform1fv(h.uFx,d.fx),t.uniform1fv(h.uBands,d.bands),t.uniform1fv(h.uWave,d.wave),t.uniform1f(h.uRimReact,d.rimReact),t.uniform1f(h.uHue,d.hue),t.uniform1f(h.uDetail,d.detail),t.uniform1f(h.uClock,d.clockTime),t.uniform1f(h.uOrbit,d.orbitPhase),t.uniform1f(h.uDeep,d.deep),t.uniform1f(h.uToneMap,m.toneMap),t.drawArrays(t.TRIANGLES,0,3)}for(let d of i){let h=d.ctx;h&&(h.clearRect(0,0,d.px,d.px),h.drawImage(o,d.slotX,d.slotY,d.px,d.px,0,0,d.px,d.px))}}teardown(){if(this.teardownTimer=null,!this.instances.size){this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this.gl?.getExtension("WEBGL_lose_context")?.loseContext(),this.gl=null,this.canvas=null,this.programs.clear(),this.stats={...this.stats,contexts:0,total:0,active:0,drawn:0,fps:0,atlas:[0,0]};for(let i of this.listeners)i()}}},no=new Dg,fu=no,te=(i,t,e)=>({l:i,c:t,h:e}),lu=[{id:"sky",name:"Sky",stops:[te(.62,.18,259),te(.77,.12,244),te(.96,.02,250),te(.69,.15,252)]},{id:"dusk",name:"Dusk",stops:[te(.8,.11,290),te(.82,.1,352),te(.72,.085,248),te(.91,.045,60)]},{id:"lilac",name:"Lilac",stops:[te(.78,.1,302),te(.7,.13,282),te(.93,.035,312),te(.83,.08,252)]},{id:"mint",name:"Mint",stops:[te(.88,.08,168),te(.78,.1,192),te(.96,.03,150),te(.7,.1,212)]},{id:"mono",name:"Mono",stops:[te(.28,0,0),te(.62,0,0),te(.93,0,0),te(.76,0,0)]},{id:"violet-glass",name:"Violet Glass",stops:[te(.72,.19,352),te(.6,.2,300),te(.9,.06,262),te(.62,.16,282)]},{id:"swiss-red",name:"Swiss Red",stops:[te(.6,.22,30),te(.7,.19,44),te(.94,.03,62),te(.78,.14,56)]}],Lg=lu.find(i=>i.id==="sky")??lu[0];function kl(i){return{state:i.state??"idle",palette:i.palette??Lg.stops,params:{...io,...i.params},noise:i.noise,field:i.field,motion:i.motion,audio:i.audio,voice:i.voice,reactiveRim:i.reactiveRim,variantParams:i.variantParams??yg,stateParams:i.stateParams??vg,level:i.level,fps:i.fps,seed:i.seed,transitionSpeed:i.transitionSpeed}}function Ug(i){let[t,e=t]=i;return{borderRadius:"50%",scale:"0.86",background:`radial-gradient(circle at 50% 30%, ${Ol(t,.9)}, transparent 55%), radial-gradient(circle at 50% 85%, ${Ol(e,.6)}, transparent 50%), oklch(0.16 0.02 260)`,boxShadow:`inset 0 0 0 1px ${Ol({...t,l:Math.min(t.l+.15,1)},.5)}`}}function Hl(i,t={}){let e,n=!1;i instanceof HTMLCanvasElement?e=i:(e=document.createElement("canvas"),e.style.cssText="display:block;width:100%;height:100%",i.appendChild(e),n=!0),e.setAttribute("role","img");let s={...t},r=()=>e.setAttribute("aria-label",`AI assistant, ${s.state??"idle"}`);if(r(),!fu.isSupported()){let o=()=>Object.assign(e.style,Ug(kl(s).palette));return o(),{canvas:e,set(l){s={...s,...l},r(),o()},destroy(){n&&e.remove()}}}let a=new Sg(e,kl(s));return no.register(a),{canvas:e,set(o){s={...s,...o},r(),a.set(kl(s)),no.invalidate(a)},destroy(){no.unregister(a),n&&e.remove()}}}var Ng=`
float h21(vec2 p){ p = fract(p * vec2(234.34, 435.35)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
vec3 pal(float t){ t = fract(t) * 4.; vec3 a = vec3(.36,.78,1.), b = vec3(.25,.42,1.), c = vec3(.52,.28,1.), d = vec3(.85,.27,.94);
  return t < 1. ? mix(a,b,t) : t < 2. ? mix(b,c,t-1.) : t < 3. ? mix(c,d,t-2.) : mix(d,a,t-3.); }`;function pu(){let i=new Ze({depthTest:!1,depthWrite:!1,uniforms:{uBg:{value:new H},uC:{value:new zt},uAsp:{value:1},uR:{value:.5},uT:{value:0},uGlow:{value:0},uHole:{value:0},uRays:{value:0},uEdge:{value:0},uFlash:{value:0},uWave:{value:new zt}},vertexShader:"varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:Ng+`
varying vec2 v; uniform vec3 uBg; uniform vec2 uC, uWave; uniform float uAsp, uR, uT, uGlow, uHole, uRays, uEdge, uFlash;
void main(){
  vec2 q = (v - uC) * vec2(uAsp, 1.) / uR; float r = length(q); vec2 dir = q / max(r, .001); float a = atan(q.y, q.x) / 6.28318;
  float n = ns(dir * 1.7 + vec2(uT * .22, -uT * .17)), n2 = ns(dir * 6. + vec2(-uT * .3, uT * .24));
  float halo = exp(-max(r - .85, 0.) * 1.25 / (.55 + n)) * uGlow * mix(1., smoothstep(.35, 1.15, r), uHole);
  float rays = pow(n2, 3.) * exp(-max(r - 1., 0.) * .42) * smoothstep(.6, 1.1, r) * uRays;
  vec3 c = pal(a + uT * .05 + n * .25) * (halo + rays);
  vec2 ed = (1. - abs(v)) * vec2(uAsp, 1.); float en = ns(v * 2.2 + uT * .35);
  c += pal(atan(v.y, v.x) / 6.28318 + uT * .11) * (1. - (1. - exp(-ed.x * mix(16., 6., en))) * (1. - exp(-ed.y * mix(16., 6., en)))) * uEdge;
  float w = (r - uWave.x) * 4.; c += mix(vec3(.75,.9,1.), pal(a + uT * .1), .5) * exp(-w * w) * uWave.y;
  c += vec3(.78,.88,1.) * uFlash * exp(-r * .55);
  vec3 o = 1. - (1. - uBg) * (1. - clamp(c, 0., 1.));
  gl_FragColor = vec4(o + (h21(gl_FragCoord.xy * .37) - .5) / 128., 1.);
}`}),t=new ue(new nn(2,2),i);return t.frustumCulled=!1,t.renderOrder=-10,{mesh:t,u:i.uniforms}}var Fg=[{l:.86,c:.11,h:215},{l:.66,c:.19,h:255},{l:.52,c:.24,h:292}],Og={dispersion:.2,rim:.6,whiteSpread:0,grain:.05,softness:.85,toneMap:.7};function mu(i){let t=document.createElement("canvas"),e="translateX(-9999px)";t.style.cssText="position:fixed;left:0;top:0;width:360px;height:360px;opacity:0;pointer-events:none;z-index:-1;transform:"+e,document.body.appendChild(t);let n=Hl(t,{state:"idle",palette:Fg,params:Og,audio:"simulated",field:"noise",noise:"simplex",motion:{thinking:"orbit",speaking:"bloom",listening:"inflow"},seed:3});t.removeAttribute("role"),t.removeAttribute("aria-label"),t.setAttribute("aria-hidden","true");let s=new $n(t);s.premultiplyAlpha=!0,s.generateMipmaps=!1,s.minFilter=s.magFilter;let r=new Ze({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:{uMap:{value:s},uA:{value:0}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 v; uniform sampler2D uMap; uniform float uA; void main(){ gl_FragColor = texture2D(uMap, v) * uA; }"}),a=new ue(new nn(i*2/.86,i*2/.86),r);a.renderOrder=5;let o="idle",l=0,c=0,u=()=>{t.style.transform=e},d=(h,m)=>{if(clearTimeout(c),!h)return u();c=setTimeout(u,600),t.style.transform&&(t.style.transform=""),m!==o&&(n.set({state:o=m}),t.removeAttribute("aria-label")),t.width!==l&&(l=t.width,s.dispose()),s.needsUpdate=!0};return{mesh:a,u:r.uniforms,run:d}}var gu="data:image/png;base64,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";var so={a:"00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000f8000000000000030600000000003c0c038000000000381801c000000000303000c000000000306000400000000030c000600000000030c000600000000031800060000000006180006000000000638000600000000063000060000000006300006000000000c30000e000000000c30000c000000000c70000c000000000c60000c000000000c300018000000001c30001800000000183000300000000018300060000000001818004000000000380800800000000030060200000000007801f80000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",b:"000000000000000000000000000000000000000000000000000000000000300000010000010000000009800002a00100000e400004c0038000712000099e43800c0890001232c1000f82480014c0e0000fe194002b07f8000ffc6e007c31f0000fff9e00f1fcc0000ffff701cffe40000fffff01ffff11000fffffc3ffff33c00fffffffffffb7c00ffffffffffff0000ffffffffffff3e00ffe0f83f87ff7d00ffc0300e03ff7d00ffc0300c01ff7d00ffc6318c61ff7d00ffc6318871ff7d00ffc43018f1ff7d00ff802038f1ff7d00ff80e038f1ff7d00ff8fe21861ff7d00ff8fe31803ff7d00ff8fe31c07ff7c00ff8fc71e0fff7c00ffffffffffff7c00ffffffffffff7c00ffffffffffff7c008000000000017c008000000000017c008000000000017c008000000000017c0083f3ec6ef9f17c0083f3eceef9f17c0083330cccc3817c0083f7ceccf3e17c0087e7cf8cfbe17c0087e70f9c3b817c008767cf1d3be17c008667c71df3e17c0086678618e3c17c0080000000000100008000000000013c00800000000001380080000000000138008000000000021000400000000006100038000000001c00000e00000000e0000001c0000003800000007000001c000000000e0000f000000000038003800000000000701c0000000000000e700000000000000380000000000000000000000000000000000000000",m:[242,243,375,438,439,440,497,502,503,504,560,561,567,624,625,626,685,686,687,688,689,690,691,692,751,752,753,754,755,816,817,881]};var kg=14239471,_u=13762560;var Xl=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),be=(i,t,e)=>Xl((i-t)/(e-t)),ts=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Wl=i=>1-Math.pow(1-i,3),Gg=i=>1+2.7*Math.pow(i-1,3)+1.7*Math.pow(i-1,2),Qe=(i,t,e)=>i+(t-i)*e,_e=64,yu=i=>{let t="";for(let e of i)t+=parseInt(e,16).toString(2).padStart(4,"0");return t},xu=yu(so.a),Vg=yu(so.b),vu=new Set(so.m);function Hg(i){let t=new qa({antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setClearColor(0,0);let e=new Zi(t),n=e.fromScene(new $a,.04).texture,s=(U,E=.38,L=0,z)=>new Jn({color:U,roughness:E,metalness:L,...z}),r=(U=32)=>{let E=new ui;E.environment=n,E.environmentIntensity=.42,E.add(new Es(16777215,8425664,.55));let L=new Ps(16777215,1.75);return L.position.set(-5,9,10),E.add(L),{scene:E,sun:L,cam:new Le(U,1,.1,400)}},a=(U,E,L=0,z=0,Z=0,N)=>{let O=new ue(U,E);return O.position.set(L,z,Z),N&&(O.castShadow=!0,O.receiveShadow=!0),O},o=(U,E,L,z,Z,N,O,k,q,j,st)=>{U.aspect=E/L;let Tt=Math.tan(U.fov*Math.PI/360),Y=Math.max(Z/(2*Tt*O),z/(2*Tt*U.aspect*N));U.position.copy(st).addScaledVector(j.clone().normalize(),Y),U.lookAt(st),U.setViewOffset(E,L,-k*E,-q*L,E,L),U.updateProjectionMatrix()},l=new Ae;l.colorSpace=De,l.anisotropy=4;let c=!1,u=new Image;u.onload=()=>{l.image=u,l.needsUpdate=!0,c=!0,i()},u.src=gu;let d=(U,E=9414901,L=16777215)=>{let z=new dn,Z=new nn(U,U),N=14,O=U*.075,k=new Bn({map:l,alphaTest:.5,color:E,side:Je}),q=new Bn({map:l,alphaTest:.4,color:L,side:Je});for(let j=0;j<N;j++)z.add(a(Z,j===0||j===N-1?q:k,0,0,(j/(N-1)-.5)*O));return z},h=r(30);h.sun.intensity=2.7,h.scene.children[0].intensity=1.2;{let U=7,E=()=>(U=U*16807%2147483647)/2147483647,L=[];for(let tt=0;tt<_e*_e;tt++)Vg[tt]==="1"&&L.push(tt);let z=Array.from({length:_e*_e},(tt,ft)=>ft);for(let tt=z.length-1;tt>0;tt--){let ft=Math.floor(E()*(tt+1));[z[tt],z[ft]]=[z[ft],z[tt]]}let Z=new Lt(6946816),N=new Lt(14155776),O=new Lt(16777215),k=new Lt(kg),q=[6080767,5209087,9133311,14239471].map(tt=>new Lt(tt));h.parts=z.map((tt,ft)=>{let bt=tt%_e,lt=Math.floor(tt/_e),vt=ft<L.length,Wt=vt?L[ft]:0,Et=xu[tt]==="1",Xt=E()*6.283,Qt=E()*3,Ft=Math.floor(Qt);return{ax:bt-31.5,ay:31.5-lt,az:Et?3:0,hit:vt,bx:vt?Wt%_e-31.5:0,by:vt?31.5-Math.floor(Wt/_e):0,bz:vt&&vu.has(Wt)?3:0,ca:Et?O:Z.clone().lerp(N,(bt+lt)/126),cg:q[Ft].clone().lerp(q[Ft+1],Qt-Ft).multiplyScalar(1.15),cb:vt&&vu.has(Wt)?k:O,d:(1-lt/_e)*.12+E()*.14,a:Xt,r:31+Math.pow(E(),1.6)*34,yy:(E()+E()-1)*20,w:.7+E()*.7,rx:(E()-.5)*14,ry:(E()-.5)*14}}),h.inst=new di(new Ye(1,1,1),new fi({color:16777215}),_e*_e),h.inst.frustumCulled=!1;let j=document.createElement("canvas");j.width=j.height=64;let st=j.getContext("2d"),Tt=st.createRadialGradient(32,32,0,32,32,32);Tt.addColorStop(0,"rgba(255,255,255,1)"),Tt.addColorStop(.25,"rgba(255,255,255,.35)"),Tt.addColorStop(1,"rgba(255,255,255,0)"),st.fillStyle=Tt,st.fillRect(0,0,64,64);let Y=new en;h.pp=new Float32Array(_e*_e/2*3),h.pc=new Float32Array(_e*_e/2*3),Y.setAttribute("position",new Ve(h.pp,3)),Y.setAttribute("color",new Ve(h.pc,3)),h.pts=new Ms(Y,new Gi({size:9,map:new $n(j),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ls})),h.pts.frustumCulled=!1,h.aura=pu(),h.orb=mu(22),h.scene.add(h.aura.mesh,h.orb.mesh),h.g=new dn,h.g.add(h.inst,h.pts),h.shield=d(64),h.g.add(h.shield),h.scene.add(h.g)}let m=new ye,_=new Lt,y=new H,g=new H(0,0,1),p=new H,M=[[74,0,0],[6,8,28],[30,64,175]].map(U=>U.map(E=>E/255));h.draw=(U,E,L,z,Z)=>{let N=be(U,.06,.74),O=c?be(U,.74,.8):0,k=Z>z,q=(Ft,It)=>Math.exp(-(((N-Ft)/It)**2));o(h.cam,z,Z,66,66,k?.74:.9,k?.5:.56,0,-.12,g,y);let j=L.x*60*(k?.6:1.7),st=-L.y*60*(k?1.4:1),Tt=ts(be(N,.16,.42)),Y=ts(be(N,.46,.62)),tt=be(N,.62,.76),ft=q(.64,.045),bt=be(N,.05,.3)*(1-be(N,.7,.95));if(O<1){let Ft=0;h.parts.forEach((It,ne)=>{let xe=ts(Xl((N-It.d)/.3)),ie=Xl((N-.6-It.d*.55)/.26),we=Wl(ie),de=xe*(1-we),Ne=1-Math.min(1,xe*4),Ge=Math.exp(-((It.ax-j)**2+(It.ay-st)**2)/90)*L.on,Fe=It.a+E*.5*It.w+N*9*It.w,D=It.r*(k?.82:1.12)*(1-Y*.72),Oe=Math.cos(Fe)*D,se=Math.sin(Fe)*D,re=It.yy*(1-Y*.6)+Oe*.22;m.position.set(Qe(Qe(It.ax,Oe,xe),It.bx,we),Qe(Qe(It.ay,re,xe),It.by,we),Qe(Qe(It.az,se,xe),It.bz,we)+Ne*(Math.sin(It.ax*.16+It.ay*.1+E*1.7)*.9+Ge*11)),m.rotation.set((It.rx+E)*de,(It.ry+E*.8)*de,0);let at=(It.hit?1:1-Y)*(1-O)*(1-de*.12-de*Y*.3);if(m.scale.set(at,at,at*Qe(Qe(5,6,we),1,de)),m.updateMatrix(),h.inst.setMatrixAt(ne,m.matrix),h.inst.setColorAt(ne,_.copy(It.ca).lerp(It.cg,xe).lerp(It.cb,we)),ne%2===0){let ae=Ft++*3,Ct=de*at*.3;h.pp[ae]=m.position.x,h.pp[ae+1]=m.position.y,h.pp[ae+2]=m.position.z,h.pc[ae]=It.cg.r*Ct,h.pc[ae+1]=It.cg.g*Ct,h.pc[ae+2]=It.cg.b*Ct}}),h.inst.instanceMatrix.needsUpdate=!0,h.inst.instanceColor.needsUpdate=!0,h.pts.geometry.attributes.position.needsUpdate=!0,h.pts.geometry.attributes.color.needsUpdate=!0}h.inst.visible=O<1,h.pts.visible=bt>0,h.shield.visible=O>0;let lt=O>0?.94+.06*Gg(O):1;h.shield.scale.setScalar(lt),h.g.rotation.set(L.y*.22+Math.sin(E*.7)*.03+bt*.12,L.x*.45+Math.sin(E*.5)*.16+L.spin,0),h.orb.mesh.visible=Tt>0&&tt<1,h.orb.u.uA.value=Tt*(1-tt),h.orb.run(N>.08&&tt<1,N<.3?"idle":N<.5?"thinking":"speaking"),h.orb.mesh.scale.setScalar((.3+.7*Tt)*(1+Math.sin(E*2.2)*.025+Y*.16+Wl(tt)*.9)),h.orb.mesh.position.set(L.x*2,-L.y*2,0);let vt=h.aura.u,Wt=be(N,.06,.26),Et=be(N,.6,.8),Xt=be(N,.72,1);h.cam.updateMatrixWorld(),p.set(0,0,0).project(h.cam),vt.uBg.value.set(...M[0].map((Ft,It)=>Qe(Qe(Ft,M[1][It],Wt),M[2][It],Et))),vt.uC.value.set(p.x,p.y),vt.uAsp.value=z/Z;let Qt=p.y;p.set(0,24,0).project(h.cam),vt.uR.value=(p.y-Qt)*Qe(1,1.34,Xt),vt.uT.value=E+N*5,vt.uGlow.value=Tt*(.62+Y*.3)*(1-Xt*.28),vt.uHole.value=Xt,vt.uRays.value=Tt*(1.1-Xt*.5),vt.uFlash.value=ft*.95,vt.uEdge.value=.22+.7*bt+ft*.5-Xt*.02,vt.uWave.value.set(Wl(be(N,.62,.92))*5.5,Math.sin(Math.PI*Math.sqrt(be(N,.62,.92)))*.55)};let T=r(30);{let U=T.cv=document.createElement("canvas");U.width=512,U.height=400,T.tex=new $n(U),T.tex.colorSpace=De;let E=T.logo=document.createElement("canvas");E.width=E.height=_e;let L=E.getContext("2d");for(let st=0;st<_e*_e;st++){let Tt=st%_e,Y=st/_e|0,tt=(Tt+Y)/126;L.fillStyle=xu[st]==="1"?"#fff":"rgb("+Math.round(128+98*tt)+",0,0)",L.fillRect(Tt,Y,1,1)}let z=T.g=new dn,Z=s(1711399,.38,.35),N=s(460813,.5),O=s(12173524,.22,.9);z.add(a(new Ki(7.6,6,3.4,8,.42),Z),a(new Ki(6.7,5.1,.3,6,.3),N,0,.18,1.66));let k=new nn(6,4.5,28,22),q=k.attributes.position;for(let st=0;st<q.count;st++)q.setZ(st,.26*(1-(q.getX(st)/3)**2*.5-(q.getY(st)/2.25)**2*.5));z.add(a(k,new Bn({map:T.tex,fog:!1}),0,.18,1.83)),z.add(a(new Ye(6.9,.035,.05),O,0,-2.52,1.7)),T.led=new Bn({color:_u,fog:!1}),z.add(a(new Ts(.055,16,12),T.led,3.2,-2.74,1.7)),z.add(a(new Ki(4.6,.28,2.4,4,.1),N,0,-3.12,0));let j=a(new nn(160,160),s(527130,.85,0,{envMapIntensity:.25}),0,-3.26,0);j.rotation.x=-Math.PI/2,T.scene.add(j),T.scene.fog=new ps(329750,17,46),T.scene.add(z),T.glow=new pi(16777215,0,26,1.4),T.glow.position.set(0,.2,4.6),T.scene.add(T.glow),T.hemi=T.scene.children.find(st=>st.isHemisphereLight)}let A=new H(0,0,0),C=new H,w=new Lt;T.draw=(U,E,L,z,Z,N)=>{let O=T.cv.getContext("2d"),k=512,q=400;O.setTransform(1,0,0,1,0,0),O.fillStyle="#04060f",O.fillRect(0,0,k,q);let j=be(U,.56,.66),st=1-ts(be(j,0,.5))*.985,Tt=1-ts(be(j,.5,1));if(j<1){if(O.save(),O.translate(k/2,q/2),O.scale(Tt,st),O.translate(-k/2,-q/2),O.textAlign="center",O.fillStyle="#fff",U<.15)O.fillStyle="#7a0000",O.fillRect(0,0,k,q),O.imageSmoothingEnabled=!1,O.drawImage(T.logo,90,34,332,332);else if(U<.32)O.fillStyle="#0B1437",O.fillRect(0,0,k,q),O.fillStyle="#fff",O.font="700 44px Sora,sans-serif",O.fillText("AI features",k/2,150),O.font="800 122px Sora,sans-serif",O.fillStyle="#FF6B6B",O.fillText("OFF",k/2,282);else{let Wt=Math.round(30*(1-be(U,.34,.54)));O.fillStyle="#0B1437",O.fillRect(0,0,k,q),O.fillStyle="#fff",O.font="800 196px Sora,sans-serif",O.fillText(Wt,k/2,246),O.font="700 40px Sora,sans-serif",O.fillText(Wt===1?"day left":"days left",k/2,318)}let vt=Math.max(0,1-Math.abs(U-.15)/.018,1-Math.abs(U-.32)/.018);if(vt>0)for(let Wt=0;Wt<1500;Wt++){let Et=Math.random()*255|0;O.fillStyle="rgba("+Et+","+Et+","+Et+","+vt+")",O.fillRect(Math.random()*k,Math.random()*q,9,5)}O.fillStyle="rgba(0,0,0,.16)";for(let Wt=E*20%6;Wt<q;Wt+=6)O.fillRect(0,Wt,k,2);j>0&&(O.fillStyle="rgba(255,255,255,"+Math.min(1,j*3)+")",O.fillRect(0,0,k,q)),O.restore()}T.tex.needsUpdate=!0;let Y=Math.sin(Math.PI*be(U,.55,.66)),tt=be(U,.62,.76),ft=ts(be(U,.2,.6));w.set(U<.15?16722458:U<.32?7309055:8363007).lerp(_.set(16777215),Y),T.glow.color.copy(w),T.glow.intensity=j>=1?0:(U<.15?26:18)+Y*26+Math.sin(E*9)*.8,T.scene.environmentIntensity=.32*(1-tt),T.sun.intensity=.55*(1-tt),T.hemi.intensity=.12*(1-tt),T.led.color.set(j>=1?1703936:_u);let bt=Z>z;C.set(-.42*(1-ft)+L.x*.1,.16-ft*.1-L.y*.04,1),o(T.cam,z,Z,Qe(9.4,7.7,ft),Qe(8.4,6.6,ft),bt?.94:.8,bt?.62:.78,0,0,C,A);let lt=T.cam.position.length();T.scene.fog.near=lt,T.scene.fog.far=lt+24};let f=r(30);f.g=d(6),f.scene.add(f.g),f.draw=(U,E,L,z,Z)=>{f.g.rotation.set(L.y*.3,Math.sin(E*.6)*.35+L.x*.5+L.spin,0),o(f.cam,z,Z,6.8,6.8,.96,.96,0,0,g,y)};let b={hero:h,off:T,end:f},F=t.domElement,I=0,B=0;return document.fonts&&document.fonts.load("700 40px Sora").then(i).catch(()=>{}),{draw(U,E,L,z,Z,N){let O=E.clientWidth,k=E.clientHeight;if(!O||!k)return;let q=Math.round(O*N),j=Math.round(k*N);(q>I||j>B)&&(I=Math.max(I,q),B=Math.max(B,j),t.setPixelRatio(1),t.setSize(I,B,!1)),(E.width!==q||E.height!==j)&&(E.width=q,E.height=j);let st=b[U];st.draw(L,z,Z,O,k),t.setViewport(0,0,q,j),t.setScissor(0,0,q,j),t.setScissorTest(!0),t.render(st.scene,st.cam);let Tt=E.getContext("2d");Tt.clearRect(0,0,q,j),Tt.drawImage(F,0,B-j,q,j,0,0,q,j)},dispose(){t.dispose()}}}return Pu(Wg);})();
/*! Orb: prism-orb, MIT License, Copyright (c) 2026 Tanmay Makode. Full notice: /refresh/vendor/prism-orb/LICENSE */
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
window.PR3D=PR3D;
