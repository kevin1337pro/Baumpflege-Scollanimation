(()=>{var _c=0,al=1,bc=2;var ar=1,Ec=2,En=3,On=0,At=1,Nt=2,Ln=0,gi=1,ll=2,cl=3,hl=4,Tc=5,ei=100,wc=101,Rc=102,Cc=103,Ic=104,Uc=200,Pc=201,kc=202,Fc=203,Hr=204,zr=205,Oc=206,Nc=207,Dc=208,Bc=209,Lc=210,Vc=211,Gc=212,Wc=213,Zc=214,Mo=0,Ao=1,_o=2,xi=3,bo=4,Eo=5,To=6,wo=7,Ro=0,qc=1,Hc=2,Vn=0,zc=1,Jc=2,Yc=3,Kc=4,Xc=5,jc=6,Qc=7;var ul=300,Ei=301,Ti=302,Co=303,Io=304,lr=306,ts=1e3,An=1001,Jr=1002,$t=1003,$c=1004;var cr=1005;var fn=1006,Uo=1007;var si=1008;var pn=1009,dl=1010,fl=1011,fs=1012,Po=1013,Tn=1014,wn=1015,ps=1016,ko=1017,Fo=1018,ms=1020,pl=35902,ml=35899,gl=1021,xl=1022,sn=1023,ns=1026,gs=1027,yl=1028,Oo=1029,Sl=1030,No=1031;var Do=1033,hr=33776,ur=33777,dr=33778,fr=33779,Bo=35840,Lo=35841,Vo=35842,Go=35843,Wo=36196,Zo=37492,qo=37496,Ho=37808,zo=37809,Jo=37810,Yo=37811,Ko=37812,Xo=37813,jo=37814,Qo=37815,$o=37816,ea=37817,ta=37818,na=37819,ia=37820,sa=37821,ra=36492,oa=36494,aa=36495,la=36283,ca=36284,ha=36285,ua=36286;var Vs=2300,Yr=2301,Zr=2302,$a=2400,el=2401,tl=2402;var eh=3200,th=3201;var da=0,nh=1,mn="",Ft="srgb",yi="srgb-linear",Gs="linear",tt="srgb";var mi=7680;var nl=519,ih=512,sh=513,rh=514,vl=515,oh=516,ah=517,lh=518,ch=519,il=35044;var Ml="300 es",dn=2e3,Ws=2001;var Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nc=1234567,Ns=Math.PI/180,is=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function Al(i,e){return(i%e+e)%e}function au(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function lu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ds(i,e,t){return(1-t)*i+t*e}function cu(i,e,t,n){return Ds(i,e,1-Math.exp(-t*n))}function hu(i,e=1){return e-Math.abs(Al(i,e*2)-e)}function uu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function du(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pu(i,e){return i+Math.random()*(e-i)}function mu(i){return i*(.5-Math.random())}function gu(i){i!==void 0&&(nc=i);let e=nc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xu(i){return i*Ns}function yu(i){return i*is}function Su(i){return(i&i-1)===0&&i!==0}function vu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Au(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*x,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*x,a*l);break;case"ZYZ":i.set(c*x,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function kt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wi={DEG2RAD:Ns,RAD2DEG:is,generateUUID:xs,clamp:Je,euclideanModulo:Al,mapLinear:au,inverseLerp:lu,lerp:Ds,damp:cu,pingpong:hu,smoothstep:uu,smootherstep:du,randInt:fu,randFloat:pu,randFloatSpread:mu,seededRandom:gu,degToRad:xu,radToDeg:yu,isPowerOfTwo:Su,ceilPowerOfTwo:vu,floorPowerOfTwo:Mu,setQuaternionFromProperEuler:Au,normalize:kt,denormalize:$i},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(h!==v||c!==f||l!==p||u!==x){let m=1-a,d=c*f+l*p+u*x+h*v,T=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){let R=Math.sqrt(E),w=Math.atan2(R,d*T);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}let M=a*T;if(c=c*m+f*M,l=l*m+p*M,u=u*m+x*M,h=h*m+v*M,m===1-a){let R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+u*h+c*p-l*f,e[t+1]=c*x+u*f+l*h-a*p,e[t+2]=l*x+u*p+a*f-c*h,e[t+3]=u*x-a*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*p*x,this._y=l*p*h-f*u*x,this._z=l*u*x+f*p*h,this._w=l*u*h-f*p*x;break;case"YXZ":this._x=f*u*h+l*p*x,this._y=l*p*h-f*u*x,this._z=l*u*x-f*p*h,this._w=l*u*h+f*p*x;break;case"ZXY":this._x=f*u*h-l*p*x,this._y=l*p*h+f*u*x,this._z=l*u*x+f*p*h,this._w=l*u*h-f*p*x;break;case"ZYX":this._x=f*u*h-l*p*x,this._y=l*p*h+f*u*x,this._z=l*u*x-f*p*h,this._w=l*u*h+f*p*x;break;case"YZX":this._x=f*u*h+l*p*x,this._y=l*p*h+f*u*x,this._z=l*u*x-f*p*h,this._w=l*u*h-f*p*x;break;case"XZY":this._x=f*u*h-l*p*x,this._y=l*p*h-f*u*x,this._z=l*u*x+f*p*h,this._w=l*u*h+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ic.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ra=new P,ic=new Dn,He=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],x=n[8],v=s[0],m=s[3],d=s[6],T=s[1],E=s[4],M=s[7],R=s[2],w=s[5],C=s[8];return r[0]=o*v+a*T+c*R,r[3]=o*m+a*E+c*w,r[6]=o*d+a*M+c*C,r[1]=l*v+u*T+h*R,r[4]=l*m+u*E+h*w,r[7]=l*d+u*M+h*C,r[2]=f*v+p*T+x*R,r[5]=f*m+p*E+x*w,r[8]=f*d+p*M+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,p=l*r-o*c,x=t*h+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=h*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ca=new He;function _l(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hh(){let i=ss("canvas");return i.style.display="block",i}var sc={};function rs(i){i in sc||(sc[i]=!0,console.warn(i))}function uh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rc=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _u(){let i={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tt&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mn?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yi]:{primaries:e,whitePoint:n,transfer:Gs,toXYZ:rc,fromXYZ:oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:rc,fromXYZ:oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var Qe=_u();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vi,Kr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vi===void 0&&(Vi=ss("canvas")),Vi.width=e.width,Vi.height=e.height;let s=Vi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bu=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ia(s[o].image)):r.push(Ia(s[o]))}else r=Ia(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Eu=0,Ua=new P,Lt=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=fn,o=si,a=sn,c=pn,l=i.DEFAULT_ANISOTROPY,u=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=xs(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ua).x}get height(){return this.source.getSize(Ua).y}get depth(){return this.source.getSize(Ua).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ts:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ts:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=ul;Lt.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],x=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,M=(p+1)/2,R=(d+1)/2,w=(u+f)/4,C=(h+v)/4,N=(x+m)/4;return E>M&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=C/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=N/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=N/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-x)*(m-x)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(m-x)/T,this.y=(h-v)/T,this.z=(f-u)/T,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xr=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Lt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new os(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Xr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zs=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jr=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Er.subVectors(this.max,Ps),Gi.subVectors(e.a,Ps),Wi.subVectors(e.b,Ps),Zi.subVectors(e.c,Ps),Jn.subVectors(Wi,Gi),Yn.subVectors(Zi,Wi),ui.subVectors(Gi,Zi);let t=[0,-Jn.z,Jn.y,0,-Yn.z,Yn.y,0,-ui.z,ui.y,Jn.z,0,-Jn.x,Yn.z,0,-Yn.x,ui.z,0,-ui.x,-Jn.y,Jn.x,0,-Yn.y,Yn.x,0,-ui.y,ui.x,0];return!Pa(t,Gi,Wi,Zi,Er)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,Gi,Wi,Zi,Er))?!1:(Tr.crossVectors(Jn,Yn),t=[Tr.x,Tr.y,Tr.z],Pa(t,Gi,Wi,Zi,Er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cn=[new P,new P,new P,new P,new P,new P,new P,new P],cn=new P,br=new ti,Gi=new P,Wi=new P,Zi=new P,Jn=new P,Yn=new P,ui=new P,Ps=new P,Er=new P,Tr=new P,di=new P;function Pa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);let a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),c=e.dot(di),l=t.dot(di),u=n.dot(di);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Tu=new ti,ks=new P,ka=new P,as=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);let t=ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(ka)),this.expandByPoint(ks.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},In=new P,Fa=new P,wr=new P,Kn=new P,Oa=new P,Rr=new P,Na=new P,Qr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fa.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Fa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wr),a=Kn.dot(this.direction),c=-Kn.dot(wr),l=Kn.lengthSq(),u=Math.abs(1-o*o),h,f,p,x;if(u>0)if(h=o*c-a,f=o*a-c,x=r*u,h>=0)if(f>=-x)if(f<=x){let v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=x?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fa).addScaledVector(wr,f),p}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,s,r){Oa.subVectors(t,e),Rr.subVectors(n,e),Na.crossVectors(Oa,Rr);let o=this.direction.dot(Na),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,e);let c=a*this.direction.dot(Rr.crossVectors(Kn,Rr));if(c<0)return null;let l=a*this.direction.dot(Oa.cross(Kn));if(l<0||c+l>o)return null;let u=-a*Kn.dot(Na);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,p,x,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,p,x,v,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,p,x,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/qi.setFromMatrixColumn(e,0).length(),r=1/qi.setFromMatrixColumn(e,1).length(),o=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,x=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+x*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=x+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,x=l*u,v=l*h;t[0]=f+v*a,t[4]=x*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,x=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*h,x=a*u,v=a*h;t[0]=c*u,t[4]=x*l-p,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=p*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,x=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=x*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+x,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,p=o*l,x=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wu,e,Ru)}lookAt(e,t,n){let s=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Xn.crossVectors(n,qt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Xn.crossVectors(n,qt)),Xn.normalize(),Cr.crossVectors(qt,Xn),s[0]=Xn.x,s[4]=Cr.x,s[8]=qt.x,s[1]=Xn.y,s[5]=Cr.y,s[9]=qt.y,s[2]=Xn.z,s[6]=Cr.z,s[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],x=n[2],v=n[6],m=n[10],d=n[14],T=n[3],E=n[7],M=n[11],R=n[15],w=s[0],C=s[4],N=s[8],b=s[12],A=s[1],I=s[5],G=s[9],V=s[13],H=s[2],$=s[6],J=s[10],ie=s[14],B=s[3],oe=s[7],xe=s[11],Fe=s[15];return r[0]=o*w+a*A+c*H+l*B,r[4]=o*C+a*I+c*$+l*oe,r[8]=o*N+a*G+c*J+l*xe,r[12]=o*b+a*V+c*ie+l*Fe,r[1]=u*w+h*A+f*H+p*B,r[5]=u*C+h*I+f*$+p*oe,r[9]=u*N+h*G+f*J+p*xe,r[13]=u*b+h*V+f*ie+p*Fe,r[2]=x*w+v*A+m*H+d*B,r[6]=x*C+v*I+m*$+d*oe,r[10]=x*N+v*G+m*J+d*xe,r[14]=x*b+v*V+m*ie+d*Fe,r[3]=T*w+E*A+M*H+R*B,r[7]=T*C+E*I+M*$+R*oe,r[11]=T*N+E*G+M*J+R*xe,r[15]=T*b+E*V+M*ie+R*Fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],x=e[3],v=e[7],m=e[11],d=e[15];return x*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*p-n*c*p)+v*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+m*(+t*l*h-t*a*p-r*o*h+n*o*p+r*a*u-n*l*u)+d*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],x=e[12],v=e[13],m=e[14],d=e[15],T=h*m*l-v*f*l+v*c*p-a*m*p-h*c*d+a*f*d,E=x*f*l-u*m*l-x*c*p+o*m*p+u*c*d-o*f*d,M=u*v*l-x*h*l+x*a*p-o*v*p-u*a*d+o*h*d,R=x*h*c-u*v*c-x*a*f+o*v*f+u*a*m-o*h*m,w=t*T+n*E+s*M+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=T*C,e[1]=(v*f*r-h*m*r-v*s*p+n*m*p+h*s*d-n*f*d)*C,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*d+n*c*d)*C,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*p-n*c*p)*C,e[4]=E*C,e[5]=(u*m*r-x*f*r+x*s*p-t*m*p-u*s*d+t*f*d)*C,e[6]=(x*c*r-o*m*r-x*s*l+t*m*l+o*s*d-t*c*d)*C,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*p+t*c*p)*C,e[8]=M*C,e[9]=(x*h*r-u*v*r-x*n*p+t*v*p+u*n*d-t*h*d)*C,e[10]=(o*v*r-x*a*r+x*n*l-t*v*l-o*n*d+t*a*d)*C,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*p-t*a*p)*C,e[12]=R*C,e[13]=(u*v*s-x*h*s+x*n*f-t*v*f-u*n*m+t*h*m)*C,e[14]=(x*a*s-o*v*s-x*n*c+t*v*c+o*n*m-t*a*m)*C,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,p=r*u,x=r*h,v=o*u,m=o*h,d=a*h,T=c*l,E=c*u,M=c*h,R=n.x,w=n.y,C=n.z;return s[0]=(1-(v+d))*R,s[1]=(p+M)*R,s[2]=(x-E)*R,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(f+d))*w,s[6]=(m+T)*w,s[7]=0,s[8]=(x+E)*C,s[9]=(m-T)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=qi.set(s[0],s[1],s[2]).length(),o=qi.set(s[4],s[5],s[6]).length(),a=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hn.copy(this);let l=1/r,u=1/o,h=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,t.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=dn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),x,v;if(c)x=r/(o-r),v=o*r/(o-r);else if(a===dn)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ws)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=dn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),x,v;if(c)x=1/(o-r),v=o/(o-r);else if(a===dn)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ws)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qi=new P,hn=new mt,wu=new P(0,0,0),Ru=new P(1,1,1),Xn=new P,Cr=new P,qt=new P,ac=new mt,lc=new Dn,tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cu=0,cc=new P,Hi=new Dn,Un=new mt,Ir=new P,Fs=new P,Iu=new P,Uu=new Dn,hc=new P(1,0,0),uc=new P(0,1,0),dc=new P(0,0,1),fc={type:"added"},Pu={type:"removed"},zi={type:"childadded",child:null},Da={type:"childremoved",child:null},Rt=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new tn,n=new Dn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new He}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(hc,e)}rotateY(e){return this.rotateOnAxis(uc,e)}rotateZ(e){return this.rotateOnAxis(dc,e)}translateOnAxis(e,t){return cc.copy(e).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hc,e)}translateY(e){return this.translateOnAxis(uc,e)}translateZ(e){return this.translateOnAxis(dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ir.copy(e):Ir.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Fs,Ir,this.up):Un.lookAt(Ir,Fs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Un),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fc),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pu),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fc),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,Iu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Uu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new P(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new P,Pn=new P,Ba=new P,kn=new P,Ji=new P,Yi=new P,pc=new P,La=new P,Va=new P,Ga=new P,Wa=new dt,Za=new dt,qa=new dt,$n=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),Pn.subVectors(n,t),Ba.subVectors(e,t);let o=un.dot(un),a=un.dot(Pn),c=un.dot(Ba),l=Pn.dot(Pn),u=Pn.dot(Ba),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(l*c-a*u)*f,x=(o*u-a*c)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(o,kn.y),c.addScaledVector(a,kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Wa.setScalar(0),Za.setScalar(0),qa.setScalar(0),Wa.fromBufferAttribute(e,t),Za.fromBufferAttribute(e,n),qa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Wa,r.x),o.addScaledVector(Za,r.y),o.addScaledVector(qa,r.z),o}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),Pn.subVectors(e,t),un.cross(Pn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),un.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ji.subVectors(s,n),Yi.subVectors(r,n),La.subVectors(e,n);let c=Ji.dot(La),l=Yi.dot(La);if(c<=0&&l<=0)return t.copy(n);Va.subVectors(e,s);let u=Ji.dot(Va),h=Yi.dot(Va);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ji,o);Ga.subVectors(e,r);let p=Ji.dot(Ga),x=Yi.dot(Ga);if(x>=0&&p<=x)return t.copy(r);let v=p*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(Yi,a);let m=u*x-p*h;if(m<=0&&h-u>=0&&p-x>=0)return pc.subVectors(r,s),a=(h-u)/(h-u+(p-x)),t.copy(s).addScaledVector(pc,a);let d=1/(m+v+f);return o=v*d,a=f*d,t.copy(n).addScaledVector(Ji,o).addScaledVector(Yi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function Ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Al(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ha(o,r,e+1/3),this.g=Ha(o,r,e),this.b=Ha(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Qe.workingToColorSpace(Tt.copy(this),e),Math.round(Je(Tt.r*255,0,255))*65536+Math.round(Je(Tt.g*255,0,255))*256+Math.round(Je(Tt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Tt.copy(this),t);let n=Tt.r,s=Tt.g,r=Tt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=Ft){Qe.workingToColorSpace(Tt.copy(this),e);let t=Tt.r,n=Tt.g,s=Tt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(Ur);let n=Ds(jn.h,Ur.h,t),s=Ds(jn.s,Ur.s,t),r=Ds(jn.l,Ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tt=new qe;qe.NAMES=dh;var ku=0,Bn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=gi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=zr,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hr&&(n.blendSrc=this.blendSrc),this.blendDst!==zr&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hs=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xt=new P,Pr=new De,Fu=0,Jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==il&&(e.usage=this.usage),e}};var zs=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Js=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ou=0,Qt=new mt,za=new Rt,Ki=new P,Ht=new ti,Os=new ti,Mt=new P,Ot=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_l(e)?Js:zs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return za.lookAt(e),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors(Ht.min,Os.min),Ht.expandByPoint(Mt),Mt.addVectors(Ht.max,Os.max),Ht.expandByPoint(Mt)):(Ht.expandByPoint(Os.min),Ht.expandByPoint(Os.max))}Ht.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Mt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Mt.fromBufferAttribute(a,l),c&&(Ki.fromBufferAttribute(e,l),Mt.add(Ki)),s=Math.max(s,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new P,c[N]=new P;let l=new P,u=new P,h=new P,f=new De,p=new De,x=new De,v=new P,m=new P;function d(N,b,A){l.fromBufferAttribute(n,N),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,b),x.fromBufferAttribute(r,A),u.sub(l),h.sub(l),p.sub(f),x.sub(f);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(I),a[N].add(v),a[b].add(v),a[A].add(v),c[N].add(m),c[b].add(m),c[A].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,b=T.length;N<b;++N){let A=T[N],I=A.start,G=A.count;for(let V=I,H=I+G;V<H;V+=3)d(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let E=new P,M=new P,R=new P,w=new P;function C(N){R.fromBufferAttribute(s,N),w.copy(R);let b=a[N];E.copy(b),E.sub(R.multiplyScalar(R.dot(b))).normalize(),M.crossVectors(w,b);let I=M.dot(c[N])<0?-1:1;o.setXYZW(N,E.x,E.y,E.z,I)}for(let N=0,b=T.length;N<b;++N){let A=T[N],I=A.start,G=A.count;for(let V=I,H=I+G;V<H;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,u=new P,h=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),p=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let d=0;d<u;d++)f[x++]=l[p++]}return new Jt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mc=new mt,fi=new Qr,kr=new as,gc=new P,Fr=new P,Or=new P,Nr=new P,Ja=new P,Dr=new P,xc=new P,Br=new P,gt=class extends Rt{constructor(e=new Ot,t=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Ja.fromBufferAttribute(h,e),o?Dr.addScaledVector(Ja,u):Dr.addScaledVector(Ja.sub(t),u))}t.add(Dr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(kr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(kr,gc)===null||fi.origin.distanceToSquared(gc)>(e.far-e.near)**2))&&(mc.copy(r).invert(),fi.copy(e.ray).applyMatrix4(mc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],d=o[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=T,R=E;M<R;M+=3){let w=a.getX(M),C=a.getX(M+1),N=a.getX(M+2);s=Lr(this,d,e,n,l,u,h,w,C,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let T=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);s=Lr(this,o,e,n,l,u,h,T,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],d=o[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=T,R=E;M<R;M+=3){let w=M,C=M+1,N=M+2;s=Lr(this,d,e,n,l,u,h,w,C,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let T=m,E=m+1,M=m+2;s=Lr(this,o,e,n,l,u,h,T,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Nu(i,e,t,n,s,r,o,a){let c;if(e.side===At?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===On,a),c===null)return null;Br.copy(a),Br.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Br);return l<t.near||l>t.far?null:{distance:l,point:Br.clone(),object:i}}function Lr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Fr),i.getVertexPosition(c,Or),i.getVertexPosition(l,Nr);let u=Nu(i,e,t,n,Fr,Or,Nr,xc);if(u){let h=new P;$n.getBarycoord(xc,Fr,Or,Nr,h),s&&(u.uv=$n.getInterpolatedAttribute(s,a,c,l,h,new De)),r&&(u.uv1=$n.getInterpolatedAttribute(r,a,c,l,h,new De)),o&&(u.normal=$n.getInterpolatedAttribute(o,a,c,l,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new P,materialIndex:0};$n.getNormal(Fr,Or,Nr,f.normal),u.face=f,u.barycoord=h}return u}var ls=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2));function x(v,m,d,T,E,M,R,w,C,N,b){let A=M/C,I=R/N,G=M/2,V=R/2,H=w/2,$=C+1,J=N+1,ie=0,B=0,oe=new P;for(let xe=0;xe<J;xe++){let Fe=xe*I-V;for(let ae=0;ae<$;ae++){let Me=ae*A-G;oe[v]=Me*T,oe[m]=Fe*E,oe[d]=H,l.push(oe.x,oe.y,oe.z),oe[v]=0,oe[m]=0,oe[d]=w>0?1:-1,u.push(oe.x,oe.y,oe.z),h.push(ae/C),h.push(1-xe/N),ie+=1}}for(let xe=0;xe<N;xe++)for(let Fe=0;Fe<C;Fe++){let ae=f+Fe+$*xe,Me=f+Fe+$*(xe+1),ge=f+(Fe+1)+$*(xe+1),be=f+(Fe+1)+$*xe;c.push(ae,Me,be),c.push(Me,ge,be),B+=6}a.addGroup(p,B,b),p+=B,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ri(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ct(i){let e={};for(let t=0;t<i.length;t++){let n=Ri(i[t]);for(let s in n)e[s]=n[s]}return e}function Du(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var fh={clone:Ri,merge:Ct},Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=Lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ri(e.uniforms),this.uniformsGroups=Du(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ys=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qn=new P,yc=new De,Sc=new De,wt=class extends Ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,yc,Sc),t.subVectors(Sc,yc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xi=-90,ji=1,$r=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wt(Xi,ji,e,t);s.layers=this.layers,this.add(s);let r=new wt(Xi,ji,e,t);r.layers=this.layers,this.add(r);let o=new wt(Xi,ji,e,t);o.layers=this.layers,this.add(o);let a=new wt(Xi,ji,e,t);a.layers=this.layers,this.add(a);let c=new wt(Xi,ji,e,t);c.layers=this.layers,this.add(c);let l=new wt(Xi,ji,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ks=class extends Lt{constructor(e=[],t=Ei,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eo=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ks(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:Ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:Ln});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=fn),new $r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},zt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vu={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var hs=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ya=new P,Gu=new P,Wu=new He,Mn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ya.subVectors(n,t).cross(Gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wu.getNormalMatrix(e),s=this.coplanarPoint(Ya).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new as,Zu=new De(.5,.5),Vr=new P,us=class{constructor(e=new Mn,t=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],x=r[8],v=r[9],m=r[10],d=r[11],T=r[12],E=r[13],M=r[14],R=r[15];if(s[0].setComponents(l-o,p-u,d-x,R-T).normalize(),s[1].setComponents(l+o,p+u,d+x,R+T).normalize(),s[2].setComponents(l+a,p+h,d+v,R+E).normalize(),s[3].setComponents(l-a,p-h,d-v,R-E).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,p-f,d-m,R-M).normalize();else if(s[4].setComponents(l-c,p-f,d-m,R-M).normalize(),t===dn)s[5].setComponents(l+c,p+f,d+m,R+M).normalize();else if(t===Ws)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);let t=Zu.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vr.x=s.normal.x>0?e.max.x:e.min.x,Vr.y=s.normal.y>0?e.max.y:e.min.y,Vr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Si=class extends Lt{constructor(e,t,n=Tn,s,r,o,a=$t,c=$t,l,u=ns,h=1){if(u!==ns&&u!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},js=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qs=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new P,u=new De;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new De:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new mt;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Je(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},$s=class extends nn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*h+this.aX,l=f*h+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},to=class extends $s{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function El(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Gr=new P,Ka=new El,Xa=new El,ja=new El,_n=class extends nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Gr.subVectors(s[0],s[1]).add(s[0]),l=Gr);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Gr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Ka.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,x,v,m),Xa.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,x,v,m),ja.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,x,v,m)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Xa.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),ja.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ka.calc(c),Xa.calc(c),ja.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function qu(i,e){let t=1-i;return t*t*e}function Hu(i,e){return 2*(1-i)*i*e}function zu(i,e){return i*i*e}function Bs(i,e,t,n){return qu(i,e)+Hu(i,t)+zu(i,n)}function Ju(i,e){let t=1-i;return t*t*t*e}function Yu(i,e){let t=1-i;return 3*t*t*i*e}function Ku(i,e){return 3*(1-i)*i*i*e}function Xu(i,e){return i*i*i*e}function Ls(i,e,t,n,s){return Ju(i,e)+Yu(i,t)+Ku(i,n)+Xu(i,s)}var no=class extends nn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(e,s.x,r.x,o.x,a.x),Ls(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends nn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(e,s.x,r.x,o.x,a.x),Ls(e,s.y,r.y,o.y,a.y),Ls(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},so=class extends nn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends nn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends nn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(e,s.x,r.x,o.x),Bs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},er=class extends nn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(e,s.x,r.x,o.x),Bs(e,s.y,r.y,o.y),Bs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(vc(a,c.x,l.x,u.x,h.x),vc(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},ju=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:_n,CubicBezierCurve:no,CubicBezierCurve3:io,EllipseCurve:$s,LineCurve:so,LineCurve3:ro,QuadraticBezierCurve:oo,QuadraticBezierCurve3:er,SplineCurve:ao});var vi=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,p=[],x=[],v=[],m=[];for(let d=0;d<u;d++){let T=d*f-o;for(let E=0;E<l;E++){let M=E*h-r;x.push(M,-T,0),v.push(0,0,1),m.push(E/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let T=0;T<a;T++){let E=T+l*d,M=T+l*(d+1),R=T+1+l*(d+1),w=T+1+l*d;p.push(E,M,w),p.push(M,R,w)}this.setIndex(p),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var tr=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new P,f=new P,p=[],x=[],v=[],m=[];for(let d=0;d<=n;d++){let T=[],E=d/n,M=0;d===0&&o===0?M=.5/t:d===n&&c===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let w=R/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+E*a),h.y=e*Math.cos(o+E*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+E*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(w+M,1-E),T.push(l++)}u.push(T)}for(let d=0;d<n;d++)for(let T=0;T<t;T++){let E=u[d][T+1],M=u[d][T],R=u[d+1][T],w=u[d+1][T+1];(d!==0||o>0)&&p.push(E,M,w),(d!==n-1||c<Math.PI)&&p.push(M,R,w)}this.setIndex(p),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var nr=class i extends Ot{constructor(e=new er(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new De,u=new P,h=[],f=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(p,2));function v(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),T(),d()}function m(E){u=e.getPointAt(E/t,u);let M=o.normals[E],R=o.binormals[E];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,N=Math.sin(C),b=-Math.cos(C);c.x=b*M.x+N*R.x,c.y=b*M.y+N*R.y,c.z=b*M.z+N*R.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let E=1;E<=t;E++)for(let M=1;M<=s;M++){let R=(s+1)*(E-1)+(M-1),w=(s+1)*E+(M-1),C=(s+1)*E+M,N=(s+1)*(E-1)+M;x.push(R,w,N),x.push(w,C,N)}}function T(){for(let E=0;E<=t;E++)for(let M=0;M<=s;M++)l.x=E/t,l.y=M/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ju[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bn=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mi=class extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lo=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ho=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$a,endingEnd:$a}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case el:r=e,a=2*t-n;break;case tl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case el:o=e,c=2*n-t;break;case tl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),v=x*x,m=v*x,d=-f*m+2*f*v-f*x,T=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*x+1,E=(-1-p)*m+(1.5+p)*v+.5*x,M=p*m-p*v;for(let R=0;R!==a;++R)r[R]=d*o[u+R]+T*o[l+R]+E*o[c+R]+M*o[h+R];return r}},uo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},fo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wr(t,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wr(e.times,Array),values:Wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ho(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Yr:t=this.InterpolantFactoryMethodLinear;break;case Zr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Yr;case this.InterpolantFactoryMethodSmooth:return Zr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Qu(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,p=h+n;for(let x=0;x!==n;++x){let v=t[h+x];if(v!==t[f+x]||v!==t[p+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yt.prototype.ValueTypeName="";Yt.prototype.TimeBufferType=Float32Array;Yt.prototype.ValueBufferType=Float32Array;Yt.prototype.DefaultInterpolation=Yr;var ni=class extends Yt{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Vs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}};po.prototype.ValueTypeName="color";var mo=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="number";var go=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ir=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends Yt{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Vs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="vector";var qr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],x=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ph=new yo,ds=class{constructor(e){this.manager=e!==void 0?e:ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi=new WeakMap,So=class extends ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=qr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Qi.get(o);h===void 0&&(h=[],Qi.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=ss("img");function c(){u(),t&&t(this);let h=Qi.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Qi.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),qr.remove(`image:${e}`);let f=Qi.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(h)}Qi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),qr.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var sr=class extends ds{constructor(e){super(e)}load(e,t,n,s){let r=new Lt,o=new So(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},rr=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},or=class extends rr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qa=new mt,Mc=new P,Ac=new P,sl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mc),Ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ac),t.updateMatrixWorld(),Qa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var _i=class extends Ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rl=class extends sl{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bi=class extends rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new rl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vo=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Tl="\\[\\]\\.:\\/",$u=new RegExp("["+Tl+"]","g"),wl="[^"+Tl+"]",ed="[^"+Tl.replace("\\.","")+"]",td=/((?:WC+[\/:])*)/.source.replace("WC",wl),nd=/(WCOD+)?/.source.replace("WCOD",ed),id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),sd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),rd=new RegExp("^"+td+nd+id+sd+"$"),od=["material","materials","bones","map"],ol=class{constructor(e,t,n){let s=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($u,"")}static parseTrackName(e){let t=rd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);od.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=ol;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $g=new Float32Array(1);function Rl(i,e,t,n){let s=ad(n);switch(t){case gl:return i*e;case yl:return i*e/s.components*s.byteLength;case Oo:return i*e/s.components*s.byteLength;case Sl:return i*e*2/s.components*s.byteLength;case No:return i*e*2/s.components*s.byteLength;case xl:return i*e*3/s.components*s.byteLength;case sn:return i*e*4/s.components*s.byteLength;case Do:return i*e*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:case Go:return Math.max(i,16)*Math.max(e,8)/4;case Bo:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Wo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ia:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ra:case oa:case aa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case la:case ca:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ha:case ua:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ad(i){switch(i){case pn:case dl:return{byteLength:1,components:1};case fs:case fl:case ps:return{byteLength:2,components:1};case ko:case Fo:return{byteLength:2,components:4};case Tn:case Po:case wn:return{byteLength:4,components:1};case pl:case ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cd(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<h.length;p++){let x=h[f],v=h[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){let v=h[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ud=`#ifdef USE_ALPHAHASH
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
#endif`,dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gd=`#ifdef USE_AOMAP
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
#endif`,xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_d=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,kd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Fd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,Qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,nf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,cf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vf=`#if defined( USE_POINTS_UV )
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
#endif`,Mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`#ifdef USE_MORPHTARGETS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Kf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,Sp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`uniform float scale;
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
}`,_p=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,wp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Up=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pp=`#define PHONG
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
}`,kp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Np=`#define TOON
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
}`,Dp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Bp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wp=`uniform float rotation;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:hd,alphahash_pars_fragment:ud,alphamap_fragment:dd,alphamap_pars_fragment:fd,alphatest_fragment:pd,alphatest_pars_fragment:md,aomap_fragment:gd,aomap_pars_fragment:xd,batching_pars_vertex:yd,batching_vertex:Sd,begin_vertex:vd,beginnormal_vertex:Md,bsdfs:Ad,iridescence_fragment:_d,bumpmap_pars_fragment:bd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:wd,clipping_planes_vertex:Rd,color_fragment:Cd,color_pars_fragment:Id,color_pars_vertex:Ud,color_vertex:Pd,common:kd,cube_uv_reflection_fragment:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Nd,displacementmap_vertex:Dd,emissivemap_fragment:Bd,emissivemap_pars_fragment:Ld,colorspace_fragment:Vd,colorspace_pars_fragment:Gd,envmap_fragment:Wd,envmap_common_pars_fragment:Zd,envmap_pars_fragment:qd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:nf,envmap_vertex:zd,fog_vertex:Jd,fog_pars_vertex:Yd,fog_fragment:Kd,fog_pars_fragment:Xd,gradientmap_pars_fragment:jd,lightmap_pars_fragment:Qd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:ef,lights_pars_begin:tf,lights_toon_fragment:sf,lights_toon_pars_fragment:rf,lights_phong_fragment:of,lights_phong_pars_fragment:af,lights_physical_fragment:lf,lights_physical_pars_fragment:cf,lights_fragment_begin:hf,lights_fragment_maps:uf,lights_fragment_end:df,logdepthbuf_fragment:ff,logdepthbuf_pars_fragment:pf,logdepthbuf_pars_vertex:mf,logdepthbuf_vertex:gf,map_fragment:xf,map_pars_fragment:yf,map_particle_fragment:Sf,map_particle_pars_fragment:vf,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:Af,morphinstance_vertex:_f,morphcolor_vertex:bf,morphnormal_vertex:Ef,morphtarget_pars_vertex:Tf,morphtarget_vertex:wf,normal_fragment_begin:Rf,normal_fragment_maps:Cf,normal_pars_fragment:If,normal_pars_vertex:Uf,normal_vertex:Pf,normalmap_pars_fragment:kf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Df,opaque_fragment:Bf,packing:Lf,premultiplied_alpha_fragment:Vf,project_vertex:Gf,dithering_fragment:Wf,dithering_pars_fragment:Zf,roughnessmap_fragment:qf,roughnessmap_pars_fragment:Hf,shadowmap_pars_fragment:zf,shadowmap_pars_vertex:Jf,shadowmap_vertex:Yf,shadowmask_pars_fragment:Kf,skinbase_vertex:Xf,skinning_pars_vertex:jf,skinning_vertex:Qf,skinnormal_vertex:$f,specularmap_fragment:ep,specularmap_pars_fragment:tp,tonemapping_fragment:np,tonemapping_pars_fragment:ip,transmission_fragment:sp,transmission_pars_fragment:rp,uv_pars_fragment:op,uv_pars_vertex:ap,uv_vertex:lp,worldpos_vertex:cp,background_vert:hp,background_frag:up,backgroundCube_vert:dp,backgroundCube_frag:fp,cube_vert:pp,cube_frag:mp,depth_vert:gp,depth_frag:xp,distanceRGBA_vert:yp,distanceRGBA_frag:Sp,equirect_vert:vp,equirect_frag:Mp,linedashed_vert:Ap,linedashed_frag:_p,meshbasic_vert:bp,meshbasic_frag:Ep,meshlambert_vert:Tp,meshlambert_frag:wp,meshmatcap_vert:Rp,meshmatcap_frag:Cp,meshnormal_vert:Ip,meshnormal_frag:Up,meshphong_vert:Pp,meshphong_frag:kp,meshphysical_vert:Fp,meshphysical_frag:Op,meshtoon_vert:Np,meshtoon_frag:Dp,points_vert:Bp,points_frag:Lp,shadow_vert:Vp,shadow_frag:Gp,sprite_vert:Wp,sprite_frag:Zp},_e={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Rn={basic:{uniforms:Ct([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ct([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new qe(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ct([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ct([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ct([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new qe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ct([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ct([_e.points,_e.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ct([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ct([_e.common,_e.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ct([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ct([_e.sprite,_e.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ct([_e.common,_e.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ct([_e.lights,_e.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Rn.physical={uniforms:Ct([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var fa={r:0,b:0,g:0},Ci=new tn,qp=new mt;function Hp(i,e,t,n,s,r,o){let a=new qe(0),c=r===!0?0:1,l,u,h=null,f=0,p=null;function x(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?t:e).get(M)),M}function v(E){let M=!1,R=x(E);R===null?d(a,c):R&&R.isColor&&(d(R,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,M){let R=x(M);R&&(R.isCubeTexture||R.mapping===lr)?(u===void 0&&(u=new gt(new ls(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Ri(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ci.copy(M.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(Ci)),u.material.toneMapped=Qe.getTransfer(R.colorSpace)!==tt,(h!==R||f!==R.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=R,f=R.version,p=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new gt(new vi(2,2),new Vt({name:"BackgroundMaterial",uniforms:Ri(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(R.colorSpace)!==tt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=R,f=R.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function d(E,M){E.getRGB(fa,bl(i)),n.buffers.color.setClear(fa.r,fa.g,fa.b,M,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),c=M,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,d(a,c)},render:v,addToRenderList:m,dispose:T}}function zp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(A,I,G,V,H){let $=!1,J=h(V,G,I);r!==J&&(r=J,l(r.object)),$=p(A,V,G,H),$&&x(A,V,G,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(A,I,G,V),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function h(A,I,G){let V=G.wireframe===!0,H=n[A.id];H===void 0&&(H={},n[A.id]=H);let $=H[I.id];$===void 0&&($={},H[I.id]=$);let J=$[V];return J===void 0&&(J=f(c()),$[V]=J),J}function f(A){let I=[],G=[],V=[];for(let H=0;H<t;H++)I[H]=0,G[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:V,object:A,attributes:{},index:null}}function p(A,I,G,V){let H=r.attributes,$=I.attributes,J=0,ie=G.getAttributes();for(let B in ie)if(ie[B].location>=0){let xe=H[B],Fe=$[B];if(Fe===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(Fe=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(Fe=A.instanceColor)),xe===void 0||xe.attribute!==Fe||Fe&&xe.data!==Fe.data)return!0;J++}return r.attributesNum!==J||r.index!==V}function x(A,I,G,V){let H={},$=I.attributes,J=0,ie=G.getAttributes();for(let B in ie)if(ie[B].location>=0){let xe=$[B];xe===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(xe=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(xe=A.instanceColor));let Fe={};Fe.attribute=xe,xe&&xe.data&&(Fe.data=xe.data),H[B]=Fe,J++}r.attributes=H,r.attributesNum=J,r.index=V}function v(){let A=r.newAttributes;for(let I=0,G=A.length;I<G;I++)A[I]=0}function m(A){d(A,0)}function d(A,I){let G=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;G[A]=1,V[A]===0&&(i.enableVertexAttribArray(A),V[A]=1),H[A]!==I&&(i.vertexAttribDivisor(A,I),H[A]=I)}function T(){let A=r.newAttributes,I=r.enabledAttributes;for(let G=0,V=I.length;G<V;G++)I[G]!==A[G]&&(i.disableVertexAttribArray(G),I[G]=0)}function E(A,I,G,V,H,$,J){J===!0?i.vertexAttribIPointer(A,I,G,H,$):i.vertexAttribPointer(A,I,G,V,H,$)}function M(A,I,G,V){v();let H=V.attributes,$=G.getAttributes(),J=I.defaultAttributeValues;for(let ie in $){let B=$[ie];if(B.location>=0){let oe=H[ie];if(oe===void 0&&(ie==="instanceMatrix"&&A.instanceMatrix&&(oe=A.instanceMatrix),ie==="instanceColor"&&A.instanceColor&&(oe=A.instanceColor)),oe!==void 0){let xe=oe.normalized,Fe=oe.itemSize,ae=e.get(oe);if(ae===void 0)continue;let Me=ae.buffer,ge=ae.type,be=ae.bytesPerElement,L=ge===i.INT||ge===i.UNSIGNED_INT||oe.gpuType===Po;if(oe.isInterleavedBufferAttribute){let X=oe.data,pe=X.stride,Re=oe.offset;if(X.isInstancedInterleavedBuffer){for(let me=0;me<B.locationSize;me++)d(B.location+me,X.meshPerAttribute);A.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let me=0;me<B.locationSize;me++)m(B.location+me);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let me=0;me<B.locationSize;me++)E(B.location+me,Fe/B.locationSize,ge,xe,pe*be,(Re+Fe/B.locationSize*me)*be,L)}else{if(oe.isInstancedBufferAttribute){for(let X=0;X<B.locationSize;X++)d(B.location+X,oe.meshPerAttribute);A.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let X=0;X<B.locationSize;X++)m(B.location+X);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let X=0;X<B.locationSize;X++)E(B.location+X,Fe/B.locationSize,ge,xe,Fe*be,Fe/B.locationSize*X*be,L)}}else if(J!==void 0){let xe=J[ie];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(B.location,xe);break;case 3:i.vertexAttrib3fv(B.location,xe);break;case 4:i.vertexAttrib4fv(B.location,xe);break;default:i.vertexAttrib1fv(B.location,xe)}}}}T()}function R(){N();for(let A in n){let I=n[A];for(let G in I){let V=I[G];for(let H in V)u(V[H].object),delete V[H];delete I[G]}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let G in I){let V=I[G];for(let H in V)u(V[H].object),delete V[H];delete I[G]}delete n[A.id]}function C(A){for(let I in n){let G=n[I];if(G[A.id]===void 0)continue;let V=G[A.id];for(let H in V)u(V[H].object),delete V[H];delete G[A.id]}}function N(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function Jp(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x];t.update(p,n,1)}function c(l,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],u[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let x=0;for(let v=0;v<h;v++)x+=u[v]*f[v];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==sn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let N=C===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wn&&!N)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:R,maxSamples:w}}function Kp(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Mn,a=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let x=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let T=r?0:n,E=T*4,M=d.clippingState||null;c.value=M,M=u(x,f,E,p);for(let R=0;R!==E;++R)M[R]=t[R];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,x){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let d=p+v*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,M=p;E!==v;++E,M+=4)o.copy(h[E]).applyMatrix4(T,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Xp(i){let e=new WeakMap;function t(o,a){return a===Co?o.mapping=Ei:a===Io&&(o.mapping=Ti),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Co||a===Io)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new eo(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ss=4,mh=[.125,.215,.35,.446,.526,.582],Pi=20,Cl=new _i,gh=new qe,Il=null,Ul=0,Pl=0,kl=!1,Ui=(1+Math.sqrt(5))/2,ys=1/Ui,xh=[new P(-Ui,ys,0),new P(Ui,ys,0),new P(-ys,0,Ui),new P(ys,0,Ui),new P(0,Ui,-ys),new P(0,Ui,ys),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],jp=new P,ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=jp}=r;Il=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Il,Ul,Pl),this._renderer.xr.enabled=kl,e.scissorTest=!1,pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ei||e.mapping===Ti?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Il=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:ps,format:sn,colorSpace:yi,depthBuffer:!1},s=yh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(r)),this._blurMaterial=$p(r,e,t)}return s}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,Cl)}_sceneToCubeUV(e,t,n,s,r){let c=new wt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(gh),h.toneMapping=Vn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new Hs({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),m=new gt(new ls,v),d=!1,T=e.background;T?T.isColor&&(v.color.copy(T),e.background=null,d=!0):(v.color.copy(gh),d=!0);for(let E=0;E<6;E++){let M=E%3;M===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[E],r.y,r.z)):M===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[E]));let R=this._cubeSize;pa(s,M*R,E>2?R:0,R,R),h.setRenderTarget(s),d&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ei||e.mapping===Ti;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;pa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Cl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xh[(s-r-1)%xh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new gt(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Pi-1),v=r/x,m=isFinite(r)?1+Math.floor(u*v):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let d=[],T=0;for(let C=0;C<Pi;++C){let N=C/v,b=Math.exp(-N*N/2);d.push(b),C===0?T+=b:C<m&&(T+=2*b)}for(let C=0;C<d.length;C++)d[C]=d[C]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:E}=this;f.dTheta.value=x,f.mipInt.value=E-n;let M=this._sizeLods[s],R=3*M*(s>E-Ss?s-E+Ss:0),w=4*(this._cubeSize-M);pa(t,R,w,3*M,2*M),c.setRenderTarget(t),c.render(h,Cl)}};function Qp(i){let e=[],t=[],n=[],s=i,r=i-Ss+1+mh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ss?c=mh[o-i+Ss-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,x=6,v=3,m=2,d=1,T=new Float32Array(v*x*p),E=new Float32Array(m*x*p),M=new Float32Array(d*x*p);for(let w=0;w<p;w++){let C=w%3*2/3-1,N=w>2?0:-1,b=[C,N,0,C+2/3,N,0,C+2/3,N+1,0,C,N,0,C+2/3,N+1,0,C,N+1,0];T.set(b,v*x*w),E.set(f,m*x*w);let A=[w,w,w,w,w,w];M.set(A,d*x*w)}let R=new Ot;R.setAttribute("position",new Jt(T,v)),R.setAttribute("uv",new Jt(E,m)),R.setAttribute("faceIndex",new Jt(M,d)),e.push(R),s>Ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yh(i,e,t){let n=new en(i,e,t);return n.texture.mapping=lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function $p(i,e,t){let n=new Float32Array(Pi),s=new P(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Sh(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function vh(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Zl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function em(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Co||c===Io,u=c===Ei||c===Ti;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ga(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new ga(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function tm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function nm(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(h){let f=[],p=h.index,x=h.attributes.position,v=0;if(p!==null){let T=p.array;v=p.version;for(let E=0,M=T.length;E<M;E+=3){let R=T[E+0],w=T[E+1],C=T[E+2];f.push(R,w,w,C,C,R)}}else if(x!==void 0){let T=x.array;v=x.version;for(let E=0,M=T.length/3-1;E<M;E+=3){let R=E+0,w=E+1,C=E+2;f.push(R,w,w,C,C,R)}}else return;let m=new(_l(f)?Js:zs)(f,1);m.version=v;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function im(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,f*o,x),t.update(p,n,x))}function u(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,n,1)}function h(f,p,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,x);let d=0;for(let T=0;T<x;T++)d+=p[T]*v[T];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function sm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rm(i,e,t){let n=new WeakMap,s=new dt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],E=0;p===!0&&(E=1),x===!0&&(E=2),v===!0&&(E=3);let M=a.attributes.position.count*E,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*R*4*h),C=new Zs(w,M,R,h);C.type=wn,C.needsUpdate=!0;let N=E*4;for(let A=0;A<h;A++){let I=m[A],G=d[A],V=T[A],H=M*R*4*A;for(let $=0;$<I.count;$++){let J=$*N;p===!0&&(s.fromBufferAttribute(I,$),w[H+J+0]=s.x,w[H+J+1]=s.y,w[H+J+2]=s.z,w[H+J+3]=0),x===!0&&(s.fromBufferAttribute(G,$),w[H+J+4]=s.x,w[H+J+5]=s.y,w[H+J+6]=s.z,w[H+J+7]=0),v===!0&&(s.fromBufferAttribute(V,$),w[H+J+8]=s.x,w[H+J+9]=s.y,w[H+J+10]=s.z,w[H+J+11]=V.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new De(M,R)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function om(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Lh=new Lt,Mh=new Si(1,1),Vh=new Zs,Gh=new jr,Wh=new Ks,Ah=[],_h=[],bh=new Float32Array(16),Eh=new Float32Array(9),Th=new Float32Array(4);function Ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ah[s];if(r===void 0&&(r=new Float32Array(s),Ah[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ya(i,e){let t=_h[e];t===void 0&&(t=new Int32Array(e),_h[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function am(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(yt(t,n))return;Th.set(n),i.uniformMatrix2fv(this.addr,!1,Th),St(t,n)}}function dm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(yt(t,n))return;Eh.set(n),i.uniformMatrix3fv(this.addr,!1,Eh),St(t,n)}}function fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(yt(t,n))return;bh.set(n),i.uniformMatrix4fv(this.addr,!1,bh),St(t,n)}}function pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function ym(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function Mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function Am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mh.compareFunction=vl,r=Mh):r=Lh,t.setTexture2D(e||r,s)}function _m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gh,s)}function bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Wh,s)}function Em(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vh,s)}function Tm(i){switch(i){case 5126:return am;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return xm;case 5125:return ym;case 36294:return Sm;case 36295:return vm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Em}}function wm(i,e){i.uniform1fv(this.addr,e)}function Rm(i,e){let t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function Cm(i,e){let t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function Im(i,e){let t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function Um(i,e){let t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Pm(i,e){let t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function km(i,e){let t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fm(i,e){i.uniform1iv(this.addr,e)}function Om(i,e){i.uniform2iv(this.addr,e)}function Nm(i,e){i.uniform3iv(this.addr,e)}function Dm(i,e){i.uniform4iv(this.addr,e)}function Bm(i,e){i.uniform1uiv(this.addr,e)}function Lm(i,e){i.uniform2uiv(this.addr,e)}function Vm(i,e){i.uniform3uiv(this.addr,e)}function Gm(i,e){i.uniform4uiv(this.addr,e)}function Wm(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Lh,r[o])}function Zm(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gh,r[o])}function qm(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wh,r[o])}function Hm(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vh,r[o])}function zm(i){switch(i){case 5126:return wm;case 35664:return Rm;case 35665:return Cm;case 35666:return Im;case 35674:return Um;case 35675:return Pm;case 35676:return km;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Nm;case 35669:case 35673:return Dm;case 5125:return Bm;case 36294:return Lm;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Hm}}var Ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tm(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zm(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function wh(i,e){i.seq.push(e),i.map[e.id]=e}function Jm(i,e,t){let n=i.name,s=n.length;for(Fl.lastIndex=0;;){let r=Fl.exec(n),o=Fl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){wh(t,l===void 0?new Ol(a,i,e):new Nl(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Dl(a),wh(t,h)),t=h}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Jm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Rh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ym=37297,Km=0;function Xm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ch=new He;function jm(i){Qe._getMatrix(Ch,Qe.workingColorSpace,i);let e=`mat3( ${Ch.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Gs:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ih(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Xm(i.getShaderSource(e),a)}else return r}function Qm(i,e){let t=jm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $m(i,e){let t;switch(e){case zc:t="Linear";break;case Jc:t="Reinhard";break;case Yc:t="Cineon";break;case Kc:t="ACESFilmic";break;case jc:t="AgX";break;case Qc:t="Neutral";break;case Xc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ma=new P;function eg(){Qe.getLuminanceCoefficients(ma);let i=ma.x.toFixed(4),e=ma.y.toFixed(4),t=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function ng(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ig(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function pr(i){return i!==""}function Uh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ph(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace(sg,og)}var rg=new Map;function og(i,e){let t=ze[e];if(t===void 0){let n=rg.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bl(t)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(ag,lg)}function lg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function cg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ar?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ec?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(e="SHADOWMAP_TYPE_VSM"),e}function hg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ei:case Ti:e="ENVMAP_TYPE_CUBE";break;case lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ug(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ti:e="ENVMAP_MODE_REFRACTION";break}return e}function dg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ro:e="ENVMAP_BLENDING_MULTIPLY";break;case qc:e="ENVMAP_BLENDING_MIX";break;case Hc:e="ENVMAP_BLENDING_ADD";break}return e}function fg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function pg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=cg(t),l=hg(t),u=ug(t),h=dg(t),f=fg(t),p=tg(t),x=ng(r),v=s.createProgram(),m,d,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(pr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(pr).join(`
`),d.length>0&&(d+=`
`)):(m=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),d=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Vn?$m("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Qm("linearToOutputTexel",t.outputColorSpace),eg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),o=Bl(o),o=Uh(o,t),o=Ph(o,t),a=Bl(a),a=Uh(a,t),a=Ph(a,t),o=kh(o),a=kh(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=T+m+o,M=T+d+a,R=Rh(s,s.VERTEX_SHADER,E),w=Rh(s,s.FRAGMENT_SHADER,M);s.attachShader(v,R),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(I){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(R)||"",H=s.getShaderInfoLog(w)||"",$=G.trim(),J=V.trim(),ie=H.trim(),B=!0,oe=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,w);else{let xe=Ih(s,R,"vertex"),Fe=Ih(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+xe+`
`+Fe)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(J===""||ie==="")&&(oe=!1);oe&&(I.diagnostics={runnable:B,programLog:$,vertexShader:{log:J,prefix:m},fragmentShader:{log:ie,prefix:d}})}s.deleteShader(R),s.deleteShader(w),N=new vs(s,v),b=ig(s,v)}let N;this.getUniforms=function(){return N===void 0&&C(this),N};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(v,Ym)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Km++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}var mg=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vl(e),t.set(e,n)),n}},Vl=class{constructor(e){this.id=mg++,this.code=e,this.usedTimes=0}};function gg(i,e,t,n,s,r,o){let a=new qs,c=new Ll,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,A,I,G,V){let H=G.fog,$=V.geometry,J=b.isMeshStandardMaterial?G.environment:null,ie=(b.isMeshStandardMaterial?t:e).get(b.envMap||J),B=ie&&ie.mapping===lr?ie.image.height:null,oe=x[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let xe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Fe=xe!==void 0?xe.length:0,ae=0;$.morphAttributes.position!==void 0&&(ae=1),$.morphAttributes.normal!==void 0&&(ae=2),$.morphAttributes.color!==void 0&&(ae=3);let Me,ge,be,L;if(oe){let je=Rn[oe];Me=je.vertexShader,ge=je.fragmentShader}else Me=b.vertexShader,ge=b.fragmentShader,c.update(b),be=c.getVertexShaderID(b),L=c.getFragmentShaderID(b);let X=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Re=V.isInstancedMesh===!0,me=V.isBatchedMesh===!0,Le=!!b.map,Ye=!!b.matcap,y=!!ie,j=!!b.aoMap,W=!!b.lightMap,K=!!b.bumpMap,O=!!b.normalMap,re=!!b.displacementMap,Q=!!b.emissiveMap,se=!!b.metalnessMap,Se=!!b.roughnessMap,Ce=b.anisotropy>0,_=b.clearcoat>0,g=b.dispersion>0,k=b.iridescence>0,Z=b.sheen>0,ee=b.transmission>0,Y=Ce&&!!b.anisotropyMap,ve=_&&!!b.clearcoatMap,ce=_&&!!b.clearcoatNormalMap,Ie=_&&!!b.clearcoatRoughnessMap,Ae=k&&!!b.iridescenceMap,ne=k&&!!b.iridescenceThicknessMap,ye=Z&&!!b.sheenColorMap,Pe=Z&&!!b.sheenRoughnessMap,we=!!b.specularMap,he=!!b.specularColorMap,Ee=!!b.specularIntensityMap,U=ee&&!!b.transmissionMap,le=ee&&!!b.thicknessMap,fe=!!b.gradientMap,Ue=!!b.alphaMap,ue=b.alphaTest>0,te=!!b.alphaHash,Oe=!!b.extensions,We=Vn;b.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(We=i.toneMapping);let Ke={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:Me,fragmentShader:ge,defines:b.defines,customVertexShaderID:be,customFragmentShaderID:L,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:me,batchingColor:me&&V._colorsTexture!==null,instancing:Re,instancingColor:Re&&V.instanceColor!==null,instancingMorph:Re&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:yi,alphaToCoverage:!!b.alphaToCoverage,map:Le,matcap:Ye,envMap:y,envMapMode:y&&ie.mapping,envMapCubeUVHeight:B,aoMap:j,lightMap:W,bumpMap:K,normalMap:O,displacementMap:f&&re,emissiveMap:Q,normalMapObjectSpace:O&&b.normalMapType===nh,normalMapTangentSpace:O&&b.normalMapType===da,metalnessMap:se,roughnessMap:Se,anisotropy:Ce,anisotropyMap:Y,clearcoat:_,clearcoatMap:ve,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ie,dispersion:g,iridescence:k,iridescenceMap:Ae,iridescenceThicknessMap:ne,sheen:Z,sheenColorMap:ye,sheenRoughnessMap:Pe,specularMap:we,specularColorMap:he,specularIntensityMap:Ee,transmission:ee,transmissionMap:U,thicknessMap:le,gradientMap:fe,opaque:b.transparent===!1&&b.blending===gi&&b.alphaToCoverage===!1,alphaMap:Ue,alphaTest:ue,alphaHash:te,combine:b.combine,mapUv:Le&&v(b.map.channel),aoMapUv:j&&v(b.aoMap.channel),lightMapUv:W&&v(b.lightMap.channel),bumpMapUv:K&&v(b.bumpMap.channel),normalMapUv:O&&v(b.normalMap.channel),displacementMapUv:re&&v(b.displacementMap.channel),emissiveMapUv:Q&&v(b.emissiveMap.channel),metalnessMapUv:se&&v(b.metalnessMap.channel),roughnessMapUv:Se&&v(b.roughnessMap.channel),anisotropyMapUv:Y&&v(b.anisotropyMap.channel),clearcoatMapUv:ve&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&v(b.sheenRoughnessMap.channel),specularMapUv:we&&v(b.specularMap.channel),specularColorMapUv:he&&v(b.specularColorMap.channel),specularIntensityMapUv:Ee&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:le&&v(b.thicknessMap.channel),alphaMapUv:Ue&&v(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(O||Ce),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!$.attributes.uv&&(Le||Ue),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:V.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:ae,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Le&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===tt,decodeVideoTextureEmissive:Q&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Nt,flipSided:b.side===At,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Oe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&b.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function d(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)A.push(I),A.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(T(A,b),E(A,b),A.push(i.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function T(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function E(b,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let A=x[b.type],I;if(A){let G=Rn[A];I=fh.clone(G.uniforms)}else I=b.uniforms;return I}function R(b,A){let I;for(let G=0,V=u.length;G<V;G++){let H=u[G];if(H.cacheKey===A){I=H,++I.usedTimes;break}}return I===void 0&&(I=new pg(i,A,b,r),u.push(I)),I}function w(b){if(--b.usedTimes===0){let A=u.indexOf(b);u[A]=u[u.length-1],u.pop(),b.destroy()}}function C(b){c.remove(b)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:N}}function xg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Oh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,p,x,v,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:x,renderOrder:h.renderOrder,z:v,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=h.renderOrder,d.z=v,d.group=m),e++,d}function a(h,f,p,x,v,m){let d=o(h,f,p,x,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(h,f,p,x,v,m){let d=o(h,f,p,x,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||yg),n.length>1&&n.sort(f||Oh),s.length>1&&s.sort(f||Oh)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Sg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Nh,i.set(n,[o])):s>=r.length?(o=new Nh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function vg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new qe};break;case"SpotLight":t={position:new P,direction:new P,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ag=0;function _g(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bg(i){let e=new vg,t=Mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new mt,o=new mt;function a(l){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,x=0,v=0,m=0,d=0,T=0,E=0,M=0,R=0,w=0,C=0;l.sort(_g);for(let b=0,A=l.length;b<A;b++){let I=l[b],G=I.color,V=I.intensity,H=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=G.r*V,h+=G.g*V,f+=G.b*V;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],V);C++}else if(I.isDirectionalLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,B=t.get(I);B.shadowIntensity=ie.intensity,B.shadowBias=ie.bias,B.shadowNormalBias=ie.normalBias,B.shadowRadius=ie.radius,B.shadowMapSize=ie.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=I.shadow.matrix,T++}n.directional[p]=J,p++}else if(I.isSpotLight){let J=e.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(G).multiplyScalar(V),J.distance=H,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[v]=J;let ie=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,ie.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[v]=ie.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=ie.intensity,B.shadowBias=ie.bias,B.shadowNormalBias=ie.normalBias,B.shadowRadius=ie.radius,B.shadowMapSize=ie.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=$,M++}v++}else if(I.isRectAreaLight){let J=e.get(I);J.color.copy(G).multiplyScalar(V),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=J,m++}else if(I.isPointLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let ie=I.shadow,B=t.get(I);B.shadowIntensity=ie.intensity,B.shadowBias=ie.bias,B.shadowNormalBias=ie.normalBias,B.shadowRadius=ie.radius,B.shadowMapSize=ie.mapSize,B.shadowCameraNear=ie.camera.near,B.shadowCameraFar=ie.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=I.shadow.matrix,E++}n.point[x]=J,x++}else if(I.isHemisphereLight){let J=e.get(I);J.skyColor.copy(I.color).multiplyScalar(V),J.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[d]=J,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==p||N.pointLength!==x||N.spotLength!==v||N.rectAreaLength!==m||N.hemiLength!==d||N.numDirectionalShadows!==T||N.numPointShadows!==E||N.numSpotShadows!==M||N.numSpotMaps!==R||N.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,N.directionalLength=p,N.pointLength=x,N.spotLength=v,N.rectAreaLength=m,N.hemiLength=d,N.numDirectionalShadows=T,N.numPointShadows=E,N.numSpotShadows=M,N.numSpotMaps=R,N.numLightProbes=C,n.version=Ag++)}function c(l,u){let h=0,f=0,p=0,x=0,v=0,m=u.matrixWorldInverse;for(let d=0,T=l.length;d<T;d++){let E=l[d];if(E.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(E.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Dh(i){let e=new bg(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Eg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Dh(i),e.set(s,[a])):r>=o.length?(a=new Dh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Rg(i,e,t){let n=new us,s=new De,r=new De,o=new dt,a=new lo({depthPacking:th}),c=new co,l={},u=t.maxTextureSize,h={[On]:At,[At]:On,[Nt]:Nt},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Tg,fragmentShader:wg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ot;x.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let d=this.type;this.render=function(w,C,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Ln),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let V=d!==En&&this.type===En,H=d===En&&this.type!==En;for(let $=0,J=w.length;$<J;$++){let ie=w[$],B=ie.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let oe=B.getFrameExtents();if(s.multiply(oe),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,B.mapSize.y=r.y)),B.map===null||V===!0||H===!0){let Fe=this.type!==En?{minFilter:$t,magFilter:$t}:{};B.map!==null&&B.map.dispose(),B.map=new en(s.x,s.y,Fe),B.map.texture.name=ie.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let xe=B.getViewportCount();for(let Fe=0;Fe<xe;Fe++){let ae=B.getViewport(Fe);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),G.viewport(o),B.updateMatrices(ie,Fe),n=B.getFrustum(),M(C,N,B.camera,ie,this.type)}B.isPointLightShadow!==!0&&this.type===En&&T(B,N),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,A,I)};function T(w,C){let N=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new en(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,N,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,N,p,v,null)}function E(w,C,N,b){let A=null,I=N.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=N.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let G=A.uuid,V=C.uuid,H=l[G];H===void 0&&(H={},l[G]=H);let $=H[V];$===void 0&&($=A.clone(),H[V]=$,C.addEventListener("dispose",R)),A=$}if(A.visible=C.visible,A.wireframe=C.wireframe,b===En?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:h[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,N.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let G=i.properties.get(A);G.light=N}return A}function M(w,C,N,b,A){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===En)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,w.matrixWorld);let V=e.update(w),H=w.material;if(Array.isArray(H)){let $=V.groups;for(let J=0,ie=$.length;J<ie;J++){let B=$[J],oe=H[B.materialIndex];if(oe&&oe.visible){let xe=E(w,oe,b,A);w.onBeforeShadow(i,w,C,N,V,xe,B),i.renderBufferDirect(N,null,V,xe,w,B),w.onAfterShadow(i,w,C,N,V,xe,B)}}}else if(H.visible){let $=E(w,H,b,A);w.onBeforeShadow(i,w,C,N,V,$,null),i.renderBufferDirect(N,null,V,$,w,null),w.onAfterShadow(i,w,C,N,V,$,null)}}let G=w.children;for(let V=0,H=G.length;V<H;V++)M(G[V],C,N,b,A)}function R(w){w.target.removeEventListener("dispose",R);for(let N in l){let b=l[N],A=w.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}var Cg={[Mo]:Ao,[_o]:To,[bo]:wo,[xi]:Eo,[Ao]:Mo,[To]:_o,[wo]:bo,[Eo]:xi};function Ig(i,e){function t(){let U=!1,le=new dt,fe=null,Ue=new dt(0,0,0,0);return{setMask:function(ue){fe!==ue&&!U&&(i.colorMask(ue,ue,ue,ue),fe=ue)},setLocked:function(ue){U=ue},setClear:function(ue,te,Oe,We,Ke){Ke===!0&&(ue*=We,te*=We,Oe*=We),le.set(ue,te,Oe,We),Ue.equals(le)===!1&&(i.clearColor(ue,te,Oe,We),Ue.copy(le))},reset:function(){U=!1,fe=null,Ue.set(-1,0,0,0)}}}function n(){let U=!1,le=!1,fe=null,Ue=null,ue=null;return{setReversed:function(te){if(le!==te){let Oe=e.get("EXT_clip_control");te?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),le=te;let We=ue;ue=null,this.setClear(We)}},getReversed:function(){return le},setTest:function(te){te?X(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(te){fe!==te&&!U&&(i.depthMask(te),fe=te)},setFunc:function(te){if(le&&(te=Cg[te]),Ue!==te){switch(te){case Mo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case xi:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=te}},setLocked:function(te){U=te},setClear:function(te){ue!==te&&(le&&(te=1-te),i.clearDepth(te),ue=te)},reset:function(){U=!1,fe=null,Ue=null,ue=null,le=!1}}}function s(){let U=!1,le=null,fe=null,Ue=null,ue=null,te=null,Oe=null,We=null,Ke=null;return{setTest:function(je){U||(je?X(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(je){le!==je&&!U&&(i.stencilMask(je),le=je)},setFunc:function(je,vt,_t){(fe!==je||Ue!==vt||ue!==_t)&&(i.stencilFunc(je,vt,_t),fe=je,Ue=vt,ue=_t)},setOp:function(je,vt,_t){(te!==je||Oe!==vt||We!==_t)&&(i.stencilOp(je,vt,_t),te=je,Oe=vt,We=_t)},setLocked:function(je){U=je},setClear:function(je){Ke!==je&&(i.clearStencil(je),Ke=je)},reset:function(){U=!1,le=null,fe=null,Ue=null,ue=null,te=null,Oe=null,We=null,Ke=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],x=null,v=!1,m=null,d=null,T=null,E=null,M=null,R=null,w=null,C=new qe(0,0,0),N=0,b=!1,A=null,I=null,G=null,V=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ie=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(B)[1]),J=ie>=1):B.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),J=ie>=2);let oe=null,xe={},Fe=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),Me=new dt().fromArray(Fe),ge=new dt().fromArray(ae);function be(U,le,fe,Ue){let ue=new Uint8Array(4),te=i.createTexture();i.bindTexture(U,te),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<fe;Oe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(le+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return te}let L={};L[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(xi),K(!1),O(al),X(i.CULL_FACE),j(Ln);function X(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function pe(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Re(U,le){return h[U]!==le?(i.bindFramebuffer(U,le),h[U]=le,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=le),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=le),!0):!1}function me(U,le){let fe=p,Ue=!1;if(U){fe=f.get(le),fe===void 0&&(fe=[],f.set(le,fe));let ue=U.textures;if(fe.length!==ue.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let te=0,Oe=ue.length;te<Oe;te++)fe[te]=i.COLOR_ATTACHMENT0+te;fe.length=ue.length,Ue=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(fe)}function Le(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let Ye={[ei]:i.FUNC_ADD,[wc]:i.FUNC_SUBTRACT,[Rc]:i.FUNC_REVERSE_SUBTRACT};Ye[Cc]=i.MIN,Ye[Ic]=i.MAX;let y={[Uc]:i.ZERO,[Pc]:i.ONE,[kc]:i.SRC_COLOR,[Hr]:i.SRC_ALPHA,[Lc]:i.SRC_ALPHA_SATURATE,[Dc]:i.DST_COLOR,[Oc]:i.DST_ALPHA,[Fc]:i.ONE_MINUS_SRC_COLOR,[zr]:i.ONE_MINUS_SRC_ALPHA,[Bc]:i.ONE_MINUS_DST_COLOR,[Nc]:i.ONE_MINUS_DST_ALPHA,[Vc]:i.CONSTANT_COLOR,[Gc]:i.ONE_MINUS_CONSTANT_COLOR,[Wc]:i.CONSTANT_ALPHA,[Zc]:i.ONE_MINUS_CONSTANT_ALPHA};function j(U,le,fe,Ue,ue,te,Oe,We,Ke,je){if(U===Ln){v===!0&&(pe(i.BLEND),v=!1);return}if(v===!1&&(X(i.BLEND),v=!0),U!==Tc){if(U!==m||je!==b){if((d!==ei||M!==ei)&&(i.blendEquation(i.FUNC_ADD),d=ei,M=ei),je)switch(U){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFunc(i.ONE,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,E=null,R=null,w=null,C.set(0,0,0),N=0,m=U,b=je}return}ue=ue||le,te=te||fe,Oe=Oe||Ue,(le!==d||ue!==M)&&(i.blendEquationSeparate(Ye[le],Ye[ue]),d=le,M=ue),(fe!==T||Ue!==E||te!==R||Oe!==w)&&(i.blendFuncSeparate(y[fe],y[Ue],y[te],y[Oe]),T=fe,E=Ue,R=te,w=Oe),(We.equals(C)===!1||Ke!==N)&&(i.blendColor(We.r,We.g,We.b,Ke),C.copy(We),N=Ke),m=U,b=!1}function W(U,le){U.side===Nt?pe(i.CULL_FACE):X(i.CULL_FACE);let fe=U.side===At;le&&(fe=!fe),K(fe),U.blending===gi&&U.transparent===!1?j(Ln):j(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ue=U.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Q(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(U){A!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),A=U)}function O(U){U!==_c?(X(i.CULL_FACE),U!==I&&(U===al?i.cullFace(i.BACK):U===bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),I=U}function re(U){U!==G&&(J&&i.lineWidth(U),G=U)}function Q(U,le,fe){U?(X(i.POLYGON_OFFSET_FILL),(V!==le||H!==fe)&&(i.polygonOffset(le,fe),V=le,H=fe)):pe(i.POLYGON_OFFSET_FILL)}function se(U){U?X(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function Se(U){U===void 0&&(U=i.TEXTURE0+$-1),oe!==U&&(i.activeTexture(U),oe=U)}function Ce(U,le,fe){fe===void 0&&(oe===null?fe=i.TEXTURE0+$-1:fe=oe);let Ue=xe[fe];Ue===void 0&&(Ue={type:void 0,texture:void 0},xe[fe]=Ue),(Ue.type!==U||Ue.texture!==le)&&(oe!==fe&&(i.activeTexture(fe),oe=fe),i.bindTexture(U,le||L[U]),Ue.type=U,Ue.texture=le)}function _(){let U=xe[oe];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(U){Me.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Me.copy(U))}function Pe(U){ge.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ge.copy(U))}function we(U,le){let fe=l.get(le);fe===void 0&&(fe=new WeakMap,l.set(le,fe));let Ue=fe.get(U);Ue===void 0&&(Ue=i.getUniformBlockIndex(le,U.name),fe.set(U,Ue))}function he(U,le){let Ue=l.get(le).get(U);c.get(le)!==Ue&&(i.uniformBlockBinding(le,Ue,U.__bindingPointIndex),c.set(le,Ue))}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},oe=null,xe={},h={},f=new WeakMap,p=[],x=null,v=!1,m=null,d=null,T=null,E=null,M=null,R=null,w=null,C=new qe(0,0,0),N=0,b=!1,A=null,I=null,G=null,V=null,H=null,Me.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:pe,bindFramebuffer:Re,drawBuffers:me,useProgram:Le,setBlending:j,setMaterial:W,setFlipSided:K,setCullFace:O,setLineWidth:re,setPolygonOffset:Q,setScissorTest:se,activeTexture:Se,bindTexture:Ce,unbindTexture:_,compressedTexImage2D:g,compressedTexImage3D:k,texImage2D:Ae,texImage3D:ne,updateUBOMapping:we,uniformBlockBinding:he,texStorage2D:ce,texStorage3D:Ie,texSubImage2D:Z,texSubImage3D:ee,compressedTexSubImage2D:Y,compressedTexSubImage3D:ve,scissor:ye,viewport:Pe,reset:Ee}}function Ug(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(_,g){return p?new OffscreenCanvas(_,g):ss("canvas")}function v(_,g,k){let Z=1,ee=Ce(_);if((ee.width>k||ee.height>k)&&(Z=k/Math.max(ee.width,ee.height)),Z<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let Y=Math.floor(Z*ee.width),ve=Math.floor(Z*ee.height);h===void 0&&(h=x(Y,ve));let ce=g?x(Y,ve):h;return ce.width=Y,ce.height=ve,ce.getContext("2d").drawImage(_,0,0,Y,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+ve+")."),ce}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),_;return _}function m(_){return _.generateMipmaps}function d(_){i.generateMipmap(_)}function T(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(_,g,k,Z,ee=!1){if(_!==null){if(i[_]!==void 0)return i[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let Y=g;if(g===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),g===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),g===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),g===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),g===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),g===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),g===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),g===i.RGBA){let ve=ee?Gs:Qe.getTransfer(Z);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=ve===tt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function M(_,g){let k;return _?g===null||g===Tn||g===ms?k=i.DEPTH24_STENCIL8:g===wn?k=i.DEPTH32F_STENCIL8:g===fs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Tn||g===ms?k=i.DEPTH_COMPONENT24:g===wn?k=i.DEPTH_COMPONENT32F:g===fs&&(k=i.DEPTH_COMPONENT16),k}function R(_,g){return m(_)===!0||_.isFramebufferTexture&&_.minFilter!==$t&&_.minFilter!==fn?Math.log2(Math.max(g.width,g.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?g.mipmaps.length:1}function w(_){let g=_.target;g.removeEventListener("dispose",w),N(g),g.isVideoTexture&&u.delete(g)}function C(_){let g=_.target;g.removeEventListener("dispose",C),A(g)}function N(_){let g=n.get(_);if(g.__webglInit===void 0)return;let k=_.source,Z=f.get(k);if(Z){let ee=Z[g.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(_),Object.keys(Z).length===0&&f.delete(k)}n.remove(_)}function b(_){let g=n.get(_);i.deleteTexture(g.__webglTexture);let k=_.source,Z=f.get(k);delete Z[g.__cacheKey],o.memory.textures--}function A(_){let g=n.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),n.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(g.__webglFramebuffer[Z]))for(let ee=0;ee<g.__webglFramebuffer[Z].length;ee++)i.deleteFramebuffer(g.__webglFramebuffer[Z][ee]);else i.deleteFramebuffer(g.__webglFramebuffer[Z]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Z])}else{if(Array.isArray(g.__webglFramebuffer))for(let Z=0;Z<g.__webglFramebuffer.length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[Z]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Z=0;Z<g.__webglColorRenderbuffer.length;Z++)g.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Z]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let k=_.textures;for(let Z=0,ee=k.length;Z<ee;Z++){let Y=n.get(k[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(k[Z])}n.remove(_)}let I=0;function G(){I=0}function V(){let _=I;return _>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+s.maxTextures),I+=1,_}function H(_){let g=[];return g.push(_.wrapS),g.push(_.wrapT),g.push(_.wrapR||0),g.push(_.magFilter),g.push(_.minFilter),g.push(_.anisotropy),g.push(_.internalFormat),g.push(_.format),g.push(_.type),g.push(_.generateMipmaps),g.push(_.premultiplyAlpha),g.push(_.flipY),g.push(_.unpackAlignment),g.push(_.colorSpace),g.join()}function $(_,g){let k=n.get(_);if(_.isVideoTexture&&se(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&k.__version!==_.version){let Z=_.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(k,_,g);return}}else _.isExternalTexture&&(k.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+g)}function J(_,g){let k=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&k.__version!==_.version){L(k,_,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+g)}function ie(_,g){let k=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&k.__version!==_.version){L(k,_,g);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+g)}function B(_,g){let k=n.get(_);if(_.version>0&&k.__version!==_.version){X(k,_,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+g)}let oe={[ts]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},xe={[$t]:i.NEAREST,[$c]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},Fe={[ih]:i.NEVER,[ch]:i.ALWAYS,[sh]:i.LESS,[vl]:i.LEQUAL,[rh]:i.EQUAL,[lh]:i.GEQUAL,[oh]:i.GREATER,[ah]:i.NOTEQUAL};function ae(_,g){if(g.type===wn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===fn||g.magFilter===Uo||g.magFilter===cr||g.magFilter===si||g.minFilter===fn||g.minFilter===Uo||g.minFilter===cr||g.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(_,i.TEXTURE_WRAP_S,oe[g.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,oe[g.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,oe[g.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,xe[g.magFilter]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,xe[g.minFilter]),g.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,Fe[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===$t||g.minFilter!==cr&&g.minFilter!==si||g.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(_,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Me(_,g){let k=!1;_.__webglInit===void 0&&(_.__webglInit=!0,g.addEventListener("dispose",w));let Z=g.source,ee=f.get(Z);ee===void 0&&(ee={},f.set(Z,ee));let Y=H(g);if(Y!==_.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ee[Y].usedTimes++;let ve=ee[_.__cacheKey];ve!==void 0&&(ee[_.__cacheKey].usedTimes--,ve.usedTimes===0&&b(g)),_.__cacheKey=Y,_.__webglTexture=ee[Y].texture}return k}function ge(_,g,k){return Math.floor(Math.floor(_/k)/g)}function be(_,g,k,Z){let Y=_.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,k,Z,g.data);else{Y.sort((ne,ye)=>ne.start-ye.start);let ve=0;for(let ne=1;ne<Y.length;ne++){let ye=Y[ve],Pe=Y[ne],we=ye.start+ye.count,he=ge(Pe.start,g.width,4),Ee=ge(ye.start,g.width,4);Pe.start<=we+1&&he===Ee&&ge(Pe.start+Pe.count-1,g.width,4)===he?ye.count=Math.max(ye.count,Pe.start+Pe.count-ye.start):(++ve,Y[ve]=Pe)}Y.length=ve+1;let ce=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let ne=0,ye=Y.length;ne<ye;ne++){let Pe=Y[ne],we=Math.floor(Pe.start/4),he=Math.ceil(Pe.count/4),Ee=we%g.width,U=Math.floor(we/g.width),le=he,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Ee,U,le,fe,k,Z,g.data)}_.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ce),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function L(_,g,k){let Z=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Z=i.TEXTURE_3D);let ee=Me(_,g),Y=g.source;t.bindTexture(Z,_.__webglTexture,i.TEXTURE0+k);let ve=n.get(Y);if(Y.version!==ve.__version||ee===!0){t.activeTexture(i.TEXTURE0+k);let ce=Qe.getPrimaries(Qe.workingColorSpace),Ie=g.colorSpace===mn?null:Qe.getPrimaries(g.colorSpace),Ae=g.colorSpace===mn||ce===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ne=v(g.image,!1,s.maxTextureSize);ne=Se(g,ne);let ye=r.convert(g.format,g.colorSpace),Pe=r.convert(g.type),we=E(g.internalFormat,ye,Pe,g.colorSpace,g.isVideoTexture);ae(Z,g);let he,Ee=g.mipmaps,U=g.isVideoTexture!==!0,le=ve.__version===void 0||ee===!0,fe=Y.dataReady,Ue=R(g,ne);if(g.isDepthTexture)we=M(g.format===gs,g.type),le&&(U?t.texStorage2D(i.TEXTURE_2D,1,we,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,we,ne.width,ne.height,0,ye,Pe,null));else if(g.isDataTexture)if(Ee.length>0){U&&le&&t.texStorage2D(i.TEXTURE_2D,Ue,we,Ee[0].width,Ee[0].height);for(let ue=0,te=Ee.length;ue<te;ue++)he=Ee[ue],U?fe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,he.width,he.height,ye,Pe,he.data):t.texImage2D(i.TEXTURE_2D,ue,we,he.width,he.height,0,ye,Pe,he.data);g.generateMipmaps=!1}else U?(le&&t.texStorage2D(i.TEXTURE_2D,Ue,we,ne.width,ne.height),fe&&be(g,ne,ye,Pe)):t.texImage2D(i.TEXTURE_2D,0,we,ne.width,ne.height,0,ye,Pe,ne.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){U&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,we,Ee[0].width,Ee[0].height,ne.depth);for(let ue=0,te=Ee.length;ue<te;ue++)if(he=Ee[ue],g.format!==sn)if(ye!==null)if(U){if(fe)if(g.layerUpdates.size>0){let Oe=Rl(he.width,he.height,g.format,g.type);for(let We of g.layerUpdates){let Ke=he.data.subarray(We*Oe/he.data.BYTES_PER_ELEMENT,(We+1)*Oe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,We,he.width,he.height,1,ye,Ke)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,he.width,he.height,ne.depth,ye,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,we,he.width,he.height,ne.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,he.width,he.height,ne.depth,ye,Pe,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,we,he.width,he.height,ne.depth,0,ye,Pe,he.data)}else{U&&le&&t.texStorage2D(i.TEXTURE_2D,Ue,we,Ee[0].width,Ee[0].height);for(let ue=0,te=Ee.length;ue<te;ue++)he=Ee[ue],g.format!==sn?ye!==null?U?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,he.width,he.height,ye,he.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,we,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?fe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,he.width,he.height,ye,Pe,he.data):t.texImage2D(i.TEXTURE_2D,ue,we,he.width,he.height,0,ye,Pe,he.data)}else if(g.isDataArrayTexture)if(U){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,we,ne.width,ne.height,ne.depth),fe)if(g.layerUpdates.size>0){let ue=Rl(ne.width,ne.height,g.format,g.type);for(let te of g.layerUpdates){let Oe=ne.data.subarray(te*ue/ne.data.BYTES_PER_ELEMENT,(te+1)*ue/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ne.width,ne.height,1,ye,Pe,Oe)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ye,Pe,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,ne.width,ne.height,ne.depth,0,ye,Pe,ne.data);else if(g.isData3DTexture)U?(le&&t.texStorage3D(i.TEXTURE_3D,Ue,we,ne.width,ne.height,ne.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ye,Pe,ne.data)):t.texImage3D(i.TEXTURE_3D,0,we,ne.width,ne.height,ne.depth,0,ye,Pe,ne.data);else if(g.isFramebufferTexture){if(le)if(U)t.texStorage2D(i.TEXTURE_2D,Ue,we,ne.width,ne.height);else{let ue=ne.width,te=ne.height;for(let Oe=0;Oe<Ue;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,we,ue,te,0,ye,Pe,null),ue>>=1,te>>=1}}else if(Ee.length>0){if(U&&le){let ue=Ce(Ee[0]);t.texStorage2D(i.TEXTURE_2D,Ue,we,ue.width,ue.height)}for(let ue=0,te=Ee.length;ue<te;ue++)he=Ee[ue],U?fe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye,Pe,he):t.texImage2D(i.TEXTURE_2D,ue,we,ye,Pe,he);g.generateMipmaps=!1}else if(U){if(le){let ue=Ce(ne);t.texStorage2D(i.TEXTURE_2D,Ue,we,ue.width,ue.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Pe,ne)}else t.texImage2D(i.TEXTURE_2D,0,we,ye,Pe,ne);m(g)&&d(Z),ve.__version=Y.version,g.onUpdate&&g.onUpdate(g)}_.__version=g.version}function X(_,g,k){if(g.image.length!==6)return;let Z=Me(_,g),ee=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+k);let Y=n.get(ee);if(ee.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+k);let ve=Qe.getPrimaries(Qe.workingColorSpace),ce=g.colorSpace===mn?null:Qe.getPrimaries(g.colorSpace),Ie=g.colorSpace===mn||ve===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Ae=g.isCompressedTexture||g.image[0].isCompressedTexture,ne=g.image[0]&&g.image[0].isDataTexture,ye=[];for(let te=0;te<6;te++)!Ae&&!ne?ye[te]=v(g.image[te],!0,s.maxCubemapSize):ye[te]=ne?g.image[te].image:g.image[te],ye[te]=Se(g,ye[te]);let Pe=ye[0],we=r.convert(g.format,g.colorSpace),he=r.convert(g.type),Ee=E(g.internalFormat,we,he,g.colorSpace),U=g.isVideoTexture!==!0,le=Y.__version===void 0||Z===!0,fe=ee.dataReady,Ue=R(g,Pe);ae(i.TEXTURE_CUBE_MAP,g);let ue;if(Ae){U&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Ee,Pe.width,Pe.height);for(let te=0;te<6;te++){ue=ye[te].mipmaps;for(let Oe=0;Oe<ue.length;Oe++){let We=ue[Oe];g.format!==sn?we!==null?U?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe,0,0,We.width,We.height,we,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe,Ee,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe,0,0,We.width,We.height,we,he,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe,Ee,We.width,We.height,0,we,he,We.data)}}}else{if(ue=g.mipmaps,U&&le){ue.length>0&&Ue++;let te=Ce(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Ee,te.width,te.height)}for(let te=0;te<6;te++)if(ne){U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ye[te].width,ye[te].height,we,he,ye[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ee,ye[te].width,ye[te].height,0,we,he,ye[te].data);for(let Oe=0;Oe<ue.length;Oe++){let Ke=ue[Oe].image[te].image;U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe+1,0,0,Ke.width,Ke.height,we,he,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe+1,Ee,Ke.width,Ke.height,0,we,he,Ke.data)}}else{U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,we,he,ye[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ee,we,he,ye[te]);for(let Oe=0;Oe<ue.length;Oe++){let We=ue[Oe];U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe+1,0,0,we,he,We.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe+1,Ee,we,he,We.image[te])}}}m(g)&&d(i.TEXTURE_CUBE_MAP),Y.__version=ee.version,g.onUpdate&&g.onUpdate(g)}_.__version=g.version}function pe(_,g,k,Z,ee,Y){let ve=r.convert(k.format,k.colorSpace),ce=r.convert(k.type),Ie=E(k.internalFormat,ve,ce,k.colorSpace),Ae=n.get(g),ne=n.get(k);if(ne.__renderTarget=g,!Ae.__hasExternalTextures){let ye=Math.max(1,g.width>>Y),Pe=Math.max(1,g.height>>Y);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,Ie,ye,Pe,g.depth,0,ve,ce,null):t.texImage2D(ee,Y,Ie,ye,Pe,0,ve,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,_),Q(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ee,ne.__webglTexture,0,re(g)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ee,ne.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(_,g,k){if(i.bindRenderbuffer(i.RENDERBUFFER,_),g.depthBuffer){let Z=g.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,Y=M(g.stencilBuffer,ee),ve=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=re(g);Q(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,Y,g.width,g.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Y,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Y,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,_)}else{let Z=g.textures;for(let ee=0;ee<Z.length;ee++){let Y=Z[ee],ve=r.convert(Y.format,Y.colorSpace),ce=r.convert(Y.type),Ie=E(Y.internalFormat,ve,ce,Y.colorSpace),Ae=re(g);k&&Q(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Ie,g.width,g.height):Q(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Ie,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(_,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,_),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(g.depthTexture);Z.__renderTarget=g,(!Z.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),$(g.depthTexture,0);let ee=Z.__webglTexture,Y=re(g);if(g.depthTexture.format===ns)Q(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(g.depthTexture.format===gs)Q(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Le(_){let g=n.get(_),k=_.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==_.depthTexture){let Z=_.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Z){let ee=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),g.__depthDisposeCallback=ee}g.__boundDepthTexture=Z}if(_.depthTexture&&!g.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Z=_.texture.mipmaps;Z&&Z.length>0?me(g.__webglFramebuffer[0],_):me(g.__webglFramebuffer,_)}else if(k){g.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Z]),g.__webglDepthbuffer[Z]===void 0)g.__webglDepthbuffer[Z]=i.createRenderbuffer(),Re(g.__webglDepthbuffer[Z],_,!1);else{let ee=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=g.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Y)}}else{let Z=_.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Re(g.__webglDepthbuffer,_,!1);else{let ee=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(_,g,k){let Z=n.get(_);g!==void 0&&pe(Z.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Le(_)}function y(_){let g=_.texture,k=n.get(_),Z=n.get(g);_.addEventListener("dispose",C);let ee=_.textures,Y=_.isWebGLCubeRenderTarget===!0,ve=ee.length>1;if(ve||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=g.version,o.memory.textures++),Y){k.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer[ce]=[];for(let Ie=0;Ie<g.mipmaps.length;Ie++)k.__webglFramebuffer[ce][Ie]=i.createFramebuffer()}else k.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer=[];for(let ce=0;ce<g.mipmaps.length;ce++)k.__webglFramebuffer[ce]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ce=0,Ie=ee.length;ce<Ie;ce++){let Ae=n.get(ee[ce]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(_.samples>0&&Q(_)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ce=0;ce<ee.length;ce++){let Ie=ee[ce];k.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ce]);let Ae=r.convert(Ie.format,Ie.colorSpace),ne=r.convert(Ie.type),ye=E(Ie.internalFormat,Ae,ne,Ie.colorSpace,_.isXRRenderTarget===!0),Pe=re(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ye,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,k.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(k.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ae(i.TEXTURE_CUBE_MAP,g);for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0)for(let Ie=0;Ie<g.mipmaps.length;Ie++)pe(k.__webglFramebuffer[ce][Ie],_,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie);else pe(k.__webglFramebuffer[ce],_,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(g)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ce=0,Ie=ee.length;ce<Ie;ce++){let Ae=ee[ce],ne=n.get(Ae),ye=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(ye=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ne.__webglTexture),ae(ye,Ae),pe(k.__webglFramebuffer,_,Ae,i.COLOR_ATTACHMENT0+ce,ye,0),m(Ae)&&d(ye)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(ce=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Z.__webglTexture),ae(ce,g),g.mipmaps&&g.mipmaps.length>0)for(let Ie=0;Ie<g.mipmaps.length;Ie++)pe(k.__webglFramebuffer[Ie],_,g,i.COLOR_ATTACHMENT0,ce,Ie);else pe(k.__webglFramebuffer,_,g,i.COLOR_ATTACHMENT0,ce,0);m(g)&&d(ce),t.unbindTexture()}_.depthBuffer&&Le(_)}function j(_){let g=_.textures;for(let k=0,Z=g.length;k<Z;k++){let ee=g[k];if(m(ee)){let Y=T(_),ve=n.get(ee).__webglTexture;t.bindTexture(Y,ve),d(Y),t.unbindTexture()}}}let W=[],K=[];function O(_){if(_.samples>0){if(Q(_)===!1){let g=_.textures,k=_.width,Z=_.height,ee=i.COLOR_BUFFER_BIT,Y=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(_),ce=g.length>1;if(ce)for(let Ae=0;Ae<g.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Ie=_.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ae=0;Ae<g.length;Ae++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ae]);let ne=n.get(g[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,ee,i.NEAREST),c===!0&&(W.length=0,K.length=0,W.push(i.COLOR_ATTACHMENT0+Ae),_.depthBuffer&&_.resolveDepthBuffer===!1&&(W.push(Y),K.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ae=0;Ae<g.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ae]);let ne=n.get(g[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&c){let g=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function re(_){return Math.min(s.maxSamples,_.samples)}function Q(_){let g=n.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function se(_){let g=o.render.frame;u.get(_)!==g&&(u.set(_,g),_.update())}function Se(_,g){let k=_.colorSpace,Z=_.format,ee=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||k!==yi&&k!==mn&&(Qe.getTransfer(k)===tt?(Z!==sn||ee!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),g}function Ce(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(l.width=_.naturalWidth||_.width,l.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(l.width=_.displayWidth,l.height=_.displayHeight):(l.width=_.width,l.height=_.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=J,this.setTexture3D=ie,this.setTextureCube=B,this.rebindTextures=Ye,this.setupRenderTarget=y,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Q}function Pg(i,e){function t(n,s=mn){let r,o=Qe.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ml)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dl)return i.BYTE;if(n===fl)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===Po)return i.INT;if(n===Tn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===ps)return i.HALF_FLOAT;if(n===gl)return i.ALPHA;if(n===xl)return i.RGB;if(n===sn)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===Oo)return i.RED_INTEGER;if(n===Sl)return i.RG;if(n===No)return i.RG_INTEGER;if(n===Do)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(o===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===Lo||n===Vo||n===Go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Zo||n===qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Zo)return o===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ho||n===zo||n===Jo||n===Yo||n===Ko||n===Xo||n===jo||n===Qo||n===$o||n===ea||n===ta||n===na||n===ia||n===sa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ho)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ea)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ta)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===na)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ia)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sa)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ra||n===oa||n===aa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ra)return o===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===la||n===ca||n===ha||n===ua)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===la)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new js(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:kg,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wl=class extends Nn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new Gl,d={},T=t.getContextAttributes(),E=null,M=null,R=[],w=[],C=new De,N=null,b=new wt;b.viewport=new dt;let A=new wt;A.viewport=new dt;let I=[b,A],G=new vo,V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let X=R[L];return X===void 0&&(X=new cs,R[L]=X),X.getTargetRaySpace()},this.getControllerGrip=function(L){let X=R[L];return X===void 0&&(X=new cs,R[L]=X),X.getGripSpace()},this.getHand=function(L){let X=R[L];return X===void 0&&(X=new cs,R[L]=X),X.getHandSpace()};function $(L){let X=w.indexOf(L.inputSource);if(X===-1)return;let pe=R[X];pe!==void 0&&(pe.update(L.inputSource,L.frame,l||o),pe.dispatchEvent({type:L.type,data:L.inputSource}))}function J(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ie);for(let L=0;L<R.length;L++){let X=w[L];X!==null&&(w[L]=null,R[L].disconnect(X))}V=null,H=null,m.reset();for(let L in d)delete d[L];e.setRenderTarget(E),p=null,f=null,h=null,s=null,M=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ie),T.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Re=null,me=null;T.depth&&(me=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=T.stencil?gs:ns,Re=T.stencil?ms:Tn);let Le={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new en(f.textureWidth,f.textureHeight,{format:sn,type:pn,depthTexture:new Si(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new en(p.framebufferWidth,p.framebufferHeight,{format:sn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(L){for(let X=0;X<L.removed.length;X++){let pe=L.removed[X],Re=w.indexOf(pe);Re>=0&&(w[Re]=null,R[Re].disconnect(pe))}for(let X=0;X<L.added.length;X++){let pe=L.added[X],Re=w.indexOf(pe);if(Re===-1){for(let Le=0;Le<R.length;Le++)if(Le>=w.length){w.push(pe),Re=Le;break}else if(w[Le]===null){w[Le]=pe,Re=Le;break}if(Re===-1)break}let me=R[Re];me&&me.connect(pe)}}let B=new P,oe=new P;function xe(L,X,pe){B.setFromMatrixPosition(X.matrixWorld),oe.setFromMatrixPosition(pe.matrixWorld);let Re=B.distanceTo(oe),me=X.projectionMatrix.elements,Le=pe.projectionMatrix.elements,Ye=me[14]/(me[10]-1),y=me[14]/(me[10]+1),j=(me[9]+1)/me[5],W=(me[9]-1)/me[5],K=(me[8]-1)/me[0],O=(Le[8]+1)/Le[0],re=Ye*K,Q=Ye*O,se=Re/(-K+O),Se=se*-K;if(X.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Se),L.translateZ(se),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),me[10]===-1)L.projectionMatrix.copy(X.projectionMatrix),L.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let Ce=Ye+se,_=y+se,g=re-Se,k=Q+(Re-Se),Z=j*y/_*Ce,ee=W*y/_*Ce;L.projectionMatrix.makePerspective(g,k,Z,ee,Ce,_),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function Fe(L,X){X===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(X.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let X=L.near,pe=L.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),G.near=A.near=b.near=X,G.far=A.far=b.far=pe,(V!==G.near||H!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),V=G.near,H=G.far),G.layers.mask=L.layers.mask|6,b.layers.mask=G.layers.mask&3,A.layers.mask=G.layers.mask&5;let Re=L.parent,me=G.cameras;Fe(G,Re);for(let Le=0;Le<me.length;Le++)Fe(me[Le],Re);me.length===2?xe(G,b,A):G.projectionMatrix.copy(b.projectionMatrix),ae(L,G,Re)};function ae(L,X,pe){pe===null?L.matrix.copy(X.matrixWorld):(L.matrix.copy(pe.matrixWorld),L.matrix.invert(),L.matrix.multiply(X.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(X.projectionMatrix),L.projectionMatrixInverse.copy(X.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=is*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(L){c=L,f!==null&&(f.fixedFoveation=L),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=L)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(L){return d[L]};let Me=null;function ge(L,X){if(u=X.getViewerPose(l||o),x=X,u!==null){let pe=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Re=!1;pe.length!==G.cameras.length&&(G.cameras.length=0,Re=!0);for(let y=0;y<pe.length;y++){let j=pe[y],W=null;if(p!==null)W=p.getViewport(j);else{let O=h.getViewSubImage(f,j);W=O.viewport,y===0&&(e.setRenderTargetTextures(M,O.colorTexture,O.depthStencilTexture),e.setRenderTarget(M))}let K=I[y];K===void 0&&(K=new wt,K.layers.enable(y),K.viewport=new dt,I[y]=K),K.matrix.fromArray(j.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(j.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(W.x,W.y,W.width,W.height),y===0&&(G.matrix.copy(K.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Re===!0&&G.cameras.push(K)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let y=h.getDepthInformation(pe[0]);y&&y.isValid&&y.texture&&m.init(y,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let y=0;y<pe.length;y++){let j=pe[y].camera;if(j){let W=d[j];W||(W=new js,d[j]=W);let K=h.getCameraImage(j);W.sourceTexture=K}}}}for(let pe=0;pe<R.length;pe++){let Re=w[pe],me=R[pe];Re!==null&&me!==void 0&&me.update(Re,X,l||o)}Me&&Me(L,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),x=null}let be=new Bh;be.setAnimationLoop(ge),this.setAnimationLoop=function(L){Me=L},this.dispose=function(){}}},Ii=new tn,Og=new mt;function Ng(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,bl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,T,E,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,T,E):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===At&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===At&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=e.get(d),E=T.envMap,M=T.envMapRotation;E&&(m.envMap.value=E,Ii.copy(M),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Ii)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,T,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=E*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===At&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let T=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,E){let M=E.program;n.uniformBlockBinding(T,M)}function l(T,E){let M=s[T.id];M===void 0&&(x(T),M=u(T),s[T.id]=M,T.addEventListener("dispose",m));let R=E.program;n.updateUBOMapping(T,R);let w=e.render.frame;r[T.id]!==w&&(f(T),r[T.id]=w)}function u(T){let E=h();T.__bindingPointIndex=E;let M=i.createBuffer(),R=T.__size,w=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let E=s[T.id],M=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,C=M.length;w<C;w++){let N=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,A=N.length;b<A;b++){let I=N[b];if(p(I,w,b,R)===!0){let G=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],H=0;for(let $=0;$<V.length;$++){let J=V[$],ie=v(J);typeof J=="number"||typeof J=="boolean"?(I.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,G+H,I.__data)):J.isMatrix3?(I.__data[0]=J.elements[0],I.__data[1]=J.elements[1],I.__data[2]=J.elements[2],I.__data[3]=0,I.__data[4]=J.elements[3],I.__data[5]=J.elements[4],I.__data[6]=J.elements[5],I.__data[7]=0,I.__data[8]=J.elements[6],I.__data[9]=J.elements[7],I.__data[10]=J.elements[8],I.__data[11]=0):(J.toArray(I.__data,H),H+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,E,M,R){let w=T.value,C=E+"_"+M;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{let N=R[C];if(typeof w=="number"||typeof w=="boolean"){if(N!==w)return R[C]=w,!0}else if(N.equals(w)===!1)return N.copy(w),!0}return!1}function x(T){let E=T.uniforms,M=0,R=16;for(let C=0,N=E.length;C<N;C++){let b=Array.isArray(E[C])?E[C]:[E[C]];for(let A=0,I=b.length;A<I;A++){let G=b[A],V=Array.isArray(G.value)?G.value:[G.value];for(let H=0,$=V.length;H<$;H++){let J=V[H],ie=v(J),B=M%R,oe=B%ie.boundary,xe=B+oe;M+=oe,xe!==0&&R-xe<ie.storage&&(M+=R-xe),G.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=ie.storage}}}let w=M%R;return w>0&&(M+=R-w),T.__size=M,T.__cache={},this}function v(T){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function m(T){let E=T.target;E.removeEventListener("dispose",m);let M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var xa=class{constructor(e={}){let{canvas:t=hh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,T=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,R=!1;this._outputColorSpace=Ft;let w=0,C=0,N=null,b=-1,A=null,I=new dt,G=new dt,V=null,H=new qe(0),$=0,J=t.width,ie=t.height,B=1,oe=null,xe=null,Fe=new dt(0,0,J,ie),ae=new dt(0,0,J,ie),Me=!1,ge=new us,be=!1,L=!1,X=new mt,pe=new P,Re=new dt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Ye(){return N===null?B:1}let y=n;function j(S,F){return t.getContext(S,F)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ue,!1),y===null){let F="webgl2";if(y=j(F,S),y===null)throw j(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let W,K,O,re,Q,se,Se,Ce,_,g,k,Z,ee,Y,ve,ce,Ie,Ae,ne,ye,Pe,we,he,Ee;function U(){W=new tm(y),W.init(),we=new Pg(y,W),K=new Yp(y,W,e,we),O=new Ig(y,W),K.reversedDepthBuffer&&f&&O.buffers.depth.setReversed(!0),re=new sm(y),Q=new xg,se=new Ug(y,W,O,Q,K,we,re),Se=new Xp(M),Ce=new em(M),_=new cd(y),he=new zp(y,_),g=new nm(y,_,re,he),k=new om(y,g,_,re),ne=new rm(y,K,se),ce=new Kp(Q),Z=new gg(M,Se,Ce,W,K,he,ce),ee=new Ng(M,Q),Y=new Sg,ve=new Eg(W),Ae=new Hp(M,Se,Ce,O,k,p,c),Ie=new Rg(M,k,K),Ee=new Dg(y,re,K,O),ye=new Jp(y,W,re),Pe=new im(y,W,re),re.programs=Z.programs,M.capabilities=K,M.extensions=W,M.properties=Q,M.renderLists=Y,M.shadowMap=Ie,M.state=O,M.info=re}U();let le=new Wl(M,y);this.xr=le,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let S=W.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=W.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(S){S!==void 0&&(B=S,this.setSize(J,ie,!1))},this.getSize=function(S){return S.set(J,ie)},this.setSize=function(S,F,q=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=S,ie=F,t.width=Math.floor(S*B),t.height=Math.floor(F*B),q===!0&&(t.style.width=S+"px",t.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(J*B,ie*B).floor()},this.setDrawingBufferSize=function(S,F,q){J=S,ie=F,B=q,t.width=Math.floor(S*q),t.height=Math.floor(F*q),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Fe)},this.setViewport=function(S,F,q,z){S.isVector4?Fe.set(S.x,S.y,S.z,S.w):Fe.set(S,F,q,z),O.viewport(I.copy(Fe).multiplyScalar(B).round())},this.getScissor=function(S){return S.copy(ae)},this.setScissor=function(S,F,q,z){S.isVector4?ae.set(S.x,S.y,S.z,S.w):ae.set(S,F,q,z),O.scissor(G.copy(ae).multiplyScalar(B).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(S){O.setScissorTest(Me=S)},this.setOpaqueSort=function(S){oe=S},this.setTransparentSort=function(S){xe=S},this.getClearColor=function(S){return S.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,q=!0){let z=0;if(S){let D=!1;if(N!==null){let de=N.texture.format;D=de===Do||de===No||de===Oo}if(D){let de=N.texture.type,Te=de===pn||de===Tn||de===fs||de===ms||de===ko||de===Fo,Ne=Ae.getClearColor(),ke=Ae.getClearAlpha(),Ge=Ne.r,Ze=Ne.g,Be=Ne.b;Te?(x[0]=Ge,x[1]=Ze,x[2]=Be,x[3]=ke,y.clearBufferuiv(y.COLOR,0,x)):(v[0]=Ge,v[1]=Ze,v[2]=Be,v[3]=ke,y.clearBufferiv(y.COLOR,0,v))}else z|=y.COLOR_BUFFER_BIT}F&&(z|=y.DEPTH_BUFFER_BIT),q&&(z|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ae.dispose(),Y.dispose(),ve.dispose(),Q.dispose(),Se.dispose(),Ce.dispose(),k.dispose(),he.dispose(),Ee.dispose(),Z.dispose(),le.dispose(),le.removeEventListener("sessionstart",_t),le.removeEventListener("sessionend",Sn),bt.stop()};function fe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let S=re.autoReset,F=Ie.enabled,q=Ie.autoUpdate,z=Ie.needsUpdate,D=Ie.type;U(),re.autoReset=S,Ie.enabled=F,Ie.autoUpdate=q,Ie.needsUpdate=z,Ie.type=D}function ue(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function te(S){let F=S.target;F.removeEventListener("dispose",te),Oe(F)}function Oe(S){We(S),Q.remove(S)}function We(S){let F=Q.get(S).programs;F!==void 0&&(F.forEach(function(q){Z.releaseProgram(q)}),S.isShaderMaterial&&Z.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,q,z,D,de){F===null&&(F=me);let Te=D.isMesh&&D.matrixWorld.determinant()<0,Ne=ln(S,F,q,z,D);O.setMaterial(z,Te);let ke=q.index,Ge=1;if(z.wireframe===!0){if(ke=g.getWireframeAttribute(q),ke===void 0)return;Ge=2}let Ze=q.drawRange,Be=q.attributes.position,Xe=Ze.start*Ge,it=(Ze.start+Ze.count)*Ge;de!==null&&(Xe=Math.max(Xe,de.start*Ge),it=Math.min(it,(de.start+de.count)*Ge)),ke!==null?(Xe=Math.max(Xe,0),it=Math.min(it,ke.count)):Be!=null&&(Xe=Math.max(Xe,0),it=Math.min(it,Be.count));let pt=it-Xe;if(pt<0||pt===1/0)return;he.setup(D,z,Ne,q,ke);let ot,st=ye;if(ke!==null&&(ot=_.get(ke),st=Pe,st.setIndex(ot)),D.isMesh)z.wireframe===!0?(O.setLineWidth(z.wireframeLinewidth*Ye()),st.setMode(y.LINES)):st.setMode(y.TRIANGLES);else if(D.isLine){let Ve=z.linewidth;Ve===void 0&&(Ve=1),O.setLineWidth(Ve*Ye()),D.isLineSegments?st.setMode(y.LINES):D.isLineLoop?st.setMode(y.LINE_LOOP):st.setMode(y.LINE_STRIP)}else D.isPoints?st.setMode(y.POINTS):D.isSprite&&st.setMode(y.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))st.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Ve=D._multiDrawStarts,ht=D._multiDrawCounts,$e=D._multiDrawCount,Wt=ke?_.get(ke).bytesPerElement:1,Li=Q.get(z).currentProgram.getUniforms();for(let Zt=0;Zt<$e;Zt++)Li.setValue(y,"_gl_DrawID",Zt),st.render(Ve[Zt]/Wt,ht[Zt])}else if(D.isInstancedMesh)st.renderInstances(Xe,pt,D.count);else if(q.isInstancedBufferGeometry){let Ve=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ht=Math.min(q.instanceCount,Ve);st.renderInstances(Xe,pt,ht)}else st.render(Xe,pt)};function Ke(S,F,q){S.transparent===!0&&S.side===Nt&&S.forceSinglePass===!1?(S.side=At,S.needsUpdate=!0,li(S,F,q),S.side=On,S.needsUpdate=!0,li(S,F,q),S.side=Nt):li(S,F,q)}this.compile=function(S,F,q=null){q===null&&(q=S),d=ve.get(q),d.init(F),E.push(d),q.traverseVisible(function(D){D.isLight&&D.layers.test(F.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),S!==q&&S.traverseVisible(function(D){D.isLight&&D.layers.test(F.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),d.setupLights();let z=new Set;return S.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let de=D.material;if(de)if(Array.isArray(de))for(let Te=0;Te<de.length;Te++){let Ne=de[Te];Ke(Ne,q,D),z.add(Ne)}else Ke(de,q,D),z.add(de)}),d=E.pop(),z},this.compileAsync=function(S,F,q=null){let z=this.compile(S,F,q);return new Promise(D=>{function de(){if(z.forEach(function(Te){Q.get(Te).currentProgram.isReady()&&z.delete(Te)}),z.size===0){D(S);return}setTimeout(de,10)}W.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let je=null;function vt(S){je&&je(S)}function _t(){bt.stop()}function Sn(){bt.start()}let bt=new Bh;bt.setAnimationLoop(vt),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(S){je=S,le.setAnimationLoop(S),S===null?bt.stop():bt.start()},le.addEventListener("sessionstart",_t),le.addEventListener("sessionend",Sn),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,F,N),d=ve.get(S,E.length),d.init(F),E.push(d),X.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ge.setFromProjectionMatrix(X,dn,F.reversedDepth),L=this.localClippingEnabled,be=ce.init(this.clippingPlanes,L),m=Y.get(S,T.length),m.init(),T.push(m),le.enabled===!0&&le.isPresenting===!0){let de=M.xr.getDepthSensingMesh();de!==null&&qn(de,F,-1/0,M.sortObjects)}qn(S,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(oe,xe),Le=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Le&&Ae.addToRenderList(m,S),this.info.render.frame++,be===!0&&ce.beginShadows();let q=d.state.shadowsArray;Ie.render(q,S,F),be===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,D=m.transmissive;if(d.setupLights(),F.isArrayCamera){let de=F.cameras;if(D.length>0)for(let Te=0,Ne=de.length;Te<Ne;Te++){let ke=de[Te];Bi(z,D,S,ke)}Le&&Ae.render(S);for(let Te=0,Ne=de.length;Te<Ne;Te++){let ke=de[Te];oi(m,S,ke,ke.viewport)}}else D.length>0&&Bi(z,D,S,F),Le&&Ae.render(S),oi(m,S,F);N!==null&&C===0&&(se.updateMultisampleRenderTarget(N),se.updateRenderTargetMipmap(N)),S.isScene===!0&&S.onAfterRender(M,S,F),he.resetDefaultState(),b=-1,A=null,E.pop(),E.length>0?(d=E[E.length-1],be===!0&&ce.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function qn(S,F,q,z){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ge.intersectsSprite(S)){z&&Re.setFromMatrixPosition(S.matrixWorld).applyMatrix4(X);let Te=k.update(S),Ne=S.material;Ne.visible&&m.push(S,Te,Ne,q,Re.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ge.intersectsObject(S))){let Te=k.update(S),Ne=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Re.copy(S.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Re.copy(Te.boundingSphere.center)),Re.applyMatrix4(S.matrixWorld).applyMatrix4(X)),Array.isArray(Ne)){let ke=Te.groups;for(let Ge=0,Ze=ke.length;Ge<Ze;Ge++){let Be=ke[Ge],Xe=Ne[Be.materialIndex];Xe&&Xe.visible&&m.push(S,Te,Xe,q,Re.z,Be)}}else Ne.visible&&m.push(S,Te,Ne,q,Re.z,null)}}let de=S.children;for(let Te=0,Ne=de.length;Te<Ne;Te++)qn(de[Te],F,q,z)}function oi(S,F,q,z){let D=S.opaque,de=S.transmissive,Te=S.transparent;d.setupLightsView(q),be===!0&&ce.setGlobalState(M.clippingPlanes,q),z&&O.viewport(I.copy(z)),D.length>0&&ai(D,F,q),de.length>0&&ai(de,F,q),Te.length>0&&ai(Te,F,q),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Bi(S,F,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[z.id]===void 0&&(d.state.transmissionRenderTarget[z.id]=new en(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?ps:pn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let de=d.state.transmissionRenderTarget[z.id],Te=z.viewport||I;de.setSize(Te.z*M.transmissionResolutionScale,Te.w*M.transmissionResolutionScale);let Ne=M.getRenderTarget(),ke=M.getActiveCubeFace(),Ge=M.getActiveMipmapLevel();M.setRenderTarget(de),M.getClearColor(H),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Le&&Ae.render(q);let Ze=M.toneMapping;M.toneMapping=Vn;let Be=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),d.setupLightsView(z),be===!0&&ce.setGlobalState(M.clippingPlanes,z),ai(S,q,z),se.updateMultisampleRenderTarget(de),se.updateRenderTargetMipmap(de),W.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let it=0,pt=F.length;it<pt;it++){let ot=F[it],st=ot.object,Ve=ot.geometry,ht=ot.material,$e=ot.group;if(ht.side===Nt&&st.layers.test(z.layers)){let Wt=ht.side;ht.side=At,ht.needsUpdate=!0,Is(st,q,z,Ve,ht,$e),ht.side=Wt,ht.needsUpdate=!0,Xe=!0}}Xe===!0&&(se.updateMultisampleRenderTarget(de),se.updateRenderTargetMipmap(de))}M.setRenderTarget(Ne,ke,Ge),M.setClearColor(H,$),Be!==void 0&&(z.viewport=Be),M.toneMapping=Ze}function ai(S,F,q){let z=F.isScene===!0?F.overrideMaterial:null;for(let D=0,de=S.length;D<de;D++){let Te=S[D],Ne=Te.object,ke=Te.geometry,Ge=Te.group,Ze=Te.material;Ze.allowOverride===!0&&z!==null&&(Ze=z),Ne.layers.test(q.layers)&&Is(Ne,F,q,ke,Ze,Ge)}}function Is(S,F,q,z,D,de){S.onBeforeRender(M,F,q,z,D,de),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),D.onBeforeRender(M,F,q,z,S,de),D.transparent===!0&&D.side===Nt&&D.forceSinglePass===!1?(D.side=At,D.needsUpdate=!0,M.renderBufferDirect(q,F,z,D,S,de),D.side=On,D.needsUpdate=!0,M.renderBufferDirect(q,F,z,D,S,de),D.side=Nt):M.renderBufferDirect(q,F,z,D,S,de),S.onAfterRender(M,F,q,z,D,de)}function li(S,F,q){F.isScene!==!0&&(F=me);let z=Q.get(S),D=d.state.lights,de=d.state.shadowsArray,Te=D.state.version,Ne=Z.getParameters(S,D.state,de,F,q),ke=Z.getProgramCacheKey(Ne),Ge=z.programs;z.environment=S.isMeshStandardMaterial?F.environment:null,z.fog=F.fog,z.envMap=(S.isMeshStandardMaterial?Ce:Se).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Ge===void 0&&(S.addEventListener("dispose",te),Ge=new Map,z.programs=Ge);let Ze=Ge.get(ke);if(Ze!==void 0){if(z.currentProgram===Ze&&z.lightsStateVersion===Te)return Gt(S,Ne),Ze}else Ne.uniforms=Z.getUniforms(S),S.onBeforeCompile(Ne,M),Ze=Z.acquireProgram(Ne,ke),Ge.set(ke,Ze),z.uniforms=Ne.uniforms;let Be=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Be.clippingPlanes=ce.uniform),Gt(S,Ne),z.needsLights=ci(S),z.lightsStateVersion=Te,z.needsLights&&(Be.ambientLightColor.value=D.state.ambient,Be.lightProbe.value=D.state.probe,Be.directionalLights.value=D.state.directional,Be.directionalLightShadows.value=D.state.directionalShadow,Be.spotLights.value=D.state.spot,Be.spotLightShadows.value=D.state.spotShadow,Be.rectAreaLights.value=D.state.rectArea,Be.ltc_1.value=D.state.rectAreaLTC1,Be.ltc_2.value=D.state.rectAreaLTC2,Be.pointLights.value=D.state.point,Be.pointLightShadows.value=D.state.pointShadow,Be.hemisphereLights.value=D.state.hemi,Be.directionalShadowMap.value=D.state.directionalShadowMap,Be.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Be.spotShadowMap.value=D.state.spotShadowMap,Be.spotLightMatrix.value=D.state.spotLightMatrix,Be.spotLightMap.value=D.state.spotLightMap,Be.pointShadowMap.value=D.state.pointShadowMap,Be.pointShadowMatrix.value=D.state.pointShadowMatrix),z.currentProgram=Ze,z.uniformsList=null,Ze}function ct(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=vs.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Gt(S,F){let q=Q.get(S);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function ln(S,F,q,z,D){F.isScene!==!0&&(F=me),se.resetTextureUnits();let de=F.fog,Te=z.isMeshStandardMaterial?F.environment:null,Ne=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:yi,ke=(z.isMeshStandardMaterial?Ce:Se).get(z.envMap||Te),Ge=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ze=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Be=!!q.morphAttributes.position,Xe=!!q.morphAttributes.normal,it=!!q.morphAttributes.color,pt=Vn;z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(pt=M.toneMapping);let ot=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,st=ot!==void 0?ot.length:0,Ve=Q.get(z),ht=d.state.lights;if(be===!0&&(L===!0||S!==A)){let Pt=S===A&&z.id===b;ce.setState(z,S,Pt)}let $e=!1;z.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==ht.state.version||Ve.outputColorSpace!==Ne||D.isBatchedMesh&&Ve.batching===!1||!D.isBatchedMesh&&Ve.batching===!0||D.isBatchedMesh&&Ve.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Ve.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Ve.instancing===!1||!D.isInstancedMesh&&Ve.instancing===!0||D.isSkinnedMesh&&Ve.skinning===!1||!D.isSkinnedMesh&&Ve.skinning===!0||D.isInstancedMesh&&Ve.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Ve.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Ve.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Ve.instancingMorph===!1&&D.morphTexture!==null||Ve.envMap!==ke||z.fog===!0&&Ve.fog!==de||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ce.numPlanes||Ve.numIntersection!==ce.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==Ze||Ve.morphTargets!==Be||Ve.morphNormals!==Xe||Ve.morphColors!==it||Ve.toneMapping!==pt||Ve.morphTargetsCount!==st)&&($e=!0):($e=!0,Ve.__version=z.version);let Wt=Ve.currentProgram;$e===!0&&(Wt=li(z,F,D));let Li=!1,Zt=!1,Us=!1,ut=Wt.getUniforms(),Xt=Ve.uniforms;if(O.useProgram(Wt.program)&&(Li=!0,Zt=!0,Us=!0),z.id!==b&&(b=z.id,Zt=!0),Li||A!==S){O.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ut.setValue(y,"projectionMatrix",S.projectionMatrix),ut.setValue(y,"viewMatrix",S.matrixWorldInverse);let Bt=ut.map.cameraPosition;Bt!==void 0&&Bt.setValue(y,pe.setFromMatrixPosition(S.matrixWorld)),K.logarithmicDepthBuffer&&ut.setValue(y,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ut.setValue(y,"isOrthographic",S.isOrthographicCamera===!0),A!==S&&(A=S,Zt=!0,Us=!0)}if(D.isSkinnedMesh){ut.setOptional(y,D,"bindMatrix"),ut.setOptional(y,D,"bindMatrixInverse");let Pt=D.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ut.setValue(y,"boneTexture",Pt.boneTexture,se))}D.isBatchedMesh&&(ut.setOptional(y,D,"batchingTexture"),ut.setValue(y,"batchingTexture",D._matricesTexture,se),ut.setOptional(y,D,"batchingIdTexture"),ut.setValue(y,"batchingIdTexture",D._indirectTexture,se),ut.setOptional(y,D,"batchingColorTexture"),D._colorsTexture!==null&&ut.setValue(y,"batchingColorTexture",D._colorsTexture,se));let jt=q.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&ne.update(D,q,Wt),(Zt||Ve.receiveShadow!==D.receiveShadow)&&(Ve.receiveShadow=D.receiveShadow,ut.setValue(y,"receiveShadow",D.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Xt.envMap.value=ke,Xt.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&F.environment!==null&&(Xt.envMapIntensity.value=F.environmentIntensity),Zt&&(ut.setValue(y,"toneMappingExposure",M.toneMappingExposure),Ve.needsLights&&Hn(Xt,Us),de&&z.fog===!0&&ee.refreshFogUniforms(Xt,de),ee.refreshMaterialUniforms(Xt,z,B,ie,d.state.transmissionRenderTarget[S.id]),vs.upload(y,ct(Ve),Xt,se)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(vs.upload(y,ct(Ve),Xt,se),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ut.setValue(y,"center",D.center),ut.setValue(y,"modelViewMatrix",D.modelViewMatrix),ut.setValue(y,"normalMatrix",D.normalMatrix),ut.setValue(y,"modelMatrix",D.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Pt=z.uniformsGroups;for(let Bt=0,wa=Pt.length;Bt<wa;Bt++){let hi=Pt[Bt];Ee.update(hi,Wt),Ee.bind(hi,Wt)}}return Wt}function Hn(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function ci(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(S,F,q){let z=Q.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Q.get(S.texture).__webglTexture=F,Q.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let q=Q.get(S);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};let zn=y.createFramebuffer();this.setRenderTarget=function(S,F=0,q=0){N=S,w=F,C=q;let z=!0,D=null,de=!1,Te=!1;if(S){let ke=Q.get(S);if(ke.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(y.FRAMEBUFFER,null),z=!1;else if(ke.__webglFramebuffer===void 0)se.setupRenderTarget(S);else if(ke.__hasExternalTextures)se.rebindTextures(S,Q.get(S.texture).__webglTexture,Q.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Be=S.depthTexture;if(ke.__boundDepthTexture!==Be){if(Be!==null&&Q.has(Be)&&(S.width!==Be.image.width||S.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(S)}}let Ge=S.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Te=!0);let Ze=Q.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ze[F])?D=Ze[F][q]:D=Ze[F],de=!0):S.samples>0&&se.useMultisampledRTT(S)===!1?D=Q.get(S).__webglMultisampledFramebuffer:Array.isArray(Ze)?D=Ze[q]:D=Ze,I.copy(S.viewport),G.copy(S.scissor),V=S.scissorTest}else I.copy(Fe).multiplyScalar(B).floor(),G.copy(ae).multiplyScalar(B).floor(),V=Me;if(q!==0&&(D=zn),O.bindFramebuffer(y.FRAMEBUFFER,D)&&z&&O.drawBuffers(S,D),O.viewport(I),O.scissor(G),O.setScissorTest(V),de){let ke=Q.get(S.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+F,ke.__webglTexture,q)}else if(Te){let ke=F;for(let Ge=0;Ge<S.textures.length;Ge++){let Ze=Q.get(S.textures[Ge]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+Ge,Ze.__webglTexture,q,ke)}}else if(S!==null&&q!==0){let ke=Q.get(S.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,ke.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(S,F,q,z,D,de,Te,Ne=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Q.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(ke=ke[Te]),ke){O.bindFramebuffer(y.FRAMEBUFFER,ke);try{let Ge=S.textures[Ne],Ze=Ge.format,Be=Ge.type;if(!K.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-z&&q>=0&&q<=S.height-D&&(S.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Ne),y.readPixels(F,q,z,D,we.convert(Ze),we.convert(Be),de))}finally{let Ge=N!==null?Q.get(N).__webglFramebuffer:null;O.bindFramebuffer(y.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(S,F,q,z,D,de,Te,Ne=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Q.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(ke=ke[Te]),ke)if(F>=0&&F<=S.width-z&&q>=0&&q<=S.height-D){O.bindFramebuffer(y.FRAMEBUFFER,ke);let Ge=S.textures[Ne],Ze=Ge.format,Be=Ge.type;if(!K.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Xe),y.bufferData(y.PIXEL_PACK_BUFFER,de.byteLength,y.STREAM_READ),S.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Ne),y.readPixels(F,q,z,D,we.convert(Ze),we.convert(Be),0);let it=N!==null?Q.get(N).__webglFramebuffer:null;O.bindFramebuffer(y.FRAMEBUFFER,it);let pt=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await uh(y,pt,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Xe),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,de),y.deleteBuffer(Xe),y.deleteSync(pt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,q=0){let z=Math.pow(2,-q),D=Math.floor(S.image.width*z),de=Math.floor(S.image.height*z),Te=F!==null?F.x:0,Ne=F!==null?F.y:0;se.setTexture2D(S,0),y.copyTexSubImage2D(y.TEXTURE_2D,q,0,0,Te,Ne,D,de),O.unbindTexture()};let vn=y.createFramebuffer(),_r=y.createFramebuffer();this.copyTextureToTexture=function(S,F,q=null,z=null,D=0,de=null){de===null&&(D!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=D,D=0):de=0);let Te,Ne,ke,Ge,Ze,Be,Xe,it,pt,ot=S.isCompressedTexture?S.mipmaps[de]:S.image;if(q!==null)Te=q.max.x-q.min.x,Ne=q.max.y-q.min.y,ke=q.isBox3?q.max.z-q.min.z:1,Ge=q.min.x,Ze=q.min.y,Be=q.isBox3?q.min.z:0;else{let jt=Math.pow(2,-D);Te=Math.floor(ot.width*jt),Ne=Math.floor(ot.height*jt),S.isDataArrayTexture?ke=ot.depth:S.isData3DTexture?ke=Math.floor(ot.depth*jt):ke=1,Ge=0,Ze=0,Be=0}z!==null?(Xe=z.x,it=z.y,pt=z.z):(Xe=0,it=0,pt=0);let st=we.convert(F.format),Ve=we.convert(F.type),ht;F.isData3DTexture?(se.setTexture3D(F,0),ht=y.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(se.setTexture2DArray(F,0),ht=y.TEXTURE_2D_ARRAY):(se.setTexture2D(F,0),ht=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,F.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,F.unpackAlignment);let $e=y.getParameter(y.UNPACK_ROW_LENGTH),Wt=y.getParameter(y.UNPACK_IMAGE_HEIGHT),Li=y.getParameter(y.UNPACK_SKIP_PIXELS),Zt=y.getParameter(y.UNPACK_SKIP_ROWS),Us=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,ot.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,ot.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Ge),y.pixelStorei(y.UNPACK_SKIP_ROWS,Ze),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Be);let ut=S.isDataArrayTexture||S.isData3DTexture,Xt=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let jt=Q.get(S),Pt=Q.get(F),Bt=Q.get(jt.__renderTarget),wa=Q.get(Pt.__renderTarget);O.bindFramebuffer(y.READ_FRAMEBUFFER,Bt.__webglFramebuffer),O.bindFramebuffer(y.DRAW_FRAMEBUFFER,wa.__webglFramebuffer);for(let hi=0;hi<ke;hi++)ut&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Q.get(S).__webglTexture,D,Be+hi),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Q.get(F).__webglTexture,de,pt+hi)),y.blitFramebuffer(Ge,Ze,Te,Ne,Xe,it,Te,Ne,y.DEPTH_BUFFER_BIT,y.NEAREST);O.bindFramebuffer(y.READ_FRAMEBUFFER,null),O.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(D!==0||S.isRenderTargetTexture||Q.has(S)){let jt=Q.get(S),Pt=Q.get(F);O.bindFramebuffer(y.READ_FRAMEBUFFER,vn),O.bindFramebuffer(y.DRAW_FRAMEBUFFER,_r);for(let Bt=0;Bt<ke;Bt++)ut?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,jt.__webglTexture,D,Be+Bt):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,jt.__webglTexture,D),Xt?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Pt.__webglTexture,de,pt+Bt):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Pt.__webglTexture,de),D!==0?y.blitFramebuffer(Ge,Ze,Te,Ne,Xe,it,Te,Ne,y.COLOR_BUFFER_BIT,y.NEAREST):Xt?y.copyTexSubImage3D(ht,de,Xe,it,pt+Bt,Ge,Ze,Te,Ne):y.copyTexSubImage2D(ht,de,Xe,it,Ge,Ze,Te,Ne);O.bindFramebuffer(y.READ_FRAMEBUFFER,null),O.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else Xt?S.isDataTexture||S.isData3DTexture?y.texSubImage3D(ht,de,Xe,it,pt,Te,Ne,ke,st,Ve,ot.data):F.isCompressedArrayTexture?y.compressedTexSubImage3D(ht,de,Xe,it,pt,Te,Ne,ke,st,ot.data):y.texSubImage3D(ht,de,Xe,it,pt,Te,Ne,ke,st,Ve,ot):S.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,de,Xe,it,Te,Ne,st,Ve,ot.data):S.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,de,Xe,it,ot.width,ot.height,st,ot.data):y.texSubImage2D(y.TEXTURE_2D,de,Xe,it,Te,Ne,st,Ve,ot);y.pixelStorei(y.UNPACK_ROW_LENGTH,$e),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Wt),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Li),y.pixelStorei(y.UNPACK_SKIP_ROWS,Zt),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Us),de===0&&F.generateMipmaps&&y.generateMipmap(ht),O.unbindTexture()},this.initRenderTarget=function(S){Q.get(S).__webglFramebuffer===void 0&&se.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?se.setTextureCube(S,0):S.isData3DTexture?se.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?se.setTexture2DArray(S,0):se.setTexture2D(S,0),O.unbindTexture()},this.resetState=function(){w=0,C=0,N=null,O.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var{lerp:ki}=wi,It=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let i=0;i<256;i++)It[256+i]=It[i];function Hl(i){return i*i*i*(i*(i*6-15)+10)}function ri(i,e,t,n){let s=i&15,r=s<8?e:t,o=s<4?t:s==12||s==14?e:n;return((s&1)==0?r:-r)+((s&2)==0?o:-o)}var Sa=class{noise(e,t,n){let s=Math.floor(e),r=Math.floor(t),o=Math.floor(n),a=s&255,c=r&255,l=o&255;e-=s,t-=r,n-=o;let u=e-1,h=t-1,f=n-1,p=Hl(e),x=Hl(t),v=Hl(n),m=It[a]+c,d=It[m]+l,T=It[m+1]+l,E=It[a+1]+c,M=It[E]+l,R=It[E+1]+l;return ki(ki(ki(ri(It[d],e,t,n),ri(It[M],u,t,n),p),ki(ri(It[T],e,h,n),ri(It[R],u,h,n),p),x),ki(ki(ri(It[d+1],e,t,f),ri(It[M+1],u,t,f),p),ki(ri(It[T+1],e,h,f),ri(It[R+1],u,h,f),p),x),v)}};var Zh=Uint8Array.from(atob("i3x3a3qJhXOBjnd4kJ6ehoxuUoODeHCAkY2Dfnx6jnpTjKR2S3d4lJ2UVWeFl5NdMmeanrKgaWFhqbCXhoNcVoiOoKl2WoaegHKDY3eqopyIaFNomaCodUx5iJCMhkhBc5qbkJGahEVdkpmafF1lj6GTkWpHb5OqqJReWHhuWGeoqJueh1+Cj42NkJaUgo2QiHqHjo57ZEZYeYWDdllmo6SjmY9yZIxvcJiUk5ZhT3eKkJKVaUNtmJygllUvVHyLjYNmbIGMi3V7iXZ5j5qkloRoYFl0cYynnpF/d3F8dFlzlKt3QFdqkJSdfll/lpqYUUmBp6+1bEYycZ6ciKN1XJKYkZdgRoebi4KCY3uPmJl6XlpXi6ekWWWGj5qRgURGepmchHSWgkdpmZ2LZF50mqKTk2tMdJOsqJZPWHxwY3anp5qffV6Gk6ulm5SNfomPhXONlot4U09/iXmDgVhak52flJR+eJNnU5KXkpplQnGXn5iPc0p9qaCii0s7ZXCJmpBqXoiTiHhlU2B+kZqkl3iCZVJ3YoejmI95dWhlaHWdmql1O1pujJShd0+Fl56fYz52oq2xZCkucJmajZ9KVpaViId9VXSTn5aCbnhKbpuPXVZOY3JsVoKPlZmReENNipufe1GPgkdnm595X2OHo5+VfmBacoqjq5A/W4B6a3+topaSa1yFlqSqrpJ7fYWGe36bl4RlRWSIhHuOj2pFfJ+emJN8iaJqNoCWmZVYP3OdqJ+NfVWErqykhERXbnOSpIliV4yWiYR9UV+MjYenloCCR0duZ42blZJ+e29Ue42anKZrO2V3hJqga0l/mqOdVjdtpq2nbCk0ep6ak5M5TYeJiI2Xam2IoJ2Lg3A/faiscENXZFpjaaCgm5eScTtVkJqab1GKf0NsoKJ+U2mSpZ6PVVhabIOUqZQ/U3h/dIeonJyRb1Z1maOspot+enx6dJGgnnA3Z4aBf4KJim5DgZyXjYJuiaV4OXiTm41UQ3SdrpmPglmMsayjd0JcbHufqpdrW4iVjYCCXmOcg2GfmYh5L0twbpKYj46BeWNLcoiZmaNlPGRwf5mYXEZ4nKWYRzpyoamwgS80ZZyjmIorWYeKi3x3cn6Mh3Bzfm1Nh6Gmfz1XdWNeaZyZmZmWazZckJmXXVeKgEh3pKR+VWePpZ+LTFxhcYmQp6VTVnV8ZYGkm5aAd198oqKnk5CKeH1wbJmOiF5OgYmAgH9+impOkJ51X4R2laKCQXKQmYBLS3ufo6GQbmGDuKmRYkJaZ3+aoJ9qdoqZint8WXKnhGGFk4x5N01ogJuZk41+gWxHe5mhlZpqPVpvhJGegkuAlaKXR06KoJyugTM8aJ2llXw6VoyWjHReaYWZkn1nYmZgh5qmkTtlknJKU4mbmZmVZDNllJuYUFiOgk+Dop9uT3KZoZ+MQVx0io+QqKZfX25ydJufn5B+eWGLp52cjJWXhH5aSG5xb32WlomBe3h9iG1glaNmSmp7lJuOYmeGlY50TWaTnrKaWGB7pKSSbIF4coySiYVpiYWJiYN7T4Sld2OFjol/WFRliJmWl4x8g29biZ+mm4dnQV+Gm6OikV50iZmgjViCm5OvgDo3a6WmlnZoXoqbhmpacpKdoJB0YWllhJylhDp+nnZVVoGdm5mYXzhpmJ6US1qPgFiRoZJZTX+kpJuBO116k5OQnpFeYmVvlaWeppeDfWB+n52diZKZjG9sZGB2cY+hmIl3cmp4YV+MmahnQVZxj5WebliHl5qYXFOFpK6rWVuAhZaVf6N2hZiWhIuKfX6MjoiBVImhe2eGhn6Ac1lylpuUnY94eV5akp+hmpV2TWWYn5+fkV9vhJupqlZQjIWohEMydqytiXFydoyfhXZie5ucnIlrXWpti56icjx8moRiT2+SmpiZbzxok6CERmePgWiVoIxUVYWjm49tNGN+mKCal3xhaWVuoKKdmpaHe1h9npuShZOZinGChaKjlo+ak4p2c2dlcY2gm6RiPmN2ipqhY1aJl5+aYk57oqybVWGHjZiVjoxvio2LioeNd4Obkn2GW4WldGCEiH1+eVVcpZqPn5J9eGZdjqKhmo9zXmWYm5ihik5tiqKkq2pRi4ahjzozh6mve2t8kZyWgYl8epyenIRhWWdthqCVXj54nZNaQ2uSl4mIa0Fvj5x2P22RiH+YnolWWYmikY1lNWWJoqGbnXhdZWd4n6CciYKJfGyLmJaPc3Wjh36NkqSelpGUjot7d2ZifoyanpxYQG94hZ6aU0yCnaKSYFZ3paygZWuLi5eWkX97in2CinBpb4SYkVxoWXmVaFyMmYaHdlE8bIePo5mCcmFfg6CgmYBsYW2VmpaQakh0kZufrolUdoWkl0A3j62fg3WBmp58bIKMhJuglnFgVFJ3kpx6QUqFmZJYQnGTlYNsW2qVm59yQW2Ojo2Tk4JUXoOTj4thO2uToaCfmXRbZnqMnp6agn2LfY+glJGaaU+Ti3yEk4+Lh5KSiol7d2BSeY+cl5xbQWRvg5eTWEuEm6SMbGV+naSocGN2dp2gkH+IiIOLiWVebYSclmVQWWx7aWSgp5iWflU7TIKipZ2GYk1Uf5igmnRsX3WVmJmCVFiBopudrpFga4KMgkk5j7Ofi4aBm5dnZoCJmZ+ek29fUFWKnJx9WFiJlpheTnSSmIxYUYOhm55+QGmIlpeTinJLXYWOj35kOWiWnZudjW1ggIadpJ2bgX+HfpWhmJKbWkV8in6BioJ+iZWUjod4gmVViqCjlopcQl97j5ihflSCk5yUd2aUnZmodE1KcJ+hiIiPg5OVfl9dbISdpHpOVWxmZXupq6CWf1U2U4+joqGIUkJXj5WZlXlnX3SQmp10Um6Ko5ydrJFiYXdsakA+nrWLg36OqKhvY3+OoaKemWteTl6WnpaDeVuFmZ1mV3OWn4xLWoidmJxxPW2Hl6GNcGdYeY2KfIZtOnCbnpWYf11oiYqdoZ+XgXV6g5qgmpWUVUuAgHqFjH17ipKRlYV3fWBnkKCjmIdiRGuWnqOfhGB3h5iok1V7kI6pdFE/eKamh36IfY6ZfntpanuapX5SW2hYaYqsraSXfEs9WZCknYpvTWR5inZ2jZltZWqGnp5wWnONoJ2bm4JmXWxqZEJluLSBfn6Ws7mGdH6RnIBshWdoXFGRpJiDeluDmppvXXGSnohCX4mZmZlWQXGNmKBcXWNrp5FrhaFxRnmQl5qohUJ1hYCTm6GVcXeIjJ+cm5WOZlKCd3WAfXaAmpKRmYd2cVxnmKCil5VrVG6fm5yhhVV0iqKpnUdbioSkeE5Fh6qqc3F/hY+de4p/aoKZmXxYWV1fbpW4r6WQek9JZpammXlYZK+Yel6DpqGAcnCQoaBpY3SNnpyZk3xheo1rX05/wrqFe4Sgtp2Hg3yEjnFKVmJmXEaJp5OPfmCJmJtzX3l1fXhCb5CYmpBDS3yMk5BWW2mQqJBZhKN1WnuMmJ6mjU+BgmuJoKCSaX+LjJignJiKWlGDf3V7fXB+nIqMmo93c2ZkkaKglYdqX3Ccl5madEp2j6KiqGVYhYijgD9Dk6agbHSFmJ2JbYOFaYKNh3ZZVlh1eavAs6mVc1pLdaWrll9Jb62ig2GEoJ+AcneRoX1FY36XnZ2Icm5zmpyMcVd8qaaJfnyPmIh8gX1+i3VeaGNiXEKGn5CTbGCNlZ52aZV0WmlmkZiamZBCT3+Rj4xVWIqmn31PjaWUbXBsk5iglH2MgWuLmo90YH6NlpeWm5N5VF6Nk4WOiWxsan2Xn5N7aFphiJ+hkHltXneamZaBWFGBmJierX5UdIWhhjpDmqqZg4KGnJNub4KBfJObgmlZXlx3c5rCtqiTY35iWoGgm0o6dKWbblKFmpqEbnyYnFYvXY2fmZmBdGuIpaa1hlprrqOCd4SspIR0h4R9l3RcaWJpblOPn4l6WFeLmZ5bcZp5VEt7l52enHwzU4aJioNNY5yfmHJYkp2hdmNKjZaclouKeHKNgoRsXYKSm5qRm4ttTmainJKOgWhsZoyeoJt7VkZYh5elkm9pX3+VmJtxUmWMo5qgrYhcboB9czpBn66RhYOLoJJkbYF6i6Spel9hZmNvcIC8uKN1WpWWXFidqVc3eaqWVVKKnJ2TaH6kmEs+bpOgmpiCh3p7oq+rd29/raN8dIeokXtxjIqMoHtZY2Fuc3KYnIh0VlqLmpVOeJR2TkR4kZubmmcvZJiUjIJLXZmbkm9XjZydfWNKiJaWi4GAbHCXkYV0XnuSnZiKi3lUVHinoJmQfmxrbJCenZZ0R0BvloyLi4JjYnaQnZpkW3STopqdpYRcX25lXzRXs6uChIKXra1odIB7j6epcmNkZ2RudnWgrItxcYWbY06arFxBi6yXWE6Dn5yRaYKjkEBZgpifnZ2AiHl8n66gaGuJro9udo2bgnN0kYabpHVbbF1qcHyZl4FtVWmQl49gfolwSEZ5kpuYg1JBeJack4FGVZaajWFTkZ+di1hIi5uZhnp6a3+jopBuXXiSnJyUiWpMaouno5mJfHNucJGgk3paWYmDeWd+m5dva2uQoZxnZHSSoJualHpfZ3ViWEiCwap7fISkuLBldH5+laujYlxhaGZ0enyNhZWdnoOIU1KTolBLmauKeW9tfoGPa4ejjExtiJWenZ2DkIOEoqqbaWmJqoNreImIgW5zioOZoWhVdFxlb46ej3hyY2uXlJGQho1rPUZ4j5ycaj5XiJablnc/ZpqZhFRgk5qfjU5FkJ2Xhnx8eZCjoJVjW3uRo5+ckVpObZ6wp5uHeXJvf5qljWxOebKZdmSMqJx+c3mVoo9Va3eWnpuShXRjko5rV1SUu7R+eoegpo1hdX1+n7uZYVdpbGlqdX6AdpejpJV9Vmx7kkhQo590mp1jXnyYa4qjo1drkIqdoJ5+gomGpKaheWt6lXZugHyEgXF2hoKUm2RWdGJne4SVimJua3WSk5GQiIxkPk56jp2VZDRmj5SZk3A2bZ2agE1xlZecjEhIkJ6SgoGAh5Sfno9bZICNlpucnmJNcq21qKCLdHFzhp6jhkhBgaebcmSKoJl5cXyVoF8/aIicm5x5ZmuEop+ea1GCqZh2gIudmINmgn+FoJV4aGBycG5vcnFxipuiopxzQnJ7c0FloY2OpI5OYnuXgJSfolFklYyeoaBxbH6Vo6Okg2NijX91h46ShXl0hIOMlmBQempneHR+c15wgYqLkJGOg4ZjQ1h+lp+RXDZ1kZOYk2s5c6CcfEl0lJiahz9PjZyUe36AgYmRkZBoe5WPdIebpHdYZpK9q5+IdIaEd3Shkz49gqORWFqLmpmEbIKkkEY5apiemJaAd3SNpq20dF58s5p0e5G0m3loi4ObnHVuamNycHl6b3NxgJiipI1RT4qLcENXkJWgmHVMa4edmJihlkdQc4SjoaV4anSapKOle1tjk494haeseWt5ipKVglRLmYh7bWd1Z2Jui5eSj5CGioFmSlmJl5aLTlCFjYmWiWFJdKGbdEV7l52YdjhfmpuVfH5+eYWSkZWFh6GWc4ucoHVgZXq0qopyd5SXeF6jn0dDjaiORV+Sn56LZoWpi0FVe5iem5eBhnWApbCcbHGPrpFzfpGjhHNzi4uinXdxamZucHJvbmp7kJeIhGxplZuTaUJOhKehlV9La5Cim5qhiTlQZoqknIVpbnWdpJqKYllqpJxzaJOuYVJ/kqymfklho6ishWaCgmhrhpOUkoJ9l4ViVmaLk5J+OGmZiYGVdVFRiqGYaFiLnqOTbzltpJ+YfX1/doqdl4qDiqGQfZObmW5jaWyCmX6Ch4aOYlSjnEhPm6iOV1SDmpOIbIyie0Zwhp2em5p9inaGo66QaWmVrnxnfZKTgmtkfoKflmxzbGZsdHNua3GPp5xuZ2GRpZeLYERYjqeomFlYbY6hn56kay1Zd5uiklEwapqiop9aVmqSsbiTWICXWFuCl6imhkRmn6WlgmuKkGxphpSUl3twmIRZW22Nko5yOXOYg3yVdk5gk56WWGeUmJSGbDl3oZ2fioGEeIOcmYp8k6mOiJ6jnXpoamhqf5OgmoeAUl+PkT9YpaN4jX5sb4OOaJCmiEx4ipKfn5t/koKLpamRa2uRo29ogpKPgmZMbXyZkmtvYmVvfHduboWUo5xuZ2iYopSBXU1fkZ6nnmFfaoaeoKOdU0BihZ2fj0wwZKekpaBSWnSirK+YYIiUYHKElqSmikZXnKOkilx9hG1khJKTnYBjh39RU22VnJZrO3eReX+VfU9ji5SPT2uWh3GGbDuAoJ6ghYKJbX2emIeGoqZ/lKiooX1jaGl2fpaenZJ/W3F4fT1spY58qIxWYYSWbJSjmFN3j42hoJtxe4OQpKSidmZ1jWhxh4uKg2hOaXiShWtsZm1ud2lqb46bootqbIuooX18gU5PkZ+io2tfY3mTmqWdVEBwkaSihEZSdqOgp5dNUHmep4tkc5SbcHWBkJ6UfE9Pi5qhh1t5fGlmeoySnXlVf4tjS2eQoKBePoaNYoWUf0dbf5CLS3GUgGWLZzyEn6KVf4GAX4Odj5R7am5olaqun3BhaWyEipafnpGGXnl8ZTt3mYubnndNbISZiZijkkVujIygoZtsa4CcoqOjd1xqkYF6ip6UiWlMeJudeGZsa29oc2hqeZ6lkW9ld6ivmGCCjk5Ii5+ko3h1anCKnKahTy5wlaemiUNOd6GeoJNNQoCim21gm6mwhnWBgpeNdkNVhpWdi2t1a1tog5KVnmBMgpN4UWWImqFaQ5WMXoOViltcdJSDTXmUeVuObDiLnqGHe3p/eYCcmI9ZPmZ1m624qWxhaG6IhpKXlomGe5GLYz1ZjZ2ekV1ScZOfmZmihDVbZ42ioZpxanigoqCgZVdsm4t7ia+pb01UlLCheF5lam1pdHaCkqOqiWdlg62wg1+Ikm07fZ+lpoJpYXSKo6ebTzlyl6Snhjo/eqGfoJNFP4mmlGNsp6uzj3OAf5aTglNWgY2bjXZ0ZVpriZmZkm9ebX9ka3d+eZJqXJyFXoGUln9ib5F3XYqTbl2QcD+PnZZ0eoOHfYOdnYFXTWp/lbSuj2ZlYmyPmox0eX+SnZaMWUdWlKehjVBScJehm5yjbiVeb5iik2ZgboOhoJJxVV6AraCCf5ShWEVpkqmkkHpsbGxjc3KBlqShhmRjia+wcV+JnnY9dJqipIJgYHuUpqiUX0ttnKaodCxFhKCYnZEzQ4mmmWBwpampf3GBfZSbf1pif4qZhXV0Y1Fpk5mRk5p9W0xdmqFzWnmclJh8Xo2Vm39jZn1+ZYWXW2aNc1eUnYtxhZONhY6YlYBhU2mAf4JwYWhoZXaOoo5mbX2YnZGBUUtjl6SpkFRhcZKhoKCgSShgg52hhE1QdaSio5JQW3aksLqdeoiRWktvk6Wdn66rk2xgb2N6l6KbdGOEnaOeW2GBjGhIhZqeqIBYZ4adqaJ4WkiAoKSjYiRNk6CWoJg3R4uif1+Qm5qodHV6e5qohVpoiJOUkISAX05giYiInJB8XzdhlpptWXuenph6X4+YmHFVbY+VjHlrTmqLdXSXm5aAgYqBhpWTkHZaWWyDelxbaWdpaYWSo4plboifnop7YEpmlZynlV1hZoqdnaWUQ0JvkJ6dflNUeaSgp41LXHykqqOMeo+TVU5shZyQm62yl2hecWV3j6GUcFeUupZqUFyAhWBWlJ2gqZBeaoucqpprWFCYp6qVUTRmmqCZoJtPRYaTaX+mnI2Te3l1eJapjl9ZgZeal5SPZFZib4CZmY9zVzVsmpF2UG6PnnxobImZkVZGfpqepo9kRWaHfZKWmpeBfYB+jZeYknZcV2mRnHxdbWtrbpSZl3RmhJ+olmWEf0tllJ6jmWhtY3mRm6eYPTl5l6eee2BggKKdpYVDU4KinH16ip2jWlVzdpiRmKmriV5hdW5wiaSTbGChu5FkUV58ilpllpaaqqBkZ4qcqZhwa2WNraZ/RmaQm6CYoKd9RmJhgaipn4J7fn12fYeemGBQdZOalJmOZ2lqb4iYmoZsTz+CnXl0XXNthlhkg4mcikZThZOcopZrPWqJgZWTnJCBgHp4jZihmn9lUW+cooJhb3uQgaGgf2Jvk6mrf2GKgllrkp6mnHhyZHWNoaeVPDl3mqSkfldWf6GcoIQ/Soykh2uGp662dlhxZJmTlKqqa1decXRxiaKJXn6xpntkTld4ilNulW+PrZhganKFqZRsamWWsKR0QFujop6Pn6qMT2Bcj6yqnH2Bg356e3uZl493e5KTkn9pZWZncouUloNwRkyOk2d3apiGZjxujJOdezppgImboZZiNHOaj4+UnpB+g3x3kZqmkISIX3+pqnxbc5illKGfeV92mKuqa2SOkW9li5yloX1hYXmQpqiMSkh6naSjdVJYhp6boYI/T5GmlH6Np6qtfW1jY5ucnaWhY15ld3dxe4tkdKCrnHZpS1F6iVKBkF9mp5FjcmZ2qpFmbmicqaF2T2SbkJGNmqGYaWNehKirdGCJiIJ8c3WgpquXhpGXjGJcXWNweo6Vk4ZtTmeOh1lvdKCTZjt8kpORZFGNd2yXoI1NO3qcmJKUnYh2f3t/m5+ljHqOj5qrrXZXd6imnZ6YdWCFmq6oXmSMlW5agpmioHdaZoWdp6SEWEt7nqaha1hfj56SoHw0V42fmouOo6akaWVkYqanoaaJS2hveYl6gYJelaWnnIFsRViGhF+Qj2FGn5Nmc158q49geFSPo5CElYRnaI2aoaCZeGNijq2rXGaPjIV+d2qdr6GQh5GYkHdmW2NhdpKUkX9ZVHuUdlxyjZ6NXkJ8k5VvTH2efm6LjXxKSYGalpaXloZ5dG6DkZCKgXB+naqvpWhVdaeelJ2KZ2Cep5h/UGKEgWBmkpmfpndYboyhrJRrTVOVo6WUamNtmJyVpIQlVJWdjpWelZmeWGBoTIimm5pZPXB+h5SEaXZnkp2lmotpRVuKg22alVtBnJVyg2Jwq5FgiGV1k4+Xp3ROYpygn56Wc2hilrmlQ3SXj4x/d2WOr5+Ph5CYkX1xYVw/aZGVlIJZUnuXa2V0mpuRYUN9k5NTSIuWe2yCg3ldYoGYlZebjH58bGuVlYODdGqInKapjFVchqmaip+DZ16lt4hhUGKDgFx0lp2grIxeb5CgrI1qWmCep6h/W3B+nJ2WnpVHSX17iaClmYWReG5jPGygnX44OZmxnJN2V2x2lZ6gnptnQluKnIqVkkNCnJeSpG1TnZZjl3NZkJubj1xKgaGekaGGcGhllaeDOnufkZN8amGDs6GLho+XkoKFcVE/cZaTg2dniImKa3J5nZyVaEyBk5dXRJOSa3KGg4Rra3WSl5WVfHt6bnyfnIWMeWaFl6aldFBgmKCVjqCDXnSwrIhhTmB/g1R4lIear5Nda4aYqo1uaWmZrKFqQXSXn5uUoqZwVVpalqennIqUhXheN2min6FzSZy0oH1fXGR/lp2cn5RgQ1KIoJiZhTxCkZyen2tCk5Rrl19Pkp6ehVdRnqeeioFfaGmIlZlqQ3CjqqZ/Yl5xp6WNhI+Uk4KMgVJFboCNfVWMq5d2cXV9o52WYl+Kl5BXTpmOZXuIgotpYHSPl5l/e418eoabkoWKd26EmqieYlNioJ+NipZrX5GvnXphS1h8g06BimmNq4lccmmGrYlmZ22nq5xoO2elnpaMnKWAYWpfkaqmmpGThn1ZRWmqq6eTc5W0nHZcVWGBmJqcm4RVVGOEn5+fdTFPj6GgnmI8kJyEjlJcl5+bgVZXlKiokVlNZIqttK9hTF+dv6eAbGBof4qGiJKViX6SkV5hgW90eG2Zp5xlZl97qJN/Z3aOmnBNbpqFbIKIdHhXZoqXlZ6Hko2AhomYk4ZybHqTn6KRW01on6KIgH1PjaSml3piRlmEgmmThlRnpYVidl+BroZib2ShpJVyYnqFg4uSnJ6SbWRfjqekjZGWjndSVGGmsJuKbpyrj3dhV1p+m5udl3tQTGKJnaOcZi9hl5+homQ3g6Gbh1xclaCbf01gnaShoGBMXI6wtqJaVFh8uqODc2NsfH5+iJSPe36ShFd6mJRwanCeqJNdXlR7qZBrfJGOl1s9fZuIcoWObFtYiJuXlp2IlpR5do6amGNQdn2TnqKGV05rmp18gnFZlqCkk35iQmOLgHSbi1NUn4hmdVyGrYJfelqSmoiSpHhSaJmboZ2OdWFim66ihI+Uk29SYWearJ2FbqifiXxxVk+AlZedmH1RN1uHm6WfcDVamaWjl2ExeZ+djnJEhKagfktpoJ+OYlZlgZmtspZiYF1nl5eFb2BsgHl+iJKNfn6Je1eEm5OCdmaXo4RdXlV8qHdhg5SVlE9CgJqDX4eRaFlhkJ2XlpNmdoVoZpWalFJKeXSKmYd1WH2Pm5R/eGhrk52hmI1eQWePin+ejUVRoo1/k15vr4dikGZvlZSamV9JdqKdmJ+IcGJiorONhpiRk3NfXl+Qs5+CdaSfjX2IX06CjZiglHJOQGWMmqimfjtMlKSlkVE3gZ+cl3hAfamddUx2nJ6CKleDp6Cpt5hTT2BmgouFa11kcnx7iY+LfIeXfmOUm5SMfWuJmnhsYld/nmxhhZWbiDxPippub4yJZ1pmlZ6YlIlXWm5reJeZik9TfHuWmn9pW6+vnpKPdGF9lp2bn5JYQGCRno6XgDVUnpWcomBToolpmWJdmJycgFBXmqGYjJpwbltwk5Vuh56blpRnVWGAm5iDkKCkkXuNd2CDj5mckGNGUXORmammfjdJjqeokUVEiaGamXY/e6qcbEuIp6V3QFePpKCqtp1ESmBcfIV/dGJnd4J5io2GfoF5aW+ZkpCOdV+Ah3FuXVeAjnlvipaZeC9fkJhyepGLaVtlmKKjm31sfoNvip2Wf01ddIGVmYhiXautoJZ5a16CmJybnYdUO1iOn5ubcjFVlJ+emlhIoYh3k0dfmZ6beVBcoqadhWFWa3qZnJlmjZiotJ9fSGCTi4B4mZ6jlIGTiWaCkpibj2FGSnaOm6mld0BUjaekgDpJjKCekWNAhayhaE6ct6yAUFWMpKKqsIQyVmZZbYiGcmBpcoJ8jZaLfZt4WHuckYeUaFN/f2VrW1WBmIRzkZeVajJtkZl+c46IdWGBlY2Mj3dvgopniJ6dhlZbb4eWmIRcVqqrmplvaGCDmpqalntMPmCPn6GYXi5mmJ+gmlJEmpmQhElxnZ+WdVBhnKWojExTcJmsuZpYh5anu5dbSFuNlXeMoJqbjnuIcWWJlJuci1tBS3aVn6GbcD5dkKKjfDZSkJ2fiU9Qka6fblGGq6uCVleCpaaoqnIyWGNZcIaQgFFfbYp+kZuQgJhpXImUhoOSYUt/fWOBbUp0mIR1iY+NZzJqlJWJfnl6e3aWmo1ufnBygYtoj5yXg19nZ4STloJRU66fkp10al2GmpualYFNOWOQnqWWWDBymqChm1Y8jaCagVpcmaCac01vo56ZjFNUaZesr41Qb5KRspFbTVN4hHSQnJmYfX6LbW2TmJmchlc9VHyYnqCaYjZklqKigDRRk5qYhD1XkqijeU9um6F0V1WErKWio380UVxVcpmagldSepWMlJ6YgYBVWYiPeJCcaUF5d2qQajxumH9+l4p5XTJnmJKTimFQcIGbnJd4gW9qe4SOoJ2Pel9vcYmSnIRLYayXkYdqZ1mGkpmelIdONGiMnqadaTRlnaahjUk6iJ+ajmtCkKWdcE12npqCU1N3lZyqrodQbpGAhH9dSlFye4CVmZeVeYKJdnWWnZ2ahVE3Vn6alZmRWDJrmKChezVXmZmVgjxclqqpgj1loZ56UUmRqaKjrYs5VlNZnMKqg11mlZWPk52Ucm5cWX+GcpSieDxtfpSUXTlyj32QmpZ/UTh0lpWVinlucYucoIB1iHJnbX2Lm5uMe2ZqgJWRkXtIeqagil9cYmOFjpyejm5LTHOSnaqjcjRXmaakjD9GkKCbmGxAjKaXZFCEnJt9UlyQoZ2ntYs6YoyBd3JcRVd0fYqam5aQfoRqYHqXn56WfFM5WIadkpKNVjh1nKChdjZjmpKfhz5el6qkdTZ3rqWEUEaZo6akrJs/SU+Ctb23iVh0k5OKlqKUd21bWn12Z5Kgeztoj6GPVTZ+jWmNlpGATUB/mY2NhYl9cYqgkG57hnVlWnGUn5mIcmB0jJSReWpVmaGnh1JcX2qIkpmaiV5CVnySm6qiazRXlaqlgDVTk6GZlGNEi6qYXVOcraF3WV2Vn56nsYI6aoWBdGxaUVRyd42ZmZSHe5tnW4Obn5uUelM+XoyjopyNVD59nqWlajBvoJSefzRkmqeibzWBr6uRWkSInJ6gqZg7QF6htrq/jF1rhIyPn6mdg2xbWXxmZY+dgTtjk5uHUjyKimGNlY90R0Z7mZGDg4h6c4iogGaFgHJ3cHZvm5eBaGiKj5WZhmR5n52kh1NfXHCJlZubi18/UnuTn6aeZT9ilKaecTFak6Cfhk5Ol66YXFqjsqZ+XluNoKCnp2BCb4F9cnyBbUBsfJSYl5iEfYpUX4aanZqRb01NZJCmpZ2GRkmEnaWlVjB/opCOcTxtoKOhajCBraudYzh5oqCXoIk5QW2ir7Owhl1rjZKCfpSUhnNTXoFYYoSVhUBkjZd2QFGZhG+Wko93TjhylZaNfXt4bX2YaW+BfHB/f4Vnf5KAc3yQjY+QhVuPoZmbfVZjWHOSlpybg1M+Vn6XoKCXXT1tmKOgazFjlpycfEFem6yYZlGIpKV5XFiHpaGinF1UfIR8cH2RT0B0h5SblJR3cW1PZI2bnJaEV0Zfd5asn5qAPk6GoKOmT0OGnomPczpzrKKiYS16qKiTVjiApKKRoIM7QnShrK+wgltvkZ6BXGyCh4hSeo1bZYORgUZtgIFhQnmahXyTko16S0N9lpOCeYSHenN2dYqTgW56fpiXjI6AdoeVjoqBdV6Pm5mXaVdnX32Zm5uZfk4+XIOanp6TT0F4maKhbTBkmpiVdTdlmqmhc0N2mZprT1SQpp6doWtZkot+h6ySMEeHk5Sbmph/ampUV4idnJR3TD9kgJmtoJqBRkSMo6SpW0t5lYmKWkKMqqKiWjB/oqSJR0GQpKKOo5RAQWuTsKy5mFxukpp/W3KImpVijpNhaoORfT9xfWpSU4uXj4qNkYtwRFqDkpJ3epKQgW5ylZmgjm5zd5eflYp/cYKUjoh+dnibmJeUYlhuZICboJ6Xe0k5X4mZkJaHTUmAm6CfZzRtm5OXdjponqmlbTN7pZ1xUl2Yo56grnJblIaCrMOTM0aFjZWcmJSCbGVRWYiXmo9zVDpllo+ToZh1RFGRoaipXVB1ioh4OV2hqKOXTD+Tn6CARV+bqJuFoadTOl6PsKu5pF1hhJBpWnl5fHuBnJB8c4GReUN2emZMXJCXj4yNjo9kPmqGlY9weI+TeF93mZmajW5ka5STiYp9bXKMjIp+foqcm5SMZ15qZ4SboZyTc047ZZCdlpSFUUqCnqGiYTN4m5GkdTlrn6edXjaOrKJ2Z2yUm5+gq39fkImZtbqwPEKDko+WlY+BcWhTZ5acmY5nUUx1oJOFi4pgSG6XoKWnakh0mZNyPWSgqKSRTF2ZnaJ/RWyZrZRzoKVQK2Waqa62k2BYZHxmW3NwTXualoaNdH2VeU5/iXdQQIGWkIOEkYxOP3eLlohsd4mLcFqAnJeUhHRpdZ+TiYV5b2FziY6Cd5KXl5SJZGJsaoqdn5qRcE1CZ5WkpJuAS1OFoKaiTTKFoZGXZzpxo6WbYT2OrqmIaWSFnJqYp3ZDhIehsLa3O0aCmZSVk4uEfW1HcJahnIhhSmiGmI6cmY5cQ3WZnqKfXi2ApJ9xO3GeoqSaYnuZn5h/RmekspBpnps8MHaaqq+3j3RfYW9oWWxiUIiNe4OHfoCJk5GcnIllOmaRloh7joQ4Q3+KmINrfImDaVyHopaSfHVvhKCVjYd7cl5who2GdJSWlZWBXGZvcI6cnJeIXUpYbpmmoZl2PV+JnqSdP0KQnoqOYkJ7paCZY0uJq6aKcGyBoJuQn2g3cYKhqq+aYlGAl5iWlI+FjYNMcpKhm4plRmaRjY2rnYxZSHWVnqKfXTGGop1nQnuBk6WIdY2GhnZ5S32sq3tkqJQoUGyQnZieeo9tY2thWmdcaJeehXZthYaInp2emYtlPGmVnJF/j4ExR4OQnYNseYmIY1+FoJiNdWdgjJ2YlYd9bGJ0hYuAaIeblJJ5WmZxc5Oem5N7TkVof56qnJhzSWmNoqOhQVWJmYeRYTuKqqGaYFqCpqN/am2LoZuLom42boGeq6yqkU51k5SWkpCMl4BCZIefnYljQ2mXjmqRlYxjUHeRoqOgUDSHpZZaUYVslZl5iZ+YZ2ZyZ6Ooq39ag4lzgWWDj6OgcYlmaGllXmxgZ6y1hWlygX2On5qdl3tOT4eWoo99jXItT4OSmX5tcouOYDdplpONdmdjkp2WlIR9bGh4iYp6a42cmJR9YHd1a4ucmo56Sj9siZiloZdySmqUo6anRFh8jYh+Q1qep6GYX12Kn514Zm+VpJmJpYg5ZoObrKm0j1FpgpORj5GHaWlDXoumoYFhR3ijjkpjmpuNaUlunKKYRD2Nq5taZ3lumZGhoaOacV9pbKmmp39VaKKvon16i62hgYlmZ2xoYG5dYqmfem9zf32KmpiejGJSb4eWpINyjWwyWoiSkn90dY+aZyVTl5qMeHJkkZqRk4R8bG9+i4yLf4iZlI51Z4Z1cpGXl4pxTj90n4mLmYxpUGqXoKilVFV7johqPm2lpKKIUl6dm5t2aXiaqod8pZpDZo2dqamxfVZedoyNkpJ9XIFfYJOpn3piSIekezxtoKWbezZZlaOWQEaRqJVlfV5pmJelop+EX1pqh6iinXVabqWsoIRtg62kjYZlaXBmY2lea5uUi4h3d3+EkZWcckpadIOapHdsjXBLZpCVj4B3epGaaS5emZ2SeWdYh5GLf39/anuYk4uPiIaUkIxxbHlsd5qfl4daTVuFnI2LjYJpW3mdn6SeWz2FnpVkPXampKSET3GcnJ54X3CgsXpnppI7Xo+aqa2vcFRSfYqMlZWEbYhmX4+pnW5eTJaYZ0V9naecdjpemqSZSEaWqnxzik5gnJ2hpZ9gVFd+n6iflm1gcaOpoYVzg7S3lH5mdXNmZGdZc5SYkY6DdoGAkZWOYD9UdoSaqXxyjXVVcpOTi355gpSWazRbl5aNfn9bgpOUe3+Gb4Ojm4OHj46TkIt2dnhofJihmIFPRG+PkZCkmYZmWHqbnKGUTDaQo55eRXuam6WLbISWmYh4X3qrr25mqYQpYI2Zp6etSERUhIeKlZh6caShgI2NeHRfVqSVW0V/mKGUbjdhnaWXRE2fpHl5gUZinZ+bpZFMXleCn5+YiWZrgZ+ll3lreKe1pIVseXJkZGVqdICRjIiFgXt+j5KLXDhLcYWNo315gmpae4uPhIOBi5SRZz1klo55eohkiJiUgoGKcYSelnB+kY+UkI16eXJmd5KfmYVRQG6VhoimloBlYHqYoKOaSj2PoZRRUoF4lKBygZCBcWt5cJWroVZmqXg0bIaYkJSOUDxaiImMk5FfbLSikKSXWHRiYKaQUEyFlZ2dcThmnqiRQVufkH2JdD1xlqCcn5JZblV5qaOIW2SCn6CddmNpi6i2roJnco1yY2R1c3qOkIaJhoSBlJKJWDZEboaDd26Cdm5xjJOSiH6Ci5aPXkVtmJF3cGd3kJWTgoqJd4adl2lvg5GWlZOFXllpbIyhmoJnQ3mehlmDk4t3anOQoKSPO0eSpo9NZn11lpKFmKWaX2ZvhKalqmNNfoqSjn+Okq2cVDplhH+NmIhRbqaJlq2cY2dZd6OMS1KLlZqedkJqm6yPPHGfcYaedjt3lKGcl4xMbmCCqZ5sPF2XpaOVZmR/qrK6rXtedqeBYWV/jHyPj42UjIuAkIh1WDhDco53ZnOEeYN3ipCLhYF+jZaQZUhslpN3amCFlpKRhZCLeYmdl2hcd5CWm6N/VVVsc5GomX5/TYekezdvoJ6OdF5wmqOHMlKZqpFXd2h4l5Onn6KJY2Bnhaakm2RKeKqwm4CDlaaXVzhsioN9l4Q8cJuKnaiSZVJWao2ARliMkZafeU5pmq6KRICVZ5OdeUNpkaGgkmw+ZomWpZ5uQEaZpqWKYmKHqa+9oH1Vfqx2W2SJmXyGiIaNkIeRlop3WTVQgJ2Aa4qGd4Fqeo6JiYqHiZiQcVZqlJJ3bGOFlI+OiI2FcXqJjGlWgY+PoLJ/Z2BmdpeslnWBYJOYZkB/oaWYbElqm6WLNFeaqYBvf1Fzl5qjoZ1vVV11mqiekF1PeKSpmoCGmayqVkx5ip2AgIdadJCPm6OUY0dYdKKSSlmJlJSPk3VZiaCNR419aJ6he0pnkZ+fkF44Y5SipqJ0UFmWoqSBXWWNr5qLinZPc4xpXGmOlH2Hi4CJkouTlJGJTS5ieJKEb5qJd3Fpfo2LoI6MgpCMaFd0kZCAgW9+lI2Ri42RenCAkoRpmJqHp7h9c1Zgc42iim18c56PUEiInKOTZTlunaWONlyfpnJ6gERuoJ6dqIlCWl+NnqOah1theqKnm36Gk7K1dF2Gk6ORcXJucHaOoaGCXUdVf6Cijmlgf4CTrZxjhHx8a4pZcKSmckVzmJ6hh08raKCpqJ51XWial5t3WW6Ur3ZohXRUbGZaXW2PnoWKhXiSkYeRkZGARSxkeYh0eJSHdXJpg4qHl3h+iI6GXFZ6lpGGlm56lo2XmYmQfXeQio+Ip5yImqZ/eFZfiJWBYnVzeaCNQkSJlZ6QYDlzoKiGOGSmnHd+c0Jynp2apXlGaF2IpJqSY0l5j52ginp7gKWxh2CJmKKRXlBwd3+Xo59YUkhbiZyhoIdWUH+cq5tmim9mnYVLcaKhX0eFn5yhgkMqdaiurqN+XHCimp94WHSenmt5iHlVb2lZX3uXmJydem2Mk4uSk5J/P0xrgZGSiId6jIhthIaFg3qVjZGJVFJ5mZOIk26HlI2Wo4uJeW6fso2Gq5iKlKCDeUlfl6qQWHJniKOCPFCQlJ+ZZUJ1n6qAOHadgYGSZEF8mp6an4JKcWCJqp1xNFOWoaGSfYKCn620fVqIm6SOWFOBkoaeoppHTEhojZyel4llQHyZqohdjWRkp41Cap+cWFKNnJ+ikT4vfJ+kopp8X3KlmKl4VICyq2xtiopnfWRWZ4WbmqKefVl1fH+RkJKDaI2Bho+QjpB4nI96kYqJiYaYko+RW1d/mI+Rh1l8kIuYoIiGcnC6uoeDlpCKmZd+flNqoamNXGlagJd4N1iRkZqbbUt4n696PouQapadaEF7mKGblXJGdHaRppRdOmSeoaKJgIqUqrC4YVaJnaaQUlOOkIuenH46S2KEkJedlYhaTHiYqHhbilhzpoY+aKGbb2B9j6KhrF48cHuQnaKLWUx8nql3XI+ysHhtgnRvhmVSaYihp6eYe1V2fXuMio+ChpCGiIiJjo95k5V9jYmEioiZoZSGYGB3k5GfijZQd5GgpIaNeFGZtpKJiIx2kpd9bVJ4oqKLYGpsdJVyNGSQj5mWeFdtmq92RpSBbZubcENulp+fjlREdJGcpZdmYnubo6OKhH+Xp6uwS2SToaOETlmQk5GXj2k5T4WWiHeZk4VQVX2ZomFpiE5/pIE9baaciXQ9f6CbrHVMaG2UqKmST0d0qq17WouwqWpWiqaXfVBba42gkZqXc11/fnN9jIyDgo2Le4KNkI55ipWIcmdobYuWoJSHZmJxipihkz9AXZSmkoGUllWQt5uHjZ15gZeBYliEnp+GYnJ1hqSOV16DkY2OoHddh5V7VZRmdqagbklymJ+dh0s0cZqkpZZqd4qXnZ92anqZq4JaSGCGmpdzUmuVnaOcg2E+UY2WdV6alXtDVoeZm3x9dVaJoIE5bKaejWwvfKOfpX9OZ2mXpaSEUFGEq6iFapOZhFFfqb7DmUhaaoGFdY+XfXSFe2x5jo2Gh42KcYOPi391g42Yj18xTHyHjI2PeGJkgJSWj0lAXI+VfoWWk1ZaqaGLmJ+EcpyNgHyRopZkY3Vzi5yjmGhUbYKaso5hiW50hHxPg6WhXkmCnZ2fdUY6faarqJduapKclZpTPYSZnl1JUlxgd49+WIWWm6iWgmI7UomaiFmPn309VYuboZ58XGWZpHw0eayYklwwfaSgpXJMYGudmp9+UlmNqKKUan9wfEdfuLm0hldeZXRueo+WhXqJemh8jYqHiYyLcYeNhG95hYuRlXA4RW+Ok4uVmW1hbpOfj0ZEX4mMh42Zej0xg56NmJ2DX5KTiIyYoZFHZX12ipuel4NRTIubsIFaj19ypHxJfKOXT1WQnpyfdjo8iKetqZd0Z5WgmKJNTpCkl1hQZWFng56gcIqboqebg2I+U4OVmWGMp3w9V4Wbm5NrWXKbpHEvgaqWjlU1hqafpndUXHWbnqGCVFGNqqidfn5rgERsubm0e15eYYCCc3mUgICUgXd/jY+He42RfYeLhHSAiImOiGhBRnaIlI+Rn4BRZJajjEpDbpGOiZKSaEI+iaCOmZyBW4eYg4ubnYA8a3x/jpubkoJVSIOZqmZYi1Z6p4FFd6CTUGOSmaCjkENJfJabnJN1ZI2amaNDXp+wol9bgHVrf5yUdY6mq6ecgl1AW4eSl1yAoIJBVYadm5NrV3mYp2ksepydiFU4hqOho4NeWnScqqOESE6PsK+ol3RcW2KgsqeqgmhdWJSkeHCUfIKQjp+KkJOId5CUgoSPeW2Di4KIf1g9TYeOk4+ClIQwZZWWkGFAkJmIg4uQXz9GlqWQnaF7aIaJhI+ck2M6XniMjJCekIJGVoGbo1pngk2IpHo/fKSVdmVrjqKgpm1Xa3WQo6OFX4CLpKZAZKKspmlnnbKljZyLa46eqaCZglRHZ4yZl1ZznIhGU4KbnZRmWIGgrGUrgJShkVI4fJ6hpX9eU3WdqKOERk2Js6+ul2VZVHS4ooOWjXBfTJSvg3aWg4WRi6OGgIR3a4aSjYN8WVRyhn+DeFFdhI+GhoB5iXw0cJaSlYhyjJR5eYp9WEBLmKKVoZ1uZ3+FipqXgFk/WoyTfoaejXZCW4eblU18e1GNoHk8f6WXjGM7jJ+dpXxhZ26aqKR8YXyNqqlgdqKpkVZtsrm2k56MZnp6mIh7e1NEa4+blFh2noREWYOUl4ZXW4mTsHQyhpujj005gp6eoXhZVH6fqKiCRkqJoJKKfGRsV2W8n26DjXVgT5GrfniVho2Yk6GBdX59dIeYnohzTElwjH9+c2WcsaGJh4Bth4FBe5WRkZiBf4Nyg5B4TENip52PkI1lV3qDk6STeldAZI+PeoKbkm08XpGbnYd+YWaVn3Q4gaiYi1U4iqWfoHVWZG2coJ5wX3uTp6J8fo5/b055tramgZiDZ29vg3aPmXFFZJSij01/on9zZnGIlWJVc4d8h3E2h6CijUE9iZ+hoHRWWISfqad3RVmXpollcYOXWWa3r3hkeFhXbpywdXyXgYiYmJuGlJeUgoqPlYFvTE5ujIh5aWCgrKOXj3tniHlijpWRj49nb4N/jJN9SUp4oJqTe5WAXoOHnaKRe1hCX4qai3mZnW09YI6doJVvVXehoGk5kaqTjUU8jKWgoWxUXHudmJpzYHqXo6CShHBneFKKsbWnfI96ZIyMe3yjlHpIYZScdUiDnIiVe15ybnWNlId0WGBplp2giDtLkqGgl3FVWYmgp61tRWeUqItsdoyUWnG7rYJhaVRvjJyoa4WReXuVmpyGjJSPeoaTkH5mR2OBf4J9W1WSoKCakn1minBgkZSQkox4YoqTko96SV6Vl5iOgKOXbXyJoqKXeVZPYYeYknqYoG5EYYqamolmWH2dnmM7jaaVhUVDk6afoXVcXn2dop9yU3OWqqeakHFfbFmZpZieenJxZ56gfHygkHZRYZWUWFCIm5CSgVRabpekopF0U3Kcm5mafz1VlZ+il25VV5CiqaluTnKNpYZrc5CeV3u6sYlsaWWIl5aZZ4qLeHOIl46FjZCLeJScj3tQUIeLe4WQak14np2VloGAmHk2eZWUkY+EapSdopB/Tmajo5+Ee52DYX+eqJ+YeFRaaomXi2CLmndCXoqenY5lXIOholU4hJieg0dCjKKfpXhcWHygqJ5wS2yWtKyqk2FPVX+qmYKRhG5yap6qg4Obk3trU4WDTVyXm5uXckthfpWhoY1bY3qbmJKYeEVplaKlkXpaSpejqa58VXWSqXdieZ+aRnrAro59Y1+FlJ2aX36LcnWMlYiCh4V7h6SghlVPcYSBgYmRekJpnp+bkHWAo4IybI+ZkYJ5bJakpI2GVG+pqKKDfqF+Yo+eopaMckhdfY2bhkuBnHxOXomam4hZYIyiplU+i5ihikU9iKGfnnNYVIGep6JzT3CQq6SmgEpSYIyxo35+gWNlbJmgiYyXj3p0Y31/WnKjnJ6XaUZjhJifoXQ/boGYlpKZeU5lj5+ZlZBeRI2koYlTcIaWn2Ngi62SOF/CqoV7TXKRhJePanOHb3qNlZCAgn54lqCfdzhqkISBgoSHdUV+nYx0gXKDoow/ZZCUjoN1aZmlnIyAW3WwqZlze599bJajlnp8gE5ego+gg0qHnIJzY4ORmHBQZ4+JqmI+jKChgz1Dj5+fm25UWoqfp6RsU3qUm4JuT1t3aZKyqIJrYlFjfKWqjJmcgXFsg4V5VmeinJmQWkZvh5mdn2A5c4qVmJGWg2BPepmiooxaQIqqlVtQqqySiWdrkqiVUjmjqnprToyciJWRbmSDdHiQnZ2FiHRTh4d8bHiMjIOAfHqLfFSGpHdMdnyPn4xXYoiRj315a5WYp5lkW3Omr45seZh1coqhm4uekWxrepSge0uLnIOOZG6HhVtrgYZzdllNkqChfjNQkqKjk2pUXY6eqKJlUXibopd2S4eMY5SwpotOP16Cj5qckZ2cd15wioR6Xl6WmJaHUEBwkJicnFc3epF7gpSViGRCeqGioY1WP4yqk2har7SXgmF/nKqTUTGJp35kWpeklZ6UckFZenORm6KXg2laXnN0jKWfkoF5dnt8XXGRqHZEV26QlZl5WH2QlJB7Tn+fqq1mSGeMm5dzkZNrdZOPjo6jim9wfpWXZVSLl4mWc1Zka4ygmIdvUGqKmZ2dejRbmqCgjmpTXZWgqKNZN3uVnpmGV42KZJiwq41EPWmKlZWYkJaHW0l/lIeDaWaXnJeETDdqlJSbmE9DiJxkYpmWhVtIiKCZnY9PS4qSkm5ZrK5/X2OUqq99OVqlt4tYWZCimJ2NcUI+ZHuSm6KZeX5qVnRmh6KZj3pyaGlkb5qap3k7V2uJk6B2ToGTmpqDPnScqKpiNmR+k5aDlX5rfJOCgoyfhWx8hJR/TV2TmJKUbkZdfpmioYttVoOhlpeYbz5omJ6kjWdUW5mhqadhSoCUoIx9ZJuQXZ6yp4VEQ22FjpyUkZRvQzyBkIV4XXmZopmBQDl1lZOWi0VXkZ9nWJ+afEVRkZ+ZnZBRRoOZnW9PoK5nOmucpql1PWmxupNbU4enmp2Pb01GYIqPjKeZgIJKR3Jmi5yXkn56blp0kZybo246ZnaEl6NqSH2Wnpl+NWqcqqBhUm+Cl5SNhXVueYKFjJmbinCAhI1jTHedm52UXEBoh5eioHZOaISclpGYZ010maOdjYBSUZyiqKZaYYGdnHt+gqeGR466pX1JUIaNfZWQlZiFcE9cdnBMa4+Xm5uAPTd5l4qMhkBsk5xeXKGceDVWlaGfnYVNQIaipnJQialvOG6iqLCBRV+ktJZmTn+uo6yYcFJHYZqJWqmXh3g3S29ukZiQjoJ5Y05wh5ecoGg9ZHN8mJpbQnWZopVoNXGcpax1V3B5l5uRgV5idICIjZKaclxxgYhkXIiinJuQUkJuh5qhnVlGdImZlZKXclVhj5uYnYdTVpaklmRMko+Vi3R/mKqFLm6/nHphXpiYi5eZnZuWlmpXd2ZVhI+ZmKCHPzh8koiPfUp7mJhMapiXeTJbl6Sgn4JFSoqhpWNVkaV5TXufp61/SmKYqpVkQ3qwurGUZlA/baeLaIeVi3k8UGiBm5mTjn+AaUh3mJ6VmGtAW22DkJp7SnuTn5ZuSYycl6l4S3Z2lqGRclJceZSHkJ6bZU9zhoJaYnudmJiDRUl5j5uemE1BfI2PlJGWf1pKgJ+koYJXYZWpilNkuKyRhoCFlKeMPlKnoYN2apmdlJudo5+akWpeb2FufHydm6B+S0d+k5B6XXqSno9IbpibgUBVkKGgoXk+Wo+dkktdnbB2V4ilpaNtSGyLk5xYO3CcsrKWW1M/fqiAcYOOioFSVGeGmpeXi3yEb1mHoKWdhWZFXYOXnqGOWnaIlZ2OWIebjql6TYB8mqKRa1Jah5eJkZ2RbFx4jX9RaHWWmJV9Sj54lJaekklIh5NlgpSWglpGiaGen4NUXpadjmBlsayGg4ecpK99OUubso10Z5CdlpWbpKSill5gZmB+Z1Wcmp9zWFN9npBgW52doHpBd52bfkpMlqCinGc2a5ukmFlglKtlXpGpqKVoPGuQj5BMOoCWkamXUVM+i6J/ZYqGgYFwW3KTm5SejXt7X16Qn6Gbk3RLZ5ieoZ6QXW+AmKimVW6Qf6Z8UXuDo6qJWFFnhpuLj5N3XVuLlXtMZ3qcnZV3Pz16lZScikxbkZpZcZiYeU5UlZ+YnodQX4yMmF9hsKdicoCgqKljL2m2sJBxWIqjk5qenJ+pfk1pb2l8X1mXnp6EcGBfm4pRbZycn2c6fJyegEZOlqKim143bp2pqX9ieoxda5ijpKZlOnGPi3xAQIumkZ6SUVBKiKF8YoiGfX97VGOknI+fkX91ZVuQoqCbkXNbaJiZmaCMTmuHoKOlZ2mMgqCFRWOPoqtvSl2FmJOKkJFxWEx6gWZKboiZn5hzOESAlZGRf0lyk5xWa6CabTpjmZ6bnYFTXYqen1tOoqdaaIKhp6VsNm+0rZRzT4mrqqihinl5Q09+iIVrWGiMl5mPi4JRZmZYhpmZnGFBe5qYfz1WlaOinmE3bJ6np4ZccIdUb6afp5xdVIqJgHZBR5CYhZiXWk5KdJp2c4mXhoZ4TzxxiY+gmoJxZVyGoZ+agHJebJWZlpBuSW+PmZ+njXSBgKKRQWOYpJ55XnSXnYKNmpWMf1tXX1pKfZKYl5x1NkKFkoWPeEd/lJZMcKCXZzBmnaKgmnlEW5CjpGBVkqVjVomjqq5zO2aroZhuTXytuqmkmGROO1+PjIZrVmWPmpiWlYtUVVV5kZSZklJJd4qKhUFgmJ6jnlg+c5ejpYRZZIFegqqhqZBJcJeOi3lNU4F0hp6ZaVJJX395eZqmmZR/VDdEgaCjnoVnTVZ+maKYcnJcc5SYmIFWVH2el5yolIWBfI+GQ1aXq5uHaXWYkHqWn5eUiWFcYVdnhY2am6F7O0eFkIqNZl2GoIZIeJiVbDZomqGfnnc1YJOjk01nmaloTJGjpqdqM2GYj5RdS3iSpKmmlWdNQXSYlYhsVWaOm5qTln5EXGuHlpiZkVRMf4SPnEZimaGjl1FaeJaiqoVZYXt7oaakpY5GdoyUmXlGYHFqiJ+melBOV2l3fquroJV/VTVKj6Oio4VVQFeLlpqWeGdedpCYnXNSaYmhm5qpkoB7dW1mQ1Ogr45+aYqknIiYoJ2Zi15gYFt7cXKfmpt/TlSHlY1lYpSYoHlFfZuaeD5bmKGim2Qza5mhg0FtprBaQ5Kqp5xcJ2eJkoZWTYyTkqKgimxMO3einYZpT1+LlZKMkWc/Y3CGlpqXl1xMjYR5oVNbl6GnkUZfeJagqJBjZGZtoaemo4VOdIOVoIREZGpmf5mpfVNTVWt8haytpZl8SzxYj6SfjXJOWnWNfHqHlmtjaoWenW5ab4ygm5iahXdubWFbRGewrYh8cpStspOVo5+ihE1kYmSDUWGhmpyBZVODoIdWdJ6enGBFg5+XczxZnqCjlFA7eqGolF9mk51IRZGop6BaLGqOjHlZVZShmpyYgnBKPXuUjndjTWqRl5eMi2JHZGuMm5mVj09bnYFOmnppj5+njD1ed42bpqGHa1dalqSmqXtOeoOct5JLZmNkhJude1pUVWx5k7WwpJF7T0Zok6aaelxgqJh3YH6ln35xcIuhnWxicIudmpqRfHF8iGRXSoC7toh0dKGznoaSkZSgdlBtdnRtO2mYmpqGe2VZknZShJqcmlBGhaCbdzpdnKKhmU4+eqKpp31gfoQ8VaKhqJ1aPW2IhGxZX46Zn6GZbnJKSHWAf2hlUn+ZkpKMkGRXXWeSn5aUiE5rmnY0f56HiaGfhEFddZKZoJqWaF5oh6CspG9WgoeguYxLbmRlg46Id1lXV15xrb6yqpZ0W0V4pauUZ0lxq6SBZoKin4FxeI+giF5lepScm4ludIKZmYBrSoOorI54bY6VhIiYhniJcGSEiIBbPGeQlpiPjoVGXWJ0jZealU5MgJmPdDlonKKjmU48eaClpHpYdIE9c6qhqIpUSWyQkGxVZXOOo5+UaHFTSGl3dGhqXY6ZlJGMk3VjTmKUnZODcWeKkW0ybqKQiqCYbTZdh5udlZqSXWNmiZqoiUddkIqUtJVeeml1k5mCa1hdXV5uosS1qZJpd1tcjaCaUT10o5xuWoGbmYFveZabalpfiZ2YmYNjc4yiobWCTXeooYh4fKighpKei3aSbm+OiIFuS2aSnJiVln5KVmaKkpWaiEVUfoWQgEBwmp+jlUhQfJujqHhWaX9bmqekqYU7SXKZlnJaammHoo1jaHJVTHR9cmxpU5OXlZGUl39gRmeSmpVccIiWlGkwaJuTiqSUYzpnlZuWlZqJXmFlnZ+XbT5pjZGUkJGRnXaFpKaCYl1jYmdvfcK3p3xelZNXWpysVTZ5pZhXUYqanI5rd6WVXltokZ+YloR/en6frK13aX+ro350gKqNhZWah4addHuak4JubX2PlpKOlWREX3GNl5mZjU9UiXyXlD5vm6OlikdofJyiqnhccWt9qaelpIEuT4SVqX1oaWeSpotTZnlUU358bXJgTo2WkpKXmohURm6Pm5FQdpWYmmUraJOViKOZWjxzl5uUlp6LYVtzmKKeYUNujqyyeYKmpnuIqqeTe1xlZmhydJytjnJoiJ5kVJivWkCJqptWTYWdno1ufqKOX2x5lJ6ZmYCDdXudrpxqaYeqk29ziJiAjZSQgpajbXqcknttc4KQlJKKi1JDZXGOl5mWjk1cm3R6m1Brl6KqgThofZihqJRtcVBjpaelpHUoZJOctIhxbX+epX5SbXpQY3pudXtsVZCYjpGXm4JLR3KRoZVOdZKbll8xcZubk6OOV0d4lZyWmKKOXFtqlqWYTkd0nrStc3eonHuSqKumi2JlaGZ0cml/kpydgI1RUJKnUEuUroxzZm+GhI1shqGMWnODlJ2bnH+KgYGfqZVsZoaqhGh0hoaGlpWMfZajZ3mGfWxub32TkpSJiFZRXW+Wm5mWhEVuoW9HmIJ4kaKkgTdoeY6cpp+Ha1lkm6SqpW0wgI6js49xc46fn2pRcHFLdWxgd3tuWYyZiJWLfG5nT2qWpJZbfJKajlo5eJqYmIFuY3VyhKSSnqSTWVdwmqaRNE9+orCnZH+yj3GitampkGhma2dycmpxl6Ojk39DbHyWSVOgonaWm2RheJlniKKfaneIiZyenn6BiISjpJ50aICYdGd7en+Ol5mNd4+bZ2hwbWd4fYuVkY6KjWBfTW6YnZORdFSDkmU5i52Li6OabzpmfZmbm5yLbHFxi6GvmmdEi4qmrYyAgo6il3Vmbl5vjFtrgHRjaJObf4FyaoKNXFCFoIVdgpCTeFlIhpuQcV1rg46Hg15+qaiRUlp2namdQVuCiai2b4Gvb1qXmZSllHFobmducm6FnKKjnHc6cnl3P2ekjYukj09heJp6kJ+bcHWSiJ2enHJnf5CioKd/Ym2KeGqDh4qMlpJ+coyUaF9gaG15eZSWko+NkXJePnCXm450a3aXjF8/f6KMjqKQWzZslJyalJ2AZXtzmJyghFtalYCLc4+foZ+pkI6AcGmNklN7kHFvdp2Wj15agp6ZYUp6dXNoipSTWlhclqykaGJujY2ZgTh5q6iPTFN9nqesemuGfZWjbX6Ob0RJaYqgk3Bob2dvcHJ/maGmkFRIhIpzPlySkKKZdk1qhJqVlp+XWWV2g56foXhndpajn6h2bIGPh2qCpqOMm3ZcfZSAY2ZicWpcaZSTkpCWlnlRPHaUm4NXfZCXklk7dpmPjaSQUz92m5mUlZ92PG+AoZ6Se1lijp6UUImmm3WOfZKViZOWkE9ziWtzhpiTkGpgjKKfcltzWn9/j5SOUE92laipdWFtkZiaZ0KAqKuVREOGl5+pimt8iKWPaIuLfEVNhJmchmtoamdub32LlY2JcGKPmpNsQkqFp6CWX0tpkqCamJ2PTmReh6CdiGtpcJqilpFhe4efkF9ul6mamnV3qaV9YWdpbm5Nb5aUjpCWmntTW3aRoIFOf5abk1IxdpeTjqSQTEh+nJiWmKJ5KVd/m6SXfl9knbSsTYWqlEdTbJinnqCUhUtqiWxwjo+UgU5mlp6bcGFzYoSOkZGFSU6IkKJ/aGtzmKSeZUF+paqMP0mLkZuob2d/oMGha4qEZFJhjp2fiWhqaGtrdI+mmnJoY42mlo1iQlWNqKaZWVNqj5+fm6JxTWZxl6CRZF9xkKGglmFZiJKssI9se5eYlXiIq6OFbGJncnVTdZaUi5CUk3RlbH6VpoNTfpObjUw9gZ2dmpp6UF53l6CWm6V3K1h2naWKfGVuq7GnT5GunVtIb5aoop6TgE1ihmd2kpCWe0Fuk5WKRmp7Z4aTkJGEQlOHk55da4Z1laKbUESHo6+DOliTiIWMTXSMqrmQY35fSWFmj6WjmW1sam5ugJOkm25pZ5iiloNfR2KOoKifXmFqh52eoJ1XWGWBmp6ObnF4oaOinFpdiJ2qsaF1gJWajGeKpaSSc15rdnFNZ5GUgpZ5bHF0YHaVqIJghZSXhUxFhJqSiGppc4VwjI6QpKd4Ml9/n6eBWmJzn66oYYWgm2FMcJKhoJuVhVJReGiBkZGTeVRvlpZuOXiFWY+VkpF4QGGLnZFgYoh9lqSZQlCJprF/OWWai2VkXZ2npap9X3pbUmJog52co3NtZmlsjJqkkmhshqekfn59TVOPnqSiaWBgepWYo5xWUW2PoZ6CZnR8np+kmE9ZhpumiWl2i52efWSFn5WSeV+AgW5Ha5yUfHhqdZOKWF6DlG9iipOOY1ZZk6OIZV50i46RelKPrKh1OWGBoqybUVBngqm0W36SnmxPdY+anZmSh1BNcniMkJVyaG1ym5JUPHt/W5+UkI9lQ3CTnpRiQ4WEmqqZP1iFpa16Nm6lj2NoZ6alnJ9rXYVfWWdok5qdpHJwY2hynqSUc2Z1p62ZZICOTkqKn6SidnZnbYqbpZ9TSG+SpqSES2h9nZygk0pSh52YVVqUpK+dZ291lo6Pf2CHgWpHeZuRi2dkjKCWW110Z3VzkJaMTFVunbGgaGJ1j5GabF2TqaqANVWJnKmpd0lkfI6KcoyTnnRdj5mYl5aQgEVVe4STk5pYXHB+nItVQYCAeKGSkYlgRHSQm4xbRYaPnaGAMmOYqquNQ22gh2FrcZmPjohYXIJaaoBsk6atoXVwYV98paqKaGWEqbKBZIWSZjx/oaWkg2pkcImfp5hPQm+VoaWFOkZ6nZyflklKiqORU2+jqbGQaWdtl5eQe1d9fWJUiZKQhWdpk6GaaGZuWIeFkZOBQliFlKmWbmF2l5+VW1ySp6yDLk+PlKOmb1JmmLeKboGPlW1ok52bmZmUhkxWf4WWl5pLWH2KlI1UQHSJlpaWl4tWSXmYoIZXRoiemZdpN2ydqamqa1yEd1JqeJKUl4tfSmtZbJqGiqm0e2FyX1yLpqOGZWKIrbVyXoqcdjl4mqSihl9eeZCkp5BfUXKYpKh1KEqFnZaalEBKiqKYWnKkpql+b2JuoZuOclt9gFlwj4yQfFlyl5mNWGpuU46PkJF5P1yLkaNhbHR5naaYV1ONpK1zJ1uTjJ6eT2Z/qr2HZnSEmHRpkqSgo52VgERPdYycoYQ2ZoeNj41MP3OWmZOZmIdCUoman4tVRY2ilZNsUGuYqqinelR9d0hoi5qdpZhfPlJYZIKYp7KoaV5vWmSSpJt5YYOapqNhX4SRZ0eCmJ+kgFpkhZypontdUXudpKRiIU2PnZOdlDZXiqB9XIidnaRwYGVupaSQdmRwemJ+j42SeFd2kpJ0Snl1VJGQkI9zPmOMmY5ad4Z7m6OOPlmRp7JtJWyYjIl8S36UrrRfZniFmXlljpWZqJ6bejlTcJifq2w+e4qRi4dHQHWXnI6QmYRGXpOZmH1TUpSglY51ZWuUq6iZa1Z6bTxlrayfo45bN2abioKaq7KGXV5tVGeQo5NxWo+9lG5RXYGIW1aRnaCokFxrh52rl2lWV5WnqJNUK2CXnZadlz9cj5NodaKclpduaWVso6mWflJYcXODkpOAbmR4lo5hT4B2WZuSko9hR26Vn4hXYIeDnKiLMl+QqLRmLHudlIRqX6+po6BFbX6Cl4l9m5+lp5SVZjphZ4ajoEpfiJCakX9GRnyanIF0k4JHaZueiGFdcp2hlY95YGyUraidYV17YTNjsKicoYliQpC0r6Kapa97VGFwUmSKpZFuYp+6lGRRYHuMWGKXmZuroGNmi52pl25qYpKqqIJFYYmanpaco3Rkc195oaShlIJ2dWJcmKOcdz5Scn2OlZdcam6AmYBhV4F1bKGSjotRS3mXnI9RT4qJn6qBMGOUqLBmLoKniXdza6ObmopEW3p2i5ySkKuuhW+ailhVVWJqaU2Bk5SZkHZBUYydnnhUjIVEZ56fe1tmjKSfmHZkXG6KoqqfXGKBXjZ2sKOckoFgUJ2osLGapqpoUWJmTmeLpIliebWse2VOWneNUmuUd42smmBnd4aplWppY5quonQ/XpygnI6bp4xwbVWMp6Wij35+fGRSlJ6ZjGJbZICWkpNma3KGln9gWH59jpiTkIhQTXqWmoJNUo+XnZphNXOiqq2IOXaUfXN4hJaPj3xJRGR1gJqSiresXHimqm9BVGRZX2mfoZyXk3E4WI+Zm21Pi4JDcKGkfkdok6agj1VaX2qElamiTVJzYkyOqZ+hk4JUXJ+osaubpKNiT2VqUmeAkGRsnqygdGhMUXmJUn6QYW+jkmBwanKtk2JuZZ+qn3VKYJqUkYqWn5R8e2F+paWbin6JfVtblaOorJtwWIKUlIVgbH6KjoNdUHOQlZOZlYNDWYWfnoFPUpSgl5dVNnehqamlZV6CdHJ2f5Oboo5OQV+Eh4RwY5R9VoOapXtCWHpmUmeYmJmYl2w1XZGZllpTiYVGe6WjfURlj6WfjU5ja3SKkqujWUpvZVWVo6CXdnBGfqimp56epJdeT2lsV2SChFSQqqefgGtFWYKKWpCRWk+Yk2ZxY3atklx1WZKikIGLhGhqjJWdnZJ+gWaHp6aTjoWLelB0mqiyopd2ZJOYnHVXdIOJiXtTTnialZCWl3k7Y5KanYBKVJiglJJcN3WeqqmLZlp+c294oaCio4xPRouun5J/Yl9RVYWVpItBZ5txQ0iInJmZlWYxZ5Wclk9ZjYdOiKOeZkJ0nKKhjUNgeo2QkayjYlFlWG+loaKTbYFnj6mimoyYl4dlXXRqVGByeWGQn6aciGxCXYmHZpqWW0qUlW9/Z2+tk12DZniTjpSoe0ldmpyempN8dmKOs6GLkI2OelOGmaawn5RmZJafm3Rne4mPiHdjXXmYl4eMmXZCcJqbj2pVaJ2ikpJeP3WdrKiMUGJ6bm97taqhqHQ9W6WytLCLb2BRV4OZoXxBfJp3VFF/m5uamWM0bpagkUhdjIRVlp+UUEaDpaWcfztdfpWXk56RTVZjYZeooKmbiJWAgqCimImceGVelK2dgmxCZnOXoKGem2hEXYqahZiQVFCXlo+ic1GfmGCQeVyPm5qMYEd4nJuQmpODd2GRpId7lJeOiG1xcpGwoY9jUXmLj4F8gpCViXBlYoSYnWxpk3dBd52beGJfiaOiko5WR3eZq6yIQWl7bW6Isaadn1Uia6etubOFZ21XZIecoW1AdpuKXEBqkpqXmW0/aZKfgkBoj4hlmaCPSk+Jo5qRbTZjg5qjnZuCRVdvdaOmoJqSkJB6h6CeinqTfFRNp7K0qp9MWX6anp2gl2FBV4ahl5iFREuOnJ6fcUaSlmWWZlqQnZ+EVlCZpJqIf26BfH2MkG1mh6Cjnn5kW4GxpY5wWVdTe4uRkJGSh21uZZCYm2Zaj3c/eJ+gbVZvmKOejWNWVHSLoK6EN2h7aGeVrqOhj0AgfaqvtqZ7ZHRZZoScjllAep2TVzprk5eHhGlGc5KccjxvkYyBmZ6KRVSNopKQYjlnj6Skn559R1NweaSjoYaAkpGGlJeZgHiRhVBHpbKqnZ5PT32cnJ2bh1dKXoWgnZ93MUyPoKGcaD+Qm3yQV2SWnpqAVVORp6KPU2F9i6Cso2ZxfqC5oIFaWIWfnoRpYF9Td4+ampOTiXR3a5CWklRbjXVCg6Ojbz9xmKaggE1fVWyJl62UPlVzd3GZqKKifjQmo62rqJllYHVfdJGaeENOhZeTVj1vlJeGalZvmJuecT5ujY+Rk5KCQ1SEkZCMXz5tl6Sio5t5RVN0jKSgnn97jpKhoJiWf3iTgUY+oq2YjYdISYCdnJ6XfVJMYoqdo5tmLWGWnqGgZzuEoZmGXGSYnpp7UV6Wo5+bVWN2jqewmWB7go23nWpLU4aSmX5lbXVcdZGQj5CTiWprb5GXjUVhjXdKi6WfaEdzmKOgf0ZiaYCOl66eVU9wgHSbpaORVzc8nayopJZmXHluhpqXbDpWiZeYW0R0k5qMWE+FopugfDlrh5mYlYlxQFKIj5B5ZTxlm6GdoJNqPFd5pKmhm3iCk4ubo5uUgHyYe0lTpqONhHY6ToKamZ6Xf1RFXYacpZ5vM12ZpKKaYTJ4n56Kb0+Kop98TWabnot8WmJ+kaWsjWiEk5KZkF5HVYSTnYZogIxldoWNlZSUinV0dZSbi0BlkXhVmaCVUEuFpKGiekBkf5WOk6yZU1dqf5WrpKqTTztMlqeopJZlW2dkkZ2hlGZUhJicYUh0lqGLR1mJnJqcbDtviJefiW1pSHaRhYCMbUBqnaKYnIZdQlR7o6SkmG2CmY6dopuYf3ecfE5joqGNg3M1VIKRmaGWc1JIZIuap6Z8Pk6UpqSSUTR/oJuXd06FpZ50TW+ZmoNkZHqemKKukXGRkJB4aV1PXYSUlHtmh4xyhJKLkZSVjn95c5edfj9skHVjnZ6HRFSOpqCUaEdugZmcmJp7R1xne6empa2YVDxKm6WjinthXlxemaS2sZ5igJmaZ051kZyKVGSJmpmZTz9xjZmZYF9lYayTaoSkcE1xcJier4dORld8laGmlmaHkY2hnp93UnZ3X0aEpaWTg3A5YYWRm56SZUhQcJKYqKh+OUiMp6eSSD+JoZuZdlOBpp1qTH+jnX9qb4memaOul3aTkZB1XVFJZoaYjnVjeZKEf3p5i5KMiX9wbJCbaDx2kn93nKGBQV2Ro5OLYE5uiaKjnJ1tSV1keqynoZR/c2hUoZ+gfVJdX1pYmKSjnI9piZacb1eAc3Z5an2PmZmVPUx9i5OOWVxtkamOXYCneFtvU5miqZVURWJ0k6anjFWNk4uboqFvV5CBX2OXoqWWgGtEaYSTmpyRYURLdJCaqKZ3PFSKqaOFPEiLoJySY0mDq6FnT5a0qIFsboSdmqSngnSTk4xsa2xIZ4SQgnVofpSEk3RrkY17enBmgpOYXzt5kYiMmJl7Pl+Sm46KYFt0l6WioJxuSFpviaalooBbf4CHp6CdeFthXlVDlZyRj3pkjJWaY2SXdFhncpSZmpmSPU6AkJCKVVuQpp17VYunmXJmVJSdpKJeSG5yl5qVdTZukZucmKOIUomRZ4SinJ+ScWFGaouVm5yOXkFLdJSeop1zPFyNo6N6NlGRnZ6MTEqPrp1rT4qqqIl3aHqfnaKhfIWUkYVhbY12epCPhHVlgo+HlnJtj49/bFl/nZmbZD91jJKTkI9zOl+FjpF/XFt3maKjopVpQlp7oKeknXlRbY2oq6Ghe15jYVtLl5uLimxUipqYUW+adldOeZedn5t3M1WIiYqCT2Ken5ZzWpKfn31mTY6cn59jR2Z5lIiKcjxpjpydk52NQGyFaIugm5uAcWRPcJWZmZuGWkBReZefoJloNWSUo6V8NVKTmpeGQlWRqZ56SHGZnod9doGmn52WkZOVk4Nlf5SCh5GLkH5hgpCRgVpykpSAdWWJnJaaaTtzipmdk3tmO2SSjoR6YlFyo56bmYZfQlWCrqmmm2ZLaZKlpaOSamFdY1lXmpqIiGpajJuTTneRdFFMd5Gbm5pjMmaVlo6BTVqYm5JtVJGenoNhTYqdm5ViP057oJuOe0hniZmcj454OGV2b5OZl5l4cWZaeJeenJqEWUJUfZmYmZJdMmmYoKN5M1mXmJODPliVqaWEOmabm4FlVImkm52gmZeMhoSNvJxmjZWPlINYgZKPbl5wl5mBcGqJmJiWTkJ2jZmebWdhU5iKeoSXYlJ0mZ2bo3xcTFSFpKSolFNEapapqqFuU2xVX09lmZOEimdoj5eRZnyJb0hLd5Ccl4BNRXuXm5R/RVqUmo1fUZifoY5ZTY6hn45kREmHqqmYdExpiKCimI1jNGNzfpyclpR8dGRbfJign5Z9V0FWhpuSkYtZNHWbnqN2M2OYkZyGPlyWqaN3L3apoIljRZCen5+nlG9UT3+ru6VXiJuOkn1eg5KOcGNthYx7YWmNlpmIPU18jZuOTGVhfa6IYo+gYlxsZp+gsX1cYF16maWrkkpGcZiop6R1WXBcblNzn5F8fmBvlZOQkIaOaD9Ld46bm2w6WYyVm5Z1PWuZmoJWYJaaoZBPS5WinYloSUyUq6eaZk1tjqqioJpVOWN1i5qclIt3dmddg5qfm5Z6W0FajKCgmYxWPXmfo6htLW+gkZ6CPV+ap59vMn2vppNiQ4eXmpukkEQ+VJevsb9ggJaAjHxmho+TcmmAY2dqYoSRlZmDOVmEjpOFUWCApaB7V5Gkd2tlYaCeqI5eVmt1naajez1ReZqfnqqIVW9dclNhlItyc2F6j5GQjYeLYkFTeo+clWQ0Z5CTmpRsOG6em39TcZWYnZBGT5OimoFjRk+apaOYU1V7i5eeoKZbPGVykZiZmIhxeWhhh5yemZF1WktekaWmnYhGS4CepKZaLn6ikY11Rmqdo55uLXurqphjOXedm5ObhUFDZZ2prqpYhI6IjnhiiI+TbnqTaVFce5eamZd7PFqEjI+AS2ifoJhoWpqlmHNdXJubpZheUXJ+mpOQYz5WfaeflZx/UHVka0pfkoNvd3+Lio+PioSGYkVYgJWekF42eJCSmJRoPHKhnHdMcpeYnIk7WJKfm3ZZRlSWl5ibYF6Si3+JoKl0QXBwiZqUkoBzgndmjZublYVjWl9zk6qgmYE8UYWfoaVRP4iciY90QnOmop9lLnimp45ZNXqgnY+YgERGbZ2mqqJjjI2NmnlYiJOPhIOLaklLfZScnZhfL2mRi4t4SHKfmpRlY5WfmHddV5WanpJiTmeEl4qMbkVbeqGfk5JnUJeLgmRkjIN1doiWkYyQhYqDYU1ciZaWhk9Qio2IlodfR3Sim25MfJqfmXg5aKChmmNXU1OPm5qchmyWiIGRoKRqS3lpgp6aloN0hnRVipyck3lgW2OAmKuemoFESomjobFVS3uTiYtpSIaroKJsPXqfo4dMQIihnY+ejlRMZ5GpqLGWjoqKmXplipGSloKEZ0xQe5GZl4tQOXqZl497QmWbmoxfWZefmoFZWZOcmolkR2KLqaCQc0xegqKgnZBSXqalsXxQfYN5eISSk5F6bpmHY1hpipKReDhpmoqBlXZQVYqimWVbj6ClkXM9b6qkn2xqXlOTpZ+Ue2uXiIeYoJxxTnx6iZ2ZlIN1e19Rh5eaj3NeUmOSj5WjmHlAUJChpLNWT3SJhnpXXZynopVoV46dnIBFWpWlmoudnWVIXIurp7Kpi4OJjmRwjo6RjX2AaW9ceZKblWdBVIqYm5NzPG2al4JUYpmen4dRWZmgnoRgTmyXrKmXZkZcj6mlpphKYKOgqHlQeX92eYaSlJdmVJiHZ1hsjpOPcTlzloKAlHdPYZOcllljmZeQh25CfqSjqH9tX1WKoqKVZUuMh5Ckp6KATICSgpiUkIF9flZhlJyYjG1ZU3OfkYGNjGNGa5efpKppS3GZkHBMZKCmo45VW5ibnX5IaZannIGdnGRCXJWlqK6cjHxsd2J2jouKioqBao9mdY+bklk5aY6Vm5JnOXqcmHZPdZaZoIRPXJugmnxYVHieqqeTWkRll6mlpaRYUpugoIxscnx2f4iNkpxtT4OAYlBplp2ZaTl5kXd+lX5QYoqUjVNplodmiW5RiqKnm2F6cliHpp6UZDNvgJyqraZ9UX2Ti5WSjIR+gFhrlqCbhm1fY4SZjJqVjVxDc5ueo51jLnyjnnFIbZ6iopJfdZecmHpIY6GsmnyalEs8bpanrrWMgmpeaXB9hYyLioZ6dYdifZOdilE2eZKVmY9gOICemnJOfpaYnYJPYJeil2ZYUXycoKGPSVR5iJmcpaplQoKano5ob357iImHkJxlSX+Mbkxlj6CfXjyJi2SAlX9GX3uThVBxlXlejWxckqKqd0t+fmaNo5ecby1wgJ+usqVyVXyWkpaUj4WAh11wlaCciGheaY2RiqmdjVlGcpedop1fMoOinmxMdoSRootyh4SPfnNIdKmlh3+hlCxIcJWXlp13altdaYOMhomLlpR9ZlBbhpaahU1Gho2QmIxcQ4GgnGdLf5ebmXRRbJihjlBXUHKUlZmbZVx7g46UoZ1eTIKUmpJiaIJ3hIuPk51XSn2Sd09niJWeW0aTi2KAlY1gXXOXgFJ6lnFaj3ZekaOlYlVzhoaGoqGTWTNthqSyvKxwSnGSk5eSkYqEhVZhiZ2ciVxiepOPcZOWiGBNd5Sho55TNISjlmFaf3GOm3eDnJF3dW5nmqWkhoWQgWJ0c5uSnploa1thZ4WQjImHrLR+V0ZojJKRdTxok4iIlXZUUYihlmFUjJ2hkmlUgaWlj1BTYXmUoZyZgVp/goiYp5puWoCMmopaY4F9fYeYl490YXB5Y3B8fm+Ob2Sag16ClJiAXm+NdF6Gm2Najn5llqGZUFx2iYqKoqKLSjhykZ6yq4llS159kZSOkIiEejxai6SghFNfgaGRSmOZmYdnT3aao5ZCQI2omlxmeG+VjpudoaB8b19voqWhi4h9l6qfhJedqqJpa1liaYCOjox2qKR4Vlluio+NZjd/mX6DlGtMYpihj1prl5+hiGdViqWlnWZQcoGVpJ2SbFJ8gI+eq6J6Y3+JmoBXVXOGgY+XjJOWf21YZpqfclZ8nJmZfF6Ml5p/YmZ+f2eAlU1ijnhgmaGUWVxrg4yYnpqHTzlwk46McFVlVVx6jY6QkX5+dkFek6igfFZKhKJ9PWaio5p5OVmSpJU9RZKolWR4ZGeXkaSenI90ZGJ+pJ+Zh4Z+oKuehpedpaRvaFRiboSOkJJ3m5NxTVZwkpONYDt/knyClG9ObZSciFB0moyChGVWlqKnol9icXKNpp+QWE58hpqqsZ1xX4qTlohZVHeHg4SDiZqLeG9cbZWZb1N9maGVeV+LmZZuVG+TmJF9aERpi3h9m5+ecV1qa4udmpd9UDZuk5F+a1toYFt8ioyVk4R8e1Vbkaifb19MlZloRXqep513PFyYpJpDSZWng2uIU2aWm56jmX9nU3mZp5qShYmDnKedbY6crbh0ZFxrcHqJj5WDlJN2S05vlZ6UVkKIhm2HlXRJaYiUgEx6l3JpjGJZl6OqgUR9d2mRqJiTXlt/gKKtuJ1nUoGWmpVgWX+JiGN/mJeMbmJke5eQcU9siZ1xZm6Im5JPS36anaeVYkpphYKWmqCdbGRsbpWfoJqARzZtmKCRa1twaGKBhoqVmId9dU9tjZF6c29em5hYOoCZoJZvOGKapJdDTKGif3CFVWObnZmikWdrUX+cmpKIfoSNmqaWUIGQpbl/XVtzcnqKj5V6f4yIZEtpj56aW1uSfmKKlHZFYn2WekyAmGpjkWZcmKSnXUN2gHeSopebXVx/e6OywpxkUnmRmpdgXIKKf1iGlpaEZ1Vwi5p2cF94boNLY4SLm5BBVoaTnKKZaEVsjIeWmKGVXFtkdpSgqZ97RD92pKSOZVR/mnyHiouSj4J+blmLpJFfd3Fun5FOP4WTnZxvN2icqZFCWKGTfoB+U2qVnJqdlHdvUXGknYh9eYSZnZxkT4KTpLaZWlBvhoeQk41ycoqNZFNniIyZcnGXgGCHlY5pYHmXcViIlmBhlm1Wm6SgS0RqjYSNp6KHR1WFhKe4gmtjVYCSlJNeVneLbVaMkZOFaktlkI5ocXGUiGY3b42UnH03bICGnaKXXz10nZSTmKOVZ1lkdpqhrZtgS2qLra6NWladq4uCgI+WjIZ+bGOVq55nbmaBo4lFSI2Ump53PWyZq448cZxwiZeBU3GTnpqTkm9vWXylmHJyfZChoY9JW4SlsLmcWUtxoZCWkIqLeY5/XYqIcWOKi4eYc2CNlJh5X3KIbWKSk1Jpkm9jn6KKREZikIeVop6BSFiGh5StUVdoYICSl41YWXKEc2mNkpCGZ0daknxWan2Zk2g3fJOUjmBakXdilp+NTj18npuWmKKHaWRlfKKmp5dTSoCUr7KGTF+oq5SFgIGTkpCDZXGfp5RkYFlsjoA6UoyRlp98SG2ZsYo9hZRokpqET2ePn5yRd2Vvfo+hl21xfJWipIRQYI6pq8CLUVF/qJGIhZeafYFbZ52WYWKHmpuWb2WTmJdzXmqFh3KCfkBzj292n6OOSEFbgJCenJl6S1yFhnl0VF5saIGTmJFaZH+DdG6PkY99ZllylXNcb5Kdi2E/fZOVbEWDnXpgi4p7UE6EnZqcm511ZGtrhJaTjYhNUISQp6xtN2KpoYaInH9+npR6YHadopRmVF5xnI1DWYqUl5GPa16GpYtDj4Jnm52ETmSMnpuRZVtqjZ2hmXpyd5SepH5EWpWppZ1lUlZ1jnx8jpiTgXE9bJeQZV6JmJyJa2eRmo5ZUICcnJ16Wjx0in2QnaGfV0NdbpSemZRzSWCJkYxyUF56foeQlpJec4eBb2uQk5GDeG99km1lc5uZkGJEfZOUVEOPlnVhhoN+X2WDm5qboJBoYGJpnp2Kin1IV4qKm5RaO3yumoGTpI11nolwaoahoIJhTFV+n6GHZGOEgo+rl11/gnlqh2Bto6N8UG6VnZ6EY1Zol6WklXxzepmUnHIxVZeqnYFUVFxrZGGElpOeillAfph+a1d1e5lTaHiLnIVBWIiXn6WOXz53hImamqOUUE1kfZuhpZx0QWSOn6V4TFuWoYiOlpVneIZ/bHKUkXptfo+Jhml1eJ6dk2hRg5OaU0SUkW11h4SFbmp4lJyYmHFjZVl3pJ6NkYRQWouLjH9VT5iil4eYopJiZHF0f5Oim11RSFiImqGfg1NPgpqumlyIcWeagExzoKBsUX6dmZ97XVV1oaqpmn92f5+VnmkuaJugkoZXUl1uZWGIkJicmEtKj49rcm2Ibm48coeTnXdRboeTnaCTWTqAkYyYm6WKWVJmgJqjq5tnR2aWqKdzO2iwp5GMlZJqhYyAa2t5iG5YkqeVdm50eaSck2Rhi5eRT1SajGB7iISKaWB4lZuibztraGWMoZWNi4BVXomKkYlcV56jj4iYn41gaHZ3hJuillZMS2eMmp6WiWJBfZmqiU6LZWSniUZonJpiV4qcm5+KWVZ1nqShk3p1h6KUpWUtfq2mkIBTTV17XmGLkJmdmkVTlHtccX6eilc2gY6VmGVfhXV+n6KOSDqFoJeVnKaJZE9jgqKmr5FTUnWdsLBmQ2+zpJWQlYRmjpV/b4FvZmNmnKWXZGJdeKiReGt6jpduT2+bh16AiXN1Vm2Qm5qmazlsW1eMnZmNdHNZXYiJjIFmVpuliYmcootkcnp2iJ2de1Jtb32Plp2UiFlFepincVKLVXSmhj1onpprXX+PoKCidFZpfouYm4N6e4OXplMvkq+pmH1NSl+EWmaNkZ+snj9mlGxTcomciFhCiJOUeVJ7mWtolZh9PUaLn5uZm6J1YEhmi6KhoYpVUHyir6pfUH2wl4qTjXlvp5BxepeSblppnaePW11Wd6qQaHyTj5dXQ32aiGKCkm1aXImfmZqiWkFwU1yWn5mKfXxoXoN/gYBmXJmcf5CgpYNge4N2jpeRZlN6i5GJdKCRgktQfpejXWCNTH+jgjtupZmIb0d9nZqlg11laI2ipI9+dnqirWE6jKujlnxplol3RWqLk6KfgEJ7jmZfd5iZhVFJhZSOW1COl29liYVzUFyNnJqdnJVmWkpwl5WMiXxOUH2XqZdaUpmpmYaRinlqjH5yh5eRdlNik6h5XFxVeqR1YICUlJdNRIKafluGkGtYZpOempqTUE1uXGWZn5R8kJB7Y351gX1lbKKVhI+fnXFpgHuCopuEXVl5jZN5UaGQf15Uhpedanl6V4efgjdspZyMajJ6oJughF1qYZKhn4p9coKlqHhDi56Sk36ZvMGQO3CMkI5/aWGFiGRpep2WjldNhpSNVV6UjWxuhYR8ZW6FnJudpIBhXEl+q5yNj3dOWoqRlXhUXqidkoiNiHJdZnZ9lJeSgUxch5xwbGJSgJxqY4WTmog5VI2ZbnaPiGpcaJehnJiLYmZ2b1yVnolyko6BjpmBiYVtiqCVj3Fwj3l8hXeSqZaCXmV8h5iARJmXj4pkiJygnX9bZZiifTV3qZiNYzx5o5+egFtdZpeXl4h/bYSkoIZNeoWJjo6tt7N+RHKKg3R6kZaId2pzgJ+bkFpeiZaPUWSaiGR+hoWGa2p5lp2ahFhiV0mJqJiMk4BXYo2Ng29RYKyfi4mMg3ppdHqDlI6JimNdf4Rra1lQhI16boqUmHYwYpKYdHmUjGtfapijp59+cYSLYFqgmX9phISKm5mFjoVpl6OWfGVyoJ2NiHqaqJqEX21+gpWVR4+gk4hkgZqckW9WcZukcjCBqpWMWT+BpJ+egF9UcZiZmYh9cIakoZlqf4GLiJSwta90UmhphX58nKGOZG5mhqOVhltwj5h4UnKbgF2ChX+DWmWGmZuiZkxoUFmUoZSSgndgaYmEgHdRYKafhYyUinZqfH6Clo2Cj2p8iHpibVpRg5eCc4+Vlmo1bZOaf3OOiXdmh5eNh5N5dYWPTmKol4Rvh4yQmJKFkW1Xi56cdmh1oJmDgIuoppyDXXd7gpKTP4Gdj3Jbg5ucj21YeJmmaC15npyHVT6Co5+eimVVb5ilnop+domsqKOHgIWMjJqrpql8cIV0k5+ImqKMU1xUhaeKbHSGj5RiU3+bfGSHhmxkV4KZmpyia1lsUl2ZoJl5X35fbIWFgXJSbKOVfJGaknFqhYGHkXt/jGl+i3VjgmpKdpaBd4eMi2YzZ5aVjIB4d351mJ+Ta4RxdIWMYYSlknxshIWMlpWNjV5chJShdml0opOBcZKtopyCWW5wiZiVOnSbilhUg5ufkmhZf6GoYi98k6COVjd5np+giGJRcZmknYh/dYSuq6uQdIOKkKehfpeGgJCJm6yQmaB9W19ShqV9aYWVkJFfU4Sce12LjWZWZpifmZyaWl9rVG6foZZiW4RlZYKDfXBVhKGSjJKZmHF4hHyGjmyLmXh7hW9vjGZWgJN8f5mJeFowbJqUlYxkUV51nZ+cdYdyb3uJkZ+dj2pjh36Ol5KMfVFljZKTdWN2p5F8d4Kcj4J5XWZrjJyROnedhkVThJaYiFdZiZeqczSCmqKPUTZ+n5ycf1xQe5mjoouDeICckIlwc4SGka2YZoGIio+FmKqHkJVubWtRhqBtZ4SUl4hSWYqZbmaPhmRab5mdm5iJW2NsYG+coI5VYYJ3eImFgXlnoZ+Ui5Kdj3CJh3yCfmqPnYZ8e3uVj1pilot9jpiTgFEzd5eVl4qAdlaEop+Ae4l1b2yBi5qee1VqgoqalY2Lc01xj5KZdVt3oYlugX+GeI+Uc1JjkqCSPX6igGxjc4uWak9uiH6MdDaDnqKJSUGDnp+bfWFRgpuln4V9eY6eg1dQfIuAjaynbl+DjouGnq5/g4dud2dXh5FzbomVmHZNaZKUZ4KSg2Rcb5+inpmAbnh/YWmfmYFNZoCHoJ6IhodspaGVfpegknmKi3+Cal6QnIl/dIudi1Rsl4ljjZSQfU04hJmOjoSKf012ppNugYh4bGB3lKWeckVggZKakoSMZlR5h4uedVpym4NufHyBeauWgF1elZ9vQ4CchZh3XnVzb4eRhXZbXl+UnKCGTFaMoJ+UdWhZhpyjon95eI+hilpbhIqDk6qofVB5jomHn6pufHNndVdVh494cpGVlGtEc5SXcnuThWldepqeo5d4dIqLTGypln1SZ3qPnJaEhYZlj52cf56pnImAgYaCX1mKmIxraI+ZgVZ+lYlejZOPcko6e5mUhYOJek12rX1thoR1fXl6bqGbXjZglpSbkIOIU12ChIGWclhZfn5veHyCfKSTgmBelZhHUIeZjpaATlZulKSijXhRcJyZmZt/UWCQnKCWbWdhjJ2looB9doeggVdahpSNm6usflR/jI6RlZlcf29lc1pUhpZ9d46Uj2JBeZWXfHqJhnpvmJeGeIh0eImKRXumk4FfaHOQmpSBgn1qipiZd4GNkIWBd4qFVV2BkIhEYoiUbFmDln9zlJKPd08wdJeYjn58fVtdmGtzhn90gYONcnB8VjNsm5KWhYpyTmyEhoSUe1pNa4JuZG98h5+Vhm9UiXQ+ZZWcmZhzQF5+laCki2Rbep2Xk5d4TGuSoKKPdWdgj5+kqYl5c4ulcE1klpmPn66te1eDgoSUnZdSfWllhV1dg5R8e46Hf1k2dpeUjoRlaW9/m52VcoFudYeJeJydkXdlcnGOmpGBhn9xkpFza2pncmt2gIqMW2aAj35BbHx9VV+JlYJ/kZGLd0tFgZWTgXuJioNNYHqRmYV0fYKdoIdkTTl9npSRgoFTTHJ+gIWYhVtJZnZrU1+GkJuVfXNie1lNgp+enphoOmSDmJ+kckdngZeXkph6VWaOnpiQjmZMi6GfkIB/gJKfVkOEopWPmbOqak98goqTnIxKcm5/ilJgiI17jJqLckw3fZeVlIdiXViCoqGIfYdwb3yHkp+aiGFgdYOWmY95gH94kn9pZGZxcWB0hpCPX2t/kXlBb3poT2OGlo+Ii5CLb0NbhpOVd32TkoJKSZybpZFydHucop9xQzR5nZSPjYlQTnGHgHuYjmFFYm1rXWiTnaCEbG2CiFpUeqGdmpFaPm6GmZ6gYDtwipWYkZSGXFF3mJ2ejF9EiaWPZn2jpo6MRTmMopeQiKOoW1B0iZaPmoVFaoabhUVbjIN3lZWTeEg6hZaTlYaId1iMo5hyf4hyaWaClJ2aeVdgeJCak4N2eHt9hW5hZGR2cWR6jZyNXWp/j3NEdHhiT2qLl42Jio6NYj1riJSSbnmOmHNLT6KZno9zZ3GamJF+RzBplJSTlpJQT3uRjH6QkWJIbG5qY3KapKOCbHSKh15QaZaZmIdTPXOPmZ2bWTV4kHuHk5SLYEVxn6GejGBGh6mKdHyqsJKDOFWWoJ+ZhY6jWlBzkp+Un4M8a5GZgkJflH5ikZOOcENKjJuKhoSLdUWBqn9vhYV0bWR7kaeXblVmiZeakH50d3iChGdfZl9zcWyFmJN9YG5+kHhWgIt2WlF4lJF/gZGKTDx7jJWIbHiKjWdPcqKal4d6b3ulmZGGUDVeh5CUkopTXYeSkIOSlFlNcm5taXKYn41xdYWUiFhQa5ebmIJRNWuUlJuYUkCFnWFpl5aHW0eAoJibjWJTh5GJfHWnqoRrRIGppZ6YjpqwbU9yjZ6Un3s5aZCTdDpOmXhuk5OLbEM8f5eUh4GEdUqCqWxyhn51gn96Z5qHZ1l4mJWajIZyaHWHiGhkaV9qamx6jIB2a4GAiZGVnJyGZ0tijZWJeo2DN0J/jJmDcH2KhmE/e6aZlX94coumnJKAUDtuhoyTkoZfY4mQiYaZklBRdW51bneamnJcaoiVfFNcd5mgmoBEN3SUlJeNRliNn2RfmZx9SlKMnpeZklpIfpWSgXGgpntOX5iin35tg6q2hGh2gqCVl31EbIOIXj1wnHd8lZGMckM9hZiVh3t+f11cf2uBiXt1gIWVem1uaFqEmpSSgoBwYniNhmVncmJoa2l8i4N1bIWDiZ2cnZiHZUxnlJyRfY5/MkWCkqCBb3uKimA4aqaaj3toZZWjnpB3ST98hYyRjIVpa4yLh46ZilpgeWxzc4WfnIhzZ2RwYVNyj5ibm35ANnmWi42DQ2yTnWFan512OleSn52ahVFAgJ+biHCHonk7YZ6kqH5abqGukIZ7fKacqno/cnZtSlCKloWEkZCIa0RXiZWRen+QjYNJWpCZn4Jze4Shpo9lZVyKnZWNg4JvY3mVfmBpdGZtb2eAjnprdX99jpyZnJN2XGKFlp+OfIxxLk2Ekpt9b3SMkmA1X5uXjnxsaZqin45tP0F1gZCTi4pxc5OHgYqTg2pidmVqfZmloJuUc15iW1yAkJmYoYdBNXySiJF9THaXlVJkm5d2N1mWop+bgUpJhp6ehHKGonk4XqCkqYJlapCpjoiBfKq0s25AdnRfSGGQlo6MjI+JYENsiZSOcoGUlHI/WqOao4pvbXydmpVzZVWBm5WOh4lpYH6ThGltcmZvc2qElH5xdH5+iZeXnIpeX3KElaJ/cYxsM1uIkpKBdniPnWkoT52djnx0aZefloBgOUV8ipSVjox3eoaEdoORh35pa2BrfaCqpJ6Wc2NnX26CgpucoX9JRH+RkH9hdI2ej0htl5iAQlaPoJ+dfklUjZmVcXqUrXlCbaShnHVman+LmJB2apmvt2tDeHhhRGCQlYuGipCKTEJ6jJiHbH2Pk2VIbqCZmoZzZHqek45+ZFBvjZSTioBbZIuYgmVxdGlsdG6Jl5CMeXZ/hI+TmHJTX3GBmqJ3bI5wTGiRl5CAdn2SnG0lTJ2fk4FqY4eZkG5UPU2Ko56Whn1ze36CeYeQi31xZl9sfKKrqqOhdWRmZ3x3YZ6boXNVVX6ckV5bnJ+ge0R1nJt/SEuToKKYdFNkmJ6XeHiUqnRWe6eknW1gbISGi35rdo2QqYVrj495T0+AkZJ9gJF+OE2CjJd+bX+MhF1LjaGXlH96cIyolpCBaFFigJKXiV9PbZGYemNzeWpvdmqDmJOQgnt9gJCTimRcXHKDlqd8doxzVXKTkIqAeIaVl20qRZiYjYOHZISbnn9QRVqQrKGRfnZ8eXh8eIyNjXl5Z1huh56np62YdGduaX1kWpydoIBsXmiejFBsm52gZT15nZ19Rk2VoKCWb1Jqm6WlgWx9hnd/jp+in2tXZIOHgHRng56Lj52ZnZaEX1F0kZeHfZB2KlSHj518cIKLglc4h6aYj3hzbpainIt0aVxngpCWjFhMcpKUe2Z3e2tveWd9kY+LhYR6f5CSh2VnWGuEip53fn5nXnuNkYaEg42Wk2kuUJuRe32IbI+dnIVORleLppuDgH9/e36AcYiWmH2BYEl3kqCUgohGVHqJhG9hZI+ZmpCHgVFsbVODmJudYT97nJmAQVKVoqGZbk5mm6Wkh3N1fXaMn52jlmJbZXeFfndliJl8i5iXmZJ7U2eGlp+MgY9uKliHlZt5bnqNhlU1f5+Xi3Zga52hnIlwY1NxhJGSgFpTe5uTd3CPe2tudWR8kZCJjIqCgpeQgVpdUmmFfnFqg3Vwdo2TkYd+goyYkGQvXJ6TenFqfpibm35OSUqDp559h4R/mZmUdYGXnXx7Ukh6mqmbalUyW5SNh3JqaI+amJWUjVZOWHSSkpqUVkV3jIyAQl2VnaKbaE5ql6GfkXdje3qTo56mjFtiaoiLgGtifH91kJmWmo1kUXONl6GBfoxfK2KIlZN8cXiUkFcqa5qYinptcp+hm4ZzT018hJaTdlZSgJqPcneJeWttbGh2kY+Plo+KgpKHcVhPTnGPdWZ2g3uCdomPjIWCgY2ZlGYvaZeWemxliZyXm31JTkJ+qJx0e32AnJ2qfYSSlnhxSUuGoaubbFJDc5mViW5jWZCcm5WXf0lZZ4qVl5qPVEl+gY+bQ2KVn6GXYV9zk5+kjmNfd4ehoqGjilteapKThXhzbnZ6h5GVmnFPY3mFmqBxdYxhPWuOlI5+dXyXmFwhYqGdi3tpapmci3JfN1OKk5mWclJYg42McH59c2tyaGRnhIqIjpGMlJaLd1xLU32cgWqNhXd+anmOioyMh4qXlWoyaJWVenNpipqVlY5dSDxwkZJzbYiNlKC1gImUhnV1UliYoKOPdUtCeqWgiWtPSpCVko2RaUBibYuVnJmVXkqNgH2nTF6VoqSWYmV0lZ2mjFtibHygpKKghltba5GWjoqFdHJ7gI+Tj1hCbH2HnqJseIxrUneWlox8d4OWll8hWqCdkH5rZY2XlGlJQV+Yq6KQYVZygomIboh7cHN9ZltkiouGjJSLkpORhWVOYHWOfXGYinZvaICOjqGPiIaPj2A5dZWSg4tvgZySl5hkPTpwjJiSc6Khh6uwgImNem5bUGulop6FekpCfJmTe2Y/TJaWmI+JZkVlaY6ZmZWQUlecgl2Zc2ePn6KXY2J2ipmknoNbXoOaoaSif1ldbpuuloaFe3h6fY6RgFM5aICEmKpygIVrVnyPjYWBfYyWk2AmWJ6Qg4eKYpKdnHlISWaYq6GAWFeBfomEandrcHiDY2Ryk4N9k5WHkZGPemNeYHuIeHWShnVzaoKKiJN3gIqPiVNJfpiUiZ1qgJuTnKZoPEV4mZGVkLCgepaqh5CGbWZGQ4SppZt3eEtNfISAbGZDbZqUk46MZ1ZZZJSemJWITmuZd0WEmoSIn5yPWltyjZaempFUU4iUnKqjc1dhc5+umoR/g314fpGRglA0VnWGiZBwgnNkaYmQkYWChZCWi10rZ5+LeXp7cpicmn5NSVuVp5l3XFJ7kI+HbFhjc3J3ZWmFo3lyipWKkZORfWZ0aoGQlImJd4+LboaHhoR9l46SiFFRfZuWiZpqlZeUm69wPkpzrMCNi7GfXX6oiJCFamJDL46pqJptdVZMbG1uamNOjpqWko2SdmJKYZWdk4d0XouQbTFwoZGHn5Z0PVuBmJqTmI5HUIePlqmPX1mHe4iym4KEiIOFgJKIdEw6S3OHeGpyg3Z6e5GRjoR/go+Zi1gxcZ6OeWxni5qamHhNTEyQqp5vXlaEpKWbfGNmc3lvXWyTo35cdX1/ko+SgHaOgYaMjo2Pd5qQe5OMiImHmZOSjVRXg5qRlI1XepSSnqpnNVGAucGQfYSdWnyjg4t1Y2ZGL4iomm9qeFdRb2hqbVtYlpmXkpSYf2A8Z5WbkGZwg5WUaC5nnZGJoZNkNGWTmpSRmoVDWH6cm5V3Xl+Ih4OMj4+ajomGjI+Ba1E6UoGUcm2Af3uCb4eOiIWFg5GYkFs4dpyQdWdrkZuXl35PTUWNpJZsWGWLnquufHVkb3ZoYXOZnn1VgH97i4uNgIOQh4eEio2OeJKXe4uHg4eMmqWVgVJheJOVo4s9RnqWp61vdoFynrufhmN8VHeijo9lWnJFO5apl2NpflNadGtrcl1Qk5eUk5mah1VEbJGcjVV0lZiXYyxkkpKKoJhbPG6WmJKTnIJJaIeXnpptVWCHqKlnhp2kioyHlZGKeEg4X4ObfXuTg3d4Z4CNi5SPioaWjls6dpiOfHZujpmUlo5bQzx3i5mAbpiZkLmxfnhcamlfbnGVm3hhhX50foyLhICOi3iAjo+Od4mTi3NiYGWNlKGUh1ldbo6boZ0+OWOXrIpxnaNylL+hj2p1Wm6hkIJmantFaqeolHJsglBoc2pxfF1LmJePkpidh0ZGc5ChklF0k5yWXTFvmZiRoZBTRnSTmZWXoYVNcYGUo5daS2SYr6xzgqGbioyElJ+PfEY9anWMeIKXhXFuaYeKkKGBh4WPhk5EhJiShpFqiZqTnZNcNTeBmZeVibGjiberh35ZZWNddHGWnIR4iH1tdo+NhYeLh2+Fjoh9c4OMmJRfMUh7iI2PkHtdYH+Xlps/PWGSmmh6n5hxfrCokGdzW2mkj4iAg4FMjqelhG50d1BzcGV0f1pLj5qLlo2CcGJMbpelk1t6kpmSVzh3mpqZi3Ffb2yHopKZpINef4GXpIxRT2qgr6SDkKeUjY2DlqiSbT5HZoOLgoKKfn93a4aFiIV1iouTgEhVhpyRjJxmkJmUoaVkN0GBoaGYm7qXd6KqiH1kZmJbc3eNm4l9jXxneY2KhoiNinOGjYVueYaLkZNyNENxjpSOl51yQmiXoZxAQmSQj2OBonlqepWkk2lwXF+ZmpGMjnpPk6ijcGN2Z22KY219elNSk5yAi3lof4hbU4ijiFyCkpV9WEl+mot2ZW1+jYCEc4KmqIJWe4eapphVUmiDp66bmqiCe4iDk6CXclR5dIWSk4uIdqCEd4qEioGImo2Ug0pZh5uRkIpulZWSoKlbO06Ex7uNibKMXaKihIJwZFhadHB8l4OEloV9go2QhnqMkX+Gi4RzgIeIjIhlMUZ3iZeRj6GCN2CZpJRIRHKakGWJmmlKdpmojmR1XWCRnYiDgWtUobOQYWFydJKUW3uQeVBan5qLYF2CnZteTHl9dGSIkpVaVFyRrJxqYW+Li5iEZIOpqIZReoyapqtzVGBwjqObkYRlcHB4kJeWeYCQgoiKio6NeZyIgJeJiYmJmJeTgkxhiJqPn3xJcpCVpahaTF18wbaVfXl0VZ2cgGFqZk5ge3J8l4KFkJCii5KUh3aNlYKCjndpg4qCh39WIFCHjpKNgZWFN2mYmZhUR5OjgGWJkVY4WZ6wil98Y22Oj4qQh2hUg6F5Y2iGk5mUV3SPdUptnZSRbGSLoZ9uXHZafX6OlJBQTnSUqql2YG6OlJlvZommqZJGYY2Un6mCW1hzlo+TjmpXf3mBkJSOfoSMhoKCi4+KeJSRfHp5f3+SnqiSeVBneJOap4IuSnKerZxxloNUrrmfiVE2WpqdjXVwdlxkfXWDl4iJlI6fgnx9c2qCk4+DeFVQcIZ/g3ZUYI+RhoWAeYqAOnOak51iSYuYd3WMfUs/UaCrimV/ZWWHjYaOkot/UWd6dXugp5iLUWuMaliElZSITGySoJ5vYndRg46QkoRPVYWOpYVna3CWoZtsXIOhqooxVpGOmqhrXFSOv6GQjWxmfnOGlJaLgIKMhXKGjo6Hd4qRknZcU2SHjZaSg1tbdI+an483QmihpXJ6pJxknryjj1QtZZaflJGNhWBpf3KFl4mPmZaedHiEg3iHmJ2Ic1JJbY2AfnZjo7OjjYmBb4x/S4KYk5psQn6Heouacz9IarGjmmZkWVeGjIOOjZmlYmCBen2lpJaFUWaKW2qXkZWERG2TlYtPZ3tPh5OQkoFMVYWSnGJlhHWUoplkXIOiroItaZOKhJJVW3GjtZWPjnp1gXOInZmThIeLgm+JjINxd4WMl5JcQ1N8jo6Nk4ZeV36XnIY6RmqVjGOHpH9RcKqlj1U0YY+in4yMg1NpfnWNmIGJmJudhZSWlIKJjZaAa19bb4uGeWVaoaujm45+ZIp9YZaXlZhrNW6Kh5GYcUJTg6WfolpBQmGPj3+CfZKiaFyAiYKiopmKVFd4T3eUkZSAU3GUl3A7dYRTj5WRkXhLXYqbkF1ohXyVopZFXIelsoAwbJeMYWlhj6Gip3p+kHl5iG19l5ShhoCMh3aJioBxgIaLkI5qT1B1jJONm51oMHOcqYVCSHCWiWONnmpFbZ2jkFY1WHeYl4mLdFRtfXWQknt5lZychIyUjniHlZF+ZVp5hH1/gVxQlp+em5KAZ451WZSXlJpzLV+TmpqTd1Bho52fm1M4OmSLi4Fqc5ujcliBk32boJeMV1NtXI2RlnZqa3Obk1Y7eoFdmpaRkGdKa5SclFxTg4OXqJY/XoWksHstb6KNYWdvoaWZmmZyjXOCjYSQkJGigniRj36Gi31zhoiGin5eSFSEj5aOiqF1LHGcoIFGTIucg2WVkVlEdKipiEkxVnWVkYqVfGt5dmWQjHp1iZeNgIyQh3iWno95U16GjHqGkmtLdp+elpWFgpt7OXuXmZlsL2WapaKRglporqumkXdCQWyLlpFvdp6kf2JuaV+SnpSCTFlycJWUmWBac3mfikpAgX16nJSPjGJIcJKYj11Uho6con82Y5SprIUyb56HYWd8lI6JiGN3jHWAhoqenaKhfHKNkIGBhGRlgIh/h3NWRmuMiouHgJFwN3uXmJBQUaCZcmmPgUhTdamrg0lFUn6MjYaTgH6IemiIiXZ9j5SJf4aEfImloIRPUniEgIGKkHdKZpyemYx1gqOGN2qUm5xVKGqcrKaRiV91r7GmlIBDUYOUpJFrZ5ibent/UVmRn5eMXlhidJiYmFlZfIeVjU5AdoaXlpaWi1tNdZieg1pZiZuYmGQ9bZqpqKZaZoZ3Umh7jo6Sg2N8jnuJjY2apKmBam2Hl5OCbk5OdoZ9gm1iiaSThYV7dI50OISXlJVdVY6NdIWPbUJTeK2ki11JTXaJjIKPeXmHg3Z+hHN6j5WTgIF5dpacnnU6cpGDgYKDiXBLfZ2Ib39wjKKUP2mTmZNHLWqeqqCUg2N8srGeinVEVoiaqphtUoudfX2KaGSdpJiNeFZfjZ6hhz5oho+Ri05AcJeYkpuXhUpVhZyfiV1fjKCWlmdIbZipp6B1X4FzS2SFkZmhkGV7jHuKj5GXoJ6OhHuKlpaAaktPeYx/emtxrLCgj4x8b450WJGWlJVhW4WDe5KVYj1VhLChm1otTHqJ"),i=>i.charCodeAt(0));var{sin:nt,cos:gn,PI:mr,exp:qh,sqrt:Bg,min:gr,max:Jl,pow:zl}=Math,Fi=mr*2,et=(i=0,e=0,t=0)=>new P(i,e,t),Lg=et(0,1,0),Hh=et(0,0,1),Gn=(i,e,t)=>gr(e,Jl(i,t)),Oi=(i,e,t)=>i+(e-i)*t,Vg=new Sa,xn=(i,e)=>Vg.noise(i.x*e+.7,i.y*e+19.2,i.z*e+3.1);function Gg(i,e){let t=(i-Math.floor(i))*192,n=(Math.ceil(e)-e)*192,s=(a,c)=>Zh[a%192+192*(c%192)],r=t|0,o=n|0;return Oi(Oi(s(r,o),s(r+1,o),t-r),Oi(s(r,o+1),s(r+1,o+1),t-r),n-o)/255-.5}var Kt=class{constructor(e,t=""){this.name=e,this.map=t,this.p=[],this.uv=[],this.c=[],this.i=[],this.seams=[]}get count(){return this.p.length/3}add(e,t,n,s,r,o){this.p.push(e.x,e.y,e.z),this.uv.push(t,n),this.c.push(s,r,o)}quad(e,t,n,s){this.i.push(e,t,n,t,s,n)}done(e){if(!this.p.length)return;let t=new Ot;for(let[a,c,l]of[["position",this.p,3],["uv",this.uv,2],["color",this.c,3]])t.setAttribute(a,new lt(c,l));t.setIndex(this.i),t.computeVertexNormals();let n=t.attributes.normal,s=et(),r=et();for(let[a,c]of this.seams)s.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,s.x,s.y,s.z),n.setXYZ(c,s.x,s.y,s.z);for(let a=0;a<n.count;a++)n.getX(a)===0&&n.getY(a)===0&&n.getZ(a)===0&&n.setY(a,1);t.computeBoundingSphere();let o=new gt(t,new bn({vertexColors:!0,roughness:.89}));o.name=this.name,o.userData.map=this.map,o.castShadow=o.receiveShadow=!0,e.add(o),this.p=this.c=this.uv=this.i=this.seams=null}};function zh(){let i=381208;function e(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}let t=(y,j)=>Oi(y,j,e()),n=()=>{let y=Fi*e(),j=t(-1,1),W=Bg(1-j*j);return et(W*gn(y),j,W*nt(y))},s=new zt;s.name="Quercus robur";let r=new Kt("Stamm und Wurzelfu\xDF","bark"),o=new Kt("Wurzelanl\xE4ufe","bark"),a=new Kt("Kronenger\xFCst","bark"),c=new Kt("\xC4ste und Zweige","bark"),l=new Kt("Junge Triebe","bark"),u=new Kt("\xDCberwallung","bark"),h=new Kt("Alte Schnittfl\xE4che","scar"),f=new Kt("Moospolster","moss"),p=new Kt("Eichenbl\xE4tter","leaf"),x=new Kt("Laubzweige","twig"),v=new Kt("Knospen"),m=[r,o,a,c,l,u,h,f,p,x,v],d=[-.13,.58,1.08,1.72,2.5,3.15,3.98,4.59,5.25];function T(y,j,W=12,K=12,O="arm",re=!1){let Q=j.map(he=>et(...he)),se=new _n(Q,!1,"centripetal"),Se=se.getTangent(0),Ce=Math.abs(Se.z)>.92?et(1,0,0):Hh.clone();Ce.addScaledVector(Se,-Ce.dot(Se)).normalize();let _=Q[0],g=0,k=t(0,Fi),Z=y===r,ee=O==="root",Y=Z?3:Math.max(1,Math.round(j[0][3]*Fi/1.53)),ve=t(.01,.9),ce=t(.03,.89),Ie=Z?.46:Gn(.65,4.2,1.15/(.27+j[0][3]*1.8)),Ae=t(0,8),ne=W+1,ye=t(.78,1.07),Pe=[];for(let he=0;he<=K;he++){let Ee=he/K,U=se.getPoint(Ee),le=se.getTangent(Ee),fe=Ee*(j.length-1),Ue=gr(j.length-2,Math.floor(fe)),ue=Oi(j[Ue][3],j[Ue+1][3],fe-Ue);g+=_.distanceTo(U),_=U,Ce.addScaledVector(le,-Ce.dot(le)).normalize();let te=et().crossVectors(le,Ce).normalize(),Oe=y.count,We=[];for(let Ke=0;Ke<=W;Ke++){let je=Ke/W,vt=je*Fi+(Z?mr:k),_t=Ce.clone().multiplyScalar(gn(vt)).addScaledVector(te,nt(vt)),Sn=Ae+g*.78,bt=vt+.048*nt(Sn+vt*3)+.024*gn(2*Sn-vt*4),qn=ve+Y*(je+.006*nt(vt*3+Sn)+.005*nt(vt*6-Sn*.35)),oi=ce+g*Ie+.013*nt(vt*3+Sn*.74),Bi=.049*nt(3*bt+Ae)+.032*nt(7*bt+Ae+g*.41)+.018*nt(12*bt+Sn*.36)+.012*nt(18*bt+Ae+Sn*.47),ai=0;if(Z){for(let ln of d)ai+=qh(-22*(1-gn(ln-bt)))*.34*qh(-Jl(U.y,0)*1.25);Bi+=.028*nt(6*bt+U.y*.95)+.011*nt(bt*29+U.y*1.6)+.006*nt(bt*41+nt(U.y)*1.1)}let Is=W>15?Gg(qn,oi):0,li=ue*(1+Bi)+ai+Is*gr(.084,ue*.185),ct=U.clone().addScaledVector(_t,li);if(ee&&(ct.y+=_t.y*li*.14),ee&&W>=36){let ln=xn(ct,4.4)*.026+xn(ct,13)*.013;ct.addScaledVector(_t,ln)}let Gt=ye*(.99+1.35*Bi+Is*.89);if(ee&&W<30&&(Gt*=.69),W>16&&!Z&&!ee&&O!=="young"&&(Gt*=.77+.22*Gn(0,1,g*1.03)),W>12&&(Gt*=1+.18*xn(ct,2.26)+.067*xn(ct,6.42)),ct.y<1.6&&(Gt*=.59+.4*Gn(0,1,ct.y*1.17)),O==="young"?y.add(ct,qn,oi,.86*Gt,.86*Gt,.67*Gt):y.add(ct,qn,oi,Gt*.73,Gt*.754,Gt*.9),re){let Hn=(Z?.48-Jl(ct.y,0)*.475:ee?-.18:-.19)+_t.y*.5+xn(ct,2.74)*.79+.41*xn(ct,8.4)+.2*xn(ct,28.2),ci=-1;if(Hn>-.42&&ct.y>-.1){let zn=ct.clone().addScaledVector(_t,Gn(-.032,.023,.048*(Hn-.18)+.017*xn(ct,24)+.011*xn(ct,47))),vn=(.65+Hn*.51)*(1+.44*xn(ct,16)+.21*xn(ct,51));ci=f.count,f.add(zn,qn*2.35,oi*2.32,vn*.69,vn*.62,vn*.54)}We.push(ci)}if(he&&Ke){let ln=Oe+Ke-ne-1;if(y.quad(ln,ln+1,ln+ne,ln+ne+1),re){let Hn=Pe[he-1],ci=Hn[Ke-1],zn=Hn[Ke],vn=We[Ke-1],_r=We[Ke];gr(ci,zn,vn)>=0&&f.i.push(ci,zn,vn),gr(zn,_r,vn)>=0&&f.i.push(zn,_r,vn)}}}re&&Pe.push(We),y.seams.push([Oe,Oe+W])}let we=y.count-1-W;for(let he=1;he<W-1;he++)y.i.push(we,we+he,we+he+1);return se}let E=T(r,[[0,-.24,0,1.36],[-.018,.12,0,1.24],[.035,.52,-.04,1.085],[.06,1.12,-.07,.966],[.025,1.94,-.045,.9],[-.068,2.84,-.032,.834],[-.098,3.39,-.048,.81],[-.152,4.2,-.025,.79],[-.219,4.84,.045,.821],[-.165,5.25,.04,.78],[-.1,5.9,-.055,.61],[-.17,6.63,-.23,.42],[-.45,7.53,-.42,.235]],196,179,"stem",!0);for(let y=0;y<d.length;y++){let j=d[y],W=t(.82,1.16),K=t(.72,1.11),O=(Se,Ce,_,g)=>[nt(j+_)*Se,Ce,gn(j+_)*Se,g],re=t(-.12,.12),Q=[O(.51,1.24*K,.04,.49*W),O(.91,.82*K,0,.444*W),O(1.24,.4*K,0,.402*W),O(1.67,.165*K,re,.333*W),O(1.71+.55*K,.055,re*1.1,.245*W),O(1.79+1.11*K,-.013,re*.56,.18*W),O(1.86+1.81*K,-.061,re-.05,.104*W),O(1.9+2.42*K,-.124,re-.17,.048)],se=T(o,Q,48,53,"root",!0);for(let Se=0;Se<3;Se++){let Ce=.47+Se*.11,_=(Se%2?1:-1)*t(.24,.44),g=se.getPoint(Ce),k=g.length();T(o,[[g.x,g.y-.036,g.z,.124*W],O(k+.44,-.006,re+.46*_,.095*W),O(k+t(.81,1.31),-.022,re+_,.066),O(k+t(1.5,2.1),-.091,re+_*.7,.024)],16,12,"root")}}let M=et(.25,.113,.961).normalize(),R=et().crossVectors(Lg,M).normalize(),w=et().crossVectors(M,R),C=et(-.098,3.35,-.048),N=(y,j,W)=>{let K=y,O=1+.06*nt(K*3+1.65)+.03*gn(7*K+.5)+.013*nt(11*K);return C.clone().addScaledVector(M,W+.019*nt(2*K+.39)*j*2.3).addScaledVector(R,j*O*(gn(K)+.11*nt(K))).addScaledVector(w,j*O*nt(K)*1.28)},b=[[.52,.493],[.456,.73],[.383,.877],[.348,.962],[.31,1.009],[.264,1.026],[.235,1.023],[.212,1.002],[.206,.966],[.22,.93]];for(let y=0;y<b.length;y++){let[j,W]=b[y],K=u.count;for(let O=0;O<=80;O++){let re=O/80*Fi,Q=N(re,j,W+.009*nt(18*re)),se=[.44,.72,.83,.97,.99,.96,.93,.68,.39,.25][y];if(u.add(Q,O/80*2,.18+y*.048,se*.82,se*.843,se*.92),y&&O){let Se=K-82+O;u.quad(Se,Se+1,Se+81,Se+82)}}u.seams.push([K,K+80])}h.add(N(0,0,.957),.5,.5,.75,.73,.68);for(let y=1;y<=16;y++){let j=y/16;for(let W=0;W<=80;W++){let K=W/80*Fi,O=N(K,.224*j,.955+.002*nt(6*j)-.008*j*j),re=.92-.52*zl(j,8),Q=h.count;h.add(O,.5+.483*j*gn(K),.5+.483*j*nt(K),re,re*.98,re*.945),W&&y===1?h.i.push(0,Q-1,Q):W&&h.quad(Q-82,Q-1,Q-81,Q)}}function A(y,j,W,K,O,re=!1,Q=1){let se=O===p,Se=re?12:se?4:2,Ce=re?18:se?5:2,_=j.clone().normalize(),g=et().crossVectors(_,W);g.lengthSq()<1e-4&&(g=et(1,0,0)),g.normalize();let k=et().crossVectors(g,_).normalize(),Z=se?t(.6,.71):t(.91,1.1),ee=t(.075,.21),Y=t(-.12,.12),ve=t(-.3,.3),ce=t(.72,1.06)*Q,Ie=ce*t(.74,1.07),Ae=ce*t(.7,1.12),ne=O.count;for(let ye=0;ye<=Ce;ye++){let Pe=ye/Ce;for(let we=0;we<=Se;we++){let he=we/Se,Ee=he-.5,U=y.clone().addScaledVector(_,K*(Pe-.013)).addScaledVector(g,K*(Z*(Ee+.021)+Y*Pe*Pe)).addScaledVector(k,K*(ee*Pe*(1-Pe)*2.65+ve*Ee*Pe-(se?.22:.35)*Ee*Ee+.025*nt(3*mr*Pe)*Ee)),le=.68+.34*Pe+.13*Math.abs(Ee);if(re&&Q>1.3?O.add(U,he,Pe,1,1,.65*le):O.add(U,he,Pe,Ie*le,ce*le,Ae*le),we&&ye){let fe=O.count-1-Se-2;O.quad(fe,fe+1,fe+Se+1,fe+Se+2)}}}}let I=(y,j)=>[y.x,y.y,y.z,j],G=(y,j,W=0)=>et(nt(y)*j,W,gn(y)*j);function V(y,j,W,K){for(let O=0;O<4;O++){let re=Fi*O/4+t(-.6,.6),Q=G(re,t(.41,.9),t(-.52,.62)).addScaledVector(j,.8).normalize();A(y,Q,n(),W*t(.7,1.1),x,!1,K)}}function H(y,j=1){if(y.z<.52||y.z>5.8)return y;let W=y.x-.45,K=Math.hypot(W,y.z-.52),O=Math.atan2(Math.abs(W),y.z-.52),re=j*(.98-.4*Gn(0,1,(y.y-9)/4.3))*(1-Gn(0,1,(K-3.5)/2.3));return O<re&&(y.x=.45+Math.sign(W)*K*nt(re),y.z=.52+K*gn(re)),y}function $(y){let j=Gn(0,1,(y.y-8.5)/4.4);return y.z>.3+1.94*j&&y.z<5.55&&Math.abs(y.x-.48)<2.06-j*.84}function J(y){let j=Math.hypot(y.x,y.z);j>8.85&&(y.x*=8.85/j,y.z*=8.85/j);let W=14.12-.047*j*j-23e-5*j**4+.52*nt(.75*y.x-.21*y.z)*gn(.6*y.z);return y.y>W&&(y.y=W+t(-.38,.46)),y.y<4.2&&(y.y=t(4.35,5.23)),y}function ie(y,j,W,K,O=1){let re=j.distanceTo(y),Q=j.clone().sub(y).normalize();if(re<.085||$(j)||$(y.clone().lerp(j,.5))||re>5.5)return;let se=y.clone().lerp(j,.33).addScaledVector(n(),.105*re),Se=y.clone().lerp(j,.72).addScaledVector(n(),.105*re);se.y-=.088*re,Se.y-=.019*re;let Ce=T(c,[I(y,W),I(se,W*.81),I(Se,W*.48),I(j,W*.21)],K>1?8:5,K>1?7:4);if(K===1){let g=Gn(.36,1.34,.66+.087*(j.y-8)+t(-.23,.23))*O;V(j,Q,t(.45,.82),g);let k=Ce.getPoint(.58),Z=n();Z.y*=.63,A(k,Z,n(),t(.41,.7),x,!1,g*.8);return}let _=K>2?4:5;for(let g=0;g<_;g++){let k=g===0?1:t(.18,.95),Z=Ce.getPoint(k),ee=Q.clone().multiplyScalar(g===0?1.08:.53).addScaledVector(n(),g===0?.45:1.01);ee.y+=.23;let Y=J(Z.clone().addScaledVector(ee.normalize(),re*t(.45,.83)));ie(Z,Y,W*t(.365,.57),K-1,O)}}function B(y,j,W=1,K=6){for(let O=0;O<K;O++){let re=O===0?1:t(.37,.96),Q=y.getPoint(re),se=y.getTangent(re).multiplyScalar(O===0?1.05:.39).addScaledVector(n(),O===0?.4:1);se.y+=.46;let Se=t(1.34,2.34)*W,Ce=H(J(Q.clone().addScaledVector(se.normalize(),Se)));ie(Q,Ce,Math.min(j*.74,t(.067,.119)),3)}}let oe=T(a,[[-.16,4.76,.08,.56],[.124,5.4,.41,.534],[.64,6.2,.85,.474],[.955,6.88,1.178,.386],[.83,7.44,1.51,.334],[.483,8.06,1.72,.301],[.38,8.51,1.89,.242],[.184,9.12,2.13,.205],[-.085,9.74,2.26,.179],[.065,10.28,2.455,.156],[.393,10.92,2.626,.135],[.665,11.38,2.796,.118],[.565,11.87,2.89,.089],[.372,12.26,3.012,.071],[.49,12.64,3.1,.052],[.616,12.91,3.186,.042],[.45,13.31,3.265,.032],[.381,13.64,3.215,.024],[.495,13.875,3.31,.016]],48,136,"arm",!0),xe=T(a,[[.53,7.96,1.7,.264],[.88,8.315,1.82,.235],[1.365,8.66,1.88,.18],[2.28,8.86,1.93,.137],[3.1,9.56,2.31,.095],[3.62,10.08,2.45,.061],[4.28,10.25,2.29,.032]],40,54,"arm",!0),Fe=T(a,[[.9,6.76,1.107,.306],[1.36,7.09,1.03,.282],[2.26,7.42,.84,.244],[3.1,7.9,.97,.178],[3.65,8.57,.96,.138],[4.48,8.9,.73,.081]],24,28),ae=T(a,[[-.3,6.23,-.224,.429],[-.53,7.53,-.42,.32],[-.34,8.29,-.53,.277],[-.64,9.27,-.55,.208],[-.25,10.1,-.28,.181],[-.14,11,.04,.122],[-.43,11.77,.066,.081],[-.36,12.51,.313,.045]],22,39),Me=[xe,Fe,ae],ge=[],be=[[-1.22,4.28,.435,6.26,6.43,.34],[1.645,4.69,.448,6.74,6.71,.32],[3.11,4.78,.41,6.1,6.17,-.33],[-2.26,5.03,.39,6.4,8.23,.31],[-.69,5.19,.408,5.72,7.66,-.28],[2.35,5.32,.405,6.2,8.51,-.22],[.83,5.73,.315,6.51,7.35,.17],[-1.53,5.61,.388,5.31,10.4,-.17],[2.95,6.1,.303,4.55,10.92,.17],[.32,5.9,.261,6.86,7.35,.63],[-.14,5.54,.254,6.73,7.75,-.68],[1.73,6.17,.315,5.34,10.37,.32],[-.78,6.75,.302,4.13,11.16,-.33],[-2.15,7.11,.26,4.2,11.72,.43],[2.26,7.53,.239,4.08,12.31,-.23],[.98,7.66,.214,3.7,11.6,.245],[-1.53,8.27,.191,2.49,12.37,-.29],[2.93,8.91,.182,2.32,12.96,.28],[-.43,9.45,.154,2.43,12.49,-.4],[1.08,9.6,.16,2.73,12.45,.52]];for(let[y,j,W,K,O,re]of be){let Q=j<6.45?et(-.16,j,-.04):ae.getPoint(Gn(0,1,(j-6.23)/6.44));Q.y=j;let se=[I(Q,W*1.14)];for(let Ce=1;Ce<=8;Ce++){let _=Ce/8,g=Q.clone().add(G(y+re*nt(_*mr)+t(-.055,.055),K*zl(_,1.24),Oi(0,O-j,zl(_,.84))+t(-.19,.19)+.34*nt(_*mr*2)));Ce<2&&O<9&&(g.y+=.12),Ce>1&&(g=H(g,.92)),se.push(I(g,W*(1.015-.84*_)*t(.96,1.055)))}let Se=T(a,se,W>.28?19:13,23,"arm",W>.31);ge.push(Se)}for(let y=0;y<ge.length;y++){let j=ge[y];if(B(j,.17,y<14?1:.864,y<14?6:5),y<15){let W=t(.23,.48),K=j.getPoint(W),O=be[y][0]+t(.34,1.22)*(y%2?-1:1),re=H(J(K.clone().add(G(O,t(2.4,3.88),t(1.23,3.42)))));ie(K,re,t(.097,.168),3)}}for(let y of Me)B(y,.12,.8,4);for(let y=0;y<11;y++){let j=.26+.053*y,W=oe.getPoint(j),K=y%2?-1:1,O=W.clone().add(et(K*t(.43,.84),t(.25,.68),t(-.39,.14))),re=W.clone().add(et(K*t(1.27,2.1),t(.66,1.68),t(-.81,.16))),Q=Oi(.119,.034,y/10),se=T(c,[I(W,Q),I(O,Q*.76),I(O.clone().lerp(re,.62).addScaledVector(n(),.17),Q*.44),I(re,Q*.24)],11,13);ie(re,re.clone().add(et(K*t(.74,1.15),t(.2,.8),-.2)),Q*.3,2);for(let Se=0;Se<3;Se++){let Ce=se.getPoint(t(.37,.9)),_=et(K*t(.43,.95),t(.05,.71),t(-.5,.1)),g=Ce.clone().add(_),k=Ce.clone().lerp(g,.5).add(et(K*.041,-.052,.049));T(l,[I(Ce,Q*.21),I(k,Q*.13),I(g,Q*.059)],7,5,"young"),V(g,_.normalize(),t(.34,.55),.91)}}function L(y,j,W){let K=j.clone().normalize(),O=y.clone().addScaledVector(K,W);T(v,[I(y,W*.37),I(O,W*.86),I(y.clone().addScaledVector(K,W*2.85),W*.12)],7,4,"young")}function X(y,j,W,K){let O=y.clone().lerp(j,.54).add(et(t(-.105,.105),.07,t(-.12,.04))),re=T(l,[I(y,W),I(O,W*.66),I(j,.0025)],8,8,"young");for(let Q=0;Q<K;Q++){let se=.18+Q*.81/K,Se=re.getPoint(se),Ce=Q*2.4+y.y*6,_=G(Ce,t(.62,1.3),t(-.15,.88)).addScaledVector(re.getTangent(se),.57).normalize();A(Se,_,n().add(et(0,.37,.45)),t(.109,.201),p,!1,t(.78,1.15))}L(j,re.getTangent(.992),.0042)}for(let y=0;y<22;y++){let j=.673+y*.0147,W=oe.getPoint(j),K=y%2?-1:1,O=W.clone().add(et(K*t(.25,.78),t(.19,.62),t(-.44,.122))),re=y<8?.026:.014;X(W,O,re,9);for(let Q=0;Q<4;Q++){let se=O.clone().add(et(K*t(.086,.456),t(-.13,.37),t(-.237,.193)));X(O,se,.0062,7)}}let Re=T(l,[[.48,13.835,3.291,.017],[.59,14.028,3.344,.013],[.543,14.14,3.386,.009],[.631,14.29,3.405,.007],[.645,14.413,3.398,.006],[.61,14.531,3.46,.0049],[.658,14.663,3.46,.0041],[.671,14.814,3.463,.0031],[.725,14.947,3.485,.002]],14,44,"young"),me=et(.591,14.167,3.443);T(l,[[.542,14.137,3.386,.0045],I(me,.0026)],8,4,"young");let Le=et(.72,.79,.087).normalize();A(me,Le,et(.075,.073,1),.259,p,!0,1.41);for(let y=0;y<18;y++){let j=.025+.054*y,W=Re.getPoint(j),K=y*2.34+.3,O=G(K,1,t(.23,1.08));j>.136&&j<.49&&(O.z=-.57,O.x=-Math.abs(O.x)-.24),O.normalize();let re=et(t(-.65,.58),t(-.2,.7),.93);A(W,O,re,t(.11,.178)*(1-.38*j),p,!0,j>.77?1.52:1.04),L(W,O,.0041)}let Ye=Re.getPoint(1);for(let y=0;y<4;y++){let j=y*1.93,W=y===3?et(.13,1,.045):G(j,1,t(.2,.82)).normalize();A(Ye,W,Hh,.086,p,!0,1.62),L(Ye,W,.003)}for(let y of m)y.done(s);return s}function Jh(){let i=846272751;function e(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}let t=(ae,Me)=>ae+(Me-ae)*e(),n=ae=>ae[Math.floor(e()*ae.length)],{cos:s,sin:r,PI:o}=Math,a=2*o,c=(ae,Me,ge)=>new P(ae,Me,ge),l=ae=>c(s(ae),0,r(ae)),u=c(0,1,0),h=(ae,Me,ge,be=0)=>c(ae.x+ge*Me.x,ae.y+ge*Me.y+be,ae.z+ge*Me.z),f=(...ae)=>ae.map(Me=>new qe(Me)),p=f(10333e3,8295478,7899955,8492853,6519592,10263362),x=f(13150822,11771975,14007152,10721870),v=f(7968051,6982703,6392107,7377455,9218617),m=f(6723121,7839535,5470757,8562750),d=f(10249524,10187823,12289083,8474658,7619110,10185524,6770995),T=new qe(10329159),E=new qe(12032596),M=[],R=[],w=[];function C(ae,Me,ge){return M.push(ae.x,ae.y,ae.z),R.push(Me.r*ge,Me.g*ge,Me.b*ge),M.length/3-1}function N(ae,Me,ge,be){w.push(ae,Me,ge,ge,Me,be)}function b(ae,Me,ge,be,L,X,pe,Re){let me=C(h(ae,L,-ge),X,pe);C(h(ae,L,ge),X,pe),C(h(Me,L,-be),X,Re),C(h(Me,L,be),X,Re),N(me,me+1,me+2,me+3)}function A(ae,Me,ge,be,L,X){let pe=n(X?x:p),Re=ae*.62-Me*.83,me=.06+.08*r(Re),Le=t(.62,1.15),Ye=L===2?.055:L===1?.105:.17,y=e()*a;for(let j=0;j<be;j++){let W=y+j*2.4+e()*.7,K=l(W),O=l(W+t(.65,2.5)),re=Ye*e(),Q=e(),se=c(ae+K.x*re,-.009,Me+K.z*re),Se=ge*t(.62,1.11)*(1-.32*Q),Ce=ge*(.06+Q*.83),_=t(.013,.035)*Math.max(ge,.11)*(L===2?.88:L===1?1.45:2),g=e()<.092?n(x):pe,k=t(.72,1.18)*Le,Z=-1;for(let Y=0;Y<=L;Y++){let ve=Y/(L+1),ce=h(se,K,ve*ve*Ce,Se*(1.53*ve-.53*ve*ve));ce.x+=me*ge*ve*ve;let Ie=_*(1-ve*ve*.84),Ae=k*(.16+.89*ve),ne=C(h(ce,O,-Ie),g,Ae);C(h(ce,O,Ie),g,Ae*1.2),Z>=0&&N(Z,Z+1,ne,ne+1),Z=ne}let ee=h(se,K,Ce,Se*(1-.22*Q*Q));ee.x+=me*ge,w.push(Z,Z+1,C(ee,g,k*1.43))}}for(let ae=0;ae<3600;ae++){let Me=a*e(),ge=Math.sqrt(t(5.2*5.2,196)),be=s(Me)*ge,L=r(Me)*ge,X=r(1.63*be+r(L))*r(1.13*L-s(be))+.36*s(4*L+2*be);if(X<-.53&&e()<.55)continue;let pe=t(.12,.33)*(1+.28*X);A(be,L,pe,11,0,e()<.13+X*.1)}for(let ae=0;ae<590;ae++){let Me=e()*a,ge=t(2.84,6.35),be=ge*s(Me),L=ge*r(Me),X=L>1&&Math.abs(be+L*.28)<1.62;X&&e()<.73||A(be,L,t(.063,X?.115:.231),11,1,e()<.12)}for(let ae=0;ae<315;ae++){let Me=t(-.2,o+.3),ge=t(1.47,4.5),be=ge*s(Me),L=ge*r(Me),X=Math.abs(be+.28*L)<.8;X&&e()<.48||A(be,L,t(.046,X?.112:.205),10,2,e()<.17)}function I(ae,Me,ge,be){let L=a*e(),X=c(ae,-.016,Me);for(let pe=0;pe<be;pe++){let K=function(Se){let Ce=h(j,me,Ye*(.22*Se+.68*Se*Se),Se*y+Ye*.48*r(o*Se*.94));return h(Ce,Le,W*Ye*r(Se*o))},Re=pe*2.4+L+e()*.32,me=l(Re),Le=l(Re+o/2),Ye=ge*t(.78,1.1),y=Ye*t(.2,.72),j=h(X,me,Ye*.086),W=t(-.065,.065),O=n(v),re=Math.round(t(11,16)),Q=t(.73,1.03),se=j;for(let Se=0;Se<=re;Se++){let Ce=.17+.83*Se/re,_=K(Ce),g=ge*(.0013+(1-Ce)*.005);if(b(se,_,g*1.1,g,Le,T,.14+Ce*.44,.15+Ce*.5),se=_,Se>=re)continue;let k=Ye*.172*Math.pow(r(o*(Se+2)/(re+2.45)),.65)*(1.1-Ce*.32);for(let Z of[-1,1]){let ee=Ce+(Z>0?.016:0),Y=K(ee),ve=K(ee+.009).sub(Y).normalize(),ce=k*Z*t(.84,1.05),Ie=k*(.34+.5*Ce),Ae=Math.min(k*.225,Ye*.035),ne=Q*(.38+.85*Ce)*t(.84,1.1),ye=t(-.13,.12),Pe=U=>h(h(Y,Le,U*ce,k*(.17*r(o*U)+ye*U)),ve,U*Ie),we=Pe(.28),he=Pe(.69),Ee=C(Y,O,ne*.56);C(h(we,ve,-Ae,-Ae*.46),O,ne*.77),C(we,O,ne*.89),C(h(we,ve,Ae,-Ae*.25),O,ne),C(h(he,ve,-.65*Ae,-Ae*.17),O,ne),C(he,O,ne*1.13),C(h(he,ve,Ae*.65,-Ae*.35),O,ne*1.19),C(Pe(1),O,ne*1.35),w.push(Ee,Ee+1,Ee+2,Ee,Ee+2,Ee+3),N(Ee+1,Ee+2,Ee+4,Ee+5),N(Ee+2,Ee+3,Ee+5,Ee+6),w.push(Ee+4,Ee+7,Ee+5,Ee+5,Ee+7,Ee+6)}}}}for(let ae of[[.98,3.06,.38,9],[1.32,2.77,.245,6],[-1.96,2.45,.435,9],[-2.31,2.62,.22,5],[2.77,.42,.49,8],[-3.45,-.28,.52,8],[2.13,-2.14,.42,6],[3.69,2.29,.35,7]])I(...ae);function G(ae,Me,ge){let be=a*e(),L=ge*t(.047,.114),X=c(ae,-.003,Me),pe=h(X,l(be),.34*L,L),Re=n(m),me=t(.66,1.08);b(X,pe,72e-5,5e-4,l(be+1.2),T,.09,.38),b(X,pe,72e-5,5e-4,l(be+1.2+o/2),T,.09,.38);for(let Le=0;Le<3;Le++){let Ye=be+Le*a/3+t(-.1,.1),y=l(Ye),j=l(Ye+o/2),W=ge*t(.013,.024),K=t(-.31,.26),O=(Q,se,Se)=>h(h(pe,y,Q*W),j,W*se,W*(Q*K+Se)),re=C(pe,Re,.43*me);for(let Q of[-1,1]){let se=C(O(.45,0,.03),Re,.69*me);C(O(.45,Q*.49,.11),Re,.95*me),C(O(.81,Q*.55,.15),Re,1.06*me),C(O(.99,Q*.32,.15),Re,1.35*me),C(O(.96,Q*.11,.067),Re,1.25*me),C(O(.81,0,.01),Re,.87*me),w.push(re,se,se+1,se,se+1,se+2,se,se+2,se+3,se,se+3,se+4,se,se+4,se+5)}}}for(let[ae,Me,ge]of[[-.18,3.28,21],[.28,2.3,25],[-1.35,2.89,21],[-1.66,2.15,12],[-.88,3.67,15],[1.55,1.92,16],[1.81,2.51,13],[1.12,3.44,14],[-2.35,1.51,16]])for(let be=0;be<ge;be++){let L=t(0,.23),X=e()*a;G(ae+s(X)*L,Me+r(X)*L,t(.73,1.23))}let V=[.045,.13,.135,.063,.16,.198,.17,.104,.218,.24,.194,.113,.207,.221,.181,.103,.158,.141,.069,.09,.075,.016];function H(ae,Me,ge){let be=a*e(),L=l(be),X=l(be+o/2),pe=c(ae,.002,Me),Re=n(d),me=t(.06,.19),Le=t(-.17,.17),Ye=t(.45,1.11),y=t(-.09,.09),j,W;for(let K=0;K<V.length;K++){let O=K/(V.length-1),re=h(h(pe,L,O*ge,ge*me*O*O*O),X,ge*y*r(O*o)),Q=C(re,Re,Ye*(.6+.29*O));for(let se of[-1,1]){let Se=ge*V[K]*t(.88,1.11),Ce=se*r(o*O)*ge*.044,_=h(h(re,X,Se*se,Se*(.3+se*Le+r(O*12)*.1)),L,Se*.11+Ce);C(_,Re,Ye*(.75+.45*O+se*.14)*t(.7,1.15))}K>0&&(N(j,j+1,Q,Q+1),N(j+2,j,Q+2,Q),b(h(W,u,5e-4),h(re,u,5e-4),6e-4*(1-.7*O),54e-5*(1-.7*O),X,E,.54,.5)),j=Q,W=re}b(h(pe,L,-ge*.15),pe,7e-4,8e-4,X,E,.39,.5)}for(let ae=0;ae<119;ae++){let Me=t(-.05,o+.15),ge=t(1.52,4.27);H(ge*s(Me),ge*r(Me),t(.073,.161))}let $=f(11301680,9855018,11699255),J=new qe(8938808);function ie(ae,Me){let ge=a*e(),be=t(.8,1.25),L=l(ge),X=l(ge+o/2),pe=c(ae,.0105*be,Me),Re=n($),me;for(let[Le,Ye,y]of[[-11,.45,1],[-9,1,1],[-6,7,1],[-3,9.3,1],[0,10.3,1],[2,10.4,1],[2,9,0],[6,9,0],[14,8,0],[20,5,0],[23,1,0],[24,.15,0]]){let j=h(pe,L,Le*.001*be,-Le*12e-5*be),W=M.length/3,K=12;for(let O=0;O<K;O++){let re=a*O/K,Q=Ye*.001*be,se=(.62+.39*r(re))*(y?t(.54,1.3):t(.94,1.06));if(C(h(j,X,s(re)*Q,r(re)*Q),y?J:Re,se),me!==void 0){let Se=(O+1)%K;N(me+O,me+Se,W+O,W+Se)}}me=W}}for(let ae=0;ae<17;ae++)ie(t(-1.9,1.44),t(1.98,3.91));let B=new Ot;B.setAttribute("position",new lt(M,3)),B.setAttribute("color",new lt(R,3)),B.setIndex(w),B.computeVertexNormals(),B.computeBoundingSphere();let oe=new Mi({vertexColors:!0,side:Nt});oe.name="Waldboden \xB7 Kr\xE4uter und Laub";let xe=new gt(B,oe);xe.name="Gr\xE4ser, Farne, Sauerklee und Eicheln",xe.receiveShadow=!0;let Fe=new zt;return Fe.name="Lichtung",Fe.add(xe),Fe}var rt=(i=0,e=0,t=0)=>new P(i,e,t),vS=Math.PI/180,Kl=(i,e,t)=>wi.smoothstep(t,i,e),Yl=wi.lerp,Wg=wi.clamp,Yh={bark:"bark.jpg",normal:"bark-n.jpg",leaf:"leaf.webp",twig:"twig.webp",scar:"scar.jpg",moss:"moss.jpg",earth:"earth.jpg",earthN:"earth-n.jpg",meadow:"meadow.jpg",summit:"summit.jpg"},Zg=i=>(window.OAK_ASSETS||{})[i]||"assets/"+i,As=[[[-1.6,.64,5.02],[-.12,.73,1.08],52,2],[[-1.09,.77,3.54],[-.21,.56,1.42],49,2.4],[[-.65,2.16,2.24],[-.188,2.2,.84],46,3.2],[[.49,3.498,2.149],[.143,3.459,.884],47,2.3],[[1.16,4.81,3.8],[.54,6.17,1.05],61,2.38],[[1.21,8.05,3.84],[.683,8.25,1.965],51,2.4],[[-.214,12.12,4.51],[.395,12.37,3.066],56,3.05],[[.897,14.18,3.914],[.68,14.27,3.47],43,4.4],[[.542,14.818,3.991],[.71,14.928,3.494],47,4],[[.75,15.82,7.79],[.634,14.815,3.54],55,1.85],[[4.8,4.05,24.4],[.1,7.54,.12],47,2.75]];function qg(){let i=new zt,e=new _n([rt(2.94,.035,3.13),rt(2.46,.043,2.85),rt(1.71,.095,2.22),rt(1.59,.48,1.61),rt(1.592,2.84,1.48),rt(1.51,5.08,1.49),rt(1.38,7.07,1.441),rt(1.385,7.34,1.26),rt(1.4,7.41,.99),rt(1.416,7.32,.82),rt(1.46,7.11,.69),rt(1.56,6.2,.711),rt(1.81,3.31,.73),rt(1.89,.063,.76),rt(2.31,.01,.58)]),t=new bn({color:16283674,emissive:9319685,emissiveIntensity:.31,roughness:.89});t.onBeforeCompile=r=>{r.vertexShader=`varying vec2 cordUV;
`+r.vertexShader.replace("#include <project_vertex>",`cordUV=uv;
#include <project_vertex>`),r.fragmentShader=`varying vec2 cordUV;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
     float stripe=sin(4071.*cordUV.x-12.56637*cordUV.y);
     float plait=sin(3021.*cordUV.x+18.8495*cordUV.y);
     outgoingLight*=.86+(.22*plait-.41*smoothstep(.35,.8,stripe))*(1.-smoothstep(.00045,.0022,fwidth(cordUV.x)));
     #include <opaque_fragment>`)};let n=new nr(e,280,.014,12,!1),s=new gt(n,t);return s.castShadow=!0,i.add(s),i.userData.radius=r=>{let o=Kl(6,23,r);if(o===i.userData.prev)return;i.userData.prev=o;let{position:a,normal:c}=n.attributes,l=i.userData.base??=a.array.slice();for(let u=0;u<l.length;u++)a.array[u]=l[u]+c.array[u]*o*.012;a.needsUpdate=!0},i}function Hg(i){let e=new Vt({uniforms:{clearing:{value:i.meadow},summit:{value:i.summit},level:{value:0}},vertexShader:`varying vec3 ray;
    void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);gl_Position=p.xyww;}`,fragmentShader:`varying vec3 ray;
    uniform sampler2D clearing, summit;
    uniform float level;
    void main(){
      vec3 n=normalize(ray);float u=atan(n.x,-n.z)/6.2831853;
      float v=asin(n.y)/3.141593;
      vec3 a=texture2D(clearing,vec2(.302+u,.476+v*.87)).rgb;
      vec3 b=texture2D(summit,vec2(.532+u,.511+v*.46)).rgb;
      vec3 col=mix(a,b,level);
      col=col*vec3(1.14,1.04,.86)+vec3(.024,.022,.014);
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`,side:At,depthWrite:!1,depthTest:!0,fog:!1}),t=new gt(new tr(80,48,32),e);return t.frustumCulled=!1,t.renderOrder=30,t}function zg(i,e,t,n){let s=()=>new en(1,1,{depthTexture:new Si(1,1,Tn)}),r=s(),o=s(),a=new Vt({uniforms:{picture:{value:r.texture},depth:{value:r.depthTexture},zPlanes:{value:new De(t.near,t.far)},focus:{value:2},radius:{value:3},resolution:{value:new De(1,1)}},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 coord;
    uniform sampler2D picture,depth;
    uniform vec2 zPlanes,resolution;
    uniform float focus,radius;
    float zAt(vec2 uv){float z=texture2D(depth,uv).r;return zPlanes.x*zPlanes.y/(zPlanes.y-z*(zPlanes.y-zPlanes.x));}
    void main(){
     float z=zAt(coord);
     float blur=clamp(abs(1.-focus/z)-.068,0.,1.);
     float aperture=blur*radius*min(1.66,resolution.y/720.);
     vec3 outc=texture2D(picture,coord).rgb;
     if(aperture>.30){
      float total=1.;vec2 duv=vec2(0.,1.);
      for(int i=0;i<${n?"7":"14"};i++){
        duv=mat2(-.73737,.67549,-.67549,-.73737)*duv;
        vec2 p=coord+duv*sqrt((float(i)+1.)/${n?"7.":"14."})*aperture/resolution;
        vec3 c=texture2D(picture,p).rgb;
        float w=clamp(zAt(p)/min(focus*2.,z),.04,1.);
        outc+=w*c;total+=w;
      }
      outc/=total;
     }
     outc=pow(outc,vec3(.99,1.,1.035));
     float lum=dot(outc,vec3(.22,.70,.08));
     outc=mix(vec3(lum),outc,1.035);
     outc=max(vec3(.001),outc*1.10-vec3(.006,.004,.004));
     outc*=1.-.24*dot(coord-.5,coord-.5);
     gl_FragColor=vec4(outc,1.);
     #include <colorspace_fragment>
    }`,depthTest:!1,depthWrite:!1}),c=new hs,l=new _i(-1,1,1,-1,0,1);return c.add(new gt(new vi(2,2),a)),{size(u,h){r.setSize(u,h);let f=Math.min(1,Math.sqrt((n?47e4:11e5)/(u*h)));o.setSize(Math.round(u*f),Math.round(h*f))},draw(u,h,f){let p=f&&o.width<r.width?o:r;a.uniforms.resolution.value.set(p.width,p.height),a.uniforms.picture.value=p.texture,a.uniforms.depth.value=p.depthTexture,a.uniforms.focus.value=u,a.uniforms.radius.value=h,i.setRenderTarget(p),i.render(e,t),i.setRenderTarget(null),i.render(c,l)}}}function Jg(i,e){let t=i==="bark",n=i==="leaf"||i==="twig",s;return n?(s=new Mi({map:e[i],vertexColors:!0,side:Nt,alphaTest:.47,shadowSide:Nt}),s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
       float veinLight=max(0.,dot(normal,normalize(vec3(.5,.8,.2))));
       outgoingLight+=diffuseColor.rgb*vec3(.37,.45,.26)*(.95-.38*veinLight);
       #include <opaque_fragment>`)}):i?s=new bn({map:e[i],normalMap:t?e.normal:null,normalScale:new De(1.27,1.27),roughness:.96,vertexColors:!0}):s=new bn({color:8210213,vertexColors:!0,roughness:.9}),(t||i==="moss"||i==="scar")&&(s.onBeforeCompile=r=>{r.uniforms.growth={value:e.moss},r.vertexShader=`varying vec3 surfaceP;
`+r.vertexShader.replace("#include <project_vertex>",`surfaceP=position;
#include <project_vertex>`),r.fragmentShader=`uniform sampler2D growth; varying vec3 surfaceP;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 pt=surfaceP;
       vec2 q=vec2(pt.x-1.11*pt.y,pt.z-.59*pt.y);
       vec2 stoneuv=pt.xy+.58*pt.zy-.56*pt.zx;
       vec3 lich=texture2D(growth,stoneuv*.73).rgb;
       float variation=texture2D(growth,stoneuv*1.7).g;
       float creeping=(1.-smoothstep(.28,1.53,pt.y+variation*.6))*smoothstep(.058,.17,lich.g-.26*variation);
       float flicker=sin(q.x*4.+sin(q.y*13.))+sin(q.y*5.2+sin(q.x*7.7))*.8+.57*sin(31.*q.x+21.*q.y)+.3*cos(45.*q.y-14.*q.x);
       float sunfleck=smoothstep(.35,1.65,flicker)*(.95-.58*smoothstep(3.,11.,pt.y));
       float contact=.42+.58*smoothstep(-.04,.28,pt.y);
       float relief=max(0.,dot(normal,normalize(mat3(viewMatrix)*vec3(.91,.48,.41))));
       outgoingLight*=contact*(.79+.41*relief);
       outgoingLight=mix(outgoingLight,lich*vec3(.85,.73,.60)*(.35+relief),creeping*.73);
       outgoingLight+=contact*diffuseColor.rgb*vec3(1.,.86,.55)*sunfleck*(.24+relief)*1.76;
       #include <opaque_fragment>`)}),s}async function Kh(i,e){let t=new xa({canvas:i,alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});t.shadowMap.enabled=!0,t.shadowMap.type=ar,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let n=new hs,s=new wt(54,1,.009,122),r=matchMedia("(pointer:coarse)").matches,o=zg(t,n,s,r),a=new sr,c={},l=0;await Promise.all(Object.entries(Yh).map(async([V,H])=>{let $=await a.loadAsync(Zg(H));if(r){let J={bark:1536,normal:1280,earth:1024,meadow:2048,summit:2048,twig:768,leaf:1024}[V],ie=$.image;if(J&&ie.width>J){let B=document.createElement("canvas");B.width=J,B.height=Math.round(J*ie.height/ie.width);let oe=B.getContext("2d");oe&&(oe.imageSmoothingQuality="high",oe.drawImage(ie,0,0,B.width,B.height),$.image=B)}}$.colorSpace=["normal","earthN"].includes(V)?mn:Ft,["leaf","twig"].includes(V)||($.wrapS=$.wrapT=ts),["meadow","summit"].includes(V)&&($.wrapT=An),$.anisotropy=["leaf","twig","meadow","summit"].includes(V)?1:4,c[V]=$,e(++l/Object.keys(Yh).length*.78)}));let u=zh();e(.87);let h={};for(let V of u.children){let H=V.userData.map;V.material=h[H]??=Jg(H,c)}let f=qg();n.add(u,f);let p=new gt(new Qs(37,96),new bn({map:c.earth,normalMap:c.earthN,normalScale:new De(.91,.91),color:11973009,roughness:1}));p.material.transparent=!0,p.material.depthWrite=!1,p.material.onBeforeCompile=V=>{V.vertexShader=`varying vec2 soil;
`+V.vertexShader.replace("#include <project_vertex>",`soil=position.xy;
#include <project_vertex>`),V.fragmentShader=`varying vec2 soil;
`+V.fragmentShader.replace("#include <opaque_fragment>",`
     float r=length(soil);
     float grass=smoothstep(2.4,5.5,r+.34*sin(4.*soil.x)*sin(2.1*soil.y));
     diffuseColor.a*=1.-smoothstep(5.2,12.6,r);
     outgoingLight=mix(outgoingLight*vec3(.68,.77,.71),outgoingLight*vec3(.54,1.04,.45)+vec3(.062,.088,.023),grass);
     outgoingLight*=.38+.62*smoothstep(.98,3.05,r);
     #include <opaque_fragment>`)},p.rotation.x=-Math.PI*.5,p.position.y=-.008,p.receiveShadow=!0,c.earth.repeat.set(28,28),c.earthN.repeat.set(28,28);let x=Jh();n.add(p,x);let v=Hg(c);n.add(v);let m=new or(16775658,9213305,1.56),d=new bi(16772547,3.12);d.position.set(16,17,8),d.target.position.set(0,6,0),d.castShadow=!0,d.shadow.mapSize.setScalar(r?1536:3072),Object.assign(d.shadow.camera,{left:-10.6,right:10.6,bottom:-11,top:11,near:1,far:48}),d.shadow.camera.updateProjectionMatrix(),d.shadow.bias=-15e-5,d.shadow.normalBias=.017,d.shadow.radius=1.6;let T=new bi(16774094,1.11);T.position.set(3.21,4.72,-6.11);let E=new bi(14740991,.69);E.position.set(-5.71,2.48,2.56),n.add(m,d,d.target,T,E),n.fog=new Xs(12961964,.0078);let M,R,w,C,N;function b(V,H){M=V,R=H,w=V/H<=1.1;let $=Math.min(window.devicePixelRatio||1,Math.sqrt((r?117e4:27e5)/(V*H)),1.8);t.setPixelRatio($),t.setSize(V,H,!1);let J=t.getDrawingBufferSize(new De);o.size(J.x,J.y),s.aspect=V/H;let ie=As.map(oe=>rt(...oe[1])),B=As.map(oe=>rt(...oe[0]));w&&(B[0]=rt(-1.27,.85,5.26),ie[0]=rt(.02,.8,1.05),B[2]=rt(-.75,2.11,2.55),B[3]=rt(.59,3.49,2.326),B[5]=rt(1.116,8.03,4.045),B[7]=rt(.814,14.2,4.049),B[8]=rt(.602,14.785,4.079),B[9]=rt(.68,15.86,7.88),B[10]=rt(4.5,4.1,A(V,H))),C=new _n(B,!1,"centripetal"),N=new _n(ie,!1,"centripetal")}function A(V,H){return Math.min(62,Math.max(26,22*H/V))}let I=new P;function G(V,H){let $=Wg(V,0,10),J=Math.min(9,Math.floor($)),ie=$-J,B=Kl(0,1,ie),oe=C.getPoint($*.1),xe=N.getPoint($*.1),Fe=Yl(As[J][2],As[J+1][2],B),ae=Yl(As[J][3],As[J+1][3],B),Me=w?0:.19,ge=w?-.193:0;w&&(Fe+=Yl(J===10?1:10,J===9?1:10,B)),J===9&&(oe.y+=Math.sin(ie*Math.PI)*2.21,oe.x+=Math.sin(ie*Math.PI)*3.49),H&&(oe=H.camera,xe=H.target,Fe=47,ae=1.75,Me=ge=0);let be=H?0:Kl(8.8,15.2,oe.y);v.material.uniforms.level.value=be,v.position.copy(oe),s.position.copy(oe),s.fov=Fe,s.lookAt(xe),s.setViewOffset(M,R,-M*Me,-R*ge,M,R),s.updateMatrixWorld(!0),x.visible=!!H||oe.y<6||oe.distanceTo(xe)>12,p.visible=!!H||oe.y<8||oe.distanceTo(xe)>14;let L=xe.distanceTo(oe);return f.userData.radius(L),o.draw(L,ae,!H&&!Number.isInteger($)),I.copy(xe).project(s),{x:(1+I.x)*M/2,y:(1-I.y)*R/2,p:s.position.clone(),target:xe,near:L}}return{draw:G,size:b,tree:u,scene:n,camera:s,renderer:t}}var Xh=["data:image/jpeg;base64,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","data:image/jpeg;base64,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","data:image/jpeg;base64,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","data:image/jpeg;base64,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","data:image/jpeg;base64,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","data:image/jpeg;base64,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","data:image/jpeg;base64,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","data:image/jpeg;base64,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","data:image/jpeg;base64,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","data:image/jpeg;base64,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","data:image/jpeg;base64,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"];var ft=i=>document.getElementById(i),Cs=ft("stage"),Wn=ft("oakCanvas"),Dt=ft("route"),Ni=ft("pin"),jh=ft("leader"),eu=ft("next"),_s=ft("orbit"),ws=Array.from(document.querySelectorAll("article.copy")),an=ws.length-1,tu=ws.map((i,e)=>e===0?"Einstieg":e===an?"Die ganze Eiche":i.querySelector("h2").textContent),Kg=["Aufstieg starten","Zur Borke","Zur Astwunde","In die Krone","Zur Astgabel","Zu den Fein\xE4sten","Zum Eichenblatt","Zur Triebspitze","Zum Kronendach","Die ganze Eiche","Zum Anfang"],Mr=matchMedia("(prefers-reduced-motion: reduce)"),yn=(i,e,t)=>Math.min(e,Math.max(i,t)),Qh=i=>i*i*(3-2*i),nu=tu.map((i,e)=>{let t=document.createElement("button");t.dataset.jump=e;let n=document.createElement("div"),s=new Image,r=document.createElement("span"),o=document.createElement("i");return s.alt="",s.src=Xh[e],n.append(s),r.textContent=i,o.textContent=e===0?"\u2193":e===an?"\u2197":String(e).padStart(2,"0"),t.append(n,r,o),ft("chapters").append(t),t}),Sr=0,Ma=0,Di=0,Ut=0,on=0,bs=-1,Rs=-1,Zn=!1,Aa=0,Ql=0,_a,$h=1,Ta,Xl=-1,iu,rn=!1;function tc(i,e=!1){if(i===Rs&&!e)return;i!==Rs&&(Zn=!1),Rs=i;let t=i>0&&i<an;if(ws.forEach((p,x)=>{let v=x===i&&!Zn;p.classList.toggle("shown",v),p.setAttribute("aria-hidden",String(!v))}),Ni.classList.toggle("visible",t),Ni.setAttribute("aria-expanded",String(t&&!Zn)),jh.classList.toggle("on",t&&!Zn),!t)return;Ni.setAttribute("aria-label",tu[i]+(Zn?" einblenden":" ausblenden")),Ni.setAttribute("aria-controls",ws[i].id);let{x:n,y:s}=iu;Ni.style.left=n+"px",Ni.style.top=s+"px";let r=ws[i].querySelector("h2"),o=r.getBoundingClientRect(),a=new Range;a.selectNodeContents(r);let c=a.getBoundingClientRect(),l=Math.round(c.right+Math.min(32,.017*Sr)),u=o.top+.4*o.height,h=n-26,f=Math.min(Math.max(0,h-l)*.53,Math.abs(s-u));jh.querySelector("path").setAttribute("d",h>l+15?"M"+h+" "+s+" L"+(h-f)+" "+u+" H"+l:"M0 0H0")}function Ar(i=!1){if(rn){Xg();return}let e=Mr.matches?Math.round(on):on,t=Math.round(e),n=Math.min(an-1,Math.floor(e)),s=n===0?.025:.19,r=n+Qh(yn(0,1,(e-n-s)/(.81-s)));(r!==Xl||i)&&(iu=Ta.draw(r),Xl=r,ft("skyShade").style.opacity=String(.17+.52*Qh(yn(0,1,(Xl-6)*.65)))),ft("progress").style.transform="scaleX("+on/an+")",bs!==t&&(bs=t,ft("nextText").textContent=Kg[t],eu.classList.toggle("restart",t===an),nu.forEach((o,a)=>a===t?o.setAttribute("aria-current","step"):o.removeAttribute("aria-current"))),tc(Number.isInteger(r)?t:-1,i)}function su(i){Aa=0;let e=yn(5,70,i-Ql);Ql=i;let t=Ut-on;Mr.matches||Math.abs(t)<.001?on=Ut:on+=yn(-.105,.105,t*(1-Math.exp(-e/84))),Ar(),!rn&&on!==Ut&&(Aa=requestAnimationFrame(su))}function ba(){Aa||(Ql=performance.now()-16,Aa=requestAnimationFrame(su))}function $l(){if(rn||!Di)return;let i=yn(0,an,window.scrollY/Di);Math.abs(i-Ut)>1e-4&&($h=i>Ut?1:-1),Ut=i,clearTimeout(_a),!Mr.matches&&!Dt.open&&(_a=setTimeout(()=>{let e=Ut%1;!rn&&!Dt.open&&e>(Ut<1?.025:.19)&&e<.81&&yr($h>0?Math.ceil(Ut):Math.floor(Ut))},340)),ba()}function ec(){let i=Cs.clientWidth,e=Cs.clientHeight,t=Sr>0;Sr=i,Ma=e,document.body.style.height=Math.round(innerHeight+an*Math.max(.96*Ma,420))+"px",Di=(document.documentElement.scrollHeight-innerHeight)/an,t?window.scrollTo(0,Ut*Di):Ut=on=yn(0,an,window.scrollY/Di),Ta.size(i,e),Ar(!0)}function yr(i,e=!1){clearTimeout(_a),Dt.open&&Dt.close(),rn&&va(!1);let t=yn(0,an,i),n=e||Mr.matches||Math.abs(t-on)>1.3;n&&(on=t,Ut=t,Ar()),window.scrollTo({top:t*Di,behavior:n?"instant":"smooth"}),Zn&&t===Rs&&(Zn=!1,tc(Rs,!0))}function ru(){let i=ws.findIndex(e=>e.id===location.hash.slice(1));i>=0&&yr(i,!0)}var Ea=.36,Es=-.12,vr=24,Ts=new Map;function Xg(){let i=new P(0,7.36,0),e=new P().setFromSphericalCoords(vr,Math.PI/2-Math.max(Es,Math.asin(-6.78/vr)),Ea).add(i);Ta.draw(0,{target:i,camera:e})}function va(i){clearTimeout(_a),rn=i,Ts.clear(),i&&(Ea=.36,Es=-.12,vr=Math.min(62,Math.max(23.4,23.5*Ma/Sr)),window.scrollTo({top:Ut*Di,behavior:"instant"})),Cs.classList.toggle("free",i),ft("controls").hidden=!i,_s.setAttribute("aria-pressed",String(i));let e=i?"Zur\xFCck zum Aufstieg":"Eiche frei drehen";_s.setAttribute("aria-label",e),_s.title=e,_s.querySelector("span").textContent=i?"Aufstieg":"Frei drehen",i||(on=Ut,_s.focus({preventScroll:!0}),$l()),Ar(!0)}function xr(i){vr=yn(10.7,66,vr*i),ba()}function jl(){let i=[...Ts.values()];return i.length===2?Math.hypot(i[1].clientX-i[0].clientX,i[1].clientY-i[0].clientY):0}function jg(){document.querySelectorAll("[data-jump]").forEach(i=>i.addEventListener("click",()=>yr(+i.dataset.jump))),Ni.addEventListener("click",()=>{Zn=!Zn,tc(Rs,!0)}),eu.addEventListener("click",()=>yr(bs===an?0:bs+1)),ft("menu").addEventListener("click",()=>{Dt.showModal(),Dt.scrollTop=0;let e=nu[bs].getBoundingClientRect().bottom-Dt.getBoundingClientRect().bottom;e>0&&(Dt.scrollTop=e+50)}),ft("dismiss").addEventListener("click",()=>Dt.close()),Dt.addEventListener("click",i=>{if(i.target!==Dt)return;let e=Dt.getBoundingClientRect();(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&Dt.close()}),Dt.addEventListener("close",()=>{rn||$l()}),_s.addEventListener("click",()=>va(!rn)),ft("back").addEventListener("click",()=>va(!1)),ft("near").addEventListener("click",()=>xr(.82)),ft("far").addEventListener("click",()=>xr(1/.82)),Wn.addEventListener("pointerdown",i=>{rn&&(Wn.setPointerCapture(i.pointerId),Ts.set(i.pointerId,i))}),Wn.addEventListener("pointermove",i=>{let e=Ts.get(i.pointerId);if(!e||!rn)return;let t=jl();if(Ts.set(i.pointerId,i),t>2&&jl()>2){xr(t/jl());return}Ea-=(i.clientX-e.clientX)*4.5/Sr,Es=yn(-.26,.89,Es+(i.clientY-e.clientY)*2.65/Ma),ba()});for(let i of["pointerup","pointercancel","lostpointercapture"])Wn.addEventListener(i,e=>Ts.delete(e.pointerId));Wn.addEventListener("wheel",i=>{rn&&(i.preventDefault(),xr(Math.exp(yn(-.3,.3,i.deltaY*.0012))))},{passive:!1}),window.addEventListener("keydown",i=>{if(Dt.open||i.altKey||i.ctrlKey||i.metaKey||i.shiftKey&&i.key!=="+")return;let e={ArrowDown:1,ArrowRight:1,PageDown:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[i.key];if(rn){if(i.key==="Escape"){va(!1);return}if(i.key==="+"||i.key==="-"){xr(i.key==="+"?.82:1/.82);return}e&&(i.preventDefault(),i.key==="ArrowRight"||i.key==="ArrowLeft"?Ea+=e*.16:Es=yn(-.26,.89,Es-e*.1),ba())}else e&&(i.preventDefault(),yr(bs+e))}),window.addEventListener("hashchange",ru),window.addEventListener("scroll",$l,{passive:!0}),window.addEventListener("resize",ec),Mr.addEventListener("change",()=>{on=Ut,ec()}),document.addEventListener("visibilitychange",()=>{document.hidden||Ar(!0)})}function ou(i){console.error(i),ft("loading").hidden=!1,ft("bar").hidden=!0,ft("loadText").textContent="Die 3D-Ansicht konnte nicht geladen werden.",ft("fallback").hidden=!1,Cs.inert=!0}async function Qg(){Cs.inert=!0;let i=ft("meter"),e=t=>{i.style.transform="scaleX("+t+")"};if(!window.WebGL2RenderingContext||!Wn.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"}))throw new Error("WebGL 2");Ta=await Kh(Wn,e),await document.fonts.ready,jg(),ec(),ru(),e(1),Wn.addEventListener("webglcontextlost",t=>{t.preventDefault(),ou(new Error("WebGL context lost"))}),Wn.addEventListener("webglcontextrestored",()=>location.reload()),requestAnimationFrame(()=>requestAnimationFrame(()=>{Cs.inert=!1,ft("loading").hidden=!0}))}Qg().catch(ou);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
