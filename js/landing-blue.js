{
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const go=h=>{if(parent!==window)parent.postMessage({murafaqa:'enter',go:h},'*');else location.href='index.html#'+h};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
$('#ch').innerHTML=[['الإدارة',87],['الداعمة',80],['العادلة',73],['النشطة',73],['التوقعات',67],['التقدم',64],['الرقمية',53]].map(([x,v])=>`<div><i style="height:${v*.72}%"></i>${x}</div>`).join('');
/* ===== مسارات القيم: مكعبات رتيبة بلا تجاوز ===== */
const tr=(...k)=>{const n=k.length,x=k.map(a=>a[0]),y=k.map(a=>a[1]),d=[],m=Array(n).fill(0);for(let i=0;i<n-1;i++)d[i]=(y[i+1]-y[i])/(x[i+1]-x[i]);for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
 return t=>{if(t<=x[0])return y[0];if(t>=x[n-1])return y[n-1];let i=0;while(t>x[i+1])i++;const h=x[i+1]-x[i],u=(t-x[i])/h,u2=u*u,u3=u2*u;return y[i]*(2*u3-3*u2+1)+h*m[i]*(u3-2*u2+u)+y[i+1]*(3*u2-2*u3)+h*m[i+1]*(u3-u2)}};
const lin=(X,Y)=>t=>{if(t<=X[0])return Y[0];for(let i=0;i<X.length-1;i++)if(t<=X[i+1])return Y[i]+(Y[i+1]-Y[i])*(t-X[i])/(X[i+1]-X[i]);return Y.at(-1)};
const story=lin([0,2.5,3,10.5,11.1,18],[3.2,5.7,7,14.5,15.7,22.6]);
const K={dolly:tr([3.2,0],[3.6,.5],[4,2.4],[4.4,3.2],[5.4,3.5],[7,3.3],[8.4,0]),yaw:tr([3.2,0],[4.4,.18],[7,.18],[8.4,0]),hDrop:tr([3.2,0],[4.6,.25]),hAmp:tr([3.2,.35],[4.4,1.5],[7,1.5],[8.4,.4]),hCurl:tr([3.2,0],[4.6,.35]),hWall:tr([3.2,.47],[3.6,.48],[4.6,.53],[7,.55]),hSpread:tr([7,1],[8.4,.38]),hDens:tr([7,1],[8.4,.3]),hA:tr([7,1],[8.4,.6],[9.2,.6],[11.6,0]),hX:tr([9.2,0],[11.6,.5]),bead1:tr([3.2,.75],[3.4,1],[7.2,1],[8.2,0]),bok:tr([3.3,1],[4.6,0]),
line:tr([4.15,0],[4.6,1]),lineA:tr([4.15,0],[4.2,1],[8.6,1],[9.4,0]),
bRev:tr([4.6,0],[4.7,.2],[4.85,.38],[5,.52],[5.2,.68],[5.5,.86],[5.9,1]),bDroop:tr([5.9,2.2],[7,2],[7.6,.9],[8.2,.2],[9.2,.1]),bSpread:tr([4.6,1],[7,1.1],[8.2,1.8],[9.2,2.2]),bx:tr([4.6,.605],[7,.6],[9.2,1.08]),by:tr([7,.5],[9.2,.18]),bW:tr([7,2.8],[8.2,1.9]),bFoc:tr([7,2.8],[8,0]),bA:tr([4.55,0],[4.65,1],[10.4,1],[12,0]),bLen:tr([7,1],[9.2,1.7]),w2:tr([8.5,.38],[9.05,.44],[9.1,.49],[9.25,.52],[9.8,.58],[10.5,.62],[11.5,.7]),w2a:tr([8.5,0],[9.05,1]),w2s:tr([8.5,.16],[9.05,.02]),bead2:tr([8.55,0],[9,1],[10.4,1],[11.2,0]),
mRev:tr([9,0],[9.3,.2],[9.6,.45],[10,.8],[10.4,1]),mA:tr([9,0],[9.1,1],[18.2,1],[18.6,0]),mx:tr([9.1,.52],[9.8,.58],[10.5,.62],[11.5,.66],[13.4,.5]),my:tr([9,.5],[13.4,.42]),piv:tr([11.4,0],[13.4,.5]),roll:tr([9,0],[12,-.35],[12.4,-.52],[12.8,-.7],[13.1,-1.15],[13.4,-1.8],[13.7,-2.62],[14,-3.1],[14.5,-Math.PI]),r1:tr([9,.12],[10.4,.4],[12,.4],[13.4,.62],[14,1]),hg:tr([12.9,0],[14,1]),ring:tr([13.4,.62],[14,1],[14.8,1.18],[15.7,1.18],[16.4,.03]),tw:tr([13.2,.6],[14.5,2.75]),mW:tr([9,2],[13,2.4],[14,2.9],[16,2.2]),mFoc:tr([12.4,0],[13.2,5],[13.5,5],[14,0]),tube:tr([15.95,0],[16.6,1]),tS:tr([16,.7],[16.4,.82],[16.8,.98],[17.2,1.08],[17.6,1.22],[18,1.5],[18.4,1.9]),tZ:tr([16,0],[16.6,.6],[17,.9],[17.5,1.4],[18,3],[18.4,4.1]),tX:tr([16.2,0],[18.4,.7]),tT:tr([16.2,0],[18.4,.9]),
iA:tr([18.5,0],[18.75,1]),iIn:tr([18.6,.03],[18.8,.04],[19.2,.09],[19.6,.16],[20.2,.32]),iOut:tr([18.6,.05],[18.8,.09],[19.2,.19],[19.6,.45],[20.2,.95]),iT:tr([18.6,.8],[20.2,.5]),ph:tr([3.2,1],[4.3,0]),p2:tr([18.9,0],[20.6,1]),iy:tr([18.6,.5],[20.2,.4]),
heroT:tr([3.45,0],[4.1,1]),sbOut:tr([7,0],[7.9,1]),scOut:tr([15.75,0],[16.45,1]),d:tr([19.3,0],[20.2,.45],[21.4,.85],[22.6,1])};
const gLen=tr([.2,0],[.4,.26],[.6,.43],[1,.72],[1.5,.9],[2.1,1]),gDen=tr([.3,.3],[2,1]),gWall=tr([1.9,0],[3,1]);
/* ===== تفكك الحروف: نص واحد متصل حتى يبقى التشكيل العربي سليمًا ===== */
const AR='ابتجدرسصعفقكلمنهوي';const scr={};document.querySelectorAll('.b').forEach(b=>scr[b.id]=[...b.querySelectorAll('[data-s]')].map(e=>({e,x:e.textContent,done:-1})));
let sT={hero:null,sb:null,sc:null};
const scramble=(id,now)=>scr[id].forEach((o,j)=>{const k=RM?999:sT[id]==null?0:Math.floor(((now-sT[id])/1000-(j>1?.27:0))/.028);const c=Math.max(0,Math.min(o.x.length,k));if(c===o.done&&c===o.x.length)return;if(sT[id]==null&&!RM&&o.done===0)return;o.done=c;o.e.textContent=o.x.slice(0,c);if(c<o.x.length){const m=document.createElement('em');m.textContent=[...o.x.slice(c)].map(h=>h===' '?' ':AR[Math.random()*AR.length|0]).join('');o.e.append(m)}});
/* ===== WebGL2 ===== */
const cv=$('#gl'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
const COM=`#version 300 es
precision highp float;precision highp int;
uniform vec2 uH,uR;uniform float uD,uYaw,uT,uFoc,uDof,uN,uA,uDens;
uniform vec3 uO;uniform float uLen,uSpread,uS0,uLate,uAmp,uCurl,uDroop,uRev,uWall,uWA,uWS,uLens;
float h(int i,int k){uint x=uint(i)*747796405u+uint(k)*2891336453u+1u;x=((x>>((x>>28u)+4u))^x)*277803737u;x=(x>>22u)^x;return float(x&0xffffffu)/16777215.;}
vec4 sd(int i,int k){return vec4(h(i,k),h(i,k+1),h(i,k+2),h(i,k+3));}
vec4 proj(vec3 p){float c=cos(uYaw),s=sin(uYaw);p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);return vec4(p.xy*6./uH,0.,6.-uD-p.z);}
float th0(vec4 a,vec4 b){float u=a.x*2.-1.,v=sign(u)*pow(abs(u),.72);if(b.x<.55)v=(floor(v*3.5+.5)+(a.y-.5)*.35)/3.5;return v*uSpread*.5;}
float hd(float q,float t0,vec4 a,vec4 b){float u=q/uLen,bend=mix(1.-exp(-q/uS0),1.-exp(-q*q/(uS0*uS0)),uLate);
 float w=sin(q*mix(1.6,3.6,b.y)+a.w*6.283-uT*mix(.4,1.,b.w)*1.4)*mix(.06,.2,a.y)*uAmp*smoothstep(0.,.35,u);
 return clamp(t0*bend+w+uCurl*(1.-b.z)*t0*1.1*a.w*u-uDroop*u*mix(.45,1.15,b.z),-1.62,2.4);}
vec3 stp(float H,float az){return vec3(-cos(H)*cos(az),sin(H),cos(H)*sin(az));}
vec3 org(vec4 b){return uO+vec3(0.,0.,b.w>.965?uLens:0.);}
vec3 fan(float s,vec4 a,vec4 b){float t0=th0(a,b),az=(a.z-.5)*1.4,d=s/20.;vec3 p=vec3(0.);for(int k=0;k<20;k++)p+=stp(hd((float(k)+.5)*d,t0,a,b),az)*d;return org(b)+p;}
float rag(vec4 a){return (a.w-.5)*.035;}
`;
const VS=COM+`uniform int uMode;uniform float uW,uRoll,uPiv,uR0,uR1,uHg,uRing,uTw,uTube,uL,uS,uTX,uTT,uTZ,uIn,uOut,uTilt,uAsp;uniform vec3 uP[16];
out float vX,vT,vSx,vB,vRg;
vec3 cat(float t){float f=t*12.999;int i=int(f)+1;f=fract(f);vec3 a=uP[i-1],b=uP[i],c=uP[i+1],d=uP[i+2];return .5*(2.*b+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-a-3.*c+d)*f*f*f);}
vec3 P(float t,vec4 a,vec4 b,int id){
 if(uMode==0)return fan(t*uLen*mix(.72,1.,b.z)*uRev,a,b);
 if(uMode==1){
  float ord=floor(a.x*72.)/72.,ph=mix(a.x,ord,uHg)*6.2832,tt=t*uRev;
  float r=mix(uR0,uR1,pow(tt,1.5))*mix(.35+.65*sqrt(a.y),1.,uHg),an=ph+tt*1.2+uT*.12+sin(tt*5.+b.x*6.-uT*b.y)*.16*(1.-uHg);
  vec3 hn=vec3(-(tt-uPiv)*uL,cos(an)*r,sin(an)*r);
  float p1=ph+uT*.1;vec3 A=vec3(uPiv*uL,cos(p1)*uRing,sin(p1)*uRing),B=vec3((uPiv-1.)*uL,cos(p1+uTw)*uRing,sin(p1+uTw)*uRing);
  vec3 q=mix(hn,mix(A,B,t),uHg);float c=cos(uRoll),s=sin(uRoll);q=vec3(c*q.x-s*q.y,s*q.x+c*q.y,q.z)+uO;
  if(uTube>0.){vec3 m=cat(t),n=normalize(cat(min(t+.01,1.))-cat(max(t-.01,0.)));vec3 nn=normalize(vec3(-n.y,n.x,0.001)),bb=cross(n,nn);float g=a.x*6.2832+t*9.+uT*.25;m+=(nn*cos(g)+bb*sin(g))*.06*(.6+.4*b.x);
   m*=uS;float k=cos(uTT),l=sin(uTT);m=vec3(m.x,k*m.y-l*m.z,l*m.y+k*m.z)+vec3(uTX,-uTX*.35,uTZ);q=mix(q,m,smoothstep(0.,1.,uTube));}
  return q;}
 float an=(float(id)+a.x)/uN*6.2832+sin(uT*.3+b.x*6.)*.015,r=mix(uIn,uOut*mix(.72,1.1,b.z),t);vec3 q=vec3(cos(an)*r,sin(an)*r,-r*.35);float k=cos(uTilt),l=sin(uTilt);return vec3(q.x,k*q.y-l*q.z,l*q.y+k*q.z)+uO;}
void main(){int id=gl_InstanceID;vec4 a=sd(id,0),b=sd(id,4);float t=float(gl_VertexID/2)/96.,sd_=float(gl_VertexID%2)*2.-1.,e=1./96.;
 vec4 c=proj(P(t,a,b,id)),p0=proj(P(max(t-e,0.),a,b,id)),p1=proj(P(min(t+e,1.),a,b,id));
 vec2 d=(p1.xy/max(p1.w,.12)-p0.xy/max(p0.w,.12))*uR;d=length(d)<1e-4?vec2(1.,0.):normalize(d);
 float w=max(c.w,.12),w0=uW*6./w*(.55+.9*a.w),bl=abs(w-uFoc)*uDof,W=w0+bl;
 vec2 n=vec2(-d.y,d.x)*sd_*W*1.7/uR*2.;gl_Position=vec4((c.xy/w+n)*vec2(-1.,1.),0.,1.);if(c.w<.15)gl_Position=vec4(5.,5.,0.,1.);
 vX=sd_*1.7;vT=t;vSx=c.x/w*.5+.5;vRg=rag(a);
 float br=mix(.35,1.35,b.x*b.x)*pow(w0/W,1.15)*smoothstep(.15,.9,c.w)*uA;if(a.z*.999>uDens)br=0.;
 if(uMode==1&&uTube>0.){float g=a.x*6.2832+t*9.+uT*.25;float rim=cos(g)*cos(g);br*=mix(1.,mix(1.5,.12,rim),uTube);}
 vB=br;}`;
const FS=`#version 300 es
precision highp float;precision highp int;uniform float uWall,uWA,uWS,uFar;uniform int uMode;uniform vec3 cH,cG,cD,cV;in float vX,vT,vSx,vB,vRg;out vec4 o;
void main(){float x=vX*vX,g=exp(-x*2.4),c=exp(-x*14.);float t=vT;vec3 body=mix(mix(cG,cD,smoothstep(.12,.62,t)),cV,smoothstep(.6,1.,t)*uFar);
 float a=vB;if(uMode==0)a*=1.-smoothstep(.94,1.,t);if(uMode==1)a*=smoothstep(0.,.05,t)*(1.-smoothstep(.93,1.,t));if(uMode==2){a*=mix(1.1,.35,t);body=mix(cH*1.3,body,smoothstep(0.,.35,t));a*=1.-smoothstep(.9,1.,t);}
 float s=uWS;a*=mix(1.,mix(.16,1.,smoothstep(uWall+vRg-s,uWall+vRg+s,vSx)),uWA);
 o=vec4((body*g*.62+mix(body,cH,.7)*c*.8)*a,1.);}`;
const VB=COM+`uniform int uKind;uniform float uG,uPx;uniform vec4 uQ;out vec2 vP;out float vB;out float vK;
void main(){int id=gl_InstanceID;vec4 a,b;vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;vP=q;vK=0.;vec4 c=vec4(0.);float sz=0.,br=0.,r=h(id,20),r2=h(id,21),r3=h(id,22);
 if(uKind==0){int si=(id*7)%int(uN);a=sd(si,0);b=sd(si,4);float t0=th0(a,b),az=(a.z-.5)*1.4,L=uLen*mix(.72,1.,b.z)*uRev,d=L/28.;vec3 p=org(b),pp=p;float W=uWall+rag(a)-.008;bool hit=false;vec4 cc,cp=proj(p);float rt=.15+.6*r2;vec3 rp=p;
  for(int k=0;k<28;k++){p+=stp(hd((float(k)+.5)*d,t0,a,b),az)*d;cc=proj(p);float x0=cp.x/cp.w*.5+.5,x1=cc.x/max(cc.w,.1)*.5+.5;if(!hit&&x0>W&&x1<=W){float f=(x0-W)/(x0-x1);c=mix(cp,cc,f);hit=true;}if(float(k)/28.<rt)rp=p;cp=cc;}
  if(r<.62){if(!hit||a.z>uDens)return_: ;sz=hit&&a.z<=uDens?min((3.+r2*r2*10.)*6./max(c.w,.3),13.):0.;br=mix(.7,1.9,r3);c.x+=(r3-.5)*.012*c.w;if(r2>.93){sz=min(sz*7.,110.);br=.16;vK=1.;}}
  else{c=proj(rp);sz=min((2.+r2*3.)*6./max(c.w,.4),9.);br=.5*(.5+.5*sin(uT*(1.+r3*2.)+r*40.));if(c.x/c.w*.5+.5<uWall)br*=.2;}
  br*=uG;}
 else if(uKind==1){float x=mod(r*1.2-uT*.006*(.4+r2)+uQ.x*(.1+r3*.2),1.2)-.1,y=h(id,23)+sin(uT*.2+r*9.)*.02;c=vec4((x*2.-1.),(y*2.-1.),0.,1.);sz=10.+r2*r2*150.;br=.12*uG*(.4+r3);vK=1.;}
 else{c=proj(uO);sz=uQ.x;br=uG;vK=uQ.y;}
 sz*=uPx;gl_Position=vec4((c.xy/max(c.w,.1)+q*sz/uR*1.6)*vec2(-1.,1.),0.,1.);if(c.w<.15||sz<=0.)gl_Position=vec4(5.,5.,0.,1.);vB=br;}`.replace('if(!hit||a.z>uDens)return_: ;','');
const FB=`#version 300 es
precision highp float;in vec2 vP;in float vB,vK;uniform vec3 cH,cG,cD;out vec4 o;void main(){float r=dot(vP,vP);float g=vK>.5?(1.-smoothstep(.62,.95,sqrt(r)))*(.55+.45*smoothstep(.2,.8,r)):exp(-r*5.)+exp(-r*26.)*1.6;o=vec4(mix(cG,vK>.5?cD:cH,.5)*g*vB,1.);}`;
const VQ=`#version 300 es
out vec2 u;void main(){u=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(u*2.-1.,0.,1.);}`;
const FG=`#version 300 es
precision highp float;in vec2 u;uniform sampler2D t;uniform vec2 d;out vec4 o;void main(){vec3 c=texture(t,u).rgb*.227;float w[4]=float[4](.1946,.1216,.0541,.0162);for(int i=0;i<4;i++){vec2 k=d*float(i+1);c+=(texture(t,u+k).rgb+texture(t,u-k).rgb)*w[i];}o=vec4(c,1.);}`;
const FC=`#version 300 es
precision highp float;in vec2 u;uniform sampler2D t,b,e;uniform vec3 s;out vec4 o;void main(){vec3 c=texture(t,u).rgb+texture(b,u).rgb*.26+texture(e,u).rgb*.34;c=1.-exp(-c*.95);c=s+c*(1.-s);o=vec4(sqrt(c),1.);}`;
let G=null;
if(gl){try{
 const hf=gl.getExtension('EXT_color_buffer_float'),mk=(v,f)=>{const p=gl.createProgram();for(const[t,x]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)-1;i>=0;i--){const a=gl.getActiveUniform(p,i);u[a.name.replace('[0]','')]=[gl.getUniformLocation(p,a.name),a.type]}return{p,u}};
 G={S:mk(VS,FS),B:mk(VB,FB),Q:mk(VQ,FG),C:mk(VQ,FC),hf};gl.bindVertexArray(gl.createVertexArray())}catch(e){console.error('fibres',e);G=null}}
if(!G)cv.style.display='none';
const use=(P,o)=>{gl.useProgram(P.p);put(P,o)},put=(P,o)=>{for(const k in o){const q=P.u[k];if(!q)continue;const v=o[k];q[1]===gl.FLOAT?gl.uniform1f(q[0],v):q[1]===gl.FLOAT_VEC2?gl.uniform2fv(q[0],v):q[1]===gl.FLOAT_VEC3?gl.uniform3fv(q[0],v):q[1]===gl.FLOAT_VEC4?gl.uniform4fv(q[0],v):gl.uniform1i(q[0],v)}};
const sq=x=>[1,3,5].map(i=>(parseInt(x.slice(i,i+2),16)/255)**2),COL={cH:sq('#eaf4ff'),cG:sq('#6fb6ff'),cD:sq('#2f8be6'),cV:sq('#5b7fe0')},STG=sq('#03101f');
const PTS=[[-3.4,-1.2,0],[-2.7,-1,0],[-1.9,-.8,.1],[-1.15,-.52,.2],[-.45,-.1,.25],[.12,.4,.2],[.38,.86,.1],[.12,1.2,-.05],[-.36,1.14,-.2],[-.62,.7,-.28],[-.42,.16,-.25],[.16,-.2,-.15],[.85,-.36,0],[1.6,-.34,.1],[2.4,-.2,.1],[3.3,.1,0]].flat();
let W,H,DPR,asp,HH=Math.tan(Math.PI/12)*6,HW,por,rt={},q=1;
const fbo=(w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,G.hf?gl.RGBA16F:gl.RGBA8,w,h,0,gl.RGBA,G.hf?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}};
let KS=198,dirty=true;
function size(){W=innerWidth;H=innerHeight;asp=W/H;HW=HH*asp;por=W<=820||asp<1;KS=.22*H;$('#track').style.height=18*KS+H+'px';dirty=true;if(!G)return;DPR=Math.min(devicePixelRatio||1,1.6)*q;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);for(const k in rt){gl.deleteTexture(rt[k].t);gl.deleteFramebuffer(rt[k].f)}
 const w=cv.width,h=cv.height,z=(x,d)=>Math.max(1,Math.round(x/d));rt={s:fbo(w,h),a:fbo(z(w,4),z(h,4)),a2:fbo(z(w,4),z(h,4)),b:fbo(z(w,8),z(h,8)),b2:fbo(z(w,8),z(h,8))}}
