(()=>{var Hu=0,tc=1,ku=2;var Ih=1,Vu=2,Jn=3,di=0,Wt=1,Gt=2;var hi=0,us=1,Bn=2,nc=3,ic=4,Gu=5,Ri=100,Wu=101,Xu=102,sc=103,rc=104,qu=200,Yu=201,Zu=202,Ju=203,Ia=204,Da=205,$u=206,ju=207,Ku=208,Qu=209,ed=210,td=211,nd=212,id=213,sd=214,rd=0,od=1,ad=2,jr=3,ld=4,cd=5,hd=6,ud=7,Ao=0,dd=1,fd=2,Fn=0,pd=1,md=2,gd=3,xd=4,_d=5,vd=6;var Dh=300,ps=301,ms=302,Ua=303,Na=304,Ro=306,qs=1e3,Rn=1001,Oa=1002,Rt=1003,oc=1004;var $o=1005;var Ht=1006,yd=1007;var Ys=1008;var ui=1009,Md=1010,bd=1011,Ml=1012,Uh=1013,On=1014,ci=1015,Zs=1016,Nh=1017,Oh=1018,Pi=1020,Ed=1021,Cn=1023,Sd=1024,Td=1025,Li=1026,gs=1027,wd=1028,Fh=1029,Ad=1030,Bh=1031,zh=1033,jo=33776,Ko=33777,Qo=33778,ea=33779,ac=35840,lc=35841,cc=35842,hc=35843,Hh=36196,uc=37492,dc=37496,fc=37808,pc=37809,mc=37810,gc=37811,xc=37812,_c=37813,vc=37814,yc=37815,Mc=37816,bc=37817,Ec=37818,Sc=37819,Tc=37820,wc=37821,ta=36492,Ac=36494,Rc=36495,Rd=36283,Cc=36284,Pc=36285,Lc=36286;var Kr=2300,Qr=2301,na=2302,Ic=2400,Dc=2401,Uc=2402;var kh=3e3,Ii=3001,Cd=3200,Pd=3201,bl=0,Ld=1,xn="",mt="srgb",Kn="srgb-linear",El="display-p3",Co="display-p3-linear",eo="linear",xt="srgb",to="rec709",no="p3";var Xi=7680;var Nc=519,Id=512,Dd=513,Ud=514,Vh=515,Nd=516,Od=517,Fd=518,Bd=519,Oc=35044;var Fc="300 es",Fa=1035,jn=2e3,io=2001,fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ia=Math.PI/180,so=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function kt(i,e,t){return Math.max(e,Math.min(t,i))}function zd(i,e){return(i%e+e)%e}function sa(i,e,t){return(1-t)*i+t*e}function Bc(i){return(i&i-1)===0&&i!==0}function Ba(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ns(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],_=s[0],p=s[3],m=s[6],M=s[1],v=s[4],A=s[7],N=s[2],L=s[5],C=s[8];return r[0]=a*_+o*M+l*N,r[3]=a*p+o*v+l*L,r[6]=a*m+o*A+l*C,r[1]=c*_+h*M+d*N,r[4]=c*p+h*v+d*L,r[7]=c*m+h*A+d*C,r[2]=f*_+u*M+g*N,r[5]=f*p+u*v+g*L,r[8]=f*m+u*A+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=t*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ra.makeScale(e,t)),this}rotate(e){return this.premultiply(ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ra=new Qe;function Gh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){let i=Js("canvas");return i.style.display="block",i}var zc={};function ks(i){i in zc||(zc[i]=!0,console.warn(i))}var Hc=new Qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),kc=new Qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Tr={[Kn]:{transfer:eo,primaries:to,toReference:i=>i,fromReference:i=>i},[mt]:{transfer:xt,primaries:to,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Co]:{transfer:eo,primaries:no,toReference:i=>i.applyMatrix3(kc),fromReference:i=>i.applyMatrix3(Hc)},[El]:{transfer:xt,primaries:no,toReference:i=>i.convertSRGBToLinear().applyMatrix3(kc),fromReference:i=>i.applyMatrix3(Hc).convertLinearToSRGB()}},kd=new Set([Kn,Co]),ft={enabled:!0,_workingColorSpace:Kn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!kd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Tr[e].toReference,s=Tr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Tr[i].primaries},getTransfer:function(i){return i===xn?eo:Tr[i].transfer}};function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,ro=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qi===void 0&&(qi=Js("canvas")),qi.width=e.width,qi.height=e.height;let n=qi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=qi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ds(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ds(t[n]/255)*255):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vd=0,oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ss(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(aa(s[a].image)):r.push(aa(s[a]))}else r=aa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gd=0,an=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=Ht,a=Ys,o=Cn,l=ui,c=i.DEFAULT_ANISOTROPY,h=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ss(),this.name="",this.source=new oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ii?mt:xn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===mt?Ii:kh}set encoding(e){ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ii?mt:xn}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Dh;an.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,A=(u+1)/2,N=(m+1)/2,L=(h+f)/4,C=(d+_)/4,B=(g+p)/4;return v>A&&v>N?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=L/n,r=C/n):A>N?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=L/s,r=B/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=C/r,s=B/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-_)/M,this.z=(f-h)/M,this.w=Math.acos((c+u+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(ks("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ii?mt:xn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new oo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ha=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==f||c!==u||h!==g){let p=1-o,m=l*f+c*u+h*g+d*_,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let N=Math.sqrt(v),L=Math.atan2(N,m*M);p=Math.sin(p*L)/N,o=Math.sin(o*L)/N}let A=o*M;if(l=l*p+f*A,c=c*p+u*A,h=h*p+g*A,d=d*p+_*A,p===1-o){let N=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=N,c*=N,h*=N,d*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*u-c*f,e[t+1]=l*g+h*f+c*d-o*u,e[t+2]=c*g+h*u+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},la=new P,Vc=new nn,Di=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Ar.subVectors(this.max,Os),Yi.subVectors(e.a,Os),Zi.subVectors(e.b,Os),Ji.subVectors(e.c,Os),si.subVectors(Zi,Yi),ri.subVectors(Ji,Zi),Ei.subVectors(Yi,Ji);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ei.z,Ei.y,si.z,0,-si.x,ri.z,0,-ri.x,Ei.z,0,-Ei.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ei.y,Ei.x,0];return!ca(t,Yi,Zi,Ji,Ar)||(t=[1,0,0,0,1,0,0,0,1],!ca(t,Yi,Zi,Ji,Ar))?!1:(Rr.crossVectors(si,ri),t=[Rr.x,Rr.y,Rr.z],ca(t,Yi,Zi,Ji,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wn=[new P,new P,new P,new P,new P,new P,new P,new P],Tn=new P,wr=new Di,Yi=new P,Zi=new P,Ji=new P,si=new P,ri=new P,Ei=new P,Os=new P,Ar=new P,Rr=new P,Si=new P;function ca(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wd=new Di,Fs=new P,ha=new P,$s=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let t=Fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(ha)),this.expandByPoint(Fs.copy(e.center).sub(ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new P,ua=new P,Cr=new P,oi=new P,da=new P,Pr=new P,fa=new P,lo=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ua.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(ua);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cr),o=oi.dot(this.direction),l=-oi.dot(Cr),c=oi.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let _=1/h;d*=_,f*=_,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ua).addScaledVector(Cr,f),u}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,s,r){da.subVectors(t,e),Pr.subVectors(n,e),fa.crossVectors(da,Pr);let a=this.direction.dot(fa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,e);let l=o*this.direction.dot(Pr.crossVectors(oi,Pr));if(l<0)return null;let c=o*this.direction.dot(da.cross(oi));if(c<0||l+c>a)return null;let h=-o*oi.dot(fa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,s,r,a,o,l,c,h,d,f,u,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,u,g,_,p)}set(e,t,n,s,r,a,o,l,c,h,d,f,u,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),a=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,g=c*h,_=c*d;t[0]=f+_*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,g=c*h,_=c*d;t[0]=f-_*o,t[4]=-a*d,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,u=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-u,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*d,t[8]=g*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+g,t[10]=f-_*d}else if(e.order==="XZY"){let f=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+_,t[5]=a*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=o*h,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xd,e,qd)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),ai.crossVectors(n,un),ai.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ai.crossVectors(n,un)),ai.normalize(),Lr.crossVectors(un,ai),s[0]=ai.x,s[4]=Lr.x,s[8]=un.x,s[1]=ai.y,s[5]=Lr.y,s[9]=un.y,s[2]=ai.z,s[6]=Lr.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],_=n[6],p=n[10],m=n[14],M=n[3],v=n[7],A=n[11],N=n[15],L=s[0],C=s[4],B=s[8],S=s[12],T=s[1],W=s[5],ne=s[9],J=s[13],I=s[2],V=s[6],Y=s[10],se=s[14],oe=s[3],$=s[7],le=s[11],he=s[15];return r[0]=a*L+o*T+l*I+c*oe,r[4]=a*C+o*W+l*V+c*$,r[8]=a*B+o*ne+l*Y+c*le,r[12]=a*S+o*J+l*se+c*he,r[1]=h*L+d*T+f*I+u*oe,r[5]=h*C+d*W+f*V+u*$,r[9]=h*B+d*ne+f*Y+u*le,r[13]=h*S+d*J+f*se+u*he,r[2]=g*L+_*T+p*I+m*oe,r[6]=g*C+_*W+p*V+m*$,r[10]=g*B+_*ne+p*Y+m*le,r[14]=g*S+_*J+p*se+m*he,r[3]=M*L+v*T+A*I+N*oe,r[7]=M*C+v*W+A*V+N*$,r[11]=M*B+v*ne+A*Y+N*le,r[15]=M*S+v*J+A*se+N*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*u-n*l*u)+_*(+t*l*u-t*c*f+r*a*f-s*a*u+s*c*h-r*l*h)+p*(+t*c*d-t*o*u-r*a*d+n*a*u+r*o*h-n*c*h)+m*(-s*o*h-t*l*d+t*o*f+s*a*d-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],_=e[13],p=e[14],m=e[15],M=d*p*c-_*f*c+_*l*u-o*p*u-d*l*m+o*f*m,v=g*f*c-h*p*c-g*l*u+a*p*u+h*l*m-a*f*m,A=h*_*c-g*d*c+g*o*u-a*_*u-h*o*m+a*d*m,N=g*d*l-h*_*l-g*o*f+a*_*f+h*o*p-a*d*p,L=t*M+n*v+s*A+r*N;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/L;return e[0]=M*C,e[1]=(_*f*r-d*p*r-_*s*u+n*p*u+d*s*m-n*f*m)*C,e[2]=(o*p*r-_*l*r+_*s*c-n*p*c-o*s*m+n*l*m)*C,e[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*u-n*l*u)*C,e[4]=v*C,e[5]=(h*p*r-g*f*r+g*s*u-t*p*u-h*s*m+t*f*m)*C,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*m-t*l*m)*C,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*u+t*l*u)*C,e[8]=A*C,e[9]=(g*d*r-h*_*r-g*n*u+t*_*u+h*n*m-t*d*m)*C,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*m+t*o*m)*C,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*u-t*o*u)*C,e[12]=N*C,e[13]=(h*_*s-g*d*s+g*n*f-t*_*f-h*n*p+t*d*p)*C,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*p-t*o*p)*C,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*f+t*o*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,g=r*d,_=a*h,p=a*d,m=o*d,M=l*c,v=l*h,A=l*d,N=n.x,L=n.y,C=n.z;return s[0]=(1-(_+m))*N,s[1]=(u+A)*N,s[2]=(g-v)*N,s[3]=0,s[4]=(u-A)*L,s[5]=(1-(f+m))*L,s[6]=(p+M)*L,s[7]=0,s[8]=(g+v)*C,s[9]=(p-M)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$i.set(s[0],s[1],s[2]).length(),a=$i.set(s[4],s[5],s[6]).length(),o=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wn.copy(this);let c=1/r,h=1/a,d=1/o;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,t.setFromRotationMatrix(wn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=jn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),u,g;if(o===jn)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===io)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jn){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(a-r),f=(t+e)*c,u=(n+s)*h,g,_;if(o===jn)g=(a+r)*d,_=-2*d;else if(o===io)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$i=new P,wn=new _t,Xd=new P(0,0,0),qd=new P(1,1,1),ai=new P,Lr=new P,un=new P,Gc=new _t,Wc=new nn,Qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yd=0,Xc=new P,ji=new nn,qn=new _t,Ir=new P,Bs=new P,Zd=new P,Jd=new nn,qc=new P(1,0,0),Yc=new P(0,1,0),Zc=new P(0,0,1),$d={type:"added"},jd={type:"removed"},Xt=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Qn,n=new nn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Qe}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Yc,e)}rotateZ(e){return this.rotateOnAxis(Zc,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Yc,e)}translateZ(e){return this.translateOnAxis(Zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ir.copy(e):Ir.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Bs,Ir,this.up):qn.lookAt(Ir,Bs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(qn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent($d)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,Zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new P(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new P,Yn=new P,pa=new P,Zn=new P,Ki=new P,Qi=new P,Jc=new P,ma=new P,ga=new P,xa=new P,Dr=!1,as=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),Yn.subVectors(n,t),pa.subVectors(e,t);let a=An.dot(An),o=An.dot(Yn),l=An.dot(pa),c=Yn.dot(Yn),h=Yn.dot(pa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getUV(e,t,n,s,r,a,o,l){return Dr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Dr=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),Yn.subVectors(e,t),An.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),An.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Dr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Dr=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ki.subVectors(s,n),Qi.subVectors(r,n),ma.subVectors(e,n);let l=Ki.dot(ma),c=Qi.dot(ma);if(l<=0&&c<=0)return t.copy(n);ga.subVectors(e,s);let h=Ki.dot(ga),d=Qi.dot(ga);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ki,a);xa.subVectors(e,r);let u=Ki.dot(xa),g=Qi.dot(xa);if(g>=0&&u<=g)return t.copy(r);let _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Qi,o);let p=h*g-u*d;if(p<=0&&d-h>=0&&u-g>=0)return Jc.subVectors(r,s),o=(d-h)/(d-h+(u-g)),t.copy(s).addScaledVector(Jc,o);let m=1/(p+_+f);return a=_*m,o=f*m,t.copy(n).addScaledVector(Ki,a).addScaledVector(Qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function _a(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=zd(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_a(a,r,e+1/3),this.g=_a(a,r,e),this.b=_a(a,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=Wh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return ft.fromWorkingColorSpace(jt.copy(this),e),Math.round(kt(jt.r*255,0,255))*65536+Math.round(kt(jt.g*255,0,255))*256+Math.round(kt(jt.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=mt){ft.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Ur);let n=sa(li.h,Ur.h,t),s=sa(li.s,Ur.s,t),r=sa(li.l,Ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new We;We.NAMES=Wh;var Kd=0,pi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=us,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Da,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},et=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new P,Nr=new Me,on=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oc&&(e.usage=this.usage),e}};var co=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ho=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Qd=0,gn=new _t,va=new Xt,es=new P,dn=new Di,zs=new Di,Ut=new P,qt=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?ho:co)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return va.lookAt(e),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new it(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(dn.min,zs.min),dn.expandByPoint(Ut),Ut.addVectors(dn.max,zs.max),dn.expandByPoint(Ut)):(dn.expandByPoint(zs.min),dn.expandByPoint(zs.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ut.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(e,c),Ut.add(es)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let T=0;T<o;T++)c[T]=new P,h[T]=new P;let d=new P,f=new P,u=new P,g=new Me,_=new Me,p=new Me,m=new P,M=new P;function v(T,W,ne){d.fromArray(s,T*3),f.fromArray(s,W*3),u.fromArray(s,ne*3),g.fromArray(a,T*2),_.fromArray(a,W*2),p.fromArray(a,ne*2),f.sub(d),u.sub(d),_.sub(g),p.sub(g);let J=1/(_.x*p.y-p.x*_.y);isFinite(J)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(u,-_.y).multiplyScalar(J),M.copy(u).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(J),c[T].add(m),c[W].add(m),c[ne].add(m),h[T].add(M),h[W].add(M),h[ne].add(M))}let A=this.groups;A.length===0&&(A=[{start:0,count:n.length}]);for(let T=0,W=A.length;T<W;++T){let ne=A[T],J=ne.start,I=ne.count;for(let V=J,Y=J+I;V<Y;V+=3)v(n[V+0],n[V+1],n[V+2])}let N=new P,L=new P,C=new P,B=new P;function S(T){C.fromArray(r,T*3),B.copy(C);let W=c[T];N.copy(W),N.sub(C.multiplyScalar(C.dot(W))).normalize(),L.crossVectors(B,W);let J=L.dot(h[T])<0?-1:1;l[T*4]=N.x,l[T*4+1]=N.y,l[T*4+2]=N.z,l[T*4+3]=J}for(let T=0,W=A.length;T<W;++T){let ne=A[T],J=ne.start,I=ne.count;for(let V=J,Y=J+I;V<Y;V+=3)S(n[V+0]),S(n[V+1]),S(n[V+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let m=0;m<h;m++)f[g++]=c[u++]}return new on(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$c=new _t,Ti=new lo,Or=new $s,jc=new P,ts=new P,ns=new P,is=new P,ya=new P,Fr=new P,Br=new Me,zr=new Me,Hr=new Me,Kc=new P,Qc=new P,eh=new P,kr=new P,Vr=new P,Le=class extends Xt{constructor(e=new qt,t=new et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ya.fromBufferAttribute(d,e),a?Fr.addScaledVector(ya,h):Fr.addScaledVector(ya.sub(t),h))}t.add(Fr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Ti.copy(e.ray).recast(e.near),!(Or.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Or,jc)===null||Ti.origin.distanceToSquared(jc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Ti.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,u.start),v=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let A=M,N=v;A<N;A+=3){let L=o.getX(A),C=o.getX(A+1),B=o.getX(A+2);s=Gr(this,m,e,n,c,h,d,L,C,B),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){let M=o.getX(p),v=o.getX(p+1),A=o.getX(p+2);s=Gr(this,a,e,n,c,h,d,M,v,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,u.start),v=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let A=M,N=v;A<N;A+=3){let L=A,C=A+1,B=A+2;s=Gr(this,m,e,n,c,h,d,L,C,B),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){let M=p,v=p+1,A=p+2;s=Gr(this,a,e,n,c,h,d,M,v,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ef(i,e,t,n,s,r,a,o){let l;if(e.side===Wt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===di,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vr);return c<t.near||c>t.far?null:{distance:c,point:Vr.clone(),object:i}}function Gr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ts),i.getVertexPosition(l,ns),i.getVertexPosition(c,is);let h=ef(i,e,t,n,ts,ns,is,kr);if(h){s&&(Br.fromBufferAttribute(s,o),zr.fromBufferAttribute(s,l),Hr.fromBufferAttribute(s,c),h.uv=as.getInterpolation(kr,ts,ns,is,Br,zr,Hr,new Me)),r&&(Br.fromBufferAttribute(r,o),zr.fromBufferAttribute(r,l),Hr.fromBufferAttribute(r,c),h.uv1=as.getInterpolation(kr,ts,ns,is,Br,zr,Hr,new Me),h.uv2=h.uv1),a&&(Kc.fromBufferAttribute(a,o),Qc.fromBufferAttribute(a,l),eh.fromBufferAttribute(a,c),h.normal=as.getInterpolation(kr,ts,ns,is,Kc,Qc,eh,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};as.getNormal(ts,ns,is,d.normal),h.face=d}return h}var pt=class i extends qt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2));function g(_,p,m,M,v,A,N,L,C,B,S){let T=A/C,W=N/B,ne=A/2,J=N/2,I=L/2,V=C+1,Y=B+1,se=0,oe=0,$=new P;for(let le=0;le<Y;le++){let he=le*W-J;for(let K=0;K<V;K++){let ie=K*T-ne;$[_]=ie*M,$[p]=he*v,$[m]=I,c.push($.x,$.y,$.z),$[_]=0,$[p]=0,$[m]=L>0?1:-1,h.push($.x,$.y,$.z),d.push(K/C),d.push(1-le/B),se+=1}}for(let le=0;le<B;le++)for(let he=0;he<C;he++){let K=f+he+V*le,ie=f+he+V*(le+1),ae=f+(he+1)+V*(le+1),Ee=f+(he+1)+V*le;l.push(K,ie,Ee),l.push(ie,ae,Ee),oe+=6}o.addGroup(u,oe,S),u+=oe,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let s in n)e[s]=n[s]}return e}function tf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xh(i){return i.getRenderTarget()===null?i.outputColorSpace:ft.workingColorSpace}var nf={clone:xs,merge:tn},sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},uo=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vt=class extends uo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=so*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return so*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ss=-90,rs=1,ka=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(ss,rs,e,t);s.layers=this.layers,this.add(s);let r=new Vt(ss,rs,e,t);r.layers=this.layers,this.add(r);let a=new Vt(ss,rs,e,t);a.layers=this.layers,this.add(a);let o=new Vt(ss,rs,e,t);o.layers=this.layers,this.add(o);let l=new Vt(ss,rs,e,t);l.layers=this.layers,this.add(l);let c=new Vt(ss,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fo=class extends an{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ps,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Va=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(ks("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ii?mt:xn),this.texture=new fo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ht}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pt(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:hi});r.uniforms.tEquirect.value=t;let a=new Le(s,r),o=t.minFilter;return t.minFilter===Ys&&(t.minFilter=Ht),new ka(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ma=new P,of=new P,af=new Qe,$n=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ma.subVectors(n,t).cross(of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ma),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||af.getNormalMatrix(e),s=this.coplanarPoint(Ma).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new $s,Wr=new P,Ks=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],u=s[8],g=s[9],_=s[10],p=s[11],m=s[12],M=s[13],v=s[14],A=s[15];if(n[0].setComponents(l-r,f-c,p-u,A-m).normalize(),n[1].setComponents(l+r,f+c,p+u,A+m).normalize(),n[2].setComponents(l+a,f+h,p+g,A+M).normalize(),n[3].setComponents(l-a,f-h,p-g,A-M).normalize(),n[4].setComponents(l-o,f-d,p-_,A-v).normalize(),t===jn)n[5].setComponents(l+o,f+d,p+_,A+v).normalize();else if(t===io)n[5].setComponents(o,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wr.x=s.normal.x>0?e.max.x:e.min.x,Wr.y=s.normal.y>0?e.max.y:e.min.y,Wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lf(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let d=c.array,f=c.usage,u=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,f),c.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function r(c,h,d){let f=h.array,u=h._updateRange,g=h.updateRanges;if(i.bindBuffer(d,c),u.count===-1&&g.length===0&&i.bufferSubData(d,0,f),g.length!==0){for(let _=0,p=g.length;_<p;_++){let m=g[_];t?i.bufferSubData(d,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(d,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}u.count!==-1&&(t?i.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f,u.offset,u.count):i.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}var ut=class i extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,u=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let M=m*f-a;for(let v=0;v<c;v++){let A=v*d-r;g.push(A,-M,0),_.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let v=M+c*m,A=M+c*(m+1),N=M+1+c*(m+1),L=M+1+c*m;u.push(v,A,L),u.push(A,N,L)}this.setIndex(u),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hf=`#ifdef USE_ALPHAHASH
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
#endif`,uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ff=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mf=`#ifdef USE_AOMAP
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
#endif`,gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,_f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yf=`vec3 objectNormal = vec3( normal );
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,If=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Df=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,kf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,Wf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$f=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,np=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ap=`PhysicalMaterial material;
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
#endif`,lp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,cp=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vp=`#if defined( USE_POINTS_UV )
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
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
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
#endif`,Ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Up=`#ifdef USE_CLEARCOATMAP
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
#endif`,Op=`#ifdef OPAQUE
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
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,$p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,nm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,im=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cm=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`#include <common>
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
}`,mm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,gm=`#define DISTANCE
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
}`,xm=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`uniform float scale;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sm=`#define LAMBERT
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
}`,Tm=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,wm=`#define MATCAP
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
}`,Am=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Rm=`#define NORMAL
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
}`,Cm=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pm=`#define PHONG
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
}`,Lm=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Im=`#define STANDARD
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
}`,Dm=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Um=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Om=`uniform float size;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Bm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,zm=`uniform vec3 color;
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
}`,Hm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,km=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ke={alphahash_fragment:cf,alphahash_pars_fragment:hf,alphamap_fragment:uf,alphamap_pars_fragment:df,alphatest_fragment:ff,alphatest_pars_fragment:pf,aomap_fragment:mf,aomap_pars_fragment:gf,batching_pars_vertex:xf,batching_vertex:_f,begin_vertex:vf,beginnormal_vertex:yf,bsdfs:Mf,iridescence_fragment:bf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:Tf,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Af,color_fragment:Rf,color_pars_fragment:Cf,color_pars_vertex:Pf,color_vertex:Lf,common:If,cube_uv_reflection_fragment:Df,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Nf,displacementmap_vertex:Of,emissivemap_fragment:Ff,emissivemap_pars_fragment:Bf,colorspace_fragment:zf,colorspace_pars_fragment:Hf,envmap_fragment:kf,envmap_common_pars_fragment:Vf,envmap_pars_fragment:Gf,envmap_pars_vertex:Wf,envmap_physical_pars_fragment:np,envmap_vertex:Xf,fog_vertex:qf,fog_pars_vertex:Yf,fog_fragment:Zf,fog_pars_fragment:Jf,gradientmap_pars_fragment:$f,lightmap_fragment:jf,lightmap_pars_fragment:Kf,lights_lambert_fragment:Qf,lights_lambert_pars_fragment:ep,lights_pars_begin:tp,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:op,lights_physical_fragment:ap,lights_physical_pars_fragment:lp,lights_fragment_begin:cp,lights_fragment_maps:hp,lights_fragment_end:up,logdepthbuf_fragment:dp,logdepthbuf_pars_fragment:fp,logdepthbuf_pars_vertex:pp,logdepthbuf_vertex:mp,map_fragment:gp,map_pars_fragment:xp,map_particle_fragment:_p,map_particle_pars_fragment:vp,metalnessmap_fragment:yp,metalnessmap_pars_fragment:Mp,morphcolor_vertex:bp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Sp,morphtarget_vertex:Tp,normal_fragment_begin:wp,normal_fragment_maps:Ap,normal_pars_fragment:Rp,normal_pars_vertex:Cp,normal_vertex:Pp,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Ip,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:Up,iridescence_pars_fragment:Np,opaque_fragment:Op,packing:Fp,premultiplied_alpha_fragment:Bp,project_vertex:zp,dithering_fragment:Hp,dithering_pars_fragment:kp,roughnessmap_fragment:Vp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Wp,shadowmap_pars_vertex:Xp,shadowmap_vertex:qp,shadowmask_pars_fragment:Yp,skinbase_vertex:Zp,skinning_pars_vertex:Jp,skinning_vertex:$p,skinnormal_vertex:jp,specularmap_fragment:Kp,specularmap_pars_fragment:Qp,tonemapping_fragment:em,tonemapping_pars_fragment:tm,transmission_fragment:nm,transmission_pars_fragment:im,uv_pars_fragment:sm,uv_pars_vertex:rm,uv_vertex:om,worldpos_vertex:am,background_vert:lm,background_frag:cm,backgroundCube_vert:hm,backgroundCube_frag:um,cube_vert:dm,cube_frag:fm,depth_vert:pm,depth_frag:mm,distanceRGBA_vert:gm,distanceRGBA_frag:xm,equirect_vert:_m,equirect_frag:vm,linedashed_vert:ym,linedashed_frag:Mm,meshbasic_vert:bm,meshbasic_frag:Em,meshlambert_vert:Sm,meshlambert_frag:Tm,meshmatcap_vert:wm,meshmatcap_frag:Am,meshnormal_vert:Rm,meshnormal_frag:Cm,meshphong_vert:Pm,meshphong_frag:Lm,meshphysical_vert:Im,meshphysical_frag:Dm,meshtoon_vert:Um,meshtoon_frag:Nm,points_vert:Om,points_frag:Fm,shadow_vert:Bm,shadow_frag:zm,sprite_vert:Hm,sprite_frag:km},Te={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Nn={basic:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:tn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:tn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new We(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:tn([Te.points,Te.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:tn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:tn([Te.common,Te.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:tn([Te.sprite,Te.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:tn([Te.common,Te.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:tn([Te.lights,Te.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Nn.physical={uniforms:tn([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Xr={r:0,b:0,g:0};function Vm(i,e,t,n,s,r,a){let o=new We(0),l=r===!0?0:1,c,h,d=null,f=0,u=null;function g(p,m){let M=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?_(o,l):v&&v.isColor&&(_(v,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Ro)?(h===void 0&&(h=new Le(new pt(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:xs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=ft.getTransfer(v.colorSpace)!==xt,(d!==v||f!==v.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,f=v.version,u=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Le(new ut(2,2),new Kt({name:"BackgroundMaterial",uniforms:xs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ft.getTransfer(v.colorSpace)!==xt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,m){p.getRGB(Xr,Xh(i)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(o,l)},render:g}}function Gm(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function d(I,V,Y,se,oe){let $=!1;if(a){let le=_(se,Y,V);c!==le&&(c=le,u(c.object)),$=m(I,se,Y,oe),$&&M(I,se,Y,oe)}else{let le=V.wireframe===!0;(c.geometry!==se.id||c.program!==Y.id||c.wireframe!==le)&&(c.geometry=se.id,c.program=Y.id,c.wireframe=le,$=!0)}oe!==null&&t.update(oe,i.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,B(I,V,Y,se),oe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(oe).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function u(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function _(I,V,Y){let se=Y.wireframe===!0,oe=o[I.id];oe===void 0&&(oe={},o[I.id]=oe);let $=oe[V.id];$===void 0&&($={},oe[V.id]=$);let le=$[se];return le===void 0&&(le=p(f()),$[se]=le),le}function p(I){let V=[],Y=[],se=[];for(let oe=0;oe<s;oe++)V[oe]=0,Y[oe]=0,se[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Y,attributeDivisors:se,object:I,attributes:{},index:null}}function m(I,V,Y,se){let oe=c.attributes,$=V.attributes,le=0,he=Y.getAttributes();for(let K in he)if(he[K].location>=0){let ae=oe[K],Ee=$[K];if(Ee===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(Ee=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(Ee=I.instanceColor)),ae===void 0||ae.attribute!==Ee||Ee&&ae.data!==Ee.data)return!0;le++}return c.attributesNum!==le||c.index!==se}function M(I,V,Y,se){let oe={},$=V.attributes,le=0,he=Y.getAttributes();for(let K in he)if(he[K].location>=0){let ae=$[K];ae===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor));let Ee={};Ee.attribute=ae,ae&&ae.data&&(Ee.data=ae.data),oe[K]=Ee,le++}c.attributes=oe,c.attributesNum=le,c.index=se}function v(){let I=c.newAttributes;for(let V=0,Y=I.length;V<Y;V++)I[V]=0}function A(I){N(I,0)}function N(I,V){let Y=c.newAttributes,se=c.enabledAttributes,oe=c.attributeDivisors;Y[I]=1,se[I]===0&&(i.enableVertexAttribArray(I),se[I]=1),oe[I]!==V&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,V),oe[I]=V)}function L(){let I=c.newAttributes,V=c.enabledAttributes;for(let Y=0,se=V.length;Y<se;Y++)V[Y]!==I[Y]&&(i.disableVertexAttribArray(Y),V[Y]=0)}function C(I,V,Y,se,oe,$,le){le===!0?i.vertexAttribIPointer(I,V,Y,oe,$):i.vertexAttribPointer(I,V,Y,se,oe,$)}function B(I,V,Y,se){if(n.isWebGL2===!1&&(I.isInstancedMesh||se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let oe=se.attributes,$=Y.getAttributes(),le=V.defaultAttributeValues;for(let he in $){let K=$[he];if(K.location>=0){let ie=oe[he];if(ie===void 0&&(he==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),he==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor)),ie!==void 0){let ae=ie.normalized,Ee=ie.itemSize,Ue=t.get(ie);if(Ue===void 0)continue;let Ae=Ue.buffer,Fe=Ue.type,Xe=Ue.bytesPerElement,Ne=n.isWebGL2===!0&&(Fe===i.INT||Fe===i.UNSIGNED_INT||ie.gpuType===Uh);if(ie.isInterleavedBufferAttribute){let He=ie.data,D=He.stride,be=ie.offset;if(He.isInstancedInterleavedBuffer){for(let re=0;re<K.locationSize;re++)N(K.location+re,He.meshPerAttribute);I.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=He.meshPerAttribute*He.count)}else for(let re=0;re<K.locationSize;re++)A(K.location+re);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let re=0;re<K.locationSize;re++)C(K.location+re,Ee/K.locationSize,Fe,ae,D*Xe,(be+Ee/K.locationSize*re)*Xe,Ne)}else{if(ie.isInstancedBufferAttribute){for(let He=0;He<K.locationSize;He++)N(K.location+He,ie.meshPerAttribute);I.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let He=0;He<K.locationSize;He++)A(K.location+He);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let He=0;He<K.locationSize;He++)C(K.location+He,Ee/K.locationSize,Fe,ae,Ee*Xe,Ee/K.locationSize*He*Xe,Ne)}}else if(le!==void 0){let ae=le[he];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(K.location,ae);break;case 3:i.vertexAttrib3fv(K.location,ae);break;case 4:i.vertexAttrib4fv(K.location,ae);break;default:i.vertexAttrib1fv(K.location,ae)}}}}L()}function S(){ne();for(let I in o){let V=o[I];for(let Y in V){let se=V[Y];for(let oe in se)g(se[oe].object),delete se[oe];delete V[Y]}delete o[I]}}function T(I){if(o[I.id]===void 0)return;let V=o[I.id];for(let Y in V){let se=V[Y];for(let oe in se)g(se[oe].object),delete se[oe];delete V[Y]}delete o[I.id]}function W(I){for(let V in o){let Y=o[V];if(Y[I.id]===void 0)continue;let se=Y[I.id];for(let oe in se)g(se[oe].object),delete se[oe];delete Y[I.id]}}function ne(){J(),h=!0,c!==l&&(c=l,u(c.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:ne,resetDefaultState:J,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:W,initAttributes:v,enableAttribute:A,disableUnusedAttributes:L}}function Wm(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,d){i.drawArrays(r,h,d),t.update(d,r,1)}function l(h,d,f){if(f===0)return;let u,g;if(s)u=i,g="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,h,d,f),t.update(d,r,f)}function c(h,d,f){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<f;g++)this.render(h[g],d[g]);else{u.multiDrawArraysWEBGL(r,h,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=d[_];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Xm(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,A=a||e.has("OES_texture_float"),N=v&&A,L=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:u,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:v,floatFragmentTextures:A,floatVertexTextures:N,maxSamples:L}}function qm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new $n,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,v=M*4,A=m.clippingState||null;l.value=A,A=h(g,f,v,u);for(let N=0;N!==v;++N)A[N]=t[N];m.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=u+_*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,A=u;v!==_;++v,A+=4)a.copy(d[v]).applyMatrix4(M,o),a.normal.toArray(p,A),p[A+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Ym(i){let e=new WeakMap;function t(a,o){return o===Ua?a.mapping=ps:o===Na&&(a.mapping=ms),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ua||o===Na)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Va(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var _s=class extends uo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ls=4,th=[.125,.215,.35,.446,.526,.582],Ci=20,ba=new _s,nh=new We,Ea=null,Sa=0,Ta=0,Ai=(1+Math.sqrt(5))/2,os=1/Ai,ih=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Ai,os),new P(0,Ai,-os),new P(os,0,Ai),new P(-os,0,Ai),new P(Ai,os,0),new P(-Ai,os,0)],po=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ea=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ea,Sa,Ta),e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ea=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:Zs,format:Cn,colorSpace:Kn,depthBuffer:!1},s=sh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zm(r)),this._blurMaterial=Jm(r,e,t)}return s}_compileMaterial(e){let t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,ba)}_sceneToCubeUV(e,t,n,s){let o=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(nh),h.toneMapping=Fn,h.autoClear=!1;let u=new et({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new Le(new pt,u),_=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,_=!0):(u.color.copy(nh),_=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):M===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;qr(s,M*v,m>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ps||e.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;qr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ba)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ih[(s-1)%ih.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Le(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ci-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Ci;p>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ci}`);let m=[],M=0;for(let C=0;C<Ci;++C){let B=C/_,S=Math.exp(-B*B/2);m.push(S),C===0?M+=S:C<p&&(M+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let A=this._sizeLods[s],N=3*A*(s>v-ls?s-v+ls:0),L=4*(this._cubeSize-A);qr(t,N,L,3*A,2*A),l.setRenderTarget(t),l.render(d,ba)}};function Zm(i){let e=[],t=[],n=[],s=i,r=i-ls+1+th.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ls?l=th[a-i+ls-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,_=3,p=2,m=1,M=new Float32Array(_*g*u),v=new Float32Array(p*g*u),A=new Float32Array(m*g*u);for(let L=0;L<u;L++){let C=L%3*2/3-1,B=L>2?0:-1,S=[C,B,0,C+2/3,B,0,C+2/3,B+1,0,C,B,0,C+2/3,B+1,0,C,B+1,0];M.set(S,_*g*L),v.set(f,p*g*L);let T=[L,L,L,L,L,L];A.set(T,m*g*L)}let N=new qt;N.setAttribute("position",new on(M,_)),N.setAttribute("uv",new on(v,p)),N.setAttribute("faceIndex",new on(A,m)),e.push(N),s>ls&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sh(i,e,t){let n=new _n(i,e,t);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Jm(i,e,t){let n=new Float32Array(Ci),s=new P(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function rh(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function oh(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function $m(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ua||l===Na,h=l===ps||l===ms;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=e.get(o);return t===null&&(t=new po(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),e.set(o,d),d.texture}else{if(e.has(o))return e.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new po(i));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function jm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Km(i,e,t,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}f.removeEventListener("dispose",a),delete s[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let _=u[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],i.ARRAY_BUFFER)}}function c(d){let f=[],u=d.index,g=d.attributes.position,_=0;if(u!==null){let M=u.array;_=u.version;for(let v=0,A=M.length;v<A;v+=3){let N=M[v+0],L=M[v+1],C=M[v+2];f.push(N,L,L,C,C,N)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,A=M.length/3-1;v<A;v+=3){let N=v+0,L=v+1,C=v+2;f.push(N,L,L,C,C,N)}}else return;let p=new(Gh(f)?ho:co)(f,1);p.version=_;let m=r.get(d);m&&e.remove(m),r.set(d,p)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Qm(i,e,t,n){let s=n.isWebGL2,r;function a(u){r=u}let o,l;function c(u){o=u.type,l=u.bytesPerElement}function h(u,g){i.drawElements(r,g,o,u*l),t.update(g,r,1)}function d(u,g,_){if(_===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,o,u*l,_),t.update(g,r,_)}function f(u,g,_){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(u[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,o,u,0,_);let m=0;for(let M=0;M<_;M++)m+=g[M];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function e0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function t0(i,e){return i[0]-e[0]}function n0(i,e){return Math.abs(e[1])-Math.abs(i[1])}function i0(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new Mt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=u!==void 0?u.length:0,_=r.get(h);if(_===void 0||_.count!==g){let I=function(){ne.dispose(),r.delete(h),h.removeEventListener("dispose",I)};_!==void 0&&_.texture.dispose();let M=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,N=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],B=0;M===!0&&(B=1),v===!0&&(B=2),A===!0&&(B=3);let S=h.attributes.position.count*B,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let W=new Float32Array(S*T*4*g),ne=new ao(W,S,T,g);ne.type=ci,ne.needsUpdate=!0;let J=B*4;for(let V=0;V<g;V++){let Y=N[V],se=L[V],oe=C[V],$=S*T*4*V;for(let le=0;le<Y.count;le++){let he=le*J;M===!0&&(a.fromBufferAttribute(Y,le),W[$+he+0]=a.x,W[$+he+1]=a.y,W[$+he+2]=a.z,W[$+he+3]=0),v===!0&&(a.fromBufferAttribute(se,le),W[$+he+4]=a.x,W[$+he+5]=a.y,W[$+he+6]=a.z,W[$+he+7]=0),A===!0&&(a.fromBufferAttribute(oe,le),W[$+he+8]=a.x,W[$+he+9]=a.y,W[$+he+10]=a.z,W[$+he+11]=oe.itemSize===4?a.w:1)}}_={count:g,texture:ne,size:new Me(S,T)},r.set(h,_),h.addEventListener("dispose",I)}let p=0;for(let M=0;M<f.length;M++)p+=f[M];let m=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",m),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let u=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==u){g=[];for(let v=0;v<u;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<u;v++){let A=g[v];A[0]=v,A[1]=f[v]}g.sort(n0);for(let v=0;v<8;v++)v<u&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(t0);let _=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let A=o[v],N=A[0],L=A[1];N!==Number.MAX_SAFE_INTEGER&&L?(_&&h.getAttribute("morphTarget"+v)!==_[N]&&h.setAttribute("morphTarget"+v,_[N]),p&&h.getAttribute("morphNormal"+v)!==p[N]&&h.setAttribute("morphNormal"+v,p[N]),s[v]=L,m+=L):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let M=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",M),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function s0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var vs=class extends an{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Li,h!==Li&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Li&&(n=On),n===void 0&&h===gs&&(n=Pi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Rt,this.minFilter=l!==void 0?l:Rt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yh=new an,Zh=new vs(1,1);Zh.compareFunction=Vh;var Jh=new ao,$h=new Ha,jh=new fo,ah=[],lh=[],ch=new Float32Array(16),hh=new Float32Array(9),uh=new Float32Array(4);function Ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Po(i,e){let t=lh[e];t===void 0&&(t=new Int32Array(e),lh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function r0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function c0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;uh.set(n),i.uniformMatrix2fv(this.addr,!1,uh),Pt(t,n)}}function h0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;hh.set(n),i.uniformMatrix3fv(this.addr,!1,hh),Pt(t,n)}}function u0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;ch.set(n),i.uniformMatrix4fv(this.addr,!1,ch),Pt(t,n)}}function d0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function f0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function g0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function x0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function v0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function y0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Zh:Yh;t.setTexture2D(e||r,s)}function M0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$h,s)}function b0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jh,s)}function E0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jh,s)}function S0(i){switch(i){case 5126:return r0;case 35664:return o0;case 35665:return a0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return _0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return E0}}function T0(i,e){i.uniform1fv(this.addr,e)}function w0(i,e){let t=Ts(e,this.size,2);i.uniform2fv(this.addr,t)}function A0(i,e){let t=Ts(e,this.size,3);i.uniform3fv(this.addr,t)}function R0(i,e){let t=Ts(e,this.size,4);i.uniform4fv(this.addr,t)}function C0(i,e){let t=Ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function P0(i,e){let t=Ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function L0(i,e){let t=Ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function I0(i,e){i.uniform1iv(this.addr,e)}function D0(i,e){i.uniform2iv(this.addr,e)}function U0(i,e){i.uniform3iv(this.addr,e)}function N0(i,e){i.uniform4iv(this.addr,e)}function O0(i,e){i.uniform1uiv(this.addr,e)}function F0(i,e){i.uniform2uiv(this.addr,e)}function B0(i,e){i.uniform3uiv(this.addr,e)}function z0(i,e){i.uniform4uiv(this.addr,e)}function H0(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Yh,r[a])}function k0(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$h,r[a])}function V0(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||jh,r[a])}function G0(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jh,r[a])}function W0(i){switch(i){case 5126:return T0;case 35664:return w0;case 35665:return A0;case 35666:return R0;case 35674:return C0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return I0;case 35667:case 35671:return D0;case 35668:case 35672:return U0;case 35669:case 35673:return N0;case 5125:return O0;case 36294:return F0;case 36295:return B0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return G0}}var Ga=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S0(t.type)}},Wa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W0(t.type)}},Xa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},wa=/(\w+)(\])?(\[|\.)?/g;function dh(i,e){i.seq.push(e),i.map[e.id]=e}function X0(i,e,t){let n=i.name,s=n.length;for(wa.lastIndex=0;;){let r=wa.exec(n),a=wa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dh(t,c===void 0?new Ga(o,i,e):new Wa(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Xa(o),dh(t,d)),t=d}}}var fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);X0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var q0=37297,Y0=0;function Z0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function J0(i){let e=ft.getPrimaries(ft.workingColorSpace),t=ft.getPrimaries(i),n;switch(e===t?n="":e===no&&t===to?n="LinearDisplayP3ToLinearSRGB":e===to&&t===no&&(n="LinearSRGBToLinearDisplayP3"),i){case Kn:case Co:return[n,"LinearTransferOETF"];case mt:case El:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ph(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Z0(i.getShaderSource(e),a)}else return s}function $0(i,e){let t=J0(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function j0(i,e){let t;switch(e){case pd:t="Linear";break;case md:t="Reinhard";break;case gd:t="OptimizedCineon";break;case xd:t="ACESFilmic";break;case vd:t="AgX";break;case _d:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function K0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(cs).join(`
`)}function Q0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(cs).join(`
`)}function eg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cs(i){return i!==""}function mh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function qa(i){return i.replace(ng,sg)}var ig=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function sg(i,e){let t=Ke[e];if(t===void 0){let n=ig.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qa(t)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(i){return i.replace(rg,og)}function og(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _h(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ag(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ih?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function lg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:e="ENVMAP_TYPE_CUBE";break;case Ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ms&&(e="ENVMAP_MODE_REFRACTION"),e}function hg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ao:e="ENVMAP_BLENDING_MULTIPLY";break;case dd:e="ENVMAP_BLENDING_MIX";break;case fd:e="ENVMAP_BLENDING_ADD";break}return e}function ug(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function dg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ag(t),c=lg(t),h=cg(t),d=hg(t),f=ug(t),u=t.isWebGL2?"":K0(t),g=Q0(t),_=eg(r),p=s.createProgram(),m,M,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(cs).join(`
`),m.length>0&&(m+=`
`),M=[u,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(cs).join(`
`),M.length>0&&(M+=`
`)):(m=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),M=[u,_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Fn?j0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,$0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),a=qa(a),a=mh(a,t),a=gh(a,t),o=qa(o),o=mh(o,t),o=gh(o,t),a=xh(a),o=xh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let A=v+m+a,N=v+M+o,L=fh(s,s.VERTEX_SHADER,A),C=fh(s,s.FRAGMENT_SHADER,N);s.attachShader(p,L),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function B(ne){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(p).trim(),I=s.getShaderInfoLog(L).trim(),V=s.getShaderInfoLog(C).trim(),Y=!0,se=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,L,C);else{let oe=ph(s,L,"vertex"),$=ph(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+oe+`
`+$)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(I===""||V==="")&&(se=!1);se&&(ne.diagnostics={runnable:Y,programLog:J,vertexShader:{log:I,prefix:m},fragmentShader:{log:V,prefix:M}})}s.deleteShader(L),s.deleteShader(C),S=new fs(s,p),T=tg(s,p)}let S;this.getUniforms=function(){return S===void 0&&B(this),S};let T;this.getAttributes=function(){return T===void 0&&B(this),T};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(p,q0)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y0++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=L,this.fragmentShader=C,this}var fg=0,Ya=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Za(e),t.set(e,n)),n}},Za=class{constructor(e){this.id=fg++,this.code=e,this.usedTimes=0}};function pg(i,e,t,n,s,r,a){let o=new js,l=new Ya,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return S===0?"uv":`uv${S}`}function p(S,T,W,ne,J){let I=ne.fog,V=J.geometry,Y=S.isMeshStandardMaterial?ne.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||Y),oe=se&&se.mapping===Ro?se.image.height:null,$=g[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let le=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,he=le!==void 0?le.length:0,K=0;V.morphAttributes.position!==void 0&&(K=1),V.morphAttributes.normal!==void 0&&(K=2),V.morphAttributes.color!==void 0&&(K=3);let ie,ae,Ee,Ue;if($){let Ft=Nn[$];ie=Ft.vertexShader,ae=Ft.fragmentShader}else ie=S.vertexShader,ae=S.fragmentShader,l.update(S),Ee=l.getVertexShaderID(S),Ue=l.getFragmentShaderID(S);let Ae=i.getRenderTarget(),Fe=J.isInstancedMesh===!0,Xe=J.isBatchedMesh===!0,Ne=!!S.map,He=!!S.matcap,D=!!se,be=!!S.aoMap,re=!!S.lightMap,Z=!!S.bumpMap,b=!!S.normalMap,F=!!S.displacementMap,O=!!S.emissiveMap,y=!!S.metalnessMap,x=!!S.roughnessMap,w=S.anisotropy>0,z=S.clearcoat>0,k=S.iridescence>0,G=S.sheen>0,ue=S.transmission>0,ce=w&&!!S.anisotropyMap,Q=z&&!!S.clearcoatMap,de=z&&!!S.clearcoatNormalMap,Ie=z&&!!S.clearcoatRoughnessMap,X=k&&!!S.iridescenceMap,_e=k&&!!S.iridescenceThicknessMap,Ce=G&&!!S.sheenColorMap,De=G&&!!S.sheenRoughnessMap,Pe=!!S.specularMap,we=!!S.specularColorMap,ke=!!S.specularIntensityMap,$e=ue&&!!S.transmissionMap,lt=ue&&!!S.thicknessMap,Ye=!!S.gradientMap,fe=!!S.alphaMap,U=S.alphaTest>0,ve=!!S.alphaHash,xe=!!S.extensions,Ve=!!V.attributes.uv1,ze=!!V.attributes.uv2,ht=!!V.attributes.uv3,rt=Fn;return S.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(rt=i.toneMapping),{isWebGL2:h,shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:ie,fragmentShader:ae,defines:S.defines,customVertexShaderID:Ee,customFragmentShaderID:Ue,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Xe,instancing:Fe,instancingColor:Fe&&J.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Kn,map:Ne,matcap:He,envMap:D,envMapMode:D&&se.mapping,envMapCubeUVHeight:oe,aoMap:be,lightMap:re,bumpMap:Z,normalMap:b,displacementMap:f&&F,emissiveMap:O,normalMapObjectSpace:b&&S.normalMapType===Ld,normalMapTangentSpace:b&&S.normalMapType===bl,metalnessMap:y,roughnessMap:x,anisotropy:w,anisotropyMap:ce,clearcoat:z,clearcoatMap:Q,clearcoatNormalMap:de,clearcoatRoughnessMap:Ie,iridescence:k,iridescenceMap:X,iridescenceThicknessMap:_e,sheen:G,sheenColorMap:Ce,sheenRoughnessMap:De,specularMap:Pe,specularColorMap:we,specularIntensityMap:ke,transmission:ue,transmissionMap:$e,thicknessMap:lt,gradientMap:Ye,opaque:S.transparent===!1&&S.blending===us,alphaMap:fe,alphaTest:U,alphaHash:ve,combine:S.combine,mapUv:Ne&&_(S.map.channel),aoMapUv:be&&_(S.aoMap.channel),lightMapUv:re&&_(S.lightMap.channel),bumpMapUv:Z&&_(S.bumpMap.channel),normalMapUv:b&&_(S.normalMap.channel),displacementMapUv:F&&_(S.displacementMap.channel),emissiveMapUv:O&&_(S.emissiveMap.channel),metalnessMapUv:y&&_(S.metalnessMap.channel),roughnessMapUv:x&&_(S.roughnessMap.channel),anisotropyMapUv:ce&&_(S.anisotropyMap.channel),clearcoatMapUv:Q&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&_(S.sheenRoughnessMap.channel),specularMapUv:Pe&&_(S.specularMap.channel),specularColorMapUv:we&&_(S.specularColorMap.channel),specularIntensityMapUv:ke&&_(S.specularIntensityMap.channel),transmissionMapUv:$e&&_(S.transmissionMap.channel),thicknessMapUv:lt&&_(S.thicknessMap.channel),alphaMapUv:fe&&_(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(b||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:ze,vertexUv3s:ht,pointsUvs:J.isPoints===!0&&!!V.attributes.uv&&(Ne||fe),fog:!!I,useFog:S.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:J.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:K,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ne&&S.map.isVideoTexture===!0&&ft.getTransfer(S.map.colorSpace)===xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Gt,flipSided:S.side===Wt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:xe&&S.extensions.derivatives===!0,extensionFragDepth:xe&&S.extensions.fragDepth===!0,extensionDrawBuffers:xe&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:xe&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xe&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function m(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let W in S.defines)T.push(W),T.push(S.defines[W]);return S.isRawShaderMaterial===!1&&(M(T,S),v(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function M(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function v(S,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function A(S){let T=g[S.type],W;if(T){let ne=Nn[T];W=nf.clone(ne.uniforms)}else W=S.uniforms;return W}function N(S,T){let W;for(let ne=0,J=c.length;ne<J;ne++){let I=c[ne];if(I.cacheKey===T){W=I,++W.usedTimes;break}}return W===void 0&&(W=new dg(i,T,S,r),c.push(W)),W}function L(S){if(--S.usedTimes===0){let T=c.indexOf(S);c[T]=c[c.length-1],c.pop(),S.destroy()}}function C(S){l.remove(S)}function B(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:A,acquireProgram:N,releaseProgram:L,releaseShaderCache:C,programs:c,dispose:B}}function mg(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,u,g,_,p){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},i[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=u,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=p),e++,m}function o(d,f,u,g,_,p){let m=a(d,f,u,g,_,p);u.transmission>0?n.push(m):u.transparent===!0?s.push(m):t.push(m)}function l(d,f,u,g,_,p){let m=a(d,f,u,g,_,p);u.transmission>0?n.unshift(m):u.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,f){t.length>1&&t.sort(d||gg),n.length>1&&n.sort(f||vh),s.length>1&&s.sort(f||vh)}function h(){for(let d=e,f=i.length;d<f;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function xg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new yh,i.set(n,[a])):s>=r.length?(a=new yh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _g(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new We};break;case"SpotLight":t={position:new P,direction:new P,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function vg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var yg=0;function Mg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bg(i,e){let t=new _g,n=vg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);let r=new P,a=new _t,o=new _t;function l(h,d){let f=0,u=0,g=0;for(let ne=0;ne<9;ne++)s.probe[ne].set(0,0,0);let _=0,p=0,m=0,M=0,v=0,A=0,N=0,L=0,C=0,B=0,S=0;h.sort(Mg);let T=d===!0?Math.PI:1;for(let ne=0,J=h.length;ne<J;ne++){let I=h[ne],V=I.color,Y=I.intensity,se=I.distance,oe=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=V.r*Y*T,u+=V.g*Y*T,g+=V.b*Y*T;else if(I.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(I.sh.coefficients[$],Y);S++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity*T),I.castShadow){let le=I.shadow,he=n.get(I);he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,s.directionalShadow[_]=he,s.directionalShadowMap[_]=oe,s.directionalShadowMatrix[_]=I.shadow.matrix,A++}s.directional[_]=$,_++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(V).multiplyScalar(Y*T),$.distance=se,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,s.spot[m]=$;let le=I.shadow;if(I.map&&(s.spotLightMap[C]=I.map,C++,le.updateMatrices(I),I.castShadow&&B++),s.spotLightMatrix[m]=le.matrix,I.castShadow){let he=n.get(I);he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,s.spotShadow[m]=he,s.spotShadowMap[m]=oe,L++}m++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(V).multiplyScalar(Y),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),s.rectArea[M]=$,M++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity*T),$.distance=I.distance,$.decay=I.decay,I.castShadow){let le=I.shadow,he=n.get(I);he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,he.shadowCameraNear=le.camera.near,he.shadowCameraFar=le.camera.far,s.pointShadow[p]=he,s.pointShadowMap[p]=oe,s.pointShadowMatrix[p]=I.shadow.matrix,N++}s.point[p]=$,p++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(Y*T),$.groundColor.copy(I.groundColor).multiplyScalar(Y*T),s.hemi[v]=$,v++}}M>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Te.LTC_FLOAT_1,s.rectAreaLTC2=Te.LTC_FLOAT_2):(s.rectAreaLTC1=Te.LTC_HALF_1,s.rectAreaLTC2=Te.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Te.LTC_FLOAT_1,s.rectAreaLTC2=Te.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Te.LTC_HALF_1,s.rectAreaLTC2=Te.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=u,s.ambient[2]=g;let W=s.hash;(W.directionalLength!==_||W.pointLength!==p||W.spotLength!==m||W.rectAreaLength!==M||W.hemiLength!==v||W.numDirectionalShadows!==A||W.numPointShadows!==N||W.numSpotShadows!==L||W.numSpotMaps!==C||W.numLightProbes!==S)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=M,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=L,s.spotShadowMap.length=L,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=L+C-B,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=S,W.directionalLength=_,W.pointLength=p,W.spotLength=m,W.rectAreaLength=M,W.hemiLength=v,W.numDirectionalShadows=A,W.numPointShadows=N,W.numSpotShadows=L,W.numSpotMaps=C,W.numLightProbes=S,s.version=yg++)}function c(h,d){let f=0,u=0,g=0,_=0,p=0,m=d.matrixWorldInverse;for(let M=0,v=h.length;M<v;M++){let A=h[M];if(A.isDirectionalLight){let N=s.directional[f];N.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(m),f++}else if(A.isSpotLight){let N=s.spot[g];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(m),N.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(m),g++}else if(A.isRectAreaLight){let N=s.rectArea[_];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(m),o.identity(),a.copy(A.matrixWorld),a.premultiply(m),o.extractRotation(a),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),_++}else if(A.isPointLight){let N=s.point[u];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(m),u++}else if(A.isHemisphereLight){let N=s.hemi[p];N.direction.setFromMatrixPosition(A.matrixWorld),N.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function Mh(i,e){let t=new bg(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(d){n.push(d)}function o(d){s.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Eg(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Mh(i,e),t.set(r,[l])):a>=o.length?(l=new Mh(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Ja=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$a=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function wg(i,e,t){let n=new Ks,s=new Me,r=new Me,a=new Mt,o=new Ja({depthPacking:Pd}),l=new $a,c={},h=t.maxTextureSize,d={[di]:Wt,[Wt]:di,[Gt]:Gt},f=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Sg,fragmentShader:Tg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Le(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ih;let m=this.type;this.render=function(L,C,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),ne=i.state;ne.setBlending(hi),ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);let J=m!==Jn&&this.type===Jn,I=m===Jn&&this.type!==Jn;for(let V=0,Y=L.length;V<Y;V++){let se=L[V],oe=se.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;s.copy(oe.mapSize);let $=oe.getFrameExtents();if(s.multiply($),r.copy(oe.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,oe.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,oe.mapSize.y=r.y)),oe.map===null||J===!0||I===!0){let he=this.type!==Jn?{minFilter:Rt,magFilter:Rt}:{};oe.map!==null&&oe.map.dispose(),oe.map=new _n(s.x,s.y,he),oe.map.texture.name=se.name+".shadowMap",oe.camera.updateProjectionMatrix()}i.setRenderTarget(oe.map),i.clear();let le=oe.getViewportCount();for(let he=0;he<le;he++){let K=oe.getViewport(he);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),ne.viewport(a),oe.updateMatrices(se,he),n=oe.getFrustum(),A(C,B,oe.camera,se,this.type)}oe.isPointLightShadow!==!0&&this.type===Jn&&M(oe,B),oe.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,T,W)};function M(L,C){let B=e.update(_);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,u.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new _n(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(C,null,B,f,_,null),u.uniforms.shadow_pass.value=L.mapPass.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(C,null,B,u,_,null)}function v(L,C,B,S){let T=null,W=B.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(W!==void 0)T=W;else if(T=B.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let ne=T.uuid,J=C.uuid,I=c[ne];I===void 0&&(I={},c[ne]=I);let V=I[J];V===void 0&&(V=T.clone(),I[J]=V,C.addEventListener("dispose",N)),T=V}if(T.visible=C.visible,T.wireframe=C.wireframe,S===Jn?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:d[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,B.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let ne=i.properties.get(T);ne.light=B}return T}function A(L,C,B,S,T){if(L.visible===!1)return;if(L.layers.test(C.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&T===Jn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,L.matrixWorld);let J=e.update(L),I=L.material;if(Array.isArray(I)){let V=J.groups;for(let Y=0,se=V.length;Y<se;Y++){let oe=V[Y],$=I[oe.materialIndex];if($&&$.visible){let le=v(L,$,S,T);L.onBeforeShadow(i,L,C,B,J,le,oe),i.renderBufferDirect(B,null,J,le,L,oe),L.onAfterShadow(i,L,C,B,J,le,oe)}}}else if(I.visible){let V=v(L,I,S,T);L.onBeforeShadow(i,L,C,B,J,V,null),i.renderBufferDirect(B,null,J,V,L,null),L.onAfterShadow(i,L,C,B,J,V,null)}}let ne=L.children;for(let J=0,I=ne.length;J<I;J++)A(ne[J],C,B,S,T)}function N(L){L.target.removeEventListener("dispose",N);for(let B in c){let S=c[B],T=L.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function Ag(i,e,t){let n=t.isWebGL2;function s(){let U=!1,ve=new Mt,xe=null,Ve=new Mt(0,0,0,0);return{setMask:function(ze){xe!==ze&&!U&&(i.colorMask(ze,ze,ze,ze),xe=ze)},setLocked:function(ze){U=ze},setClear:function(ze,ht,rt,Tt,Ft){Ft===!0&&(ze*=Tt,ht*=Tt,rt*=Tt),ve.set(ze,ht,rt,Tt),Ve.equals(ve)===!1&&(i.clearColor(ze,ht,rt,Tt),Ve.copy(ve))},reset:function(){U=!1,xe=null,Ve.set(-1,0,0,0)}}}function r(){let U=!1,ve=null,xe=null,Ve=null;return{setTest:function(ze){ze?Xe(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(ze){ve!==ze&&!U&&(i.depthMask(ze),ve=ze)},setFunc:function(ze){if(xe!==ze){switch(ze){case rd:i.depthFunc(i.NEVER);break;case od:i.depthFunc(i.ALWAYS);break;case ad:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case ld:i.depthFunc(i.EQUAL);break;case cd:i.depthFunc(i.GEQUAL);break;case hd:i.depthFunc(i.GREATER);break;case ud:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=ze}},setLocked:function(ze){U=ze},setClear:function(ze){Ve!==ze&&(i.clearDepth(ze),Ve=ze)},reset:function(){U=!1,ve=null,xe=null,Ve=null}}}function a(){let U=!1,ve=null,xe=null,Ve=null,ze=null,ht=null,rt=null,Tt=null,Ft=null;return{setTest:function(dt){U||(dt?Xe(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(dt){ve!==dt&&!U&&(i.stencilMask(dt),ve=dt)},setFunc:function(dt,Bt,hn){(xe!==dt||Ve!==Bt||ze!==hn)&&(i.stencilFunc(dt,Bt,hn),xe=dt,Ve=Bt,ze=hn)},setOp:function(dt,Bt,hn){(ht!==dt||rt!==Bt||Tt!==hn)&&(i.stencilOp(dt,Bt,hn),ht=dt,rt=Bt,Tt=hn)},setLocked:function(dt){U=dt},setClear:function(dt){Ft!==dt&&(i.clearStencil(dt),Ft=dt)},reset:function(){U=!1,ve=null,xe=null,Ve=null,ze=null,ht=null,rt=null,Tt=null,Ft=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,d=new WeakMap,f={},u={},g=new WeakMap,_=[],p=null,m=!1,M=null,v=null,A=null,N=null,L=null,C=null,B=null,S=new We(0,0,0),T=0,W=!1,ne=null,J=null,I=null,V=null,Y=null,se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,$=0,le=i.getParameter(i.VERSION);le.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(le)[1]),oe=$>=1):le.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),oe=$>=2);let he=null,K={},ie=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),Ee=new Mt().fromArray(ie),Ue=new Mt().fromArray(ae);function Ae(U,ve,xe,Ve){let ze=new Uint8Array(4),ht=i.createTexture();i.bindTexture(U,ht),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<xe;rt++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(ve,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,ze):i.texImage2D(ve+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ze);return ht}let Fe={};Fe[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Fe[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Xe(i.DEPTH_TEST),l.setFunc(jr),O(!1),y(tc),Xe(i.CULL_FACE),b(hi);function Xe(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function Ne(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function He(U,ve){return u[U]!==ve?(i.bindFramebuffer(U,ve),u[U]=ve,n&&(U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve)),!0):!1}function D(U,ve){let xe=_,Ve=!1;if(U)if(xe=g.get(ve),xe===void 0&&(xe=[],g.set(ve,xe)),U.isWebGLMultipleRenderTargets){let ze=U.texture;if(xe.length!==ze.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,rt=ze.length;ht<rt;ht++)xe[ht]=i.COLOR_ATTACHMENT0+ht;xe.length=ze.length,Ve=!0}}else xe[0]!==i.COLOR_ATTACHMENT0&&(xe[0]=i.COLOR_ATTACHMENT0,Ve=!0);else xe[0]!==i.BACK&&(xe[0]=i.BACK,Ve=!0);Ve&&(t.isWebGL2?i.drawBuffers(xe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(xe))}function be(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let re={[Ri]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};if(n)re[sc]=i.MIN,re[rc]=i.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(re[sc]=U.MIN_EXT,re[rc]=U.MAX_EXT)}let Z={[qu]:i.ZERO,[Yu]:i.ONE,[Zu]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function b(U,ve,xe,Ve,ze,ht,rt,Tt,Ft,dt){if(U===hi){m===!0&&(Ne(i.BLEND),m=!1);return}if(m===!1&&(Xe(i.BLEND),m=!0),U!==Gu){if(U!==M||dt!==W){if((v!==Ri||L!==Ri)&&(i.blendEquation(i.FUNC_ADD),v=Ri,L=Ri),dt)switch(U){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}A=null,N=null,C=null,B=null,S.set(0,0,0),T=0,M=U,W=dt}return}ze=ze||ve,ht=ht||xe,rt=rt||Ve,(ve!==v||ze!==L)&&(i.blendEquationSeparate(re[ve],re[ze]),v=ve,L=ze),(xe!==A||Ve!==N||ht!==C||rt!==B)&&(i.blendFuncSeparate(Z[xe],Z[Ve],Z[ht],Z[rt]),A=xe,N=Ve,C=ht,B=rt),(Tt.equals(S)===!1||Ft!==T)&&(i.blendColor(Tt.r,Tt.g,Tt.b,Ft),S.copy(Tt),T=Ft),M=U,W=!1}function F(U,ve){U.side===Gt?Ne(i.CULL_FACE):Xe(i.CULL_FACE);let xe=U.side===Wt;ve&&(xe=!xe),O(xe),U.blending===us&&U.transparent===!1?b(hi):b(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let Ve=U.stencilWrite;c.setTest(Ve),Ve&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),w(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function O(U){ne!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),ne=U)}function y(U){U!==Hu?(Xe(i.CULL_FACE),U!==J&&(U===tc?i.cullFace(i.BACK):U===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),J=U}function x(U){U!==I&&(oe&&i.lineWidth(U),I=U)}function w(U,ve,xe){U?(Xe(i.POLYGON_OFFSET_FILL),(V!==ve||Y!==xe)&&(i.polygonOffset(ve,xe),V=ve,Y=xe)):Ne(i.POLYGON_OFFSET_FILL)}function z(U){U?Xe(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function k(U){U===void 0&&(U=i.TEXTURE0+se-1),he!==U&&(i.activeTexture(U),he=U)}function G(U,ve,xe){xe===void 0&&(he===null?xe=i.TEXTURE0+se-1:xe=he);let Ve=K[xe];Ve===void 0&&(Ve={type:void 0,texture:void 0},K[xe]=Ve),(Ve.type!==U||Ve.texture!==ve)&&(he!==xe&&(i.activeTexture(xe),he=xe),i.bindTexture(U,ve||Fe[U]),Ve.type=U,Ve.texture=ve)}function ue(){let U=K[he];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(U){Ee.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ee.copy(U))}function $e(U){Ue.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ue.copy(U))}function lt(U,ve){let xe=d.get(ve);xe===void 0&&(xe=new WeakMap,d.set(ve,xe));let Ve=xe.get(U);Ve===void 0&&(Ve=i.getUniformBlockIndex(ve,U.name),xe.set(U,Ve))}function Ye(U,ve){let Ve=d.get(ve).get(U);h.get(ve)!==Ve&&(i.uniformBlockBinding(ve,Ve,U.__bindingPointIndex),h.set(ve,Ve))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},he=null,K={},u={},g=new WeakMap,_=[],p=null,m=!1,M=null,v=null,A=null,N=null,L=null,C=null,B=null,S=new We(0,0,0),T=0,W=!1,ne=null,J=null,I=null,V=null,Y=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Xe,disable:Ne,bindFramebuffer:He,drawBuffers:D,useProgram:be,setBlending:b,setMaterial:F,setFlipSided:O,setCullFace:y,setLineWidth:x,setPolygonOffset:w,setScissorTest:z,activeTexture:k,bindTexture:G,unbindTexture:ue,compressedTexImage2D:ce,compressedTexImage3D:Q,texImage2D:Pe,texImage3D:we,updateUBOMapping:lt,uniformBlockBinding:Ye,texStorage2D:Ce,texStorage3D:De,texSubImage2D:de,texSubImage3D:Ie,compressedTexSubImage2D:X,compressedTexSubImage3D:_e,scissor:ke,viewport:$e,reset:fe}}function Rg(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,x){return u?new OffscreenCanvas(y,x):Js("canvas")}function _(y,x,w,z){let k=1;if((y.width>z||y.height>z)&&(k=z/Math.max(y.width,y.height)),k<1||x===!0)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap){let G=x?Ba:Math.floor,ue=G(k*y.width),ce=G(k*y.height);d===void 0&&(d=g(ue,ce));let Q=w?g(ue,ce):d;return Q.width=ue,Q.height=ce,Q.getContext("2d").drawImage(y,0,0,ue,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+ue+"x"+ce+")."),Q}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),y;return y}function p(y){return Bc(y.width)&&Bc(y.height)}function m(y){return o?!1:y.wrapS!==Rn||y.wrapT!==Rn||y.minFilter!==Rt&&y.minFilter!==Ht}function M(y,x){return y.generateMipmaps&&x&&y.minFilter!==Rt&&y.minFilter!==Ht}function v(y){i.generateMipmap(y)}function A(y,x,w,z,k=!1){if(o===!1)return x;if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let G=x;if(x===i.RED&&(w===i.FLOAT&&(G=i.R32F),w===i.HALF_FLOAT&&(G=i.R16F),w===i.UNSIGNED_BYTE&&(G=i.R8)),x===i.RED_INTEGER&&(w===i.UNSIGNED_BYTE&&(G=i.R8UI),w===i.UNSIGNED_SHORT&&(G=i.R16UI),w===i.UNSIGNED_INT&&(G=i.R32UI),w===i.BYTE&&(G=i.R8I),w===i.SHORT&&(G=i.R16I),w===i.INT&&(G=i.R32I)),x===i.RG&&(w===i.FLOAT&&(G=i.RG32F),w===i.HALF_FLOAT&&(G=i.RG16F),w===i.UNSIGNED_BYTE&&(G=i.RG8)),x===i.RGBA){let ue=k?eo:ft.getTransfer(z);w===i.FLOAT&&(G=i.RGBA32F),w===i.HALF_FLOAT&&(G=i.RGBA16F),w===i.UNSIGNED_BYTE&&(G=ue===xt?i.SRGB8_ALPHA8:i.RGBA8),w===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),w===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function N(y,x,w){return M(y,w)===!0||y.isFramebufferTexture&&y.minFilter!==Rt&&y.minFilter!==Ht?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function L(y){return y===Rt||y===oc||y===$o?i.NEAREST:i.LINEAR}function C(y){let x=y.target;x.removeEventListener("dispose",C),S(x),x.isVideoTexture&&h.delete(x)}function B(y){let x=y.target;x.removeEventListener("dispose",B),W(x)}function S(y){let x=n.get(y);if(x.__webglInit===void 0)return;let w=y.source,z=f.get(w);if(z){let k=z[x.__cacheKey];k.usedTimes--,k.usedTimes===0&&T(y),Object.keys(z).length===0&&f.delete(w)}n.remove(y)}function T(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let w=y.source,z=f.get(w);delete z[x.__cacheKey],a.memory.textures--}function W(y){let x=y.texture,w=n.get(y),z=n.get(x);if(z.__webglTexture!==void 0&&(i.deleteTexture(z.__webglTexture),a.memory.textures--),y.depthTexture&&y.depthTexture.dispose(),y.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(w.__webglFramebuffer[k]))for(let G=0;G<w.__webglFramebuffer[k].length;G++)i.deleteFramebuffer(w.__webglFramebuffer[k][G]);else i.deleteFramebuffer(w.__webglFramebuffer[k]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[k])}else{if(Array.isArray(w.__webglFramebuffer))for(let k=0;k<w.__webglFramebuffer.length;k++)i.deleteFramebuffer(w.__webglFramebuffer[k]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let k=0;k<w.__webglColorRenderbuffer.length;k++)w.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[k]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}if(y.isWebGLMultipleRenderTargets)for(let k=0,G=x.length;k<G;k++){let ue=n.get(x[k]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(x[k])}n.remove(x),n.remove(y)}let ne=0;function J(){ne=0}function I(){let y=ne;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),ne+=1,y}function V(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function Y(y,x){let w=n.get(y);if(y.isVideoTexture&&F(y),y.isRenderTargetTexture===!1&&y.version>0&&w.__version!==y.version){let z=y.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(w,y,x);return}}t.bindTexture(i.TEXTURE_2D,w.__webglTexture,i.TEXTURE0+x)}function se(y,x){let w=n.get(y);if(y.version>0&&w.__version!==y.version){Ee(w,y,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,w.__webglTexture,i.TEXTURE0+x)}function oe(y,x){let w=n.get(y);if(y.version>0&&w.__version!==y.version){Ee(w,y,x);return}t.bindTexture(i.TEXTURE_3D,w.__webglTexture,i.TEXTURE0+x)}function $(y,x){let w=n.get(y);if(y.version>0&&w.__version!==y.version){Ue(w,y,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+x)}let le={[qs]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},he={[Rt]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[$o]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[yd]:i.LINEAR_MIPMAP_NEAREST,[Ys]:i.LINEAR_MIPMAP_LINEAR},K={[Id]:i.NEVER,[Bd]:i.ALWAYS,[Dd]:i.LESS,[Vh]:i.LEQUAL,[Ud]:i.EQUAL,[Fd]:i.GEQUAL,[Nd]:i.GREATER,[Od]:i.NOTEQUAL};function ie(y,x,w){if(w?(i.texParameteri(y,i.TEXTURE_WRAP_S,le[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,le[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,le[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,he[x.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,he[x.minFilter])):(i.texParameteri(y,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(y,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(x.wrapS!==Rn||x.wrapT!==Rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(y,i.TEXTURE_MAG_FILTER,L(x.magFilter)),i.texParameteri(y,i.TEXTURE_MIN_FILTER,L(x.minFilter)),x.minFilter!==Rt&&x.minFilter!==Ht&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,K[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let z=e.get("EXT_texture_filter_anisotropic");if(x.magFilter===Rt||x.minFilter!==$o&&x.minFilter!==Ys||x.type===ci&&e.has("OES_texture_float_linear")===!1||o===!1&&x.type===Zs&&e.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||n.get(x).__currentAnisotropy)&&(i.texParameterf(y,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy)}}function ae(y,x){let w=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",C));let z=x.source,k=f.get(z);k===void 0&&(k={},f.set(z,k));let G=V(x);if(G!==y.__cacheKey){k[G]===void 0&&(k[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,w=!0),k[G].usedTimes++;let ue=k[y.__cacheKey];ue!==void 0&&(k[y.__cacheKey].usedTimes--,ue.usedTimes===0&&T(x)),y.__cacheKey=G,y.__webglTexture=k[G].texture}return w}function Ee(y,x,w){let z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(z=i.TEXTURE_3D);let k=ae(y,x),G=x.source;t.bindTexture(z,y.__webglTexture,i.TEXTURE0+w);let ue=n.get(G);if(G.version!==ue.__version||k===!0){t.activeTexture(i.TEXTURE0+w);let ce=ft.getPrimaries(ft.workingColorSpace),Q=x.colorSpace===xn?null:ft.getPrimaries(x.colorSpace),de=x.colorSpace===xn||ce===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ie=m(x)&&p(x.image)===!1,X=_(x.image,Ie,!1,s.maxTextureSize);X=O(x,X);let _e=p(X)||o,Ce=r.convert(x.format,x.colorSpace),De=r.convert(x.type),Pe=A(x.internalFormat,Ce,De,x.colorSpace,x.isVideoTexture);ie(z,x,_e);let we,ke=x.mipmaps,$e=o&&x.isVideoTexture!==!0&&Pe!==Hh,lt=ue.__version===void 0||k===!0,Ye=N(x,X,_e);if(x.isDepthTexture)Pe=i.DEPTH_COMPONENT,o?x.type===ci?Pe=i.DEPTH_COMPONENT32F:x.type===On?Pe=i.DEPTH_COMPONENT24:x.type===Pi?Pe=i.DEPTH24_STENCIL8:Pe=i.DEPTH_COMPONENT16:x.type===ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===Li&&Pe===i.DEPTH_COMPONENT&&x.type!==Ml&&x.type!==On&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=On,De=r.convert(x.type)),x.format===gs&&Pe===i.DEPTH_COMPONENT&&(Pe=i.DEPTH_STENCIL,x.type!==Pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=Pi,De=r.convert(x.type))),lt&&($e?t.texStorage2D(i.TEXTURE_2D,1,Pe,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,Pe,X.width,X.height,0,Ce,De,null));else if(x.isDataTexture)if(ke.length>0&&_e){$e&&lt&&t.texStorage2D(i.TEXTURE_2D,Ye,Pe,ke[0].width,ke[0].height);for(let fe=0,U=ke.length;fe<U;fe++)we=ke[fe],$e?t.texSubImage2D(i.TEXTURE_2D,fe,0,0,we.width,we.height,Ce,De,we.data):t.texImage2D(i.TEXTURE_2D,fe,Pe,we.width,we.height,0,Ce,De,we.data);x.generateMipmaps=!1}else $e?(lt&&t.texStorage2D(i.TEXTURE_2D,Ye,Pe,X.width,X.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,X.width,X.height,Ce,De,X.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,X.width,X.height,0,Ce,De,X.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){$e&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Pe,ke[0].width,ke[0].height,X.depth);for(let fe=0,U=ke.length;fe<U;fe++)we=ke[fe],x.format!==Cn?Ce!==null?$e?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,we.width,we.height,X.depth,Ce,we.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Pe,we.width,we.height,X.depth,0,we.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,we.width,we.height,X.depth,Ce,De,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Pe,we.width,we.height,X.depth,0,Ce,De,we.data)}else{$e&&lt&&t.texStorage2D(i.TEXTURE_2D,Ye,Pe,ke[0].width,ke[0].height);for(let fe=0,U=ke.length;fe<U;fe++)we=ke[fe],x.format!==Cn?Ce!==null?$e?t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,we.width,we.height,Ce,we.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Pe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?t.texSubImage2D(i.TEXTURE_2D,fe,0,0,we.width,we.height,Ce,De,we.data):t.texImage2D(i.TEXTURE_2D,fe,Pe,we.width,we.height,0,Ce,De,we.data)}else if(x.isDataArrayTexture)$e?(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Pe,X.width,X.height,X.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,Ce,De,X.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,X.width,X.height,X.depth,0,Ce,De,X.data);else if(x.isData3DTexture)$e?(lt&&t.texStorage3D(i.TEXTURE_3D,Ye,Pe,X.width,X.height,X.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,Ce,De,X.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,X.width,X.height,X.depth,0,Ce,De,X.data);else if(x.isFramebufferTexture){if(lt)if($e)t.texStorage2D(i.TEXTURE_2D,Ye,Pe,X.width,X.height);else{let fe=X.width,U=X.height;for(let ve=0;ve<Ye;ve++)t.texImage2D(i.TEXTURE_2D,ve,Pe,fe,U,0,Ce,De,null),fe>>=1,U>>=1}}else if(ke.length>0&&_e){$e&&lt&&t.texStorage2D(i.TEXTURE_2D,Ye,Pe,ke[0].width,ke[0].height);for(let fe=0,U=ke.length;fe<U;fe++)we=ke[fe],$e?t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ce,De,we):t.texImage2D(i.TEXTURE_2D,fe,Pe,Ce,De,we);x.generateMipmaps=!1}else $e?(lt&&t.texStorage2D(i.TEXTURE_2D,Ye,Pe,X.width,X.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,De,X)):t.texImage2D(i.TEXTURE_2D,0,Pe,Ce,De,X);M(x,_e)&&v(z),ue.__version=G.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Ue(y,x,w){if(x.image.length!==6)return;let z=ae(y,x),k=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+w);let G=n.get(k);if(k.version!==G.__version||z===!0){t.activeTexture(i.TEXTURE0+w);let ue=ft.getPrimaries(ft.workingColorSpace),ce=x.colorSpace===xn?null:ft.getPrimaries(x.colorSpace),Q=x.colorSpace===xn||ue===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let de=x.isCompressedTexture||x.image[0].isCompressedTexture,Ie=x.image[0]&&x.image[0].isDataTexture,X=[];for(let fe=0;fe<6;fe++)!de&&!Ie?X[fe]=_(x.image[fe],!1,!0,s.maxCubemapSize):X[fe]=Ie?x.image[fe].image:x.image[fe],X[fe]=O(x,X[fe]);let _e=X[0],Ce=p(_e)||o,De=r.convert(x.format,x.colorSpace),Pe=r.convert(x.type),we=A(x.internalFormat,De,Pe,x.colorSpace),ke=o&&x.isVideoTexture!==!0,$e=G.__version===void 0||z===!0,lt=N(x,_e,Ce);ie(i.TEXTURE_CUBE_MAP,x,Ce);let Ye;if(de){ke&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,we,_e.width,_e.height);for(let fe=0;fe<6;fe++){Ye=X[fe].mipmaps;for(let U=0;U<Ye.length;U++){let ve=Ye[U];x.format!==Cn?De!==null?ke?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,0,0,ve.width,ve.height,De,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,we,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,0,0,ve.width,ve.height,De,Pe,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,we,ve.width,ve.height,0,De,Pe,ve.data)}}}else{Ye=x.mipmaps,ke&&$e&&(Ye.length>0&&lt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,we,X[0].width,X[0].height));for(let fe=0;fe<6;fe++)if(Ie){ke?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,X[fe].width,X[fe].height,De,Pe,X[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,we,X[fe].width,X[fe].height,0,De,Pe,X[fe].data);for(let U=0;U<Ye.length;U++){let xe=Ye[U].image[fe].image;ke?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,0,0,xe.width,xe.height,De,Pe,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,we,xe.width,xe.height,0,De,Pe,xe.data)}}else{ke?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,De,Pe,X[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,we,De,Pe,X[fe]);for(let U=0;U<Ye.length;U++){let ve=Ye[U];ke?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,0,0,De,Pe,ve.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,we,De,Pe,ve.image[fe])}}}M(x,Ce)&&v(i.TEXTURE_CUBE_MAP),G.__version=k.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Ae(y,x,w,z,k,G){let ue=r.convert(w.format,w.colorSpace),ce=r.convert(w.type),Q=A(w.internalFormat,ue,ce,w.colorSpace);if(!n.get(x).__hasExternalTextures){let Ie=Math.max(1,x.width>>G),X=Math.max(1,x.height>>G);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,G,Q,Ie,X,x.depth,0,ue,ce,null):t.texImage2D(k,G,Q,Ie,X,0,ue,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),b(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,k,n.get(w).__webglTexture,0,Z(x)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,k,n.get(w).__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(y,x,w){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer&&!x.stencilBuffer){let z=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(w||b(x)){let k=x.depthTexture;k&&k.isDepthTexture&&(k.type===ci?z=i.DEPTH_COMPONENT32F:k.type===On&&(z=i.DEPTH_COMPONENT24));let G=Z(x);b(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,z,x.width,x.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,G,z,x.width,x.height)}else i.renderbufferStorage(i.RENDERBUFFER,z,x.width,x.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,y)}else if(x.depthBuffer&&x.stencilBuffer){let z=Z(x);w&&b(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,i.DEPTH24_STENCIL8,x.width,x.height):b(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,i.DEPTH24_STENCIL8,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,y)}else{let z=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let k=0;k<z.length;k++){let G=z[k],ue=r.convert(G.format,G.colorSpace),ce=r.convert(G.type),Q=A(G.internalFormat,ue,ce,G.colorSpace),de=Z(x);w&&b(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Q,x.width,x.height):b(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(y,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);let z=n.get(x.depthTexture).__webglTexture,k=Z(x);if(x.depthTexture.format===Li)b(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0);else if(x.depthTexture.format===gs)b(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Ne(y){let x=n.get(y),w=y.isWebGLCubeRenderTarget===!0;if(y.depthTexture&&!x.__autoAllocateDepthBuffer){if(w)throw new Error("target.depthTexture not supported in Cube render targets");Xe(x.__webglFramebuffer,y)}else if(w){x.__webglDepthbuffer=[];for(let z=0;z<6;z++)t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[z]),x.__webglDepthbuffer[z]=i.createRenderbuffer(),Fe(x.__webglDepthbuffer[z],y,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=i.createRenderbuffer(),Fe(x.__webglDepthbuffer,y,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(y,x,w){let z=n.get(y);x!==void 0&&Ae(z.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),w!==void 0&&Ne(y)}function D(y){let x=y.texture,w=n.get(y),z=n.get(x);y.addEventListener("dispose",B),y.isWebGLMultipleRenderTargets!==!0&&(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=x.version,a.memory.textures++);let k=y.isWebGLCubeRenderTarget===!0,G=y.isWebGLMultipleRenderTargets===!0,ue=p(y)||o;if(k){w.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(o&&x.mipmaps&&x.mipmaps.length>0){w.__webglFramebuffer[ce]=[];for(let Q=0;Q<x.mipmaps.length;Q++)w.__webglFramebuffer[ce][Q]=i.createFramebuffer()}else w.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){w.__webglFramebuffer=[];for(let ce=0;ce<x.mipmaps.length;ce++)w.__webglFramebuffer[ce]=i.createFramebuffer()}else w.__webglFramebuffer=i.createFramebuffer();if(G)if(s.drawBuffers){let ce=y.texture;for(let Q=0,de=ce.length;Q<de;Q++){let Ie=n.get(ce[Q]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&y.samples>0&&b(y)===!1){let ce=G?x:[x];w.__webglMultisampledFramebuffer=i.createFramebuffer(),w.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let Q=0;Q<ce.length;Q++){let de=ce[Q];w.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,w.__webglColorRenderbuffer[Q]);let Ie=r.convert(de.format,de.colorSpace),X=r.convert(de.type),_e=A(de.internalFormat,Ie,X,de.colorSpace,y.isXRRenderTarget===!0),Ce=Z(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,_e,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,w.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(w.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(w.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),ie(i.TEXTURE_CUBE_MAP,x,ue);for(let ce=0;ce<6;ce++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Ae(w.__webglFramebuffer[ce][Q],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Q);else Ae(w.__webglFramebuffer[ce],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);M(x,ue)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(G){let ce=y.texture;for(let Q=0,de=ce.length;Q<de;Q++){let Ie=ce[Q],X=n.get(Ie);t.bindTexture(i.TEXTURE_2D,X.__webglTexture),ie(i.TEXTURE_2D,Ie,ue),Ae(w.__webglFramebuffer,y,Ie,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,0),M(Ie,ue)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(o?ce=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ce,z.__webglTexture),ie(ce,x,ue),o&&x.mipmaps&&x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Ae(w.__webglFramebuffer[Q],y,x,i.COLOR_ATTACHMENT0,ce,Q);else Ae(w.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,ce,0);M(x,ue)&&v(ce),t.unbindTexture()}y.depthBuffer&&Ne(y)}function be(y){let x=p(y)||o,w=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let z=0,k=w.length;z<k;z++){let G=w[z];if(M(G,x)){let ue=y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ce=n.get(G).__webglTexture;t.bindTexture(ue,ce),v(ue),t.unbindTexture()}}}function re(y){if(o&&y.samples>0&&b(y)===!1){let x=y.isWebGLMultipleRenderTargets?y.texture:[y.texture],w=y.width,z=y.height,k=i.COLOR_BUFFER_BIT,G=[],ue=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(y),Q=y.isWebGLMultipleRenderTargets===!0;if(Q)for(let de=0;de<x.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let de=0;de<x.length;de++){G.push(i.COLOR_ATTACHMENT0+de),y.depthBuffer&&G.push(ue);let Ie=ce.__ignoreDepthValues!==void 0?ce.__ignoreDepthValues:!1;if(Ie===!1&&(y.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),Q&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[de]),Ie===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ue]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ue])),Q){let X=n.get(x[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,w,z,0,0,w,z,k,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let de=0;de<x.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ce.__webglColorRenderbuffer[de]);let Ie=n.get(x[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}}function Z(y){return Math.min(s.maxSamples,y.samples)}function b(y){let x=n.get(y);return o&&y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function F(y){let x=a.render.frame;h.get(y)!==x&&(h.set(y,x),y.update())}function O(y,x){let w=y.colorSpace,z=y.format,k=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||y.format===Fa||w!==Kn&&w!==xn&&(ft.getTransfer(w)===xt?o===!1?e.has("EXT_sRGB")===!0&&z===Cn?(y.format=Fa,y.minFilter=Ht,y.generateMipmaps=!1):x=ro.sRGBToLinear(x):(z!==Cn||k!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",w)),x}this.allocateTextureUnit=I,this.resetTextureUnits=J,this.setTexture2D=Y,this.setTexture2DArray=se,this.setTexture3D=oe,this.setTextureCube=$,this.rebindTextures=He,this.setupRenderTarget=D,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=b}function Cg(i,e,t){let n=t.isWebGL2;function s(r,a=xn){let o,l=ft.getTransfer(a);if(r===ui)return i.UNSIGNED_BYTE;if(r===Nh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Oh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Md)return i.BYTE;if(r===bd)return i.SHORT;if(r===Ml)return i.UNSIGNED_SHORT;if(r===Uh)return i.INT;if(r===On)return i.UNSIGNED_INT;if(r===ci)return i.FLOAT;if(r===Zs)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Ed)return i.ALPHA;if(r===Cn)return i.RGBA;if(r===Sd)return i.LUMINANCE;if(r===Td)return i.LUMINANCE_ALPHA;if(r===Li)return i.DEPTH_COMPONENT;if(r===gs)return i.DEPTH_STENCIL;if(r===Fa)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===wd)return i.RED;if(r===Fh)return i.RED_INTEGER;if(r===Ad)return i.RG;if(r===Bh)return i.RG_INTEGER;if(r===zh)return i.RGBA_INTEGER;if(r===jo||r===Ko||r===Qo||r===ea)if(l===xt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===jo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===jo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ko)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Qo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ea)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ac||r===lc||r===cc||r===hc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ac)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===lc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===cc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Hh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===uc||r===dc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===uc)return l===xt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===dc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===fc||r===pc||r===mc||r===gc||r===xc||r===_c||r===vc||r===yc||r===Mc||r===bc||r===Ec||r===Sc||r===Tc||r===wc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===fc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===pc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===mc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===gc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===xc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_c)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===yc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Mc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===bc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ec)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Sc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Tc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wc)return l===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ta||r===Ac||r===Rc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===ta)return l===xt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ac)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Rc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Rd||r===Cc||r===Pc||r===Lc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===ta)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Cc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Pc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Pi?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var ja=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ct=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pg={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ka=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,_=t.getContextAttributes(),p=null,m=null,M=[],v=[],A=new Me,N=null,L=new Vt;L.layers.enable(1),L.viewport=new Mt;let C=new Vt;C.layers.enable(2),C.viewport=new Mt;let B=[L,C],S=new ja;S.layers.enable(1),S.layers.enable(2);let T=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ae=M[ie];return ae===void 0&&(ae=new Vs,M[ie]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(ie){let ae=M[ie];return ae===void 0&&(ae=new Vs,M[ie]=ae),ae.getGripSpace()},this.getHand=function(ie){let ae=M[ie];return ae===void 0&&(ae=new Vs,M[ie]=ae),ae.getHandSpace()};function ne(ie){let ae=v.indexOf(ie.inputSource);if(ae===-1)return;let Ee=M[ae];Ee!==void 0&&(Ee.update(ie.inputSource,ie.frame,c||a),Ee.dispatchEvent({type:ie.type,data:ie.inputSource}))}function J(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",I);for(let ie=0;ie<M.length;ie++){let ae=v[ie];ae!==null&&(v[ie]=null,M[ie].disconnect(ae))}T=null,W=null,e.setRenderTarget(p),u=null,f=null,d=null,s=null,m=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",J),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ae={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),m=new _n(u.framebufferWidth,u.framebufferHeight,{format:Cn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let ae=null,Ee=null,Ue=null;_.depth&&(Ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=_.stencil?gs:Li,Ee=_.stencil?Pi:On);let Ae={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Ae),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new _n(f.textureWidth,f.textureHeight,{format:Cn,type:ui,depthTexture:new vs(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let Fe=e.properties.get(m);Fe.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(ie){for(let ae=0;ae<ie.removed.length;ae++){let Ee=ie.removed[ae],Ue=v.indexOf(Ee);Ue>=0&&(v[Ue]=null,M[Ue].disconnect(Ee))}for(let ae=0;ae<ie.added.length;ae++){let Ee=ie.added[ae],Ue=v.indexOf(Ee);if(Ue===-1){for(let Fe=0;Fe<M.length;Fe++)if(Fe>=v.length){v.push(Ee),Ue=Fe;break}else if(v[Fe]===null){v[Fe]=Ee,Ue=Fe;break}if(Ue===-1)break}let Ae=M[Ue];Ae&&Ae.connect(Ee)}}let V=new P,Y=new P;function se(ie,ae,Ee){V.setFromMatrixPosition(ae.matrixWorld),Y.setFromMatrixPosition(Ee.matrixWorld);let Ue=V.distanceTo(Y),Ae=ae.projectionMatrix.elements,Fe=Ee.projectionMatrix.elements,Xe=Ae[14]/(Ae[10]-1),Ne=Ae[14]/(Ae[10]+1),He=(Ae[9]+1)/Ae[5],D=(Ae[9]-1)/Ae[5],be=(Ae[8]-1)/Ae[0],re=(Fe[8]+1)/Fe[0],Z=Xe*be,b=Xe*re,F=Ue/(-be+re),O=F*-be;ae.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(O),ie.translateZ(F),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert();let y=Xe+F,x=Ne+F,w=Z-O,z=b+(Ue-O),k=He*Ne/x*y,G=D*Ne/x*y;ie.projectionMatrix.makePerspective(w,z,k,G,y,x),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}function oe(ie,ae){ae===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ae.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;S.near=C.near=L.near=ie.near,S.far=C.far=L.far=ie.far,(T!==S.near||W!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,W=S.far);let ae=ie.parent,Ee=S.cameras;oe(S,ae);for(let Ue=0;Ue<Ee.length;Ue++)oe(Ee[Ue],ae);Ee.length===2?se(S,L,C):S.projectionMatrix.copy(L.projectionMatrix),$(ie,S,ae)};function $(ie,ae,Ee){Ee===null?ie.matrix.copy(ae.matrixWorld):(ie.matrix.copy(Ee.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ae.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ae.projectionMatrix),ie.projectionMatrixInverse.copy(ae.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=so*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(ie){l=ie,f!==null&&(f.fixedFoveation=ie),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ie)};let le=null;function he(ie,ae){if(h=ae.getViewerPose(c||a),g=ae,h!==null){let Ee=h.views;u!==null&&(e.setRenderTargetFramebuffer(m,u.framebuffer),e.setRenderTarget(m));let Ue=!1;Ee.length!==S.cameras.length&&(S.cameras.length=0,Ue=!0);for(let Ae=0;Ae<Ee.length;Ae++){let Fe=Ee[Ae],Xe=null;if(u!==null)Xe=u.getViewport(Fe);else{let He=d.getViewSubImage(f,Fe);Xe=He.viewport,Ae===0&&(e.setRenderTargetTextures(m,He.colorTexture,f.ignoreDepthValues?void 0:He.depthStencilTexture),e.setRenderTarget(m))}let Ne=B[Ae];Ne===void 0&&(Ne=new Vt,Ne.layers.enable(Ae),Ne.viewport=new Mt,B[Ae]=Ne),Ne.matrix.fromArray(Fe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Fe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ae===0&&(S.matrix.copy(Ne.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ue===!0&&S.cameras.push(Ne)}}for(let Ee=0;Ee<M.length;Ee++){let Ue=v[Ee],Ae=M[Ee];Ue!==null&&Ae!==void 0&&Ae.update(Ue,ae,c||a)}le&&le(ie,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let K=new qh;K.setAnimationLoop(he),this.setAnimationLoop=function(ie){le=ie},this.dispose=function(){}}};function Lg(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Xh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,A){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,A)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Wt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Wt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*v,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ig(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,v){let A=v.program;n.uniformBlockBinding(M,A)}function c(M,v){let A=s[M.id];A===void 0&&(g(M),A=h(M),s[M.id]=A,M.addEventListener("dispose",p));let N=v.program;n.updateUBOMapping(M,N);let L=e.render.frame;r[M.id]!==L&&(f(M),r[M.id]=L)}function h(M){let v=d();M.__bindingPointIndex=v;let A=i.createBuffer(),N=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,N,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,A),A}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=s[M.id],A=M.uniforms,N=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let L=0,C=A.length;L<C;L++){let B=Array.isArray(A[L])?A[L]:[A[L]];for(let S=0,T=B.length;S<T;S++){let W=B[S];if(u(W,L,S,N)===!0){let ne=W.__offset,J=Array.isArray(W.value)?W.value:[W.value],I=0;for(let V=0;V<J.length;V++){let Y=J[V],se=_(Y);typeof Y=="number"||typeof Y=="boolean"?(W.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,ne+I,W.__data)):Y.isMatrix3?(W.__data[0]=Y.elements[0],W.__data[1]=Y.elements[1],W.__data[2]=Y.elements[2],W.__data[3]=0,W.__data[4]=Y.elements[3],W.__data[5]=Y.elements[4],W.__data[6]=Y.elements[5],W.__data[7]=0,W.__data[8]=Y.elements[6],W.__data[9]=Y.elements[7],W.__data[10]=Y.elements[8],W.__data[11]=0):(Y.toArray(W.__data,I),I+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ne,W.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,v,A,N){let L=M.value,C=v+"_"+A;if(N[C]===void 0)return typeof L=="number"||typeof L=="boolean"?N[C]=L:N[C]=L.clone(),!0;{let B=N[C];if(typeof L=="number"||typeof L=="boolean"){if(B!==L)return N[C]=L,!0}else if(B.equals(L)===!1)return B.copy(L),!0}return!1}function g(M){let v=M.uniforms,A=0,N=16;for(let C=0,B=v.length;C<B;C++){let S=Array.isArray(v[C])?v[C]:[v[C]];for(let T=0,W=S.length;T<W;T++){let ne=S[T],J=Array.isArray(ne.value)?ne.value:[ne.value];for(let I=0,V=J.length;I<V;I++){let Y=J[I],se=_(Y),oe=A%N;oe!==0&&N-oe<se.boundary&&(A+=N-oe),ne.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=A,A+=se.storage}}}let L=A%N;return L>0&&(A+=N-L),M.__size=A,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){let v=M.target;v.removeEventListener("dispose",p);let A=a.indexOf(v.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Qs=class{constructor(e={}){let{canvas:t=Hd(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let u=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this._useLegacyLights=!1,this.toneMapping=Fn,this.toneMappingExposure=1;let v=this,A=!1,N=0,L=0,C=null,B=-1,S=null,T=new Mt,W=new Mt,ne=null,J=new We(0),I=0,V=t.width,Y=t.height,se=1,oe=null,$=null,le=new Mt(0,0,V,Y),he=new Mt(0,0,V,Y),K=!1,ie=new Ks,ae=!1,Ee=!1,Ue=null,Ae=new _t,Fe=new Me,Xe=new P,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function He(){return C===null?se:1}let D=n;function be(R,q){for(let j=0;j<R.length;j++){let te=R[j],E=t.getContext(te,q);if(E!==null)return E}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",ve,!1),D===null){let q=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&q.shift(),D=be(q,R),D===null)throw be(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,Z,b,F,O,y,x,w,z,k,G,ue,ce,Q,de,Ie,X,_e,Ce,De,Pe,we,ke,$e;function lt(){re=new jm(D),Z=new Xm(D,re,e),re.init(Z),we=new Cg(D,re,Z),b=new Ag(D,re,Z),F=new e0(D),O=new mg,y=new Rg(D,re,b,O,Z,we,F),x=new Ym(v),w=new $m(v),z=new lf(D,Z),ke=new Gm(D,re,z,Z),k=new Km(D,z,F,ke),G=new s0(D,k,z,F),Ce=new i0(D,Z,y),Ie=new qm(O),ue=new pg(v,x,w,re,Z,ke,Ie),ce=new Lg(v,O),Q=new xg,de=new Eg(re,Z),_e=new Vm(v,x,w,b,G,f,l),X=new wg(v,G,Z),$e=new Ig(D,F,Z,b),De=new Wm(D,re,F,Z),Pe=new Qm(D,re,F,Z),F.programs=ue.programs,v.capabilities=Z,v.extensions=re,v.properties=O,v.renderLists=Q,v.shadowMap=X,v.state=b,v.info=F}lt();let Ye=new Ka(v,D);this.xr=Ye,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(R){R!==void 0&&(se=R,this.setSize(V,Y,!1))},this.getSize=function(R){return R.set(V,Y)},this.setSize=function(R,q,j=!0){if(Ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,Y=q,t.width=Math.floor(R*se),t.height=Math.floor(q*se),j===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(V*se,Y*se).floor()},this.setDrawingBufferSize=function(R,q,j){V=R,Y=q,se=j,t.width=Math.floor(R*j),t.height=Math.floor(q*j),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(le)},this.setViewport=function(R,q,j,te){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,q,j,te),b.viewport(T.copy(le).multiplyScalar(se).floor())},this.getScissor=function(R){return R.copy(he)},this.setScissor=function(R,q,j,te){R.isVector4?he.set(R.x,R.y,R.z,R.w):he.set(R,q,j,te),b.scissor(W.copy(he).multiplyScalar(se).floor())},this.getScissorTest=function(){return K},this.setScissorTest=function(R){b.setScissorTest(K=R)},this.setOpaqueSort=function(R){oe=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(R=!0,q=!0,j=!0){let te=0;if(R){let E=!1;if(C!==null){let H=C.texture.format;E=H===zh||H===Bh||H===Fh}if(E){let H=C.texture.type,ee=H===ui||H===On||H===Ml||H===Pi||H===Nh||H===Oh,pe=_e.getClearColor(),ge=_e.getClearAlpha(),ye=pe.r,me=pe.g,Re=pe.b;ee?(u[0]=ye,u[1]=me,u[2]=Re,u[3]=ge,D.clearBufferuiv(D.COLOR,0,u)):(g[0]=ye,g[1]=me,g[2]=Re,g[3]=ge,D.clearBufferiv(D.COLOR,0,g))}else te|=D.COLOR_BUFFER_BIT}q&&(te|=D.DEPTH_BUFFER_BIT),j&&(te|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Q.dispose(),de.dispose(),O.dispose(),x.dispose(),w.dispose(),G.dispose(),ke.dispose(),$e.dispose(),ue.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",Ft),Ye.removeEventListener("sessionend",dt),Ue&&(Ue.dispose(),Ue=null),Bt.stop()};function fe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=F.autoReset,q=X.enabled,j=X.autoUpdate,te=X.needsUpdate,E=X.type;lt(),F.autoReset=R,X.enabled=q,X.autoUpdate=j,X.needsUpdate=te,X.type=E}function ve(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xe(R){let q=R.target;q.removeEventListener("dispose",xe),Ve(q)}function Ve(R){ze(R),O.remove(R)}function ze(R){let q=O.get(R).programs;q!==void 0&&(q.forEach(function(j){ue.releaseProgram(j)}),R.isShaderMaterial&&ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,j,te,E,H){q===null&&(q=Ne);let ee=E.isMesh&&E.matrixWorld.determinant()<0,pe=Ds(R,q,j,te,E);b.setMaterial(te,ee);let ge=j.index,ye=1;if(te.wireframe===!0){if(ge=k.getWireframeAttribute(j),ge===void 0)return;ye=2}let me=j.drawRange,Re=j.attributes.position,Ge=me.start*ye,Ze=(me.start+me.count)*ye;H!==null&&(Ge=Math.max(Ge,H.start*ye),Ze=Math.min(Ze,(H.start+H.count)*ye)),ge!==null?(Ge=Math.max(Ge,0),Ze=Math.min(Ze,ge.count)):Re!=null&&(Ge=Math.max(Ge,0),Ze=Math.min(Ze,Re.count));let Oe=Ze-Ge;if(Oe<0||Oe===1/0)return;ke.setup(E,te,pe,j,ge);let ot,je=De;if(ge!==null&&(ot=z.get(ge),je=Pe,je.setIndex(ot)),E.isMesh)te.wireframe===!0?(b.setLineWidth(te.wireframeLinewidth*He()),je.setMode(D.LINES)):je.setMode(D.TRIANGLES);else if(E.isLine){let qe=te.linewidth;qe===void 0&&(qe=1),b.setLineWidth(qe*He()),E.isLineSegments?je.setMode(D.LINES):E.isLineLoop?je.setMode(D.LINE_LOOP):je.setMode(D.LINE_STRIP)}else E.isPoints?je.setMode(D.POINTS):E.isSprite&&je.setMode(D.TRIANGLES);if(E.isBatchedMesh)je.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else if(E.isInstancedMesh)je.renderInstances(Ge,Oe,E.count);else if(j.isInstancedBufferGeometry){let qe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gn=Math.min(j.instanceCount,qe);je.renderInstances(Ge,Oe,Gn)}else je.render(Ge,Oe)};function ht(R,q,j){R.transparent===!0&&R.side===Gt&&R.forceSinglePass===!1?(R.side=Wt,R.needsUpdate=!0,wt(R,q,j),R.side=di,R.needsUpdate=!0,wt(R,q,j),R.side=Gt):wt(R,q,j)}this.compile=function(R,q,j=null){j===null&&(j=R),p=de.get(j),p.init(),M.push(p),j.traverseVisible(function(E){E.isLight&&E.layers.test(q.layers)&&(p.pushLight(E),E.castShadow&&p.pushShadow(E))}),R!==j&&R.traverseVisible(function(E){E.isLight&&E.layers.test(q.layers)&&(p.pushLight(E),E.castShadow&&p.pushShadow(E))}),p.setupLights(v._useLegacyLights);let te=new Set;return R.traverse(function(E){let H=E.material;if(H)if(Array.isArray(H))for(let ee=0;ee<H.length;ee++){let pe=H[ee];ht(pe,j,E),te.add(pe)}else ht(H,j,E),te.add(H)}),M.pop(),p=null,te},this.compileAsync=function(R,q,j=null){let te=this.compile(R,q,j);return new Promise(E=>{function H(){if(te.forEach(function(ee){O.get(ee).currentProgram.isReady()&&te.delete(ee)}),te.size===0){E(R);return}setTimeout(H,10)}re.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)})};let rt=null;function Tt(R){rt&&rt(R)}function Ft(){Bt.stop()}function dt(){Bt.start()}let Bt=new qh;Bt.setAnimationLoop(Tt),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(R){rt=R,Ye.setAnimationLoop(R),R===null?Bt.stop():Bt.start()},Ye.addEventListener("sessionstart",Ft),Ye.addEventListener("sessionend",dt),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(q),q=Ye.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,q,C),p=de.get(R,M.length),p.init(),M.push(p),Ae.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ie.setFromProjectionMatrix(Ae),Ee=this.localClippingEnabled,ae=Ie.init(this.clippingPlanes,Ee),_=Q.get(R,m.length),_.init(),m.push(_),hn(R,q,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(oe,$),this.info.render.frame++,ae===!0&&Ie.beginShadows();let j=p.state.shadowsArray;if(X.render(j,R,q),ae===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),_e.render(_,R),p.setupLights(v._useLegacyLights),q.isArrayCamera){let te=q.cameras;for(let E=0,H=te.length;E<H;E++){let ee=te[E];Vi(_,R,ee,ee.viewport)}}else Vi(_,R,q);C!==null&&(y.updateMultisampleRenderTarget(C),y.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(v,R,q),ke.resetDefaultState(),B=-1,S=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function hn(R,q,j,te){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ie.intersectsSprite(R)){te&&Xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ae);let ee=G.update(R),pe=R.material;pe.visible&&_.push(R,ee,pe,j,Xe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ie.intersectsObject(R))){let ee=G.update(R),pe=R.material;if(te&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xe.copy(R.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),Xe.copy(ee.boundingSphere.center)),Xe.applyMatrix4(R.matrixWorld).applyMatrix4(Ae)),Array.isArray(pe)){let ge=ee.groups;for(let ye=0,me=ge.length;ye<me;ye++){let Re=ge[ye],Ge=pe[Re.materialIndex];Ge&&Ge.visible&&_.push(R,ee,Ge,j,Xe.z,Re)}}else pe.visible&&_.push(R,ee,pe,j,Xe.z,null)}}let H=R.children;for(let ee=0,pe=H.length;ee<pe;ee++)hn(H[ee],q,j,te)}function Vi(R,q,j,te){let E=R.opaque,H=R.transmissive,ee=R.transparent;p.setupLightsView(j),ae===!0&&Ie.setGlobalState(v.clippingPlanes,j),H.length>0&&zt(E,H,q,j),te&&b.viewport(T.copy(te)),E.length>0&&Gi(E,q,j),H.length>0&&Gi(H,q,j),ee.length>0&&Gi(ee,q,j),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function zt(R,q,j,te){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let H=Z.isWebGL2;Ue===null&&(Ue=new _n(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")?Zs:ui,minFilter:Ys,samples:H?4:0})),v.getDrawingBufferSize(Fe),H?Ue.setSize(Fe.x,Fe.y):Ue.setSize(Ba(Fe.x),Ba(Fe.y));let ee=v.getRenderTarget();v.setRenderTarget(Ue),v.getClearColor(J),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear();let pe=v.toneMapping;v.toneMapping=Fn,Gi(R,j,te),y.updateMultisampleRenderTarget(Ue),y.updateRenderTargetMipmap(Ue);let ge=!1;for(let ye=0,me=q.length;ye<me;ye++){let Re=q[ye],Ge=Re.object,Ze=Re.geometry,Oe=Re.material,ot=Re.group;if(Oe.side===Gt&&Ge.layers.test(te.layers)){let je=Oe.side;Oe.side=Wt,Oe.needsUpdate=!0,br(Ge,j,te,Ze,Oe,ot),Oe.side=je,Oe.needsUpdate=!0,ge=!0}}ge===!0&&(y.updateMultisampleRenderTarget(Ue),y.updateRenderTargetMipmap(Ue)),v.setRenderTarget(ee),v.setClearColor(J,I),v.toneMapping=pe}function Gi(R,q,j){let te=q.isScene===!0?q.overrideMaterial:null;for(let E=0,H=R.length;E<H;E++){let ee=R[E],pe=ee.object,ge=ee.geometry,ye=te===null?ee.material:te,me=ee.group;pe.layers.test(j.layers)&&br(pe,q,j,ge,ye,me)}}function br(R,q,j,te,E,H){R.onBeforeRender(v,q,j,te,E,H),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),E.onBeforeRender(v,q,j,te,R,H),E.transparent===!0&&E.side===Gt&&E.forceSinglePass===!1?(E.side=Wt,E.needsUpdate=!0,v.renderBufferDirect(j,q,te,E,R,H),E.side=di,E.needsUpdate=!0,v.renderBufferDirect(j,q,te,E,R,H),E.side=Gt):v.renderBufferDirect(j,q,te,E,R,H),R.onAfterRender(v,q,j,te,E,H)}function wt(R,q,j){q.isScene!==!0&&(q=Ne);let te=O.get(R),E=p.state.lights,H=p.state.shadowsArray,ee=E.state.version,pe=ue.getParameters(R,E.state,H,q,j),ge=ue.getProgramCacheKey(pe),ye=te.programs;te.environment=R.isMeshStandardMaterial?q.environment:null,te.fog=q.fog,te.envMap=(R.isMeshStandardMaterial?w:x).get(R.envMap||te.environment),ye===void 0&&(R.addEventListener("dispose",xe),ye=new Map,te.programs=ye);let me=ye.get(ge);if(me!==void 0){if(te.currentProgram===me&&te.lightsStateVersion===ee)return Is(R,pe),me}else pe.uniforms=ue.getUniforms(R),R.onBuild(j,pe,v),R.onBeforeCompile(pe,v),me=ue.acquireProgram(pe,ge),ye.set(ge,me),te.uniforms=pe.uniforms;let Re=te.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Re.clippingPlanes=Ie.uniform),Is(R,pe),te.needsLights=qo(R),te.lightsStateVersion=ee,te.needsLights&&(Re.ambientLightColor.value=E.state.ambient,Re.lightProbe.value=E.state.probe,Re.directionalLights.value=E.state.directional,Re.directionalLightShadows.value=E.state.directionalShadow,Re.spotLights.value=E.state.spot,Re.spotLightShadows.value=E.state.spotShadow,Re.rectAreaLights.value=E.state.rectArea,Re.ltc_1.value=E.state.rectAreaLTC1,Re.ltc_2.value=E.state.rectAreaLTC2,Re.pointLights.value=E.state.point,Re.pointLightShadows.value=E.state.pointShadow,Re.hemisphereLights.value=E.state.hemi,Re.directionalShadowMap.value=E.state.directionalShadowMap,Re.directionalShadowMatrix.value=E.state.directionalShadowMatrix,Re.spotShadowMap.value=E.state.spotShadowMap,Re.spotLightMatrix.value=E.state.spotLightMatrix,Re.spotLightMap.value=E.state.spotLightMap,Re.pointShadowMap.value=E.state.pointShadowMap,Re.pointShadowMatrix.value=E.state.pointShadowMatrix),te.currentProgram=me,te.uniformsList=null,me}function Er(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=fs.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Is(R,q){let j=O.get(R);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function Ds(R,q,j,te,E){q.isScene!==!0&&(q=Ne),y.resetTextureUnits();let H=q.fog,ee=te.isMeshStandardMaterial?q.environment:null,pe=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Kn,ge=(te.isMeshStandardMaterial?w:x).get(te.envMap||ee),ye=te.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,me=!!j.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Re=!!j.morphAttributes.position,Ge=!!j.morphAttributes.normal,Ze=!!j.morphAttributes.color,Oe=Fn;te.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Oe=v.toneMapping);let ot=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,je=ot!==void 0?ot.length:0,qe=O.get(te),Gn=p.state.lights;if(ae===!0&&(Ee===!0||R!==S)){let mn=R===S&&te.id===B;Ie.setState(te,R,mn)}let at=!1;te.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Gn.state.version||qe.outputColorSpace!==pe||E.isBatchedMesh&&qe.batching===!1||!E.isBatchedMesh&&qe.batching===!0||E.isInstancedMesh&&qe.instancing===!1||!E.isInstancedMesh&&qe.instancing===!0||E.isSkinnedMesh&&qe.skinning===!1||!E.isSkinnedMesh&&qe.skinning===!0||E.isInstancedMesh&&qe.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&qe.instancingColor===!1&&E.instanceColor!==null||qe.envMap!==ge||te.fog===!0&&qe.fog!==H||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ie.numPlanes||qe.numIntersection!==Ie.numIntersection)||qe.vertexAlphas!==ye||qe.vertexTangents!==me||qe.morphTargets!==Re||qe.morphNormals!==Ge||qe.morphColors!==Ze||qe.toneMapping!==Oe||Z.isWebGL2===!0&&qe.morphTargetsCount!==je)&&(at=!0):(at=!0,qe.__version=te.version);let Sn=qe.currentProgram;at===!0&&(Sn=wt(te,q,E));let Wi=!1,Us=!1,Yo=!1,Jt=Sn.getUniforms(),bi=qe.uniforms;if(b.useProgram(Sn.program)&&(Wi=!0,Us=!0,Yo=!0),te.id!==B&&(B=te.id,Us=!0),Wi||S!==R){Jt.setValue(D,"projectionMatrix",R.projectionMatrix),Jt.setValue(D,"viewMatrix",R.matrixWorldInverse);let mn=Jt.map.cameraPosition;mn!==void 0&&mn.setValue(D,Xe.setFromMatrixPosition(R.matrixWorld)),Z.logarithmicDepthBuffer&&Jt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Jt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Us=!0,Yo=!0)}if(E.isSkinnedMesh){Jt.setOptional(D,E,"bindMatrix"),Jt.setOptional(D,E,"bindMatrixInverse");let mn=E.skeleton;mn&&(Z.floatVertexTextures?(mn.boneTexture===null&&mn.computeBoneTexture(),Jt.setValue(D,"boneTexture",mn.boneTexture,y)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}E.isBatchedMesh&&(Jt.setOptional(D,E,"batchingTexture"),Jt.setValue(D,"batchingTexture",E._matricesTexture,y));let Zo=j.morphAttributes;if((Zo.position!==void 0||Zo.normal!==void 0||Zo.color!==void 0&&Z.isWebGL2===!0)&&Ce.update(E,j,Sn),(Us||qe.receiveShadow!==E.receiveShadow)&&(qe.receiveShadow=E.receiveShadow,Jt.setValue(D,"receiveShadow",E.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(bi.envMap.value=ge,bi.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),Us&&(Jt.setValue(D,"toneMappingExposure",v.toneMappingExposure),qe.needsLights&&Sr(bi,Yo),H&&te.fog===!0&&ce.refreshFogUniforms(bi,H),ce.refreshMaterialUniforms(bi,te,se,Y,Ue),fs.upload(D,Er(qe),bi,y)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(fs.upload(D,Er(qe),bi,y),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Jt.setValue(D,"center",E.center),Jt.setValue(D,"modelViewMatrix",E.modelViewMatrix),Jt.setValue(D,"normalMatrix",E.normalMatrix),Jt.setValue(D,"modelMatrix",E.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let mn=te.uniformsGroups;for(let Jo=0,zu=mn.length;Jo<zu;Jo++)if(Z.isWebGL2){let ec=mn[Jo];$e.update(ec,Sn),$e.bind(ec,Sn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Sn}function Sr(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function qo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,q,j){O.get(R.texture).__webglTexture=q,O.get(R.depthTexture).__webglTexture=j;let te=O.get(R);te.__hasExternalTextures=!0,te.__hasExternalTextures&&(te.__autoAllocateDepthBuffer=j===void 0,te.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,q){let j=O.get(R);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,j=0){C=R,N=q,L=j;let te=!0,E=null,H=!1,ee=!1;if(R){let ge=O.get(R);ge.__useDefaultFramebuffer!==void 0?(b.bindFramebuffer(D.FRAMEBUFFER,null),te=!1):ge.__webglFramebuffer===void 0?y.setupRenderTarget(R):ge.__hasExternalTextures&&y.rebindTextures(R,O.get(R.texture).__webglTexture,O.get(R.depthTexture).__webglTexture);let ye=R.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ee=!0);let me=O.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(me[q])?E=me[q][j]:E=me[q],H=!0):Z.isWebGL2&&R.samples>0&&y.useMultisampledRTT(R)===!1?E=O.get(R).__webglMultisampledFramebuffer:Array.isArray(me)?E=me[j]:E=me,T.copy(R.viewport),W.copy(R.scissor),ne=R.scissorTest}else T.copy(le).multiplyScalar(se).floor(),W.copy(he).multiplyScalar(se).floor(),ne=K;if(b.bindFramebuffer(D.FRAMEBUFFER,E)&&Z.drawBuffers&&te&&b.drawBuffers(R,E),b.viewport(T),b.scissor(W),b.setScissorTest(ne),H){let ge=O.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+q,ge.__webglTexture,j)}else if(ee){let ge=O.get(R.texture),ye=q||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.__webglTexture,j||0,ye)}B=-1},this.readRenderTargetPixels=function(R,q,j,te,E,H,ee){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=O.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ee!==void 0&&(pe=pe[ee]),pe){b.bindFramebuffer(D.FRAMEBUFFER,pe);try{let ge=R.texture,ye=ge.format,me=ge.type;if(ye!==Cn&&we.convert(ye)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Re=me===Zs&&(re.has("EXT_color_buffer_half_float")||Z.isWebGL2&&re.has("EXT_color_buffer_float"));if(me!==ui&&we.convert(me)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(me===ci&&(Z.isWebGL2||re.has("OES_texture_float")||re.has("WEBGL_color_buffer_float")))&&!Re){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-te&&j>=0&&j<=R.height-E&&D.readPixels(q,j,te,E,we.convert(ye),we.convert(me),H)}finally{let ge=C!==null?O.get(C).__webglFramebuffer:null;b.bindFramebuffer(D.FRAMEBUFFER,ge)}}},this.copyFramebufferToTexture=function(R,q,j=0){let te=Math.pow(2,-j),E=Math.floor(q.image.width*te),H=Math.floor(q.image.height*te);y.setTexture2D(q,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,R.x,R.y,E,H),b.unbindTexture()},this.copyTextureToTexture=function(R,q,j,te=0){let E=q.image.width,H=q.image.height,ee=we.convert(j.format),pe=we.convert(j.type);y.setTexture2D(j,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,j.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,j.unpackAlignment),q.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,te,R.x,R.y,E,H,ee,pe,q.image.data):q.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,te,R.x,R.y,q.mipmaps[0].width,q.mipmaps[0].height,ee,q.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,te,R.x,R.y,ee,pe,q.image),te===0&&j.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),b.unbindTexture()},this.copyTextureToTexture3D=function(R,q,j,te,E=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let H=R.max.x-R.min.x+1,ee=R.max.y-R.min.y+1,pe=R.max.z-R.min.z+1,ge=we.convert(te.format),ye=we.convert(te.type),me;if(te.isData3DTexture)y.setTexture3D(te,0),me=D.TEXTURE_3D;else if(te.isDataArrayTexture||te.isCompressedArrayTexture)y.setTexture2DArray(te,0),me=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,te.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,te.unpackAlignment);let Re=D.getParameter(D.UNPACK_ROW_LENGTH),Ge=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ze=D.getParameter(D.UNPACK_SKIP_PIXELS),Oe=D.getParameter(D.UNPACK_SKIP_ROWS),ot=D.getParameter(D.UNPACK_SKIP_IMAGES),je=j.isCompressedTexture?j.mipmaps[E]:j.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,je.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,je.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,R.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,R.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,R.min.z),j.isDataTexture||j.isData3DTexture?D.texSubImage3D(me,E,q.x,q.y,q.z,H,ee,pe,ge,ye,je.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(me,E,q.x,q.y,q.z,H,ee,pe,ge,je.data)):D.texSubImage3D(me,E,q.x,q.y,q.z,H,ee,pe,ge,ye,je),D.pixelStorei(D.UNPACK_ROW_LENGTH,Re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ge),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,Oe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ot),E===0&&te.generateMipmaps&&D.generateMipmap(me),b.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?y.setTextureCube(R,0):R.isData3DTexture?y.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?y.setTexture2DArray(R,0):y.setTexture2D(R,0),b.unbindTexture()},this.resetState=function(){N=0,L=0,C=null,b.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===El?"display-p3":"srgb",t.unpackColorSpace=ft.workingColorSpace===Co?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===mt?Ii:kh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ii?mt:Kn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Qa=class extends Qs{};Qa.prototype.isWebGL1Renderer=!0;var mo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mi=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var go=class extends an{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Ht,this.magFilter=r!==void 0?r:Ht,this.generateMipmaps=!1;let h=this;function d(){h.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var ys=class extends an{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],a=[],o=new P,l=new _t;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(kt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(kt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},er=class extends vn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new Me,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},el=class extends er{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Yr=new P,Aa=new Tl,Ra=new Tl,Ca=new Tl,tr=class extends vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),c=Yr);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Aa.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,_,p),Ra.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,_,p),Ca.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ra.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Ca.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Aa.calc(l),Ra.calc(l),Ca.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Dg(i,e){let t=1-i;return t*t*e}function Ug(i,e){return 2*(1-i)*i*e}function Ng(i,e){return i*i*e}function Gs(i,e,t,n){return Dg(i,e)+Ug(i,t)+Ng(i,n)}function Og(i,e){let t=1-i;return t*t*t*e}function Fg(i,e){let t=1-i;return 3*t*t*i*e}function Bg(i,e){return 3*(1-i)*i*i*e}function zg(i,e){return i*i*i*e}function Ws(i,e,t,n,s){return Og(i,e)+Fg(i,t)+Bg(i,n)+zg(i,s)}var xo=class extends vn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends vn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y),Ws(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends vn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends vn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends vn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Gs(e,s.x,r.x,a.x),Gs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ei=class extends vn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Gs(e,s.x,r.x,a.x),Gs(e,s.y,r.y,a.y),Gs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(bh(o,l.x,c.x,h.x,d.x),bh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Mo=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:tr,CubicBezierCurve:xo,CubicBezierCurve3:tl,EllipseCurve:er,LineCurve:_o,LineCurve3:nl,QuadraticBezierCurve:vo,QuadraticBezierCurve3:ei,SplineCurve:yo}),il=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Mo[s.type]().fromJSON(s))}return this}},nr=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _o(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new vo(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new xo(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new er(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sl=class i extends qt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=kt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new P,f=new Me,u=new P,g=new P,_=new P,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,u.x=m*1,u.y=-p,u.z=m*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let M=0;M<=t;M++){let v=n+M*h*s,A=Math.sin(v),N=Math.cos(v);for(let L=0;L<=e.length-1;L++){d.x=e[L].x*A,d.y=e[L].y,d.z=e[L].x*N,a.push(d.x,d.y,d.z),f.x=M/t,f.y=L/(e.length-1),o.push(f.x,f.y);let C=l[3*L+0]*A,B=l[3*L+1],S=l[3*L+0]*N;c.push(C,B,S)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let A=v+M*e.length,N=A,L=A+e.length,C=A+e.length+1,B=A+1;r.push(N,L,B),r.push(C,B,L)}this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},gi=class i extends sl{constructor(e=1,t=1,n=4,s=8){let r=new nr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Pn=class i extends qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class i extends qt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,_=[],p=n/2,m=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(u,2));function M(){let A=new P,N=new P,L=0,C=(t-e)/n;for(let B=0;B<=r;B++){let S=[],T=B/r,W=T*(t-e)+e;for(let ne=0;ne<=s;ne++){let J=ne/s,I=J*l+o,V=Math.sin(I),Y=Math.cos(I);N.x=W*V,N.y=-T*n+p,N.z=W*Y,d.push(N.x,N.y,N.z),A.set(V,C,Y).normalize(),f.push(A.x,A.y,A.z),u.push(J,1-T),S.push(g++)}_.push(S)}for(let B=0;B<s;B++)for(let S=0;S<r;S++){let T=_[S][B],W=_[S+1][B],ne=_[S+1][B+1],J=_[S][B+1];h.push(T,W,J),h.push(W,ne,J),L+=6}c.addGroup(m,L,0),m+=L}function v(A){let N=g,L=new Me,C=new P,B=0,S=A===!0?e:t,T=A===!0?1:-1;for(let ne=1;ne<=s;ne++)d.push(0,p*T,0),f.push(0,T,0),u.push(.5,.5),g++;let W=g;for(let ne=0;ne<=s;ne++){let I=ne/s*l+o,V=Math.cos(I),Y=Math.sin(I);C.x=S*Y,C.y=p*T,C.z=S*V,d.push(C.x,C.y,C.z),f.push(0,T,0),L.x=V*.5+.5,L.y=Y*.5*T+.5,u.push(L.x,L.y),g++}for(let ne=0;ne<s;ne++){let J=N+ne,I=W+ne;A===!0?h.push(I,I+1,J):h.push(I+1,I,J),B+=3}c.addGroup(m,B,A===!0?1:2),m+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ir=class extends nr{constructor(e){super(e),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new nr().fromJSON(s))}return this}},Hg={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,f,u;if(n&&(r=Xg(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)d=i[g],f=i[g+1],d<o&&(o=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);u=Math.max(c-o,h-l),u=u!==0?32767/u:0}return sr(r,a,t,o,l,u,0),a}};function Kh(i,e,t,n,s){let r,a;if(s===nx(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Eh(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Eh(r,i[r],i[r+1],a);return a&&Lo(a,a.next)&&(or(a),a=a.next),a}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lo(t,t.next)||Et(t.prev,t,t.next)===0)){if(or(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&$g(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Vg(i,n,s,r):kg(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),or(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Gg(Ui(i),e,t),sr(i,e,t,n,s,r,2)):a===2&&Wg(i,e,t,n,s,r):sr(Ui(i),e,t,n,s,r,1);break}}}function kg(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,u=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&hs(s,o,r,l,a,c,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Et(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=o<l?o<c?o:c:l<c?l:c,g=h<d?h<f?h:f:d<f?d:f,_=o>l?o>c?o:c:l>c?l:c,p=h>d?h>f?h:f:d>f?d:f,m=rl(u,g,e,t,n),M=rl(_,p,e,t,n),v=i.prevZ,A=i.nextZ;for(;v&&v.z>=m&&A&&A.z<=M;){if(v.x>=u&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&hs(o,h,l,d,c,f,v.x,v.y)&&Et(v.prev,v,v.next)>=0||(v=v.prevZ,A.x>=u&&A.x<=_&&A.y>=g&&A.y<=p&&A!==s&&A!==a&&hs(o,h,l,d,c,f,A.x,A.y)&&Et(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;v&&v.z>=m;){if(v.x>=u&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&hs(o,h,l,d,c,f,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;A&&A.z<=M;){if(A.x>=u&&A.x<=_&&A.y>=g&&A.y<=p&&A!==s&&A!==a&&hs(o,h,l,d,c,f,A.x,A.y)&&Et(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Gg(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Lo(s,r)&&Qh(s,n,n.next,r)&&rr(s,r)&&rr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),or(n),or(n.next),n=i=r),n=n.next}while(n!==i);return Ui(n)}function Wg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qg(a,o)){let l=eu(a,o);a=Ui(a,a.next),l=Ui(l,l.next),sr(a,e,t,n,s,r,0),sr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xg(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Kh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Kg(c));for(s.sort(qg),r=0;r<s.length;r++)t=Yg(s[r],t);return t}function qg(i,e){return i.x-e.x}function Yg(i,e){let t=Zg(i,e);if(!t)return e;let n=eu(t,i);return Ui(n,n.next),Ui(t,t.next)}function Zg(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&hs(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),rr(t,i)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&Jg(s,t)))&&(s=t,h=d)),t=t.next;while(t!==o);return s}function Jg(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function $g(i,e,t,n){let s=i;do s.z===0&&(s.z=rl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jg(s)}function jg(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function rl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Kg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hs(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Qg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ex(i,e)&&(rr(i,e)&&rr(e,i)&&tx(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||Lo(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lo(i,e){return i.x===e.x&&i.y===e.y}function Qh(i,e,t,n){let s=Jr(Et(i,e,t)),r=Jr(Et(i,e,n)),a=Jr(Et(t,n,i)),o=Jr(Et(t,n,e));return!!(s!==r&&a!==o||s===0&&Zr(i,t,e)||r===0&&Zr(i,n,e)||a===0&&Zr(t,i,n)||o===0&&Zr(t,e,n))}function Zr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jr(i){return i>0?1:i<0?-1:0}function ex(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Qh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function rr(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function tx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function eu(i,e){let t=new ol(i.i,i.x,i.y),n=new ol(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eh(i,e,t,n){let s=new ol(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function nx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Xs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Sh(e),Th(n,e);let a=e.length;t.forEach(Sh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Th(n,t[l]);let o=Hg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Sh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Th(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var bo=class i extends qt{constructor(e=new ir([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:ix,v,A=!1,N,L,C,B;m&&(v=m.getSpacedPoints(h),A=!0,f=!1,N=m.computeFrenetFrames(h,!1),L=new P,C=new P,B=new P),f||(p=0,u=0,g=0,_=0);let S=o.extractPoints(c),T=S.shape,W=S.holes;if(!Xs.isClockWise(T)){T=T.reverse();for(let D=0,be=W.length;D<be;D++){let re=W[D];Xs.isClockWise(re)&&(W[D]=re.reverse())}}let J=Xs.triangulateShape(T,W),I=T;for(let D=0,be=W.length;D<be;D++){let re=W[D];T=T.concat(re)}function V(D,be,re){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(be,re)}let Y=T.length,se=J.length;function oe(D,be,re){let Z,b,F,O=D.x-be.x,y=D.y-be.y,x=re.x-D.x,w=re.y-D.y,z=O*O+y*y,k=O*w-y*x;if(Math.abs(k)>Number.EPSILON){let G=Math.sqrt(z),ue=Math.sqrt(x*x+w*w),ce=be.x-y/G,Q=be.y+O/G,de=re.x-w/ue,Ie=re.y+x/ue,X=((de-ce)*w-(Ie-Q)*x)/(O*w-y*x);Z=ce+O*X-D.x,b=Q+y*X-D.y;let _e=Z*Z+b*b;if(_e<=2)return new Me(Z,b);F=Math.sqrt(_e/2)}else{let G=!1;O>Number.EPSILON?x>Number.EPSILON&&(G=!0):O<-Number.EPSILON?x<-Number.EPSILON&&(G=!0):Math.sign(y)===Math.sign(w)&&(G=!0),G?(Z=-y,b=O,F=Math.sqrt(z)):(Z=O,b=y,F=Math.sqrt(z/2))}return new Me(Z/F,b/F)}let $=[];for(let D=0,be=I.length,re=be-1,Z=D+1;D<be;D++,re++,Z++)re===be&&(re=0),Z===be&&(Z=0),$[D]=oe(I[D],I[re],I[Z]);let le=[],he,K=$.concat();for(let D=0,be=W.length;D<be;D++){let re=W[D];he=[];for(let Z=0,b=re.length,F=b-1,O=Z+1;Z<b;Z++,F++,O++)F===b&&(F=0),O===b&&(O=0),he[Z]=oe(re[Z],re[F],re[O]);le.push(he),K=K.concat(he)}for(let D=0;D<p;D++){let be=D/p,re=u*Math.cos(be*Math.PI/2),Z=g*Math.sin(be*Math.PI/2)+_;for(let b=0,F=I.length;b<F;b++){let O=V(I[b],$[b],Z);Ae(O.x,O.y,-re)}for(let b=0,F=W.length;b<F;b++){let O=W[b];he=le[b];for(let y=0,x=O.length;y<x;y++){let w=V(O[y],he[y],Z);Ae(w.x,w.y,-re)}}}let ie=g+_;for(let D=0;D<Y;D++){let be=f?V(T[D],K[D],ie):T[D];A?(C.copy(N.normals[0]).multiplyScalar(be.x),L.copy(N.binormals[0]).multiplyScalar(be.y),B.copy(v[0]).add(C).add(L),Ae(B.x,B.y,B.z)):Ae(be.x,be.y,0)}for(let D=1;D<=h;D++)for(let be=0;be<Y;be++){let re=f?V(T[be],K[be],ie):T[be];A?(C.copy(N.normals[D]).multiplyScalar(re.x),L.copy(N.binormals[D]).multiplyScalar(re.y),B.copy(v[D]).add(C).add(L),Ae(B.x,B.y,B.z)):Ae(re.x,re.y,d/h*D)}for(let D=p-1;D>=0;D--){let be=D/p,re=u*Math.cos(be*Math.PI/2),Z=g*Math.sin(be*Math.PI/2)+_;for(let b=0,F=I.length;b<F;b++){let O=V(I[b],$[b],Z);Ae(O.x,O.y,d+re)}for(let b=0,F=W.length;b<F;b++){let O=W[b];he=le[b];for(let y=0,x=O.length;y<x;y++){let w=V(O[y],he[y],Z);A?Ae(w.x,w.y+v[h-1].y,v[h-1].x+re):Ae(w.x,w.y,d+re)}}}ae(),Ee();function ae(){let D=s.length/3;if(f){let be=0,re=Y*be;for(let Z=0;Z<se;Z++){let b=J[Z];Fe(b[2]+re,b[1]+re,b[0]+re)}be=h+p*2,re=Y*be;for(let Z=0;Z<se;Z++){let b=J[Z];Fe(b[0]+re,b[1]+re,b[2]+re)}}else{for(let be=0;be<se;be++){let re=J[be];Fe(re[2],re[1],re[0])}for(let be=0;be<se;be++){let re=J[be];Fe(re[0]+Y*h,re[1]+Y*h,re[2]+Y*h)}}n.addGroup(D,s.length/3-D,0)}function Ee(){let D=s.length/3,be=0;Ue(I,be),be+=I.length;for(let re=0,Z=W.length;re<Z;re++){let b=W[re];Ue(b,be),be+=b.length}n.addGroup(D,s.length/3-D,1)}function Ue(D,be){let re=D.length;for(;--re>=0;){let Z=re,b=re-1;b<0&&(b=D.length-1);for(let F=0,O=h+p*2;F<O;F++){let y=Y*F,x=Y*(F+1),w=be+Z+y,z=be+b+y,k=be+b+x,G=be+Z+x;Xe(w,z,k,G)}}}function Ae(D,be,re){l.push(D),l.push(be),l.push(re)}function Fe(D,be,re){Ne(D),Ne(be),Ne(re);let Z=s.length/3,b=M.generateTopUV(n,s,Z-3,Z-2,Z-1);He(b[0]),He(b[1]),He(b[2])}function Xe(D,be,re,Z){Ne(D),Ne(be),Ne(Z),Ne(be),Ne(re),Ne(Z);let b=s.length/3,F=M.generateSideWallUV(n,s,b-6,b-3,b-2,b-1);He(F[0]),He(F[1]),He(F[3]),He(F[1]),He(F[2]),He(F[3])}function Ne(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function He(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Mo[s.type]().fromJSON(s)),new i(n,e.options)}},ix={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],u=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-d),new Me(f,1-g),new Me(_,1-m)]:[new Me(o,1-l),new Me(h,1-d),new Me(u,1-g),new Me(p,1-m)]}};function sx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ar=class i extends qt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,f=(t-e)/s,u=new P,g=new Me;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let M=m+p,v=M,A=M+n+1,N=M+n+2,L=M+1;o.push(v,A,L),o.push(A,N,L)}}this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ln=class i extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,f=new P,u=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let M=[],v=m/n,A=0;m===0&&a===0?A=.5/t:m===n&&l===Math.PI&&(A=-.5/t);for(let N=0;N<=t;N++){let L=N/t;d.x=-e*Math.cos(s+L*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(s+L*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(L+A,1-v),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let v=h[m][M+1],A=h[m][M],N=h[m+1][M],L=h[m+1][M+1];(m!==0||a>0)&&u.push(v,A,L),(m!==n-1||l<Math.PI)&&u.push(A,N,L)}this.setIndex(u),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yn=class i extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new P,d=new P,f=new P;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let _=g/s*r,p=u/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let _=(s+1)*u+g-1,p=(s+1)*(u-1)+g-1,m=(s+1)*(u-1)+g,M=(s+1)*u+g;a.push(_,p,M),a.push(p,m,M)}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ni=class i extends qt{constructor(e=new ei(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new Me,h=new P,d=[],f=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(u,2));function _(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),M(),m()}function p(v){h=e.getPointAt(v/t,h);let A=a.normals[v],N=a.binormals[v];for(let L=0;L<=s;L++){let C=L/s*Math.PI*2,B=Math.sin(C),S=-Math.cos(C);l.x=S*A.x+B*N.x,l.y=S*A.y+B*N.y,l.z=S*A.z+B*N.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let A=1;A<=s;A++){let N=(s+1)*(v-1)+(A-1),L=(s+1)*v+(A-1),C=(s+1)*v+A,B=(s+1)*(v-1)+A;g.push(N,L,B),g.push(L,C,B)}}function M(){for(let v=0;v<=t;v++)for(let A=0;A<=s;A++)c.x=v/t,c.y=A/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Mo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ti=class extends pi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new We(16777215),this.specular=new We(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Qt=class extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function $r(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function rx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},al=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:r=e,o=2*t-n;break;case Uc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:a=e,l=2*n-t;break;case Uc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,M=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-u)*p+(1.5+u)*_+.5*g,A=u*p-u*_;for(let N=0;N!==o;++N)r[N]=m*a[h+N]+M*a[c+N]+v*a[l+N]+A*a[d+N];return r}},ll=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},cl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$r(t,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$r(e.times,Array),values:$r(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case Qr:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&rx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===na,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[f+g]||_!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Qr;var Oi=class extends In{};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Kr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends In{};hl.prototype.ValueTypeName="color";var ul=class extends In{};ul.prototype.ValueTypeName="number";var dl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},lr=class extends In{InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.DefaultInterpolation=Qr;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends In{};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Kr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends In{};fl.prototype.ValueTypeName="vector";var wh={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},pl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},wl=new pl,cr=class{constructor(e){this.manager=e!==void 0?e:wl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ml=class extends cr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wh.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Js("img");function l(){h(),wh.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Eo=class extends cr{constructor(e){super(e)}load(e,t,n,s){let r=new an,a=new ml(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},bs=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},So=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pa=new _t,Ah=new P,Rh=new P,hr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),Pa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gl=class extends hr{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=so*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ur=class extends bs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ch=new _t,Hs=new P,La=new P,xl=class extends hr{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hs),La.copy(n.position),La.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(La),n.updateMatrixWorld(),s.makeTranslation(-Hs.x,-Hs.y,-Hs.z),Ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch)}},Es=class extends bs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_l=class extends hr{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new _l}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ph(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ph();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ph(){return(typeof performance>"u"?Date:performance).now()}var Al="\\[\\]\\.:\\/",ox=new RegExp("["+Al+"]","g"),Rl="[^"+Al+"]",ax="[^"+Al.replace("\\.","")+"]",lx=/((?:WC+[\/:])*)/.source.replace("WC",Rl),cx=/(WCOD+)?/.source.replace("WCOD",ax),hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),dx=new RegExp("^"+lx+cx+hx+ux+"$"),fx=["material","materials","bones","map"],vl=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ox,"")}static parseTrackName(e){let t=dx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=vl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gx=new Float32Array(1);var dr=class{constructor(e,t,n=0,s=1/0){this.ray=new lo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return yl(e,this,n,t),n.sort(Lh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)yl(e[s],this,n,t);return n.sort(Lh),n}};function Lh(i,e){return i.distance-e.distance}function yl(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)yl(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ni=[{key:"video",name:"Projet vid\xE9o",grad:["#0A1330","#1D2F78","#5B3FB8","#1A1240"],accent:"#8C7BFF",pieces:[{title:"Le robot flottant",caption:"Vid\xE9o source tourn\xE9e pour le V2V",text:"Pendant un cours sur l\u2019IA g\xE9n\xE9rative, nous avons con\xE7u personnage et animation. La premi\xE8re partie est en T2V (text to video), la deuxi\xE8me en V2V (video to video).",src:"media/v2v-source.mp4",type:"video",poster:"media/v2v-source.jpg",w:640,h:360},{title:"Le robot flottant",caption:"Planche T-pose du robot : vues de face, profil et dos, \xE9tudes de la t\xEAte et gros plan sur le torse lumineux",text:"Pendant un cours sur l\u2019IA g\xE9n\xE9rative, nous avons con\xE7u personnage et animation. La premi\xE8re partie est en T2V (text to video), la deuxi\xE8me en V2V (video to video).",src:"media/robot-tpose.jpg",type:"img",w:1254,h:1254},{title:"Le robot flottant",caption:"R\xE9sultat V2V : le robot",text:"Pendant un cours sur l\u2019IA g\xE9n\xE9rative, nous avons con\xE7u personnage et animation. La premi\xE8re partie est en T2V (text to video), la deuxi\xE8me en V2V (video to video).",src:"media/v2v-result.mp4",type:"video",poster:"media/v2v-result.jpg",w:1152,h:896},{title:"Le robot flottant",caption:"Le robot flottant : rendu final",text:"Pendant un cours sur l\u2019IA g\xE9n\xE9rative, nous avons con\xE7u personnage et animation. La premi\xE8re partie est en T2V (text to video), la deuxi\xE8me en V2V (video to video).",src:"media/robot-final.mp4",type:"video",poster:"media/robot-poster.jpg",w:1582,h:1080}],feature:{kind:"video",title:"\xAB Internet a enfin donn\xE9 un nom \xE0 ce ph\xE9nom\xE8ne\u2026 \xBB",caption:"Extrait de 30 s. Sc\xE9nario, r\xE9alisation et montage sur Premiere Pro, pour la cha\xEEne YouTube reCUL.",text:`Premiere Pro : sc\xE9nario, r\xE9alisation et montage
\xAB Internet a enfin donn\xE9 un nom \xE0 ce ph\xE9nom\xE8ne\u2026 \xBB
Vid\xE9o pour la cha\xEEne YouTube reCUL, dont j\u2019ai \xE9crit le sc\xE9nario, assur\xE9 la r\xE9alisation et le montage.`,src:"media/recul-loop.mp4",poster:"media/recul-poster.jpg",type:"video",w:960,h:540,youtube:"https://www.youtube.com/watch?v=GMNSsGDrXck"}},{key:"design",name:"Design graphique",grad:["#071C24","#0E4C5C","#3E8C8A","#0A1E2A"],accent:"#5FD0C8",pieces:[{title:"Hidden Side Club",caption:"Logo Hidden Side Club retenu, blanc sur fond noir",text:"Un projet freelance pour un disquaire ind\xE9pendant sp\xE9cialis\xE9 dans la revente de vinyles. Le motif d\u2019ellipses qui traverse le lettrage fait r\xE9f\xE9rence aux sillons d\u2019un vinyle. Apr\xE8s plusieurs d\xE9clinaisons de couleurs, le client a choisi la version blanche sur fond noir.",src:"media/h/logo-final.jpg",type:"img",w:1233,h:1233},{title:"Hidden Side Club",caption:"Quatre d\xE9clinaisons de couleurs du logo Hidden Side Club",text:"Un projet freelance pour un disquaire ind\xE9pendant sp\xE9cialis\xE9 dans la revente de vinyles. Le motif d\u2019ellipses qui traverse le lettrage fait r\xE9f\xE9rence aux sillons d\u2019un vinyle. Apr\xE8s plusieurs d\xE9clinaisons de couleurs, le client a choisi la version blanche sur fond noir.",src:"media/h/logo-declinaisons.jpg",type:"img",w:1600,h:1598},{title:"Hidden Side Club",caption:"Esquisse de carte de visite Hidden Side Club avec une porte entrouverte",text:"Un projet freelance pour un disquaire ind\xE9pendant sp\xE9cialis\xE9 dans la revente de vinyles. Le motif d\u2019ellipses qui traverse le lettrage fait r\xE9f\xE9rence aux sillons d\u2019un vinyle. Apr\xE8s plusieurs d\xE9clinaisons de couleurs, le client a choisi la version blanche sur fond noir.",src:"media/h/carte-2.jpg",type:"img",w:1002,h:652},{title:"Alphabet et affiche collectif \xE9lectro",caption:"Page du book : alphabet et affiche du collectif \xE9lectro",text:"L\u2019alphabet est une cr\xE9ation typographique \xE0 partir de formes simples. L\u2019affiche est destin\xE9e \xE0 un collectif de musique \xE9lectronique, pour l\u2019une de ses soir\xE9es priv\xE9es.",src:"media/c/alphabet-page.jpg",type:"img",w:2e3,h:1414},{title:"Alphabet et affiche collectif \xE9lectro",caption:"Affiche typographique pour un collectif de musique \xE9lectronique",text:"L\u2019alphabet est une cr\xE9ation typographique \xE0 partir de formes simples. L\u2019affiche est destin\xE9e \xE0 un collectif de musique \xE9lectronique, pour l\u2019une de ses soir\xE9es priv\xE9es.",src:"media/c/collectif-electro.jpg",type:"img",w:1500,h:2133},{title:"Identit\xE9 visuelle HLV",caption:"Planche : recherches au stylo, essais vectoriels et logo final",text:"Mon identit\xE9 visuelle personnelle, de la recherche au logo final, r\xE9unie dans une charte graphique compl\xE8te.",src:"media/hlv-planche.jpg",type:"img",w:2400,h:1600},{title:"Exodia",caption:"Affiche Exodia, exposition sur le corps humain",text:"Premi\xE8re affiche d\u2019une s\xE9rie destin\xE9e \xE0 pr\xE9senter des expositions au Centre Pompidou. La contrainte : poser un principe de collection, d\xE9clinable d\u2019une affiche \xE0 l\u2019autre.",src:"media/c/exodia.jpg",type:"img",w:1600,h:2264},{title:"Times New Roman",caption:"Affiche autour du Times New Roman",text:"Pour une exposition du mus\xE9e de l\u2019imprimerie et de la communication graphique sur le th\xE8me de la typographie : une affiche construite autour d\u2019une police existante, le Times New Roman.",src:"media/c/times.jpg",type:"img",w:1412,h:2067},{title:"Mars",caption:"Affiche Mars, typographie incrust\xE9e dans le paysage",text:"Affiche r\xE9alis\xE9e \xE0 partir d\u2019un dessin : le d\xE9fi \xE9tait d\u2019incruster la typographie dans l\u2019illustration. Illustration : Katinka Reinke.",src:"media/c/mars-affiche.jpg",type:"img",w:1588,h:2311},{title:"Mars",caption:"Affiche Mars tenue devant une fen\xEAtre",text:"Affiche r\xE9alis\xE9e \xE0 partir d\u2019un dessin : le d\xE9fi \xE9tait d\u2019incruster la typographie dans l\u2019illustration. Illustration : Katinka Reinke.",src:"media/c/mars-photo.jpg",type:"img",w:1600,h:1909},{title:"Monde dystopique",caption:"Illustration d\u2019un monde dystopique, personnage de dos face \xE0 un paysage spatial",text:"Illustration inspir\xE9e d\u2019un monde dystopique o\xF9 le voyage spatial serait devenu banal, enti\xE8rement r\xE9alis\xE9e sur Photoshop.",src:"media/c/illustration-dystopie.jpg",type:"img",w:1600,h:1131},{title:"Blitzcrank",caption:"Page du book : Blitzcrank en couleurs et son dessin au trait",text:"Projet de dessin sur Illustrator, inspir\xE9 d\u2019un dessin non vectoriel.",src:"media/c/blitzcrank-page.jpg",type:"img",w:2e3,h:1414},{title:"R\xE9alisation de personnages en T-pose",caption:"Planche du monstre Le Poisson et sa Toile : mise en situation, \xE9chelle humaine, vues de face, profil, dos et d\xE9tails de la t\xEAte",text:"Cette T-pose est issue du th\xE8me Kaiju \xD7 Ghibli impos\xE9 en cours. Pour cr\xE9er ce monstre, j\u2019ai fusionn\xE9 deux cr\xE9atures : la t\xEAte et le buste d\u2019un kaiju aquatique, et le corps poilu ray\xE9 rouge et noir d\u2019une araign\xE9e d\xE9moniaque. La planche le pr\xE9sente en situation, \xE0 l\u2019\xE9chelle humaine, en vues de face, de profil et de dos, avec des \xE9tudes de la t\xEAte.",src:"media/kaiju-tpose.jpg",type:"img",w:1024,h:1024}]},{key:"auto",name:"Automatisation",grad:["#0B1424","#25344F","#7C8BA6","#141C2E"],accent:"#AFC2E6",pieces:[{title:"Mon agent de recherche d\u2019alternance",caption:"Workflow n8n : d\xE9clencheur \xE0 8 h, lecture Gmail, La bonne alternance, France Travail, Adzuna, tri, analyse OpenAI, envoi du r\xE9capitulatif",text:"D\u2019une automatisation n8n qui m\u2019envoie les meilleures offres chaque matin \xE0 une application compl\xE8te qui m\u2019aide \xE0 postuler et \xE0 suivre mes candidatures.",src:"media/alt-n8n.jpg",type:"img",w:1462,h:412},{title:"Mon agent de recherche d\u2019alternance",caption:"Mail re\xE7u : offre Graphiste Webdesigner not\xE9e 8/10 avec verdict, points forts et \xE9carts",text:"D\u2019une automatisation n8n qui m\u2019envoie les meilleures offres chaque matin \xE0 une application compl\xE8te qui m\u2019aide \xE0 postuler et \xE0 suivre mes candidatures.",src:"media/alt-mail-offre.jpg",type:"img",w:957,h:577},{title:"Mon agent de recherche d\u2019alternance",caption:"Lettre de motivation propos\xE9e automatiquement pour l\u2019offre",text:"D\u2019une automatisation n8n qui m\u2019envoie les meilleures offres chaque matin \xE0 une application compl\xE8te qui m\u2019aide \xE0 postuler et \xE0 suivre mes candidatures.",src:"media/alt-mail-lettre.jpg",type:"img",w:941,h:600}],feature:{kind:"screen",title:"Assistant de candidature",caption:"D\xE9mo de l'app construite avec Lovable : offres not\xE9es, suivi des candidatures, profil. Donn\xE9es fictives.",text:"L'app r\xE9cup\xE8re des offres d'alternance, les note selon mon profil et suit chaque candidature. Ici, une maquette enti\xE8rement utilisable avec des donn\xE9es fictives.",src:"media/lovable-demo.jpg",type:"img",w:1280,h:800,url:"demo/index.html",action:"Ouvrir la d\xE9mo"}},{key:"hobbies",name:"Hobbies",grad:["#1B0A24","#4A1A5C","#B0567A","#240C26"],accent:"#F08BB0",pieces:[{title:"\xC9den, J\u2019aime le golf et autres collages",caption:"Collage \xC9den, portrait de femme",text:"J\u2019ai d\xE9coup\xE9 plusieurs magazines r\xE9cup\xE9r\xE9s pour l\u2019occasion : tout est fait \xE0 partir de papier d\xE9chir\xE9 puis coll\xE9.",src:"media/c/collage-eden.jpg",type:"img",w:1198,h:1749},{title:"\xC9den, J\u2019aime le golf et autres collages",caption:"Collage J\u2019aime le golf",text:"J\u2019ai d\xE9coup\xE9 plusieurs magazines r\xE9cup\xE9r\xE9s pour l\u2019occasion : tout est fait \xE0 partir de papier d\xE9chir\xE9 puis coll\xE9.",src:"media/c/collage-golf.jpg",type:"img",w:1389,h:979},{title:"\xC9den, J\u2019aime le golf et autres collages",caption:"Collage de papier d\xE9chir\xE9, silhouette en noir et blanc",text:"J\u2019ai d\xE9coup\xE9 plusieurs magazines r\xE9cup\xE9r\xE9s pour l\u2019occasion : tout est fait \xE0 partir de papier d\xE9chir\xE9 puis coll\xE9.",src:"media/c/collage-1.jpg",type:"img",w:1514,h:2278},{title:"Les Rennais",caption:"Les Rennais : homme endormi au soleil sous un palmier",text:"Une s\xE9rie en noir et blanc dans les rues de Rennes, de jour comme de nuit.",src:"media/c/rennais.jpg",type:"img",w:1169,h:1180},{title:"Les Rennais",caption:"Cycliste de nuit",text:"Une s\xE9rie en noir et blanc dans les rues de Rennes, de jour comme de nuit.",src:"media/c/rennais-velo.jpg",type:"img",w:1180,h:1179},{title:"Les Rennais",caption:"Photographie en noir et blanc",text:"Une s\xE9rie en noir et blanc dans les rues de Rennes, de jour comme de nuit.",src:"media/c/photo-2.jpg",type:"img",w:916,h:914},{title:"Les Rennais",caption:"Photographie en noir et blanc",text:"Une s\xE9rie en noir et blanc dans les rues de Rennes, de jour comme de nuit.",src:"media/c/photo-6.jpg",type:"img",w:915,h:915},{title:"Joyeux anniversaire Malo !",caption:"Carte du monde du jeu, inspir\xE9e de La Baule et de la c\xF4te, en pixel art",text:"Un jeu vid\xE9o en pixel art imagin\xE9 pour l\u2019anniversaire de mon grand fr\xE8re. J\u2019ai \xE9crit le sc\xE9nario et dirig\xE9 le d\xE9veloppement, r\xE9alis\xE9 avec Claude Code sur le moteur Godot. Tous les d\xE9cors sont inspir\xE9s de La Baule, l\xE0 o\xF9 j\u2019ai grandi, et les personnages en 8 bits ont \xE9t\xE9 g\xE9n\xE9r\xE9s par IA \xE0 partir de photos de ma famille et de mes amis.",src:"media/g/carte.jpg",type:"img",w:1600,h:800},{title:"Joyeux anniversaire Malo !",caption:"Fa\xE7ade des Moussaillons, sur le port, en pixel art",text:"Un jeu vid\xE9o en pixel art imagin\xE9 pour l\u2019anniversaire de mon grand fr\xE8re. J\u2019ai \xE9crit le sc\xE9nario et dirig\xE9 le d\xE9veloppement, r\xE9alis\xE9 avec Claude Code sur le moteur Godot. Tous les d\xE9cors sont inspir\xE9s de La Baule, l\xE0 o\xF9 j\u2019ai grandi, et les personnages en 8 bits ont \xE9t\xE9 g\xE9n\xE9r\xE9s par IA \xE0 partir de photos de ma famille et de mes amis.",src:"media/g/moussaillons.jpg",type:"img",w:1600,h:900},{title:"Joyeux anniversaire Malo !",caption:"Plage de La Baule et immeubles en vague",text:"Un jeu vid\xE9o en pixel art imagin\xE9 pour l\u2019anniversaire de mon grand fr\xE8re. J\u2019ai \xE9crit le sc\xE9nario et dirig\xE9 le d\xE9veloppement, r\xE9alis\xE9 avec Claude Code sur le moteur Godot. Tous les d\xE9cors sont inspir\xE9s de La Baule, l\xE0 o\xF9 j\u2019ai grandi, et les personnages en 8 bits ont \xE9t\xE9 g\xE9n\xE9r\xE9s par IA \xE0 partir de photos de ma famille et de mes amis.",src:"media/g/plage.jpg",type:"img",w:1586,h:992}],feature:{kind:"arcade",title:"Jeu anniv Malo",caption:"D\xE9mo jouable : le niveau Les Moussaillons et la cuisine de Maman. Jeu cr\xE9\xE9 avec Claude Code sous Godot, d\xE9cors inspir\xE9s de La Baule.",text:"Un jeu de plateforme 8-bit fait pour l'anniversaire de mon fr\xE8re, dans les d\xE9cors de notre r\xE9gion natale. Ici les deux premiers niveaux, port\xE9s pour le web.",src:"media/arcade-title.jpg",type:"img",w:1280,h:720,url:"arcade/game.html",action:"Jouer"}}];var fn=new P(0,0,2.85),Bi=.92,mx=1.6,tu={phone:{src:"media/voix-telephone.mp3",fx:"phone",at:[0,2.96,4.64,9.2,12.58],subs:["Ah\u2026 vous \xEAtes venu, finalement.","\xC9coutez bien.","Vous \xEAtes dans un souvenir\u2026 celui de quelqu\u2019un d\u2019autre.","Vous allez devoir trouver, l\xE0-dedans, quelque chose qui nous int\xE9resse.","Servez-vous de la lampe : elle vous montrera une projection de la personne dont nous sondons la m\xE9moire."]},hsc:{src:"media/voix-radio-hsc.mp3",fx:"radio",at:[0,1.6,5.9],subs:["Hidden Side Club\u2026","Un projet freelance. Un ami le lui a demand\xE9.","Tenez, prenez la planche : tout le projet y est."]},recul:{src:"media/voix-radio-recul.mp3",fx:"radio",at:[0,4.72,8.88,13.8,16.32],subs:["Cette vid\xE9o\u2026 il l\u2019a \xE9crite, il y a jou\xE9, et il l\u2019a mont\xE9e lui-m\xEAme.","C\u2019est l\xE0 qu\u2019il a appris comment fonctionnent vraiment les r\xE9seaux sociaux.","Et \xE7a a \xE9t\xE9 un d\xE9clic : il s\u2019est d\xE9couvert une passion pour l\u2019\xE9criture.","La vid\xE9o compl\xE8te est sur YouTube.","Regardez-la maintenant, ou gardez-la pour apr\xE8s votre visite."]},auto:{src:"media/voix-radio-auto.mp3",fx:"radio",at:[0,3.38,6.92,16.62,24.26],subs:["Regardez \xE7a. Il cherche une alternance\u2026","et il s\u2019est carr\xE9ment construit un site entier pour l\u2019aider.","Chaque matin \xE0 huit heures, un workflow n8n lit ses mails, fouille les sites d\u2019offres, et une IA note chaque annonce selon son profil.","Les meilleures arrivent dans sa bo\xEEte, not\xE9es\u2026 avec ce qui colle, et ce qui ne colle pas.","Allez-y. Testez l\u2019app vous-m\xEAme."]},again:{src:"media/voix-radio-encore.mp3",fx:"radio",at:[0],subs:["Hm\u2026 je crois qu\u2019il se d\xE9place encore."]},game:{src:"media/voix-radio-jeu.mp3",fx:"radio",at:[0,1.74,4.34,7.26],subs:["Celui-l\xE0 est personnel.","Il a fait ce jeu pour l\u2019anniversaire de son fr\xE8re\u2026","dans les d\xE9cors de la r\xE9gion o\xF9 ils sont n\xE9s.","Allez-y. Faites une partie."]},contact:{src:"media/voix-radio-contact.mp3",fx:"radio",at:[0,3.22],subs:["Bon, je crois qu\u2019on en a assez appris sur lui.","Contactons-le directement."]},ia:{src:"media/voix-radio-ia.mp3",fx:"radio",at:[0,3.68,9.34],subs:["Ce couloir garde aussi ses premiers pas en vid\xE9o par IA.","Le robot, les r\xE9f\xE9rences, les essais\u2026 c\u2019est l\xE0 que tout a commenc\xE9.","Jetez un \u0153il."]},spawn:{src:"media/voix-radio-apparition.mp3",fx:"radio",at:[0,4.14],subs:["Le voil\xE0\u2026 la projection. Il ne peut pas vous voir.","Suivez-le, partout o\xF9 il vous m\xE8ne dans ces couloirs."]},design:{src:"media/voix-radio-design.mp3",fx:"radio",at:[0,3.26],subs:["Ce n\u2019est pas tout ce qu\u2019il a fait en design.","Jetez un \u0153il dans ce couloir."]},moving:{src:"media/voix-radio-deplacement.mp3",fx:"radio",at:[0,2.12],subs:["Attendez\u2026 je le sens.","La silhouette se d\xE9place."]},follow:{src:"media/voix-radio-suivre.mp3",fx:"radio",at:[0,2.5],subs:["Ne perdez pas la silhouette de vue.","Suivez-la."]}},Cl=40,gx=40,nu=12,iu=150,xx=60;function su({scene:i,camera:e,canvasTexture:t,FONT:n,hemi:s,centerLight:r,$:a,reduceMotion:o,mode:l="uv",onToggle:c=()=>{},story:h={}}){let d=[],f=[],u={stage:"idle",ringT:0,t:0,uvOn:!1,uvK:0,foundMark:!1,ringing:!1,everUV:!1},g=new Qt({color:12159576}),_=new Le(new bt(.3,.36,Bi,48),g);_.position.set(fn.x,Bi/2,fn.z),i.add(_);let p=new Le(new yn(.305,.012,8,64),new et({color:13215339}));p.rotation.x=Math.PI/2,p.position.set(fn.x,Bi,fn.z),i.add(p);let m=new ur(16769730,9,4,.5,.6,1.2);m.position.set(fn.x,3.4,fn.z+.6),m.target.position.set(fn.x,Bi,fn.z),i.add(m,m.target);let M=new ct;M.position.set(fn.x,Bi,fn.z),M.scale.setScalar(mx),i.add(M);let v=new ti({color:11735579,shininess:90,specular:8939093}),A=new ti({color:15722194,shininess:40}),N=new ti({color:2828080,shininess:30}),L=new ti({color:13224393,shininess:120,specular:16777215}),C=new ir;C.moveTo(-.11,0),C.lineTo(.11,0),C.lineTo(.1,.05),C.lineTo(-.045,.125),C.lineTo(-.1,.125),C.lineTo(-.11,.1),C.closePath();let B=new bo(C,{depth:.2,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:4,curveSegments:8});B.translate(0,0,-.1),B.rotateY(-Math.PI/2);let S=new Le(B,v);M.add(S);let T=new Le(new pt(.25,.012,.25),N);T.position.y=.004,M.add(T);let W=Math.atan2(.075,.145),ne=new ct;ne.position.set(0,.108,.04),ne.rotation.x=-(Math.PI/2-W),M.add(ne);let J=t(512,512,(E,H,ee)=>{E.clearRect(0,0,H,ee),E.fillStyle="#efe6d2",E.beginPath(),E.arc(H/2,ee/2,H/2-4,0,Math.PI*2),E.fill(),E.fillStyle="#1d1d1d",E.font=`700 46px ${n}`,E.textAlign="center",E.textBaseline="middle";for(let pe=0;pe<10;pe++){let ge=(-60-pe*28)*Math.PI/180;E.fillText(String((pe+1)%10),H/2+Math.cos(ge)*178,ee/2+Math.sin(ge)*178)}E.fillStyle="#b3121b",E.beginPath(),E.arc(H/2,ee/2,90,0,Math.PI*2),E.fill(),E.fillStyle="#efe6d2",E.font=`400 30px ${n}`,E.fillText("\xC9LYS\xC9ES",H/2,ee/2-12),E.fillText("51\xB777",H/2,ee/2+24)}),I=new Le(new Pn(.075,48),new ti({map:J,transparent:!0,shininess:20}));I.position.z=.003,ne.add(I);let V=t(512,512,(E,H,ee)=>{E.clearRect(0,0,H,ee),E.fillStyle="rgba(20,20,20,.92)",E.beginPath(),E.arc(H/2,ee/2,H/2-2,0,Math.PI*2),E.arc(H/2,ee/2,110,0,Math.PI*2,!0),E.fill(),E.globalCompositeOperation="destination-out";for(let pe=0;pe<10;pe++){let ge=(-60-pe*28)*Math.PI/180;E.beginPath(),E.arc(H/2+Math.cos(ge)*178,ee/2+Math.sin(ge)*178,38,0,Math.PI*2),E.fill()}}),Y=new Le(new Pn(.077,48),new ti({map:V,transparent:!0,shininess:80}));Y.position.z=.008,ne.add(Y);let se=new Le(new pt(.006,.03,.01),L);se.position.set(.062,-.045,.012),se.rotation.z=.7,ne.add(se);let oe=new Le(new yn(.078,.004,8,48),L);oe.position.z=.004,ne.add(oe);for(let E of[-.085,.085]){let H=new Le(new pt(.03,.035,.05),v);H.position.set(E,.155,-.075),M.add(H);let ee=new Le(new pt(.018,.012,.025),A);ee.position.set(E*.45,.148,-.075),M.add(ee)}let $=new ct,le=new P(0,.2,-.075);$.position.copy(le),M.add($);let he=new ei(new P(-.12,-.01,0),new P(0,.035,0),new P(.12,-.01,0)),K=new Le(new Ni(he,24,.017,12,!1),v);$.add(K);for(let E of[-1,1]){let H=new Le(new bt(.036,.03,.045,24),v);H.position.set(E*.12,-.03,0),$.add(H);let ee=new Le(new Pn(.03,24),N);ee.rotation.x=Math.PI/2,ee.position.set(E*.12,-.053,0),$.add(ee)}let ie=v,ae=null,Ee=new P(-.125,.035,-.02);function Ue(E){let H=Ee,ee=E,pe=H.clone().lerp(ee,.5);pe.y-=.05+H.distanceTo(ee)*.25,pe.x-=.06;let ge=new ei(H,pe,ee),ye=[],me=220,Re=26,Ge=.007;for(let Ze=0;Ze<=me;Ze++){let Oe=Ze/me,ot=ge.getPoint(Oe),je=ge.getTangent(Oe),qe=new P(0,1,0).cross(je).normalize();qe.lengthSq()<.01&&qe.set(1,0,0);let Gn=je.clone().cross(qe).normalize(),at=Oe*Re*Math.PI*2;ye.push(ot.add(qe.multiplyScalar(Math.cos(at)*Ge)).add(Gn.multiplyScalar(Math.sin(at)*Ge)))}return new tr(ye)}function Ae(){let E=new P(-.12,-.05,0);$.updateMatrix(),E.applyMatrix4($.matrix),ae&&(M.remove(ae),ae.geometry.dispose()),ae=new Le(new Ni(Ue(E),440,.0032,5,!1),ie),M.add(ae)}Ae(),M.traverse(E=>{E.isMesh&&(E.userData.phone=!0,d.push(E))}),_.userData.phone=!0,d.push(_);let Fe={uCos:{value:Math.cos(.24)},uCam:{value:new P},uDir:{value:new P(0,0,-1)},uOn:{value:0},uTime:{value:0}};function Xe(E,H){let ee=new Kt({uniforms:{...Fe,uMap:{value:E},uColor:{value:new We(H)}},transparent:!0,depthWrite:!1,blending:Bn,vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D uMap; uniform vec3 uColor; uniform vec3 uCam; uniform vec3 uDir; uniform float uOn; uniform float uTime; uniform float uCos;
        varying vec2 vUv; varying vec3 vW;
        void main(){
          vec3 d = vW - uCam; float dist = length(d);
          float c = dot(normalize(d), normalize(uDir));
          float cone = smoothstep(uCos - 0.0015, uCos + 0.0015, c);
          float fall = clamp(1.6 - dist / 5.0, 0., 1.);
          float a = texture2D(uMap, vUv).a * cone * fall * uOn;
          float flick = 0.92 + 0.08 * sin(uTime * 23. + vW.x * 40.);
          gl_FragColor = vec4(uColor * a * 1.6 * flick, a);
        }`});return f.push(ee),ee}let Ne=t(512,256,(E,H,ee)=>{E.clearRect(0,0,H,ee),E.strokeStyle="#fff",E.fillStyle="#fff",E.lineCap="round",E.lineJoin="round",E.lineWidth=14,E.beginPath();for(let pe=0;pe<=40;pe++){let ge=pe/40*Math.PI*2.15-.4,ye=86+Math.sin(pe*1.7)*5,me=150+Math.cos(ge)*ye,Re=128+Math.sin(ge)*ye*.92;pe?E.lineTo(me,Re):E.moveTo(me,Re)}E.stroke(),E.font=`700 120px ${n}`,E.textAlign="center",E.textBaseline="middle",E.fillText("1",150,134),E.lineWidth=12,E.beginPath(),E.moveTo(270,140),E.quadraticCurveTo(350,110,440,128),E.stroke(),E.beginPath(),E.moveTo(410,96),E.lineTo(446,128),E.lineTo(406,158),E.stroke()}),He=new Le(new ut(.14,.07),Xe(Ne,8256728));He.position.set(0,.032,.133),M.add(He);let D=new P,be=.24,re=new ur(9067775,0,14,be,.04,.9);i.add(re,re.target);let Z=s.intensity,b=r.intensity,F=null;function O(){if(!F)try{F=new(window.AudioContext||window.webkitAudioContext)}catch{F=null}return F&&F.state==="suspended"&&F.resume(),F}function y(){let E=O();if(!E||E.state!=="running")return;let H=E.currentTime+.02,ee=1.6,pe=E.createGain();pe.gain.value=.22,pe.connect(E.destination);let ge=E.createGain();ge.gain.value=0,ge.connect(pe);for(let ye of[1120,1480,2240]){let me=E.createOscillator();me.type="sine",me.frequency.value=ye;let Re=E.createGain();Re.gain.value=ye===2240?.25:.5,me.connect(Re).connect(ge),me.start(H),me.stop(H+ee+.2)}for(let ye=0;ye<ee*25;ye++){let me=H+ye/25;ge.gain.setValueAtTime(1,me),ge.gain.exponentialRampToValueAtTime(.15,me+.035)}ge.gain.setValueAtTime(.15,H+ee),ge.gain.exponentialRampToValueAtTime(1e-4,H+ee+.15)}function x(E){let H=O();if(!H)return;let ee=H.createBuffer(1,H.sampleRate*E,H.sampleRate),pe=ee.getChannelData(0);for(let Re=0;Re<pe.length;Re++)pe[Re]=(Math.random()*2-1)*(Math.random()<.002?1:.25);let ge=H.createBufferSource();ge.buffer=ee;let ye=H.createBiquadFilter();ye.type="bandpass",ye.frequency.value=1800,ye.Q.value=.7;let me=H.createGain();me.gain.value=.05,ge.connect(ye).connect(me).connect(H.destination),ge.start()}function w(){let E=O();if(!E)return;let H=E.createOscillator(),ee=E.createGain();H.type="square",H.frequency.setValueAtTime(180,E.currentTime),H.frequency.exponentialRampToValueAtTime(60,E.currentTime+.06),ee.gain.setValueAtTime(.25,E.currentTime),ee.gain.exponentialRampToValueAtTime(1e-4,E.currentTime+.08),H.connect(ee).connect(E.destination),H.start(),H.stop(E.currentTime+.1)}function z(E){let H=O();if(!H)return;if(l==="parallel"){let ge=H.currentTime,ye=H.createOscillator(),me=H.createGain();ye.type="sine",ye.frequency.setValueAtTime(E?90:420,ge),ye.frequency.exponentialRampToValueAtTime(E?420:70,ge+.7),me.gain.setValueAtTime(1e-4,ge),me.gain.exponentialRampToValueAtTime(.25,ge+.1),me.gain.exponentialRampToValueAtTime(1e-4,ge+.9),ye.connect(me).connect(H.destination),ye.start(ge),ye.stop(ge+1);let Re=H.createBufferSource(),Ge=H.createBuffer(1,H.sampleRate,H.sampleRate),Ze=Ge.getChannelData(0);for(let je=0;je<Ze.length;je++)Ze[je]=(Math.random()*2-1)*(E?je/Ze.length:1-je/Ze.length);Re.buffer=Ge;let Oe=H.createBiquadFilter();Oe.type="bandpass",Oe.frequency.value=E?900:500,Oe.Q.value=.6;let ot=H.createGain();ot.gain.value=.12,Re.connect(Oe).connect(ot).connect(H.destination),Re.start(ge);return}let ee=H.createOscillator(),pe=H.createGain();ee.type="triangle",ee.frequency.setValueAtTime(E?900:1300,H.currentTime),ee.frequency.exponentialRampToValueAtTime(E?1500:700,H.currentTime+.12),pe.gain.setValueAtTime(.08,H.currentTime),pe.gain.exponentialRampToValueAtTime(1e-4,H.currentTime+.15),ee.connect(pe).connect(H.destination),ee.start(),ee.stop(H.currentTime+.2)}let k={};for(let[E,H]of Object.entries(tu))fetch(H.src).then(ee=>ee.arrayBuffer()).then(ee=>{k[E]=ee}).catch(()=>{});function G(E,H){let ee=H==="radio",pe=E.createBiquadFilter();pe.type="highpass",pe.frequency.value=ee?480:320;let ge=E.createBiquadFilter();ge.type="lowpass",ge.frequency.value=ee?2700:3400;let ye=E.createBiquadFilter();ye.type="peaking",ye.frequency.value=ee?1400:1600,ye.gain.value=ee?7:5;let me=E.createWaveShaper(),Re=new Float32Array(1024),Ge=ee?3.6:2.2;for(let Oe=0;Oe<1024;Oe++){let ot=Oe/512-1;Re[Oe]=Math.tanh(ot*Ge)}me.curve=Re;let Ze=E.createGain();return Ze.gain.value=ee?.75:.9,pe.connect(ge).connect(ye).connect(me).connect(Ze).connect(E.destination),pe}function ue(E,H,ee){let pe=E.createBuffer(1,E.sampleRate*.28,E.sampleRate),ge=pe.getChannelData(0);for(let Oe=0;Oe<ge.length;Oe++)ge[Oe]=(Math.random()*2-1)*(ee?Math.min(1,Oe/300):1)*(1-Oe/ge.length);let ye=E.createBufferSource();ye.buffer=pe;let me=E.createBiquadFilter();me.type="bandpass",me.frequency.value=2400,me.Q.value=.5;let Re=E.createGain();Re.gain.value=.22,ye.connect(me).connect(Re).connect(E.destination),ye.start(H);let Ge=E.createOscillator(),Ze=E.createGain();Ge.type="square",Ge.frequency.value=ee?1750:1250,Ze.gain.setValueAtTime(.05,H+(ee?0:.18)),Ze.gain.setValueAtTime(0,H+(ee?.06:.27)),Ge.connect(Ze).connect(E.destination),Ge.start(H),Ge.stop(H+.3)}function ce(E,H,ee){let pe=E.createBuffer(1,Math.ceil(E.sampleRate*ee),E.sampleRate),ge=pe.getChannelData(0);for(let Ge=0;Ge<ge.length;Ge++)ge[Ge]=(Math.random()*2-1)*(.6+.4*Math.sin(Ge/900));let ye=E.createBufferSource();ye.buffer=pe;let me=E.createBiquadFilter();me.type="bandpass",me.frequency.value=3e3,me.Q.value=.4;let Re=E.createGain();return Re.gain.value=.035,ye.connect(me).connect(Re).connect(E.destination),ye.start(H),ye}function Q(E,H){if(H<=1)return[0];let ee=E.getChannelData(0),pe=E.sampleRate,ge=Math.floor(pe*.02),ye=[],me=0;for(let Oe=0;Oe<ee.length;Oe+=ge){let ot=0;for(let je=Oe;je<Math.min(ee.length,Oe+ge);je++)ot=Math.max(ot,Math.abs(ee[je]));ye.push(ot),me=Math.max(me,ot)}let Re=me*.06,Ge=[],Ze=-1;for(let Oe=0;Oe<ye.length;Oe++)ye[Oe]<Re?Ze<0&&(Ze=Oe):Ze>=0&&((Oe-Ze)*.02>.22&&Ze>0&&Ge.push({at:Oe*.02,len:(Oe-Ze)*.02}),Ze=-1);return Ge.length>=H-1?[0,...Ge.sort((Oe,ot)=>ot.len-Oe.len).slice(0,H-1).map(Oe=>Oe.at).sort((Oe,ot)=>Oe-ot)]:null}function de(E,H,ee){let pe=tu[E],ge=!1,ye=()=>{ge||(ge=!0,ee&&ee())},me=O(),Re=()=>{let Ge=0;pe.subs.forEach((Ze,Oe)=>{setTimeout(()=>H(Ze,Oe),Ge*1e3),Ge+=1.2+Ze.length*.055}),setTimeout(ye,Ge*1e3+400)};if(!me||!k[E]){Re();return}me.decodeAudioData(k[E].slice(0)).then(Ge=>{let Ze=pe.fx==="radio",Oe=me.currentTime+.05,ot=me.createBufferSource();ot.buffer=Ge,ot.connect(G(me,pe.fx)),ot.onended=()=>setTimeout(ye,Ze?350:500),ot.start(Oe),u.voice=ot;let je=pe.at||Q(Ge,pe.subs.length);if(!je){let Gn=pe.subs.reduce((Sn,Wi)=>Sn+Wi.length,0),at=0;je=pe.subs.map(Sn=>{let Wi=at/Gn*Ge.duration;return at+=Sn.length,Wi})}let qe=(Oe-me.currentTime)*1e3;pe.subs.forEach((Gn,at)=>{u.subTimers.push(setTimeout(()=>H(Gn,at),qe+je[at]*1e3))})}).catch(Re)}function Ie(){try{u.voice&&u.voice.stop()}catch{}try{u.hiss&&u.hiss.stop()}catch{}u.subTimers.forEach(clearTimeout),u.subTimers=[]}u.subTimers=[];let X=a("#quest-toast"),_e=a("#call"),Ce=a("#call-text"),De=a("#uv-tuto"),Pe=a("#uv-btn");function we(E,H){X.innerHTML=E,X.classList.add("on"),clearTimeout(we.t),H&&(we.t=setTimeout(()=>X.classList.remove("on"),H))}function ke(){X.classList.remove("on")}function $e(E,H){E.textContent="";let ee=0;clearInterval(E._t),E._t=setInterval(()=>{ee+=2,E.textContent=H.slice(0,ee),ee>=H.length&&clearInterval(E._t)},30)}let lt=a("#radio"),Ye=a("#radio-text"),fe=a("#board-btn"),U=a("#yt-link"),ve=a("#demo-btn"),xe=null;function Ve(E,H){ve.querySelector("span").textContent=E,xe=H,ve.hidden=!1,requestAnimationFrame(()=>ve.classList.add("on"))}function ze(){xe=null,ve.classList.remove("on"),setTimeout(()=>{xe||(ve.hidden=!0)},300)}function ht(){if(!xe)return;let E=xe;ze(),u.uvOn&&Ds(),E()}ve.addEventListener("click",ht);let rt=a("#contact-card");function Tt(){rt.hidden=!1,requestAnimationFrame(()=>rt.classList.add("on"))}function Ft(){rt.classList.remove("on"),setTimeout(()=>{rt.hidden=!0},450)}a("#cc-close").addEventListener("click",Ft);function dt(E){E==="screen"&&(u.stage==="auto"||u.stage==="demo")?(ze(),u.stage="follow4",u.followT=0,u.nudges=0,setTimeout(()=>zt("again",()=>{u.uvOn||we("Allume la lampe et retrouve la silhouette : elle attend d\u2019\xEAtre vue pour repartir.",8e3)}),700),h.onFourthPhase&&h.onFourthPhase()):E==="arcade"&&(u.stage==="game"||u.stage==="gamePlay")&&(ze(),u.stage="end",setTimeout(()=>zt("contact",Tt),700))}function Bt(E){E==="screen"&&u.stage==="auto"&&(u.stage="demo",ze()),E==="arcade"&&u.stage==="game"&&(u.stage="gamePlay",ze())}function hn(){U.classList.remove("on"),setTimeout(()=>{U.hidden=!0},400)}U.addEventListener("click",hn);let Vi=[];function zt(E,H){if(u.radioBusy){Vi.push([E,H]);return}u.radioBusy=!0,ke(),Ye.textContent="",lt.hidden=!1,requestAnimationFrame(()=>lt.classList.add("on")),de(E,ee=>$e(Ye,ee),()=>{if(u.radioBusy=!1,Vi.length){let[ee,pe]=Vi.shift();H&&H(),setTimeout(()=>zt(ee,pe),500);return}setTimeout(()=>{u.radioBusy||(lt.classList.remove("on"),setTimeout(()=>{u.radioBusy||(lt.hidden=!0)},400))},1600),H&&H()})}function Gi(){O(),u.stage="ringing",u.ringT=.8,we("<b>Le t\xE9l\xE9phone sonne\u2026</b> Clique dessus pour d\xE9crocher.",0)}function br(){let E=O();if(!E)return;let H=()=>{u.stage==="ringing"&&(u.ringT=.15)};E.resume?E.resume().then(H,()=>{}):H()}let wt={k:0,target:0};function Er(){return u.stage!=="ringing"?!1:(u.stage="call",u.ringing=!1,ke(),w(),wt.target=1,x(24),_e.hidden=!1,requestAnimationFrame(()=>_e.classList.add("on")),setTimeout(()=>{de("phone",E=>{u.stage==="call"&&$e(Ce,E)},Is)},700),!0)}function Is(){u.stage==="call"&&(u.stage="tuto",_e.classList.remove("on"),setTimeout(()=>{_e.hidden=!0},400),wt.target=0,setTimeout(()=>w(),650),setTimeout(()=>{De.hidden=!1,requestAnimationFrame(()=>De.classList.add("on")),Pe.hidden=!1},900))}function Ds(){return u.stage==="idle"||u.stage==="ringing"||u.stage==="call"?!1:(u.uvOn=!u.uvOn,z(u.uvOn),l==="parallel"&&c(u.uvOn),document.body.classList.toggle("uv",u.uvOn),Pe.setAttribute("aria-pressed",String(u.uvOn)),u.uvOn&&!u.everUV&&(u.everUV=!0,De.classList.remove("on"),setTimeout(()=>{De.hidden=!0},400),u.stage="follow",u.followT=0,u.nudges=0,we("Dans le faisceau appara\xEEt une <b>projection</b> : la personne dont on sonde la m\xE9moire. Elle ne te voit pas.",9e3),h.onLampFirst&&h.onLampFirst(),setTimeout(()=>zt("spawn"),900)),!0)}Pe.addEventListener("click",()=>Ds());function Sr(){u.stage==="board"&&(u.stage="boardTaken",u.phaseT=0,fe.classList.remove("on"),setTimeout(()=>{fe.hidden=!0},300),h.openBoard&&h.openBoard())}fe.addEventListener("click",Sr),a("#call-hang").addEventListener("click",()=>{Ie(),Is()});function qo(){u.stage==="boardTaken"&&(u.stage="browse",u.phaseT=0,u.moved=0,setTimeout(()=>zt("design"),600))}let R=new P;function q(E,H){if(u.t+=E,u.lastPos&&(u.moved=(u.moved||0)+Math.min(1,Math.hypot(H.x-u.lastPos.x,H.z-u.lastPos.z))),u.lastPos={x:H.x,z:H.z},u.stage==="browse"&&(u.phaseT+=E,(h.nearDesignEnd&&h.nearDesignEnd(H)||u.phaseT>xx&&u.moved>nu||u.phaseT>iu)&&!u.radioBusy&&(u.stage="follow2",u.followT=0,u.nudges=0,zt("moving",()=>{u.uvOn||we("Allume la lampe et retrouve la silhouette : elle attend d\u2019\xEAtre vue pour repartir.",8e3)}),h.onSecondPhase&&h.onSecondPhase())),u.stage==="recul"&&!u.radioBusy&&(u.phaseT+=E,(u.phaseT>gx&&u.moved>nu||u.phaseT>iu)&&(u.stage="follow3",hn(),u.followT=0,u.nudges=0,zt("moving",()=>{u.uvOn||we("Allume la lampe et retrouve la silhouette : elle attend d\u2019\xEAtre vue pour repartir.",8e3)}),h.onThirdPhase&&h.onThirdPhase())),u.stage==="follow4"&&h.ghost){u.followT+=E;let me=h.ghost();me.arrived&&Math.hypot(H.x-me.pos.x,H.z-me.pos.z)<3.3&&!u.radioBusy?(u.stage="game",zt("game",()=>{u.stage==="game"&&Ve("Jouer \xE0 la borne",()=>h.openGame&&h.openGame())})):u.followT>Cl&&!u.radioBusy&&u.nudges<3&&(u.nudges++,u.followT=0,zt("follow"))}if(u.stage==="follow3"&&h.ghost){u.followT+=E;let me=h.ghost();me.arrived&&Math.hypot(H.x-me.pos.x,H.z-me.pos.z)<3.3&&!u.radioBusy?(u.stage="auto",zt("auto",()=>{u.stage==="auto"&&Ve("Tester le site",()=>h.openDemo&&h.openDemo())})):u.followT>Cl&&!u.radioBusy&&u.nudges<3&&(u.nudges++,u.followT=0,zt("follow"))}if((u.stage==="follow"||u.stage==="follow2")&&h.ghost){u.followT+=E;let me=h.ghost(),Re=me.arrived&&Math.hypot(H.x-me.pos.x,H.z-me.pos.z)<3.3;Re&&!u.radioBusy&&u.stage==="follow"?(u.stage="board",zt("hsc",()=>{fe.hidden=!1,requestAnimationFrame(()=>fe.classList.add("on"))})):Re&&!u.radioBusy?(u.stage="recul",zt("recul",()=>{U.hidden=!1,requestAnimationFrame(()=>U.classList.add("on"))}),zt("ia",()=>{u.phaseT=0,u.moved=0})):u.followT>Cl&&!u.radioBusy&&u.nudges<3&&(u.nudges++,u.followT=0,zt("follow"))}Fe.uTime.value=u.t;let ee=Math.hypot(H.x,H.z)<9.5;u.stage==="ringing"&&ee&&(u.ringT-=E,u.ringT<=0&&(u.ringT=4.6,u.burstEnd=u.t+1.6,y()));let pe=u.stage==="ringing"&&u.burstEnd&&u.t<u.burstEnd;pe&&!o?(M.rotation.z=Math.sin(u.t*52)*.05,M.rotation.y=Math.sin(u.t*31)*.03,M.position.y=Bi+Math.abs(Math.sin(u.t*26))*.012,$.position.y=le.y+Math.abs(Math.sin(u.t*38))*.012,$.rotation.z=Math.sin(u.t*47)*.06):(M.rotation.z*=.8,M.rotation.y*=.8,M.position.y+=(Bi-M.position.y)*.3),wt.k+=(wt.target-wt.k)*Math.min(1,E*(o?20:4)),pe||($.position.set(le.x,le.y+wt.k*.22,le.z+wt.k*.12),$.rotation.set(wt.k*.9,0,wt.k*.35)),(pe||Math.abs(wt.k-wt.target)>.002||wt.moving)&&(Ae(),wt.moving=Math.abs(wt.k-wt.target)>.002),u.uvK+=((u.uvOn?1:0)-u.uvK)*Math.min(1,E*8);let ge=u.uvK;Fe.uOn.value=l==="uv"?ge:0,e.getWorldPosition(Fe.uCam.value),e.getWorldDirection(Fe.uDir.value),re.intensity=l==="uv"?60*ge:0,re.position.copy(Fe.uCam.value),re.target.position.copy(Fe.uCam.value).addScaledVector(Fe.uDir.value,5),re.target.updateMatrixWorld();let ye=l==="uv"?1:.6;if(s.intensity=Z*(1-.85*ye*ge),r.intensity=b*(1-.9*ye*ge),l==="uv"&&ge>.8&&!u.foundMark){He.getWorldPosition(D);let me=D.clone().sub(Fe.uCam.value);me.clone().normalize().dot(Fe.uDir.value)>Math.cos(be*.9)&&me.length()<4&&(u.foundMark=!0,we("<b>Une marque est apparue sur le t\xE9l\xE9phone.</b> Un \xAB 1 \xBB entour\xE9, et une fl\xE8che\u2026 La suite arrive bient\xF4t.",8e3))}}function j(E,H){return Math.hypot(E-fn.x,H-fn.z)<.62}function te(E){return E==="KeyF"?Ds():E==="KeyE"&&u.stage==="board"&&!fe.hidden?(Sr(),!0):E==="KeyE"&&xe&&!ve.hidden?(ht(),!0):!1}return{meshes:d,start:Gi,unlock:br,answer:Er,update:q,blocked:j,onKey:te,boardClosed:qo,playClosed:dt,playOpened:Bt,get ducking(){return!!u.radioBusy},get stage(){return u.stage},get uvOn(){return u.uvOn},_state:u,PHONE_POS:fn}}var Pl=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
vec2 planar(vec3 p, vec3 n){ vec3 a = abs(n); return a.y > .6 ? p.xz : (a.x > a.z ? p.zy : p.xy); }
float strokes(vec2 p, vec2 dir, float freq, float w){
  float d = dot(p, dir) * freq + vn(p * freq * .16) * .9;
  float along = dot(p, vec2(-dir.y, dir.x)) * freq * .22;
  float id = floor(d);
  float gap = step(.2, fract(along + h21(vec2(id, 3.)) * 7.));
  float aa = fwidth(d);
  float l = 1. - smoothstep(w - aa, w + aa, abs(fract(d) - .5));
  return l * gap * (1. - smoothstep(.35, .9, aa));
}
// obscurit\xE9 douce dans les angles du b\xE2timent
float roomAO(vec3 p, vec3 n){
  float r = length(p.xz);
  if (abs(n.y) > .6) { float d = max(10. - r, 3.2 - min(abs(p.x), abs(p.z))); return smoothstep(-.25, 1.15, d); }
  float H = r > 9.9 ? 5. : 6.5;
  return smoothstep(-.5, 1.1, p.y) * smoothstep(-.35, 1., H - p.y);
}
`;function pr(i,{freq:e=13,room:t=!1,vary:n=1,hatch:s=1}={}){return i.userData.toon||(i.userData.toon={freq:e,room:t,hatch:s},i.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTP; varying vec3 vTN;`).replace("#include <project_vertex>",`#include <project_vertex>
vTP = (modelMatrix * vec4(transformed, 1.)).xyz; vTN = normalize(mat3(modelMatrix) * objectNormal);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTP; varying vec3 vTN;
`+Pl).replace("#include <map_fragment>",`#include <map_fragment>
      vec2 tp = planar(vTP, vTN);
      ${n?`{ float a = vn(tp * .33 + 7.), b = vn(tp * 1.9 + 3.);
        diffuseColor.rgb *= mix(vec3(.80,.78,.88), vec3(1.14,1.09,1.0), a * .72 + b * .28);
        ${t?"float gr = (1. - smoothstep(0., .55 + b * .9, vTP.y)) * step(abs(vTN.y), .6); diffuseColor.rgb *= mix(vec3(1.), vec3(.66,.56,.55), gr * .75);":""} }`:""}`).replace("#include <opaque_fragment>",`
      { vec3 L = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) / max(diffuseColor.rgb, vec3(.004));
        ${t?"L *= mix(.34, 1., roomAO(vTP, vTN));":""}
        float l = max(dot(L, vec3(.35,.45,.2)), .001);
        float q = l * 4.; float st = (floor(q) + smoothstep(.36, .64, fract(q))) / 4.;
        float lq = min(mix(l, st, .75), 1.25);
        vec3 lit = mix(vec3(lq), L * (lq / l), .8);
        lit = mix(vec3(.30,.23,.40), vec3(1.), smoothstep(0., .62, lq)) * max(lit, vec3(.3));
        outgoingLight = diffuseColor.rgb * lit + reflectedLight.directSpecularSAFE + totalEmissiveRadiance;
        float dark = 1. - smoothstep(.16, .6, l);
        float hh = strokes(tp, vec2(.72, .69), ${e.toFixed(2)}, .06 + dark * .15) * smoothstep(.12, .45, dark);
        hh = max(hh, strokes(tp, vec2(-.6, .8), ${e.toFixed(2)}, .04 + dark * .12) * smoothstep(.6, .95, dark));
        outgoingLight = mix(outgoingLight, vec3(.012,.008,.012), hh * ${(.78*s).toFixed(2)});
      }
      #include <opaque_fragment>`.replace("reflectedLight.directSpecularSAFE",i.isMeshPhongMaterial?"step(.3, dot(reflectedLight.directSpecular, vec3(.33))) * vec3(.55,.5,.45)":"vec3(0.)"))},i.customProgramCacheKey=()=>`toon${e}|${t}|${n}|${s}`),i}var _x=.32,vx=3.4;function ru({scene:i,camera:e,renderer:t,reduceMotion:n}){let s={on:!1,k:0,t:0},r=new Me;t.getDrawingBufferSize(r);function a(){let Z=new vs(r.x,r.y);return Z.type=On,new _n(r.x,r.y,{depthTexture:Z,depthBuffer:!0,minFilter:Rt,magFilter:Rt})}let o=a(),l=a(),c=`varying vec3 vN; varying vec2 vUv; varying vec3 vTP; varying vec3 vTN; uniform mat3 uvT;
    void main(){ vN = normalize(normalMatrix * normal); vUv = (uvT * vec3(uv, 1.)).xy; vec4 w = modelMatrix * vec4(position,1.); vTP = w.xyz; vTN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,h=`varying vec3 vN; varying vec2 vUv; varying vec3 vTP; varying vec3 vTN; uniform sampler2D map; uniform vec3 col; uniform float hasMap; uniform float room; uniform float gain; uniform float cutA; uniform float freq;
    ${Pl}
    void main(){
      vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n;
      vec4 t = hasMap > .5 ? texture2D(map, vUv) : vec4(1.);
      if (t.a < cutA) discard;
      vec3 c = pow(max(t.rgb * col, 0.), vec3(.4545));
      float v = dot(c, vec3(.32,.5,.18)) * gain;
      if (freq > 0.) { // surfaces dessin\xE9es : les ombres deviennent des hachures
        vec2 p = planar(vTP, vTN);
        float sh = .5 + .5 * dot(normalize(vTN) * (gl_FrontFacing ? 1. : -1.), normalize(vec3(-.45,.75,.35)));
        float dark = (1. - smoothstep(.25, .75, sh)) * .55;
        if (room > .5) dark = max(dark * .5, (1. - roomAO(vTP, vTN)) * 1.25);
        dark = clamp(dark + (vn(p * .8) - .5) * .5, 0., 1.);
        float h = strokes(p, vec2(.72,.69), freq, .05 + dark * .15) * smoothstep(.22, .5, dark);
        h = max(h, strokes(p, vec2(-.6,.8), freq, .04 + dark * .12) * smoothstep(.62, .95, dark));
        v *= 1. - h * .9;
      }
      gl_FragColor = vec4(n.xy * .5 + .5, clamp(v, 0., 1.), 1.);
    }`,d=new Map,f=new Qe;function u(Z){let b=d.get(Z);if(!b){let O=Z.userData.toon;b=new Kt({vertexShader:c,fragmentShader:h,side:Z.side,polygonOffset:Z.polygonOffset,polygonOffsetFactor:Z.polygonOffsetFactor,uniforms:{map:{value:null},col:{value:Z.color||new We(1,1,1)},hasMap:{value:0},uvT:{value:f},room:{value:O&&O.room?1:0},gain:{value:O?1.18:Z.map?.76:1},cutA:{value:Z.transparent||Z.alphaTest?.4:0},freq:{value:O?O.freq:0}}}),d.set(Z,b)}let F=Z.map||null;return b.uniforms.map.value=F,b.uniforms.hasMap.value=F?1:0,F&&(F.matrixAutoUpdate&&F.updateMatrix(),b.uniforms.uvT.value=F.matrix),b}let g=Z=>new Kt({vertexShader:"varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 vN; void main(){ gl_FragColor = vec4(normalize(vN).xy * .5 + .5, 1., ${Z}); }`,side:Gt}),_=g("0."),p=g(".5"),m=new _s(-1,1,1,-1,0,1),M=new mi,v=new _n(r.x,r.y,{depthBuffer:!1,minFilter:Ht,magFilter:Ht}),A=new Kt({uniforms:{tW:{value:o.texture},dW:{value:o.depthTexture},tN:{value:l.texture},tD:{value:l.depthTexture},texel:{value:new Me(1/r.x,1/r.y)},near:{value:e.near},far:{value:e.far},k:{value:0},lens:{value:.27},time:{value:0},tE:{value:v.texture},aspect:{value:r.x/r.y},px:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
      uniform sampler2D tW; uniform sampler2D dW; uniform sampler2D tN; uniform sampler2D tD; uniform vec2 texel; uniform float near; uniform float far;
      uniform float k; uniform float time; uniform float aspect; uniform float px; uniform float lens;
      varying vec2 vUv;
      uniform sampler2D tE;
      float lin(float d){ float z = d * 2. - 1.; return (2. * near * far) / (far + near - z * (far - near)); }
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      vec2 soft(vec2 uv){ vec2 t = texel * .75; return (texture2D(tE, uv).rg * 2. + texture2D(tE, uv + vec2(t.x, t.y * .4)).rg + texture2D(tE, uv + vec2(-t.x, -t.y * .4)).rg + texture2D(tE, uv + vec2(-t.x * .4, t.y)).rg + texture2D(tE, uv + vec2(t.x * .4, -t.y)).rg) / 6.; }
      void main(){
        vec2 p = (vUv - .5) * vec2(aspect, 1.);
        float r = length(p), R = lens * k, aa = texel.y * 1.5;
        float m = 1. - smoothstep(R - aa, R + aa, r);
        // --- notre monde : contour d'encre, plus gras de pr\xE8s, trembl\xE9
        float zw = lin(texture2D(dW, vUv).r);
        vec2 E = soft(vUv);
        float ew = E.r * (1. - smoothstep(20., 62., zw) * .75);
        vec3 col = vec3(.075, .05, .06); float alpha = ew * .94;
        float vig = smoothstep(.55, 1.05, r); alpha = max(alpha, vig * .34);
        float rim = (1. - smoothstep(0., aa * 2.5, abs(r - R))) * step(.001, k);
        if (m > 0.) {
          // --- l'autre monde : la m\xEAme mati\xE8re, r\xE9duite \xE0 l'encre sur papier
          vec4 c = texture2D(tN, vUv);
          float z0 = lin(texture2D(tD, vUv).r);
          float e = E.g;
          float ghostEdge = 0., halo = 0.;
          for (int j = 0; j < 12; j++) {
            float an = float(j) * 0.5236; vec2 o = vec2(cos(an), sin(an)) * texel * px;
            ghostEdge = max(ghostEdge, step(.7, c.a) * (1. - step(.7, texture2D(tN, vUv + o * 1.5).a)));
            halo += 1. - step(.2, abs(texture2D(tN, vUv + o * 6.).a - .5));
            halo += .5 * (1. - step(.2, abs(texture2D(tN, vUv + o * 13.).a - .5)));
          }
          float grain = (hash(floor(vUv / texel / 2.) + floor(time * 12.)) - .5) * .035;
          float far01 = smoothstep(12., 46., z0);
          vec3 paper = mix(vec3(.965, .955, .93), vec3(.87, .86, .84), far01) + grain;
          vec3 ink = vec3(.06, .055, .06);
          float v = c.b;
          vec3 pg = mix(paper * .74, paper * .9, smoothstep(.40, .46, v)); pg = mix(pg, paper, smoothstep(.60, .68, v));
          pg = mix(ink, pg, mix(smoothstep(.20, .36, v), 1., far01 * .45));
          pg = mix(pg, ink, e * (1. - far01 * .5));
          float isEye = 1. - step(.2, abs(c.a - .5)), isGhost = step(c.a, .2);
          float flick = .96 + (hash(floor(vUv / texel / 2.) + floor(time * 14.)) - .5) * .08;
          pg = mix(pg, ink, max(isGhost * flick, ghostEdge));
          // la silhouette se d\xE9tache du d\xE9cor dessin\xE9 par un liser\xE9 de papier nu
          halo = clamp(halo / 10., 0., 1.) * (1. - isEye);
          pg = mix(pg, vec3(.85, .9, 1.), halo * .75);
          pg = mix(pg, vec3(1., 1., .97), isEye);
          col = mix(col, pg, m); alpha = max(alpha, m);
        }
        col = mix(col, vec3(1., .80, .36), rim * .95);
        gl_FragColor = vec4(col, max(alpha, rim * .95));
      }`}),N=new Kt({uniforms:A.uniforms,depthTest:!1,depthWrite:!1,vertexShader:A.vertexShader,fragmentShader:`
      uniform sampler2D tW; uniform sampler2D dW; uniform sampler2D tN; uniform sampler2D tD; uniform vec2 texel; uniform float near; uniform float far; uniform float px; uniform float k; varying vec2 vUv;
      float lin(float d){ float z = d * 2. - 1.; return (2. * near * far) / (far + near - z * (far - near)); }
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      vec3 dec(vec4 c){ vec2 n = c.rg * 2. - 1.; return vec3(n, sqrt(max(0., 1. - dot(n, n)))); }
      // ar\xEAtes : la profondeur brute est lin\xE9aire \xE0 l'\xE9cran sur un plan, son laplacien ne r\xE9agit donc qu'aux vrais bords
      float edges(sampler2D t, sampler2D dt, vec2 uv, float w){
        vec4 c0 = texture2D(t, uv); vec3 n0 = dec(c0); float d0 = texture2D(dt, uv).r; float z0 = lin(d0); float e = 0.;
        for (int i = 0; i < 4; i++) {
          vec2 o = (i == 0 ? vec2(1,0) : i == 1 ? vec2(0,1) : i == 2 ? vec2(.7,.7) : vec2(.7,-.7)) * texel * w;
          float a = texture2D(dt, uv + o).r, b = texture2D(dt, uv - o).r;
          e = max(e, smoothstep(.012, .03, abs(a + b - 2. * d0) * z0 / near));
          e = max(e, smoothstep(.10, .32, 1. - dot(dec(texture2D(t, uv + o)), dec(texture2D(t, uv - o)))));
        }
        return e;
      }
      void main(){
        float zw = lin(texture2D(dW, vUv).r);
        vec2 wq = vUv / texel / (26. * px); float wob = .7 + .6 * (sin(wq.x * 1.7 + wq.y * 2.3) * sin(wq.y * 1.1 - wq.x * .7) * .5 + .5);
        float wide = px * mix(1.9, .7, smoothstep(2., 26., zw)) * wob;
        float e = edges(tW, dW, vUv, wide), g = 0.;
        if (k > 0.) g = edges(tN, tD, vUv, px * mix(1.7, .8, smoothstep(2., 24., lin(texture2D(tD, vUv).r))));
        gl_FragColor = vec4(e, g, 0., 1.);
      }`}),L=new mi;L.add(new Le(new ut(2,2),N)),M.add(new Le(new ut(2,2),A));function C(){if(t.getDrawingBufferSize(r),o.width!==r.x||o.height!==r.y){for(let Z of[o,l])Z.setSize(r.x,r.y),Z.depthTexture.image.width=r.x,Z.depthTexture.image.height=r.y,Z.depthTexture.needsUpdate=!0;v.setSize(r.x,r.y),A.uniforms.texel.value.set(1/r.x,1/r.y),A.uniforms.aspect.value=r.x/r.y}A.uniforms.px.value=Math.max(1,t.getPixelRatio())}let B=new ct;B.visible=!1,i.add(B);let S=new et({color:0}),T=(Z,b,F,O,y=B)=>{let x=new Le(Z,S);return x.position.set(b,F,O),x.userData.ghost=!0,y.add(x),x},W=new ct;W.position.y=.95,B.add(W);let ne=new ct;ne.position.set(-.1,0,0),W.add(ne);let J=new ct;J.position.set(.1,0,0),W.add(J),T(new gi(.07,.72,4,10),0,-.44,0,ne),T(new gi(.07,.72,4,10),0,-.44,0,J),T(new pt(.11,.06,.24),0,-.9,.05,ne),T(new pt(.11,.06,.24),0,-.9,.05,J);let I=new ct;I.position.y=.95,B.add(I),T(new bt(.21,.3,.9,16),0,.1,0,I),T(new gi(.17,.3,4,12),0,.42,0,I),T(new bt(.2,.17,.1,16),0,.6,0,I);let V=new ct;V.position.set(-.24,.53,0),I.add(V);let Y=new ct;Y.position.set(.24,.53,0),I.add(Y),T(new gi(.055,.56,4,10),0,-.32,0,V);let se=T(new gi(.055,.56,4,10),0,-.32,0,Y);T(new Ln(.055,10,8),0,-.64,0,V);let oe=T(new Ln(.055,10,8),0,-.64,0,Y),$=new ct;$.position.set(0,.72,0),I.add($),T(new Ln(.115,16,12),0,0,0,$),T(new bt(.2,.2,.015,24),0,.08,0,$),T(new bt(.115,.125,.13,20),0,.15,0,$);for(let Z of[-1,1]){let b=T(new Ln(.03,16,12),Z*.045,.005,.1,$);b.scale.set(.75,1.15,.5),b.userData.eye=!0}let le=new P(0,0,2.85),he=[{t:"gone",d:1e9}],K={i:0,t:0,yaw:0,walkT:0,reach:0,lookYaw:0,lookPitch:0};function ie(){return he[K.i]}function ae(){K.i=(K.i+1)%he.length,K.t=0}let Ee=new P;function Ue(Z){let b=ie();K.t+=Z;let F=!1,O=0,y=0,x=0;if(b.t==="place")B.position.set(b.x,0,b.z),ae();else if(b.t==="walk"){Ee.set(b.x-B.position.x,0,b.z-B.position.z);let z=Ee.length();if(z<.05)ae();else{F=!0;let k=Math.atan2(Ee.x,Ee.z);K.yaw+=Math.atan2(Math.sin(k-K.yaw),Math.cos(k-K.yaw))*Math.min(1,Z*9),B.position.addScaledVector(Ee.normalize(),Math.min(z,vx*Z))}}else if(b.t==="face"){let z=Math.atan2(b.x-B.position.x,b.z-B.position.z);K.yaw+=Math.atan2(Math.sin(z-K.yaw),Math.cos(z-K.yaw))*Math.min(1,Z*6),K.t>b.d&&ae()}else if(b.t==="reach")O=Math.min(1,K.t/b.d),x=.35,K.t>b.d&&ae();else if(b.t==="through")O=1+Math.sin(Math.min(1,K.t/b.d)*Math.PI)*.5,x=.4,K.t>b.d&&ae();else if(b.t==="stare")O=.55,x=.15,y=-.5,K.t>b.d&&ae();else if(b.t==="look"){let z=K.t/b.d;y=Math.sin(z*Math.PI*2)*.9,x=-.05,K.t>b.d&&ae()}else if(b.t==="wait")K.t>b.d&&ae();else if(b.t==="gone")B.position.set(99,0,99),K.t>b.d&&ae();else if(b.t==="waitSeen"){let z=Math.atan2(b.x-B.position.x,b.z-B.position.z);K.yaw+=Math.atan2(Math.sin(z-K.yaw),Math.cos(z-K.yaw))*Math.min(1,Z*4),y=Math.sin(K.t*.45)*.25,He&&He()?(K.seenT=(K.seenT||0)+Z,K.seenT>.5&&(K.seenT=0,ae())):K.seenT=0}else if(b.t==="idle"){let z=Math.atan2(b.x-B.position.x,b.z-B.position.z);K.yaw+=Math.atan2(Math.sin(z-K.yaw),Math.cos(z-K.yaw))*Math.min(1,Z*4),y=Math.sin(K.t*.45)*.25+(Math.sin(K.t*.13)>.8?.7:0),x=.05+Math.sin(K.t*.3)*.05,K.arrived=!0}K.reach+=(O-K.reach)*Math.min(1,Z*4),K.lookYaw+=(y-K.lookYaw)*Math.min(1,Z*3),K.lookPitch+=(x-K.lookPitch)*Math.min(1,Z*3),B.rotation.y=K.yaw,F&&!n?K.walkT+=Z*11:K.walkT*=.9;let w=Math.sin(K.walkT)*(F?.45:0);ne.rotation.x=w,J.rotation.x=-w,V.rotation.x=-w*.7,Y.rotation.x=-(K.reach*1.25)+w*.7,Y.rotation.z=K.reach*.15,I.position.y=.95+(F?Math.abs(Math.cos(K.walkT))*.03:Math.sin(s.t*1.6)*.006),I.rotation.x=K.reach*.18,$.rotation.y=K.lookYaw,$.rotation.x=K.lookPitch}let Ae=[];function Fe(){C(),Ae.length=0,i.traverse(O=>{if(!O.isMesh)return;let y=O.material,x=!O.userData.ghost&&!Array.isArray(y)&&(y.blending===Bn||y.depthWrite===!1);Ae.push(O,O.material,O.visible),x?O.visible=!1:O.material=O.userData.eye?p:O.userData.ghost?_:Array.isArray(y)?y.map(u):u(y)});let Z=i.background,b=i.fog;i.background=null,i.fog=null,t.setClearColor(8421631,1);let F=O=>{t.setRenderTarget(O),t.clear(),t.render(i,e)};B.visible=!1,F(o),s.k>0&&(B.visible=!0,F(l)),t.setRenderTarget(null),t.setClearColor(0,1),i.background=Z,i.fog=b;for(let O=0;O<Ae.length;O+=3)Ae[O].material=Ae[O+1],Ae[O].visible=Ae[O+2];B.visible=!1,A.uniforms.k.value=s.k,A.uniforms.lens.value=.5*Math.tan(_x)/Math.tan(e.fov*Math.PI/360),A.uniforms.time.value=s.t,A.uniforms.near.value=e.near,A.uniforms.far.value=e.far,t.setRenderTarget(v),t.render(L,m),t.setRenderTarget(null),t.render(M,m)}function Xe(Z){s.t+=Z;let b=s.on?1:0,F=n?20:7;b>s.k?s.k=Math.min(1,s.k+Z*F):b<s.k&&(s.k=Math.max(0,s.k-Z*F*1.4)),Ue(Z)}function Ne(Z=!s.on){return s.on=Z,s.on}let He=null;function D(Z){He=Z}function be(Z,b){B.position.set(Z.x,0,Z.z),K.yaw=Math.atan2(b.x-Z.x,b.z-Z.z)}function re(Z,b,F=[]){let O=B.position;Math.hypot(O.x,O.z)>30&&O.set(-9.5,0,0);let y=[],x=3.4,w=Math.atan2(O.z,O.x),z=Math.atan2(Z.z,Z.x);(Math.hypot(O.x,O.z)>x+.5||Math.hypot(O.x,O.z)<x-.5)&&y.push({t:"walk",x:Math.cos(w)*x,z:Math.sin(w)*x});let k=Math.atan2(Math.sin(z-w),Math.cos(z-w)),G=Math.ceil(Math.abs(k)/.4);for(let ue=1;ue<=G;ue++){let ce=w+k*ue/G;y.push({t:"walk",x:Math.cos(ce)*x,z:Math.sin(ce)*x})}y.push({t:"walk",x:Math.cos(z)*9.6,z:Math.sin(z)*9.6}),y.push({t:"walk",x:Z.x,z:Z.z}),y.push({t:"idle",x:b.x,z:b.z}),K.look=b.clone(),he=[...F,...y],K.i=0,K.t=0,K.arrived=!1}return{update:Xe,renderLineArt:Fe,toggle:Ne,goTo:re,spawn:be,setSeenCheck:D,ghost:B,get lookAt(){return K.look},get arrived(){return!!K.arrived},chest(){return B.localToWorld(new P(0,1.3,.35))},get k(){return s.k},get on(){return s.on}}}function au(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new qt,c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.morphAttributes[u])}if(e){let u;if(t)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(t){let h=0,d=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=ou(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][f]);let g=ou(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ou(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new on(a,t,n);return s!==void 0&&(l.gpuType=s),l}var st="#17120f";function vt(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ll=i=>Math.max(0,Math.min(255,i|0));function yx(i){let e=parseInt(i.slice(1),16);return[e>>16,e>>8&255,e&255]}function Lt(i,e,t=0){let[n,s,r]=yx(i);return`rgb(${Ll(n*e+t)},${Ll(s*e+t*.3)},${Ll(r*e-t)})`}function ws(i,e,t,n,s=st,r=!0){i.strokeStyle=s,i.lineCap="round",i.lineJoin="round";let a=e.length-1;for(let o=0;o<a;o++){let l=(o+.5)/a;i.lineWidth=Math.max(.6,t*(r?.35+.65*Math.sin(Math.PI*l):1)*(.7+n()*.6)),i.beginPath(),i.moveTo(e[o][0],e[o][1]),i.lineTo(e[o+1][0],e[o+1][1]),i.stroke()}}function gt(i,e,t,n,s,r,a,o,l=1.5,c=!0){let h=Math.hypot(n-e,s-t),d=Math.max(2,Math.ceil(h/26)),f=-(s-t)/(h||1),u=(n-e)/(h||1),g=[];for(let _=0;_<=d;_++){let p=_/d,m=_&&_<d?(a()-.5)*2*l:0;g.push([e+(n-e)*p+f*m,t+(s-t)*p+u*m])}ws(i,g,r,a,o,c)}function Mn(i,e,t,n,s,r,a,o,l="rgba(23,18,15,.75)"){for(let c=0;c<(n+s)/r;c++){if(o()<.12)continue;let h=c*r+(o()-.5)*r*.5,d=e+h,f=t,u=e+h-s,g=t+s;d>e+n&&(f+=d-e-n,d=e+n),u<e&&(g-=e-u,u=e),g>f&&gt(i,d,f,d+(u-d)*(.7+o()*.3),f+(g-f)*(.7+o()*.3),a,o,l,.7)}}function Il(i,e,t,n,s=150,r=.16,a=2.2,o=null){i.fillStyle=t,i.fillRect(0,0,e,e);for(let l=0;l<s;l++){let c=n()*e,h=n()*e,d=e*(.02+n()*n()*.13),f=1+(n()-.5)*2*r,u=(n()-.5)*26,g=o==null?n()*3.14:o+(n()-.5)*.3;i.fillStyle=Lt(t,f,u),i.globalAlpha=.18+n()*.3;for(let _ of[0,c<e/2?e:-e])for(let p of[0,h<e/2?e:-e])c+_<-d*3||c+_>e+d*3||h+p<-d*3||h+p>e+d*3||(i.beginPath(),i.ellipse(c+_,h+p,d*a,d,g,0,6.3),i.fill())}i.globalAlpha=1}function xi(i,e,t,n,s,r,a,o=0){let l=[[e,t]],c=e,h=t,d=Math.ceil(s/14);for(let f=0;f<d;f++)n+=(a()-.5)*1.1,c+=Math.cos(n)*14,h+=Math.sin(n)*14,l.push([c,h]),o<2&&a()<.13&&xi(i,c,h,n+(a()<.5?.9:-.9),s*.4,r*.6,a,o+1);ws(i,l.map(([f,u])=>[f+2.4,u+2.6]),r*.8,a,"rgba(255,246,224,.4)"),l.reverse(),ws(i,l.slice().reverse(),r,a)}function As(i,e,t,n,s,r=12,a=.35){i.beginPath();let o=[];for(let l=0;l<r;l++){let c=l/r*6.283,h=n*(1-a+s()*a*1.6);o.push([e+Math.cos(c)*h*1.25,t+Math.sin(c)*h])}return o.forEach(([l,c],h)=>h?i.lineTo(l,c):i.moveTo(l,c)),i.closePath(),o}function zn(i,e,t=i){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new ys(n);return r.colorSpace=mt,r.wrapS=r.wrapT=qs,r}function Dl(i,e,t,n,s=0,r=e){let a=Math.round(t.rows*r/e),o=t.cols,l=r/a,c=e/o,h=e*.006;i.fillStyle=t.mortar,i.fillRect(0,s,e,r);for(let d=0;d<60;d++)i.fillStyle=Lt(t.mortar,.75+n()*.4),i.globalAlpha=.4,i.fillRect(n()*e,s+n()*r,20+n()*60,3+n()*6);i.globalAlpha=1;for(let d=0;d<a;d++)for(let f=-1;f<=o;f++){let u=(f%o+o)%o,g=vt(t.seed*991+d*57+u*13),_=(f+(d%2?.5:0))*c+h,p=s+d*l+h,m=c-2*h,M=l-2*h,v=g()<.16&&t.alt?t.alt:t.base,A=.82+g()*.34,N=()=>(g()-.5)*h*1.5,L=[[_+N(),p+N()],[_+m+N(),p+N()],[_+m+N(),p+M+N()],[_+N(),p+M+N()]];i.fillStyle=Lt(v,A,(g()-.5)*22),i.beginPath(),L.forEach(([B,S],T)=>T?i.lineTo(B,S):i.moveTo(B,S)),i.closePath(),i.fill(),i.save(),i.clip();for(let B=0;B<4;B++)i.fillStyle=Lt(v,A*(.8+g()*.45),(g()-.5)*20),i.globalAlpha=.4,i.beginPath(),i.ellipse(_+g()*m,p+g()*M,m*.3,M*.22,(g()-.5)*.5,0,6.3),i.fill();i.globalAlpha=1,i.fillStyle="rgba(255,240,215,.3)",i.fillRect(_,p,m,M*.09),i.fillStyle="rgba(30,14,34,.28)",i.fillRect(_,p+M*.8,m,M*.2),g()<.4&&Mn(i,_+m*(.55+g()*.2),p+M*.35,m*.4,M*.65,e*.009,e*.0018,g),i.restore();let C=e*.0036;for(let B=0;B<4;B++){if(g()<.14)continue;let S=L[B],T=L[(B+1)%4];gt(i,S[0],S[1],T[0],T[1],C*(B===2||B===1?1.5:.8),g,st,1.4)}if(g()<.18){let B=_+g()*m,S=g()<.5?p:p+M;As(i,B,S,M*.18,g,7),i.fillStyle=Lt(t.mortar,.7),i.fill(),i.lineWidth=C*.7,i.strokeStyle=st,i.stroke()}}}var Io=(i,e)=>zn(i,t=>Dl(t,i,e,vt(e.seed))),Ul=(i,e)=>zn(i,t=>{let n=vt(e.seed);Il(t,i,e.base,n,210,.17,2.6);for(let s=0;s<26;s++){let r=n()*i,a=n()*i,o=n()*.8-.4,l=40+n()*150;gt(t,r,a,r+Math.cos(o)*l,a+Math.sin(o)*l,i*.004,n,`rgba(255,248,230,${.12+n()*.16})`,3)}for(let s=0;s<(e.holes??2);s++){let r=i*(.2+.6*n()),a=i*(.2+.55*n()),o=i*(.07+n()*.07),l=As(t,r,a,o,n,16,.4);t.save(),t.clip(),Dl(t,i,{seed:e.seed+7,rows:15,cols:6,base:e.under||"#b0593c",mortar:"#8d7a68"},n),t.strokeStyle="rgba(23,18,15,.45)",t.lineWidth=i*.022,t.stroke(),t.restore(),ws(t,[...l,l[0]],i*.0062,n,st,!1),ws(t,[...l,l[0]].slice(6,14).map(([c,h])=>[c+5,h+7]),i*.006,n,"rgba(255,246,224,.55)"),xi(t,l[2][0],l[2][1],.8,i*.16,i*.004,n),xi(t,l[10][0],l[10][1],3.9,i*.2,i*.004,n)}for(let s=0;s<(e.cracks??4);s++)xi(t,i*(.15+n()*.7),i*(.15+n()*.5),n()*6.3,i*(.1+n()*.18),i*.0036,n);for(let s=0;s<9;s++){let r=n()*i,a=n()*i*.6,o=i*(.06+n()*.2),l=t.createLinearGradient(0,a,0,a+o);l.addColorStop(0,"rgba(50,30,40,.22)"),l.addColorStop(1,"rgba(50,30,40,0)"),t.fillStyle=l,t.fillRect(r,a,4+n()*12,o)}for(let s=0;s<7;s++)Mn(t,n()*i*.85,n()*i*.85,i*.07,i*.05,i*.01,i*.0019,n,"rgba(23,18,15,.5)");for(let s=0;s<120;s++)t.fillStyle=`rgba(23,18,15,${.25+n()*.5})`,t.beginPath(),t.ellipse(n()*i,n()*i,1+n()*2.2,.8+n()*1.4,n()*3,0,6.3),t.fill()}),Rs=(i,e)=>zn(i,t=>{let n=vt(e.seed),s=e.n||6,r=i/s;for(let a=0;a<s;a++){let o=i*(.15+n()*.7);for(let[l,c]of[[0,o],[o,i]]){let h=.8+n()*.36,d=a*r,f=(n()-.5)*24;t.save(),t.beginPath(),t.rect(d,l,r,c-l),t.clip(),t.fillStyle=Lt(e.base,h,f),t.fillRect(d,l,r,c-l);for(let p=0;p<9;p++)t.fillStyle=Lt(e.base,h*(.78+n()*.45),f),t.globalAlpha=.35,t.fillRect(d+n()*r,l,r*(.04+n()*.2),c-l);t.globalAlpha=1;let u=d+r*(.3+n()*.4),g=l+(c-l)*(.2+n()*.6),_=n()<.55;for(let p=0;p<6;p++){let m=d+r*(.1+.8*(p+n()*.6)/6),M=[];for(let v=l;v<=c+20;v+=22){let A=_?Math.exp(-(((v-g)/(r*.42))**2))*Math.sign(m-u)*r*.13:0;M.push([m+A+Math.sin(v*.012+p)*3,v])}ws(t,M,i*.0022*(.6+n()),n,`rgba(23,18,15,${.3+n()*.45})`,!1)}if(_&&(t.fillStyle=Lt(e.base,.45),t.beginPath(),t.ellipse(u,g,r*.06,r*.1,0,0,6.3),t.fill(),t.lineWidth=i*.003,t.strokeStyle=st,t.stroke()),t.fillStyle="rgba(255,240,210,.32)",t.fillRect(d+r*.03,l,r*.035,c-l),t.fillStyle="rgba(30,14,34,.3)",t.fillRect(d+r*.9,l,r*.1,c-l),t.restore(),c<i){gt(t,d,c,d+r,c,i*.005,n,st,1.2,!1);for(let p of[.2,.8])for(let m of[-1,1])t.fillStyle=st,t.beginPath(),t.arc(d+r*p,c+m*i*.016,i*.0036,0,6.3),t.fill(),t.fillStyle="rgba(255,240,210,.7)",t.fillRect(d+r*p-2,c+m*i*.016-2.5,2,2)}}gt(t,a*r,0,a*r,i,i*.0062,n,st,1.2,!1)}if(gt(t,i,0,i,i,i*.0062,n,st,1.2,!1),e.splats)for(let a=0;a<e.splats.length*5;a++){let o=e.splats[a%e.splats.length],l=i*(.08+n()*.84),c=i*(.08+n()*.84),h=i*(.008+n()*n()*.04);As(t,l,c,h,n,14,.3),t.fillStyle=o,t.fill(),t.lineWidth=i*.0022,t.strokeStyle="rgba(23,18,15,.75)",t.stroke();for(let d=0;d<7;d++){let f=n()*6.3,u=h*(1.4+n()*2);t.beginPath(),t.arc(l+Math.cos(f)*u,c+Math.sin(f)*u,h*(.06+n()*.16),0,6.3),t.fillStyle=o,t.fill()}}}),Do=(i,e)=>zn(i,t=>{let n=vt(e.seed),s=e.n||2,r=i/s;Il(t,i,e.base,n,80,.1,5,1.57);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=o*r,c=a*r,h=.88+n()*.24;if(t.fillStyle=h>1?`rgba(255,250,235,${(h-1)*1.4})`:`rgba(20,20,45,${(1-h)*1.6})`,t.fillRect(l,c,r,r),e.tread)for(let f=0;f<9;f++)for(let u=0;u<9;u++){let g=l+(f+.5)*r/9,_=c+(u+.5)*r/9,p=(f+u)%2?1:-1,m=r*.034;gt(t,g-m,_-m*p+2,g+m,_+m*p+2,i*.0085,n,"rgba(23,18,15,.75)",.4),gt(t,g-m,_-m*p,g+m,_+m*p,i*.005,n,Lt(e.base,1.35),.4)}else{let f=r*.06;t.fillStyle="rgba(255,250,235,.28)",t.fillRect(l+f,c+f,r-2*f,r*.012),n()<.7&&Mn(t,l+r*.62,c+r*.66,r*.3,r*.26,i*.012,i*.0022,n,"rgba(23,18,15,.55)");for(let u=0;u<7;u++){let g=l+n()*r*.8+r*.1,_=c+n()*r*.8+r*.1,p=14+n()*60,m=n()*1.2-.6;gt(t,g,_,g+Math.cos(m)*p,_+Math.sin(m)*p,2,n,n()<.5?"rgba(255,250,235,.6)":"rgba(23,18,15,.6)",.5)}}for(let f=0;f<(e.rust??3);f++){let u=l+r*(.1+n()*.8),g=c+r*(n()<.6?.05:n()*.9),_=r*(.08+n()*.24),p=5+n()*15,m=t.createLinearGradient(0,g,0,g+_);m.addColorStop(0,"rgba(176,82,32,.85)"),m.addColorStop(1,"rgba(176,82,32,0)"),t.fillStyle=m,t.fillRect(u-p/2,g,p,_),As(t,u,g,p*.8,n,9),t.fillStyle="#a14e22",t.fill(),t.lineWidth=1.6,t.strokeStyle="rgba(23,18,15,.7)",t.stroke()}let d=[[l,c,l+r,c],[l,c,l,c+r]];for(let f of d)gt(t,...f,i*.0075,n,st,.8,!1);if(gt(t,l+i*.006,c+i*.006,l+r,c+i*.006,i*.003,n,"rgba(255,250,235,.5)",.8,!1),!e.tread)for(let f=0;f<6;f++)for(let[u,g]of[[f/5,0],[0,f/5],[1,f/5],[f/5,1]]){let _=r*.045,p=l+_+u*(r-2*_),m=c+_+g*(r-2*_);t.fillStyle=st,t.beginPath(),t.arc(p+1.5,m+2,i*.0072,0,6.3),t.fill(),t.fillStyle=Lt(e.base,1.15),t.beginPath(),t.arc(p,m,i*.0052,0,6.3),t.fill(),t.fillStyle="#fff8e6",t.fillRect(p-3,m-3,3,2)}}gt(t,i,0,i,i,i*.0075,n,st,.8,!1),gt(t,0,i,i,i,i*.0075,n,st,.8,!1)}),Nl=(i,e)=>zn(i,t=>{let n=vt(e.seed),s=e.n||4,r=i/s,a=i*.007;t.fillStyle=Lt(e.base,.45),t.fillRect(0,0,i,i);let o=[];for(let l=0;l<=s;l++){o.push([]);for(let c=0;c<=s;c++){let h=l%s===0||c%s===0;o[l].push([l*r+(h?0:(n()-.5)*r*.42),c*r+(h?0:(n()-.5)*r*.42)])}}for(let l=0;l<s;l++)for(let c=0;c<s;c++){let h=[o[l][c],o[l+1][c],o[l+1][c+1],o[l][c+1]],d=h.reduce((p,m)=>p+m[0],0)/4,f=h.reduce((p,m)=>p+m[1],0)/4,u=h.map(([p,m])=>[p+Math.sign(d-p)*a,m+Math.sign(f-m)*a]),g=.82+n()*.34,_=(n()-.5)*30;t.save(),t.beginPath(),u.forEach(([p,m],M)=>M?t.lineTo(p,m):t.moveTo(p,m)),t.closePath(),t.fillStyle=Lt(e.base,g,_),t.fill(),t.clip();for(let p=0;p<12;p++)t.fillStyle=Lt(e.base,g*(.84+n()*.32),_+(n()-.5)*14),t.globalAlpha=.4,t.beginPath(),t.ellipse(d+(n()-.5)*r,f+(n()-.5)*r,r*.25,r*.12,n()*3,0,6.3),t.fill();t.globalAlpha=1,n()<.55&&Mn(t,d+r*.05,f+r*.12,r*.4,r*.35,i*.012,i*.002,n,"rgba(23,18,15,.5)");for(let p=0;p<9;p++)t.fillStyle="rgba(23,18,15,.55)",t.beginPath(),t.ellipse(d+(n()-.5)*r,f+(n()-.5)*r,1+n()*3,1+n()*1.6,n()*3,0,6.3),t.fill();n()<.45&&xi(t,u[0][0],u[0][1]+r*.2,.6,r*.7,i*.003,n,1),t.restore();for(let p=0;p<4;p++){let m=u[p],M=u[(p+1)%4];gt(t,m[0],m[1],M[0],M[1],i*(p===0||p===3?.003:.0058),n,st,2)}gt(t,u[0][0]+4,u[0][1]+5,u[1][0]-4,u[1][1]+5,i*.0028,n,"rgba(255,248,230,.5)",2)}}),lu=(i,e)=>zn(i,t=>{let n=vt(e.seed),s=4,r=i/s;for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=(a+o)%2?e.a:e.b,c=.86+n()*.26;t.save(),t.beginPath(),t.rect(a*r,o*r,r,r),t.clip(),t.fillStyle=Lt(l,c),t.fillRect(a*r,o*r,r,r);for(let h=0;h<9;h++)t.fillStyle=Lt(l,c*(.8+n()*.45),8),t.globalAlpha=.35,t.beginPath(),t.ellipse(a*r+n()*r,o*r+n()*r,r*.3,r*.1,.6+n()*.4,0,6.3),t.fill();t.globalAlpha=1;for(let h=0;h<5;h++){let d=a*r+n()*r,f=o*r+n()*r,u=20+n()*70;gt(t,d,f,d+u,f+u*.5,2,n,(a+o)%2?"rgba(23,18,15,.4)":"rgba(255,246,224,.35)",1)}n()<.3&&xi(t,a*r+r*.2,o*r,1.2,r*.9,i*.003,n,1),n()<.35&&Mn(t,(a+.55)*r,(o+.55)*r,r*.42,r*.42,i*.011,i*.002,n,"rgba(23,18,15,.5)"),t.restore(),gt(t,a*r,o*r,a*r+r,o*r,i*.005,n,st,1,!1),gt(t,a*r,o*r,a*r,o*r+r,i*.005,n,st,1,!1)}}),cu=(i,e)=>zn(i,t=>{let n=vt(e.seed);Il(t,i,e.base,n,240,.13,1.8);for(let s=0;s<260;s++)t.fillStyle=n()<.6?"rgba(23,18,15,.45)":"rgba(255,248,230,.5)",t.beginPath(),t.ellipse(n()*i,n()*i,1+n()*2.4,1+n()*1.6,n()*3,0,6.3),t.fill();for(let s=0;s<5;s++)xi(t,i*(.15+n()*.7),i*(.15+n()*.7),n()*6.3,i*.26,i*.0036,n);if(e.stripe){t.fillStyle=e.stripe,t.globalAlpha=.85,t.fillRect(i*.12,0,i*.05,i),t.fillRect(i*.83,0,i*.05,i),t.globalAlpha=1;for(let s of[.12,.17,.83,.88])gt(t,i*s,0,i*s,i,i*.003,n,"rgba(23,18,15,.7)",2.5,!1);for(let s=0;s<60;s++)As(t,i*(n()<.5?.145:.855)+(n()-.5)*i*.05,n()*i,4+n()*11,n,8),t.fillStyle=Lt(e.base,.92+n()*.14),t.fill()}for(let s=0;s<9;s++)Mn(t,n()*i*.85,n()*i*.85,i*.08,i*.06,i*.011,i*.002,n,"rgba(23,18,15,.4)")}),hu=(i,e)=>zn(i,n=>{let s=vt(21),r=n.createLinearGradient(0,0,0,e);r.addColorStop(0,"#2f8fc4"),r.addColorStop(.55,"#74c3d8"),r.addColorStop(1,"#f6dca4"),n.fillStyle=r,n.fillRect(0,0,i,e);for(let a=0;a<46;a++){let o=s()*e,l=s()*i;n.globalAlpha=.16,n.fillStyle=s()<.5?"#ffffff":"#1f77ae",n.beginPath(),n.ellipse(l,o,i*.1,e*.012,-.1,0,6.3),n.fill()}n.globalAlpha=1;for(let a=0;a<11;a++){let o=i*(.08+.84*s()),l=e*(.12+.72*s()),c=i*(.02+s()*.035),h=[];for(let f=0;f<8;f++)h.push([o+(f-3.5)*c*.75,l-Math.sin((f+.5)/8*3.14)*c*(.5+s()*.7),c*(.45+s()*.45)]);let d=(f,u,g)=>{n.beginPath(),h.forEach(([_,p,m])=>{n.moveTo(_+f+m+g,p+u),n.arc(_+f,p+u,m+g,0,6.3)})};d(0,0,4),n.fillStyle=st,n.fill(),d(0,0,0),n.fillStyle="#d9b7a6",n.fill(),n.save(),d(0,0,0),n.clip(),d(-c*.1,-c*.24,-1),n.fillStyle="#fff6e2",n.fill(),n.restore()}},e),uu=(i,e)=>zn(256,(t,n)=>{let s=vt(5);t.clearRect(0,0,n,n);let r=()=>{t.beginPath(),t.moveTo(128,254),t.bezierCurveTo(8,190,40,70,128,4),t.bezierCurveTo(216,70,248,190,128,254),t.closePath()};r(),t.fillStyle=i,t.fill(),t.save(),t.clip(),t.fillStyle=e,t.fillRect(128,0,128,256);for(let a=0;a<7;a++){let o=46+a*30;gt(t,128,o+26,30,o-6,4,s,st,1),gt(t,128,o+26,226,o-6,4,s,st,1)}t.restore(),r(),t.lineWidth=11,t.strokeStyle=st,t.stroke(),gt(t,128,254,128,12,7,s,st,1,!1)}),du=(i,e)=>zn(i,t=>{let n=vt(e),s=As(t,i/2,i/2,i*.33,n,17,.32),r=()=>{t.beginPath(),s.forEach(([a,o],l)=>l?t.lineTo(a,o):t.moveTo(a,o)),t.closePath()};r(),t.save(),t.clip(),Dl(t,i,{seed:e,rows:7,cols:3,base:"#b9603c",alt:"#cf8648",mortar:"#8d7a68"},n),r(),t.strokeStyle="rgba(40,20,44,.5)",t.lineWidth=i*.075,t.stroke(),t.restore(),t.lineJoin="round",r(),t.strokeStyle="#fbeac2",t.lineWidth=i*.035,t.stroke(),r(),t.strokeStyle=st,t.lineWidth=i*.017,t.stroke();for(let a of[2,7,12])xi(t,s[a][0],s[a][1],Math.atan2(s[a][1]-i/2,s[a][0]-i/2),i*.12,i*.012,n,1)});var _i=(i,e,t)=>new P(i,e,t),zi=Math.PI*2,sn=[{main:"#8465d8",deep:"#4b3590",pop:"#f2b33d"},{main:"#36a99c",deep:"#1d6a68",pop:"#f06a43"},{main:"#6f93bd",deep:"#3b5679",pop:"#f29a2e"},{main:"#e0698c",deep:"#8f3560",pop:"#f4c542"}];function fu({scene:i,isTouch:e,anisotropy:t,canvasTexture:n,dims:s}){let{R:r,CW:a,CH:o,RH:l,R0:c,STEP:h}=s,d=e?768:1024,f=b=>(b.anisotropy=t,b),u={slabs:f(Nl(d,{seed:3,base:"#c9ad86",n:4})),stone:f(Nl(d/2,{seed:9,base:"#b9a58c",n:2})),wood:f(Rs(d,{seed:4,base:"#b57a43",n:5})),beam:f(Rs(d/2,{seed:14,base:"#8a5a38",n:2})),rot:f(Ul(Math.round(d*1.5),{seed:11,base:"#e2bf86",under:"#b9603c",holes:0,cracks:7})),metal:f(Do(d/2,{seed:6,base:"#8d9aa6",n:1,rust:3})),crate:f(Rs(d/2,{seed:8,base:"#c99455",n:4})),sky:f(hu(d,d)),leaf:f(uu("#7cb04a","#4f8a3c"))},g=(b,F)=>pr(new Qt(b),F),_=(b,F)=>g({color:b},{freq:26,...F}),p={stone:g({map:u.stone}),wood:g({map:u.wood}),beam:g({map:u.beam}),crate:g({map:u.crate},{freq:26}),metal:g({map:u.metal},{freq:22}),leaf:g({map:u.leaf,side:Gt,alphaTest:.5},{freq:26,hatch:.5}),pot:_("#c8663d"),soil:_("#4a3326"),dark:_("#4a4550"),steel:_("#9aa3ad"),brass:_("#d9a441"),cream:_("#eadfc4"),red:_("#c33a2f",{freq:18}),rubber:_("#38333d"),sky:new et({map:u.sky,fog:!1,toneMapped:!1})};function m(){let b=new Map,F=new _t,O=new _t,y=new nn,x=new Qn,w=new _t,z={base:F,at(k,G,ue,ce=0,Q=1){return w=new _t().compose(_i(k,G,ue),new nn().setFromEuler(new Qn(0,ce,0)),_i(Q,Q,Q)),z},add(k,G,ue=0,ce=0,Q=0,de=0,Ie=0,X=0){let _e=G.index?G.toNonIndexed():G.clone();for(let Ce of Object.keys(_e.attributes))["position","normal","uv"].includes(Ce)||_e.deleteAttribute(Ce);return O.compose(_i(ue,ce,Q),y.setFromEuler(x.set(de,Ie,X)),_i(1,1,1)).premultiply(w).premultiply(F),_e.applyMatrix4(O),b.has(k)||b.set(k,[]),b.get(k).push(_e),z},flush(){for(let[k,G]of b){let ue=new Le(au(G),k);ue.matrixAutoUpdate=!1,i.add(ue),G.forEach(ce=>ce.dispose())}b.clear()}};return z}function M(b,F,O,y=1.6){let x=new pt(b,F,O),w=x.attributes.uv,z=[[O,F],[O,F],[b,O],[b,O],[b,F],[b,F]],k=Math.abs(Math.sin(b*91+F*37+O*53));for(let G=0;G<6;G++)for(let ue=0;ue<4;ue++){let ce=G*4+ue;w.setXY(ce,w.getX(ce)*z[G][0]/y+k,w.getY(ce)*z[G][1]/y+k*3)}return x}let v=(b,F,O,y=14,x=!1)=>new bt(b,F,O,y,1,x),A=n(256,256,(b,F)=>{let O=vt(2);b.beginPath();for(let y=0;y<26;y++){let x=y/26*zi,w=F*(.4+O()*.05);b[y?"lineTo":"moveTo"](F/2+Math.cos(x)*w,F/2+Math.sin(x)*w)}b.closePath(),b.fillStyle="rgba(34,18,44,.5)",b.fill(),b.clip(),Mn(b,0,0,F,F,15,4,O,"rgba(18,10,20,.75)")}),N=new et({map:A,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}),L=n(256,512,(b,F,O)=>{b.fillStyle="#ffd890";let y=vt(6);for(let x=0;x<2;x++)for(let w=0;w<3;w++){let z=14+x*118,k=14+w*164,G=()=>(y()-.5)*7;b.beginPath(),b.moveTo(z+G(),k+G()),b.lineTo(z+108+G(),k+G()),b.lineTo(z+108+G(),k+152+G()),b.lineTo(z+G(),k+152+G()),b.fill()}}),C=new et({map:L,transparent:!0,opacity:.34,blending:Bn,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3}),B=n(256,256,(b,F,O)=>{let y=vt(12);for(let x=0;x<9;x++){let w=y()*F*.86,z=8+y()*34,k=b.createLinearGradient(0,0,0,O);k.addColorStop(0,`rgba(255,226,170,${.35+y()*.4})`),k.addColorStop(1,"rgba(255,226,170,0)"),b.fillStyle=k,b.fillRect(w,0,z,O)}}),S=new et({map:B,transparent:!0,opacity:.13,blending:Bn,depthWrite:!1,side:Gt,toneMapped:!1,fog:!1}),T=(b,F)=>new ut(b,F).rotateX(-Math.PI/2),W=(b,F,O,y,x=y)=>b.add(N,T(y,x),F,.012,O),ne=(b,F,O)=>{let y=new ut(F,b,2,5),x=y.attributes.position;for(let w=0;w<x.count;w++){let z=x.getY(w)/b+.5,k=x.getX(w);x.setXYZ(w,k,z*b*Math.cos(O*z)+Math.abs(k)*.25,Math.sin(O*z)*z*b)}return y.computeVertexNormals(),y};function J(b,F,O,y=1,x=1){let w=vt(x*77+5);b.at(F,0,O,w()*6,y),W(b,0,0,1.05),b.add(p.pot,v(.27,.2,.42,12),0,.21,0).add(p.pot,v(.31,.31,.08,12),0,.42,0).add(p.soil,v(.26,.26,.02,12),0,.465,0);let z=13;for(let k=0;k<z;k++){let G=k/z*zi*1.62+w()*.5,ue=k/z,ce=.6+w()*.45+ue*.3,Q=.75-ue*.65,de=ne(ce,.24+w()*.08,1.15-ue*.6);de.rotateX(Q),b.add(p.leaf,de,0,.44+ue*.22,0,0,G,0)}b.at(0,0,0)}function I(b,F,O,y,x,w=0){b.at(F,w,O,x,y),w||W(b,0,0,1.35),b.add(p.crate,M(.8,.8,.8,1.1),0,.4,0);for(let z of[-1,1])for(let k of[-1,1])b.add(p.beam,M(.1,.84,.1,.8),z*.39,.42,k*.39);for(let z of[.05,.79])for(let k of[-1,1])b.add(p.beam,M(.09,.72,.09,.8),0,z,k*.4,0,0,Math.PI/2),b.add(p.beam,M(.09,.72,.09,.8),k*.4,z,0,Math.PI/2,0,0);for(let z of[-1,1])b.add(p.beam,M(.08,.95,.05,.8),0,.42,z*.41,0,0,.8*z);b.at(0,0,0)}function V(b,F,O,y,x=1){b.at(F,0,O,F*3,x),W(b,0,0,1),b.add(y,v(.29,.29,.86,16),0,.43,0);for(let w of[.03,.3,.57,.84])b.add(p.dark,v(.305,.305,.035,16),0,w,0);b.at(0,0,0)}function Y(b,F,O,y,x=!1){b.at(F,0,O,F*7),W(b,0,0,.55);let w=x?1.5:0,z=x?.14:.15;b.add(p.steel,v(.15,.13,.3,14),0,z,0,w,0,0).add(y,v(.155,.155,.05,14),0,x?.15:.29,x?.15:0,w,0,0),x&&b.add(y,v(.34,.36,.012,11),.05,.01,.42),b.at(0,0,0)}function se(b,F,O,y){b.at(F,0,O,y),W(b,0,0,2.3,.9),b.add(p.wood,M(.46,1.8,.09,1.2),0,.46,0,Math.PI/2,0,Math.PI/2);for(let x of[-.68,.68])b.add(p.stone,M(.18,.42,.4,.8),x,.21,0);b.at(0,0,0)}function oe(b,F,O,y,x,w=0,z=0){b.at(F,O,y,z,x);for(let k of[-.05,.05]){b.add(p.steel,new yn(.3,.028,6,22),0,0,k);for(let G=0;G<5;G++)b.add(p.steel,M(.07,.3,.02),Math.sin(G/5*zi)*.15,Math.cos(G/5*zi)*.15,k,0,0,-G/5*zi)}b.add(p.rubber,v(.24,.24,.08,20).rotateX(Math.PI/2)),b.at(0,0,0)}function $(b,F,O,y){b.at(F,0,O,y),W(b,0,0,.9);for(let x=0;x<3;x++){let w=x/3*zi,z=v(.018,.018,1.1,6);z.translate(0,-.55,0),z.rotateX(.42),b.add(p.dark,z,0,1,0,0,w,0)}b.add(p.dark,v(.02,.02,.8,6),0,1.3,0).add(p.dark,v(.15,.18,.34,12),0,1.75,.02,1.25,0,0).add(p.bulb,v(.16,.16,.02,12),0,1.695,.19,1.25,0,0);for(let x of[-1,1])b.add(p.dark,M(.02,.24,.2),x*.2,1.71,.26,0,x*.5,0);b.at(0,0,0)}function le(b,F,O,y,x){let w=vt(x);b.at(F,0,O,y),W(b,0,0,1.4,1.1),b.add(p.dark,M(.8,1.9,.5),0,.95,0);for(let z=0;z<8;z++){b.add(p.metal,M(.7,.17,.05,.9),0,.22+z*.21,.25);for(let k=0;k<4;k++)w()<.75&&b.add(w()<.3?p.ledR:p.ledG,M(.035,.035,.02),-.27+k*.07,.24+z*.21,.28)}b.at(0,0,0)}function he(b,F,O,y,x){b.at(F,0,O,y),W(b,0,0,.9);for(let w of[-1,1])b.add(p.beam,M(.05,1.7,.05),w*.24,.84,.06,-.16,0,w*.12);b.add(p.beam,M(.05,1.6,.05),0,.76,-.24,.24,0,0).add(p.beam,M(.06,.8,.07),0,.72,.1,0,0,Math.PI/2).add(p.cream,M(.7,.86,.04),0,1.18,.06,-.16,0,0).add(x,M(.5,.3,.02),.03,1.27,.07,-.16,0,.12).add(p.brass,M(.3,.16,.02),-.1,1,.125,-.16,0,-.2),b.at(0,0,0)}function K(b,F,O,y,x){if(b.at(F,0,O,x),y)b.add(p.rubber,new yn(.3,.12,9,20),0,.4,0,-.25,0,0);else{W(b,0,0,1.1);for(let w=0;w<2;w++)b.add(p.rubber,new yn(.3,.12,9,20),w*.05,.12+w*.22,0,Math.PI/2)}b.at(0,0,0)}p.bulb=new et({color:16769696,toneMapped:!1}),p.ledG=new et({color:9305994}),p.ledR=new et({color:16742986});let ie=sn.map(b=>({main:_(b.main),deep:_(b.deep),pop:_(b.pop),bulb:new et({color:b.pop})}));function ae(b,F,O,y,x,w,z){for(let k=0;k<w;k++){let G=y+(x-y)*k/w,ue=y+(x-y)*(k+1)/w,ce=new ei(_i(F,O,G),_i(F,O-.34,(G+ue)/2),_i(F,O,ue));b.add(p.rubber,new Ni(ce,7,.012,4));for(let Q of[.25,.5,.75]){let de=ce.getPoint(Q);b.add(p.dark,v(.022,.022,.05,6),de.x,de.y-.03,de.z).add(z,new Ln(.042,8,6),de.x,de.y-.085,de.z)}}}function Ee(b,F,O,y,x,w,z){b.add(p.sky,new ut(x,w).rotateX(Math.PI/2),F,O-.02,y);for(let ue of[-1,1])b.add(p.beam,M(.14,w+.28,.24),F+ue*(x/2+.05),O-.1,y,Math.PI/2,0,0),b.add(p.beam,M(.14,x+.2,.24),F,O-.1,y+ue*(w/2+.05),Math.PI/2,0,Math.PI/2);b.add(p.dark,M(.05,w,.07),F,O-.06,y,Math.PI/2,0,0);for(let ue of[-1,1])b.add(p.dark,M(.05,x,.07),F,O-.06,y+ue*w/6,Math.PI/2,0,Math.PI/2);let k=T(x*.95,w*1.25),G=k.attributes.position;for(let ue=0;ue<G.count;ue++)G.setX(ue,G.getX(ue)+G.getZ(ue)*.3);b.add(C,k,F+z,.014,y+.25);for(let ue of[-.32,.05,.38]){let ce=new ut(x,O-.1),Q=ce.attributes.position;for(let de=0;de<Q.count;de++){let Ie=.5-Q.getY(de)/(O-.1);Q.setX(de,Q.getX(de)+Ie*z),Q.setZ(de,Ie*.25)}b.add(S,ce,F,(O-.1)/2,y+ue*w)}}let Ue=[];function Ae(b){let F=m(),O=3.7,y=new ar(O,r+.1,48,3),x=y.attributes.uv,w=y.attributes.position;for(let Q=0;Q<w.count;Q++)x.setXY(Q,w.getX(Q)/2.6,w.getY(Q)/2.6);y.rotateX(Math.PI/2),F.add(p.woodRoom,y,0,l,0),F.add(p.sky,new Pn(O+1.6,40).rotateX(Math.PI/2),0,l+1.7,0),F.add(p.creamD,new bt(O+.02,O+.02,1.7,40,1,!0),0,l+.85,0),F.add(p.beam,new yn(O,.13,6,44).rotateX(Math.PI/2),0,l-.02,0);for(let Q=0;Q<8;Q++)F.add(p.dark,M(.07,O*2,.09),0,l+.5,0,Math.PI/2,0,Q*Math.PI/8);for(let Q of[1.3,2.6])F.add(p.dark,new yn(Q,.035,5,32).rotateX(Math.PI/2),0,l+.5,0);for(let Q=0;Q<12;Q++){let de=(Q+.5)/12*zi,Ie=(O+r)/2,X=M(.26,r-O,.34);X.rotateZ(Math.PI/2),F.add(p.beam,X,Math.cos(de)*Ie,l-.17,-Math.sin(de)*Ie,0,de,0)}let z=Math.asin(a/2/r),k=Math.PI/2-2*z;b.forEach((Q,de)=>{let Ie=Q.ang-Math.PI/2+z+Math.PI/2,X=new bt(r-.12,r-.12,1.15,24,1,!0,0,k),_e=X.attributes.uv;for(let fe=0;fe<_e.count;fe++)_e.setXY(fe,_e.getX(fe)*k*r/2.6,_e.getY(fe)*1.15/2.6);F.add(p.brickRot,X,0,.575,0,0,Ie,0),F.add(p.beamB,new bt(r-.2,r-.2,.1,24,1,!0,0,k),0,1.18,0,0,Ie,0),F.add(p.beam,new ar(r-.2,r,24,1,Q.ang-Math.PI/2+z,k).rotateX(-Math.PI/2),0,1.23,0);let Ce=_i(-Q.v.z,0,Q.v.x);for(let fe of[-1,1]){let U=Q.v.clone().multiplyScalar(c-.12).addScaledVector(Ce,fe*(a/2+.16)),ve=Math.atan2(-Q.v.x,-Q.v.z);F.at(U.x,0,U.z,ve);for(let xe=0;xe<9;xe++)F.add(p.stone,M(.62+xe%2*.05,.53,.62+(xe+1)%2*.05,.9),0,.38+xe*.55,0,0,(xe%3-1)*.02,0);F.add(p.stone,M(.86,.22,.86,1),0,.1,0).add(p.stone,M(.88,.26,.88,1),0,o-.02,0).at(0,0,0)}let De=Q.v.clone().multiplyScalar(c-.1);F.at(De.x,o+.1,De.z,Math.atan2(-Q.v.x,-Q.v.z)).add(p.beam,M(.42,a+1.1,.5),0,.08,0,0,0,Math.PI/2).at(0,0,0);let Pe=vt(de*13+4),we=Q.ang+Math.PI/4;for(let fe=0;fe<4;fe++){let U=-.42+fe*.27+Pe()*.1,ve=.9+Pe()*1.1,xe=r-.02-ve*ve*.0127;F.add(p.hole[(fe+de)%3],new ut(ve,ve),Math.cos(we+U)*xe,[4.5,2.5,3.7,2.1][(fe+de)%4]+Pe()*.5,-Math.sin(we+U)*xe,0,we+U-Math.PI/2,(Pe()-.5)*.5)}let ke=Q.ang+Math.PI/4,$e=(fe,U)=>[Math.cos(ke+U)*fe,-Math.sin(ke+U)*fe];for(let[fe,U,ve]of[[9.05,-.3,1.5],[8.95,.3,1.25],[9.2,.17,.85]]){let[xe,Ve]=$e(fe,U);J(F,xe,Ve,ve,de*9+fe+U),Ue.push([xe,Ve,.34*ve+.25])}let[lt,Ye]=$e(8.5,-.03);if(se(F,lt,Ye,ke-Math.PI/2),Ue.push([lt,Ye,.85]),de%2){let[fe,U]=$e(9.05,-.17);I(F,fe,U,.75,ke+.3)}});let G=n(512,512,(Q,de)=>{Q.fillStyle="#ffd890",Q.beginPath(),Q.arc(de/2,de/2,de*.48,0,7),Q.fill(),Q.globalCompositeOperation="destination-out",Q.lineWidth=12;for(let Ie=0;Ie<8;Ie++){let X=Ie*Math.PI/8;Q.beginPath(),Q.moveTo(de/2-Math.cos(X)*de,de/2-Math.sin(X)*de),Q.lineTo(de/2+Math.cos(X)*de,de/2+Math.sin(X)*de),Q.stroke()}for(let Ie of[1.3,2.6])Q.beginPath(),Q.arc(de/2,de/2,de*.48*Ie/O,0,7),Q.stroke()}),ue=C.clone();ue.map=G,ue.opacity=.42;let ce=T(6.8,6.8);ce.scale(1.15,1,1),F.add(ue,ce,2.1,.02,-.9,0,.5,0);for(let Q=0;Q<6;Q++){let de=Q/6*Math.PI,Ie=new ut(5.6,l+.3),X=Ie.attributes.position;Ie.rotateY(de);for(let _e=0;_e<X.count;_e++){let Ce=.5-X.getY(_e)/(l+.3);X.setX(_e,X.getX(_e)+Ce*2.1),X.setZ(_e,X.getZ(_e)-Ce*.9)}F.add(S,Ie,0,(l+.3)/2,0)}F.flush()}let Fe=[()=>Ul(d,{seed:31,base:"#8a6fd0",under:"#c0755a",holes:2,cracks:5}),()=>Io(d,{seed:32,rows:16,cols:6,base:"#3aa79b",alt:"#2c8a86",mortar:"#cdbf9f"}),()=>Do(d,{seed:33,base:"#7f9cbd",n:2,rust:4}),()=>Io(d,{seed:34,rows:16,cols:6,base:"#d8705c",alt:"#e8a257",mortar:"#e2cba6"})],Xe=[()=>lu(d,{seed:41,a:"#e9dcc0",b:"#7a4a63"}),()=>Rs(d,{seed:42,base:"#c08d56",n:6,splats:["#36a99c","#f06a43","#f2c53d","#e0698c","#f4ead2"]}),()=>Do(d,{seed:43,base:"#8f98a3",n:2,tread:!0,rust:2}),()=>cu(d,{seed:44,base:"#c4ab93",stripe:"#f4c542"})];function Ne(b,F){let O=f(Fe[b]()),y=f(Xe[b]()),x=b===2?3.4:4,w=b===3?a:b===0?2.6:3.2;O.repeat.set(F/x,o/x),y.repeat.set(a/w,F/w);let z=O.clone();z.repeat.set(a/x,o/x),z.needsUpdate=!0;let k=u.wood.clone();k.repeat.set(F/2.8,a/2.8),k.rotation=0,k.needsUpdate=!0;let G={room:!0};return{wall:g({map:O},G),end:g({map:z},G),floor:g({map:y},G),ceil:g({map:k,color:"#c9a98a"},G)}}function He(b,F,O,y,x){let w=m();F.updateMatrixWorld(!0),w.base.copy(F.matrixWorld);let z=ie[b],k=O/2,G=a/2,ue=vt(b*100+9),ce=Math.round(O/2.9),Q=O/ce;for(let X=0;X<=ce;X++){let _e=-k+X*Q;X&&X<ce&&w.add(b===2?p.metal:p.beam,M(.24,a,.32,1.2),0,o-.16,_e,0,0,Math.PI/2)}for(let X=1;X<ce-(x?2:1);X+=2)Ee(w,0,o,-k+(X+.5)*Q,2.7,Q*.62,X%4===1?.8:-.7);for(let X of[-1,1])if(w.add(b===2?p.metal:p.beam,M(.07,O,.3,1.4),X*(G-.035),.15,0,Math.PI/2,0,0),ae(w,X*(G-.55),o-.34,-k+.4,k-.4,ce,z.bulb),b===0&&(w.add(p.panel,M(.05,1,O,1.7),X*(G-.025),.5,0),w.add(p.beam,M(.1,O,.09,1.4),X*(G-.05),1.02,0,Math.PI/2,0,0)),b===2)for(let[_e,Ce,De]of[[o-.75,.09,z.pop],[o-1,.055,p.steel],[o-1.14,.04,p.brass]]){w.add(De,v(Ce,Ce,O,10),X*(G-.14),_e,0,Math.PI/2,0,0);for(let Pe=-k+1.4;Pe<k;Pe+=2.9)w.add(p.dark,v(Ce+.025,Ce+.025,.1,10),X*(G-.14),_e,Pe,Math.PI/2,0,0)}else w.add(p.beam,M(.09,O,.16,1.4),X*(G-.045),o-.4,0,Math.PI/2,0,0);let de=y,Ie=0;for(let X of[-1,1])for(let _e=k-2.2;_e>-k+(x?4.2:1.6);_e-=.6){if(de.some(([we,ke,$e])=>we===X&&Math.abs(ke-_e)<$e/2+.75))continue;let Ce=X*(G-.42),De=Ie++,Pe=-X*Math.PI/2;if(_e-=.5+ue()*.6,!de.some(([we,ke,$e])=>we===X&&Math.abs(ke-_e)<$e/2+.55)){if(De%4===3){J(w,Ce,_e,.95+ue()*.35,b*20+De);continue}b===0?De%3===0?$(w,Ce,_e,Pe+.5*X):De%3===1?(I(w,Ce,_e,.72,.2+ue()),oe(w,Ce,.62,_e+.05,.75,0,Pe-.3),w.at(0,0,0)):(oe(w,X*(G-.16),.36,_e,1.1,0,Pe),oe(w,X*(G-.3),.3,_e+.4,.9,0,Pe)):b===1?De%3===0?(Y(w,Ce,_e,z.main),Y(w,Ce+.02,_e-.42,z.pop,De%2===1),Y(w,Ce+X*.12,_e+.38,ie[3].main)):De%3===1?he(w,Ce,_e,Pe,z.pop):(I(w,Ce,_e,.7,ue()),Y(w,Ce-X*.02,_e+.72,ie[0].main)):b===2?De%3===0?le(w,Ce+X*.12,_e,Pe,De+3):De%3===1?(V(w,Ce,_e,z.pop),V(w,Ce+X*.06,_e-.66,z.main,.9)):I(w,Ce,_e,.8,.2):De%3===0?(I(w,Ce,_e,.85,.3),I(w,Ce+X*.04,_e+.05,.55,.9,.69)):De%3===1?(K(w,Ce,_e,0,0),K(w,X*(G-.22),_e-.75,1,Pe)):(V(w,Ce,_e,z.main),Y(w,Ce,_e+.6,z.pop))}}if(x==="video")for(let X of[-1,1])for(let _e=0;_e<5;_e++)w.add(p.red,v(.13,.15,o-.5,9),X*(G-.1-_e*.16),(o-.5)/2,-k+.18+_e%2*.09);if(x==="video")for(let X=0;X<16;X++)w.add(p.red,v(.24,.2,.42,9),-G+.2+X*.4,o-.68,-k+.2);if(x==="screen")for(let X of[-1,1])le(w,X*2.55,-k+.45,0,7+X),w.add(z.pop,v(.07,.07,2.6,10),X*2.05,o-1.3,-k+.2).add(z.pop,new yn(.2,.04,6,16),X*2.05,3,-k+.36);x==="arcade"&&(I(w,-2.3,-k+.7,.95,.25),I(w,-2.25,-k+.7,.6,.7,.77),J(w,2.5,-k+.7,1.3,88),K(w,-1.45,-k+.5,0,0)),w.flush()}let D=n(256,256,(b,F,O)=>{let y=b.createLinearGradient(0,0,0,O);y.addColorStop(0,"rgba(255,226,160,1)"),y.addColorStop(1,"rgba(255,214,140,.12)"),b.fillStyle=y;let x=vt(4);b.beginPath(),b.moveTo(F*.4,0),b.lineTo(F*.6,0);for(let w=0;w<=10;w++)b.lineTo(F*(.98-w*.096),O*(.97-Math.abs(w-5)*.012-x()*.03));b.closePath(),b.fill()}),be=new et({map:D,transparent:!0,opacity:.4,blending:Bn,depthWrite:!1,toneMapped:!1});function re(b,F,O){let y=new Le(new ut(F+1.3,O+1.1),be);y.position.set(0,.12,0),b.add(y);let x=(w,z,k,G,ue,ce=0,Q=0)=>{let de=new Le(z,w);de.position.set(k,G,ue),de.rotation.set(ce,0,Q),b.add(de)};x(p.brass,new bt(.014,.014,.34,6),0,O/2+.32,.17,1.15),x(p.brass,new bt(.05,.05,Math.min(.7,F*.5),10),0,O/2+.38,.32,0,Math.PI/2),x(p.bulb,new pt(Math.min(.62,F*.44),.02,.05),0,O/2+.33,.32)}function Z(b,F){let O=new ct,y=.11,x=.1,w=(k,G,ue,ce,Q)=>{let de=new Le(Q?M(G,k,x,.9).rotateZ(Math.PI/2):M(k,G,x,.9),p.beam);de.position.set(ue,ce,.045),O.add(de)};w(b+2*y,y,0,F/2+y/2,1),w(b+2*y,y,0,-F/2-y/2,1),w(y,F,-b/2-y/2,0),w(y,F,b/2+y/2,0);let z=new Le(new ut(b+.02,F+.02),p.liner);return z.position.z=.03,O.add(z),O}return p.liner=new et({color:1511951}),p.beamB=g({map:u.beam,side:Wt}),p.woodRoom=g({map:u.wood,color:"#c9a98a",side:Gt},{room:!0}),p.creamD=g({color:"#d8bd90",side:Gt}),p.brickRot=g({map:f(Io(d,{seed:35,rows:11,cols:4,base:"#b9603c",alt:"#d08a4e",mortar:"#d8c29c"})),side:Wt},{room:!0}),p.panel=g({map:f(Rs(d/2,{seed:51,base:"#7d4a52",n:4}))},{room:!0}),p.hole=[71,72,73].map(b=>g({map:f(du(512,b)),alphaTest:.5},{room:!0})),u.rot.repeat.set(1.7,1.05),p.rotWall=g({map:u.rot,side:Gt},{room:!0}),u.slabs.repeat.set(5,5),p.rotFloor=g({map:u.slabs},{room:!0}),{M:p,T:u,lam:g,col:_,box:M,rotunda:Ae,corridor:He,corridorMats:Ne,pictureLamp:re,frame:Z,obstacles:Ue,shadowMat:N}}var Xl="parallel",bx="#F3F1EA",yu=11770516,Un=10,It=6.4,ln=5,ki=6.5,xr=1.65,mr=2.9,kn=Math.sqrt(Un*Un-(It/2)**2),_r="Anton, 'Arial Narrow', Impact, sans-serif",Ps="'Helvetica Neue', Inter, Helvetica, Arial, sans-serif",vi=matchMedia("(prefers-reduced-motion: reduce)").matches,Mi=matchMedia("(pointer: coarse)").matches,Je=i=>document.querySelector(i),ii=Je("#scene"),Zt;try{Zt=new Qs({canvas:ii,antialias:!0,powerPreference:"high-performance"})}catch(i){throw location.replace(Je("#leave").href),i}Zt.setPixelRatio(Math.min(devicePixelRatio,Mi?1.5:2));Zt.setSize(innerWidth,innerHeight);Zt.outputColorSpace=mt;Zt.toneMapping=Fn;var St=new mi;St.background=new We(yu);St.fog=new mo(yu,16,95);var tt=new Vt(Mi?72:64,innerWidth/innerHeight,.05,120);tt.rotation.order="YXZ";var Se={pos:new P(0,xr,4.35),yaw:0,pitch:-.24,target:null};tt.position.copy(Se.pos);var Mu=new So(16773340,9269126,2.15);St.add(Mu);var bu=new To(16769712,1.7);bu.position.set(-5,9,4);St.add(bu);var Vo=Zt.capabilities.getMaxAnisotropy(),Eu=new Eo,Su=wl;function Vn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new ys(n);return r.colorSpace=mt,r.anisotropy=Vo,r}function Ex(i,e,t,n,s=135){let r=s*Math.PI/180,a=Math.cos(r-Math.PI/2)*e,o=Math.sin(r-Math.PI/2)*t,l=i.createLinearGradient(e/2-a/2,t/2-o/2,e/2+a/2,t/2+o/2),c=[0,.38,.7,1];n.forEach((h,d)=>l.addColorStop(c[d],h)),i.fillStyle=l,i.fillRect(0,0,e,t)}function zl(i,e,t){let n=e.split(/\s+/),s=[],r="";for(let a of n){let o=r?r+" "+a:a;i.measureText(o).width>t&&r?(s.push(r),r=a):r=o}return r&&s.push(r),s}function Tu(i,e,t,n,{size:s=e*.62,seed:r=1,sub:a}={}){return Vn(i,e,o=>{let l=vt(r*31+7);o.fillStyle=n.main,o.fillRect(0,0,i,e);for(let f=0;f<60;f++)o.globalAlpha=.3,o.fillStyle=Lt(n.main,.78+l()*.5,(l()-.5)*20),o.beginPath(),o.ellipse(l()*i,l()*e,i*(.03+l()*.1),e*(.03+l()*.09),(l()-.5)*.4,0,7),o.fill();o.globalAlpha=1,o.fillStyle=n.deep,o.fillRect(0,e*.86,i,e*.14),Mn(o,0,e*.72,i,e*.16,e*.035,e*.007,l,"rgba(23,18,15,.6)"),o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";let c=s;for(o.font=`400 ${c}px ${_r}`;o.measureText(t).width>i*.86;)c*=.94,o.font=`400 ${c}px ${_r}`;let h=a?e*.42:e*.5;o.lineWidth=c*.17,o.strokeStyle=st,o.strokeText(t,i/2+c*.05,h+c*.07),o.strokeText(t,i/2,h),o.fillStyle="#fbf0d6",o.fillText(t,i/2,h),a&&(o.font=`700 ${e*.13}px ${Ps}`,o.fillStyle=st,o.fillText(a,i/2,e*.78));for(let f=0;f<15;f++){let u=l()<.5,g=u?l()*i:l()<.5?0:i,_=u?l()<.5?0:e:l()*e,p=e*(.02+l()*.07);o.beginPath();for(let m=0;m<9;m++){let M=m/9*6.283,v=p*(.6+l()*.8);o.lineTo(g+Math.cos(M)*v*1.5,_+Math.sin(M)*v)}o.closePath(),o.fillStyle=l()<.5?"#9c6a48":"#8a8580",o.fill(),o.lineWidth=e*.007,o.strokeStyle=st,o.stroke()}for(let f=0;f<12;f++){let u=l()*i,g=l()*e,_=e*(.1+l()*.3);gt(o,u,g,u+_,g+_*(l()-.3),e*.007,l,l()<.5?"rgba(255,248,230,.7)":"rgba(23,18,15,.6)",1)}let d=e*.035;for(let f of[[d,d,i-d,d],[d,e-d,i-d,e-d],[d,d,d,e-d],[i-d,d,i-d,e-d]])gt(o,...f,e*.03,l,st,1.5,!1);for(let f of[.03,.97])for(let u of[.14,.84])o.fillStyle=st,o.beginPath(),o.arc(i*f,e*u,e*.045,0,7),o.fill(),o.fillStyle="#d9cfbd",o.beginPath(),o.arc(i*f-1,e*u-2,e*.03,0,7),o.fill()})}function pu(i,e){return Tu(1024,256,i.name.toUpperCase(),sn[ni.indexOf(i)],{seed:ni.indexOf(i)+1,sub:e})}function wu(i,e,t,n,s){return Vn(i,e,r=>{let a=vt(s);r.fillStyle="#f1e4c6",r.fillRect(0,0,i,e);for(let c=0;c<26;c++)r.globalAlpha=.25,r.fillStyle=Lt("#f1e4c6",.86+a()*.2,a()*12),r.beginPath(),r.ellipse(a()*i,a()*e,i*.12,e*.08,a(),0,7),r.fill();r.globalAlpha=1,r.fillStyle=st,r.textBaseline="top";let o=e*.27;for(r.font=`400 ${o}px ${_r}`;r.measureText(t).width>i-70;)o*=.94,r.font=`400 ${o}px ${_r}`;r.fillText(t,35,e*.1),r.fillStyle="#4a3c35",r.font=`400 ${e*.155}px ${Ps}`,zl(r,n,i-70).slice(0,2).forEach((c,h)=>r.fillText(c,35,e*(.5+h*.2)));let l=8;for(let c of[[l,l,i-l,l],[l,e-l,i-l,e-l],[l,l,l,e-l],[i-l,l,i-l,e-l]])gt(r,...c,7,a,st,1.5,!1)})}var Sx=i=>wu(1024,256,i.title,i.caption,i.title.length*7+3);function Tx(i,e,t){let s=Math.round(1024/t);return Vn(1024,Math.max(256,s),(r,a,o)=>{Ex(r,a,o,e.grad,135),r.fillStyle="rgba(7,11,22,.45)",r.fillRect(0,0,a,o);let l=a*.08;r.fillStyle=bx,r.textBaseline="top";let c=Math.min(84,a*.08);r.font=`300 ${c}px ${Ps}`;let h=l;for(let u of zl(r,i.title,a-l*2).slice(0,3))r.fillText(u,l,h),h+=c*1.12;h+=c*.5;let d=Math.max(22,Math.min(36,a*.034));r.font=`400 ${d}px ${Ps}`,r.fillStyle="rgba(243,241,234,.86)";let f=Math.floor((o-h-l)/(d*1.4));zl(r,i.text||i.caption,a-l*2).slice(0,Math.max(0,f)).forEach(u=>{r.fillText(u,l,h),h+=d*1.4}),r.font=`700 ${Math.round(d*.8)}px ${Ps}`,r.fillStyle="rgba(243,241,234,.6)",r.fillText(e.name.toUpperCase(),l,o-l*.9-d)})}var d_=Vn(256,256,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,.9)"),n.addColorStop(.35,"rgba(255,255,255,.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)}),Yt=fu({scene:St,isTouch:Mi,anisotropy:Vo,canvasTexture:Vn,dims:{R:Un,CW:It,CH:ln,RH:ki,R0:kn,STEP:mr}}),ql=Yt.M.rotWall,Hl=new Set([ql]),Yl=[],En=[],No=[],Zl=new Le(new Pn(Un+.1,96),Yt.M.rotFloor);Zl.rotation.x=-Math.PI/2;St.add(Zl);Yl.push(Zl);var Jl=new Es(16769198,26,26,1.1);Jl.position.set(1,ki-1.2,-.5);St.add(Jl);var Oo=Math.asin(It/2/Un),yr=[{v:new P(0,0,-1),ang:Math.PI/2},{v:new P(1,0,0),ang:0},{v:new P(0,0,1),ang:-Math.PI/2},{v:new P(-1,0,0),ang:Math.PI}],wx=Math.PI/2-2*Oo;for(let i=0;i<4;i++){let e=yr[i].ang-Math.PI/2+Oo,t=new Le(new bt(Un,Un,ki,48,1,!0,0,wx),ql);t.rotation.y=e+Math.PI/2,t.position.y=ki/2,St.add(t)}for(let i of yr){let e=new bt(Un,Un,ki-ln,24,1,!0,0,Oo*2),t=new Le(e,ql);t.rotation.y=i.ang-Oo+Math.PI/2,t.position.y=ln+(ki-ln)/2,St.add(t)}{let i=Vn(1024,1024,(t,n)=>{let s=vt(77),r=n/2;t.translate(r,r),yr.forEach((a,o)=>{let l=-a.ang;t.save(),t.rotate(l);let c=()=>{t.beginPath(),t.moveTo(n*.265,-n*.1),t.lineTo(n*.36,-n*.1),t.lineTo(n*.36,-n*.155),t.lineTo(n*.485,0),t.lineTo(n*.36,n*.155),t.lineTo(n*.36,n*.1),t.lineTo(n*.265,n*.1),t.closePath()};c(),t.fillStyle=sn[o].main,t.fill(),t.save(),t.clip(),Mn(t,n*.25,0,n*.25,n*.14,15,3,s),t.fillStyle="rgba(255,246,224,.35)",t.fillRect(n*.27,-n*.13,n*.2,n*.03),t.restore(),c(),t.lineWidth=11,t.lineJoin="round",t.strokeStyle=st,t.stroke(),t.restore()}),t.lineWidth=7,t.strokeStyle="rgba(23,18,15,.8)",t.beginPath(),t.arc(0,0,n*.25,0,7),t.stroke(),t.globalCompositeOperation="destination-out";for(let a=0;a<260;a++){let o=s()*7,l=n*(.25+s()*.25);t.globalAlpha=.6,t.beginPath(),t.ellipse(Math.cos(o)*l,Math.sin(o)*l,2+s()*9,1+s()*4,s()*3,0,7),t.fill()}}),e=new Le(new ut(7.6,7.6),pr(new Qt({map:i,transparent:!0,alphaTest:.35,polygonOffset:!0,polygonOffsetFactor:-1}),{room:!0}));e.rotation.x=-Math.PI/2,e.position.y=.008,St.add(e)}Yt.rotunda(yr);var Go=new ct;Go.position.set(0,3.6,0);St.add(Go);function Ax(){ni.forEach((i,e)=>{let t=Tu(640,320,i.name,sn[e],{seed:e+11,size:150}),n=new Le(new ut(1.7,.85),new et({map:t,toneMapped:!1})),s=new Le(new pt(1.76,.91,.05),Yt.M.steel);s.position.z=-.028,n.add(s);for(let o of[-.7,.7]){let l=new Le(new bt(.014,.014,3.2,5),Yt.M.dark);l.position.set(o,2.02,-.02),n.add(l)}let r=new Le(n.geometry,n.material);r.rotation.y=Math.PI,r.position.z=-.056,r.userData.branch=e,n.add(r),No.push(r);let a=e/4*Math.PI*2;n.position.set(Math.sin(a)*1.25,e%2?.18:-.18,Math.cos(a)*1.25),n.rotation.y=a,n.userData.branch=e,Go.add(n),No.push(n)})}Ax();var Au=new Le(new bt(1.7,1.85,.16,40),Yt.M.stone);Au.position.y=.08;St.add(Au);function Hn(i,e,t){return new Le(new ut(i,e),t)}var Dn=[];ni.forEach((i,e)=>{let t=yr[e].v.clone(),n=new P(-t.z,0,t.x),s=i.pieces.length,r=i.feature&&i.feature.kind,a=kn+3.2+Math.ceil(s/2)*mr*2-mr+3.6+(r==="arcade"?2.4:r?.8:0),o=kn-.5,l=a-o,c=t.clone().multiplyScalar(o+l/2),h=Math.atan2(-t.x,-t.z),d=new ct;d.position.copy(c),d.rotation.y=h,St.add(d);let f=Yt.corridorMats(e,l);Hl.add(f.wall),Hl.add(f.end);let u=Hn(It,l,f.floor);u.rotation.x=-Math.PI/2,d.add(u),Yl.push(u);let g=Hn(l,It,f.ceil);g.rotation.set(Math.PI/2,0,Math.PI/2),g.position.y=ln,d.add(g);for(let C of[-1,1]){let B=Hn(l,ln,f.wall);B.rotation.y=-C*Math.PI/2,B.position.set(C*It/2,ln/2,0),d.add(B)}let _=Hn(It,ln,f.end);_.position.set(0,ln/2,-l/2),d.add(_);let p=[],m=r?It*.36:It*.86,M=Hn(m,m/4,new et({map:pu(i),toneMapped:!1}));M.position.set(0,r?ln-.78:ln*.62,-l/2+(r==="video"?.5:.1)),d.add(M);let v=Hn(It*.78,It*.78/4,new et({map:pu(i),toneMapped:!1,transparent:!0})),A=t.clone().multiplyScalar(kn-.5);v.position.set(A.x,ln+(ki-ln)/2-.05,A.z);let N=new Le(Yt.box(It*.78+.1,It*.195+.1,.08),Yt.M.beam);N.position.z=-.045,v.add(N),v.rotation.y=h,v.userData.branch=e,St.add(v),No.push(v);let L=1;for(let C=0;C<L;C++){let B=new Es(new We(sn[e].pop).lerp(new We(16773336),.65),11,l*.8,1.1);B.position.set(0,ln-.5,0),d.add(B)}Dn.push({branch:i,bi:e,d:t,side:n,start:o,L:a,len:l,grp:d,yaw:h,endStop:a-(r==="arcade"?2.3:.8)}),i.pieces.forEach((C,B)=>{let S=B%2===0?-1:1,T=kn+3.2+Math.floor(B/2)*mr*2+(S>0?mr:0),W=l/2-(T-o),ne=C.w/C.h,J=2.5,I=2.3,V=J,Y=J/ne;Y>I&&(Y=I,V=I*ne);let se=new ct;se.position.set(S*(It/2-.06),1.85,W),se.rotation.y=-S*Math.PI/2,d.add(se),Yt.pictureLamp(se,V,Y),se.add(Yt.frame(V,Y)),p.push([S,W,V]);let oe=new et({color:2238515,toneMapped:!1}),$=new Le(new ut(V,Y),oe);$.position.z=.056,$.scale.set(1-.05/V,1-.05/Y,1),se.add($);let le=new Le(new pt(.9,.225,.02),new et({map:Sx(C),toneMapped:!1}));le.position.set(V/2-.45+.1,-Y/2-.34,.03),V<1.1&&(le.position.x=0),se.add(le);let he={p:C,branch:i,bi:e,i:B,pic:$,holder:se,w:V,h:Y,mat:oe,video:null,loaded:!1};$.userData.item=he,En.push(he),Ru(he)}),Yt.corridor(e,d,l,p,r),i.feature&&Rx(i,e,d,l)});function Ol(i,e,t,n,s,r){let a=new et({color:2238515,toneMapped:!1}),o=new Le(new ut(n,s),a);t.add(o);let l={p:r,branch:i,bi:e,i:-1,pic:o,holder:t,w:n,h:s,mat:a,video:null,loaded:!1,feature:r.kind};return o.userData.item=l,En.push(l),Ru(l),l}function Fl(i,e){return wu(640,200,i,e,i.length+5)}function Rx(i,e,t,n){let s=i.feature,r=-n/2,a=new We(sn[e].pop);if(s.kind==="video"){let l=5*s.h/s.w,c=new ct;c.position.set(0,2.1,r+.4),t.add(c),c.add(Yt.frame(5,l));let h=Ol(i,e,c,5,l,s);h.pic.position.z=.056,h.pic.scale.set(1-.06/5,1-.06/l,1);let d=Hn(1.6,.5,new et({map:Fl("reCUL","Extrait \xB7 regarde l\u2019\xE9cran pour lancer",i.accent),transparent:!0,toneMapped:!1}));d.position.set(0,-l/2-.38,.05),c.add(d)}else if(s.kind==="screen"){let l=3.5*s.h/s.w,c=new ct;c.position.set(0,2.15,r+.14),t.add(c);let h=new Le(new pt(3.5+.22,l+.22,.12),new Qt({color:5989488}));h.position.z=-.03,c.add(h);let d=new Le(new Pn(.025,16),new et({color:a}));d.position.set(0,-l/2-.06,.035),c.add(d);let f=Ol(i,e,c,3.5,l,s);f.pic.position.z=.035,f.play={url:s.url,title:s.title};let u=Hn(1.7,.53,new et({map:Fl(s.title,"Clique sur l\u2019\xE9cran pour ouvrir la d\xE9mo",i.accent),transparent:!0,toneMapped:!1}));u.position.set(-3.5/2+.95,-l/2-.42,.03),c.add(u)}else if(s.kind==="arcade"){let o=new ct;o.position.set(0,0,r+1.1),t.add(o);let l=1.36,c=.95,h=Vn(256,512,(J,I,V)=>{J.fillStyle=sn[e].main,J.fillRect(0,0,I,V),J.fillStyle=sn[e].deep,J.fillRect(0,V*.7,I,V*.3);let Y=vt(8);Mn(J,0,V*.55,I,V*.45,16,3,Y),J.fillStyle=sn[e].pop;for(let se=0;se<3;se++)J.beginPath(),J.moveTo(0,110+se*74),J.lineTo(I,40+se*74),J.lineTo(I,72+se*74),J.lineTo(0,142+se*74),J.closePath(),J.fill(),J.lineWidth=6,J.strokeStyle=st,J.stroke();J.lineWidth=12,J.strokeRect(0,0,I,V)}),d=new Qt({map:h}),f=new Qt({color:6963043});for(let J of[-1,1]){let I=new Le(new pt(.07,2.25,c),d);I.position.set(J*(l/2-.035),1.125,0),o.add(I)}let u=new Le(new pt(l,2.25,.06),f);u.position.set(0,1.125,-c/2+.03),o.add(u);let g=new Le(new pt(l-.14,.95,c-.25),f);g.position.set(0,.475,.1),o.add(g);let _=Hn(.24,.12,new et({map:Vn(128,64,(J,I,V)=>{J.fillStyle="#2a1636",J.fillRect(0,0,I,V),J.fillStyle="#ffcf4d",J.fillRect(52,14,24,36),J.fillStyle="#000",J.fillRect(61,20,6,24)})}));_.position.set(0,.6,c/2-.149),o.add(_);let p=new Le(new pt(l-.14,.1,.52),new Qt({color:14725194}));p.position.set(0,1.02,c/2-.12),p.rotation.x=.28,o.add(p);let m=new Le(new bt(.018,.018,.16,12),new Qt({color:4867408}));m.position.set(-.32,1.13,c/2-.1),o.add(m);let M=new Le(new Ln(.05,16,12),new Qt({color:15222076,emissive:3803656}));M.position.set(-.32,1.22,c/2-.1),o.add(M),[16764749,6279368,15764400].forEach((J,I)=>{let V=new Le(new bt(.04,.04,.03,20),new Qt({color:J,emissive:new We(J).multiplyScalar(.25)}));V.position.set(.08+I*.13,1.09,c/2-.1+I%2*.05),V.rotation.x=.28,o.add(V)});let v=new ct;v.position.set(0,1.58,.05),v.rotation.x=-.16,o.add(v);let A=l-.26,N=A*9/16,L=new Le(new pt(l-.14,N+.16,.06),new Qt({color:3814208}));L.position.z=-.035,v.add(L);let C=Ol(i,e,v,A,N,s);C.pic.position.z=.002,C.play={url:s.url,title:s.title};let B=new Le(new pt(l,.34,.36),[f,f,f,f,new et({toneMapped:!1,map:Vn(1024,256,(J,I,V)=>{let Y=J.createLinearGradient(0,0,I,0);Y.addColorStop(0,"#8f3560"),Y.addColorStop(.5,"#e0698c"),Y.addColorStop(1,"#8f3560"),J.fillStyle=Y,J.fillRect(0,0,I,V),J.font=`400 130px ${_r}`,J.textAlign="center",J.textBaseline="middle",J.lineWidth=14,J.strokeStyle="#14081c",J.strokeText("JEU ANNIV MALO",I/2,V/2+6),J.fillStyle="#ffe14d",J.fillText("JEU ANNIV MALO",I/2,V/2+6)})}),f]);B.position.set(0,2.25-.17+.02,c/2-.2),o.add(B);let S=new Le(new pt(l,.06,c),f);S.position.set(0,2.28,0),o.add(S);let T=new Le(new ut(2.2,1.7),Yt.shadowMat);T.rotation.x=-Math.PI/2,T.position.set(0,.013,.1),o.add(T);let W=Hn(1.6,.5,new et({map:Fl(s.title,"Clique sur l\u2019\xE9cran pour jouer",i.accent),transparent:!0,toneMapped:!1}));W.position.set(2.15,2.3,r+.05),t.add(W);let ne=new Es(15764400,6,6,1.5);ne.position.set(0,2.6,r+2.6),t.add(ne)}}function Ru(i){let{p:e}=i,t=e.type==="video"?e.poster:e.src;Eu.load(t,n=>{n.colorSpace=mt,n.anisotropy=Vo,e.pixel&&(n.magFilter=Rt),i.mat.map=n,i.mat.color.set(16777215),i.mat.needsUpdate=!0,i.tex=n,i.loaded=!0})}function kl(i){if(i.video||i.p.type!=="video")return i.video;let e=document.createElement("video");e.src=i.p.src,e.muted=!0,e.loop=!0,e.playsInline=!0,e.crossOrigin="anonymous",e.preload="auto";let t=new go(e);return t.colorSpace=mt,e.addEventListener("playing",()=>{i.mat.map=t,i.mat.needsUpdate=!0,Be&&Be.item===i&&(Be.front.material.map=t)}),i.video=e,i.vtex=t,e}function vr(i,e){let t=Math.hypot(i,e);if(t<2.1||Dt.blocked(i,e))return!1;for(let[n,s,r]of Yt.obstacles)if((i-n)**2+(e-s)**2<r*r)return!1;if(t<Un-.7)return!0;for(let n of Dn){let s=i*n.d.x+e*n.d.z,r=i*n.side.x+e*n.side.z;if(s>kn-1.5&&s<n.endStop&&Math.abs(r)<It/2-.7)return!0}return!1}var en=new Set;addEventListener("keydown",i=>{if(!(i.target.closest&&i.target.closest("input, textarea"))){if(cn){i.code==="Escape"&&Mr();return}if(Dt.onKey(i.code)){i.preventDefault();return}en.add(i.code),i.code==="Escape"&&Be&&Ls(),Be&&(i.code==="ArrowRight"||i.code==="ArrowLeft")&&(Kl(i.code==="ArrowRight"?1:-1),i.preventDefault())}});addEventListener("keyup",i=>en.delete(i.code));addEventListener("blur",()=>en.clear());function $l(i,e){let t=Se.pos.clone(),n=i,s=e;for(let r=0;r<20&&!vr(n,s);r++)n=t.x+(n-t.x)*.85,s=t.z+(s-t.z)*.85;Se.target=new P(n,xr,s)}function Cx(i,e){Se.lookTarget=Math.atan2(-(i-Se.pos.x),-(e-Se.pos.z))}function jl(i){let e=Dn[i],t=e.d.clone().multiplyScalar(kn+1.6);Be&&Ls(!0),cn&&Mr(),$l(t.x,t.z),Cx(e.d.x*100,e.d.z*100)}var Fo=new dr,Bo=new Me,pn=null;ii.addEventListener("pointerdown",i=>{ii.setPointerCapture(i.pointerId),pn={x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY,t:performance.now(),moved:0,id:i.pointerId},Be&&Be.vel.set(0,0)});ii.addEventListener("pointermove",i=>{if(!pn||pn.id!==i.pointerId){Px(i);return}let e=i.clientX-pn.x,t=i.clientY-pn.y;if(pn.x=i.clientX,pn.y=i.clientY,pn.moved+=Math.abs(e)+Math.abs(t),Be)Be.rotY+=e*.008,Be.rotX+=t*.008,Be.rotX=Math.max(-1.2,Math.min(1.2,Be.rotX)),Be.vel.set(e*.008,t*.008);else{let n=Mi?.005:.0032;Se.yaw+=e*n,Se.pitch=Math.max(-1.1,Math.min(1.1,Se.pitch+t*n)),Se.lookTarget=null}});ii.addEventListener("pointerup",i=>{if(!pn)return;let e=pn.moved<8&&performance.now()-pn.t<600;pn=null,e&&Lx(i)});ii.addEventListener("wheel",i=>{if(Be){Be.dist=Math.max(Be.minDist*.6,Math.min(Be.minDist*1.8,Be.dist*(1+i.deltaY*.001))),i.preventDefault();return}let e=new P(-Math.sin(Se.yaw),0,-Math.cos(Se.yaw)),t=Se.pos.clone().addScaledVector(e,-i.deltaY*.004);vr(t.x,t.z)&&(Se.pos.copy(t),Se.target=null),i.preventDefault()},{passive:!1});var mu=null;function Cu(i){Bo.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),Fo.setFromCamera(Bo,tt);let e=[...En.map(n=>n.pic),...No,...Dt.meshes,...Yl];return Fo.intersectObjects(e,!1)[0]}function Px(i){if(Be||Mi)return;let e=Cu(i),t=e&&(e.object.userData.item||e.object.userData.branch!==void 0||e.object.userData.phone&&Dt.stage==="ringing")?e.object:null;t!==mu&&(mu=t,ii.style.cursor=t?"pointer":"grab")}function Lx(i){if(Be){Bo.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),Fo.setFromCamera(Bo,tt),Fo.intersectObject(Be.group,!0).length||Ls();return}let e=Cu(i);if(e){if(e.object.userData.item){let t=e.object.userData.item;t.play?Ho(t):Xo(t);return}if(e.object.userData.branch!==void 0){jl(e.object.userData.branch);return}if(e.object.userData.phone){Dt.answer();return}$l(e.point.x,e.point.z)}}var Be=null,Wo=new mi,bn=new Le(new ut(200,200),new et({color:2759979,transparent:!0,opacity:0,depthWrite:!1}));bn.renderOrder=-1;Wo.add(bn);Zt.autoClear=!1;var gr=Je("#panel");function Xo(i){let{w:e,h:t,p:n}=i,s=e/t,r=new ct,a=.05,o=new Le(new ut(e,t),new et({map:i.mat.map,toneMapped:!1}));o.position.z=a/2+.001;let l=new Le(new ut(e,t),new et({map:Tx(n,i.branch,s),toneMapped:!1}));l.rotation.y=Math.PI,l.position.z=-a/2-.001;let c=new Le(new pt(e,t,a),new et({color:new We(i.branch.grad[1])}));r.add(c,o,l),Wo.add(r),i.pic.updateWorldMatrix(!0,!1),i.pic.getWorldPosition(r.position),i.pic.getWorldQuaternion(r.quaternion),i.pic.visible=!1;let h=tt.fov*Math.PI/180,d=2*Math.tan(h/2),f=d*tt.aspect,u=innerWidth>=900?468/innerWidth:0,g=innerWidth<700?.88:(1-u)*.72,_=innerWidth<700?.48:.64,p=Math.max(t/(d*_),e/(f*g));Be={side:u,item:i,group:r,front:o,back:l,rotX:0,rotY:0,vel:new Me,dist:p,minDist:p,t:0,fromPos:r.position.clone(),fromQuat:r.quaternion.clone(),closing:!1,sway:0},n.type==="video"&&kl(i).play().catch(()=>{}),Ix(i)}function Ls(i){!Be||Be.closing||(Be.closing=!0,Be.t=i?1:0,Be.fromPos=Be.group.position.clone(),Be.fromQuat=Be.group.quaternion.clone(),gr.hidden=!0,gr.classList.remove("on"),document.body.classList.remove("inspecting"))}function Kl(i){if(!Be)return;let{item:e}=Be,t=En.filter(s=>s.bi===e.bi),n=t[(t.indexOf(e)+i+t.length)%t.length];Pu(),Xo(n),Be.t=.55}function Pu(){if(!Be)return;let{item:i,group:e}=Be;Wo.remove(e),e.traverse(t=>{t.geometry&&t.geometry.dispose()}),Be.back.material.map.dispose(),i.pic.visible=!0,i.board&&Dt.boardClosed(),i.video&&!Iu(i)&&i.video.pause(),Be=null}function Ix(i){let{p:e,branch:t}=i;Je("#p-branch").textContent=t.name,Je("#p-title").textContent=e.title,Je("#p-prev").hidden=Je("#p-next").hidden=!!i.board,Je("#p-caption").textContent=e.caption,Je("#p-text").textContent=e.text&&e.text!==e.caption?e.text:"";let n=Je("#p-yt");n.hidden=!e.youtube,e.youtube&&(n.href=e.youtube);let s=Je("#p-sound");s.hidden=e.type!=="video",s.textContent=i.video&&!i.video.muted?"Couper le son":"Activer le son",gr.style.setProperty("--accent",sn[i.bi]?sn[i.bi].main:sn[1].main),gr.hidden=!1,document.body.classList.add("inspecting"),requestAnimationFrame(()=>gr.classList.add("on"))}Je("#p-close").addEventListener("click",()=>Ls());Je("#p-prev").addEventListener("click",()=>Kl(-1));Je("#p-next").addEventListener("click",()=>Kl(1));Je("#p-sound").addEventListener("click",i=>{let e=Be&&Be.item.video;e&&(e.muted=!e.muted,Be.item.noSound=e.muted,e.muted||e.play().catch(()=>{}),i.currentTarget.textContent=e.muted?"Activer le son":"Couper le son")});Je("#p-flip").addEventListener("click",()=>{Be&&(Be.rotY+=Math.PI)});var Dx=Je("#branches");ni.forEach((i,e)=>{let t=document.createElement("button");t.type="button",t.textContent=i.name,t.style.setProperty("--g",sn[e].main),t.addEventListener("click",()=>jl(e)),Dx.appendChild(t)});var Lu=Je("#mini"),nt=Lu.getContext("2d");function Ux(){let i=Lu.width,e=i/2/44;nt.clearRect(0,0,i,i),nt.save(),nt.translate(i/2,i/2),nt.lineWidth=5,nt.strokeStyle=st,nt.lineJoin="round",Dn.forEach(t=>{nt.save(),nt.rotate(Math.atan2(t.d.z,t.d.x)),nt.fillStyle=sn[t.bi].main,nt.beginPath(),nt.rect(kn*e-2,-It/2*e,(t.L-kn)*e+2,It*e),nt.fill(),nt.stroke(),nt.restore()}),nt.fillStyle="#e2bf86",nt.beginPath(),nt.arc(0,0,Un*e,0,Math.PI*2),nt.fill(),nt.stroke(),nt.rotate(0),nt.translate(Se.pos.x*e,Se.pos.z*e),nt.rotate(-Se.yaw),nt.scale(1.5,1.5),nt.fillStyle="#c33a2f",nt.beginPath(),nt.moveTo(0,-7),nt.lineTo(5,5),nt.lineTo(0,2.5),nt.lineTo(-5,5),nt.closePath(),nt.lineWidth=3.5,nt.stroke(),nt.fill(),nt.restore()}var Nx=new wo,Cs=new P,Ox=new nn,gu=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Iu(i){return Cs.copy(i.holder.getWorldPosition(new P)),Cs.distanceTo(Se.pos)<7.5}var cn=null,zo=Je("#play"),yi=Je("#play-frame"),Vl=!1;function Fx(i){let{w:e,h:t,pic:n}=i;n.updateWorldMatrix(!0,!1);let s=1/0,r=1/0,a=-1/0,o=-1/0;for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let h=new P(l*e/2,c*t/2,0).applyMatrix4(n.matrixWorld).project(tt),d=(h.x+1)/2*innerWidth,f=(1-h.y)/2*innerHeight;s=Math.min(s,d),a=Math.max(a,d),r=Math.min(r,f),o=Math.max(o,f)}return{x:s,y:r,w:a-s,h:o-r}}function Ho(i){Be&&Ls(!0);let{pic:e,w:t,h:n}=i;e.updateWorldMatrix(!0,!1);let s=e.getWorldPosition(new P),r=new P(0,0,1).applyQuaternion(e.getWorldQuaternion(new nn));r.y=0,r.normalize();let a=tt.fov*Math.PI/180,o=2*Math.tan(a/2),l=o*tt.aspect,c=innerWidth<700?.96:.8,h=Math.max(t/(l*c),n/(o*.82)),d=s.clone().addScaledVector(r,h),f=Math.atan2(-(s.x-d.x),-(s.z-d.z)),u=Math.atan2(s.y-xr,h);Se.target=null,Se.lookTarget=null,Se.fly={t:0,from:Se.pos.clone(),to:new P(d.x,xr,d.z),y0:Se.yaw,y1:Se.yaw+Math.atan2(Math.sin(f-Se.yaw),Math.cos(f-Se.yaw)),p0:Se.pitch,p1:u,item:i},document.body.classList.add("playing-in")}function Bx(i){cn={item:i},i.feature&&Dt.playOpened(i.feature),Je("#play-title").textContent=i.p.title;let e=new URL(i.play.url,location.href).href;yi.dataset.src!==e&&(yi.src=e,yi.dataset.src=e),Du(),zo.hidden=!1,requestAnimationFrame(()=>zo.classList.add("on")),setTimeout(()=>{try{yi.focus(),yi.contentWindow&&yi.contentWindow.focus()}catch{}},60)}function Du(){if(!cn)return;let i=Fx(cn.item),e=8,t=Math.max(e,i.x),n=Math.max(e+48,i.y),s=Je("#play-box");s.style.left=t+"px",s.style.top=n+"px",s.style.width=Math.min(innerWidth-e-t,i.w)+"px",s.style.height=Math.min(innerHeight-e-n,i.h)+"px"}function Mr(){if(!cn)return;let i=cn.item;cn=null,i&&i.feature&&Dt.playClosed(i.feature),zo.classList.remove("on"),zo.hidden=!0,yi.src="about:blank",yi.dataset.src="",document.body.classList.remove("playing-in"),ii.focus&&ii.focus()}Je("#play-close").addEventListener("click",Mr);addEventListener("message",i=>{i.data&&i.data.type==="arcade-exit"&&Mr()});function xu(i){let t=i.pic.getWorldPosition(new P).sub(tt.position),n=t.length(),s=new P(0,0,-1).applyQuaternion(tt.quaternion);return{on:n<46&&s.dot(t.normalize())>.8,dist:n}}var Ot=ru({scene:St,camera:tt,renderer:Zt,reduceMotion:vi}),Hi=null,Ql=Eu.load("media/hsc-planche.jpg",i=>{i.colorSpace=mt});Ql.colorSpace=mt;Ql.anisotropy=Vo;function zx(){let i=En.find(o=>o.bi===1&&o.i===0),e=Dn[1],t=i.holder.getWorldPosition(new P),n=t.x*e.d.x+t.z*e.d.z,r=e.d.clone().multiplyScalar(n).clone().sub(t);r.y=0,r.normalize();let a=t.clone().addScaledVector(r,1.35);return a.y=0,{stand:a,look:t}}function Hx(){if(!Hi){let e=ni[1],t=2.1,n=1.4,s=new et({color:16777215,toneMapped:!1,map:Ql}),r=new Le(new ut(t,n),new et({transparent:!0,opacity:0,depthWrite:!1}));St.add(r),Hi={p:{title:"Hidden Side Club",caption:"Projet freelance \xB7 identit\xE9 visuelle. La planche r\xE9unit le logo et les cartes de visite.",text:"Une commande d\u2019un ami pour son disquaire ind\xE9pendant, sp\xE9cialis\xE9 dans la revente de vinyles. Le motif d\u2019ellipses qui traverse le lettrage rappelle les sillons d\u2019un disque. Apr\xE8s plusieurs d\xE9clinaisons de couleurs, la version blanche sur fond noir a \xE9t\xE9 retenue.",type:"img"},branch:e,bi:1,i:-1,pic:r,holder:r,w:t,h:n,mat:s,board:!0}}let i=Ot.chest();Hi.pic.position.copy(i),Hi.pic.lookAt(tt.position.x,i.y,tt.position.z),Hi.pic.scale.setScalar(.35),Hi.pic.updateMatrixWorld(),Xo(Hi)}Je("#cc-yt").href=Je("#yt-link").href=ni[0].feature&&ni[0].feature.youtube||"https://www.youtube.com/watch?v=GMNSsGDrXck";var Uu=[];St.traverse(i=>{i.isMesh&&Hl.has(i.material)&&Uu.push(i)});var Bl=new dr,Uo={t:-1,v:!1};function kx(){let i=performance.now();if(i-Uo.t<150)return Uo.v;Uo.t=i;let e=!1;if(Dt.uvOn&&Ot.k>.9){let t=Ot.ghost.position.clone();t.y=1.5;let n=t.clone().sub(tt.position),s=n.length();n.normalize();let r=new P(0,0,-1).applyQuaternion(tt.quaternion);s<32&&r.dot(n)>Math.cos(.3)&&(Bl.set(tt.position,n),Bl.far=s,e=Bl.intersectObjects(Uu,!1).length===0)}return Uo.v=e,e}var Dt=su({scene:St,camera:tt,canvasTexture:Vn,FONT:Ps,hemi:Mu,centerLight:Jl,$:Je,reduceMotion:vi,mode:Xl,onToggle:i=>Ot.toggle(i),story:{onLampFirst:()=>{let i=new P(-Math.sin(Se.yaw),0,-Math.cos(Se.yaw)),e=null;for(let n of[3,2.5,2]){let s=Se.pos.clone().addScaledVector(i,n);if(vr(s.x,s.z)){e=s;break}}e||(e=Se.pos.clone().addScaledVector(i,1.6)),Ot.spawn(e,Se.pos);let t=zx();Ot.goTo(t.stand,t.look,[{t:"face",x:Se.pos.x,z:Se.pos.z,d:3.6}])},onSecondPhase:()=>{let i=En.find(r=>r.feature==="video"),e=Dn[i.bi],t=i.pic.getWorldPosition(new P),n=t.clone().addScaledVector(e.d,-2.6).addScaledVector(e.side,1.1);n.y=0;let s=Ot.lookAt||t;Ot.goTo(n,t,[{t:"waitSeen",x:s.x,z:s.z}])},onThirdPhase:()=>{let i=En.find(r=>r.feature==="screen"),e=Dn[i.bi],t=i.pic.getWorldPosition(new P),n=t.clone().addScaledVector(e.d,-2.6).addScaledVector(e.side,-1.1);n.y=0;let s=Ot.lookAt||t;Ot.goTo(n,t,[{t:"waitSeen",x:s.x,z:s.z}])},openDemo:()=>{let i=En.find(e=>e.feature==="screen");i&&!cn&&Ho(i)},onFourthPhase:()=>{let i=En.find(r=>r.feature==="arcade"),e=Dn[i.bi],t=i.pic.getWorldPosition(new P),n=t.clone().addScaledVector(e.d,-2.2).addScaledVector(e.side,1.1);n.y=0;let s=Ot.lookAt||t;Ot.goTo(n,t,[{t:"waitSeen",x:s.x,z:s.z}])},openGame:()=>{let i=En.find(e=>e.feature==="arcade");i&&!cn&&Ho(i)},nearDesignEnd:i=>{let e=Dn[1],t=i.x*e.d.x+i.z*e.d.z,n=i.x*e.side.x+i.z*e.side.z;return t>e.L-6&&Math.abs(n)<It/2},ghost:()=>({arrived:Ot.arrived,pos:Ot.ghost.position}),openBoard:Hx}});Ot.setSeenCheck(kx);Xl==="parallel"&&(Je("#uv-tuto p").innerHTML=(Mi?"<b>Touche le bouton lampe pour l\u2019allumer.</b>":"<b>Appuie sur F pour allumer la lampe.</b>")+"<br>Elle montre une projection de la personne dont on sonde la m\xE9moire.",Je("#uv-btn").setAttribute("aria-label","Lampe (touche F)"));if(Mi){let i=Je("#board-btn kbd");i&&i.remove();let e=Je("#demo-btn kbd");e&&e.remove(),Je("#uv-tuto kbd").textContent="\u25C9",Xl==="uv"&&(Je("#uv-tuto p").innerHTML="<b>Touche le bouton lampe pour allumer ta lampe UV.</b><br>Elle r\xE9v\xE8le les indices invisibles \xE0 l\u2019\u0153il nu.")}var _u=0;function Nu(){let i=Nx.getDelta(),e=Math.min(.05,i);if(Se.fly){let n=Se.fly;n.t=Math.min(1,n.t+e/(vi?.25:1.1));let s=gu(n.t);Se.pos.lerpVectors(n.from,n.to,s),Se.yaw=n.y0+(n.y1-n.y0)*s,Se.pitch=n.p0+(n.p1-n.p0)*s,n.t>=1&&(Se.fly=null,tt.position.copy(Se.pos),tt.rotation.set(Se.pitch,Se.yaw,0),tt.updateMatrixWorld(),Bx(n.item))}else if(!Be&&!cn){let n=(en.has("KeyW")||en.has("KeyZ")||en.has("ArrowUp")?1:0)-(en.has("KeyS")||en.has("ArrowDown")?1:0),s=(en.has("KeyD")?1:0)-(en.has("KeyA")||en.has("KeyQ")?1:0),r=(en.has("ArrowRight")?1:0)-(en.has("ArrowLeft")?1:0);if(r&&(Se.yaw-=r*1.9*e,Se.lookTarget=null),n||s){Se.target=null;let a=(en.has("ShiftLeft")||en.has("ShiftRight")?6.5:3.6)*e,o=new P(-Math.sin(Se.yaw),0,-Math.cos(Se.yaw)),l=new P(Math.cos(Se.yaw),0,-Math.sin(Se.yaw)),c=o.multiplyScalar(n).add(l.multiplyScalar(s)).normalize().multiplyScalar(a);vr(Se.pos.x+c.x,Se.pos.z)&&(Se.pos.x+=c.x),vr(Se.pos.x,Se.pos.z+c.z)&&(Se.pos.z+=c.z)}}if(Se.target){Cs.copy(Se.target).sub(Se.pos),Cs.y=0;let n=Cs.length();n<.05?Se.target=null:Se.pos.addScaledVector(Cs.normalize(),Math.min(n,Math.max(1.2,n*2.2)*e))}if(Se.lookTarget!=null){let n=Se.lookTarget-Se.yaw;n=Math.atan2(Math.sin(n),Math.cos(n)),Se.yaw+=n*Math.min(1,e*3.5),Se.pitch+=(-.04-Se.pitch)*Math.min(1,e*3),Math.abs(n)<.002&&(Se.lookTarget=null)}let t=!vi&&(Se.target||en.size)&&!Be?Math.sin(performance.now()*.009)*.015:0;tt.position.set(Se.pos.x,xr+t,Se.pos.z),tt.rotation.set(Se.pitch,Se.yaw,0),tt.updateMatrixWorld();for(let n of En){if(n.p.type!=="video")continue;if(n.feature==="video"){let r=xu(n),a=Dn[n.bi],o=Se.pos.x*a.d.x+Se.pos.z*a.d.z,l=Se.pos.x*a.side.x+Se.pos.z*a.side.z,c=o>kn-.3&&Math.abs(l)<It/2;if(r.on&&c&&!cn||Be&&Be.item===n){let d=kl(n),f=Math.max(.08,Math.min(1,1.2-r.dist/14));Vl&&d.muted&&!n.noSound&&(d.muted=!1),d.volume=(Be&&Be.item===n?1:f)*(Dt.ducking?.14:1),d.paused&&d.play().catch(()=>{n.noSound=!0,d.muted=!0,d.play().catch(()=>{})})}else n.video&&!n.video.paused&&n.video.pause();continue}if(Iu(n)||Be&&Be.item===n){let r=kl(n);if(/robot-final/.test(n.p.src)){let a=xu(n),o=Be&&Be.item===n||a.on&&!Be&&!cn;o&&Vl&&r.muted&&!n.noSound&&(r.muted=!1),!o&&!r.muted&&(r.muted=!0),r.volume=(Be&&Be.item===n?1:Math.max(.1,Math.min(1,1.3-a.dist/8)))*(Dt.ducking?.14:1)}r.paused&&r.play().catch(()=>{n.noSound=!0,r.muted=!0,r.play().catch(()=>{})})}else n.video&&!n.video.paused&&n.video.pause()}if(Be){let n=Be;n.t=Math.min(1,n.t+e/(vi?.2:.75));let s=gu(n.t);pn||(n.rotY+=n.vel.x,n.rotX=Math.max(-1.2,Math.min(1.2,n.rotX+n.vel.y)),n.vel.multiplyScalar(.92),n.vel.lengthSq()<1e-6&&!vi&&!n.closing&&(n.sway+=e));let r=2*Math.tan(tt.fov*Math.PI/360)*n.dist,a=n.side*.5*r*tt.aspect,o=innerWidth<700?r*.16:0,l=new P(a,o,-n.dist).applyQuaternion(tt.quaternion).add(tt.position),c=vi?0:Math.sin(n.sway*.8)*.06,h=tt.quaternion.clone().multiply(Ox.setFromEuler(new Qn(n.rotX,n.rotY+c,0,"YXZ")));if(!n.closing)n.group.position.lerpVectors(n.fromPos,l,s),n.group.quaternion.slerpQuaternions(n.fromQuat,h,s),n.t>=1&&(n.fromPos.copy(l),n.fromQuat.copy(h),n.group.position.copy(l),n.group.quaternion.copy(h)),bn.material.opacity=.96*s;else{let d=n.item.pic.getWorldPosition(new P),f=n.item.pic.getWorldQuaternion(new nn);n.group.position.lerpVectors(n.fromPos,d,s),n.group.quaternion.slerpQuaternions(n.fromQuat,f,s),bn.material.opacity=.96*(1-s),n.t>=1&&Pu()}}else bn.material.opacity>0&&(bn.material.opacity=Math.max(0,bn.material.opacity-e*2));bn.visible=bn.material.opacity>.001,(_u+=e)>.05&&(_u=0,Ux()),vi||(Go.rotation.y+=e*.06),Dt.update(e,Se.pos),Ot.update(e),bn.position.copy(tt.position).add(new P(0,0,-30).applyQuaternion(tt.quaternion)),bn.quaternion.copy(tt.quaternion),Zt.clear(),Zt.render(St,tt),Ot.renderLineArt(),!Wl&&Dt.stage==="call"&&Fu(),(Be||bn.visible)&&(Zt.clearDepth(),Zt.render(Wo,tt)),Vx(i),requestAnimationFrame(Nu)}var Nt={sum:0,n:0,slow:0,before:0,off:!1},vu=i=>{Zt.setPixelRatio(i),Zt.setSize(innerWidth,innerHeight)};function Vx(i){if(Nt.off||i>.4||!Gl||document.hidden||window.__fixedRes||(Nt.sum+=i,++Nt.n<60))return;let e=Nt.sum/Nt.n,t=Zt.getPixelRatio();if(Nt.sum=Nt.n=0,Nt.before){if(e>Nt.before*.85){vu(Nt.ratio),Nt.off=!0;return}Nt.before=0}Nt.slow=e>.034?Nt.slow+1:0,Nt.slow>=3&&t>.8&&(Nt.slow=0,Nt.before=e,Nt.ratio=t,vu(Math.max(.8,t-.3)))}addEventListener("resize",()=>{tt.aspect=innerWidth/innerHeight,tt.updateProjectionMatrix(),Zt.setSize(innerWidth,innerHeight),Du()});Su.onProgress=(i,e,t)=>{Je("#bar").style.setProperty("--p",e/t)};var Gl=!1;function Ou(){Gl||(Gl=!0,Je("#bar").style.setProperty("--p",1),requestAnimationFrame(()=>requestAnimationFrame(()=>{Je("#intro").classList.add("gone"),setTimeout(()=>{Je("#intro").hidden=!0},700),setTimeout(()=>Dt.start(),600),setTimeout(()=>{ko.hidden=!1,document.body.classList.add("told"),requestAnimationFrame(()=>ko.classList.add("on"))},1100)})))}var ko=Je("#bubble"),Wl=!1;function Fu(){if(Wl)return;Wl=!0,document.body.classList.remove("told"),ko.classList.remove("on"),setTimeout(()=>{ko.hidden=!0},400);let i=setInterval(()=>{Dt.stage!=="call"&&(clearInterval(i),Je("#hint").classList.add("on"),setTimeout(()=>Je("#hint").classList.remove("on"),8e3))},500)}Je("#bubble-ok").addEventListener("click",Fu);Su.onLoad=Ou;setTimeout(Ou,15e3);function Bu(){Vl=!0,Dt.unlock();for(let i of["pointerup","keydown"])removeEventListener(i,Bu,!0)}for(let i of["pointerup","keydown"])addEventListener(i,Bu,!0);Mi&&(Je("#hint").textContent="Glisse pour regarder \xB7 touche le sol pour avancer \xB7 touche une \u0153uvre pour l\u2019examiner");window.__gallery={renderer:Zt,scene:St,parallel:Ot,quest:Dt,enterPlay:Ho,exitPlay:Mr,get playing(){return cn},player:Se,corridors:Dn,art:En,openInspect:Xo,closeInspect:Ls,goBranch:jl,walkTo:$l,get inspect(){return Be}};{let i=Dt.meshes[Dt.meshes.length-1];i.material=Yt.M.beam;let e=new Le(new ut(1.25,1.25),Yt.shadowMat);e.rotation.x=-Math.PI/2,e.position.set(i.position.x,.02,i.position.z),St.add(e)}St.traverse(i=>{if(i.isMesh)for(let e of[].concat(i.material))(e.isMeshLambertMaterial||e.isMeshPhongMaterial)&&pr(e,{freq:i.userData.phone?70:24,vary:0,hatch:i.userData.phone?.8:1})});requestAnimationFrame(Nu);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