const wx=x=>(x-.5)*2*HW,wy=y=>(.5-y)*2*HH;
function scene(t,tm,it){
 const base={uH:[HW,HH],uR:[cv.width,cv.height],uD:K.dolly(t),uYaw:K.yaw(t),uT:tm,uDof:3.2*DPR,uDens:1,uWA:0,uWS:.02,uWall:0,uFar:1,uLens:0,uCurl:0,uDroop:0,uRev:1,uTube:0,...COL};
 const str=(n,o)=>{use(G.S,{...base,...o,uN:n,uW:o.uW*DPR});gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,194,n)},bd=(n,o)=>{use(G.B,{...base,...o,uPx:DPR*(por?.75:1)});gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)};
 gl.bindFramebuffer(gl.FRAMEBUFFER,rt.s.f);gl.viewport(0,0,rt.s.w,rt.s.h);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 const lk=por?1.5:1,sk=por?.85:1,foc=6-K.dolly(t)*.9;
 const bk=K.bok(t)*Math.min(1,Math.max(0,(it-.9)/.9));if(bk>0)bd(30,{uKind:1,uG:bk,uN:30,uQ:[(t-3.2)*.5,0,0,0]});
 const ha=K.hA(t);
 if(ha>.004){const o={uMode:0,uO:[wx(1+K.hX(t)),wy((por?.36:.55)+K.hDrop(t)),0],uLen:2.1*HW*lk,uSpread:2.05*sk*K.hSpread(t),uS0:.9,uLate:.35,uAmp:K.hAmp(t),uCurl:K.hCurl(t),uRev:gLen(it),uDens:gDen(it)*K.hDens(t),uWall:K.hWall(t),uWA:gWall(it),uFoc:foc,uA:.4*ha,uW:1.25,uLens:2.4};str(300,o);const g=K.bead1(t)*gWall(it);if(g>.01)bd(300,{...o,uKind:0,uG:g,uN:300})}
 const la=K.lineA(t);if(la>.01){const x=K.bx(t),y=wy(K.by(t)),l=(wx(1.5)-wx(x));str(5,{uMode:0,uO:[wx(1.5),y,0],uLen:l,uSpread:0,uS0:1,uLate:0,uAmp:0,uRev:K.line(t)*1.3,uFoc:foc,uDof:.6*DPR,uA:.8*la,uW:1.5,uFar:0})}
 const ba=K.bA(t);
 if(ba>.004){const o={uMode:0,uO:[wx(K.bx(t)),wy(K.by(t)),0],uLen:1.3*HW*K.bLen(t)*lk,uSpread:1*K.bSpread(t)*sk,uS0:.55,uLate:.75,uAmp:1,uCurl:.25,uDroop:K.bDroop(t),uRev:K.bRev(t),uWall:K.w2(t),uWA:K.w2a(t),uWS:K.w2s(t),uFoc:foc+K.bFoc(t)*.45,uA:.28*ba,uW:K.bW(t)*.5};str(460,o);const g=K.bead2(t)*ba;if(g>.01)bd(300,{...o,uKind:0,uG:g,uN:460});
  if(t<9){const p=por?.6:1;bd(1,{uKind:2,uO:o.uO,uG:.9*ba,uN:1,uQ:[46*p,0,0,0]})}}
 const ma=K.mA(t);
 if(ma>.004&&t>=9){const hg=K.hg(t),tb=K.tube(t),pk=por?.62:1;str(hg>.5?288:250,{uMode:1,uD:0,uYaw:0,uO:[wx(K.mx(t)),wy(K.my(t)-(por?.08:0)),0],uL:(por?2.4:2.1)*HW*(1-.5*hg*(por?.3:1)),uPiv:K.piv(t),uRoll:K.roll(t),uR0:.04,uR1:K.r1(t)*pk,uHg:hg,uRing:K.ring(t)*pk*1.02,uTw:K.tw(t),uRev:K.mRev(t),uTube:tb,uS:K.tS(t)*pk,uTX:-K.tX(t),uTT:K.tT(t),uTZ:K.tZ(t),uP:null,uFoc:6-tb*K.tZ(t)+K.mFoc(t),uDof:(tb>.5?1.6:2.6)*DPR,uA:ma*(.3+.12*hg)*(1-.35*tb),uW:K.mW(t)*(1-.45*hg)*.62,uFar:1-tb*.6})}
 const ia=K.iA(t);if(ia>.004){const p=por?.75:1,o=[0,wy(K.iy(t)-(por?.14:0)),0];str(720,{uMode:2,uD:0,uYaw:0,uO:o,uIn:K.iIn(t)*p,uOut:K.iOut(t)*p*1.15,uTilt:K.iT(t),uFoc:6,uA:.5*ia,uW:1.1});bd(1,{uKind:2,uD:0,uYaw:0,uO:o,uG:1.1*ia,uN:1,uQ:[(60+260*K.iIn(t))*p*H/900,0,0,0]})}
 gl.disable(gl.BLEND);const blur=(s,a,b)=>{let src=s;for(let i=0;i<2;i++){for(const[d,v]of[[b,[1/a.w,0]],[a,[0,1/a.h]]]){gl.bindFramebuffer(gl.FRAMEBUFFER,d.f);gl.viewport(0,0,d.w,d.h);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,src.t);use(G.Q,{t:0,d:v});gl.drawArrays(gl.TRIANGLES,0,3);src=d}}};
 blur(rt.s,rt.a,rt.a2);blur(rt.a,rt.b,rt.b2);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);[rt.s,rt.a,rt.b].forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x.t)});use(G.C,{t:0,b:1,e:2,s:STG});gl.drawArrays(gl.TRIANGLES,0,3)}
if(G){gl.useProgram(G.S.p);gl.uniform3fv(G.S.u.uP[0],PTS);delete G.S.u.uP}
/* ===== الحلقة ===== */
const st=(e,o,y)=>{const v=o<=.003?'hidden':'visible';e.style.opacity=o;e.style.visibility=v;if(y!=null)e.style.transform=`translateY(${y}px)`},cl=x=>Math.max(0,Math.min(1,x));
let t0=null,pv=0,ss=null,acc=0,fr=0,lastK='';
function frame(now){requestAnimationFrame(frame);if(document.hidden)return;if(t0==null){t0=now;pv=now;sT.hero=now+130}
 const dt=Math.min(now-pv,100);pv=now;const tg=Math.max(0,Math.min(18,scrollY/KS));ss=ss==null||RM?tg:tg+(ss-tg)*Math.exp(-dt/150);const t=story(ss),it=RM?9:(now-t0)/1000;
 const hb=$('#hero'),sb=$('#sb'),sc=$('#sc');const hT=K.heroT(t);st(hb,1-cl((t-3.6)/.35),-hT*.75*H);const p=hb.querySelector('p');p.style.opacity=cl((it-.97)/.33);$('#cta2').style.opacity=cl((it-1.17)/.13);const w=1-Math.pow(1-cl((it-.83)/.3),3);$('#cta').style.clipPath=w<1?`inset(0 0 0 ${(1-w)*100}%)`:'none';$('header').style.opacity=cl((it-.067)/.07);$('#hint').style.opacity=cl((it-1.6)/.5)*(1-cl((t-3.25)/.2));
 if(t>4.75&&sT.sb==null)sT.sb=now;if(t<4.4)sT.sb=null;if(t>13.95&&sT.sc==null)sT.sc=now;if(t<13.5)sT.sc=null;
 const a=K.sbOut(t),b=K.scOut(t);st(sb,(t>4.75?1:0)*(1-a),-a*.4*H);sb.querySelector('p').style.opacity=RM?1:sT.sb?cl((now-sT.sb-250)/350):0;st(sc,(t>13.95?1:0)*(1-b),-b*.4*H);
 scramble('hero',now<sT.hero?sT.hero:now);if(sT.sb!=null)scramble('sb',now);else scr.sb.forEach(o=>o.done=-1);if(sT.sc!=null)scramble('sc',now);else scr.sc.forEach(o=>o.done=-1);
 const d=K.d(t),D_=$('#dash');D_.style.opacity=cl((t-19.3)/.5);D_.style.visibility=t>19.3?'visible':'hidden';D_.style.transform=`translateY(${(1-d)*.62*H}px) rotateX(${(1-d)*48}deg)`;
 const f1=K.ph(t)*cl((it-.1)/1.2),f2=K.p2(t);$('#p1').style.cssText=`opacity:${f1*.95};transform:scale(${1+(1-K.ph(t))*.18})`;$('#p2').style.cssText=`opacity:${f2*.42};transform:scale(${1.08-.08*f2})`;
 if(G){const key=RM?t+','+W+','+H:'';if(!RM||key!==lastK){lastK=key;scene(t,RM?4:now/1000,it)}
  if(!RM&&!window.FREEZE){acc+=dt;if(++fr===45){const m=acc/45;acc=fr=0;if(m>30&&q>.5){q=Math.max(.5,q*.8);size()}}}}}
window.DBG=()=>({err:G?gl.getError():'no gl',q});
addEventListener('resize',size);try{history.scrollRestoration='manual'}catch(e){}size();requestAnimationFrame(frame);if(parent!==window)parent.postMessage({murafaqa:'ready'},'*');
}
