"use strict";var AsphericLightSurface=(()=>{var Wo=Object.defineProperty;var Hu=Object.getOwnPropertyDescriptor;var ku=Object.getOwnPropertyNames;var zu=Object.prototype.hasOwnProperty;var Vu=(i,e)=>{for(var t in e)Wo(i,t,{get:e[t],enumerable:!0})},Gu=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of ku(e))!zu.call(i,s)&&s!==t&&Wo(i,s,{get:()=>e[s],enumerable:!(n=Hu(e,s))||n.enumerable});return i};var Wu=i=>Gu(Wo({},"__esModule",{value:!0}),i);var sv={};Vu(sv,{CHAPTERS:()=>ii,STAGES:()=>bc,createStandaloneEngine:()=>q0,destroy:()=>iv,getState:()=>nv,mountLightSurface:()=>Ou,renderDeterministic:()=>tv,setAutoTour:()=>ev,setIncoherentCompare:()=>Q0,setInputPreset:()=>K0,setScenario:()=>Z0,setSlitAlpha:()=>J0,setStage:()=>Y0,setStageProgress:()=>$0,setWeightGamma:()=>j0});var Xu=[0,1,2,3,4,5,6,7],qu=[3,4,2,5,1,6,0,7],ii=[{index:0,code:"01",tag:"[01 / SINGLE-SLIT FAN]",shortLabel:"Single Slit",topologyCode:"V06",topologyBadge:"V06 \xB7 DIELECTRIC GLASS \xB7 SINGLE-SLIT FAN",title:"Single-Slit Diffraction on Blank LiNbO\u2083",lead:"A concrete real-world input enters, starting with Slit 4 (S4) firing alone on blank lithium niobate (\u03B3 = 0).",body:"Feed an 8\xD78 handwritten digit, a 440 Hz audio waveform, or an LLM next-token prompt directly into the optical slab. With only Slit 4 active and zero programmed weights, 1550 nm light spreads into a wide hyperbolic Huygens divergence fan and lands as a weak, flat ~2\u20133% glow across the eight detectors.",formulaLabel:"SINGLE-SLIT HUYGENS FAN",formulaValue:"E(x, z) = x\u0302\u2084 \xB7 G\u2084\u2070(x, z),   \u03B3 = 0,   P_out \u2248 2\u20133% peak",accentColor:"#38bdf8",camera:{eye:[-7.2,5.3,8.15],target:[0,.14,-.35],fov:38}},{index:1,code:"02",tag:"[02 / MULTI-SLIT INTERFERENCE]",shortLabel:"Young Fringes",topologyCode:"V06",topologyBadge:"V06 \xB7 DIELECTRIC GLASS \xB7 YOUNG FRINGES",title:"Multi-Slit Interference & Talbot Carpet",lead:"Slits S5, S3, and S6 ignite sequentially \u2014 carving unmistakable Young interference fringes and dark nodal valleys.",body:"Even on blank LiNbO\u2083 (\u03B3 = 0), overlapping coherent beams immediately interfere inside the crystal. Mid-slab between z \u2248 0.59 L and 0.71 L, constructive ridges and deep zero-intensity nodal valleys self-assemble into a Talbot carpet \u2014 the raw wave-optics substrate of linear superposition.",formulaLabel:"MULTI-SLIT SUPERPOSITION",formulaValue:"E(x, z) = \u03A3\u2098 \u03B1\u2098 x\u0302\u2098 G\u2098\u2070(x, z),   Talbot z \u2248 0.59\u20130.71 L",accentColor:"#60a5fa",camera:{eye:[-6.45,5.6,7.8],target:[0,.18,.12],fov:37}},{index:2,code:"03",tag:"[03 / WEIGHT COMPILATION]",shortLabel:"Pockels Cutaway",topologyCode:"V03",topologyBadge:"V03 \xB7 EXPLODED POCKELS CUTAWAY",title:"Compiled Neural Weights \u2192 \u0394n(x, z)",lead:"All eight slits engage as compiled weights ramp on (\u03B3: 0 \u2192 1), bending flat uncertainty into a sharp ground-truth prediction.",body:"A projected control field drives the electro-optic Pockels effect (r\u2083\u2083 = 30.8 pm/V), writing positive (+\u0394n, emerald) and negative (\u2212\u0394n, coral) refractive-index shifts across the crystal. We can already take existing model weights and compile them directly into this Light Surface optical multiply \u2014 steering coherent light straight onto the winning detector and reprogramming milliseconds later.",formulaLabel:"POCKELS COUPLING",formulaValue:"\u0394n(x, z) = \u2212\xBD n\u2080\xB3 r\u2083\u2083 E_ctrl(x, z) \u21D0 W,   \u03B3: 0 \u2192 1",accentColor:"#34d399",camera:{eye:[-8.75,4.95,6.25],target:[0,.62,0],fov:39}},{index:3,code:"04",tag:"[04 / SIGNED ADDITION & SUBTRACTION]",shortLabel:"Phase + Veil",topologyCode:"V07",topologyBadge:"V07 \xB7 COMPLEX PHASE + GHOST VEIL",title:"Constructive Addition (+) & Destructive Subtraction (\u2212)",lead:"Coherent interference relocates energy \u0394I = I_coh \u2212 I_inc against the translucent ghost incoherent veil.",body:"Height encodes optical intensity |E|\xB2 while the ghost veil shows the incoherent baseline \u03A3|E\u2098|\xB2 without phase coherence. Inspect the live phasor walk in the console: at the winning detector, all eight complex slit arrows align tip-to-tail into a long constructive vector (+); at cancelled detectors, \u03C0-shifted arrows curl back near zero (\u2212) to execute exact signed subtraction in flight.",formulaLabel:"INTERFERENCE EXCESS",formulaValue:"\u0394I = I_coh \u2212 I_inc = |\u03A3\u2098 E\u2098|\xB2 \u2212 \u03A3\u2098 |E\u2098|\xB2",accentColor:"#a78bfa",camera:{eye:[-6.65,4.25,7.75],target:[0,.28,.15],fov:38}},{index:4,code:"05",tag:"[05 / CONVERGENCE METROLOGY]",shortLabel:"Poynting Flow",topologyCode:"V10",topologyBadge:"V10 \xB7 ISO-CONTOURS + POYNTING FLOW",title:"Iso-Contours & Poynting Flux Convergence",lead:"Precision 3D elevation contours and Poynting streamlines track divergence (\u03BA < 0) into detector convergence (\u03BA > 0).",body:"Sub-pixel topographic contours map constant-intensity wavefronts across the 4 mm slab while exact Poynting flux streamlines follow energy transport \u03C8(x, z). Light diverges outward from all eight input slits (\u03BA < 0) before the compiled refractive-index landscape funnels power into a sharp convergence basin (\u03BA > 0) onto the winning photodiode.",formulaLabel:"POYNTING CONVERGENCE",formulaValue:"v = J\u2093 / I,   \u03BA = \u2212\u2202\u2093v   (\u03BA < 0 fan \u2192 \u03BA > 0 focus)",accentColor:"#bae6fd",camera:{eye:[-4.25,8.35,7.6],target:[0,.15,0],fov:37}},{index:5,code:"06",tag:"[06 / SUPERPOSITION & PREDICTION]",shortLabel:"Logit Pillars",topologyCode:"V04",topologyBadge:"V04 \xB7 RIDGELINES + 3D LOGIT PILLARS",title:"1 \u2192 8 Superlinear Buildup & 3D Logit Readout",lead:"Step slits 1 through 8 left-to-right and watch the winning 3D crystal pillar climb superlinearly over ghost wire pillars.",body:'Because coherent amplitudes sum before squaring, activating slits sequentially boosts the winning detector quadratically (~2% \u2192 12% \u2192 27% \u2192 48% \u2192 100%) \u2014 achieving 33\xD7\u201364\xD7 coherent gain over the ghost incoherent wire pillars while wrong classes remain dark. Scrub 1 \u2192 8, solo individual slits, or hold "No Interference" to inspect the optical multiply live.',formulaLabel:"COHERENT SUPERLINEAR GAIN",formulaValue:"P_coh(k) = |\u03A3\u2098\u208C\u2081\u1D4F A\u2098|\xB2 \u221D k\xB2   (33\xD7\u201364\xD7 vs P_inc)",accentColor:"#38bdf8",camera:{eye:[-6.75,5.15,9.6],target:[.05,.34,.45],fov:39}}],bc=ii,yn=5;function we(i,e,t){return i<e?e:i>t?t:i}function Nt(i,e,t){if(e===i)return t<i?0:1;let n=we((t-i)/(e-i),0,1);return n*n*(3-2*n)}function $i(i,e="lr"){let t=we(i,0,8),n=e==="center"?qu:Xu,s=[0,0,0,0,0,0,0,0];for(let r=0;r<8;r++){let a=n[r];s[a]=Nt(r,r+1,t)}return s}function si(i){let e=we(i,0,yn),t=[0,0,0,1,0,0,0,0],n=0;if(e<=1)t[3]=1,t[4]=Nt(.14,.4,e),t[2]=Nt(.4,.66,e),t[5]=Nt(.66,.94,e),n=0;else if(e<=2){let s=e-1;t[3]=1,t[4]=1,t[2]=1,t[5]=1;let r=Nt(.04,.34,s),a=Nt(.2,.5,s);t[1]=r,t[6]=r,t[0]=a,t[7]=a,n=Nt(.32,.96,s)}else t[0]=1,t[1]=1,t[2]=1,t[3]=1,t[4]=1,t[5]=1,t[6]=1,t[7]=1,n=1;return{slitAlpha:t,weightGamma:n}}function Zi(i){return we(Math.round(i),0,yn)}var Yu=new Uint8Array(new Uint16Array([255]).buffer)[0]===255,Xo=null;function $u(){let i=new Float32Array(65536);for(let e=0;e<65536;e++){let t=e>>>15&1,n=e>>>10&31,s=e&1023,r;n===0?s===0?r=t?-0:0:r=(t?-1:1)*s*5960464477539063e-23:n===31?r=s===0?t?-1/0:1/0:Number.NaN:r=(t?-1:1)*Math.pow(2,n-15)*(1+s*.0009765625),i[e]=r}return i}function Zu(){return Xo||(Xo=$u()),Xo}var Ec=new Float32Array(1),Ku=new Uint32Array(Ec.buffer);function Tc(i){Ec[0]=i;let e=Ku[0],t=e>>>16&32768,n=e&2147483647;if(n>=2139095040)return n>2139095040?t|32256|n>>>13&1023:t|31744;if(n>1199566847)return t|31744;if(n<947912704){if(n<855638016)return t;let l=n>>>23,c=n&8388607|8388608,h=126-l,d=1<<h-1,f=c>>>h&1,p=c+d-1+f>>>h;return t|p}let s=(n>>>23)-112,r=n&8388607,a=r>>>13&1,o=r+4095+a;return o>=8388608?t|s+1<<10:t|s<<10|o>>>13}function Ju(i){if(typeof atob=="function"){let n=atob(i),s=n.length,r=new Uint8Array(s);for(let a=0;a<s;a++)r[a]=n.charCodeAt(a);return r.buffer}let e=Buffer.from(i,"base64"),t=new Uint8Array(e.byteLength);return t.set(e),t.buffer}function ju(i){if(typeof i=="string")return Ju(i);if(i instanceof Uint8Array){let e=new Uint8Array(i.byteLength);return e.set(i),e.buffer}return i}function wc(i,e){if(Yu){let s=new Uint16Array(i,0,e),r=new Uint16Array(e);return r.set(s),r}let t=new DataView(i),n=new Uint16Array(e);for(let s=0;s<e;s++)n[s]=t.getUint16(s*2,!0);return n}function Ac(i,e,t,n="scenario.green.f16"){let s=e*t,r=4*s*4,a=r*2;if(i.byteLength<a)throw new Error(`Green's basis binary ${n} truncated: got ${i.byteLength} bytes, expected ${a}`);let o=wc(i,r),l=Zu(),c=new Array(8),h=new Array(8);for(let d=0;d<8;d++)c[d]=new Float32Array(s),h[d]=new Float32Array(s);for(let d=0;d<4;d++){let f=d<<1,p=f+1,g=c[f],v=h[f],m=c[p],u=h[p],T=d*s*4;for(let M=0;M<s;M++){let y=T+(M<<2);g[M]=l[o[y]],v[M]=l[o[y+1]],m[M]=l[o[y+2]],u[M]=l[o[y+3]]}}return{greenRe:c,greenIm:h,greenHalfRaw:o}}function Cc(i,e,t,n){let s=t*n,r=s*2;if(i.byteLength<r)throw new Error(`Delta-n binary ${e.deltaNFile} truncated: got ${i.byteLength} bytes, expected ${r}`);let a=wc(i,s),o=new Float32Array(s),l=1/65535,c=e.refs.dnMin,h=e.refs.dnMax-c,d=1/Math.max(e.refs.dnAbsMax,Math.abs(c),Math.abs(e.refs.dnMax),1e-12);for(let f=0;f<s;f++){let g=(c+a[f]*l*h)*d;o[f]=g<-1?-1:g>1?1:g}return o}function Ir(i){let{nx:e,nz:t,kDiff:n,modeSigma:s,channelX:r}=i,a=r.length,o=e*t,l=2/e,c=1/Math.max(1,t-1),h=s*s,d=1/h,f=new Float64Array(e);for(let m=0;m<e;m++)f[m]=-1+(m+.5)*l;let p=new Array(a),g=new Array(a),v=new Float64Array(a);for(let m=0;m<a;m++){p[m]=new Float32Array(o),g[m]=new Float32Array(o);let u=r[m],T=0;for(let M=0;M<e;M++){let y=f[M]-u;T+=Math.exp(-y*y*d)}v[m]=1/Math.sqrt(Math.max(l*T,1e-18))}for(let m=0;m<t;m++){let u=m*c,T=h,M=2*n*u,y=T*T+M*M,P=Math.sqrt(y),I=Math.sqrt(h/P),A=.5*Math.atan2(M,T),L=I*Math.cos(A),S=-I*Math.sin(A),x=.5/y,R=T*x,z=M*x,b=Math.sqrt(24/R),B=1/l,k=m*e;for(let D=0;D<a;D++){let W=r[D],F=v[D],Y=F*L,oe=F*S,le=p[D],de=g[D],Me=Math.max(0,Math.floor((W-b+1)*B)),Z=Math.min(e-1,Math.ceil((W+b+1)*B));for(let J=Me;J<=Z;J++){let ue=f[J]-W,ce=ue*ue,be=ce*R;if(be>24)continue;let Le=Math.exp(-be),Ie=ce*z,Pe=Math.cos(Ie),Ve=Math.sin(Ie);le[k+J]=Le*(Y*Pe-oe*Ve),de[k+J]=Le*(Y*Ve+oe*Pe)}}}return{nx:e,nz:t,greenRe:p,greenIm:g}}function Rr(){return typeof window<"u"&&window.__ASPHERIC_BAKED_DATA__?window.__ASPHERIC_BAKED_DATA__:null}function Cr(i,e){let t=i.binaries?.[e];return t?ju(t):null}var qo=new Map,Si=!1;function Rc(i){if(typeof document>"u")return Promise.reject(new Error(`Cannot load script fallback ${i} without DOM`));let e=qo.get(i);if(e)return e;let t=new Promise((n,s)=>{let r=document.createElement("script");r.src=i,r.async=!0,r.onload=()=>n(),r.onerror=()=>{qo.delete(i),s(new Error(`Failed to load JS fallback payload: ${i}`))},document.head.appendChild(r)});return qo.set(i,t),t}async function Qu(i){let e=Rr();if(e&&e.manifest&&e.manifest.version===2)return{manifest:e.manifest,source:"embedded"};if(!Si)try{let n=await fetch(`${i}/manifest.json`,{cache:"default"});if(n.ok){let s=await n.json();if(s.version!==2)throw new Error(`Expected Light Surface manifest version 2, got ${String(s.version)}`);return{manifest:s,source:"network"}}Si=!0}catch{Si=!0}await Rc(`${i}/manifest.js`);let t=Rr();if(t&&t.manifest&&t.manifest.version===2)return{manifest:t.manifest,source:"embedded"};throw new Error(`Failed to load Light Surface v2 manifest from ${i}`)}async function Ic(i,e,t){let n=Rr(),s=n?Cr(n,t.greenFile):null,r=n?Cr(n,t.deltaNFile):null;if((!s||!r)&&!Si)try{let[a,o]=await Promise.all([s?Promise.resolve(null):fetch(`${i}/${t.greenFile}`,{cache:"default"}),r?Promise.resolve(null):fetch(`${i}/${t.deltaNFile}`,{cache:"default"})]);a&&a.ok?s=await a.arrayBuffer():a&&!a.ok&&(Si=!0),o&&o.ok?r=await o.arrayBuffer():o&&!o.ok&&(Si=!0)}catch{Si=!0}if(!s||!r){await Rc(`${i}/scenario-${e}.js`);let a=Rr();a&&(s||(s=Cr(a,t.greenFile)),r||(r=Cr(a,t.deltaNFile)))}if(!s||!r)throw new Error(`Failed to resolve binary payloads for scenario ${t.id}`);return{greenBuf:s,dnBuf:r}}var Yo=class{constructor(e="assets/light-surface/baked"){this.manifest=null;this.manifestPromise=null;this.blankBasis=null;this.source=null;this.scenarioCache=new Map;this.inFlight=new Map;this.baseUrl=e.replace(/\/+$/,"")}getSource(){return this.source}getManifest(){return this.manifest}async loadManifest(){if(this.manifest)return this.manifest;if(this.manifestPromise)return this.manifestPromise;this.manifestPromise=(async()=>{let{manifest:e,source:t}=await Qu(this.baseUrl);return this.manifest=e,this.source=t,e})();try{return await this.manifestPromise}catch(e){throw this.manifestPromise=null,e}}getBlankBasis(e){if(this.blankBasis)return this.blankBasis;let t=e??this.manifest?.physics;if(!t)throw new Error("Cannot compute blank-slab basis before manifest is loaded");return this.blankBasis=Ir(t),this.blankBasis}getCachedScenario(e){let t=this.manifest;if(!t||t.scenarios.length===0)return;let n=t.scenarios.length,s=(e%n+n)%n;return this.scenarioCache.get(s)}async loadScenario(e){let t=await this.loadManifest(),n=t.scenarios.length;if(n===0)throw new Error("Light Surface manifest contains no scenarios");let s=(e%n+n)%n,r=this.scenarioCache.get(s);if(r)return r;let a=this.inFlight.get(s);if(a)return a;let o=t.scenarios[s],{nx:l,nz:c}=t.physics,h=(async()=>{let{greenBuf:d,dnBuf:f}=await Ic(this.baseUrl,s,o),{greenRe:p,greenIm:g,greenHalfRaw:v}=Ac(d,l,c,o.greenFile),m=Cc(f,o,l,c),u={meta:o,nx:l,nz:c,greenRe:p,greenIm:g,greenHalfRaw:v,deltaNNorm:m};return this.scenarioCache.set(s,u),u})();this.inFlight.set(s,h);try{return await h}finally{this.inFlight.delete(s)}}async preloadAll(){let e=await this.loadManifest();return Promise.all(e.scenarios.map((t,n)=>this.loadScenario(n)))}};async function $o(i="assets/light-surface/baked"){return new Yo(i).loadManifest()}async function Zo(i,e,t="assets/light-surface/baked"){let n=t.replace(/\/+$/,""),s=i.scenarios.length,r=(e%s+s)%s,a=i.scenarios[r],{nx:o,nz:l}=i.physics,{greenBuf:c,dnBuf:h}=await Ic(n,r,a),{greenRe:d,greenIm:f,greenHalfRaw:p}=Ac(c,o,l,a.greenFile),g=Cc(h,a,o,l);return{meta:a,nx:o,nz:l,greenRe:d,greenIm:f,greenHalfRaw:p,deltaNNorm:g}}function Pr(i,e){let t=i*e,n=new Array(8),s=new Array(8);for(let r=0;r<8;r++)n[r]=new Float64Array(8),s[r]=new Float64Array(8);return{nx:i,nz:e,t0Rgba:new Float32Array(t*4),t1Rgba:new Float32Array(t*4),coherentPowers:new Float64Array(8),incoherentPowers:new Float64Array(8),digitalRefPowers:new Float64Array(8),softmaxProbs:new Float64Array(8),phasorsRe:n,phasorsIm:s,iRow:new Float64Array(i),jxRow:new Float64Array(i),vRow:new Float64Array(i)}}function bi(i,e,t){return i<e?e:i>t?t:i}function Ko(i,e,t,n,s,r,a,o){let l=i.nx,c=i.nz,h=l*c,d=o&&o.nx===l&&o.nz===c?o:Pr(l,c),f=bi(a,0,1),p=f>=.5,g=p?i.greenRe:e.greenRe,v=p?i.greenIm:e.greenIm,m=i.deltaNNorm,{t0Rgba:u,t1Rgba:T,coherentPowers:M,incoherentPowers:y,digitalRefPowers:P,softmaxProbs:I,phasorsRe:A,phasorsIm:L,iRow:S,jxRow:x,vRow:R}=d,z=new Float64Array(8),b=[],B=[],k=[],D=0;for(let X=0;X<8;X++){let ae=bi(r[X]??0,0,1),he=s[X]??0,ye=ae*he;z[X]=ye,ae>.05&&D++,Math.abs(ye)>1e-8&&X<g.length&&X<v.length&&(b.push(ye),B.push(g[X]),k.push(v[X]))}let W=b.length;if(W===0)u.fill(0);else if(W===1){let X=b[0],ae=B[0],he=k[0];for(let ye=0;ye<h;ye++){let Ge=X*ae[ye],ze=X*he[ye],ge=Ge*Ge+ze*ze,Ne=ye<<2;u[Ne]=Ge,u[Ne+1]=ze,u[Ne+2]=ge,u[Ne+3]=Math.sqrt(ge)}}else if(W===8){let X=b[0],ae=B[0],he=k[0],ye=b[1],Ge=B[1],ze=k[1],ge=b[2],Ne=B[2],Je=k[2],pt=b[3],yt=B[3],_t=k[3],Jt=b[4],un=B[4],vi=k[4],dn=b[5],xi=B[5],An=k[5],ti=b[6],yi=B[6],Rs=k[6],_i=b[7],Yi=B[7],dt=k[7];for(let mt=0;mt<h;mt++){let ni=X*ae[mt],E=X*he[mt],w=ni*ni+E*E,U=ye*Ge[mt],N=ye*ze[mt],O=U*U+N*N,$=ge*Ne[mt],ne=ge*Je[mt],pe=$*$+ne*ne,_e=pt*yt[mt],Be=pt*_t[mt],He=_e*_e+Be*Be,De=Jt*un[mt],$e=Jt*vi[mt],et=De*De+$e*$e,vt=dn*xi[mt],ft=dn*An[mt],tt=vt*vt+ft*ft,Oe=ti*yi[mt],Et=ti*Rs[mt],it=Oe*Oe+Et*Et,Wt=_i*Yi[mt],Cn=_i*dt[mt],Ft=Wt*Wt+Cn*Cn,Rn=mt<<2;u[Rn]=ni+U+$+_e+De+vt+Oe+Wt,u[Rn+1]=E+N+ne+Be+$e+ft+Et+Cn,u[Rn+2]=w+O+pe+He+et+tt+it+Ft,u[Rn+3]=Math.sqrt(w)+Math.sqrt(O)+Math.sqrt(pe)+Math.sqrt(He)+Math.sqrt(et)+Math.sqrt(tt)+Math.sqrt(it)+Math.sqrt(Ft)}}else{let X=b[0],ae=B[0],he=k[0];for(let ye=0;ye<h;ye++){let Ge=X*ae[ye],ze=X*he[ye],ge=Ge*Ge+ze*ze,Ne=ye<<2;u[Ne]=Ge,u[Ne+1]=ze,u[Ne+2]=ge,u[Ne+3]=Math.sqrt(ge)}for(let ye=1;ye<W;ye++){let Ge=b[ye],ze=B[ye],ge=k[ye];for(let Ne=0;Ne<h;Ne++){let Je=Ge*ze[Ne],pt=Ge*ge[Ne],yt=Je*Je+pt*pt,_t=Ne<<2;u[_t]+=Je,u[_t+1]+=pt,u[_t+2]+=yt,u[_t+3]+=Math.sqrt(yt)}}}let F=2/l,Y=1/Math.max(1,c-1),le=t.kDiff/F,de=2*le,Me=.5*F,Z=.5/F,J=1/F,ce=1/(t.deltaPsi>1e-12?t.deltaPsi:t.modeSigma*Math.sqrt(Math.PI)/6),Le=.001*Math.max(n.refs.iRef,1e-9),Ie=0,Pe=0;for(let X=0;X<c;X++){let ae=X*l,he=ae<<2;for(let ge=0;ge<l;ge++){let Ne=he+(ge<<2),Je=u[Ne],pt=u[Ne+1];S[ge]=Je*Je+pt*pt}{let ge=u[he],Ne=u[he+1],Je=u[he+4],pt=u[he+5];x[0]=de*(ge*(pt-Ne)-Ne*(Je-ge))}for(let ge=1;ge<l-1;ge++){let Ne=he+(ge<<2),Je=u[Ne],pt=u[Ne+1],yt=u[Ne+4]-u[Ne-4],_t=u[Ne+5]-u[Ne-3];x[ge]=le*(Je*_t-pt*yt)}{let ge=he+(l-1<<2),Ne=u[ge],Je=u[ge+1],pt=u[ge-4],yt=u[ge-3];x[l-1]=de*(Ne*(Je-yt)-Je*(Ne-pt))}let ye=l>1?x[1]:x[0];X===0?Ie=0:Ie-=.5*Y*(ye+Pe),Pe=ye;for(let ge=0;ge<l;ge++)R[ge]=x[ge]/(S[ge]+Le);let Ge=l>1?Me*(S[0]+S[1]):0,ze=Ie-Ge;for(let ge=0;ge<l;ge++){ge>0&&(ze+=Me*(S[ge-1]+S[ge]));let Ne;ge===0?Ne=-(R[1]-R[0])*J:ge===l-1?Ne=-(R[l-1]-R[l-2])*J:Ne=-(R[ge+1]-R[ge-1])*Z;let Je=he+(ge<<2);T[Je]=ze*ce,T[Je+1]=R[ge],T[Je+2]=Ne,T[Je+3]=f*m[ae+ge]}}let Ve=(c-1)*l*4,ke=0,H=0;for(let X=0;X<l;X++){let ae=Ve+(X<<2),he=u[ae],ye=u[ae+1],Ge=he*he+ye*ye,ze=u[ae+2];ke+=Math.abs(Ge-ze),H+=ze}let rt=H>1e-12?ke/H:0,K=p?n.opticalMatrixRe:n.blankMatrixRe,re=p?n.opticalMatrixIm:n.blankMatrixIm,se=n.weightMatrix;for(let X=0;X<8;X++){let ae=K[X],he=re[X],ye=se[X],Ge=A[X],ze=L[X],ge=0,Ne=0,Je=0,pt=0;for(let yt=0;yt<8;yt++){let _t=z[yt],Jt=_t*(ae[yt]??0),un=_t*(he[yt]??0);Ge[yt]=Jt,ze[yt]=un,ge+=Jt,Ne+=un,Je+=Jt*Jt+un*un,pt+=_t*(ye[yt]??0)}M[X]=ge*ge+Ne*Ne,y[X]=Je,P[X]=pt*pt}let fe=0;for(let X=1;X<8;X++)M[X]>M[fe]&&(fe=X);let ie=fe===0?1:0,C=-1/0,_=!1;for(let X=0;X<8;X++){if(X===fe)continue;let ae=y[X],he=M[X];if(ae<=1e-12)continue;let ye=he/ae;if(ye<.85){_=!0;let ze=Math.max(0,ae-he)/(ye+.08);ze>C&&(C=ze,ie=X)}}if(!_){let X=1/0;for(let ae=0;ae<8;ae++)ae!==fe&&M[ae]<X&&(X=M[ae],ie=ae)}let q=M[fe]/Math.max(y[fe],1e-9),j=Math.max(n.refs.pRef,1e-9),Q=4,ee=-1/0;for(let X=0;X<8;X++){let ae=M[X]/j*Q;ae>ee&&(ee=ae)}let Ee=0;for(let X=0;X<8;X++){let ae=Math.exp(M[X]/j*Q-ee);I[X]=ae,Ee+=ae}let ve=Ee>1e-18?1/Ee:1/8;for(let X=0;X<8;X++)I[X]*=ve;let Ce=0,qe=0,me=0;for(let X=0;X<8;X++){let ae=M[X],he=P[X];Ce+=ae*he,qe+=ae*ae,me+=he*he}let Re=Math.sqrt(qe*me),Ue=Re>1e-18?bi(Ce/Re,0,1):0,Fe=t.channelX[fe]??0,Ae=1.5*t.modeSigma,We=bi(Fe-Ae,-1,1),Xe=bi(Fe+Ae,-1,1),nt=X=>{let ae=bi((X+1)/F-.5,0,l-1),he=Math.floor(ae),ye=Math.min(l-1,he+1),Ge=ae-he,ze=T[Ve+(he<<2)],ge=T[Ve+(ye<<2)];return ze+(ge-ze)*Ge},G=nt(We),xe=nt(Xe),te=G<=xe?[G,xe]:[xe,G];return{nx:l,nz:c,t0Rgba:u,t1Rgba:T,coherentPowers:M,incoherentPowers:y,digitalRefPowers:P,softmaxProbs:I,phasorsRe:A,phasorsIm:L,activeSlitCount:D,winnerIndex:fe,cancelledIndex:ie,winnerCoherentGain:q,relocatedFractionM:rt,cosineVsDigital:Ue,winnerCatchmentPsi:te}}function Lr(i,e=24){let{nx:t,nz:n,t0Rgba:s,t1Rgba:r,winnerCatchmentPsi:a}=i,o=Math.max(1,Math.round(e)),l=r[0],h=r[t-1<<2]-l;if(h<=1e-6||t<2||n<2)return[];let d=1/t,f=1/(n-1),p=a[0],g=a[1],v=new Float64Array(o),m=new Array(o);for(let u=0;u<o;u++){let T=l+(u+.5)/o*h;v[u]=T,m[u]={psiNorm:T,inWinnerCatchment:T>=p&&T<=g,u:new Float32Array(n),v:new Float32Array(n),intensity:new Float32Array(n),kappa:new Float32Array(n)}}for(let u=0;u<n;u++){let T=u*f,M=u*t*4,y=0;for(let P=0;P<o;P++){let I=v[P],A=m[P];A.v[u]=T;let L=r[M],S=r[M+(t-1<<2)];if(I<=L){A.u[u]=.5*d,A.intensity[u]=0,A.kappa[u]=r[M+2];continue}if(I>=S){A.u[u]=(t-.5)*d,A.intensity[u]=0,A.kappa[u]=r[M+(t-1<<2)+2];continue}for(;y<t-2&&r[M+(y+1<<2)]<I;)y++;let x=M+(y<<2),R=x+4,z=r[x],B=r[R]-z,k=B>1e-12?bi((I-z)/B,0,1):0;A.u[u]=(y+k+.5)*d;let D=s[x]*s[x]+s[x+1]*s[x+1],W=s[R]*s[R]+s[R+1]*s[R+1];A.intensity[u]=D+(W-D)*k;let F=r[x+2],Y=r[R+2];A.kappa[u]=F+(Y-F)*k}}return m}var sh=0,Ul=1,rh=2;var Dl=1,ah=2,Nn=3,$n=0,Zt=1,Dt=2,jn=0,Ri=1,vn=2,Fl=3,Nl=4,oh=5,ui=100,lh=101,ch=102,hh=103,uh=104,dh=200,fh=201,ph=202,mh=203,ha=204,ua=205,gh=206,vh=207,xh=208,yh=209,_h=210,Mh=211,Sh=212,bh=213,Eh=214,Wa=0,Xa=1,qa=2,Ii=3,Ya=4,$a=5,Za=6,Ka=7,Bl=0,Th=1,wh=2,wn=0,Ah=1,Ch=2,Rh=3,Ih=4,Ph=5,Lh=6,Uh=7;var Ol=300,Ni=301,Bi=302,Ja=303,ja=304,xr=306,da=1e3,bn=1001,fa=1002,Ut=1003,Dh=1004;var yr=1005;var kt=1006,Qa=1007;var mi=1008;var Bn=1009,Hl=1010,kl=1011,Ss=1012,eo=1013,gi=1014,hn=1015,xn=1016,to=1017,no=1018,bs=1020,zl=35902,Vl=1021,Gl=1022,en=1023,Wl=1024,Xl=1025,ps=1026,Es=1027,ql=1028,io=1029,Yl=1030,so=1031;var ro=1033,_r=33776,Mr=33777,Sr=33778,br=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37808,mo=37809,go=37810,vo=37811,xo=37812,yo=37813,_o=37814,Mo=37815,So=37816,bo=37817,Eo=37818,To=37819,wo=37820,Ao=37821,Er=36492,Co=36494,Ro=36495,$l=36283,Io=36284,Po=36285,Lo=36286;var zs=2300,pa=2301,la=2302,El=2400,Tl=2401,wl=2402;var Fh=3200,Nh=3201;var Bh=0,Oh=1,Qn="",Yt="srgb",Pi="srgb-linear",Vs="linear",ot="srgb";var Ci=7680;var Al=519,Hh=512,kh=513,zh=514,Zl=515,Vh=516,Gh=517,Wh=518,Xh=519,ma=35044,Oi=35048;var Kl="300 es",Un=2e3,Gs=2001;var Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ca=Math.PI/180,ga=180/Math.PI;function qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function ed(i,e){return(i%e+e)%e}function Jo(i,e,t){return(1-t)*i+t*e}function Pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],u=s[6],T=s[1],M=s[4],y=s[7],P=s[2],I=s[5],A=s[8];return r[0]=a*v+o*T+l*P,r[3]=a*m+o*M+l*I,r[6]=a*u+o*y+l*A,r[1]=c*v+h*T+d*P,r[4]=c*m+h*M+d*I,r[7]=c*u+h*y+d*A,r[2]=f*v+p*T+g*P,r[5]=f*m+p*M+g*I,r[8]=f*u+p*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(jo.makeScale(e,t)),this}rotate(e){return this.premultiply(jo.makeRotation(-e)),this}translate(e,t){return this.premultiply(jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jo=new Ye;function Jl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qh(){let i=Ws("canvas");return i.style.display="block",i}var Pc={};function Tr(i){i in Pc||(Pc[i]=!0,console.warn(i))}function Yh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function $h(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zh(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Lc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){let i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Vs:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:e,whitePoint:n,transfer:Vs,toXYZ:Lc,fromXYZ:Uc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Lc,fromXYZ:Uc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var st=td();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=Ws("canvas")),Ki.width=e.width,Ki.height=e.height;let s=Ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nd=0,ms=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var id=0,$t=class i extends Zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bn,s=bn,r=kt,a=mi,o=en,l=Bn,c=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=qn(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case da:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case da:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Ol;$t.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(p+1)/2,P=(u+1)/2,I=(h+f)/4,A=(d+v)/4,L=(g+m)/4;return M>y&&M>P?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=I/n,r=A/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=L/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-v)/T,this.z=(f-h)/T,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends Zn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $t(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ms(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xs=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==f||c!==p||h!==g){let m=1-o,u=l*f+c*p+h*g+d*v,T=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let P=Math.sqrt(M),I=Math.atan2(P,u*T);m=Math.sin(m*I)/P,o=Math.sin(o*I)/P}let y=o*T;if(l=l*m+f*y,c=c*m+p*y,h=h*m+g*y,d=d*m+v*y,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*f,e[t+1]=l*g+h*f+c*d-o*p,e[t+2]=c*g+h*p+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return el.copy(this).projectOnVector(e),this.sub(el)}reflect(e){return this.sub(el.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new V,Dc=new Kn,di=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Is),Dr.subVectors(this.max,Is),Ji.subVectors(e.a,Is),ji.subVectors(e.b,Is),Qi.subVectors(e.c,Is),ri.subVectors(ji,Ji),ai.subVectors(Qi,ji),Ei.subVectors(Ji,Qi);let t=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-Ei.z,Ei.y,ri.z,0,-ri.x,ai.z,0,-ai.x,Ei.z,0,-Ei.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-Ei.y,Ei.x,0];return!tl(t,Ji,ji,Qi,Dr)||(t=[1,0,0,0,1,0,0,0,1],!tl(t,Ji,ji,Qi,Dr))?!1:(Fr.crossVectors(ri,ai),t=[Fr.x,Fr.y,Fr.z],tl(t,Ji,ji,Qi,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zn=[new V,new V,new V,new V,new V,new V,new V,new V],_n=new V,Ur=new di,Ji=new V,ji=new V,Qi=new V,ri=new V,ai=new V,Ei=new V,Is=new V,Dr=new V,Fr=new V,Ti=new V;function tl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sd=new di,Ps=new V,nl=new V,Li=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ps.subVectors(e,this.center);let t=Ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ps.copy(e.center).add(nl)),this.expandByPoint(Ps.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new V,il=new V,Nr=new V,oi=new V,sl=new V,Br=new V,rl=new V,qs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){il.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(il);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Nr),o=oi.dot(this.direction),l=-oi.dot(Nr),c=oi.lengthSq(),h=Math.abs(1-a*a),d,f,p,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(il).addScaledVector(Nr,f),p}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,s,r){sl.subVectors(t,e),Br.subVectors(n,e),rl.crossVectors(sl,Br);let a=this.direction.dot(rl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,e);let l=o*this.direction.dot(Br.crossVectors(oi,Br));if(l<0)return null;let c=o*this.direction.dot(sl.cross(oi));if(c<0||l+c>a)return null;let h=-o*oi.dot(rl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class i{constructor(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,d,f,p,g,v,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),a=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*d,g=c*h,v=c*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=f-v*d}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+v,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rd,e,ad)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),li.crossVectors(n,sn),li.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),li.crossVectors(n,sn)),li.normalize(),Or.crossVectors(sn,li),s[0]=li.x,s[4]=Or.x,s[8]=sn.x,s[1]=li.y,s[5]=Or.y,s[9]=sn.y,s[2]=li.z,s[6]=Or.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],u=n[14],T=n[3],M=n[7],y=n[11],P=n[15],I=s[0],A=s[4],L=s[8],S=s[12],x=s[1],R=s[5],z=s[9],b=s[13],B=s[2],k=s[6],D=s[10],W=s[14],F=s[3],Y=s[7],oe=s[11],le=s[15];return r[0]=a*I+o*x+l*B+c*F,r[4]=a*A+o*R+l*k+c*Y,r[8]=a*L+o*z+l*D+c*oe,r[12]=a*S+o*b+l*W+c*le,r[1]=h*I+d*x+f*B+p*F,r[5]=h*A+d*R+f*k+p*Y,r[9]=h*L+d*z+f*D+p*oe,r[13]=h*S+d*b+f*W+p*le,r[2]=g*I+v*x+m*B+u*F,r[6]=g*A+v*R+m*k+u*Y,r[10]=g*L+v*z+m*D+u*oe,r[14]=g*S+v*b+m*W+u*le,r[3]=T*I+M*x+y*B+P*F,r[7]=T*A+M*R+y*k+P*Y,r[11]=T*L+M*z+y*D+P*oe,r[15]=T*S+M*b+y*W+P*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+u*(-s*o*h-t*l*d+t*o*f+s*a*d-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],u=e[15],T=d*m*c-v*f*c+v*l*p-o*m*p-d*l*u+o*f*u,M=g*f*c-h*m*c-g*l*p+a*m*p+h*l*u-a*f*u,y=h*v*c-g*d*c+g*o*p-a*v*p-h*o*u+a*d*u,P=g*d*l-h*v*l-g*o*f+a*v*f+h*o*m-a*d*m,I=t*T+n*M+s*y+r*P;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/I;return e[0]=T*A,e[1]=(v*f*r-d*m*r-v*s*p+n*m*p+d*s*u-n*f*u)*A,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*u+n*l*u)*A,e[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*p-n*l*p)*A,e[4]=M*A,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*u+t*f*u)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*u-t*l*u)*A,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*A,e[8]=y*A,e[9]=(g*d*r-h*v*r-g*n*p+t*v*p+h*n*u-t*d*u)*A,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*u+t*o*u)*A,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*A,e[12]=P*A,e[13]=(h*v*s-g*d*s+g*n*f-t*v*f-h*n*m+t*d*m)*A,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*A,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,g=r*d,v=a*h,m=a*d,u=o*d,T=l*c,M=l*h,y=l*d,P=n.x,I=n.y,A=n.z;return s[0]=(1-(v+u))*P,s[1]=(p+y)*P,s[2]=(g-M)*P,s[3]=0,s[4]=(p-y)*I,s[5]=(1-(f+u))*I,s[6]=(m+T)*I,s[7]=0,s[8]=(g+M)*A,s[9]=(m-T)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=es.set(s[0],s[1],s[2]).length(),a=es.set(s[4],s[5],s[6]).length(),o=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Mn.copy(this);let c=1/r,h=1/a,d=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,t.setFromRotationMatrix(Mn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Un){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(o===Un)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Gs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Un){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(a-r),f=(t+e)*c,p=(n+s)*h,g,v;if(o===Un)g=(a+r)*d,v=-2*d;else if(o===Gs)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},es=new V,Mn=new St,rd=new V(0,0,0),ad=new V(1,1,1),li=new V,Or=new V,sn=new V,Fc=new St,Nc=new Kn,Fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},od=0,Bc=new V,ts=new Kn,Gn=new St,Hr=new V,Ls=new V,ld=new V,cd=new Kn,Oc=new V(1,0,0),Hc=new V(0,1,0),kc=new V(0,0,1),zc={type:"added"},hd={type:"removed"},ns={type:"childadded",child:null},al={type:"childremoved",child:null},Qt=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Fn,n=new Kn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Ye}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Oc,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(kc,e)}translateOnAxis(e,t){return Bc.copy(e).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oc,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hr.copy(e):Hr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Ls,Hr,this.up):Gn.lookAt(Hr,Ls,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Gn),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zc),ns.child=e,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hd),al.child=e,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zc),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new V(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new V,Wn=new V,ol=new V,Xn=new V,is=new V,ss=new V,Vc=new V,ll=new V,cl=new V,hl=new V,ul=new bt,dl=new bt,fl=new bt,Ln=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sn.subVectors(s,t),Wn.subVectors(n,t),ol.subVectors(e,t);let a=Sn.dot(Sn),o=Sn.dot(Wn),l=Sn.dot(ol),c=Wn.dot(Wn),h=Wn.dot(ol),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ul,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),Wn.subVectors(e,t),Sn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Sn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;is.subVectors(s,n),ss.subVectors(r,n),ll.subVectors(e,n);let l=is.dot(ll),c=ss.dot(ll);if(l<=0&&c<=0)return t.copy(n);cl.subVectors(e,s);let h=is.dot(cl),d=ss.dot(cl);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(is,a);hl.subVectors(e,r);let p=is.dot(hl),g=ss.dot(hl);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ss,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Vc.subVectors(r,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(Vc,o);let u=1/(m+v+f);return a=v*u,o=f*u,t.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},kr={h:0,s:0,l:0};function pl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=ed(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pl(a,r,e+1/3),this.g=pl(a,r,e),this.b=pl(a,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=Kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return st.fromWorkingColorSpace(Ot.copy(this),e),Math.round(je(Ot.r*255,0,255))*65536+Math.round(je(Ot.g*255,0,255))*256+Math.round(je(Ot.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Yt){st.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(kr);let n=Jo(ci.h,kr.h,t),s=Jo(ci.s,kr.s,t),r=Jo(ci.l,kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Ke;Ke.NAMES=Kh;var ud=0,Jn=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Ri,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=ua,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zt=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new V,zr=new Se,dd=0,Qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ma,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ma&&(e.usage=this.usage),e}};var $s=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zs=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},fd=0,mn=new St,ml=new Qt,rs=new V,rn=new di,Us=new di,It=new V,ut=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jl(e)?Zs:$s)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(rn.min,Us.min),rn.expandByPoint(It),It.addVectors(rn.max,Us.max),rn.expandByPoint(It)):(rn.expandByPoint(Us.min),rn.expandByPoint(Us.max))}rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)It.fromBufferAttribute(o,c),l&&(rs.fromBufferAttribute(e,c),It.add(rs)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new V,l[L]=new V;let c=new V,h=new V,d=new V,f=new Se,p=new Se,g=new Se,v=new V,m=new V;function u(L,S,x){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(c),d.sub(c),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[L].add(v),o[S].add(v),o[x].add(v),l[L].add(m),l[S].add(m),l[x].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,S=T.length;L<S;++L){let x=T[L],R=x.start,z=x.count;for(let b=R,B=R+z;b<B;b+=3)u(e.getX(b+0),e.getX(b+1),e.getX(b+2))}let M=new V,y=new V,P=new V,I=new V;function A(L){P.fromBufferAttribute(s,L),I.copy(P);let S=o[L];M.copy(S),M.sub(P.multiplyScalar(P.dot(S))).normalize(),y.crossVectors(I,S);let R=y.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,R)}for(let L=0,S=T.length;L<S;++L){let x=T[L],R=x.start,z=x.count;for(let b=R,B=R+z;b<B;b+=3)A(e.getX(b+0)),A(e.getX(b+1)),A(e.getX(b+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,d=new V;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new Qe(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gc=new St,wi=new qs,Vr=new Li,Wc=new V,Gr=new V,Wr=new V,Xr=new V,gl=new V,qr=new V,Xc=new V,Yr=new V,at=class extends Qt{constructor(e=new ut,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(gl.fromBufferAttribute(d,e),a?qr.addScaledVector(gl,h):qr.addScaledVector(gl.sub(t),h))}t.add(qr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(Vr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Vr,Wc)===null||wi.origin.distanceToSquared(Wc)>(e.far-e.near)**2))&&(Gc.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=a[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,P=M;y<P;y+=3){let I=o.getX(y),A=o.getX(y+1),L=o.getX(y+2);s=$r(this,u,e,n,c,h,d,I,A,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let T=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=$r(this,a,e,n,c,h,d,T,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=a[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,P=M;y<P;y+=3){let I=y,A=y+1,L=y+2;s=$r(this,u,e,n,c,h,d,I,A,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let T=m,M=m+1,y=m+2;s=$r(this,a,e,n,c,h,d,T,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function pd(i,e,t,n,s,r,a,o){let l;if(e.side===Zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===$n,o),l===null)return null;Yr.copy(o),Yr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:i}}function $r(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Gr),i.getVertexPosition(l,Wr),i.getVertexPosition(c,Xr);let h=pd(i,e,t,n,Gr,Wr,Xr,Xc);if(h){let d=new V;Ln.getBarycoord(Xc,Gr,Wr,Xr,d),s&&(h.uv=Ln.getInterpolatedAttribute(s,o,l,c,d,new Se)),r&&(h.uv1=Ln.getInterpolatedAttribute(r,o,l,c,d,new Se)),a&&(h.normal=Ln.getInterpolatedAttribute(a,o,l,c,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new V,materialIndex:0};Ln.getNormal(Gr,Wr,Xr,f.normal),h.face=f,h.barycoord=d}return h}var an=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(d,2));function g(v,m,u,T,M,y,P,I,A,L,S){let x=y/A,R=P/L,z=y/2,b=P/2,B=I/2,k=A+1,D=L+1,W=0,F=0,Y=new V;for(let oe=0;oe<D;oe++){let le=oe*R-b;for(let de=0;de<k;de++){let Me=de*x-z;Y[v]=Me*T,Y[m]=le*M,Y[u]=B,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[u]=I>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(de/A),d.push(1-oe/L),W+=1}}for(let oe=0;oe<L;oe++)for(let le=0;le<A;le++){let de=f+le+k*oe,Me=f+le+k*(oe+1),Z=f+(le+1)+k*(oe+1),J=f+(le+1)+k*oe;l.push(de,Me,J),l.push(Me,Z,J),F+=6}o.addGroup(p,F,S),p+=F,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=Hi(i[t]);for(let s in n)e[s]=n[s]}return e}function md(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Jh={clone:Hi,merge:Vt},gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ct=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=md(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ks=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Un}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new V,qc=new Se,Yc=new Se,Ht=class extends Ks{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,qc,Yc),t.subVectors(Yc,qc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ca*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=-90,os=1,_a=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(as,os,e,t);s.layers=this.layers,this.add(s);let r=new Ht(as,os,e,t);r.layers=this.layers,this.add(r);let a=new Ht(as,os,e,t);a.layers=this.layers,this.add(a);let o=new Ht(as,os,e,t);o.layers=this.layers,this.add(o);let l=new Ht(as,os,e,t);l.layers=this.layers,this.add(l);let c=new Ht(as,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Js=class extends $t{constructor(e=[],t=Ni,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ma=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Js(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new ct({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:jn});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=kt),new _a(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Lt=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xd={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),u=this._getHandJoint(c,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},js=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qs=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ma,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qt=new V,er=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vs=class extends Jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ls,Ds=new V,cs=new V,hs=new V,us=new Se,Fs=new Se,jh=new St,Zr=new V,Ns=new V,Kr=new V,$c=new Se,vl=new Se,Zc=new Se,tr=class extends Qt{constructor(e=new vs){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sa(t,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new er(n,3,0,!1)),ls.setAttribute("uv",new er(n,2,3,!1))}this.geometry=ls,this.material=e,this.center=new Se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),jh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Jr(Zr.set(-.5,-.5,0),hs,a,cs,s,r),Jr(Ns.set(.5,-.5,0),hs,a,cs,s,r),Jr(Kr.set(.5,.5,0),hs,a,cs,s,r),$c.set(0,0),vl.set(1,0),Zc.set(1,1);let o=e.ray.intersectTriangle(Zr,Ns,Kr,!1,Ds);if(o===null&&(Jr(Ns.set(-.5,.5,0),hs,a,cs,s,r),vl.set(0,1),o=e.ray.intersectTriangle(Zr,Kr,Ns,!1,Ds),o===null))return;let l=e.ray.origin.distanceTo(Ds);l<e.near||l>e.far||t.push({distance:l,point:Ds.clone(),uv:Ln.getInterpolation(Ds,Zr,Ns,Kr,$c,vl,Zc,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Jr(i,e,t,n,s,r){us.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Fs.x=r*us.x-s*us.y,Fs.y=s*us.x+r*us.y):Fs.copy(us),i.copy(e),i.x+=Fs.x,i.y+=Fs.y,i.applyMatrix4(jh)}var nr=class extends $t{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ut,h=Ut,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xl=new V,yd=new V,_d=new Ye,In=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xl.subVectors(n,t).cross(yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_d.getNormalMatrix(e),s=this.coplanarPoint(xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new Li,jr=new V,ir=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],u=s[12],T=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,m-p,y-u).normalize(),n[1].setComponents(l+r,f+c,m+p,y+u).normalize(),n[2].setComponents(l+a,f+h,m+g,y+T).normalize(),n[3].setComponents(l-a,f-h,m-g,y-T).normalize(),n[4].setComponents(l-o,f-d,m-v,y-M).normalize(),t===Un)n[5].setComponents(l+o,f+d,m+v,y+M).normalize();else if(t===Gs)n[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jr.x=s.normal.x>0?e.max.x:e.min.x,jr.y=s.normal.y>0?e.max.y:e.min.y,jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var En=class extends Jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ba=new V,Ea=new V,Kc=new St,Bs=new qs,Qr=new Li,yl=new V,Jc=new V,Tn=class extends Qt{constructor(e=new ut,t=new En){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ba.fromBufferAttribute(t,s-1),Ea.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ba.distanceTo(Ea);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,e.ray.intersectsSphere(Qr)===!1)return;Kc.copy(s).invert(),Bs.copy(e.ray).applyMatrix4(Kc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let u=h.getX(v),T=h.getX(v+1),M=ea(this,e,Bs,l,u,T,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),u=ea(this,e,Bs,l,v,m,g-1);u&&t.push(u)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let u=ea(this,e,Bs,l,v,v+1,v);u&&t.push(u)}if(this.isLineLoop){let v=ea(this,e,Bs,l,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ea(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ba.fromBufferAttribute(o,s),Ea.fromBufferAttribute(o,r),t.distanceSqToSegment(ba,Ea,yl,Jc)>n)return;yl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yl);if(!(c<e.near||c>e.far))return{distance:c,point:Jc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var jc=new V,Qc=new V,gn=class extends Tn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)jc.fromBufferAttribute(t,s),Qc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jc.distanceTo(Qc);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},sr=class extends Tn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var rr=class extends $t{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ar=class extends $t{constructor(e,t,n=gi,s,r,a,o=Ut,l=Ut,c,h=ps){if(h!==ps&&h!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new St;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(je(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xs=class extends on{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ta=class extends xs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ta=new V,_l=new Ql,Ml=new Ql,Sl=new Ql,wa=class extends on{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ta.subVectors(s[0],s[1]).add(s[0]),c=ta);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),_l.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,v,m),Ml.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,v,m),Sl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ml.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Sl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(_l.calc(l),Ml.calc(l),Sl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function eh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Md(i,e){let t=1-i;return t*t*e}function Sd(i,e){return 2*(1-i)*i*e}function bd(i,e){return i*i*e}function Hs(i,e,t,n){return Md(i,e)+Sd(i,t)+bd(i,n)}function Ed(i,e){let t=1-i;return t*t*t*e}function Td(i,e){let t=1-i;return 3*t*t*i*e}function wd(i,e){return 3*(1-i)*i*i*e}function Ad(i,e){return i*i*i*e}function ks(i,e,t,n,s){return Ed(i,e)+Td(i,t)+wd(i,n)+Ad(i,s)}var or=class extends on{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,s.x,r.x,a.x,o.x),ks(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends on{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,s.x,r.x,a.x,o.x),ks(e,s.y,r.y,a.y,o.y),ks(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lr=class extends on{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends on{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends on{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(e,s.x,r.x,a.x),Hs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends on{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(e,s.x,r.x,a.x),Hs(e,s.y,r.y,a.y),Hs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hr=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(eh(o,l.x,c.x,h.x,d.x),eh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:wa,CubicBezierCurve:or,CubicBezierCurve3:Aa,EllipseCurve:xs,LineCurve:lr,LineCurve3:Ca,QuadraticBezierCurve:cr,QuadraticBezierCurve3:Ra,SplineCurve:hr}),Ia=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Cl[s.type]().fromJSON(s))}return this}},ur=class extends Ia{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lr(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new cr(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new or(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new hr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new xs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ys=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,v=[],m=n/2,u=0;T(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Tt(d,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(p,2));function T(){let y=new V,P=new V,I=0,A=(t-e)/n;for(let L=0;L<=r;L++){let S=[],x=L/r,R=x*(t-e)+e;for(let z=0;z<=s;z++){let b=z/s,B=b*l+o,k=Math.sin(B),D=Math.cos(B);P.x=R*k,P.y=-x*n+m,P.z=R*D,d.push(P.x,P.y,P.z),y.set(k,A,D).normalize(),f.push(y.x,y.y,y.z),p.push(b,1-x),S.push(g++)}v.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let x=v[S][L],R=v[S+1][L],z=v[S+1][L+1],b=v[S][L+1];(e>0||S!==0)&&(h.push(x,R,b),I+=3),(t>0||S!==r-1)&&(h.push(R,z,b),I+=3)}c.addGroup(u,I,0),u+=I}function M(y){let P=g,I=new Se,A=new V,L=0,S=y===!0?e:t,x=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;let R=g;for(let z=0;z<=s;z++){let B=z/s*l+o,k=Math.cos(B),D=Math.sin(B);A.x=S*D,A.y=m*x,A.z=S*k,d.push(A.x,A.y,A.z),f.push(0,x,0),I.x=k*.5+.5,I.y=D*.5*x+.5,p.push(I.x,I.y),g++}for(let z=0;z<s;z++){let b=P+z,B=R+z;y===!0?h.push(B,B+1,b):h.push(B+1,B,b),L+=3}c.addGroup(u,L,y===!0?1:2),u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var na=new V,ia=new V,bl=new V,sa=new Ln,Ui=class extends ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ca*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:m,c:u}=sa;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),u.fromBufferAttribute(o,c[2]),sa.getNormal(bl),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let T=0;T<3;T++){let M=(T+1)%3,y=d[T],P=d[M],I=sa[h[T]],A=sa[h[M]],L=`${y}_${P}`,S=`${P}_${y}`;S in f&&f[S]?(bl.dot(f[S].normal)<=r&&(p.push(I.x,I.y,I.z),p.push(A.x,A.y,A.z)),f[S]=null):L in f||(f[L]={index0:c[T],index1:c[M],normal:bl.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:m}=f[g];na.fromBufferAttribute(o,v),ia.fromBufferAttribute(o,m),p.push(na.x,na.y,na.z),p.push(ia.x,ia.y,ia.z)}this.setAttribute("position",new Tt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_s=class extends ur{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ur().fromJSON(s))}return this}};function Cd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ud(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=t;f<s;f+=t){let p=i[f],g=i[f+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return dr(r,a,t,o,l,c,0),a}function Qh(i,e,t,n,s){let r;if(s===Wd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=th(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=th(a/n|0,i[a],i[a+1],r);return r&&Ms(r,r.next)&&(pr(r),r=r.next),r}function Di(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ms(t,t.next)||Mt(t.prev,t,t.next)===0)){if(pr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function dr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Od(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Id(i,n,s,r):Rd(i)){e.push(l.i,i.i,c.i),pr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Pd(Di(i),e),dr(i,e,t,n,s,r,2)):a===2&&Ld(i,e,t,n,s,r):dr(Di(i),e,t,n,s,r,1);break}}}function Rd(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=p&&Os(s,o,r,l,a,c,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Id(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Mt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),g=Math.min(h,d,f),v=Math.max(o,l,c),m=Math.max(h,d,f),u=Rl(p,g,e,t,n),T=Rl(v,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=u&&y&&y.z<=T;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Os(o,h,l,d,c,f,M.x,M.y)&&Mt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Os(o,h,l,d,c,f,y.x,y.y)&&Mt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=u;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Os(o,h,l,d,c,f,M.x,M.y)&&Mt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=T;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Os(o,h,l,d,c,f,y.x,y.y)&&Mt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Pd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ms(n,s)&&tu(n,t,t.next,s)&&fr(n,s)&&fr(s,n)&&(e.push(n.i,t.i,s.i),pr(t),pr(t.next),t=i=s),t=t.next}while(t!==i);return Di(t)}function Ld(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zd(a,o)){let l=nu(a,o);a=Di(a,a.next),l=Di(l,l.next),dr(a,e,t,n,s,r,0),dr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ud(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Qh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(kd(c))}s.sort(Dd);for(let r=0;r<s.length;r++)t=Fd(s[r],t);return t}function Dd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fd(i,e){let t=Nd(i,e);if(!t)return e;let n=nu(t,i);return Di(n,n.next),Di(t,t.next)}function Nd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ms(i,t))return t;do{if(Ms(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&eu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);fr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Bd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Bd(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function Od(i,e,t,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hd(s)}function Hd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Rl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function eu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Os(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&eu(i,e,t,n,s,r,a,o)}function zd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vd(i,e)&&(fr(i,e)&&fr(e,i)&&Gd(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||Ms(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ms(i,e){return i.x===e.x&&i.y===e.y}function tu(i,e,t,n){let s=aa(Mt(i,e,t)),r=aa(Mt(i,e,n)),a=aa(Mt(t,n,i)),o=aa(Mt(t,n,e));return!!(s!==r&&a!==o||s===0&&ra(i,t,e)||r===0&&ra(i,n,e)||a===0&&ra(t,i,n)||o===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function aa(i){return i>0?1:i<0?-1:0}function Vd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&tu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fr(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function Gd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function nu(i,e){let t=Il(i.i,i.x,i.y),n=Il(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function th(i,e,t,n){let s=Il(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Il(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pl=class{static triangulate(e,t,n=2){return Cd(e,t,n)}},fs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];nh(e),ih(n,e);let a=e.length;t.forEach(nh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ih(n,t[l]);let o=Pl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function nh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ih(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var mr=class i extends ut{constructor(e=new _s([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Tt(s,3)),this.setAttribute("uv",new Tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Xd,M,y=!1,P,I,A,L;u&&(M=u.getSpacedPoints(h),y=!0,f=!1,P=u.computeFrenetFrames(h,!1),I=new V,A=new V,L=new V),f||(m=0,p=0,g=0,v=0);let S=o.extractPoints(c),x=S.shape,R=S.holes;if(!fs.isClockWise(x)){x=x.reverse();for(let K=0,re=R.length;K<re;K++){let se=R[K];fs.isClockWise(se)&&(R[K]=se.reverse())}}function b(K){let se=10000000000000001e-36,fe=K[0];for(let ie=1;ie<=K.length;ie++){let C=ie%K.length,_=K[C],q=_.x-fe.x,j=_.y-fe.y,Q=q*q+j*j,ee=Math.max(Math.abs(_.x),Math.abs(_.y),Math.abs(fe.x),Math.abs(fe.y)),Ee=se*ee*ee;if(Q<=Ee){K.splice(C,1),ie--;continue}fe=_}}b(x),R.forEach(b);let B=R.length,k=x;for(let K=0;K<B;K++){let re=R[K];x=x.concat(re)}function D(K,re,se){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(re,se)}let W=x.length;function F(K,re,se){let fe,ie,C,_=K.x-re.x,q=K.y-re.y,j=se.x-K.x,Q=se.y-K.y,ee=_*_+q*q,Ee=_*Q-q*j;if(Math.abs(Ee)>Number.EPSILON){let ve=Math.sqrt(ee),Ce=Math.sqrt(j*j+Q*Q),qe=re.x-q/ve,me=re.y+_/ve,Re=se.x-Q/Ce,Ue=se.y+j/Ce,Fe=((Re-qe)*Q-(Ue-me)*j)/(_*Q-q*j);fe=qe+_*Fe-K.x,ie=me+q*Fe-K.y;let Ae=fe*fe+ie*ie;if(Ae<=2)return new Se(fe,ie);C=Math.sqrt(Ae/2)}else{let ve=!1;_>Number.EPSILON?j>Number.EPSILON&&(ve=!0):_<-Number.EPSILON?j<-Number.EPSILON&&(ve=!0):Math.sign(q)===Math.sign(Q)&&(ve=!0),ve?(fe=-q,ie=_,C=Math.sqrt(ee)):(fe=_,ie=q,C=Math.sqrt(ee/2))}return new Se(fe/C,ie/C)}let Y=[];for(let K=0,re=k.length,se=re-1,fe=K+1;K<re;K++,se++,fe++)se===re&&(se=0),fe===re&&(fe=0),Y[K]=F(k[K],k[se],k[fe]);let oe=[],le,de=Y.concat();for(let K=0,re=B;K<re;K++){let se=R[K];le=[];for(let fe=0,ie=se.length,C=ie-1,_=fe+1;fe<ie;fe++,C++,_++)C===ie&&(C=0),_===ie&&(_=0),le[fe]=F(se[fe],se[C],se[_]);oe.push(le),de=de.concat(le)}let Me=[],Z=[];for(let K=0;K<m;K++){let re=K/m,se=p*Math.cos(re*Math.PI/2),fe=g*Math.sin(re*Math.PI/2)+v;for(let ie=0,C=k.length;ie<C;ie++){let _=D(k[ie],Y[ie],fe);Pe(_.x,_.y,-se),re==0&&Me.push(_)}for(let ie=0,C=B;ie<C;ie++){let _=R[ie];le=oe[ie];let q=[];for(let j=0,Q=_.length;j<Q;j++){let ee=D(_[j],le[j],fe);Pe(ee.x,ee.y,-se),re==0&&q.push(ee)}re==0&&Z.push(q)}}let J=fs.triangulateShape(Me,Z),ue=J.length,ce=g+v;for(let K=0;K<W;K++){let re=f?D(x[K],de[K],ce):x[K];y?(A.copy(P.normals[0]).multiplyScalar(re.x),I.copy(P.binormals[0]).multiplyScalar(re.y),L.copy(M[0]).add(A).add(I),Pe(L.x,L.y,L.z)):Pe(re.x,re.y,0)}for(let K=1;K<=h;K++)for(let re=0;re<W;re++){let se=f?D(x[re],de[re],ce):x[re];y?(A.copy(P.normals[K]).multiplyScalar(se.x),I.copy(P.binormals[K]).multiplyScalar(se.y),L.copy(M[K]).add(A).add(I),Pe(L.x,L.y,L.z)):Pe(se.x,se.y,d/h*K)}for(let K=m-1;K>=0;K--){let re=K/m,se=p*Math.cos(re*Math.PI/2),fe=g*Math.sin(re*Math.PI/2)+v;for(let ie=0,C=k.length;ie<C;ie++){let _=D(k[ie],Y[ie],fe);Pe(_.x,_.y,d+se)}for(let ie=0,C=R.length;ie<C;ie++){let _=R[ie];le=oe[ie];for(let q=0,j=_.length;q<j;q++){let Q=D(_[q],le[q],fe);y?Pe(Q.x,Q.y+M[h-1].y,M[h-1].x+se):Pe(Q.x,Q.y,d+se)}}}be(),Le();function be(){let K=s.length/3;if(f){let re=0,se=W*re;for(let fe=0;fe<ue;fe++){let ie=J[fe];Ve(ie[2]+se,ie[1]+se,ie[0]+se)}re=h+m*2,se=W*re;for(let fe=0;fe<ue;fe++){let ie=J[fe];Ve(ie[0]+se,ie[1]+se,ie[2]+se)}}else{for(let re=0;re<ue;re++){let se=J[re];Ve(se[2],se[1],se[0])}for(let re=0;re<ue;re++){let se=J[re];Ve(se[0]+W*h,se[1]+W*h,se[2]+W*h)}}n.addGroup(K,s.length/3-K,0)}function Le(){let K=s.length/3,re=0;Ie(k,re),re+=k.length;for(let se=0,fe=R.length;se<fe;se++){let ie=R[se];Ie(ie,re),re+=ie.length}n.addGroup(K,s.length/3-K,1)}function Ie(K,re){let se=K.length;for(;--se>=0;){let fe=se,ie=se-1;ie<0&&(ie=K.length-1);for(let C=0,_=h+m*2;C<_;C++){let q=W*C,j=W*(C+1),Q=re+fe+q,ee=re+ie+q,Ee=re+ie+j,ve=re+fe+j;ke(Q,ee,Ee,ve)}}}function Pe(K,re,se){l.push(K),l.push(re),l.push(se)}function Ve(K,re,se){H(K),H(re),H(se);let fe=s.length/3,ie=T.generateTopUV(n,s,fe-3,fe-2,fe-1);rt(ie[0]),rt(ie[1]),rt(ie[2])}function ke(K,re,se,fe){H(K),H(re),H(fe),H(re),H(se),H(fe);let ie=s.length/3,C=T.generateSideWallUV(n,s,ie-6,ie-3,ie-2,ie-1);rt(C[0]),rt(C[1]),rt(C[3]),rt(C[1]),rt(C[2]),rt(C[3])}function H(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function rt(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,e.options)}},Xd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Se(r,a),new Se(o,l),new Se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],u=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-d),new Se(f,1-g),new Se(v,1-u)]:[new Se(o,1-l),new Se(h,1-d),new Se(p,1-g),new Se(m,1-u)]}};function qd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ln=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,p=[],g=[],v=[],m=[];for(let u=0;u<h;u++){let T=u*f-a;for(let M=0;M<c;M++){let y=M*d-r;g.push(y,-T,0),v.push(0,0,1),m.push(M/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<o;T++){let M=T+c*u,y=T+c*(u+1),P=T+1+c*(u+1),I=T+1+c*u;p.push(M,y,I),p.push(y,P,I)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var gr=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new V,f=new V,p=[],g=[],v=[],m=[];for(let u=0;u<=n;u++){let T=[],M=u/n,y=0;u===0&&a===0?y=.5/t:u===n&&l===Math.PI&&(y=-.5/t);for(let P=0;P<=t;P++){let I=P/t;d.x=-e*Math.cos(s+I*r)*Math.sin(a+M*o),d.y=e*Math.cos(a+M*o),d.z=e*Math.sin(s+I*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(I+y,1-M),T.push(c++)}h.push(T)}for(let u=0;u<n;u++)for(let T=0;T<t;T++){let M=h[u][T+1],y=h[u][T],P=h[u+1][T],I=h[u+1][T+1];(u!==0||a>0)&&p.push(M,y,I),(u!==n-1||l<Math.PI)&&p.push(y,P,I)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pa=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},La=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ua=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=e,o=2*t-n;break;case wl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:a=e,l=2*n-t;break;case wl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,u=-f*m+2*f*v-f*g,T=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let P=0;P!==o;++P)r[P]=u*a[h+P]+T*a[c+P]+M*a[l+P]+y*a[d+P];return r}},Da=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Fa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oa(t,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oa(e.times,Array),values:oa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Yd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[f+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=pa;var fi=class extends cn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=zs;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="color";var Ba=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="number";var Oa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},vr=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends cn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=zs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="vector";var ka=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},iu=new ka,za=class{constructor(e){this.manager=e!==void 0?e:iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var Va=class extends Ks{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ga=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var ec="\\[\\]\\.:\\/",$d=new RegExp("["+ec+"]","g"),tc="[^"+ec+"]",Zd="[^"+ec.replace("\\.","")+"]",Kd=/((?:WC+[\/:])*)/.source.replace("WC",tc),Jd=/(WCOD+)?/.source.replace("WCOD",Zd),jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),Qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),ef=new RegExp("^"+Kd+Jd+jd+Qd+"$"),tf=["material","materials","bones","map"],Ll=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($d,"")}static parseTrackName(e){let t=ef.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Ll;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);function nc(i,e,t,n){let s=nf(n);switch(t){case Vl:return i*e;case Wl:return i*e;case Xl:return i*e*2;case ql:return i*e/s.components*s.byteLength;case io:return i*e/s.components*s.byteLength;case Yl:return i*e*2/s.components*s.byteLength;case so:return i*e*2/s.components*s.byteLength;case Gl:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case ro:return i*e*4/s.components*s.byteLength;case _r:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(e,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(e,8)/2;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Er:case Co:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Po:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nf(i){switch(i){case Bn:case Hl:return{byteLength:1,components:1};case Ss:case kl:case xn:return{byteLength:2,components:1};case to:case no:return{byteLength:2,components:4};case gi:case eo:case hn:return{byteLength:4,components:1};case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function Au(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rf=`#define PI 3.141592653589793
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
} // validated`,If=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pf=`vec3 transformedNormal = objectNormal;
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
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Of=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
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
}`,$f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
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
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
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
#endif`,sp=`struct PhysicalMaterial {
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
}`,rp=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,am=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,dm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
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
}`,xm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Cm=`#define PHONG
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
}`,Rm=`#define STANDARD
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
}`,Pm=`#define TOON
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
}`,Lm=`#define TOON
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Nm=`uniform vec3 color;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:af,alphahash_pars_fragment:of,alphamap_fragment:lf,alphamap_pars_fragment:cf,alphatest_fragment:hf,alphatest_pars_fragment:uf,aomap_fragment:df,aomap_pars_fragment:ff,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:vf,bsdfs:xf,iridescence_fragment:yf,bumpmap_pars_fragment:_f,clipping_planes_fragment:Mf,clipping_planes_pars_fragment:Sf,clipping_planes_pars_vertex:bf,clipping_planes_vertex:Ef,color_fragment:Tf,color_pars_fragment:wf,color_pars_vertex:Af,color_vertex:Cf,common:Rf,cube_uv_reflection_fragment:If,defaultnormal_vertex:Pf,displacementmap_pars_vertex:Lf,displacementmap_vertex:Uf,emissivemap_fragment:Df,emissivemap_pars_fragment:Ff,colorspace_fragment:Nf,colorspace_pars_fragment:Bf,envmap_fragment:Of,envmap_common_pars_fragment:Hf,envmap_pars_fragment:kf,envmap_pars_vertex:zf,envmap_physical_pars_fragment:jf,envmap_vertex:Vf,fog_vertex:Gf,fog_pars_vertex:Wf,fog_fragment:Xf,fog_pars_fragment:qf,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:$f,lights_lambert_fragment:Zf,lights_lambert_pars_fragment:Kf,lights_pars_begin:Jf,lights_toon_fragment:Qf,lights_toon_pars_fragment:ep,lights_phong_fragment:tp,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:ap,lights_fragment_end:op,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:up,map_fragment:dp,map_pars_fragment:fp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:vp,morphinstance_vertex:xp,morphcolor_vertex:yp,morphnormal_vertex:_p,morphtarget_pars_vertex:Mp,morphtarget_vertex:Sp,normal_fragment_begin:bp,normal_fragment_maps:Ep,normal_pars_fragment:Tp,normal_pars_vertex:wp,normal_vertex:Ap,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Rp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Pp,iridescence_pars_fragment:Lp,opaque_fragment:Up,packing:Dp,premultiplied_alpha_fragment:Fp,project_vertex:Np,dithering_fragment:Bp,dithering_pars_fragment:Op,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Wp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Yp,skinnormal_vertex:$p,specularmap_fragment:Zp,specularmap_pars_fragment:Kp,tonemapping_fragment:Jp,tonemapping_pars_fragment:jp,transmission_fragment:Qp,transmission_pars_fragment:em,uv_pars_fragment:tm,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:sm,background_vert:rm,background_frag:am,backgroundCube_vert:om,backgroundCube_frag:lm,cube_vert:cm,cube_frag:hm,depth_vert:um,depth_frag:dm,distanceRGBA_vert:fm,distanceRGBA_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:vm,linedashed_frag:xm,meshbasic_vert:ym,meshbasic_frag:_m,meshlambert_vert:Mm,meshlambert_frag:Sm,meshmatcap_vert:bm,meshmatcap_frag:Em,meshnormal_vert:Tm,meshnormal_frag:wm,meshphong_vert:Am,meshphong_frag:Cm,meshphysical_vert:Rm,meshphysical_frag:Im,meshtoon_vert:Pm,meshtoon_frag:Lm,points_vert:Um,points_frag:Dm,shadow_vert:Fm,shadow_frag:Nm,sprite_vert:Bm,sprite_frag:Om},Te={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},On={basic:{uniforms:Vt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Vt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Vt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Vt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Vt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Vt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Vt([Te.points,Te.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Vt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Vt([Te.common,Te.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Vt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Vt([Te.sprite,Te.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Vt([Te.common,Te.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Vt([Te.lights,Te.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};On.physical={uniforms:Vt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Uo={r:0,b:0,g:0},ki=new Fn,Hm=new St;function km(i,e,t,n,s,r,a){let o=new Ke(0),l=r===!0?0:1,c,h,d=null,f=0,p=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function v(M){let y=!1,P=g(M);P===null?u(o,l):P&&P.isColor&&(u(P,1),y=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let P=g(y);P&&(P.isCubeTexture||P.mapping===xr)?(h===void 0&&(h=new at(new an(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:Hi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ki.copy(y.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(ki)),h.material.toneMapped=st.getTransfer(P.colorSpace)!==ot,(d!==P||f!==P.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=P,f=P.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new at(new ln(2,2),new ct({name:"BackgroundMaterial",uniforms:Hi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=st.getTransfer(P.colorSpace)!==ot,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||f!==P.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=P,f=P.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,y){M.getRGB(Uo,jl(i)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,y,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(o,l)},render:v,addToRenderList:m,dispose:T}}function zm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(x,R,z,b,B){let k=!1,D=d(b,z,R);r!==D&&(r=D,c(r.object)),k=p(x,b,z,B),k&&g(x,b,z,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(x,R,z,b),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,R,z){let b=z.wireframe===!0,B=n[x.id];B===void 0&&(B={},n[x.id]=B);let k=B[R.id];k===void 0&&(k={},B[R.id]=k);let D=k[b];return D===void 0&&(D=f(l()),k[b]=D),D}function f(x){let R=[],z=[],b=[];for(let B=0;B<t;B++)R[B]=0,z[B]=0,b[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:b,object:x,attributes:{},index:null}}function p(x,R,z,b){let B=r.attributes,k=R.attributes,D=0,W=z.getAttributes();for(let F in W)if(W[F].location>=0){let oe=B[F],le=k[F];if(le===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(le=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(le=x.instanceColor)),oe===void 0||oe.attribute!==le||le&&oe.data!==le.data)return!0;D++}return r.attributesNum!==D||r.index!==b}function g(x,R,z,b){let B={},k=R.attributes,D=0,W=z.getAttributes();for(let F in W)if(W[F].location>=0){let oe=k[F];oe===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor));let le={};le.attribute=oe,oe&&oe.data&&(le.data=oe.data),B[F]=le,D++}r.attributes=B,r.attributesNum=D,r.index=b}function v(){let x=r.newAttributes;for(let R=0,z=x.length;R<z;R++)x[R]=0}function m(x){u(x,0)}function u(x,R){let z=r.newAttributes,b=r.enabledAttributes,B=r.attributeDivisors;z[x]=1,b[x]===0&&(i.enableVertexAttribArray(x),b[x]=1),B[x]!==R&&(i.vertexAttribDivisor(x,R),B[x]=R)}function T(){let x=r.newAttributes,R=r.enabledAttributes;for(let z=0,b=R.length;z<b;z++)R[z]!==x[z]&&(i.disableVertexAttribArray(z),R[z]=0)}function M(x,R,z,b,B,k,D){D===!0?i.vertexAttribIPointer(x,R,z,B,k):i.vertexAttribPointer(x,R,z,b,B,k)}function y(x,R,z,b){v();let B=b.attributes,k=z.getAttributes(),D=R.defaultAttributeValues;for(let W in k){let F=k[W];if(F.location>=0){let Y=B[W];if(Y===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor)),Y!==void 0){let oe=Y.normalized,le=Y.itemSize,de=e.get(Y);if(de===void 0)continue;let Me=de.buffer,Z=de.type,J=de.bytesPerElement,ue=Z===i.INT||Z===i.UNSIGNED_INT||Y.gpuType===eo;if(Y.isInterleavedBufferAttribute){let ce=Y.data,be=ce.stride,Le=Y.offset;if(ce.isInstancedInterleavedBuffer){for(let Ie=0;Ie<F.locationSize;Ie++)u(F.location+Ie,ce.meshPerAttribute);x.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ie=0;Ie<F.locationSize;Ie++)m(F.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let Ie=0;Ie<F.locationSize;Ie++)M(F.location+Ie,le/F.locationSize,Z,oe,be*J,(Le+le/F.locationSize*Ie)*J,ue)}else{if(Y.isInstancedBufferAttribute){for(let ce=0;ce<F.locationSize;ce++)u(F.location+ce,Y.meshPerAttribute);x.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ce=0;ce<F.locationSize;ce++)m(F.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let ce=0;ce<F.locationSize;ce++)M(F.location+ce,le/F.locationSize,Z,oe,le*J,le/F.locationSize*ce*J,ue)}}else if(D!==void 0){let oe=D[W];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(F.location,oe);break;case 3:i.vertexAttrib3fv(F.location,oe);break;case 4:i.vertexAttrib4fv(F.location,oe);break;default:i.vertexAttrib1fv(F.location,oe)}}}}T()}function P(){L();for(let x in n){let R=n[x];for(let z in R){let b=R[z];for(let B in b)h(b[B].object),delete b[B];delete R[z]}delete n[x]}}function I(x){if(n[x.id]===void 0)return;let R=n[x.id];for(let z in R){let b=R[z];for(let B in b)h(b[B].object),delete b[B];delete R[z]}delete n[x.id]}function A(x){for(let R in n){let z=n[R];if(z[x.id]===void 0)continue;let b=z[x.id];for(let B in b)h(b[B].object),delete b[B];delete z[x.id]}}function L(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:I,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function Vm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Gm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==en&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let L=A===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hn&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:P,maxSamples:I}}function Wm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new In,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,M=T*4,y=u.clippingState||null;l.value=y,y=h(g,f,M,p);for(let P=0;P!==M;++P)y[P]=t[P];u.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let u=p+v*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,y=p;M!==v;++M,y+=4)a.copy(d[M]).applyMatrix4(T,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Xm(i){let e=new WeakMap;function t(a,o){return o===Ja?a.mapping=Ni:o===ja&&(a.mapping=Bi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ja||o===ja)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ma(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ws=4,su=[.125,.215,.35,.446,.526,.582],Gi=20,ic=new Va,ru=new Ke,sc=null,rc=0,ac=0,oc=!1,Vi=(1+Math.sqrt(5))/2,Ts=1/Vi,au=[new V(-Vi,Ts,0),new V(Vi,Ts,0),new V(-Ts,0,Vi),new V(Ts,0,Vi),new V(0,Vi,-Ts),new V(0,Vi,Ts),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],qm=new V,No=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=qm}=r;sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sc,rc,ac),this._renderer.xr.enabled=oc,e.scissorTest=!1,Do(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ni||e.mapping===Bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:xn,format:en,colorSpace:Pi,depthBuffer:!1},s=ou(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ym(r)),this._blurMaterial=$m(r,e,t)}return s}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,ic)}_sceneToCubeUV(e,t,n,s,r){let l=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(ru),d.toneMapping=wn,d.autoClear=!1;let g=new zt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),v=new at(new an,g),m=!1,u=e.background;u?u.isColor&&(g.color.copy(u),e.background=null,m=!0):(g.color.copy(ru),m=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let y=this._cubeSize;Do(s,M*y,T>2?y:0,y,y),d.setRenderTarget(s),m&&d.render(v,l),d.render(e,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=u}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ni||e.mapping===Bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Do(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ic)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=au[(s-r-1)%au.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new at(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Gi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Gi;m>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);let u=[],T=0;for(let A=0;A<Gi;++A){let L=A/v,S=Math.exp(-L*L/2);u.push(S),A===0?T+=S:A<m&&(T+=2*S)}for(let A=0;A<u.length;A++)u[A]=u[A]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let y=this._sizeLods[s],P=3*y*(s>M-ws?s-M+ws:0),I=4*(this._cubeSize-y);Do(t,P,I,3*y,2*y),l.setRenderTarget(t),l.render(d,ic)}};function Ym(i){let e=[],t=[],n=[],s=i,r=i-ws+1+su.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ws?l=su[a-i+ws-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,u=1,T=new Float32Array(v*g*p),M=new Float32Array(m*g*p),y=new Float32Array(u*g*p);for(let I=0;I<p;I++){let A=I%3*2/3-1,L=I>2?0:-1,S=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];T.set(S,v*g*I),M.set(f,m*g*I);let x=[I,I,I,I,I,I];y.set(x,u*g*I)}let P=new ut;P.setAttribute("position",new Qe(T,v)),P.setAttribute("uv",new Qe(M,m)),P.setAttribute("faceIndex",new Qe(y,u)),e.push(P),s>ws&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ou(i,e,t){let n=new Dn(i,e,t);return n.texture.mapping=xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Do(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function $m(i,e,t){let n=new Float32Array(Gi),s=new V(0,1,0);return new ct({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function lu(){return new ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function cu(){return new ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function Zm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ja||l===ja,h=l===Ni||l===Bi;if(c||h){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new No(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new No(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Km(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jm(i,e,t,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let T=p.array;v=p.version;for(let M=0,y=T.length;M<y;M+=3){let P=T[M+0],I=T[M+1],A=T[M+2];f.push(P,I,I,A,A,P)}}else if(g!==void 0){let T=g.array;v=g.version;for(let M=0,y=T.length/3-1;M<y;M+=3){let P=M+0,I=M+1,A=M+2;f.push(P,I,I,A,A,P)}}else return;let m=new(Jl(f)?Zs:$s)(f,1);m.version=v;let u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function jm(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function d(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let u=0;for(let T=0;T<g;T++)u+=p[T]*v[T];t.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Qm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function eg(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let I=new Float32Array(y*P*4*d),A=new Xs(I,y,P,d);A.type=hn,A.needsUpdate=!0;let L=M*4;for(let x=0;x<d;x++){let R=m[x],z=u[x],b=T[x],B=y*P*4*x;for(let k=0;k<R.count;k++){let D=k*L;p===!0&&(s.fromBufferAttribute(R,k),I[B+D+0]=s.x,I[B+D+1]=s.y,I[B+D+2]=s.z,I[B+D+3]=0),g===!0&&(s.fromBufferAttribute(z,k),I[B+D+4]=s.x,I[B+D+5]=s.y,I[B+D+6]=s.z,I[B+D+7]=0),v===!0&&(s.fromBufferAttribute(b,k),I[B+D+8]=s.x,I[B+D+9]=s.y,I[B+D+10]=s.z,I[B+D+11]=b.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new Se(y,P)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function tg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Cu=new $t,hu=new ar(1,1),Ru=new Xs,Iu=new ya,Pu=new Js,uu=[],du=[],fu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function Cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=uu[s];if(r===void 0&&(r=new Float32Array(s),uu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oo(i,e){let t=du[e];t===void 0&&(t=new Int32Array(e),du[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),Rt(t,n)}}function og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),Rt(t,n)}}function lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;fu.set(n),i.uniformMatrix4fv(this.addr,!1,fu),Rt(t,n)}}function cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hu.compareFunction=Zl,r=hu):r=Cu,t.setTexture2D(e||r,s)}function xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Iu,s)}function yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Pu,s)}function _g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ru,s)}function Mg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return _g}}function Sg(i,e){i.uniform1fv(this.addr,e)}function bg(i,e){let t=Cs(e,this.size,2);i.uniform2fv(this.addr,t)}function Eg(i,e){let t=Cs(e,this.size,3);i.uniform3fv(this.addr,t)}function Tg(i,e){let t=Cs(e,this.size,4);i.uniform4fv(this.addr,t)}function wg(i,e){let t=Cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ag(i,e){let t=Cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cg(i,e){let t=Cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rg(i,e){i.uniform1iv(this.addr,e)}function Ig(i,e){i.uniform2iv(this.addr,e)}function Pg(i,e){i.uniform3iv(this.addr,e)}function Lg(i,e){i.uniform4iv(this.addr,e)}function Ug(i,e){i.uniform1uiv(this.addr,e)}function Dg(i,e){i.uniform2uiv(this.addr,e)}function Fg(i,e){i.uniform3uiv(this.addr,e)}function Ng(i,e){i.uniform4uiv(this.addr,e)}function Bg(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Cu,r[a])}function Og(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Iu,r[a])}function Hg(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Pu,r[a])}function kg(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ru,r[a])}function zg(i){switch(i){case 5126:return Sg;case 35664:return bg;case 35665:return Eg;case 35666:return Tg;case 35674:return wg;case 35675:return Ag;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Ug;case 36294:return Dg;case 36295:return Fg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return kg}}var cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mg(t.type)}},hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zg(t.type)}},uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lc=/(\w+)(\])?(\[|\.)?/g;function gu(i,e){i.seq.push(e),i.map[e.id]=e}function Vg(i,e,t){let n=i.name,s=n.length;for(lc.lastIndex=0;;){let r=lc.exec(n),a=lc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gu(t,c===void 0?new cc(o,i,e):new hc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new uc(o),gu(t,d)),t=d}}}var As=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Vg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function vu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gg=37297,Wg=0;function Xg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var xu=new Ye;function qg(i){st._getMatrix(xu,st.workingColorSpace,i);let e=`mat3( ${xu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Vs:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Xg(i.getShaderSource(e),a)}else return s}function Yg(i,e){let t=qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $g(i,e){let t;switch(e){case Ah:t="Linear";break;case Ch:t="Reinhard";break;case Rh:t="Cineon";break;case Ih:t="ACESFilmic";break;case Lh:t="AgX";break;case Uh:t="Neutral";break;case Ph:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fo=new V;function Zg(){st.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function Jg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function wr(i){return i!==""}function _u(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(i){return i.replace(Qg,t0)}var e0=new Map;function t0(i,e){let t=Ze[e];if(t===void 0){let n=e0.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dc(t)}var n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(n0,i0)}function i0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function s0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ah?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function r0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ni:case Bi:e="ENVMAP_TYPE_CUBE";break;case xr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bi:e="ENVMAP_MODE_REFRACTION";break}return e}function o0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bl:e="ENVMAP_BLENDING_MULTIPLY";break;case Th:e="ENVMAP_BLENDING_MIX";break;case wh:e="ENVMAP_BLENDING_ADD";break}return e}function l0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function c0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=s0(t),c=r0(t),h=a0(t),d=o0(t),f=l0(t),p=Kg(t),g=Jg(r),v=s.createProgram(),m,u,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wr).join(`
`),u.length>0&&(u+=`
`)):(m=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),u=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wn?"#define TONE_MAPPING":"",t.toneMapping!==wn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==wn?$g("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Yg("linearToOutputTexel",t.outputColorSpace),Zg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),a=dc(a),a=_u(a,t),a=Mu(a,t),o=dc(o),o=_u(o,t),o=Mu(o,t),a=Su(a),o=Su(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=T+m+a,y=T+u+o,P=vu(s,s.VERTEX_SHADER,M),I=vu(s,s.FRAGMENT_SHADER,y);s.attachShader(v,P),s.attachShader(v,I),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(v).trim(),b=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(I).trim(),k=!0,D=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,I);else{let W=yu(s,P,"vertex"),F=yu(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+W+`
`+F)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(b===""||B==="")&&(D=!1);D&&(R.diagnostics={runnable:k,programLog:z,vertexShader:{log:b,prefix:m},fragmentShader:{log:B,prefix:u}})}s.deleteShader(P),s.deleteShader(I),L=new As(s,v),S=jg(s,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Gg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=I,this}var h0=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pc(e),t.set(e,n)),n}},pc=class{constructor(e){this.id=h0++,this.code=e,this.usedTimes=0}};function u0(i,e,t,n,s,r,a){let o=new Ys,l=new fc,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,R,z,b){let B=z.fog,k=b.geometry,D=S.isMeshStandardMaterial?z.environment:null,W=(S.isMeshStandardMaterial?t:e).get(S.envMap||D),F=W&&W.mapping===xr?W.image.height:null,Y=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let oe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,le=oe!==void 0?oe.length:0,de=0;k.morphAttributes.position!==void 0&&(de=1),k.morphAttributes.normal!==void 0&&(de=2),k.morphAttributes.color!==void 0&&(de=3);let Me,Z,J,ue;if(Y){let ge=On[Y];Me=ge.vertexShader,Z=ge.fragmentShader}else Me=S.vertexShader,Z=S.fragmentShader,l.update(S),J=l.getVertexShaderID(S),ue=l.getFragmentShaderID(S);let ce=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Le=b.isInstancedMesh===!0,Ie=b.isBatchedMesh===!0,Pe=!!S.map,Ve=!!S.matcap,ke=!!W,H=!!S.aoMap,rt=!!S.lightMap,K=!!S.bumpMap,re=!!S.normalMap,se=!!S.displacementMap,fe=!!S.emissiveMap,ie=!!S.metalnessMap,C=!!S.roughnessMap,_=S.anisotropy>0,q=S.clearcoat>0,j=S.dispersion>0,Q=S.iridescence>0,ee=S.sheen>0,Ee=S.transmission>0,ve=_&&!!S.anisotropyMap,Ce=q&&!!S.clearcoatMap,qe=q&&!!S.clearcoatNormalMap,me=q&&!!S.clearcoatRoughnessMap,Re=Q&&!!S.iridescenceMap,Ue=Q&&!!S.iridescenceThicknessMap,Fe=ee&&!!S.sheenColorMap,Ae=ee&&!!S.sheenRoughnessMap,We=!!S.specularMap,Xe=!!S.specularColorMap,nt=!!S.specularIntensityMap,G=Ee&&!!S.transmissionMap,xe=Ee&&!!S.thicknessMap,te=!!S.gradientMap,X=!!S.alphaMap,ae=S.alphaTest>0,he=!!S.alphaHash,ye=!!S.extensions,Ge=wn;S.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ge=i.toneMapping);let ze={shaderID:Y,shaderType:S.type,shaderName:S.name,vertexShader:Me,fragmentShader:Z,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:ue,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&b._colorsTexture!==null,instancing:Le,instancingColor:Le&&b.instanceColor!==null,instancingMorph:Le&&b.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Pi,alphaToCoverage:!!S.alphaToCoverage,map:Pe,matcap:Ve,envMap:ke,envMapMode:ke&&W.mapping,envMapCubeUVHeight:F,aoMap:H,lightMap:rt,bumpMap:K,normalMap:re,displacementMap:f&&se,emissiveMap:fe,normalMapObjectSpace:re&&S.normalMapType===Oh,normalMapTangentSpace:re&&S.normalMapType===Bh,metalnessMap:ie,roughnessMap:C,anisotropy:_,anisotropyMap:ve,clearcoat:q,clearcoatMap:Ce,clearcoatNormalMap:qe,clearcoatRoughnessMap:me,dispersion:j,iridescence:Q,iridescenceMap:Re,iridescenceThicknessMap:Ue,sheen:ee,sheenColorMap:Fe,sheenRoughnessMap:Ae,specularMap:We,specularColorMap:Xe,specularIntensityMap:nt,transmission:Ee,transmissionMap:G,thicknessMap:xe,gradientMap:te,opaque:S.transparent===!1&&S.blending===Ri&&S.alphaToCoverage===!1,alphaMap:X,alphaTest:ae,alphaHash:he,combine:S.combine,mapUv:Pe&&v(S.map.channel),aoMapUv:H&&v(S.aoMap.channel),lightMapUv:rt&&v(S.lightMap.channel),bumpMapUv:K&&v(S.bumpMap.channel),normalMapUv:re&&v(S.normalMap.channel),displacementMapUv:se&&v(S.displacementMap.channel),emissiveMapUv:fe&&v(S.emissiveMap.channel),metalnessMapUv:ie&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:ve&&v(S.anisotropyMap.channel),clearcoatMapUv:Ce&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:qe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(S.sheenRoughnessMap.channel),specularMapUv:We&&v(S.specularMap.channel),specularColorMapUv:Xe&&v(S.specularColorMap.channel),specularIntensityMapUv:nt&&v(S.specularIntensityMap.channel),transmissionMapUv:G&&v(S.transmissionMap.channel),thicknessMapUv:xe&&v(S.thicknessMap.channel),alphaMapUv:X&&v(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(re||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!k.attributes.uv&&(Pe||X),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:be,skinning:b.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:de,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Pe&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===ot,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Dt,flipSided:S.side===Zt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ye&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&S.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function u(S){let x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(T(x,S),M(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function T(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function M(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let x=g[S.type],R;if(x){let z=On[x];R=Jh.clone(z.uniforms)}else R=S.uniforms;return R}function P(S,x){let R;for(let z=0,b=h.length;z<b;z++){let B=h[z];if(B.cacheKey===x){R=B,++R.usedTimes;break}}return R===void 0&&(R=new c0(i,x,S,r),h.push(R)),R}function I(S){if(--S.usedTimes===0){let x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:P,releaseProgram:I,releaseShaderCache:A,programs:h,dispose:L}}function d0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Eu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,p,g,v,m){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=v,u.group=m),e++,u}function o(d,f,p,g,v,m){let u=a(d,f,p,g,v,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function l(d,f,p,g,v,m){let u=a(d,f,p,g,v,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||f0),n.length>1&&n.sort(f||Eu),s.length>1&&s.sort(f||Eu)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function p0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Tu,i.set(n,[a])):s>=r.length?(a=new Tu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function m0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ke};break;case"SpotLight":t={position:new V,direction:new V,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function g0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var v0=0;function x0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y0(i){let e=new m0,t=g0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new St,a=new St;function o(c){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,T=0,M=0,y=0,P=0,I=0,A=0;c.sort(x0);for(let S=0,x=c.length;S<x;S++){let R=c[S],z=R.color,b=R.intensity,B=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*b,d+=z.g*b,f+=z.b*b;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],b);A++}else if(R.isDirectionalLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,F=t.get(R);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=R.shadow.matrix,T++}n.directional[p]=D,p++}else if(R.isSpotLight){let D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(z).multiplyScalar(b),D.distance=B,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[v]=D;let W=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,W.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[v]=W.matrix,R.castShadow){let F=t.get(R);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=k,y++}v++}else if(R.isRectAreaLight){let D=e.get(R);D.color.copy(z).multiplyScalar(b),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=D,m++}else if(R.isPointLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let W=R.shadow,F=t.get(R);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,F.shadowCameraNear=W.camera.near,F.shadowCameraFar=W.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=D,g++}else if(R.isHemisphereLight){let D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(b),D.groundColor.copy(R.groundColor).multiplyScalar(b),n.hemi[u]=D,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==u||L.numDirectionalShadows!==T||L.numPointShadows!==M||L.numSpotShadows!==y||L.numSpotMaps!==P||L.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+P-I,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=u,L.numDirectionalShadows=T,L.numPointShadows=M,L.numSpotShadows=y,L.numSpotMaps=P,L.numLightProbes=A,n.version=v0++)}function l(c,h){let d=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let u=0,T=c.length;u<T;u++){let M=c[u];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function wu(i){let e=new y0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new wu(i),e.set(s,[o])):r>=a.length?(o=new wu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S0=`uniform sampler2D shadow_pass;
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
}`;function b0(i,e,t){let n=new ir,s=new Se,r=new Se,a=new bt,o=new Pa({depthPacking:Nh}),l=new La,c={},h=t.maxTextureSize,d={[$n]:Zt,[Zt]:$n,[Dt]:Dt},f=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:M0,fragmentShader:S0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new ut;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let u=this.type;this.render=function(I,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let S=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),z=i.state;z.setBlending(jn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let b=u!==Nn&&this.type===Nn,B=u===Nn&&this.type!==Nn;for(let k=0,D=I.length;k<D;k++){let W=I[k],F=W.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Y=F.getFrameExtents();if(s.multiply(Y),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,F.mapSize.y=r.y)),F.map===null||b===!0||B===!0){let le=this.type!==Nn?{minFilter:Ut,magFilter:Ut}:{};F.map!==null&&F.map.dispose(),F.map=new Dn(s.x,s.y,le),F.map.texture.name=W.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let oe=F.getViewportCount();for(let le=0;le<oe;le++){let de=F.getViewport(le);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),z.viewport(a),F.updateMatrices(W,le),n=F.getFrustum(),y(A,L,F.camera,W,this.type)}F.isPointLightShadow!==!0&&this.type===Nn&&T(F,L),F.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,R)};function T(I,A){let L=e.update(v);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Dn(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,v,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(A,null,L,p,v,null)}function M(I,A,L,S){let x=null,R=L.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(R!==void 0)x=R;else if(x=L.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let z=x.uuid,b=A.uuid,B=c[z];B===void 0&&(B={},c[z]=B);let k=B[b];k===void 0&&(k=x.clone(),B[b]=k,A.addEventListener("dispose",P)),x=k}if(x.visible=A.visible,x.wireframe=A.wireframe,S===Nn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:d[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let z=i.properties.get(x);z.light=L}return x}function y(I,A,L,S,x){if(I.visible===!1)return;if(I.layers.test(A.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&x===Nn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,I.matrixWorld);let b=e.update(I),B=I.material;if(Array.isArray(B)){let k=b.groups;for(let D=0,W=k.length;D<W;D++){let F=k[D],Y=B[F.materialIndex];if(Y&&Y.visible){let oe=M(I,Y,S,x);I.onBeforeShadow(i,I,A,L,b,oe,F),i.renderBufferDirect(L,null,b,oe,I,F),I.onAfterShadow(i,I,A,L,b,oe,F)}}}else if(B.visible){let k=M(I,B,S,x);I.onBeforeShadow(i,I,A,L,b,k,null),i.renderBufferDirect(L,null,b,k,I,null),I.onAfterShadow(i,I,A,L,b,k,null)}}let z=I.children;for(let b=0,B=z.length;b<B;b++)y(z[b],A,L,S,x)}function P(I){I.target.removeEventListener("dispose",P);for(let L in c){let S=c[L],x=I.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}var E0={[Wa]:Xa,[qa]:Za,[Ya]:Ka,[Ii]:$a,[Xa]:Wa,[Za]:qa,[Ka]:Ya,[$a]:Ii};function T0(i,e){function t(){let G=!1,xe=new bt,te=null,X=new bt(0,0,0,0);return{setMask:function(ae){te!==ae&&!G&&(i.colorMask(ae,ae,ae,ae),te=ae)},setLocked:function(ae){G=ae},setClear:function(ae,he,ye,Ge,ze){ze===!0&&(ae*=Ge,he*=Ge,ye*=Ge),xe.set(ae,he,ye,Ge),X.equals(xe)===!1&&(i.clearColor(ae,he,ye,Ge),X.copy(xe))},reset:function(){G=!1,te=null,X.set(-1,0,0,0)}}}function n(){let G=!1,xe=!1,te=null,X=null,ae=null;return{setReversed:function(he){if(xe!==he){let ye=e.get("EXT_clip_control");he?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),xe=he;let Ge=ae;ae=null,this.setClear(Ge)}},getReversed:function(){return xe},setTest:function(he){he?ce(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(he){te!==he&&!G&&(i.depthMask(he),te=he)},setFunc:function(he){if(xe&&(he=E0[he]),X!==he){switch(he){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}X=he}},setLocked:function(he){G=he},setClear:function(he){ae!==he&&(xe&&(he=1-he),i.clearDepth(he),ae=he)},reset:function(){G=!1,te=null,X=null,ae=null,xe=!1}}}function s(){let G=!1,xe=null,te=null,X=null,ae=null,he=null,ye=null,Ge=null,ze=null;return{setTest:function(ge){G||(ge?ce(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(ge){xe!==ge&&!G&&(i.stencilMask(ge),xe=ge)},setFunc:function(ge,Ne,Je){(te!==ge||X!==Ne||ae!==Je)&&(i.stencilFunc(ge,Ne,Je),te=ge,X=Ne,ae=Je)},setOp:function(ge,Ne,Je){(he!==ge||ye!==Ne||Ge!==Je)&&(i.stencilOp(ge,Ne,Je),he=ge,ye=Ne,Ge=Je)},setLocked:function(ge){G=ge},setClear:function(ge){ze!==ge&&(i.clearStencil(ge),ze=ge)},reset:function(){G=!1,xe=null,te=null,X=null,ae=null,he=null,ye=null,Ge=null,ze=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,T=null,M=null,y=null,P=null,I=null,A=new Ke(0,0,0),L=0,S=!1,x=null,R=null,z=null,b=null,B=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,W=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=W>=2);let Y=null,oe={},le=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),Me=new bt().fromArray(le),Z=new bt().fromArray(de);function J(G,xe,te,X){let ae=new Uint8Array(4),he=i.createTexture();i.bindTexture(G,he),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<te;ye++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,X,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(xe+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return he}let ue={};ue[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(Ii),K(!1),re(Ul),ce(i.CULL_FACE),H(jn);function ce(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function be(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Le(G,xe){return d[G]!==xe?(i.bindFramebuffer(G,xe),d[G]=xe,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xe),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ie(G,xe){let te=p,X=!1;if(G){te=f.get(xe),te===void 0&&(te=[],f.set(xe,te));let ae=G.textures;if(te.length!==ae.length||te[0]!==i.COLOR_ATTACHMENT0){for(let he=0,ye=ae.length;he<ye;he++)te[he]=i.COLOR_ATTACHMENT0+he;te.length=ae.length,X=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,X=!0);X&&i.drawBuffers(te)}function Pe(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let Ve={[ui]:i.FUNC_ADD,[lh]:i.FUNC_SUBTRACT,[ch]:i.FUNC_REVERSE_SUBTRACT};Ve[hh]=i.MIN,Ve[uh]=i.MAX;let ke={[dh]:i.ZERO,[fh]:i.ONE,[ph]:i.SRC_COLOR,[ha]:i.SRC_ALPHA,[_h]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[gh]:i.DST_ALPHA,[mh]:i.ONE_MINUS_SRC_COLOR,[ua]:i.ONE_MINUS_SRC_ALPHA,[yh]:i.ONE_MINUS_DST_COLOR,[vh]:i.ONE_MINUS_DST_ALPHA,[Mh]:i.CONSTANT_COLOR,[Sh]:i.ONE_MINUS_CONSTANT_COLOR,[bh]:i.CONSTANT_ALPHA,[Eh]:i.ONE_MINUS_CONSTANT_ALPHA};function H(G,xe,te,X,ae,he,ye,Ge,ze,ge){if(G===jn){v===!0&&(be(i.BLEND),v=!1);return}if(v===!1&&(ce(i.BLEND),v=!0),G!==oh){if(G!==m||ge!==S){if((u!==ui||y!==ui)&&(i.blendEquation(i.FUNC_ADD),u=ui,y=ui),ge)switch(G){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}T=null,M=null,P=null,I=null,A.set(0,0,0),L=0,m=G,S=ge}return}ae=ae||xe,he=he||te,ye=ye||X,(xe!==u||ae!==y)&&(i.blendEquationSeparate(Ve[xe],Ve[ae]),u=xe,y=ae),(te!==T||X!==M||he!==P||ye!==I)&&(i.blendFuncSeparate(ke[te],ke[X],ke[he],ke[ye]),T=te,M=X,P=he,I=ye),(Ge.equals(A)===!1||ze!==L)&&(i.blendColor(Ge.r,Ge.g,Ge.b,ze),A.copy(Ge),L=ze),m=G,S=!1}function rt(G,xe){G.side===Dt?be(i.CULL_FACE):ce(i.CULL_FACE);let te=G.side===Zt;xe&&(te=!te),K(te),G.blending===Ri&&G.transparent===!1?H(jn):H(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let X=G.stencilWrite;o.setTest(X),X&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),fe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(G){x!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),x=G)}function re(G){G!==sh?(ce(i.CULL_FACE),G!==R&&(G===Ul?i.cullFace(i.BACK):G===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),R=G}function se(G){G!==z&&(D&&i.lineWidth(G),z=G)}function fe(G,xe,te){G?(ce(i.POLYGON_OFFSET_FILL),(b!==xe||B!==te)&&(i.polygonOffset(xe,te),b=xe,B=te)):be(i.POLYGON_OFFSET_FILL)}function ie(G){G?ce(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function C(G){G===void 0&&(G=i.TEXTURE0+k-1),Y!==G&&(i.activeTexture(G),Y=G)}function _(G,xe,te){te===void 0&&(Y===null?te=i.TEXTURE0+k-1:te=Y);let X=oe[te];X===void 0&&(X={type:void 0,texture:void 0},oe[te]=X),(X.type!==G||X.texture!==xe)&&(Y!==te&&(i.activeTexture(te),Y=te),i.bindTexture(G,xe||ue[G]),X.type=G,X.texture=xe)}function q(){let G=oe[Y];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(G){Me.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Me.copy(G))}function Ae(G){Z.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Z.copy(G))}function We(G,xe){let te=c.get(xe);te===void 0&&(te=new WeakMap,c.set(xe,te));let X=te.get(G);X===void 0&&(X=i.getUniformBlockIndex(xe,G.name),te.set(G,X))}function Xe(G,xe){let X=c.get(xe).get(G);l.get(xe)!==X&&(i.uniformBlockBinding(xe,X,G.__bindingPointIndex),l.set(xe,X))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,oe={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,T=null,M=null,y=null,P=null,I=null,A=new Ke(0,0,0),L=0,S=!1,x=null,R=null,z=null,b=null,B=null,Me.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:be,bindFramebuffer:Le,drawBuffers:Ie,useProgram:Pe,setBlending:H,setMaterial:rt,setFlipSided:K,setCullFace:re,setLineWidth:se,setPolygonOffset:fe,setScissorTest:ie,activeTexture:C,bindTexture:_,unbindTexture:q,compressedTexImage2D:j,compressedTexImage3D:Q,texImage2D:Re,texImage3D:Ue,updateUBOMapping:We,uniformBlockBinding:Xe,texStorage2D:qe,texStorage3D:me,texSubImage2D:ee,texSubImage3D:Ee,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ce,scissor:Fe,viewport:Ae,reset:nt}}function w0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return p?new OffscreenCanvas(C,_):Ws("canvas")}function v(C,_,q){let j=1,Q=ie(C);if((Q.width>q||Q.height>q)&&(j=q/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ee=Math.floor(j*Q.width),Ee=Math.floor(j*Q.height);d===void 0&&(d=g(ee,Ee));let ve=_?g(ee,Ee):d;return ve.width=ee,ve.height=Ee,ve.getContext("2d").drawImage(C,0,0,ee,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ee+"x"+Ee+")."),ve}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function u(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,_,q,j,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=_;if(_===i.RED&&(q===i.FLOAT&&(ee=i.R32F),q===i.HALF_FLOAT&&(ee=i.R16F),q===i.UNSIGNED_BYTE&&(ee=i.R8)),_===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.R8UI),q===i.UNSIGNED_SHORT&&(ee=i.R16UI),q===i.UNSIGNED_INT&&(ee=i.R32UI),q===i.BYTE&&(ee=i.R8I),q===i.SHORT&&(ee=i.R16I),q===i.INT&&(ee=i.R32I)),_===i.RG&&(q===i.FLOAT&&(ee=i.RG32F),q===i.HALF_FLOAT&&(ee=i.RG16F),q===i.UNSIGNED_BYTE&&(ee=i.RG8)),_===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RG8UI),q===i.UNSIGNED_SHORT&&(ee=i.RG16UI),q===i.UNSIGNED_INT&&(ee=i.RG32UI),q===i.BYTE&&(ee=i.RG8I),q===i.SHORT&&(ee=i.RG16I),q===i.INT&&(ee=i.RG32I)),_===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),q===i.UNSIGNED_INT&&(ee=i.RGB32UI),q===i.BYTE&&(ee=i.RGB8I),q===i.SHORT&&(ee=i.RGB16I),q===i.INT&&(ee=i.RGB32I)),_===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),q===i.UNSIGNED_INT&&(ee=i.RGBA32UI),q===i.BYTE&&(ee=i.RGBA8I),q===i.SHORT&&(ee=i.RGBA16I),q===i.INT&&(ee=i.RGBA32I)),_===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),_===i.RGBA){let Ee=Q?Vs:st.getTransfer(j);q===i.FLOAT&&(ee=i.RGBA32F),q===i.HALF_FLOAT&&(ee=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ee=Ee===ot?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(C,_){let q;return C?_===null||_===gi||_===bs?q=i.DEPTH24_STENCIL8:_===hn?q=i.DEPTH32F_STENCIL8:_===Ss&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===gi||_===bs?q=i.DEPTH_COMPONENT24:_===hn?q=i.DEPTH_COMPONENT32F:_===Ss&&(q=i.DEPTH_COMPONENT16),q}function P(C,_){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ut&&C.minFilter!==kt?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function I(C){let _=C.target;_.removeEventListener("dispose",I),L(_),_.isVideoTexture&&h.delete(_)}function A(C){let _=C.target;_.removeEventListener("dispose",A),x(_)}function L(C){let _=n.get(C);if(_.__webglInit===void 0)return;let q=C.source,j=f.get(q);if(j){let Q=j[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(C),Object.keys(j).length===0&&f.delete(q)}n.remove(C)}function S(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let q=C.source,j=f.get(q);delete j[_.__cacheKey],a.memory.textures--}function x(C){let _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let Q=0;Q<_.__webglFramebuffer[j].length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[j][Q]);else i.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)i.deleteFramebuffer(_.__webglFramebuffer[j]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let q=C.textures;for(let j=0,Q=q.length;j<Q;j++){let ee=n.get(q[j]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(q[j])}n.remove(C)}let R=0;function z(){R=0}function b(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function B(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function k(C,_){let q=n.get(C);if(C.isVideoTexture&&se(C),C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(q,C,_);return}}t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+_)}function D(C,_){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Z(q,C,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+_)}function W(C,_){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Z(q,C,_);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+_)}function F(C,_){let q=n.get(C);if(C.version>0&&q.__version!==C.version){J(q,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+_)}let Y={[da]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},oe={[Ut]:i.NEAREST,[Dh]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},le={[Hh]:i.NEVER,[Xh]:i.ALWAYS,[kh]:i.LESS,[Zl]:i.LEQUAL,[zh]:i.EQUAL,[Wh]:i.GEQUAL,[Vh]:i.GREATER,[Gh]:i.NOTEQUAL};function de(C,_){if(_.type===hn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===kt||_.magFilter===Qa||_.magFilter===yr||_.magFilter===mi||_.minFilter===kt||_.minFilter===Qa||_.minFilter===yr||_.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Y[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Y[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Y[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,oe[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,oe[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,le[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ut||_.minFilter!==yr&&_.minFilter!==mi||_.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Me(C,_){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",I));let j=_.source,Q=f.get(j);Q===void 0&&(Q={},f.set(j,Q));let ee=B(_);if(ee!==C.__cacheKey){Q[ee]===void 0&&(Q[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),Q[ee].usedTimes++;let Ee=Q[C.__cacheKey];Ee!==void 0&&(Q[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(_)),C.__cacheKey=ee,C.__webglTexture=Q[ee].texture}return q}function Z(C,_,q){let j=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=i.TEXTURE_3D);let Q=Me(C,_),ee=_.source;t.bindTexture(j,C.__webglTexture,i.TEXTURE0+q);let Ee=n.get(ee);if(ee.version!==Ee.__version||Q===!0){t.activeTexture(i.TEXTURE0+q);let ve=st.getPrimaries(st.workingColorSpace),Ce=_.colorSpace===Qn?null:st.getPrimaries(_.colorSpace),qe=_.colorSpace===Qn||ve===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let me=v(_.image,!1,s.maxTextureSize);me=fe(_,me);let Re=r.convert(_.format,_.colorSpace),Ue=r.convert(_.type),Fe=M(_.internalFormat,Re,Ue,_.colorSpace,_.isVideoTexture);de(j,_);let Ae,We=_.mipmaps,Xe=_.isVideoTexture!==!0,nt=Ee.__version===void 0||Q===!0,G=ee.dataReady,xe=P(_,me);if(_.isDepthTexture)Fe=y(_.format===Es,_.type),nt&&(Xe?t.texStorage2D(i.TEXTURE_2D,1,Fe,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Fe,me.width,me.height,0,Re,Ue,null));else if(_.isDataTexture)if(We.length>0){Xe&&nt&&t.texStorage2D(i.TEXTURE_2D,xe,Fe,We[0].width,We[0].height);for(let te=0,X=We.length;te<X;te++)Ae=We[te],Xe?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ae.width,Ae.height,Re,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,te,Fe,Ae.width,Ae.height,0,Re,Ue,Ae.data);_.generateMipmaps=!1}else Xe?(nt&&t.texStorage2D(i.TEXTURE_2D,xe,Fe,me.width,me.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,Re,Ue,me.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,me.width,me.height,0,Re,Ue,me.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Xe&&nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Fe,We[0].width,We[0].height,me.depth);for(let te=0,X=We.length;te<X;te++)if(Ae=We[te],_.format!==en)if(Re!==null)if(Xe){if(G)if(_.layerUpdates.size>0){let ae=nc(Ae.width,Ae.height,_.format,_.type);for(let he of _.layerUpdates){let ye=Ae.data.subarray(he*ae/Ae.data.BYTES_PER_ELEMENT,(he+1)*ae/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,he,Ae.width,Ae.height,1,Re,ye)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Ae.width,Ae.height,me.depth,Re,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Fe,Ae.width,Ae.height,me.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Ae.width,Ae.height,me.depth,Re,Ue,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Fe,Ae.width,Ae.height,me.depth,0,Re,Ue,Ae.data)}else{Xe&&nt&&t.texStorage2D(i.TEXTURE_2D,xe,Fe,We[0].width,We[0].height);for(let te=0,X=We.length;te<X;te++)Ae=We[te],_.format!==en?Re!==null?Xe?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Ae.width,Ae.height,Re,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Fe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ae.width,Ae.height,Re,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,te,Fe,Ae.width,Ae.height,0,Re,Ue,Ae.data)}else if(_.isDataArrayTexture)if(Xe){if(nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Fe,me.width,me.height,me.depth),G)if(_.layerUpdates.size>0){let te=nc(me.width,me.height,_.format,_.type);for(let X of _.layerUpdates){let ae=me.data.subarray(X*te/me.data.BYTES_PER_ELEMENT,(X+1)*te/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,me.width,me.height,1,Re,Ue,ae)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Re,Ue,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,me.width,me.height,me.depth,0,Re,Ue,me.data);else if(_.isData3DTexture)Xe?(nt&&t.texStorage3D(i.TEXTURE_3D,xe,Fe,me.width,me.height,me.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Re,Ue,me.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,me.width,me.height,me.depth,0,Re,Ue,me.data);else if(_.isFramebufferTexture){if(nt)if(Xe)t.texStorage2D(i.TEXTURE_2D,xe,Fe,me.width,me.height);else{let te=me.width,X=me.height;for(let ae=0;ae<xe;ae++)t.texImage2D(i.TEXTURE_2D,ae,Fe,te,X,0,Re,Ue,null),te>>=1,X>>=1}}else if(We.length>0){if(Xe&&nt){let te=ie(We[0]);t.texStorage2D(i.TEXTURE_2D,xe,Fe,te.width,te.height)}for(let te=0,X=We.length;te<X;te++)Ae=We[te],Xe?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Re,Ue,Ae):t.texImage2D(i.TEXTURE_2D,te,Fe,Re,Ue,Ae);_.generateMipmaps=!1}else if(Xe){if(nt){let te=ie(me);t.texStorage2D(i.TEXTURE_2D,xe,Fe,te.width,te.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ue,me)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Re,Ue,me);m(_)&&u(j),Ee.__version=ee.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function J(C,_,q){if(_.image.length!==6)return;let j=Me(C,_),Q=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let ee=n.get(Q);if(Q.version!==ee.__version||j===!0){t.activeTexture(i.TEXTURE0+q);let Ee=st.getPrimaries(st.workingColorSpace),ve=_.colorSpace===Qn?null:st.getPrimaries(_.colorSpace),Ce=_.colorSpace===Qn||Ee===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let qe=_.isCompressedTexture||_.image[0].isCompressedTexture,me=_.image[0]&&_.image[0].isDataTexture,Re=[];for(let X=0;X<6;X++)!qe&&!me?Re[X]=v(_.image[X],!0,s.maxCubemapSize):Re[X]=me?_.image[X].image:_.image[X],Re[X]=fe(_,Re[X]);let Ue=Re[0],Fe=r.convert(_.format,_.colorSpace),Ae=r.convert(_.type),We=M(_.internalFormat,Fe,Ae,_.colorSpace),Xe=_.isVideoTexture!==!0,nt=ee.__version===void 0||j===!0,G=Q.dataReady,xe=P(_,Ue);de(i.TEXTURE_CUBE_MAP,_);let te;if(qe){Xe&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,We,Ue.width,Ue.height);for(let X=0;X<6;X++){te=Re[X].mipmaps;for(let ae=0;ae<te.length;ae++){let he=te[ae];_.format!==en?Fe!==null?Xe?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ae,0,0,he.width,he.height,Fe,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ae,We,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ae,0,0,he.width,he.height,Fe,Ae,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ae,We,he.width,he.height,0,Fe,Ae,he.data)}}}else{if(te=_.mipmaps,Xe&&nt){te.length>0&&xe++;let X=ie(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,We,X.width,X.height)}for(let X=0;X<6;X++)if(me){Xe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Re[X].width,Re[X].height,Fe,Ae,Re[X].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,We,Re[X].width,Re[X].height,0,Fe,Ae,Re[X].data);for(let ae=0;ae<te.length;ae++){let ye=te[ae].image[X].image;Xe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ae+1,0,0,ye.width,ye.height,Fe,Ae,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ae+1,We,ye.width,ye.height,0,Fe,Ae,ye.data)}}else{Xe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Fe,Ae,Re[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,We,Fe,Ae,Re[X]);for(let ae=0;ae<te.length;ae++){let he=te[ae];Xe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ae+1,0,0,Fe,Ae,he.image[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ae+1,We,Fe,Ae,he.image[X])}}}m(_)&&u(i.TEXTURE_CUBE_MAP),ee.__version=Q.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function ue(C,_,q,j,Q,ee){let Ee=r.convert(q.format,q.colorSpace),ve=r.convert(q.type),Ce=M(q.internalFormat,Ee,ve,q.colorSpace),qe=n.get(_),me=n.get(q);if(me.__renderTarget=_,!qe.__hasExternalTextures){let Re=Math.max(1,_.width>>ee),Ue=Math.max(1,_.height>>ee);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ee,Ce,Re,Ue,_.depth,0,Ee,ve,null):t.texImage2D(Q,ee,Ce,Re,Ue,0,Ee,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Q,me.__webglTexture,0,K(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Q,me.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,_,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let j=_.depthTexture,Q=j&&j.isDepthTexture?j.type:null,ee=y(_.stencilBuffer,Q),Ee=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=K(_);re(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ee,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ee,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ee,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,C)}else{let j=_.textures;for(let Q=0;Q<j.length;Q++){let ee=j[Q],Ee=r.convert(ee.format,ee.colorSpace),ve=r.convert(ee.type),Ce=M(ee.internalFormat,Ee,ve,ee.colorSpace),qe=K(_);q&&re(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Ce,_.width,_.height):re(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,Ce,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(C,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(_.depthTexture);j.__renderTarget=_,(!j.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),k(_.depthTexture,0);let Q=j.__webglTexture,ee=K(_);if(_.depthTexture.format===ps)re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(_.depthTexture.format===Es)re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Le(C){let _=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),j){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=j}if(C.depthTexture&&!_.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");be(_.__webglFramebuffer,C)}else if(q){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]===void 0)_.__webglDepthbuffer[j]=i.createRenderbuffer(),ce(_.__webglDepthbuffer[j],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=_.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ce(_.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(C,_,q){let j=n.get(C);_!==void 0&&ue(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Le(C)}function Pe(C){let _=C.texture,q=n.get(C),j=n.get(_);C.addEventListener("dispose",A);let Q=C.textures,ee=C.isWebGLCubeRenderTarget===!0,Ee=Q.length>1;if(Ee||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=_.version,a.memory.textures++),ee){q.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer[ve]=[];for(let Ce=0;Ce<_.mipmaps.length;Ce++)q.__webglFramebuffer[ve][Ce]=i.createFramebuffer()}else q.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer=[];for(let ve=0;ve<_.mipmaps.length;ve++)q.__webglFramebuffer[ve]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let ve=0,Ce=Q.length;ve<Ce;ve++){let qe=n.get(Q[ve]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&re(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ve=0;ve<Q.length;ve++){let Ce=Q[ve];q.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ve]);let qe=r.convert(Ce.format,Ce.colorSpace),me=r.convert(Ce.type),Re=M(Ce.internalFormat,qe,me,Ce.colorSpace,C.isXRRenderTarget===!0),Ue=K(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Re,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,q.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),de(i.TEXTURE_CUBE_MAP,_);for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)ue(q.__webglFramebuffer[ve][Ce],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ce);else ue(q.__webglFramebuffer[ve],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(_)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ve=0,Ce=Q.length;ve<Ce;ve++){let qe=Q[ve],me=n.get(qe);t.bindTexture(i.TEXTURE_2D,me.__webglTexture),de(i.TEXTURE_2D,qe),ue(q.__webglFramebuffer,C,qe,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),m(qe)&&u(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,j.__webglTexture),de(ve,_),_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)ue(q.__webglFramebuffer[Ce],C,_,i.COLOR_ATTACHMENT0,ve,Ce);else ue(q.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,ve,0);m(_)&&u(ve),t.unbindTexture()}C.depthBuffer&&Le(C)}function Ve(C){let _=C.textures;for(let q=0,j=_.length;q<j;q++){let Q=_[q];if(m(Q)){let ee=T(C),Ee=n.get(Q).__webglTexture;t.bindTexture(ee,Ee),u(ee),t.unbindTexture()}}}let ke=[],H=[];function rt(C){if(C.samples>0){if(re(C)===!1){let _=C.textures,q=C.width,j=C.height,Q=i.COLOR_BUFFER_BIT,ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(C),ve=_.length>1;if(ve)for(let Ce=0;Ce<_.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ce=0;Ce<_.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let qe=n.get(_[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,q,j,0,0,q,j,Q,i.NEAREST),l===!0&&(ke.length=0,H.length=0,ke.push(i.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ke.push(ee),H.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ce=0;Ce<_.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let qe=n.get(_[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function K(C){return Math.min(s.maxSamples,C.samples)}function re(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function se(C){let _=a.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function fe(C,_){let q=C.colorSpace,j=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Pi&&q!==Qn&&(st.getTransfer(q)===ot?(j!==en||Q!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),_}function ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=b,this.resetTextureUnits=z,this.setTexture2D=k,this.setTexture2DArray=D,this.setTexture3D=W,this.setTextureCube=F,this.rebindTextures=Ie,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=re}function A0(i,e){function t(n,s=Qn){let r,a=st.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.BYTE;if(n===kl)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===eo)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Gl)return i.RGB;if(n===en)return i.RGBA;if(n===Wl)return i.LUMINANCE;if(n===Xl)return i.LUMINANCE_ALPHA;if(n===ps)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===io)return i.RED_INTEGER;if(n===Yl)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===_r||n===Mr||n===Sr||n===br)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===po||n===mo||n===go||n===vo||n===xo||n===yo||n===_o||n===Mo||n===So||n===bo||n===Eo||n===To||n===wo||n===Ao)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===To)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Er||n===Co||n===Ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Er)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Io||n===Po||n===Lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Er)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var C0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R0=`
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

}`,mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new $t,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ct({vertexShader:C0,fragmentShader:R0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gc=class extends Zn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,v=new mc,m=t.getContextAttributes(),u=null,T=null,M=[],y=[],P=new Se,I=null,A=new Ht;A.viewport=new bt;let L=new Ht;L.viewport=new bt;let S=[A,L],x=new Ga,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let J=M[Z];return J===void 0&&(J=new gs,M[Z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Z){let J=M[Z];return J===void 0&&(J=new gs,M[Z]=J),J.getGripSpace()},this.getHand=function(Z){let J=M[Z];return J===void 0&&(J=new gs,M[Z]=J),J.getHandSpace()};function b(Z){let J=y.indexOf(Z.inputSource);if(J===-1)return;let ue=M[J];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,c||a),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",b),s.removeEventListener("selectstart",b),s.removeEventListener("selectend",b),s.removeEventListener("squeeze",b),s.removeEventListener("squeezestart",b),s.removeEventListener("squeezeend",b),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",k);for(let Z=0;Z<M.length;Z++){let J=y[Z];J!==null&&(y[Z]=null,M[Z].disconnect(J))}R=null,z=null,v.reset(),e.setRenderTarget(u),p=null,f=null,d=null,s=null,T=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",b),s.addEventListener("selectstart",b),s.addEventListener("selectend",b),s.addEventListener("squeeze",b),s.addEventListener("squeezestart",b),s.addEventListener("squeezeend",b),s.addEventListener("end",B),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ce=null,be=null;m.depth&&(be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?Es:ps,ce=m.stencil?bs:gi);let Le={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new Dn(f.textureWidth,f.textureHeight,{format:en,type:Bn,depthTexture:new ar(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Dn(p.framebufferWidth,p.framebufferHeight,{format:en,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(Z){for(let J=0;J<Z.removed.length;J++){let ue=Z.removed[J],ce=y.indexOf(ue);ce>=0&&(y[ce]=null,M[ce].disconnect(ue))}for(let J=0;J<Z.added.length;J++){let ue=Z.added[J],ce=y.indexOf(ue);if(ce===-1){for(let Le=0;Le<M.length;Le++)if(Le>=y.length){y.push(ue),ce=Le;break}else if(y[Le]===null){y[Le]=ue,ce=Le;break}if(ce===-1)break}let be=M[ce];be&&be.connect(ue)}}let D=new V,W=new V;function F(Z,J,ue){D.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(ue.matrixWorld);let ce=D.distanceTo(W),be=J.projectionMatrix.elements,Le=ue.projectionMatrix.elements,Ie=be[14]/(be[10]-1),Pe=be[14]/(be[10]+1),Ve=(be[9]+1)/be[5],ke=(be[9]-1)/be[5],H=(be[8]-1)/be[0],rt=(Le[8]+1)/Le[0],K=Ie*H,re=Ie*rt,se=ce/(-H+rt),fe=se*-H;if(J.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(fe),Z.translateZ(se),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),be[10]===-1)Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ie=Ie+se,C=Pe+se,_=K-fe,q=re+(ce-fe),j=Ve*Pe/C*ie,Q=ke*Pe/C*ie;Z.projectionMatrix.makePerspective(_,q,j,Q,ie,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Y(Z,J){J===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(J.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let J=Z.near,ue=Z.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),x.near=L.near=A.near=J,x.far=L.far=A.far=ue,(R!==x.near||z!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,z=x.far),A.layers.mask=Z.layers.mask|2,L.layers.mask=Z.layers.mask|4,x.layers.mask=A.layers.mask|L.layers.mask;let ce=Z.parent,be=x.cameras;Y(x,ce);for(let Le=0;Le<be.length;Le++)Y(be[Le],ce);be.length===2?F(x,A,L):x.projectionMatrix.copy(A.projectionMatrix),oe(Z,x,ce)};function oe(Z,J,ue){ue===null?Z.matrix.copy(J.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(J.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ga*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let le=null;function de(Z,J){if(h=J.getViewerPose(c||a),g=J,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let ce=!1;ue.length!==x.cameras.length&&(x.cameras.length=0,ce=!0);for(let Ie=0;Ie<ue.length;Ie++){let Pe=ue[Ie],Ve=null;if(p!==null)Ve=p.getViewport(Pe);else{let H=d.getViewSubImage(f,Pe);Ve=H.viewport,Ie===0&&(e.setRenderTargetTextures(T,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(T))}let ke=S[Ie];ke===void 0&&(ke=new Ht,ke.layers.enable(Ie),ke.viewport=new bt,S[Ie]=ke),ke.matrix.fromArray(Pe.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Pe.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Ie===0&&(x.matrix.copy(ke.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ce===!0&&x.cameras.push(ke)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let Ie=d.getDepthInformation(ue[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,s.renderState)}}for(let ue=0;ue<M.length;ue++){let ce=y[ue],be=M[ue];ce!==null&&be!==void 0&&be.update(ce,J,c||a)}le&&le(Z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Me=new Au;Me.setAnimationLoop(de),this.setAnimationLoop=function(Z){le=Z},this.dispose=function(){}}},zi=new Fn,I0=new St;function P0(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,jl(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,T,M,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,T,M):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Zt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Zt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let T=e.get(u),M=T.envMap,y=T.envMapRotation;M&&(m.envMap.value=M,zi.copy(y),zi.x*=-1,zi.y*=-1,zi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),m.envMapRotation.value.setFromMatrix4(I0.makeRotationFromEuler(zi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,T,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=M*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Zt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){let T=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){let y=M.program;n.uniformBlockBinding(T,y)}function c(T,M){let y=s[T.id];y===void 0&&(g(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",m));let P=M.program;n.updateUBOMapping(T,P);let I=e.render.frame;r[T.id]!==I&&(f(T),r[T.id]=I)}function h(T){let M=d();T.__bindingPointIndex=M;let y=i.createBuffer(),P=T.__size,I=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let M=s[T.id],y=T.uniforms,P=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let I=0,A=y.length;I<A;I++){let L=Array.isArray(y[I])?y[I]:[y[I]];for(let S=0,x=L.length;S<x;S++){let R=L[S];if(p(R,I,S,P)===!0){let z=R.__offset,b=Array.isArray(R.value)?R.value:[R.value],B=0;for(let k=0;k<b.length;k++){let D=b[k],W=v(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,z+B,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,B),B+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,M,y,P){let I=T.value,A=M+"_"+y;if(P[A]===void 0)return typeof I=="number"||typeof I=="boolean"?P[A]=I:P[A]=I.clone(),!0;{let L=P[A];if(typeof I=="number"||typeof I=="boolean"){if(L!==I)return P[A]=I,!0}else if(L.equals(I)===!1)return L.copy(I),!0}return!1}function g(T){let M=T.uniforms,y=0,P=16;for(let A=0,L=M.length;A<L;A++){let S=Array.isArray(M[A])?M[A]:[M[A]];for(let x=0,R=S.length;x<R;x++){let z=S[x],b=Array.isArray(z.value)?z.value:[z.value];for(let B=0,k=b.length;B<k;B++){let D=b[B],W=v(D),F=y%P,Y=F%W.boundary,oe=F+Y;y+=Y,oe!==0&&P-oe<W.storage&&(y+=P-oe),z.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=W.storage}}}let I=y%P;return I>0&&(y+=P-I),T.__size=y,T.__cache={},this}function v(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){let M=T.target;M.removeEventListener("dispose",m);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Bo=class{constructor(e={}){let{canvas:t=qh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,u=null,T=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,P=!1;this._outputColorSpace=Yt;let I=0,A=0,L=null,S=-1,x=null,R=new bt,z=new bt,b=null,B=new Ke(0),k=0,D=t.width,W=t.height,F=1,Y=null,oe=null,le=new bt(0,0,D,W),de=new bt(0,0,D,W),Me=!1,Z=new ir,J=!1,ue=!1,ce=new St,be=new St,Le=new V,Ie=new bt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function ke(){return L===null?F:1}let H=n;function rt(E,w){return t.getContext(E,w)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",he,!1),H===null){let w="webgl2";if(H=rt(w,E),H===null)throw rt(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let K,re,se,fe,ie,C,_,q,j,Q,ee,Ee,ve,Ce,qe,me,Re,Ue,Fe,Ae,We,Xe,nt,G;function xe(){K=new Km(H),K.init(),Xe=new A0(H,K),re=new Gm(H,K,e,Xe),se=new T0(H,K),re.reverseDepthBuffer&&f&&se.buffers.depth.setReversed(!0),fe=new Qm(H),ie=new d0,C=new w0(H,K,se,ie,re,Xe,fe),_=new Xm(y),q=new Zm(y),j=new rf(H),nt=new zm(H,j),Q=new Jm(H,j,fe,nt),ee=new tg(H,Q,j,fe),Fe=new eg(H,re,C),me=new Wm(ie),Ee=new u0(y,_,q,K,re,nt,me),ve=new P0(y,ie),Ce=new p0,qe=new _0(K),Ue=new km(y,_,q,se,ee,p,l),Re=new b0(y,ee,re),G=new L0(H,fe,re,se),Ae=new Vm(H,K,fe),We=new jm(H,K,fe),fe.programs=Ee.programs,y.capabilities=re,y.extensions=K,y.properties=ie,y.renderLists=Ce,y.shadowMap=Re,y.state=se,y.info=fe}xe();let te=new gc(y,H);this.xr=te,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=K.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=K.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(D,W,!1))},this.getSize=function(E){return E.set(D,W)},this.setSize=function(E,w,U=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,W=w,t.width=Math.floor(E*F),t.height=Math.floor(w*F),U===!0&&(t.style.width=E+"px",t.style.height=w+"px"),this.setViewport(0,0,E,w)},this.getDrawingBufferSize=function(E){return E.set(D*F,W*F).floor()},this.setDrawingBufferSize=function(E,w,U){D=E,W=w,F=U,t.width=Math.floor(E*U),t.height=Math.floor(w*U),this.setViewport(0,0,E,w)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(le)},this.setViewport=function(E,w,U,N){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,w,U,N),se.viewport(R.copy(le).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,w,U,N){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,w,U,N),se.scissor(z.copy(de).multiplyScalar(F).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(E){se.setScissorTest(Me=E)},this.setOpaqueSort=function(E){Y=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(E=!0,w=!0,U=!0){let N=0;if(E){let O=!1;if(L!==null){let $=L.texture.format;O=$===ro||$===so||$===io}if(O){let $=L.texture.type,ne=$===Bn||$===gi||$===Ss||$===bs||$===to||$===no,pe=Ue.getClearColor(),_e=Ue.getClearAlpha(),Be=pe.r,He=pe.g,De=pe.b;ne?(g[0]=Be,g[1]=He,g[2]=De,g[3]=_e,H.clearBufferuiv(H.COLOR,0,g)):(v[0]=Be,v[1]=He,v[2]=De,v[3]=_e,H.clearBufferiv(H.COLOR,0,v))}else N|=H.COLOR_BUFFER_BIT}w&&(N|=H.DEPTH_BUFFER_BIT),U&&(N|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ue.dispose(),Ce.dispose(),qe.dispose(),ie.dispose(),_.dispose(),q.dispose(),ee.dispose(),nt.dispose(),G.dispose(),Ee.dispose(),te.dispose(),te.removeEventListener("sessionstart",pt),te.removeEventListener("sessionend",yt),_t.stop()};function X(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let E=fe.autoReset,w=Re.enabled,U=Re.autoUpdate,N=Re.needsUpdate,O=Re.type;xe(),fe.autoReset=E,Re.enabled=w,Re.autoUpdate=U,Re.needsUpdate=N,Re.type=O}function he(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ye(E){let w=E.target;w.removeEventListener("dispose",ye),Ge(w)}function Ge(E){ze(E),ie.remove(E)}function ze(E){let w=ie.get(E).programs;w!==void 0&&(w.forEach(function(U){Ee.releaseProgram(U)}),E.isShaderMaterial&&Ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,w,U,N,O,$){w===null&&(w=Pe);let ne=O.isMesh&&O.matrixWorld.determinant()<0,pe=Rs(E,w,U,N,O);se.setMaterial(N,ne);let _e=U.index,Be=1;if(N.wireframe===!0){if(_e=Q.getWireframeAttribute(U),_e===void 0)return;Be=2}let He=U.drawRange,De=U.attributes.position,$e=He.start*Be,et=(He.start+He.count)*Be;$!==null&&($e=Math.max($e,$.start*Be),et=Math.min(et,($.start+$.count)*Be)),_e!==null?($e=Math.max($e,0),et=Math.min(et,_e.count)):De!=null&&($e=Math.max($e,0),et=Math.min(et,De.count));let vt=et-$e;if(vt<0||vt===1/0)return;nt.setup(O,N,pe,U,_e);let ft,tt=Ae;if(_e!==null&&(ft=j.get(_e),tt=We,tt.setIndex(ft)),O.isMesh)N.wireframe===!0?(se.setLineWidth(N.wireframeLinewidth*ke()),tt.setMode(H.LINES)):tt.setMode(H.TRIANGLES);else if(O.isLine){let Oe=N.linewidth;Oe===void 0&&(Oe=1),se.setLineWidth(Oe*ke()),O.isLineSegments?tt.setMode(H.LINES):O.isLineLoop?tt.setMode(H.LINE_LOOP):tt.setMode(H.LINE_STRIP)}else O.isPoints?tt.setMode(H.POINTS):O.isSprite&&tt.setMode(H.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))tt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Oe=O._multiDrawStarts,Et=O._multiDrawCounts,it=O._multiDrawCount,Wt=_e?j.get(_e).bytesPerElement:1,Cn=ie.get(N).currentProgram.getUniforms();for(let Ft=0;Ft<it;Ft++)Cn.setValue(H,"_gl_DrawID",Ft),tt.render(Oe[Ft]/Wt,Et[Ft])}else if(O.isInstancedMesh)tt.renderInstances($e,vt,O.count);else if(U.isInstancedBufferGeometry){let Oe=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,Et=Math.min(U.instanceCount,Oe);tt.renderInstances($e,vt,Et)}else tt.render($e,vt)};function ge(E,w,U){E.transparent===!0&&E.side===Dt&&E.forceSinglePass===!1?(E.side=Zt,E.needsUpdate=!0,An(E,w,U),E.side=$n,E.needsUpdate=!0,An(E,w,U),E.side=Dt):An(E,w,U)}this.compile=function(E,w,U=null){U===null&&(U=E),u=qe.get(U),u.init(w),M.push(u),U.traverseVisible(function(O){O.isLight&&O.layers.test(w.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),E!==U&&E.traverseVisible(function(O){O.isLight&&O.layers.test(w.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights();let N=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let $=O.material;if($)if(Array.isArray($))for(let ne=0;ne<$.length;ne++){let pe=$[ne];ge(pe,U,O),N.add(pe)}else ge($,U,O),N.add($)}),u=M.pop(),N},this.compileAsync=function(E,w,U=null){let N=this.compile(E,w,U);return new Promise(O=>{function $(){if(N.forEach(function(ne){ie.get(ne).currentProgram.isReady()&&N.delete(ne)}),N.size===0){O(E);return}setTimeout($,10)}K.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let Ne=null;function Je(E){Ne&&Ne(E)}function pt(){_t.stop()}function yt(){_t.start()}let _t=new Au;_t.setAnimationLoop(Je),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(E){Ne=E,te.setAnimationLoop(E),E===null?_t.stop():_t.start()},te.addEventListener("sessionstart",pt),te.addEventListener("sessionend",yt),this.render=function(E,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(w),w=te.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,w,L),u=qe.get(E,M.length),u.init(w),M.push(u),be.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),Z.setFromProjectionMatrix(be),ue=this.localClippingEnabled,J=me.init(this.clippingPlanes,ue),m=Ce.get(E,T.length),m.init(),T.push(m),te.enabled===!0&&te.isPresenting===!0){let $=y.xr.getDepthSensingMesh();$!==null&&Jt($,w,-1/0,y.sortObjects)}Jt(E,w,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Y,oe),Ve=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ve&&Ue.addToRenderList(m,E),this.info.render.frame++,J===!0&&me.beginShadows();let U=u.state.shadowsArray;Re.render(U,E,w),J===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let N=m.opaque,O=m.transmissive;if(u.setupLights(),w.isArrayCamera){let $=w.cameras;if(O.length>0)for(let ne=0,pe=$.length;ne<pe;ne++){let _e=$[ne];vi(N,O,E,_e)}Ve&&Ue.render(E);for(let ne=0,pe=$.length;ne<pe;ne++){let _e=$[ne];un(m,E,_e,_e.viewport)}}else O.length>0&&vi(N,O,E,w),Ve&&Ue.render(E),un(m,E,w);L!==null&&A===0&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(y,E,w),nt.resetDefaultState(),S=-1,x=null,M.pop(),M.length>0?(u=M[M.length-1],J===!0&&me.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Jt(E,w,U,N){if(E.visible===!1)return;if(E.layers.test(w.layers)){if(E.isGroup)U=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(w);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){N&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(be);let ne=ee.update(E),pe=E.material;pe.visible&&m.push(E,ne,pe,U,Ie.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){let ne=ee.update(E),pe=E.material;if(N&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),Ie.copy(ne.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(be)),Array.isArray(pe)){let _e=ne.groups;for(let Be=0,He=_e.length;Be<He;Be++){let De=_e[Be],$e=pe[De.materialIndex];$e&&$e.visible&&m.push(E,ne,$e,U,Ie.z,De)}}else pe.visible&&m.push(E,ne,pe,U,Ie.z,null)}}let $=E.children;for(let ne=0,pe=$.length;ne<pe;ne++)Jt($[ne],w,U,N)}function un(E,w,U,N){let O=E.opaque,$=E.transmissive,ne=E.transparent;u.setupLightsView(U),J===!0&&me.setGlobalState(y.clippingPlanes,U),N&&se.viewport(R.copy(N)),O.length>0&&dn(O,w,U),$.length>0&&dn($,w,U),ne.length>0&&dn(ne,w,U),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function vi(E,w,U,N){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[N.id]===void 0&&(u.state.transmissionRenderTarget[N.id]=new Dn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?xn:Bn,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let $=u.state.transmissionRenderTarget[N.id],ne=N.viewport||R;$.setSize(ne.z*y.transmissionResolutionScale,ne.w*y.transmissionResolutionScale);let pe=y.getRenderTarget();y.setRenderTarget($),y.getClearColor(B),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),Ve&&Ue.render(U);let _e=y.toneMapping;y.toneMapping=wn;let Be=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),u.setupLightsView(N),J===!0&&me.setGlobalState(y.clippingPlanes,N),dn(E,U,N),C.updateMultisampleRenderTarget($),C.updateRenderTargetMipmap($),K.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let De=0,$e=w.length;De<$e;De++){let et=w[De],vt=et.object,ft=et.geometry,tt=et.material,Oe=et.group;if(tt.side===Dt&&vt.layers.test(N.layers)){let Et=tt.side;tt.side=Zt,tt.needsUpdate=!0,xi(vt,U,N,ft,tt,Oe),tt.side=Et,tt.needsUpdate=!0,He=!0}}He===!0&&(C.updateMultisampleRenderTarget($),C.updateRenderTargetMipmap($))}y.setRenderTarget(pe),y.setClearColor(B,k),Be!==void 0&&(N.viewport=Be),y.toneMapping=_e}function dn(E,w,U){let N=w.isScene===!0?w.overrideMaterial:null;for(let O=0,$=E.length;O<$;O++){let ne=E[O],pe=ne.object,_e=ne.geometry,Be=ne.group,He=ne.material;He.allowOverride===!0&&N!==null&&(He=N),pe.layers.test(U.layers)&&xi(pe,w,U,_e,He,Be)}}function xi(E,w,U,N,O,$){E.onBeforeRender(y,w,U,N,O,$),E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(y,w,U,N,E,$),O.transparent===!0&&O.side===Dt&&O.forceSinglePass===!1?(O.side=Zt,O.needsUpdate=!0,y.renderBufferDirect(U,w,N,O,E,$),O.side=$n,O.needsUpdate=!0,y.renderBufferDirect(U,w,N,O,E,$),O.side=Dt):y.renderBufferDirect(U,w,N,O,E,$),E.onAfterRender(y,w,U,N,O,$)}function An(E,w,U){w.isScene!==!0&&(w=Pe);let N=ie.get(E),O=u.state.lights,$=u.state.shadowsArray,ne=O.state.version,pe=Ee.getParameters(E,O.state,$,w,U),_e=Ee.getProgramCacheKey(pe),Be=N.programs;N.environment=E.isMeshStandardMaterial?w.environment:null,N.fog=w.fog,N.envMap=(E.isMeshStandardMaterial?q:_).get(E.envMap||N.environment),N.envMapRotation=N.environment!==null&&E.envMap===null?w.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",ye),Be=new Map,N.programs=Be);let He=Be.get(_e);if(He!==void 0){if(N.currentProgram===He&&N.lightsStateVersion===ne)return yi(E,pe),He}else pe.uniforms=Ee.getUniforms(E),E.onBeforeCompile(pe,y),He=Ee.acquireProgram(pe,_e),Be.set(_e,He),N.uniforms=pe.uniforms;let De=N.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(De.clippingPlanes=me.uniform),yi(E,pe),N.needsLights=Yi(E),N.lightsStateVersion=ne,N.needsLights&&(De.ambientLightColor.value=O.state.ambient,De.lightProbe.value=O.state.probe,De.directionalLights.value=O.state.directional,De.directionalLightShadows.value=O.state.directionalShadow,De.spotLights.value=O.state.spot,De.spotLightShadows.value=O.state.spotShadow,De.rectAreaLights.value=O.state.rectArea,De.ltc_1.value=O.state.rectAreaLTC1,De.ltc_2.value=O.state.rectAreaLTC2,De.pointLights.value=O.state.point,De.pointLightShadows.value=O.state.pointShadow,De.hemisphereLights.value=O.state.hemi,De.directionalShadowMap.value=O.state.directionalShadowMap,De.directionalShadowMatrix.value=O.state.directionalShadowMatrix,De.spotShadowMap.value=O.state.spotShadowMap,De.spotLightMatrix.value=O.state.spotLightMatrix,De.spotLightMap.value=O.state.spotLightMap,De.pointShadowMap.value=O.state.pointShadowMap,De.pointShadowMatrix.value=O.state.pointShadowMatrix),N.currentProgram=He,N.uniformsList=null,He}function ti(E){if(E.uniformsList===null){let w=E.currentProgram.getUniforms();E.uniformsList=As.seqWithValue(w.seq,E.uniforms)}return E.uniformsList}function yi(E,w){let U=ie.get(E);U.outputColorSpace=w.outputColorSpace,U.batching=w.batching,U.batchingColor=w.batchingColor,U.instancing=w.instancing,U.instancingColor=w.instancingColor,U.instancingMorph=w.instancingMorph,U.skinning=w.skinning,U.morphTargets=w.morphTargets,U.morphNormals=w.morphNormals,U.morphColors=w.morphColors,U.morphTargetsCount=w.morphTargetsCount,U.numClippingPlanes=w.numClippingPlanes,U.numIntersection=w.numClipIntersection,U.vertexAlphas=w.vertexAlphas,U.vertexTangents=w.vertexTangents,U.toneMapping=w.toneMapping}function Rs(E,w,U,N,O){w.isScene!==!0&&(w=Pe),C.resetTextureUnits();let $=w.fog,ne=N.isMeshStandardMaterial?w.environment:null,pe=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Pi,_e=(N.isMeshStandardMaterial?q:_).get(N.envMap||ne),Be=N.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,He=!!U.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),De=!!U.morphAttributes.position,$e=!!U.morphAttributes.normal,et=!!U.morphAttributes.color,vt=wn;N.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(vt=y.toneMapping);let ft=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,tt=ft!==void 0?ft.length:0,Oe=ie.get(N),Et=u.state.lights;if(J===!0&&(ue===!0||E!==x)){let Xt=E===x&&N.id===S;me.setState(N,E,Xt)}let it=!1;N.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Et.state.version||Oe.outputColorSpace!==pe||O.isBatchedMesh&&Oe.batching===!1||!O.isBatchedMesh&&Oe.batching===!0||O.isBatchedMesh&&Oe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Oe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Oe.instancing===!1||!O.isInstancedMesh&&Oe.instancing===!0||O.isSkinnedMesh&&Oe.skinning===!1||!O.isSkinnedMesh&&Oe.skinning===!0||O.isInstancedMesh&&Oe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Oe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Oe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Oe.instancingMorph===!1&&O.morphTexture!==null||Oe.envMap!==_e||N.fog===!0&&Oe.fog!==$||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==me.numPlanes||Oe.numIntersection!==me.numIntersection)||Oe.vertexAlphas!==Be||Oe.vertexTangents!==He||Oe.morphTargets!==De||Oe.morphNormals!==$e||Oe.morphColors!==et||Oe.toneMapping!==vt||Oe.morphTargetsCount!==tt)&&(it=!0):(it=!0,Oe.__version=N.version);let Wt=Oe.currentProgram;it===!0&&(Wt=An(N,w,O));let Cn=!1,Ft=!1,Rn=!1,xt=Wt.getUniforms(),fn=Oe.uniforms;if(se.useProgram(Wt.program)&&(Cn=!0,Ft=!0,Rn=!0),N.id!==S&&(S=N.id,Ft=!0),Cn||x!==E){se.buffers.depth.getReversed()?(ce.copy(E.projectionMatrix),$h(ce),Zh(ce),xt.setValue(H,"projectionMatrix",ce)):xt.setValue(H,"projectionMatrix",E.projectionMatrix),xt.setValue(H,"viewMatrix",E.matrixWorldInverse);let jt=xt.map.cameraPosition;jt!==void 0&&jt.setValue(H,Le.setFromMatrixPosition(E.matrixWorld)),re.logarithmicDepthBuffer&&xt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&xt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Ft=!0,Rn=!0)}if(O.isSkinnedMesh){xt.setOptional(H,O,"bindMatrix"),xt.setOptional(H,O,"bindMatrixInverse");let Xt=O.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),xt.setValue(H,"boneTexture",Xt.boneTexture,C))}O.isBatchedMesh&&(xt.setOptional(H,O,"batchingTexture"),xt.setValue(H,"batchingTexture",O._matricesTexture,C),xt.setOptional(H,O,"batchingIdTexture"),xt.setValue(H,"batchingIdTexture",O._indirectTexture,C),xt.setOptional(H,O,"batchingColorTexture"),O._colorsTexture!==null&&xt.setValue(H,"batchingColorTexture",O._colorsTexture,C));let pn=U.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Fe.update(O,U,Wt),(Ft||Oe.receiveShadow!==O.receiveShadow)&&(Oe.receiveShadow=O.receiveShadow,xt.setValue(H,"receiveShadow",O.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(fn.envMap.value=_e,fn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&w.environment!==null&&(fn.envMapIntensity.value=w.environmentIntensity),Ft&&(xt.setValue(H,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&_i(fn,Rn),$&&N.fog===!0&&ve.refreshFogUniforms(fn,$),ve.refreshMaterialUniforms(fn,N,F,W,u.state.transmissionRenderTarget[E.id]),As.upload(H,ti(Oe),fn,C)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(As.upload(H,ti(Oe),fn,C),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&xt.setValue(H,"center",O.center),xt.setValue(H,"modelViewMatrix",O.modelViewMatrix),xt.setValue(H,"normalMatrix",O.normalMatrix),xt.setValue(H,"modelMatrix",O.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){let Xt=N.uniformsGroups;for(let jt=0,Go=Xt.length;jt<Go;jt++){let Mi=Xt[jt];G.update(Mi,Wt),G.bind(Mi,Wt)}}return Wt}function _i(E,w){E.ambientLightColor.needsUpdate=w,E.lightProbe.needsUpdate=w,E.directionalLights.needsUpdate=w,E.directionalLightShadows.needsUpdate=w,E.pointLights.needsUpdate=w,E.pointLightShadows.needsUpdate=w,E.spotLights.needsUpdate=w,E.spotLightShadows.needsUpdate=w,E.rectAreaLights.needsUpdate=w,E.hemisphereLights.needsUpdate=w}function Yi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,w,U){let N=ie.get(E);N.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),ie.get(E.texture).__webglTexture=w,ie.get(E.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:U,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,w){let U=ie.get(E);U.__webglFramebuffer=w,U.__useDefaultFramebuffer=w===void 0};let dt=H.createFramebuffer();this.setRenderTarget=function(E,w=0,U=0){L=E,I=w,A=U;let N=!0,O=null,$=!1,ne=!1;if(E){let _e=ie.get(E);if(_e.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(H.FRAMEBUFFER,null),N=!1;else if(_e.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(_e.__hasExternalTextures)C.rebindTextures(E,ie.get(E.texture).__webglTexture,ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let De=E.depthTexture;if(_e.__boundDepthTexture!==De){if(De!==null&&ie.has(De)&&(E.width!==De.image.width||E.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ne=!0);let He=ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[w])?O=He[w][U]:O=He[w],$=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?O=ie.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?O=He[U]:O=He,R.copy(E.viewport),z.copy(E.scissor),b=E.scissorTest}else R.copy(le).multiplyScalar(F).floor(),z.copy(de).multiplyScalar(F).floor(),b=Me;if(U!==0&&(O=dt),se.bindFramebuffer(H.FRAMEBUFFER,O)&&N&&se.drawBuffers(E,O),se.viewport(R),se.scissor(z),se.setScissorTest(b),$){let _e=ie.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+w,_e.__webglTexture,U)}else if(ne){let _e=ie.get(E.texture),Be=w;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,_e.__webglTexture,U,Be)}else if(E!==null&&U!==0){let _e=ie.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_e.__webglTexture,U)}S=-1},this.readRenderTargetPixels=function(E,w,U,N,O,$,ne){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ne!==void 0&&(pe=pe[ne]),pe){se.bindFramebuffer(H.FRAMEBUFFER,pe);try{let _e=E.texture,Be=_e.format,He=_e.type;if(!re.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=E.width-N&&U>=0&&U<=E.height-O&&H.readPixels(w,U,N,O,Xe.convert(Be),Xe.convert(He),$)}finally{let _e=L!==null?ie.get(L).__webglFramebuffer:null;se.bindFramebuffer(H.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(E,w,U,N,O,$,ne){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ne!==void 0&&(pe=pe[ne]),pe)if(w>=0&&w<=E.width-N&&U>=0&&U<=E.height-O){se.bindFramebuffer(H.FRAMEBUFFER,pe);let _e=E.texture,Be=_e.format,He=_e.type;if(!re.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,De),H.bufferData(H.PIXEL_PACK_BUFFER,$.byteLength,H.STREAM_READ),H.readPixels(w,U,N,O,Xe.convert(Be),Xe.convert(He),0);let $e=L!==null?ie.get(L).__webglFramebuffer:null;se.bindFramebuffer(H.FRAMEBUFFER,$e);let et=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Yh(H,et,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,De),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,$),H.deleteBuffer(De),H.deleteSync(et),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,w=null,U=0){let N=Math.pow(2,-U),O=Math.floor(E.image.width*N),$=Math.floor(E.image.height*N),ne=w!==null?w.x:0,pe=w!==null?w.y:0;C.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,U,0,0,ne,pe,O,$),se.unbindTexture()};let mt=H.createFramebuffer(),ni=H.createFramebuffer();this.copyTextureToTexture=function(E,w,U=null,N=null,O=0,$=null){$===null&&(O!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$=O,O=0):$=0);let ne,pe,_e,Be,He,De,$e,et,vt,ft=E.isCompressedTexture?E.mipmaps[$]:E.image;if(U!==null)ne=U.max.x-U.min.x,pe=U.max.y-U.min.y,_e=U.isBox3?U.max.z-U.min.z:1,Be=U.min.x,He=U.min.y,De=U.isBox3?U.min.z:0;else{let pn=Math.pow(2,-O);ne=Math.floor(ft.width*pn),pe=Math.floor(ft.height*pn),E.isDataArrayTexture?_e=ft.depth:E.isData3DTexture?_e=Math.floor(ft.depth*pn):_e=1,Be=0,He=0,De=0}N!==null?($e=N.x,et=N.y,vt=N.z):($e=0,et=0,vt=0);let tt=Xe.convert(w.format),Oe=Xe.convert(w.type),Et;w.isData3DTexture?(C.setTexture3D(w,0),Et=H.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(C.setTexture2DArray(w,0),Et=H.TEXTURE_2D_ARRAY):(C.setTexture2D(w,0),Et=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,w.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,w.unpackAlignment);let it=H.getParameter(H.UNPACK_ROW_LENGTH),Wt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Cn=H.getParameter(H.UNPACK_SKIP_PIXELS),Ft=H.getParameter(H.UNPACK_SKIP_ROWS),Rn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ft.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ft.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Be),H.pixelStorei(H.UNPACK_SKIP_ROWS,He),H.pixelStorei(H.UNPACK_SKIP_IMAGES,De);let xt=E.isDataArrayTexture||E.isData3DTexture,fn=w.isDataArrayTexture||w.isData3DTexture;if(E.isDepthTexture){let pn=ie.get(E),Xt=ie.get(w),jt=ie.get(pn.__renderTarget),Go=ie.get(Xt.__renderTarget);se.bindFramebuffer(H.READ_FRAMEBUFFER,jt.__webglFramebuffer),se.bindFramebuffer(H.DRAW_FRAMEBUFFER,Go.__webglFramebuffer);for(let Mi=0;Mi<_e;Mi++)xt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ie.get(E).__webglTexture,O,De+Mi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ie.get(w).__webglTexture,$,vt+Mi)),H.blitFramebuffer(Be,He,ne,pe,$e,et,ne,pe,H.DEPTH_BUFFER_BIT,H.NEAREST);se.bindFramebuffer(H.READ_FRAMEBUFFER,null),se.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||ie.has(E)){let pn=ie.get(E),Xt=ie.get(w);se.bindFramebuffer(H.READ_FRAMEBUFFER,mt),se.bindFramebuffer(H.DRAW_FRAMEBUFFER,ni);for(let jt=0;jt<_e;jt++)xt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pn.__webglTexture,O,De+jt):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pn.__webglTexture,O),fn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.__webglTexture,$,vt+jt):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Xt.__webglTexture,$),O!==0?H.blitFramebuffer(Be,He,ne,pe,$e,et,ne,pe,H.COLOR_BUFFER_BIT,H.NEAREST):fn?H.copyTexSubImage3D(Et,$,$e,et,vt+jt,Be,He,ne,pe):H.copyTexSubImage2D(Et,$,$e,et,Be,He,ne,pe);se.bindFramebuffer(H.READ_FRAMEBUFFER,null),se.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else fn?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Et,$,$e,et,vt,ne,pe,_e,tt,Oe,ft.data):w.isCompressedArrayTexture?H.compressedTexSubImage3D(Et,$,$e,et,vt,ne,pe,_e,tt,ft.data):H.texSubImage3D(Et,$,$e,et,vt,ne,pe,_e,tt,Oe,ft):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,$,$e,et,ne,pe,tt,Oe,ft.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,$,$e,et,ft.width,ft.height,tt,ft.data):H.texSubImage2D(H.TEXTURE_2D,$,$e,et,ne,pe,tt,Oe,ft);H.pixelStorei(H.UNPACK_ROW_LENGTH,it),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Wt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Cn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ft),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Rn),$===0&&w.generateMipmaps&&H.generateMipmap(Et),se.unbindTexture()},this.copyTextureToTexture3D=function(E,w,U=null,N=null,O=0){return Tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,w,U,N,O)},this.initRenderTarget=function(E){ie.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),se.unbindTexture()},this.resetState=function(){I=0,A=0,L=null,se.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Hn=6.4,ei=7.2,Xi=.34,Pt=Hn*.97,Kt=ei*.97,D0=1.18,F0=1.54,Wi=8,N0=[-.77,-.55,-.33,-.11,.11,.33,.55,.77],Ho=28,xc=127;function ht(i,e,t){return i<e?e:i>t?t:i}function Nu(i,e,t){let n=ht((t-i)/(e-i),0,1);return n*n*(3-2*n)}function B0(i){let e=ht(i,0,5),t=[0,0,0,0,0,0],n=Math.min(4,Math.floor(e)),s=Nu(0,1,e-n);return t[n]=1-s,t[n+1]=s,t}var Lu=[{eye:[-7.55,5.45,8.65],target:[.18,.14,.14],fov:41},{eye:[-6.85,5.75,8.3],target:[.18,.22,.18],fov:41},{eye:[-9.15,5.1,6.75],target:[.22,.54,.2],fov:41},{eye:[-6.95,4.4,8.15],target:[.18,.3,.22],fov:41},{eye:[-4.45,8.65,8],target:[.14,.16,.22],fov:40},{eye:[-6.85,5.2,9.75],target:[.2,.48,.5],fov:41}];function O0(i,e=0,t=0){let n=ht(i,0,5),s=Math.min(4,Math.floor(n)),r=Math.min(5,s+1),a=Nu(0,1,n-s),o=Lu[s],l=Lu[r],c=[o.target[0]+(l.target[0]-o.target[0])*a,o.target[1]+(l.target[1]-o.target[1])*a,o.target[2]+(l.target[2]-o.target[2])*a],h=o.eye[0]+(l.eye[0]-o.eye[0])*a,d=o.eye[1]+(l.eye[1]-o.eye[1])*a,f=o.eye[2]+(l.eye[2]-o.eye[2])*a;if(Math.abs(e)>1e-5||Math.abs(t)>1e-5){let p=h-c[0],g=d-c[1],v=f-c[2],m=Math.hypot(p,g,v),u=Math.atan2(p,v)+e,T=Math.asin(ht(g/Math.max(m,1e-5),-.95,.95)),M=ht(T+t,.16,1.32),y=Math.cos(M);h=c[0]+m*y*Math.sin(u),d=c[1]+m*Math.sin(M),f=c[2]+m*y*Math.cos(u)}return{eye:[h,d,f],target:c,fov:o.fov+(l.fov-o.fov)*a}}function _c(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.lineTo(e+n-r,t),i.quadraticCurveTo(e+n,t,e+n,t+r),i.lineTo(e+n,t+s-r),i.quadraticCurveTo(e+n,t+s,e+n-r,t+s),i.lineTo(e+r,t+s),i.quadraticCurveTo(e,t+s,e,t+s-r),i.lineTo(e,t+r),i.quadraticCurveTo(e,t,e+r,t),i.closePath()}function yc(i,e,t,n,s){let r=document.createElement("canvas");r.width=i,r.height=e;let a=r.getContext("2d"),o=new rr(r);o.minFilter=kt,o.magFilter=kt,o.generateMipmaps=!1,o.colorSpace=Yt;let l=new vs({map:o,transparent:!0,depthTest:!1,depthWrite:!1}),c=new tr(l);return c.scale.set(t,n,1),c.renderOrder=s,{sprite:c,canvas:r,ctx:a,texture:o,lastKey:""}}function H0(i){let e=i.trim();return e.toUpperCase().startsWith("DC")?"DC":e.includes(" ")&&e.endsWith("Hz")?e.split(" ")[0]:e}function Uu(i,e,t){let n=`${e}|${t}`;if(i.lastKey===n)return;i.lastKey=n;let{ctx:s,canvas:r}=i,a=r.width,o=r.height;s.clearRect(0,0,a,o);let l=6;_c(s,l,l,a-l*2,o-l*2,18),t==="winner"?(s.fillStyle="rgba(7, 36, 62, 0.96)",s.fill(),s.lineWidth=4.5,s.strokeStyle="#38bdf8",s.stroke()):t==="cancelled"?(s.fillStyle="rgba(42, 14, 26, 0.88)",s.fill(),s.lineWidth=3,s.strokeStyle="rgba(251, 113, 133, 0.72)",s.stroke()):(s.fillStyle="rgba(9, 16, 30, 0.88)",s.fill(),s.lineWidth=2.5,s.strokeStyle="rgba(148, 184, 224, 0.36)",s.stroke());let c=e.length<=2?48:e.length<=4?40:31;s.font=`700 ${c}px "JetBrains Mono", ui-monospace, monospace`,s.textAlign="center",s.textBaseline="middle",s.fillStyle=t==="winner"?"#f0f9ff":t==="cancelled"?"#fda4af":"#cbd5e1",s.fillText(e,a*.5,o*.52),i.texture.needsUpdate=!0}function Du(i,e,t){let n=`${e}|${t}`;if(i.lastKey===n)return;i.lastKey=n;let{ctx:s,canvas:r}=i,a=r.width,o=r.height;s.clearRect(0,0,a,o),_c(s,5,5,a-10,o-10,14),t==="pos"?(s.fillStyle="rgba(8, 30, 52, 0.90)",s.fill(),s.lineWidth=3,s.strokeStyle="rgba(56, 189, 248, 0.80)",s.stroke(),s.fillStyle="#bae6fd"):t==="neg"?(s.fillStyle="rgba(44, 18, 22, 0.90)",s.fill(),s.lineWidth=3,s.strokeStyle="rgba(251, 146, 60, 0.80)",s.stroke(),s.fillStyle="#fed7aa"):(s.fillStyle="rgba(10, 17, 30, 0.72)",s.fill(),s.lineWidth=2,s.strokeStyle="rgba(100, 116, 139, 0.34)",s.stroke(),s.fillStyle="#64748b"),s.font='700 34px "JetBrains Mono", ui-monospace, monospace',s.textAlign="center",s.textBaseline="middle",s.fillText(`S${e+1}`,a*.5,o*.53),i.texture.needsUpdate=!0}function k0(i,e,t,n){let s=t>=99.95?"99.9%":`${t.toFixed(1)}%`,r=`${e}|${s}|${n?1:0}`;if(i.lastKey===r)return;i.lastKey=r;let{ctx:a,canvas:o}=i,l=o.width,c=o.height;a.clearRect(0,0,l,c);let h=7;_c(a,h,h,l-h*2,c-h*2,22),a.fillStyle=n?"rgba(6, 26, 48, 0.95)":"rgba(12, 20, 36, 0.90)",a.fill(),a.lineWidth=n?4.5:3,a.strokeStyle=n?"#38bdf8":"rgba(148, 184, 224, 0.45)",a.stroke(),a.font='700 22px "JetBrains Mono", ui-monospace, monospace',a.textAlign="center",a.textBaseline="middle",a.fillStyle=n?"#38bdf8":"#94a3b8",a.fillText(n?"PREDICTION":"PEAK WAVE \xB7 FLAT",l*.5,c*.3);let d=`${e}  \xB7  ${s}`,f=d.length<=12?42:d.length<=17?35:30;a.font=`700 ${f}px "JetBrains Mono", ui-monospace, monospace`,a.fillStyle=n?"#f8fafc":"#cbd5e1",a.fillText(d,l*.5,c*.69),i.texture.needsUpdate=!0}var tn=`
  uniform sampler2D uT0;
  uniform sampler2D uT1;
  uniform float uH;
  uniform float uIref;
  uniform float uIncoherentMix;

  struct FieldSample {
    vec2 E;
    float I;
    float Iinc;
    float S;
    float dI;
    float interfNorm;
    float psiNorm;
    float vSlope;
    float kappa;
    float dnScaled;
  };

  FieldSample sampleField(vec2 uv) {
    vec2 cUv = clamp(uv, 0.002, 0.998);
    vec4 t0 = texture2D(uT0, cUv);
    vec4 t1 = texture2D(uT1, cUv);
    FieldSample f;
    f.E = t0.xy;
    f.I = dot(t0.xy, t0.xy);
    f.Iinc = max(t0.z, 0.0);
    f.S = max(t0.w, 0.0);
    f.dI = f.I - f.Iinc;
    float eps = 1e-4 * max(uIref, 1e-6);
    float posN = f.dI > 0.0 ? clamp(f.dI / max(f.S * f.S - f.Iinc, eps), 0.0, 1.0) : 0.0;
    float negN = f.dI < 0.0 ? clamp(-f.dI / max(f.Iinc, eps), 0.0, 1.0) : 0.0;
    f.interfNorm = posN - negN;
    f.psiNorm = t1.r;
    f.vSlope = t1.g;
    f.kappa = t1.b;
    f.dnScaled = t1.a;
    return f;
  }

  float evalCoherentHeight(FieldSample f) {
    return uH * clamp(f.I / max(uIref, 1e-6), 0.0, 2.4);
  }

  float evalIncoherentHeight(FieldSample f) {
    return uH * clamp(f.Iinc / max(uIref, 1e-6), 0.0, 2.4);
  }

  float evalDisplayHeight(FieldSample f) {
    float hVal = mix(f.I, f.Iinc, uIncoherentMix);
    return uH * clamp(hVal / max(uIref, 1e-6), 0.0, 2.4);
  }
`;function z0(){let i=Hn*.5,e=ei*.5,t=.22,n=new _s;n.moveTo(-i+t,-e),n.lineTo(i-t,-e),n.lineTo(i,-e+t),n.lineTo(i,e-t),n.lineTo(i-t,e),n.lineTo(-i+t,e),n.lineTo(-i,e-t),n.lineTo(-i,-e+t),n.closePath();let s=new mr(n,{depth:Xi-.08,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2,curveSegments:1});return s.rotateX(Math.PI*.5),s.translate(0,-.04,0),s.computeVertexNormals(),s}function Fu(i,e){let t=i.length;for(let n=0;n<t;n++)e[n]=Tc(i[n])}var ko=class{constructor(e,t){this.kind="webgl";this.disposables=[];this.texNx=2;this.texNz=2;this.t0HalfBuf=null;this.t1HalfBuf=null;this.currentComposed=null;this.currentMeta=null;this.currentInputVector=[1,1,1,1,1,1,1,1];this.channelX=N0;this.inputSlotGroups=[];this.inputCores=[];this.inputStreaks=[];this.inputCollars=[];this.inputTagLabels=[];this.detectorSlotGroups=[];this.detectorPillars=[];this.detectorCaps=[];this.detectorHalos=[];this.detectorGhostBoxes=[];this.detectorGhostEdges=[];this.detectorLabels=[];this.destroyed=!1;this.canvas=e,t&&(this.channelX=t.channelX),this.renderer=new Bo({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setClearColor(461588,1),this.renderer.toneMapping=wn;let n=this.renderer.capabilities.isWebGL2,s=n||this.renderer.extensions.has("OES_texture_float"),r=this.renderer.extensions.has("OES_texture_float_linear"),a=n||this.renderer.extensions.has("OES_texture_half_float"),o=n||this.renderer.extensions.has("OES_texture_half_float_linear");s&&r?(this.texType=hn,this.texFilter=kt):a&&o?(this.texType=xn,this.texFilter=kt):s?(this.texType=hn,this.texFilter=Ut):(this.texType=xn,this.texFilter=Ut),this.scene=new Qs,this.scene.background=new Ke(461588),this.scene.fog=new js(461588,.035),this.camera=new Ht(38,16/10,.1,60),this.t0Tex=this.createFieldDataTexture(2,2),this.t1Tex=this.createFieldDataTexture(2,2),this.sharedUniforms={uT0:{value:this.t0Tex},uT1:{value:this.t1Tex},uTexelSize:{value:new Se(1/192,1/128)},uW0:{value:1},uW1:{value:0},uW2:{value:0},uW3:{value:0},uW4:{value:0},uW5:{value:0},uH:{value:D0},uIref:{value:1},uIncoherentMix:{value:0},uWeightGamma:{value:0},uKDiff:{value:t?.kDiff??.0054},uScanZ:{value:.5},uOpticalPhase:{value:0},uPockelsY:{value:.04},uCatchmentPsi:{value:new Se(0,0)}},this.buildFloorGrid(),this.buildDielectricCrystalSlab(),this.buildInputFiberCouplers(),this.buildOutputPhotodiodeArray(),this.buildPrimaryWavefieldSurface(),this.ghostVeilLines=this.buildGhostIncoherentVeil();let l=this.buildPockelsExplodedLayer();this.pockelsGroup=l.group,this.pockelsPlaneMesh=l.plane,this.pockelsBorder=l.border,this.pockelsBeams=l.beams,this.pockelsForceArrows=l.forceArrows;let c=this.buildPoyntingFluxLayer();this.poyntingGroup=c.group,this.poyntingLines=c.lines,this.poyntingPosAttr=c.posAttr,this.poyntingUvAttr=c.uvAttr,this.poyntingKappaAttr=c.kappaAttr,this.poyntingCatchAttr=c.catchAttr,this.poyntingIntenAttr=c.intenAttr,this.crossSectionGroup=this.buildMetrologyCrossSections(),this.ridgelineGroup=this.buildRidgelineSlices();let h=this.buildLaserScanPlane();this.scanPlaneGroup=h.group,this.scanUpperLine=h.upperLine}createFieldDataTexture(e,t){let n=e*t*4,s=this.texType===xn?new Uint16Array(n):new Float32Array(n),r=new nr(s,e,t,en,this.texType);return r.minFilter=this.texFilter,r.magFilter=this.texFilter,r.wrapS=bn,r.wrapT=bn,r.generateMipmaps=!1,r.needsUpdate=!0,r}channelWorldX(e){return(this.channelX[e]??-.77+1.54*e/7)*(Pt*.5)}syncChannelPositions(){for(let e=0;e<Wi;e++){let t=this.channelWorldX(e);this.inputSlotGroups[e]&&(this.inputSlotGroups[e].position.x=t),this.detectorSlotGroups[e]&&(this.detectorSlotGroups[e].position.x=t)}}updateComposed(e,t,n,s){this.currentComposed=e,this.currentMeta=t,this.currentInputVector=n??t.inputVector,s&&(this.sharedUniforms.uKDiff.value=s.kDiff,s.channelX!==this.channelX&&(this.channelX=s.channelX,this.syncChannelPositions()));let{nx:r,nz:a,t0Rgba:o,t1Rgba:l}=e;(r!==this.texNx||a!==this.texNz)&&(this.t0Tex.dispose(),this.t1Tex.dispose(),this.texNx=r,this.texNz=a,this.t0Tex=this.createFieldDataTexture(r,a),this.t1Tex=this.createFieldDataTexture(r,a),this.sharedUniforms.uT0.value=this.t0Tex,this.sharedUniforms.uT1.value=this.t1Tex,this.sharedUniforms.uTexelSize.value.set(1/r,1/a),this.texType===xn&&(this.t0HalfBuf=this.t0Tex.image.data,this.t1HalfBuf=this.t1Tex.image.data)),this.texType===xn?((!this.t0HalfBuf||this.t0HalfBuf.length!==o.length)&&(this.t0HalfBuf=this.t0Tex.image.data,this.t1HalfBuf=this.t1Tex.image.data),Fu(o,this.t0HalfBuf),Fu(l,this.t1HalfBuf)):(this.t0Tex.image.data.set(o),this.t1Tex.image.data.set(l)),this.t0Tex.needsUpdate=!0,this.t1Tex.needsUpdate=!0,this.sharedUniforms.uIref.value=Math.max(t.refs.iRef,1e-6),this.sharedUniforms.uCatchmentPsi.value.set(e.winnerCatchmentPsi[0],e.winnerCatchmentPsi[1]),this.updatePoyntingGeometry(e)}updatePoyntingGeometry(e){let t=Lr(e,Ho),n=this.poyntingPosAttr.array,s=this.poyntingUvAttr.array,r=this.poyntingKappaAttr.array,a=this.poyntingCatchAttr.array,o=this.poyntingIntenAttr.array,l=Ho*xc*2,c=0;for(let h=0;h<t.length&&h<Ho;h++){let d=t[h],f=d.u.length,p=d.inWinnerCatchment?1:0,g=f-1>xc?2:1;for(let v=0;v+g<f&&!(c+2>l);v+=g){let m=Math.min(f-1,v+g),u=d.u[v],T=d.v[v],M=d.u[m],y=d.v[m],P=c*3;n[P]=(u-.5)*Pt,n[P+1]=0,n[P+2]=(T-.5)*Kt;let I=c*2;s[I]=u,s[I+1]=T,r[c]=d.kappa[v],a[c]=p,o[c]=d.intensity[v],c++;let A=c*3;n[A]=(M-.5)*Pt,n[A+1]=0,n[A+2]=(y-.5)*Kt;let L=c*2;s[L]=M,s[L+1]=y,r[c]=d.kappa[m],a[c]=p,o[c]=d.intensity[m],c++}}this.poyntingLines.geometry.setDrawRange(0,c),this.poyntingPosAttr.needsUpdate=!0,this.poyntingUvAttr.needsUpdate=!0,this.poyntingKappaAttr.needsUpdate=!0,this.poyntingCatchAttr.needsUpdate=!0,this.poyntingIntenAttr.needsUpdate=!0}buildFloorGrid(){let e=new ln(24,24,1,1);e.rotateX(-Math.PI*.5);let t=new ct({transparent:!0,depthWrite:!1,uniforms:{uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uScanZ;
        varying vec3 vWorldPos;
        void main() {
          vec2 p = vWorldPos.xz;
          float dist = length(p);
          float radialFade = exp(-dist * dist * 0.017);

          vec2 gridMajor = abs(fract(p * 0.5 - 0.5) - 0.5) / max(fwidth(p * 0.5), vec2(0.001));
          float majorLine = 1.0 - min(min(gridMajor.x, gridMajor.y), 1.0);

          vec2 gridMinor = abs(fract(p * 2.0 - 0.5) - 0.5) / max(fwidth(p * 2.0), vec2(0.001));
          float minorLine = 1.0 - min(min(gridMinor.x, gridMinor.y), 1.0);

          float scanWorldZ = mix(${(-Kt*.5).toFixed(3)}, ${(Kt*.5).toFixed(3)}, uScanZ);
          float scanHalo = exp(-pow((p.y - scanWorldZ) * 2.2, 2.0)) * smoothstep(5.4, 2.6, abs(p.x));

          vec3 col = vec3(0.24, 0.45, 0.72) * (majorLine * 0.24 + minorLine * 0.07);
          col += vec3(0.22, 0.74, 0.97) * scanHalo * 0.12;

          float alpha = (majorLine * 0.28 + minorLine * 0.09 + scanHalo * 0.14) * radialFade;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),n=new at(e,t);n.position.y=-Xi-.025,this.scene.add(n),this.disposables.push(e,t)}buildDielectricCrystalSlab(){let e=z0(),t=new ct({transparent:!0,depthWrite:!0,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        ${tn}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW5;
        uniform float uScanZ;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);

          vec2 slabUv = vec2(
            (vWorldPos.x / ${Pt.toFixed(4)}) + 0.5,
            (vWorldPos.z / ${Kt.toFixed(4)}) + 0.5
          );
          FieldSample f = sampleField(slabUv);
          float normI = clamp(mix(f.I, f.Iinc, uIncoherentMix) / max(uIref, 1e-6), 0.0, 2.0);
          float dn = f.dnScaled;

          // Deep sapphire-obsidian thin-film LiNbO3 crystal body
          vec3 baseCol = mix(
            vec3(0.030, 0.052, 0.102),
            vec3(0.052, 0.108, 0.205),
            clamp(N.y * 0.5 + 0.5, 0.0, 1.0)
          );

          // Internal physical optical caustics (zero fake ripples)
          float glassWeight = uW0 + uW1;
          float internalCaustic = pow(clamp(normI, 0.0, 1.5), 1.25) * (0.42 + 0.58 * glassWeight);
          vec3 causticCol = mix(vec3(0.16, 0.44, 0.78), vec3(0.32, 0.82, 0.99), clamp(normI, 0.0, 1.0));
          baseCol += causticCol * internalCaustic * 0.58;

          // Emerald/coral \u0394n substrate imprint in Pockels Cutaway (Stage 2) & Ridgelines (Stage 5)
          float dnVis = (uW2 * 0.42 + uW5 * 0.65) * smoothstep(0.15, 0.85, N.y);
          vec3 dnCol = dn >= 0.0 ? vec3(0.16, 0.82, 0.58) : vec3(0.94, 0.38, 0.50);
          baseCol += dnCol * abs(dn) * dnVis * 0.44;

          // Precision Fresnel crystal rim lighting
          vec3 rimCol = mix(vec3(0.29, 0.58, 0.84), vec3(0.73, 0.90, 0.99), glassWeight * 0.55 + 0.25);
          baseCol += rimCol * fresnel * (0.56 + 0.34 * glassWeight);

          // Specular directional highlight
          vec3 L = normalize(vec3(0.55, 0.92, 0.45));
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 48.0);
          baseCol += vec3(0.76, 0.92, 1.0) * spec * 0.34;

          // Laser scanline refraction glow inside crystal edge
          float scanBand = exp(-pow((slabUv.y - uScanZ) * 42.0, 2.0));
          baseCol += vec3(0.22, 0.78, 0.98) * scanBand * 0.24;

          float alpha = mix(0.89, 0.76, glassWeight * (1.0 - fresnel));
          gl_FragColor = vec4(baseCol, alpha);
        }
      `}),n=new at(e,t);n.renderOrder=1,this.scene.add(n);let s=new Ui(e,24),r=new En({color:6333946,transparent:!0,opacity:.46}),a=new gn(s,r);a.renderOrder=2,this.scene.add(a),this.disposables.push(e,t,s,r)}buildInputFiberCouplers(){let e=new Lt,t=new ys(.082,.092,.42,12);t.rotateX(Math.PI*.5);let n=new zt({color:1450552}),s=new ys(.108,.108,.06,12);s.rotateX(Math.PI*.5);let r=new gr(.062,12,12),a=new ln(.07,.82);a.rotateX(-Math.PI*.5);let o=-ei*.5;for(let l=0;l<Wi;l++){let c=new Lt;c.position.set(this.channelWorldX(l),0,0);let h=new at(t,n);h.position.set(0,-.14,o-.24),c.add(h);let d=new zt({color:3044790}),f=new at(s,d);f.position.set(0,-.14,o-.04),c.add(f),this.inputCollars.push(f),this.disposables.push(d);let p=new zt({color:3718648,transparent:!0,opacity:.9}),g=new at(r,p);g.position.set(0,-.055,o+.025),c.add(g),this.inputCores.push(g),this.disposables.push(p);let v=new zt({color:3718648,transparent:!0,opacity:.35,blending:vn,depthWrite:!1}),m=new at(a,v);m.position.set(0,.018,o-.44),c.add(m),this.inputStreaks.push(m),this.disposables.push(v);let u=yc(128,72,.42,.24,38);u.sprite.position.set(0,-.04,o-.62),Du(u,l,"off"),c.add(u.sprite),this.inputTagLabels.push(u),this.disposables.push(u.texture,u.sprite.material),e.add(c),this.inputSlotGroups.push(c)}this.scene.add(e),this.disposables.push(t,n,s,r,a)}buildOutputPhotodiodeArray(){let e=new Lt,t=ei*.5+.24,n=new an(Hn*.94,.14,.46),s=new zt({color:857640}),r=new at(n,s);r.position.set(0,-Xi+.07,t),e.add(r);let a=new Ui(n),o=new En({color:3718648,transparent:!0,opacity:.3}),l=new gn(a,o);l.position.copy(r.position),e.add(l);let c=new an(.46,.06,.34),h=new zt({color:1715274}),d=new an(.32,1,.2);d.translate(0,.5,0);let f=new an(.36,.045,.24),p=new an(.44,1,.3);p.translate(0,.5,0);let g=new an(.42,1,.28);g.translate(0,.5,0);let v=new Ui(g),m=-Xi+.19;for(let y=0;y<Wi;y++){let P=new Lt;P.position.set(this.channelWorldX(y),0,0);let I=new at(c,h);I.position.set(0,-Xi+.16,t),P.add(I);let A=new zt({color:3044790,transparent:!0,opacity:.85}),L=new at(d,A);L.position.set(0,m,t),L.renderOrder=6,P.add(L),this.detectorPillars.push(L),this.disposables.push(A);let S=new zt({color:14742270,transparent:!0,opacity:.92}),x=new at(f,S);x.position.set(0,m+.08,t),x.renderOrder=7,P.add(x),this.detectorCaps.push(x),this.disposables.push(S);let R=new zt({color:3718648,transparent:!0,opacity:.15,blending:vn,depthWrite:!1}),z=new at(p,R);z.position.set(0,m,t),z.renderOrder=8,P.add(z),this.detectorHalos.push(z),this.disposables.push(R);let b=new zt({color:9741240,transparent:!0,opacity:.08,depthWrite:!1}),B=new at(g,b);B.position.set(0,m,t),B.renderOrder=9,P.add(B),this.detectorGhostBoxes.push(B),this.disposables.push(b);let k=new En({color:13358561,transparent:!0,opacity:.52,depthWrite:!1}),D=new gn(v,k);D.position.set(0,m,t),D.renderOrder=10,P.add(D),this.detectorGhostEdges.push(D),this.disposables.push(k);let W=yc(240,96,.64,.26,42);W.sprite.position.set(0,-Xi+.08,t+.5),Uu(W,String(y),"normal"),P.add(W.sprite),this.detectorLabels.push(W),this.disposables.push(W.texture,W.sprite.material),e.add(P),this.detectorSlotGroups.push(P)}this.winnerCallout=yc(520,132,2.05,.52,50),this.winnerCallout.sprite.visible=!1,e.add(this.winnerCallout.sprite),this.disposables.push(this.winnerCallout.texture,this.winnerCallout.sprite.material);let u=new Float32Array(6),T=new ut;this.winnerStemPosAttr=new Qe(u,3),T.setAttribute("position",this.winnerStemPosAttr);let M=new En({color:3718648,transparent:!0,opacity:.85,depthTest:!1});this.winnerStemLine=new Tn(T,M),this.winnerStemLine.renderOrder=49,this.winnerStemLine.visible=!1,e.add(this.winnerStemLine),this.disposables.push(T,M),this.scene.add(e),this.disposables.push(n,s,a,o,c,h,d,f,p,g,v)}buildPrimaryWavefieldSurface(){let e=new ln(Pt,Kt,192,128);e.rotateX(-Math.PI*.5);let t=new ct({transparent:!0,depthWrite:!0,side:Dt,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uTexelSize:this.sharedUniforms.uTexelSize,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uKDiff:this.sharedUniforms.uKDiff,uScanZ:this.sharedUniforms.uScanZ,uOpticalPhase:this.sharedUniforms.uOpticalPhase,uCatchmentPsi:this.sharedUniforms.uCatchmentPsi},vertexShader:`
        ${tn}
        uniform vec2 uTexelSize;
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;

        varying vec2 vFieldUv;
        varying vec3 vNormalW;
        varying vec3 vWorldPos;

        float evalStageScale() {
          // Fixed apples-to-apples height across Stages 0, 1, 3, 4; slightly compacted under
          // lifted Pockels plane in Stage 2; flattens cleanly into \u0394n floor under Stage 5 ridgelines.
          return uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 0.04;
        }

        void main() {
          vec2 fieldUv = vec2(
            clamp((position.x / ${Pt.toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${Kt.toFixed(4)}) + 0.5, 0.0, 1.0)
          );
          vFieldUv = fieldUv;

          float sScale = evalStageScale();
          FieldSample f = sampleField(fieldUv);
          float h = evalDisplayHeight(f) * sScale;

          vec3 displaced = vec3(position.x, position.y + h + 0.018, position.z);

          // Exact finite-difference surface normal (zero fake ripples)
          float epsX = max(uTexelSize.x, 1.0 / 192.0);
          float epsZ = max(uTexelSize.y, 1.0 / 128.0);
          float hx = (evalDisplayHeight(sampleField(fieldUv + vec2(epsX, 0.0))) -
                      evalDisplayHeight(sampleField(fieldUv - vec2(epsX, 0.0)))) * sScale;
          float hz = (evalDisplayHeight(sampleField(fieldUv + vec2(0.0, epsZ))) -
                      evalDisplayHeight(sampleField(fieldUv - vec2(0.0, epsZ)))) * sScale;
          vec3 nObj = normalize(vec3(
            -hx / (2.0 * epsX * ${Pt.toFixed(4)}),
            1.0,
            -hz / (2.0 * epsZ * ${Kt.toFixed(4)})
          ));

          vec4 wp = modelMatrix * vec4(displaced, 1.0);
          vWorldPos = wp.xyz;
          vNormalW = normalize(mat3(modelMatrix) * nObj);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        ${tn}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;
        uniform float uKDiff;
        uniform float uScanZ;
        uniform float uOpticalPhase;
        uniform vec2 uCatchmentPsi;

        varying vec2 vFieldUv;
        varying vec3 vNormalW;
        varying vec3 vWorldPos;

        void main() {
          vec3 N = normalize(vNormalW);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L1 = normalize(vec3(0.48, 0.90, 0.42));
          vec3 L2 = normalize(vec3(-0.62, 0.55, -0.35));
          float diff1 = max(dot(N, L1), 0.0);
          float diff2 = max(dot(N, L2), 0.0);
          float spec = pow(max(dot(N, normalize(L1 + V)), 0.0), 42.0);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);

          FieldSample f = sampleField(vFieldUv);
          float iRefSafe = max(uIref, 1e-6);
          float dispI = mix(f.I, f.Iinc, uIncoherentMix);
          float normI = clamp(dispI / iRefSafe, 0.0, 1.8);
          float normVis = clamp(normI, 0.0, 1.0);
          float edgeMask =
            smoothstep(0.0, 0.035, vFieldUv.x) * smoothstep(1.0, 0.965, vFieldUv.x) *
            smoothstep(0.0, 0.025, vFieldUv.y) * smoothstep(1.0, 0.975, vFieldUv.y);

          // Exact signed interference tint factors (zero when uIncoherentMix == 1 or single-slit)
          float signedEff = f.interfNorm * (1.0 - uIncoherentMix);
          float posInterf = max(signedEff, 0.0);
          float negInterf = max(-signedEff, 0.0);

          // ------------------------------------------------------------------
          // STAGE 0 (V06): Single-Slit Fan \u2014 Dielectric Crystal Caustics
          // ------------------------------------------------------------------
          vec3 col0 = mix(vec3(0.028, 0.056, 0.115), vec3(0.14, 0.44, 0.78), pow(normVis, 0.78));
          col0 += vec3(0.24, 0.78, 0.99) * pow(normI, 1.25) * 0.85;
          col0 += vec3(0.84, 0.96, 1.0) * pow(clamp(normI, 0.0, 1.4), 2.4) * 0.52;
          col0 *= (0.76 + 0.34 * diff1 + 0.14 * diff2);
          col0 += vec3(0.75, 0.92, 1.0) * spec * (0.24 + 0.45 * normVis);
          col0 += vec3(0.20, 0.76, 0.94) * fresnel * normVis * 0.28;

          // ------------------------------------------------------------------
          // STAGE 1 (V06): Multi-Slit Self-Interference (0.6 signed interference)
          // ------------------------------------------------------------------
          vec3 col1 = col0;
          vec3 constructiveCyan = vec3(0.32, 0.88, 1.0);
          vec3 destructiveCoral = vec3(0.88, 0.32, 0.48);
          vec3 destructiveVoid = vec3(0.055, 0.032, 0.095);
          // 0.6 signed interference shading revealing crisp Young fringes & Talbot carpet
          col1 = mix(col1, mix(col1, constructiveCyan, 0.55) + vec3(0.25, 0.42, 0.52) * posInterf, posInterf * 0.6);
          col1 = mix(col1, mix(destructiveVoid, destructiveCoral, 0.42 * smoothstep(0.01, 0.22, f.Iinc / iRefSafe)), negInterf * 0.6);

          // ------------------------------------------------------------------
          // STAGE 2 (V03): Weight Compilation Cutaway (lower LiNbO3 wave)
          // ------------------------------------------------------------------
          vec3 col2 = mix(vec3(0.032, 0.058, 0.112), vec3(0.18, 0.48, 0.78), pow(normVis, 0.8));
          col2 += vec3(0.30, 0.78, 0.99) * pow(normI, 1.35) * 0.78;
          vec3 dnTint2 = f.dnScaled >= 0.0 ? vec3(0.20, 0.83, 0.60) : vec3(0.98, 0.44, 0.52);
          col2 += dnTint2 * abs(f.dnScaled) * 0.26;
          col2 *= (0.72 + 0.38 * diff1 + 0.18 * diff2);
          col2 += vec3(0.70, 0.90, 1.0) * spec * 0.26;

          // ------------------------------------------------------------------
          // STAGE 3 (V07): Signed Addition & Subtraction + Exact Carrier Phase Fronts
          // ------------------------------------------------------------------
          float phi = atan(f.E.y, f.E.x);
          float kCarrier = 1.0 / (2.0 * max(uKDiff, 1e-4));
          float carrierWave = cos(phi + kCarrier * vFieldUv.y - uOpticalPhase);
          float phaseCrest = smoothstep(0.68, 0.96, carrierWave);
          float energyVis = smoothstep(0.012, 0.14, normI);

          vec3 base3 = mix(vec3(0.032, 0.054, 0.108), vec3(0.18, 0.50, 0.84), pow(normVis, 0.72));
          // Constructive crests (+) pierce cyan-white ABOVE the Ghost Incoherent Veil
          vec3 posCol3 = mix(vec3(0.22, 0.80, 0.99), vec3(0.90, 0.98, 1.0), pow(posInterf * normVis, 0.75));
          // Destructive troughs (-) sink into obsidian / violet-coral trenches BELOW the veil
          float ghostPresence = smoothstep(0.015, 0.20, f.Iinc / iRefSafe);
          vec3 negCol3 = mix(vec3(0.04, 0.025, 0.075), vec3(0.86, 0.28, 0.46), 0.36 + 0.44 * ghostPresence);

          vec3 col3 = base3;
          col3 = mix(col3, posCol3, posInterf * 0.88);
          col3 = mix(col3, negCol3, negInterf * 0.86);
          col3 *= (0.68 + 0.42 * diff1 + 0.16 * diff2);
          // Exact carrier-matched propagating optical wavefront lines (shift by pi across nodes!)
          vec3 crestCol = mix(vec3(0.45, 0.86, 1.0), vec3(0.96, 0.99, 1.0), posInterf);
          col3 += crestCol * phaseCrest * energyVis * (0.28 + 0.22 * posInterf) * (1.0 - uIncoherentMix * 0.65);
          col3 += vec3(0.92, 0.97, 1.0) * (spec * 0.36 + pow(clamp(normI, 0.0, 1.5), 2.8) * 0.34);

          // ------------------------------------------------------------------
          // STAGE 4 (V10): Convergence Metrology \u2014 Precision 3D Iso-Contours
          // ------------------------------------------------------------------
          float levelScaled = normI * 10.0;
          float fw = max(fwidth(levelScaled), 0.015);
          float contourDist = abs(fract(levelScaled - 0.5) - 0.5) / fw;
          float contourLine = 1.0 - smoothstep(0.0, 1.35, contourDist);

          float majorScaled = normI * 5.0;
          float fwMaj = max(fwidth(majorScaled), 0.015);
          float majorDist = abs(fract(majorScaled - 0.5) - 0.5) / fwMaj;
          float majorLine = 1.0 - smoothstep(0.0, 1.45, majorDist);

          vec2 mGrid = abs(fract(vFieldUv * vec2(8.0, 12.0) - 0.5) - 0.5) / max(fwidth(vFieldUv * vec2(8.0, 12.0)), vec2(0.002));
          float mLine = (1.0 - min(min(mGrid.x, mGrid.y), 1.0)) * 0.16;

          // Subtle highlight for stream-function catchment funnel into winning detector
          float inCatch = step(uCatchmentPsi.x, f.psiNorm) * step(f.psiNorm, uCatchmentPsi.y);
          float catchSpan = step(1e-4, uCatchmentPsi.y - uCatchmentPsi.x);

          vec3 col4 = mix(vec3(0.026, 0.044, 0.086), vec3(0.072, 0.145, 0.265), normVis) * (0.78 + 0.32 * diff1);
          col4 += vec3(0.10, 0.32, 0.52) * inCatch * catchSpan * (0.18 + 0.25 * normVis);
          col4 += vec3(0.22, 0.42, 0.68) * mLine;
          col4 += vec3(0.29, 0.58, 0.84) * contourLine * (0.42 + 0.45 * normVis);
          col4 += vec3(0.84, 0.95, 1.0) * majorLine * (0.48 + 0.48 * normVis);

          // ------------------------------------------------------------------
          // STAGE 5 (V04): Subtle \xB1\u0394n Floor beneath 64 Occluded Ridgelines
          // ------------------------------------------------------------------
          vec3 dnCol5 = f.dnScaled >= 0.0 ? vec3(0.18, 0.82, 0.58) : vec3(0.95, 0.38, 0.50);
          vec3 col5 = vec3(0.030, 0.050, 0.095) + dnCol5 * pow(abs(f.dnScaled), 0.85) * 0.40;
          col5 += vec3(0.18, 0.46, 0.76) * normVis * 0.16;

          vec3 finalCol =
            col0 * uW0 +
            col1 * uW1 +
            col2 * uW2 +
            col3 * uW3 +
            col4 * uW4 +
            col5 * uW5;

          // Live metrology scanline highlight across surface
          float scanDist = abs(vFieldUv.y - uScanZ);
          float scanCore = exp(-pow(scanDist * 135.0, 2.0));
          float scanGlow = exp(-pow(scanDist * 26.0, 2.0));
          finalCol += vec3(0.85, 0.97, 1.0) * scanCore * (0.72 + 0.38 * normVis);
          finalCol += vec3(0.22, 0.74, 0.97) * scanGlow * 0.22;

          float alpha = mix(0.92, 0.97, uW3 + uW4) * (0.35 + 0.65 * edgeMask);
          alpha = mix(alpha, 0.86, (uW0 + uW1) * (1.0 - normVis * 0.55));
          gl_FragColor = vec4(finalCol, alpha);
        }
      `}),n=new at(e,t);n.renderOrder=3,this.scene.add(n),this.disposables.push(e,t)}buildGhostIncoherentVeil(){let a=new Float32Array(35328),o=new Float32Array(5888*2*2),l=0,c=0;for(let p=0;p<32;p++){let g=p/31,v=(g-.5)*Kt;for(let m=0;m<96;m++){let u=m/96,T=(m+1)/96;a[l++]=(u-.5)*Pt,a[l++]=0,a[l++]=v,o[c++]=u,o[c++]=g,a[l++]=(T-.5)*Pt,a[l++]=0,a[l++]=v,o[c++]=T,o[c++]=g}}for(let p=0;p<44;p++){let g=p/43,v=(g-.5)*Pt;for(let m=0;m<64;m++){let u=m/64,T=(m+1)/64;a[l++]=v,a[l++]=0,a[l++]=(u-.5)*Kt,o[c++]=g,o[c++]=u,a[l++]=v,a[l++]=0,a[l++]=(T-.5)*Kt,o[c++]=g,o[c++]=T}}let h=new ut;h.setAttribute("position",new Qe(a,3)),h.setAttribute("aFieldUv",new Qe(o,2));let d=new ct({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${tn}
        attribute vec2 aFieldUv;
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;

        varying float vIincNorm;
        varying float vDestructiveGap;

        void main() {
          FieldSample f = sampleField(aFieldUv);
          float sScale = uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 1.0;
          float y = evalIncoherentHeight(f) * sScale + 0.022;
          float iRefSafe = max(uIref, 1e-6);
          vIincNorm = f.Iinc / iRefSafe;
          // Positive when destructive interference carved a trench BELOW this incoherent veil
          vDestructiveGap = clamp((f.Iinc - f.I) / iRefSafe, 0.0, 1.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.0);
        }
      `,fragmentShader:`
        uniform float uW1;
        uniform float uW3;
        uniform float uIncoherentMix;
        varying float vIincNorm;
        varying float vDestructiveGap;

        void main() {
          float veilWeight = max(uW3, max(uW1 * 0.24, uIncoherentMix * 0.45));
          if (veilWeight < 0.01) discard;
          float energyVis = smoothstep(0.008, 0.09, vIincNorm);
          if (energyVis < 0.01) discard;
          vec3 silverCol = vec3(0.74, 0.85, 0.96);
          vec3 trenchHint = vec3(0.98, 0.56, 0.64);
          vec3 col = mix(silverCol, trenchHint, smoothstep(0.02, 0.22, vDestructiveGap) * 0.65);
          float alpha = veilWeight * energyVis * (0.26 + 0.34 * smoothstep(0.02, 0.20, vDestructiveGap));
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.68));
        }
      `}),f=new gn(h,d);return f.renderOrder=6,this.scene.add(f),this.disposables.push(h,d),f}buildPockelsExplodedLayer(){let e=new Lt,t=new ln(Hn*.96,ei*.96,1,1);t.rotateX(-Math.PI*.5);let n=new ct({transparent:!0,depthWrite:!1,side:Dt,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW2:this.sharedUniforms.uW2,uWeightGamma:this.sharedUniforms.uWeightGamma,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        varying vec2 vFieldUv;
        void main() {
          vFieldUv = vec2(
            clamp((position.x / ${(Hn*.96).toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${(ei*.96).toFixed(4)}) + 0.5, 0.0, 1.0)
          );
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        ${tn}
        uniform float uW2;
        uniform float uWeightGamma;
        uniform float uScanZ;
        varying vec2 vFieldUv;

        void main() {
          if (uW2 < 0.01) discard;
          FieldSample f = sampleField(vFieldUv);
          float dn = f.dnScaled; // Already scaled by \u03B3!

          vec2 cell = abs(fract(vFieldUv * 8.0 - 0.5) - 0.5) / max(fwidth(vFieldUv * 8.0), vec2(0.002));
          float gridLine = 1.0 - min(min(cell.x, cell.y), 1.0);

          vec3 posCol = vec3(0.20, 0.83, 0.60); // Emerald +\u0394n
          vec3 negCol = vec3(0.98, 0.44, 0.52); // Coral -\u0394n
          vec3 baseGlass = vec3(0.04, 0.08, 0.14);

          float mag = pow(abs(dn), 0.78);
          vec3 col = mix(baseGlass, dn >= 0.0 ? posCol : negCol, mag * 0.86);
          col += mix(vec3(0.35, 0.58, 0.82), vec3(0.65, 0.96, 0.82), uWeightGamma) * gridLine * 0.24;

          float scanBand = exp(-pow((vFieldUv.y - uScanZ) * 65.0, 2.0));
          col += vec3(0.82, 0.98, 1.0) * scanBand * 0.62;

          // Opacity scales visibly with \u03B3 so blank slab (\u03B3 = 0) appears clear/unprogrammed
          float gammaVis = 0.14 + 0.86 * uWeightGamma;
          float alpha = (0.20 + 0.52 * mag + gridLine * 0.14 + scanBand * 0.26) * uW2 * gammaVis;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.88));
        }
      `}),s=new at(t,n);s.renderOrder=7,e.add(s);let r=Hn*.48,a=ei*.48,o=new ut().setFromPoints([new V(-r,.005,-a),new V(r,.005,-a),new V(r,.005,a),new V(-r,.005,a)]),l=new En({color:3462041,transparent:!0,opacity:0}),c=new sr(o,l);c.renderOrder=8,e.add(c);let h=6,d=8,f=h*d,p=new Float32Array(f*2*3),g=new Float32Array(f*2*2),v=new Float32Array(f*2),m=0,u=0,T=0;for(let Y=0;Y<d;Y++){let oe=(Y+.5)/d,le=(oe-.5)*(ei*.88);for(let de=0;de<h;de++){let Me=(de+.5)/h,Z=(Me-.5)*(Hn*.86);p[m++]=Z,p[m++]=1,p[m++]=le,g[u++]=Me,g[u++]=oe,v[T++]=1,p[m++]=Z,p[m++]=0,p[m++]=le,g[u++]=Me,g[u++]=oe,v[T++]=0}}let M=new ut;M.setAttribute("position",new Qe(p,3)),M.setAttribute("aFieldUv",new Qe(g,2)),M.setAttribute("aEnd",new Qe(v,1));let y=new ct({transparent:!0,depthWrite:!1,blending:vn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW2:this.sharedUniforms.uW2,uWeightGamma:this.sharedUniforms.uWeightGamma,uPockelsY:this.sharedUniforms.uPockelsY,uScanZ:this.sharedUniforms.uScanZ,uOpticalPhase:this.sharedUniforms.uOpticalPhase},vertexShader:`
        ${tn}
        attribute vec2 aFieldUv;
        attribute float aEnd;
        uniform float uPockelsY;
        varying float vDeltaN;
        varying float vEnd;
        varying float vFieldZ;

        void main() {
          FieldSample f = sampleField(aFieldUv);
          vDeltaN = f.dnScaled;
          vEnd = aEnd;
          vFieldZ = aFieldUv.y;
          vec3 pos = vec3(position.x, position.y * uPockelsY, position.z);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,fragmentShader:`
        uniform float uW2;
        uniform float uWeightGamma;
        uniform float uScanZ;
        uniform float uOpticalPhase;
        varying float vDeltaN;
        varying float vEnd;
        varying float vFieldZ;

        void main() {
          if (uW2 < 0.02 || uWeightGamma < 0.02) discard;
          float pulse = 0.52 + 0.48 * sin(vEnd * 14.0 + uOpticalPhase * 2.4);
          float scanBoost = 1.0 + 1.25 * exp(-pow((vFieldZ - uScanZ) * 14.0, 2.0));
          vec3 col = vDeltaN >= 0.0 ? vec3(0.20, 0.85, 0.62) : vec3(0.98, 0.44, 0.52);
          float mag = 0.25 + 0.75 * abs(vDeltaN);
          float alpha = uW2 * uWeightGamma * mag * pulse * 0.44 * scanBoost;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.82));
        }
      `}),P=new gn(M,y);P.renderOrder=6,e.add(P);let I=8,A=10,L=I*A,S=new Float32Array(L*6*3),x=new Float32Array(L*6*2),R=new Float32Array(L*6*2),z=[[0,0,1,0],[1,0,.68,.24],[1,0,.68,-.24]],b=0,B=0,k=0;for(let Y=0;Y<A;Y++){let oe=(Y+.5)/A,le=(oe-.5)*(Kt*.88);for(let de=0;de<I;de++){let Me=(de+.5)/I,Z=(Me-.5)*(Pt*.86);for(let[J,ue,ce,be]of z)S[b++]=Z,S[b++]=0,S[b++]=le,x[B++]=Me,x[B++]=oe,R[k++]=J,R[k++]=ue,S[b++]=Z,S[b++]=0,S[b++]=le,x[B++]=Me,x[B++]=oe,R[k++]=ce,R[k++]=be}}let D=new ut;D.setAttribute("position",new Qe(S,3)),D.setAttribute("aFieldUv",new Qe(x,2)),D.setAttribute("aLocal",new Qe(R,2));let W=new ct({transparent:!0,depthWrite:!1,blending:vn,uniforms:{uT1:this.sharedUniforms.uT1,uTexelSize:this.sharedUniforms.uTexelSize,uW2:this.sharedUniforms.uW2,uWeightGamma:this.sharedUniforms.uWeightGamma,uPockelsY:this.sharedUniforms.uPockelsY},vertexShader:`
        uniform sampler2D uT1;
        uniform vec2 uTexelSize;
        uniform float uPockelsY;
        attribute vec2 aFieldUv;
        attribute vec2 aLocal;
        varying float vForceMag;
        varying float vForceSign;

        void main() {
          float dxUv = max(uTexelSize.x * 2.5, 0.014);
          float dnR = texture2D(uT1, clamp(aFieldUv + vec2(dxUv, 0.0), 0.002, 0.998)).a;
          float dnL = texture2D(uT1, clamp(aFieldUv - vec2(dxUv, 0.0), 0.002, 0.998)).a;
          // Physical ray-bending force proportional to +\u2202_x \u0394n (rays refract toward higher n!)
          float gradX = (dnR - dnL) * 1.45;
          float mag = clamp(abs(gradX), 0.0, 1.0);
          float sgn = gradX >= 0.0 ? 1.0 : -1.0;

          vForceMag = mag;
          vForceSign = sgn;

          float len = 0.06 + 0.34 * mag;
          float dx = sgn * aLocal.x * len;
          float dz = aLocal.y * len;
          float yMid = uPockelsY * 0.56;
          vec3 pos = vec3(position.x + dx, yMid, position.z + dz);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,fragmentShader:`
        uniform float uW2;
        uniform float uWeightGamma;
        varying float vForceMag;
        varying float vForceSign;

        void main() {
          if (uW2 < 0.02 || uWeightGamma < 0.02) discard;
          float vis = smoothstep(0.05, 0.35, vForceMag);
          if (vis < 0.01) discard;
          vec3 col = vForceSign >= 0.0 ? vec3(0.28, 0.92, 0.72) : vec3(0.99, 0.54, 0.44);
          float alpha = uW2 * uWeightGamma * vis * 0.68;
          gl_FragColor = vec4(col, alpha);
        }
      `}),F=new gn(D,W);return F.renderOrder=8,e.add(F),this.scene.add(e),this.disposables.push(t,n,o,l,M,y,D,W),{group:e,plane:s,border:c,beams:P,forceArrows:F}}buildPoyntingFluxLayer(){let e=new Lt,t=Ho*xc*2,n=new Qe(new Float32Array(t*3),3),s=new Qe(new Float32Array(t*2),2),r=new Qe(new Float32Array(t),1),a=new Qe(new Float32Array(t),1),o=new Qe(new Float32Array(t),1);n.setUsage(Oi),s.setUsage(Oi),r.setUsage(Oi),a.setUsage(Oi),o.setUsage(Oi);let l=new ut;l.setAttribute("position",n),l.setAttribute("aFieldUv",s),l.setAttribute("aKappa",r),l.setAttribute("aCatchment",a),l.setAttribute("aInten",o),l.setDrawRange(0,0);let c=new ct({transparent:!0,depthWrite:!1,blending:vn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${tn}
        attribute vec2 aFieldUv;
        attribute float aKappa;
        attribute float aCatchment;
        attribute float aInten;
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;

        varying float vKappa;
        varying float vCatchment;
        varying float vIntenNorm;
        varying float vZ;

        void main() {
          FieldSample f = sampleField(aFieldUv);
          float sScale = uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 1.0;
          float y = evalDisplayHeight(f) * sScale + 0.036;
          vKappa = aKappa;
          vCatchment = aCatchment;
          vIntenNorm = aInten / max(uIref, 1e-6);
          vZ = aFieldUv.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.0);
        }
      `,fragmentShader:`
        uniform float uW0;
        uniform float uW4;
        uniform float uW5;
        varying float vKappa;
        varying float vCatchment;
        varying float vIntenNorm;
        varying float vZ;

        void main() {
          // Active prominently in Stage 4 (Convergence Metrology), subtly in Stage 0 (single-slit
          // hyperbolic divergence) and Stage 5 (winner catchment tubes)
          float stageAlpha = uW4 * 0.92 + uW0 * 0.42 + uW5 * vCatchment * 0.34;
          if (stageAlpha < 0.01) discard;

          float energyFade = smoothstep(0.002, 0.045, vIntenNorm);
          if (energyFade < 0.01) discard;

          // Color continuously by physical convergence \u03BA = -\u2202x v:
          //   \u03BA < 0 (diverging)  -> deep cobalt blue
          //   \u03BA = 0 (collimated) -> sky cyan
          //   \u03BA > 0 (converging) -> luminous ice-cyan
          float kNorm = clamp(vKappa * 0.75, -1.0, 1.0);
          vec3 divergeCol = vec3(0.20, 0.44, 0.94);
          vec3 neutralCol = vec3(0.24, 0.72, 0.96);
          vec3 convergeCol = vec3(0.66, 0.96, 1.0);
          vec3 col = kNorm < 0.0
            ? mix(neutralCol, divergeCol, -kNorm)
            : mix(neutralCol, convergeCol, kNorm);

          // Brighten winning detector catchment tubes so visitors trace the exact energy funnel
          col = mix(col, vec3(0.92, 0.99, 1.0), vCatchment * (0.45 + 0.35 * uW4));
          float catchBoost = 1.0 + vCatchment * (0.45 * uW4);
          float alpha = stageAlpha * energyFade * (0.48 + 0.42 * vZ) * catchBoost;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
        }
      `}),h=new gn(l,c);return h.renderOrder=9,h.frustumCulled=!1,e.add(h),this.scene.add(e),this.disposables.push(l,c),{group:e,lines:h,posAttr:n,uvAttr:s,kappaAttr:r,catchAttr:a,intenAttr:o}}buildMetrologyCrossSections(){let e=new Lt,t=[{zNorm:.015,color:new Ke(16478597)},{zNorm:.5,color:new Ke(3462041)},{zNorm:.985,color:new Ke(3718648)}],n=160,s=Pt;for(let r of t){let a=(r.zNorm-.5)*Kt,o=new ln(s,1,n,1);o.translate(0,.5,a);let l=new ct({transparent:!0,depthWrite:!1,side:Dt,blending:vn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW4:this.sharedUniforms.uW4,uZNorm:{value:r.zNorm},uColor:{value:r.color}},vertexShader:`
          ${tn}
          uniform float uZNorm;
          varying float vTopFrac;
          varying float vNormI;

          void main() {
            float u = clamp((position.x / ${s.toFixed(4)}) + 0.5, 0.0, 1.0);
            FieldSample f = sampleField(vec2(u, uZNorm));
            float h = evalDisplayHeight(f);
            vNormI = clamp(mix(f.I, f.Iinc, uIncoherentMix) / max(uIref, 1e-6), 0.0, 1.5);
            vTopFrac = position.y;
            vec3 pos = vec3(position.x, (h + 0.03) * position.y + 0.022, position.z);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,fragmentShader:`
          uniform float uW4;
          uniform vec3 uColor;
          varying float vTopFrac;
          varying float vNormI;

          void main() {
            if (uW4 < 0.01) discard;
            float rim = smoothstep(0.86, 1.0, vTopFrac);
            float body = mix(0.06, 0.28, vTopFrac) * (0.32 + 0.68 * min(vNormI, 1.0));
            vec3 col = mix(uColor, vec3(0.95, 0.99, 1.0), rim * 0.65);
            float alpha = (body + rim * 0.64) * uW4;
            gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
          }
        `}),c=new at(o,l);c.renderOrder=8,e.add(c);let h=new Float32Array((n+1)*3);for(let g=0;g<=n;g++)h[g*3]=(g/n-.5)*s,h[g*3+1]=0,h[g*3+2]=a;let d=new ut;d.setAttribute("position",new Qe(h,3));let f=new ct({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW4:this.sharedUniforms.uW4,uZNorm:{value:r.zNorm},uColor:{value:r.color}},vertexShader:`
          ${tn}
          uniform float uZNorm;
          void main() {
            float u = clamp((position.x / ${s.toFixed(4)}) + 0.5, 0.0, 1.0);
            FieldSample f = sampleField(vec2(u, uZNorm));
            float h = evalDisplayHeight(f);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, h + 0.056, position.z, 1.0);
          }
        `,fragmentShader:`
          uniform float uW4;
          uniform vec3 uColor;
          void main() {
            if (uW4 < 0.01) discard;
            gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.25), uW4);
          }
        `}),p=new Tn(d,f);p.renderOrder=10,e.add(p),this.disposables.push(o,l,d,f)}return this.scene.add(e),e}buildRidgelineSlices(){let e=new Lt,t=64,n=128,s=Pt,r=Kt,a=(n+1)*2,o=new Float32Array(t*a*3),l=new Float32Array(t*a*2),c=new Float32Array(t*a),h=[];for(let I=0;I<t;I++){let A=I/(t-1),L=(A-.5)*r,S=I*a;for(let x=0;x<=n;x++){let R=x/n,z=(R-.5)*s,b=S+x*2;o[b*3]=z,o[b*3+1]=0,o[b*3+2]=L,l[b*2]=R,l[b*2+1]=A,c[b]=0;let B=b+1;if(o[B*3]=z,o[B*3+1]=1,o[B*3+2]=L,l[B*2]=R,l[B*2+1]=A,c[B]=1,x<n){let k=S+(x+1)*2,D=k+1;h.push(b,k,D,b,D,B)}}}let d=new ut;d.setAttribute("position",new Qe(o,3)),d.setAttribute("aFieldUv",new Qe(l,2)),d.setAttribute("aTop",new Qe(c,1)),d.setIndex(h);let f=new ct({transparent:!0,depthWrite:!0,side:Dt,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW5:this.sharedUniforms.uW5},vertexShader:`
        ${tn}
        attribute vec2 aFieldUv;
        attribute float aTop;
        uniform float uW5;
        varying float vTop;
        varying float vZ;
        varying float vNormI;
        varying float vInterf;

        void main() {
          FieldSample f = sampleField(aFieldUv);
          float h = evalDisplayHeight(f);
          float y = aTop * h * (0.18 + 0.82 * uW5) + 0.02;
          vTop = aTop;
          vZ = aFieldUv.y;
          vNormI = clamp(mix(f.I, f.Iinc, uIncoherentMix) / max(uIref, 1e-6), 0.0, 1.5);
          vInterf = f.interfNorm * (1.0 - uIncoherentMix);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.0);
        }
      `,fragmentShader:`
        uniform float uW5;
        varying float vTop;
        varying float vZ;
        varying float vNormI;
        varying float vInterf;

        void main() {
          if (uW5 < 0.02) discard;
          vec3 darkBase = vec3(0.030, 0.050, 0.098);
          vec3 ridgeBlue = mix(vec3(0.18, 0.46, 0.74), vec3(0.24, 0.76, 0.98), vZ);
          ridgeBlue = mix(ridgeBlue, vec3(0.75, 0.30, 0.48), max(-vInterf, 0.0) * 0.45);
          vec3 col = mix(darkBase, ridgeBlue, pow(vTop, 1.55) * (0.30 + 0.70 * min(vNormI, 1.0)));
          float alpha = mix(0.92, 0.76, vTop) * uW5;
          gl_FragColor = vec4(col, alpha);
        }
      `}),p=new at(d,f);p.renderOrder=4,e.add(p);let g=t*n*2,v=new Float32Array(g*3),m=new Float32Array(g*2),u=0,T=0;for(let I=0;I<t;I++){let A=I/(t-1),L=(A-.5)*r;for(let S=0;S<n;S++){let x=S/n,R=(S+1)/n;v[u++]=(x-.5)*s,v[u++]=0,v[u++]=L,m[T++]=x,m[T++]=A,v[u++]=(R-.5)*s,v[u++]=0,v[u++]=L,m[T++]=R,m[T++]=A}}let M=new ut;M.setAttribute("position",new Qe(v,3)),M.setAttribute("aFieldUv",new Qe(m,2));let y=new ct({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${tn}
        attribute vec2 aFieldUv;
        uniform float uW5;
        varying float vZ;
        varying float vNormI;
        varying float vInterf;

        void main() {
          FieldSample f = sampleField(aFieldUv);
          float h = evalDisplayHeight(f);
          float y = h * (0.18 + 0.82 * uW5) + 0.028;
          vZ = aFieldUv.y;
          vNormI = clamp(mix(f.I, f.Iinc, uIncoherentMix) / max(uIref, 1e-6), 0.0, 1.5);
          vInterf = f.interfNorm * (1.0 - uIncoherentMix);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.0);
        }
      `,fragmentShader:`
        uniform float uW5;
        uniform float uScanZ;
        varying float vZ;
        varying float vNormI;
        varying float vInterf;

        void main() {
          if (uW5 < 0.02) discard;
          float isEnd = step(0.98, vZ) + step(vZ, 0.02);
          float scanBoost = exp(-pow((vZ - uScanZ) * 28.0, 2.0));
          vec3 col = mix(vec3(0.28, 0.56, 0.84), vec3(0.56, 0.88, 1.0), vZ * 0.65 + min(vNormI, 1.0) * 0.35);
          col = mix(col, vec3(0.94, 0.46, 0.58), max(-vInterf, 0.0) * 0.42);
          col = mix(col, vec3(0.94, 0.99, 1.0), clamp(isEnd * 0.82 + scanBoost * 0.72, 0.0, 1.0));
          float alpha = (0.30 + 0.62 * vZ + 0.25 * min(vNormI, 1.0) + isEnd * 0.35 + scanBoost * 0.38) * uW5;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
        }
      `}),P=new gn(M,y);return P.renderOrder=5,e.add(P),this.scene.add(e),this.disposables.push(d,f,M,y),e}buildLaserScanPlane(){let e=new Lt,t=Hn*1.01,n=1.24,s=new ln(t,n,1,1);s.translate(0,n*.5-.12,0);let r=new ct({transparent:!0,depthWrite:!1,side:Dt,blending:vn,uniforms:{uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uW1;
        uniform float uW2;
        varying vec2 vUv;
        void main() {
          float edgeX = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
          float sideBorder = (1.0 - smoothstep(0.0, 0.008, vUv.x)) + (1.0 - smoothstep(0.0, 0.008, 1.0 - vUv.x));
          float vertFade = smoothstep(1.0, 0.12, vUv.y) * smoothstep(0.0, 0.14, vUv.y);
          vec3 col = mix(vec3(0.22, 0.74, 0.97), vec3(0.86, 0.97, 1.0), clamp(sideBorder * 0.65, 0.0, 1.0));
          float alpha = (vertFade * 0.085 * edgeX + sideBorder * vertFade * 0.20) * (0.85 + 0.25 * max(uW1, uW2));
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.38));
        }
      `}),a=new at(s,r);a.renderOrder=10,e.add(a);let o=192,l=new ln(Pt,1,o,1);l.translate(0,.5,0);let c=new ct({transparent:!0,depthWrite:!1,side:Dt,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${tn}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;
        uniform float uScanZ;
        varying float vDeltaNorm;
        varying float vFrac;

        void main() {
          float u = clamp((position.x / ${Pt.toFixed(4)}) + 0.5, 0.0, 1.0);
          FieldSample f = sampleField(vec2(u, uScanZ));
          float sScale = uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 1.0;
          float yCoh = evalCoherentHeight(f) * sScale + 0.035;
          float yInc = evalIncoherentHeight(f) * sScale + 0.035;
          float yLo = min(yCoh, yInc);
          float yHi = max(yCoh, yInc);
          float y = mix(yLo, yHi, position.y);
          vDeltaNorm = (f.I - f.Iinc) / max(uIref, 1e-6);
          vFrac = position.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform float uIncoherentMix;
        varying float vDeltaNorm;
        varying float vFrac;

        void main() {
          float mag = abs(vDeltaNorm);
          if (mag < 0.004) discard;
          vec3 col = vDeltaNorm >= 0.0
            ? vec3(0.20, 0.80, 0.99)   // Constructive fill (I > I_inc): cyan
            : vec3(0.98, 0.42, 0.52);  // Destructive fill (I < I_inc): coral
          float alpha = (0.28 + 0.28 * vFrac) * smoothstep(0.004, 0.04, mag) * (1.0 - uIncoherentMix * 0.75);
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.58));
        }
      `}),h=new at(l,c);h.renderOrder=11,e.add(h);let d=new Float32Array((o+1)*3);for(let P=0;P<=o;P++)d[P*3]=(P/o-.5)*Pt,d[P*3+1]=0,d[P*3+2]=0;let f=new ut;f.setAttribute("position",new Qe(d,3));let p=new ct({transparent:!0,depthWrite:!1,blending:vn,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${tn}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;
        uniform float uScanZ;
        varying float vNormI;
        varying float vDeltaSign;

        void main() {
          float u = clamp((position.x / ${Pt.toFixed(4)}) + 0.5, 0.0, 1.0);
          FieldSample f = sampleField(vec2(u, uScanZ));
          float sScale = uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 1.0;
          float y = evalCoherentHeight(f) * sScale + 0.042;
          vNormI = clamp(f.I / max(uIref, 1e-6), 0.0, 1.5);
          vDeltaSign = f.interfNorm;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, 0.0, 1.0);
        }
      `,fragmentShader:`
        varying float vNormI;
        varying float vDeltaSign;
        void main() {
          vec3 col = mix(vec3(0.24, 0.78, 0.99), vec3(0.95, 0.99, 1.0), 0.42 + 0.58 * min(vNormI, 1.0));
          col = mix(col, vec3(0.99, 0.56, 0.64), max(-vDeltaSign, 0.0) * 0.35);
          gl_FragColor = vec4(col, 0.96);
        }
      `}),g=new Tn(f,p);g.renderOrder=12,e.add(g);let v=new ut;v.setAttribute("position",new Qe(new Float32Array(d),3));let m=new ct({transparent:!0,depthWrite:!1,uniforms:{uT0:this.sharedUniforms.uT0,uT1:this.sharedUniforms.uT1,uH:this.sharedUniforms.uH,uIref:this.sharedUniforms.uIref,uIncoherentMix:this.sharedUniforms.uIncoherentMix,uW0:this.sharedUniforms.uW0,uW1:this.sharedUniforms.uW1,uW2:this.sharedUniforms.uW2,uW3:this.sharedUniforms.uW3,uW4:this.sharedUniforms.uW4,uW5:this.sharedUniforms.uW5,uScanZ:this.sharedUniforms.uScanZ},vertexShader:`
        ${tn}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;
        uniform float uScanZ;
        varying float vU;
        varying float vIincNorm;

        void main() {
          float u = clamp((position.x / ${Pt.toFixed(4)}) + 0.5, 0.0, 1.0);
          FieldSample f = sampleField(vec2(u, uScanZ));
          float sScale = uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 1.0;
          float y = evalIncoherentHeight(f) * sScale + 0.044;
          vU = u;
          vIincNorm = f.Iinc / max(uIref, 1e-6);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, 0.0, 1.0);
        }
      `,fragmentShader:`
        varying float vU;
        varying float vIincNorm;
        void main() {
          // Crisp dashed pattern along x
          if (fract(vU * 38.0) > 0.52) discard;
          float vis = smoothstep(0.002, 0.03, vIincNorm);
          gl_FragColor = vec4(vec3(0.84, 0.90, 0.98), 0.78 * vis + 0.16);
        }
      `}),u=new Tn(v,m);u.renderOrder=12,e.add(u);let T=new ut().setFromPoints([new V(-Hn*.48,0,0),new V(Hn*.48,0,0)]),M=new En({color:7268279,transparent:!0,opacity:0}),y=new Tn(T,M);return y.renderOrder=12,e.add(y),this.scene.add(e),this.disposables.push(s,r,l,c,f,p,v,m,T,M),{group:e,upperLine:y}}resize(e,t,n){if(this.destroyed)return;let s=e,r=t;if(s===void 0||r===void 0){let h=(this.canvas.parentElement??this.canvas).getBoundingClientRect();s=h.width||this.canvas.width||1280,r=h.height||this.canvas.height||720}let a=Math.max(1,Math.round(s)),o=Math.max(1,Math.round(r)),l=Math.min(n??(typeof window<"u"&&window.devicePixelRatio||1),2);this.renderer.setPixelRatio(l),this.renderer.setSize(a,o,!1),this.camera.aspect=a/o,this.camera.updateProjectionMatrix()}render(e,t){if(this.destroyed)return;let[n,s,r,a,o,l]=B0(e.stageProgress),c=ht(e.scanZ,0,1),h=ht(e.weightGamma,0,1),d=ht(e.incoherentCompare,0,1);this.sharedUniforms.uW0.value=n,this.sharedUniforms.uW1.value=s,this.sharedUniforms.uW2.value=r,this.sharedUniforms.uW3.value=a,this.sharedUniforms.uW4.value=o,this.sharedUniforms.uW5.value=l,this.sharedUniforms.uScanZ.value=c,this.sharedUniforms.uOpticalPhase.value=e.opticalPhase,this.sharedUniforms.uWeightGamma.value=h,this.sharedUniforms.uIncoherentMix.value=d,this.ghostVeilLines.visible=a>.01||s>.05||d>.02;let f=.04+(F0-.04)*r;this.sharedUniforms.uPockelsY.value=f,this.pockelsGroup.visible=r>.008,this.pockelsPlaneMesh.position.y=f,this.pockelsBorder.position.y=f;let p=this.pockelsBorder.material;p.opacity=r*(.28+.5*h),p.color.setHex(h>.25?3462041:6333946),this.pockelsBeams.visible=r>.015&&h>.02,this.pockelsForceArrows.visible=r>.015&&h>.02,this.poyntingGroup.visible=n>.01||o>.01||l>.01,this.crossSectionGroup.visible=o>.01,this.ridgelineGroup.visible=l>.01;let g=(c-.5)*Kt;this.scanPlaneGroup.position.z=g,this.scanUpperLine.position.y=f+.02,this.scanUpperLine.material.opacity=r*(.35+.57*h);let v=this.currentInputVector;for(let k=0;k<Wi;k++){let D=ht(e.slitAlpha[k]??0,0,1),W=v[k]??0,F=D*Math.min(1.5,Math.abs(W)),Y=W>=0,oe=D<.02?1976635:Y?3718648:16486972,le=Y?3718648:16478597,de=D<.02?1978445:Y?3044790:11817737,Me=.52+F*.92;this.inputCores[k].scale.setScalar(Me);let Z=this.inputCores[k].material;Z.color.setHex(oe),Z.opacity=D<.02?.22:ht(.4+F*.6,.25,1),this.inputCollars[k].material.color.setHex(de);let ue=this.inputStreaks[k].material;ue.color.setHex(le),ue.opacity=D<.02?0:ht((.12+F*.44)*(.72+.28*(n+s)),0,.72),this.inputTagLabels[k]&&Du(this.inputTagLabels[k],k,D<.02?"off":Y?"pos":"neg")}let m=this.currentComposed,u=this.currentMeta,T=Math.max(u?.refs.pRef??1,1e-9),M=.34+o*.36+l*1.18,y=-Xi+.19,P=ei*.5+.24,I=0,A=0,L=-1,S=new Float64Array(Wi);for(let k=0;k<Wi;k++){let D=m?m.coherentPowers[k]:0,W=m?m.incoherentPowers[k]:0,F=D*(1-d)+W*d;S[k]=F,I+=F,F>L&&(L=F,A=k)}let x=I>1e-9?L/I:0,R=.035;for(let k=0;k<Wi;k++){let D=m?m.coherentPowers[k]:0,W=m?m.incoherentPowers[k]:0,F=S[k],Y=ht(F/T,0,2.2),oe=ht(W/T,0,2.2),le=m!==null&&k===A&&F>1e-6,de=m!==null&&k===m.cancelledIndex&&W>1e-6&&D<.65*W&&d<.5,Me=Math.max(.035,Y*M),Z=Math.max(.035,oe*M);le&&(R=Me),this.detectorPillars[k].scale.set(1,Me,1),this.detectorCaps[k].position.y=y+Me+.022,this.detectorHalos[k].scale.set(1,Me,1);let J=this.detectorPillars[k].material;le?(J.color.setHex(3718648),J.opacity=.94):de?(J.color.setHex(12467298),J.opacity=.56+l*.25):(J.color.setHex(3044790),J.opacity=.42+l*.34);let ue=this.detectorCaps[k].material;ue.color.setHex(le?14742270:de?16622767:8246268),ue.opacity=le?.98:.48+l*.34;let ce=this.detectorHalos[k].material;ce.color.setHex(de?16478597:3718648),ce.opacity=le?.24+l*.24:.04+l*.05;let be=W>1e-6;this.detectorGhostBoxes[k].visible=be,this.detectorGhostEdges[k].visible=be,this.detectorGhostBoxes[k].scale.set(1,Z,1),this.detectorGhostEdges[k].scale.set(1,Z,1);let Le=this.detectorGhostBoxes[k].material,Ie=this.detectorGhostEdges[k].material,Pe=.32+a*.35+o*.28+l*.68;if(Le.opacity=.07*Pe,Ie.opacity=ht(.46*Pe,.16,.72),Ie.color.setHex(de?16622767:13358561),this.detectorLabels[k]){let Ve=u?.outputLabels[k]??String(k);Uu(this.detectorLabels[k],H0(Ve),le&&x>=.35?"winner":de?"cancelled":"normal")}}if(m&&u&&I>1e-6){let k=this.channelWorldX(A),D=u.outputLabels[A]??String(A),W=x>=.35,F=y+R+.06,Y=F+.34,oe=Y+.26;k0(this.winnerCallout,D,x*100,W),this.winnerCallout.sprite.position.set(k,oe,P),this.winnerCallout.sprite.visible=!0;let le=this.winnerStemPosAttr.array;le[0]=k,le[1]=F,le[2]=P,le[3]=k,le[4]=Y,le[5]=P,this.winnerStemPosAttr.needsUpdate=!0,this.winnerStemLine.material.color.setHex(W?3718648:6583435),this.winnerStemLine.visible=!0}else this.winnerCallout.sprite.visible=!1,this.winnerStemLine.visible=!1;let z=t??O0(e.stageProgress,e.orbitYawOffset??0,e.orbitPitchOffset??0),b=ht(1.42/Math.max(.82,this.camera.aspect),1,1.24),B=z.fov*b;Math.abs(this.camera.fov-B)>.02&&(this.camera.fov=B,this.camera.updateProjectionMatrix()),this.camera.position.set(z.eye[0],z.eye[1],z.eye[2]),this.camera.lookAt(z.target[0],z.target[1],z.target[2]),this.renderer.render(this.scene,this.camera)}destroy(){if(!this.destroyed){this.destroyed=!0,this.t0Tex.dispose(),this.t1Tex.dispose();for(let e of this.disposables)e.dispose();this.disposables.length=0,this.renderer.dispose()}}dispose(){this.destroy()}};var V0=[-.77,-.55,-.33,-.11,.11,.33,.55,.77];function wt(i,e,t,n,s,r,a,o,l,c){return{x:n+(i-.5)*r+(e-.5)*o,y:s+(i-.5)*a+(e-.5)*l-t*c}}var zo=class{constructor(e,t){this.kind="canvas2d";this.currentComposed=null;this.currentMeta=null;this.currentInputVector=[1,1,1,1,1,1,1,1];this.channelX=V0;this.cachedPolylines=[];this.width=760;this.height=460;this.dpr=1;let n=e.getContext("2d");if(!n)throw new Error("Could not initialize 2D fallback canvas context");this.canvas=e,this.ctx=n,t&&(this.channelX=t.channelX)}updateComposed(e,t,n,s){this.currentComposed=e,this.currentMeta=t,this.currentInputVector=n??t.inputVector,s&&(this.channelX=s.channelX),this.cachedPolylines=Lr(e,20)}resize(e,t,n){let s=e,r=t;if(s===void 0||r===void 0){let o=(this.canvas.parentElement??this.canvas).getBoundingClientRect();s=o.width||this.canvas.width||760,r=o.height||this.canvas.height||460}this.dpr=Math.min(n??(typeof window<"u"&&window.devicePixelRatio||1),2),this.width=Math.max(240,Math.round(s)),this.height=Math.max(180,Math.round(r)),this.canvas.width=Math.round(this.width*this.dpr),this.canvas.height=Math.round(this.height*this.dpr)}sampleField(e,t,n,s){let{nx:r,nz:a,t0Rgba:o,t1Rgba:l}=e,c=Math.min(r-1,Math.max(0,Math.round(n*(r-1)))),d=Math.min(a-1,Math.max(0,Math.round(s*(a-1))))*r+c<<2,f=o[d],p=o[d+1],g=f*f+p*p,v=Math.max(0,o[d+2]),m=Math.max(0,o[d+3]),u=g-v,T=1e-4*t,M=u>0?ht(u/Math.max(m*m-v,T),0,1):0,y=u<0?ht(-u/Math.max(v,T),0,1):0;return{cohNorm:ht(g/t,0,2.2),incNorm:ht(v/t,0,2.2),interfNorm:M-y,dnScaled:l[d+3]}}render(e,t){let n=this.ctx,s=this.currentComposed,r=this.currentMeta,a=ht(Math.round(e.stageProgress),0,5),o=ht(e.scanZ,0,1),l=ht(e.weightGamma,0,1),c=ht(e.incoherentCompare,0,1),h=Math.max(r?.refs.iRef??1,1e-6),d=Math.max(r?.refs.pRef??1,1e-9),f=760,p=460;n.save(),n.setTransform(this.dpr,0,0,this.dpr,0,0),n.fillStyle="#070b14",n.fillRect(0,0,this.width,this.height);let g=Math.min(this.width/f,this.height/p),v=(this.width-f*g)*.5,m=(this.height-p*g)*.5;n.translate(v,m),n.scale(g,g),n.strokeStyle="rgba(148, 184, 224, 0.045)",n.lineWidth=1,n.beginPath();for(let D=32;D<f;D+=32)n.moveTo(D,0),n.lineTo(D,p);for(let D=32;D<p;D+=32)n.moveTo(0,D),n.lineTo(f,D);n.stroke();let u=380,T=a===2?302:258,M=310,y=-78,P=290,I=122,A=a===2?68:92,L=wt(0,0,0,u,T,M,y,P,I,1),S=wt(1,0,0,u,T,M,y,P,I,1),x=wt(1,1,0,u,T,M,y,P,I,1),R=wt(0,1,0,u,T,M,y,P,I,1),z=26;n.fillStyle="rgba(12, 22, 42, 0.92)",n.beginPath(),n.moveTo(L.x,L.y),n.lineTo(R.x,R.y),n.lineTo(R.x,R.y+z),n.lineTo(L.x,L.y+z),n.closePath(),n.fill(),n.fillStyle="rgba(9, 16, 32, 0.95)",n.beginPath(),n.moveTo(R.x,R.y),n.lineTo(x.x,x.y),n.lineTo(x.x,x.y+z),n.lineTo(R.x,R.y+z),n.closePath(),n.fill(),n.fillStyle="rgba(13, 24, 46, 0.86)",n.beginPath(),n.moveTo(L.x,L.y),n.lineTo(S.x,S.y),n.lineTo(x.x,x.y),n.lineTo(R.x,R.y),n.closePath(),n.fill();for(let D=0;D<8;D++){let W=ht(e.slitAlpha[D]??0,0,1),F=this.currentInputVector[D]??0,Y=((this.channelX[D]??0)+1)*.5,oe=wt(Y,-.02,0,u,T,M,y,P,I,1),le=F>=0,de=2.6+W*Math.min(1.3,Math.abs(F))*3.4;n.beginPath(),n.arc(oe.x,oe.y,de,0,Math.PI*2),W<.02?n.fillStyle="rgba(51, 65, 85, 0.45)":n.fillStyle=le?`rgba(56, 189, 248, ${(.45+.55*W).toFixed(2)})`:`rgba(251, 146, 60, ${(.45+.55*W).toFixed(2)})`,n.fill()}if(!s){n.restore();return}let b=46,B=64;for(let D=0;D<b;D++){let W=D/(b-1),F=wt(0,W,0,u,T,M,y,P,I,A),Y=wt(1,W,0,u,T,M,y,P,I,A);n.beginPath();for(let de=0;de<B;de++){let Me=de/(B-1),Z=this.sampleField(s,h,Me,W),J=Z.cohNorm*(1-c)+Z.incNorm*c,ue=wt(Me,W,J,u,T,M,y,P,I,A);de===0?n.moveTo(ue.x,ue.y):n.lineTo(ue.x,ue.y)}if(n.lineTo(Y.x,Y.y),n.lineTo(F.x,F.y),n.closePath(),n.fillStyle="rgba(8, 14, 27, 0.84)",n.fill(),(a===3||c>.05)&&D%3===0){n.save(),n.setLineDash([3,3]),n.beginPath();for(let de=0;de<B;de++){let Me=de/(B-1),Z=this.sampleField(s,h,Me,W),J=wt(Me,W,Z.incNorm,u,T,M,y,P,I,A);de===0?n.moveTo(J.x,J.y):n.lineTo(J.x,J.y)}n.strokeStyle="rgba(203, 213, 225, 0.34)",n.lineWidth=.9,n.stroke(),n.restore()}let oe=(a===1||a===3||a===5)&&c<.85,le=D===0||D===b-1;for(let de=0;de<B-1;de++){let Me=de/(B-1),Z=(de+1)/(B-1),J=this.sampleField(s,h,Me,W),ue=this.sampleField(s,h,Z,W),ce=J.cohNorm*(1-c)+J.incNorm*c,be=ue.cohNorm*(1-c)+ue.incNorm*c,Le=wt(Me,W,ce,u,T,M,y,P,I,A),Ie=wt(Z,W,be,u,T,M,y,P,I,A),Pe=(J.interfNorm+ue.interfNorm)*.5*(1-c),Ve;le?Ve="#e0f2fe":oe&&Pe>.12?Ve=`rgba(56, 205, 252, ${(.42+.55*Pe).toFixed(2)})`:oe&&Pe<-.12?Ve=`rgba(248, 104, 134, ${(.38+.5*-Pe).toFixed(2)})`:Ve=`rgba(74, 147, 212, ${(.28+.62*W).toFixed(2)})`,n.beginPath(),n.moveTo(Le.x,Le.y),n.lineTo(Ie.x,Ie.y),n.strokeStyle=Ve,n.lineWidth=le?1.8:1.1,n.stroke()}}if(a===0||a===4){let D=a===4?.85:.36;for(let W of this.cachedPolylines){n.beginPath();let F=Math.max(1,Math.floor(W.u.length/40)),Y=!1,oe=0,le=0;for(let Me=0;Me<W.u.length;Me+=F){let Z=W.u[Me],J=W.v[Me],ue=ht(W.intensity[Me]/h,0,2.2),ce=wt(Z,J,ue,u,T,M,y,P,I,A);Y?n.lineTo(ce.x,ce.y-2):(n.moveTo(ce.x,ce.y-2),Y=!0),oe+=W.kappa[Me],le++}let de=le>0?oe/le:0;W.inWinnerCatchment&&a===4?(n.strokeStyle=`rgba(224, 248, 255, ${D.toFixed(2)})`,n.lineWidth=1.6):de>=0?(n.strokeStyle=`rgba(103, 232, 249, ${(D*.78).toFixed(2)})`,n.lineWidth=1.05):(n.strokeStyle=`rgba(59, 130, 246, ${(D*.72).toFixed(2)})`,n.lineWidth=1),n.stroke()}}if(a===2){if(l>.02){n.save(),n.strokeStyle=`rgba(52, 211, 153, ${(.36*l).toFixed(2)})`,n.setLineDash([3,4]),n.lineWidth=1;for(let le=.14;le<=.88;le+=.24)for(let de=.14;de<=.88;de+=.24){let Me=wt(le,de,0,u,148,M,y,P,I,1),Z=wt(le,de,0,u,T,M,y,P,I,1);n.beginPath(),n.moveTo(Me.x,Me.y),n.lineTo(Z.x,Z.y),n.stroke()}n.restore()}let W=wt(0,0,0,u,148,M,y,P,I,1),F=wt(1,0,0,u,148,M,y,P,I,1),Y=wt(1,1,0,u,148,M,y,P,I,1),oe=wt(0,1,0,u,148,M,y,P,I,1);n.fillStyle=`rgba(12, 34, 30, ${(.22+.52*l).toFixed(2)})`,n.strokeStyle=l>.25?`rgba(52, 211, 153, ${(.3+.45*l).toFixed(2)})`:"rgba(96, 165, 250, 0.42)",n.lineWidth=1.4,n.beginPath(),n.moveTo(W.x,W.y),n.lineTo(F.x,F.y),n.lineTo(Y.x,Y.y),n.lineTo(oe.x,oe.y),n.closePath(),n.fill(),n.stroke()}{let D=new Array(B),W=new Array(B);for(let F=0;F<B;F++){let Y=F/(B-1),oe=this.sampleField(s,h,Y,o);D[F]=wt(Y,o,oe.cohNorm,u,T,M,y,P,I,A),W[F]=wt(Y,o,oe.incNorm,u,T,M,y,P,I,A)}for(let F=0;F<B-1;F++){let Y=D[F].y+D[F+1].y<W[F].y+W[F+1].y;n.beginPath(),n.moveTo(D[F].x,D[F].y),n.lineTo(D[F+1].x,D[F+1].y),n.lineTo(W[F+1].x,W[F+1].y),n.lineTo(W[F].x,W[F].y),n.closePath(),n.fillStyle=Y?"rgba(56, 189, 248, 0.28)":"rgba(251, 113, 133, 0.30)",n.fill()}n.save(),n.setLineDash([4,4]),n.beginPath();for(let F=0;F<B;F++)F===0?n.moveTo(W[F].x,W[F].y):n.lineTo(W[F].x,W[F].y);n.strokeStyle="rgba(226, 232, 240, 0.78)",n.lineWidth=1.4,n.stroke(),n.restore(),n.beginPath();for(let F=0;F<B;F++)F===0?n.moveTo(D[F].x,D[F].y):n.lineTo(D[F].x,D[F].y);n.strokeStyle="#bae6fd",n.lineWidth=2.1,n.stroke()}let k=a===5?92:a===4?52:34;for(let D=0;D<8;D++){let W=((this.channelX[D]??0)+1)*.5,F=wt(W,1.05,0,u,T,M,y,P,I,1),Y=s.coherentPowers[D],oe=s.incoherentPowers[D],le=Y*(1-c)+oe*c,de=Math.max(3,ht(le/d,0,2.2)*k),Me=Math.max(3,ht(oe/d,0,2.2)*k),Z=D===s.winnerIndex&&Y>1e-6,J=D===s.cancelledIndex&&oe>1e-6&&Y<.65*oe,ue=11;n.fillStyle=Z?"rgba(56, 189, 248, 0.92)":J?"rgba(190, 60, 98, 0.75)":"rgba(46, 117, 182, 0.65)",n.fillRect(F.x-ue*.5,F.y-de,ue,de),oe>1e-6&&(n.strokeStyle=J?"rgba(253, 164, 175, 0.78)":"rgba(203, 213, 225, 0.68)",n.lineWidth=1.1,n.strokeRect(F.x-15*.5,F.y-Me,15,Me));let ce=r?.outputLabels[D]??String(D),be=ce.includes(" ")&&ce.endsWith("Hz")?ce.split(" ")[0]:ce;if(n.font=Z?'700 10px "JetBrains Mono", monospace':'500 9px "JetBrains Mono", monospace',n.textAlign="center",n.fillStyle=Z?"#38bdf8":J?"#fda4af":"#94a3b8",n.fillText(be,F.x,F.y+14),Z){let Le=s.coherentPowers.reduce((Pe,Ve)=>Pe+Ve,0),Ie=Le>1e-9?(Y/Le*100).toFixed(1):"0.0";n.font='700 10px "JetBrains Mono", monospace',n.fillStyle="#e0f2fe",n.fillText(`PRED: ${ce} (${Ie}%)`,F.x,F.y-de-8)}}n.strokeStyle="rgba(147, 197, 253, 0.45)",n.lineWidth=1.25,n.beginPath(),n.moveTo(L.x,L.y),n.lineTo(S.x,S.y),n.lineTo(x.x,x.y),n.lineTo(R.x,R.y),n.closePath(),n.stroke(),n.restore()}destroy(){this.cachedPolylines=[]}dispose(){this.destroy()}};var G0="http://www.w3.org/2000/svg";function nn(i,e){let t=document.createElementNS(G0,i);for(let[n,s]of Object.entries(e))t.setAttribute(n,String(s));return t}function Mc(i){let e=i*100;return e<.05?"0%":e<1?"<1%":e<10?`${e.toFixed(1)}%`:`${Math.round(e)}%`}function W0(i){return!Number.isFinite(i)||i<=0?"0.0\xD7":i>=100?`${Math.round(i)}\xD7`:`${i.toFixed(1)}\xD7`}var Vo=class{constructor(e,t,n){this.modalityPresetButtons=[];this.modalitySlitElements=[];this.modalityAudioBands=[];this.modalityLlmBlankEl=null;this.slitButtons=[];this.slitFillBars=[];this.slitPolarityEls=[];this.slitAlphaBars=[];this.matrixColHeaders=[];this.matrixCells=[];this.logitRows=[];this.logitLabels=[];this.logitCohFills=[];this.logitIncOutlines=[];this.logitRefTicks=[];this.logitValues=[];this.lastModalityKey="";this.lastMatrixScenarioKey="";this.lastActiveScanCol=-1;this.lastComposedRef=null;this.lastSlitMaskKey="";this.lastIncohHeld=!1;this.lastRenderedIncohMode=!1;this.lastRenderedGammaBucket=-1;this.lastGammaOn=-1;this.lastRampPlaying=!1;this.lastRampOrder="";this.cleanupFns=[];this.els=e,this.physics=t,this.callbacks=n;let s=e.railContainer;s.innerHTML="";let r=document.createElement("div");r.className="ls-hud-module ls-hud-modality",r.innerHTML=`
      <div class="ls-hud-head">
        <span class="ls-hud-kicker" data-role="mod-kicker">INPUT \xB7 8\xD78 DIGIT</span>
        <span class="ls-hud-sub" data-role="mod-sub">PHASE MASK</span>
      </div>
      <div class="ls-modality-note" data-role="mod-note"></div>
      <div class="ls-modality-body" data-role="mod-body"></div>
      <div class="ls-preset-bar" data-role="mod-presets" role="group" aria-label="Input presets"></div>
    `,this.modalityKickerEl=r.querySelector('[data-role="mod-kicker"]'),this.modalitySubEl=r.querySelector('[data-role="mod-sub"]'),this.modalityNoteEl=r.querySelector('[data-role="mod-note"]'),this.modalityBodyEl=r.querySelector('[data-role="mod-body"]'),this.modalityPresetBarEl=r.querySelector('[data-role="mod-presets"]');let a=document.createElement("div");a.className="ls-hud-module ls-hud-slits",a.innerHTML=`
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">INPUT SLITS S1\u2013S8</span>
        <span class="ls-hud-stage" data-role="active-slits-badge">1/8 ON</span>
      </div>
      <div class="ls-slit-grid" data-role="slit-grid" role="group" aria-label="Interactive laser slits S1 through S8"></div>
      <div class="ls-slit-hint">Click toggle \xB7 Dbl-click/hold solo \xB7 Keys 1\u20138</div>
      <div class="ls-ramp-row">
        <button type="button" class="ls-mini-btn ls-play-btn" data-role="play-ramp" aria-pressed="false">Play 1\u21928</button>
        <input type="range" class="ls-ramp-slider" data-role="ramp-slider" min="0" max="8" step="0.01" value="1" aria-label="Progressive slit superposition count" />
        <span class="ls-ramp-val" data-role="ramp-val">1/8</span>
        <button type="button" class="ls-mini-btn ls-order-btn" data-role="ramp-order" title="Toggle slit buildup order">L\u2192R</button>
      </div>
      <div class="ls-physics-row">
        <button type="button" class="ls-toggle-btn" data-role="gamma-toggle" role="switch" aria-checked="false">
          <span class="ls-toggle-dot" aria-hidden="true"></span>
          <span class="ls-toggle-lbl" data-role="gamma-val">Blank (\u03B3=0)</span>
        </button>
        <button type="button" class="ls-hold-btn" data-role="incoh-hold" aria-pressed="false" title="Press and hold to remove optical interference">
          Hold: No Interf.
        </button>
      </div>
    `,this.activeSlitsBadgeEl=a.querySelector('[data-role="active-slits-badge"]');let o=a.querySelector('[data-role="slit-grid"]');this.playRampBtn=a.querySelector('[data-role="play-ramp"]'),this.rampSlider=a.querySelector('[data-role="ramp-slider"]'),this.rampReadoutEl=a.querySelector('[data-role="ramp-val"]'),this.rampOrderBtn=a.querySelector('[data-role="ramp-order"]'),this.gammaToggleBtn=a.querySelector('[data-role="gamma-toggle"]'),this.gammaToggleValEl=a.querySelector('[data-role="gamma-val"]'),this.incohHoldBtn=a.querySelector('[data-role="incoh-hold"]');for(let A=0;A<8;A++){let L=document.createElement("button");L.type="button",L.className="ls-slit-chip",L.setAttribute("role","switch"),L.setAttribute("aria-checked","false"),L.setAttribute("aria-label",`Toggle Slit S${A+1} (double-click to solo)`),L.dataset.slit=String(A);let S=document.createElement("span");S.className="ls-slit-fill",S.setAttribute("aria-hidden","true");let x=document.createElement("span");x.className="ls-slit-pol",x.textContent="+";let R=document.createElement("span");R.className="ls-slit-lbl",R.textContent=`S${A+1}`;let z=document.createElement("span");z.className="ls-slit-alpha",z.setAttribute("aria-hidden","true"),L.appendChild(S),L.appendChild(x),L.appendChild(R),L.appendChild(z),o.appendChild(L),this.slitButtons.push(L),this.slitFillBars.push(S),this.slitPolarityEls.push(x),this.slitAlphaBars.push(z);let b=0,B=!1,k=()=>{b&&(window.clearTimeout(b),b=0)},D=Y=>{Y.pointerType==="mouse"&&Y.button!==0||(B=!1,k(),b=window.setTimeout(()=>{b=0,B=!0,this.callbacks.onSoloSlit(A)},420))},W=()=>{if(B){B=!1;return}this.callbacks.onToggleSlit(A)},F=Y=>{Y.preventDefault(),k(),this.callbacks.onSoloSlit(A)};L.addEventListener("pointerdown",D),L.addEventListener("pointerup",k),L.addEventListener("pointercancel",k),L.addEventListener("pointerleave",k),L.addEventListener("click",W),L.addEventListener("dblclick",F),this.cleanupFns.push(()=>{k(),L.removeEventListener("pointerdown",D),L.removeEventListener("pointerup",k),L.removeEventListener("pointercancel",k),L.removeEventListener("pointerleave",k),L.removeEventListener("click",W),L.removeEventListener("dblclick",F)})}let l=()=>this.callbacks.onTogglePlayRamp(),c=()=>{this.callbacks.onRampChange(parseFloat(this.rampSlider.value))},h=()=>this.callbacks.onToggleRampOrder(),d=()=>this.callbacks.onToggleWeightGamma(),f=A=>{A!==this.lastIncohHeld&&(this.lastIncohHeld=A,this.incohHoldBtn.classList.toggle("is-held",A),this.incohHoldBtn.setAttribute("aria-pressed",A?"true":"false"),this.callbacks.onIncoherentHoldChange(A))},p=A=>{if(!(A.pointerType==="mouse"&&A.button!==0)){try{this.incohHoldBtn.setPointerCapture(A.pointerId)}catch{}f(!0)}},g=()=>f(!1),v=A=>{(A.code==="Space"||A.code==="Enter")&&(A.preventDefault(),f(!0))},m=A=>{(A.code==="Space"||A.code==="Enter")&&(A.preventDefault(),f(!1))};this.playRampBtn.addEventListener("click",l),this.rampSlider.addEventListener("input",c),this.rampOrderBtn.addEventListener("click",h),this.gammaToggleBtn.addEventListener("click",d),this.incohHoldBtn.addEventListener("pointerdown",p),this.incohHoldBtn.addEventListener("pointerup",g),this.incohHoldBtn.addEventListener("pointercancel",g),this.incohHoldBtn.addEventListener("lostpointercapture",g),this.incohHoldBtn.addEventListener("blur",g),this.incohHoldBtn.addEventListener("keydown",v),this.incohHoldBtn.addEventListener("keyup",m),this.cleanupFns.push(()=>{this.playRampBtn.removeEventListener("click",l),this.rampSlider.removeEventListener("input",c),this.rampOrderBtn.removeEventListener("click",h),this.gammaToggleBtn.removeEventListener("click",d),this.incohHoldBtn.removeEventListener("pointerdown",p),this.incohHoldBtn.removeEventListener("pointerup",g),this.incohHoldBtn.removeEventListener("pointercancel",g),this.incohHoldBtn.removeEventListener("lostpointercapture",g),this.incohHoldBtn.removeEventListener("blur",g),this.incohHoldBtn.removeEventListener("keydown",v),this.incohHoldBtn.removeEventListener("keyup",m)});let u=document.createElement("div");u.className="ls-hud-module ls-hud-matrix",u.innerHTML=`
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">WEIGHTS W \u2192 \u0394n(x,z)</span>
        <span class="ls-hud-stage" data-role="scan-stage">z=0.00mm</span>
      </div>
      <div class="ls-matrix-subrow">
        <span class="ls-matrix-layer" data-role="layer-tag">optical.linear</span>
        <span class="ls-matrix-legend">
          <i class="ls-dot-pos"></i>+add
          <i class="ls-dot-neg"></i>&minus;sub
        </span>
      </div>
      <div class="ls-matrix-colheads" data-role="col-heads"></div>
      <div class="ls-matrix-grid" data-role="matrix-grid" role="img" aria-label="8 by 8 signed neural weight matrix heatmap"></div>
    `,this.matrixScanStageEl=u.querySelector('[data-role="scan-stage"]'),this.matrixLayerTagEl=u.querySelector('[data-role="layer-tag"]');let T=u.querySelector('[data-role="col-heads"]');this.matrixGridEl=u.querySelector('[data-role="matrix-grid"]');for(let A=0;A<8;A++){let L=document.createElement("span");L.className="ls-matrix-ch",L.textContent=`S${A+1}`,T.appendChild(L),this.matrixColHeaders.push(L)}for(let A=0;A<8;A++){let L=[];for(let S=0;S<8;S++){let x=document.createElement("span");x.className="ls-matrix-cell",this.matrixGridEl.appendChild(x),L.push(x)}this.matrixCells.push(L)}let M=document.createElement("div");M.className="ls-hud-module ls-hud-phasor",M.innerHTML=`
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">PHASOR WALK \u03A3 \u03B1\u2098x\u0302\u2098M\u2C7C\u2098</span>
        <span class="ls-hud-fidelity" data-role="phasor-gain">\u0393 1.0\xD7</span>
      </div>
      <div class="ls-phasor-pair" data-role="phasor-pair"></div>
    `,this.phasorGainBadgeEl=M.querySelector('[data-role="phasor-gain"]');let y=M.querySelector('[data-role="phasor-pair"]');this.phasorWinner=this.buildPhasorCard("WINNER (+)","is-winner"),this.phasorCancelled=this.buildPhasorCard("CANCELLED (\u2212)","is-cancelled"),y.appendChild(this.phasorWinner.labelEl.parentElement.parentElement),y.appendChild(this.phasorCancelled.labelEl.parentElement.parentElement);let P=document.createElement("div");P.className="ls-hud-module ls-hud-logits",P.innerHTML=`
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">DETECTOR READOUT |E(x,L)|\xB2</span>
        <span class="ls-hud-fidelity" data-role="cos-sim">cos 0.00</span>
      </div>
      <div class="ls-top-prediction">
        <span class="ls-top-label">PREDICTED</span>
        <span class="ls-top-token" data-role="top-token">\u2014</span>
        <span class="ls-top-peak" data-role="top-peak">0% pk</span>
      </div>
      <div class="ls-logit-legend">
        <span><i class="ls-leg-coh"></i>Coherent</span>
        <span><i class="ls-leg-inc"></i>Incoherent</span>
        <span><i class="ls-leg-ref"></i>|Wx\u0302|\xB2 ref</span>
      </div>
      <div class="ls-logit-list" data-role="logit-list"></div>
      <div class="ls-honest-metrics">
        <div class="ls-hm-item">
          <span class="ls-hm-k">SLITS</span>
          <span class="ls-hm-v" data-role="hm-slits">1/8</span>
        </div>
        <div class="ls-hm-item">
          <span class="ls-hm-k">GAIN \u0393</span>
          <span class="ls-hm-v" data-role="hm-gain">1.0\xD7</span>
        </div>
        <div class="ls-hm-item">
          <span class="ls-hm-k">RELOC M(L)</span>
          <span class="ls-hm-v" data-role="hm-reloc">0.0%</span>
        </div>
        <div class="ls-hm-item">
          <span class="ls-hm-k">COSINE</span>
          <span class="ls-hm-v" data-role="hm-cos">0.00</span>
        </div>
      </div>
    `,this.cosSimBadgeEl=P.querySelector('[data-role="cos-sim"]'),this.topPredictionEl=P.querySelector('[data-role="top-token"]'),this.topPeakPctEl=P.querySelector('[data-role="top-peak"]'),this.metricSlitsEl=P.querySelector('[data-role="hm-slits"]'),this.metricGainEl=P.querySelector('[data-role="hm-gain"]'),this.metricRelocatedEl=P.querySelector('[data-role="hm-reloc"]'),this.metricCosineEl=P.querySelector('[data-role="hm-cos"]');let I=P.querySelector('[data-role="logit-list"]');for(let A=0;A<8;A++){let L=document.createElement("div");L.className="ls-logit-row";let S=document.createElement("span");S.className="ls-logit-lbl",S.textContent=`y${A}`;let x=document.createElement("div");x.className="ls-logit-track";let R=document.createElement("div");R.className="ls-logit-inc",R.title="Incoherent sum P_inc / pRef";let z=document.createElement("div");z.className="ls-logit-fill";let b=document.createElement("div");b.className="ls-logit-ref",b.title="Digital reference |W x\u0302|\xB2",x.appendChild(R),x.appendChild(z),x.appendChild(b);let B=document.createElement("span");B.className="ls-logit-val",B.textContent="0%",L.appendChild(S),L.appendChild(x),L.appendChild(B),I.appendChild(L),this.logitRows.push(L),this.logitLabels.push(S),this.logitCohFills.push(z),this.logitIncOutlines.push(R),this.logitRefTicks.push(b),this.logitValues.push(B)}s.appendChild(r),s.appendChild(a),s.appendChild(u),s.appendChild(M),s.appendChild(P),this.els.pdeFooterEl&&(this.els.pdeFooterEl.textContent=this.physics.pde)}buildPhasorCard(e,t){let n=document.createElement("div");n.className=`ls-phasor-card ${t}`;let s=document.createElement("div");s.className="ls-phasor-head";let r=document.createElement("span");r.className="ls-phasor-lbl",r.textContent=e;let a=document.createElement("span");a.className="ls-phasor-mag",a.textContent="|A|=0.00",s.appendChild(r),s.appendChild(a);let o=nn("svg",{viewBox:"-1.2 -1.2 2.4 2.4",class:"ls-phasor-svg",role:"img","aria-label":`${e} complex phasor walk`});o.appendChild(nn("circle",{cx:0,cy:0,r:1,class:"ls-ph-ring"})),o.appendChild(nn("circle",{cx:0,cy:0,r:.5,class:"ls-ph-ring ls-ph-ring-inner"})),o.appendChild(nn("line",{x1:-1.12,y1:0,x2:1.12,y2:0,class:"ls-ph-axis"})),o.appendChild(nn("line",{x1:0,y1:-1.12,x2:0,y2:1.12,class:"ls-ph-axis"}));let l=[],c=[];for(let f=0;f<8;f++){let p=nn("line",{x1:0,y1:0,x2:0,y2:0,class:"ls-ph-step"}),g=nn("circle",{cx:0,cy:0,r:.045,class:"ls-ph-dot"});o.appendChild(p),o.appendChild(g),l.push(p),c.push(g)}let h=nn("line",{x1:0,y1:0,x2:0,y2:0,class:"ls-ph-resultant"}),d=nn("circle",{cx:0,cy:0,r:.085,class:"ls-ph-res-dot"});return o.appendChild(h),o.appendChild(d),n.appendChild(s),n.appendChild(o),{labelEl:r,magEl:a,stepLines:l,stepDots:c,resLine:h,resDot:d}}renderModalityCard(e,t,n,s){let r=e.modality;this.modalitySlitElements=[],this.modalityAudioBands=[],this.modalityLlmBlankEl=null,this.modalityBodyEl.innerHTML="",this.modalityPresetBarEl.innerHTML="",this.modalityPresetButtons=[],r.kind==="image"?(this.modalityKickerEl.textContent="INPUT \xB7 8\xD78 DIGIT",this.modalitySubEl.textContent="BINARY PHASE MASK",this.modalityNoteEl.textContent=r.subtitle||"",this.renderImageModality(r,t)):r.kind==="audio"?(this.modalityKickerEl.textContent="INPUT \xB7 AUDIO WAVE",this.modalitySubEl.textContent=`${(r.sampleRateHz/1e3).toFixed(1)} kHz \xB7 DCT-II`,this.modalityNoteEl.textContent=r.subtitle||"",this.renderAudioModality(r,t,n)):(this.modalityKickerEl.textContent="INPUT \xB7 LLM PROMPT",this.modalitySubEl.textContent="HADAMARD H\u2088",this.modalityNoteEl.textContent=r.subtitle||"",this.renderLlmModality(r,n,s));let a=r.presetLabels;this.modalityPresetBarEl.className=a.length>=6?"ls-preset-bar is-grid":"ls-preset-bar is-row",a.forEach((o,l)=>{let c=document.createElement("button");c.type="button",c.className=`ls-preset-btn${l===t?" is-active":""}`,c.setAttribute("aria-pressed",l===t?"true":"false"),c.textContent=o,c.addEventListener("click",()=>{this.callbacks.onSelectInputPreset(l)}),this.modalityPresetBarEl.appendChild(c),this.modalityPresetButtons.push(c)})}renderImageModality(e,t){let n=we(t,0,Math.max(0,e.glyphs.length-1)),s=e.glyphs[n]??[],r=document.createElement("div");r.className="ls-digit-wrap";let a=document.createElement("div");a.className="ls-digit-grid",a.setAttribute("role","img"),a.setAttribute("aria-label",`8 by 8 handwritten digit ${e.presetLabels[n]??n} encoded into slits S1 through S8`);for(let l=0;l<8;l++){let c=document.createElement("div");c.className="ls-digit-row",c.dataset.slitRow=String(l),c.title=`Row ${l+1} \u2192 Slit S${l+1} (click to toggle)`,c.addEventListener("click",()=>this.callbacks.onToggleSlit(l));let h=document.createElement("span");h.className="ls-digit-rowtag",h.textContent=`S${l+1}`,c.appendChild(h);let d=s[l]??"........";for(let f=0;f<8;f++){let p=d[f]==="#",g=e.phaseMask[l]?.[f]??1,v=document.createElement("span");v.className=p?g>=0?"ls-digit-px is-lit is-pos":"ls-digit-px is-lit is-neg":"ls-digit-px",c.appendChild(v)}a.appendChild(c),this.modalitySlitElements.push(c)}let o=document.createElement("div");o.className="ls-digit-legend",o.innerHTML=`
      <div class="ls-digit-readout">
        <span class="ls-digit-badge">DIGIT ${e.presetLabels[n]??n}</span>
        <span class="ls-digit-note">Row r \u2192 Slit S<sub>r+1</sub></span>
      </div>
      <div class="ls-digit-signs">
        <span><i class="ls-sign-pos"></i>+mask</span>
        <span><i class="ls-sign-neg"></i>&minus;mask</span>
      </div>
    `,r.appendChild(a),r.appendChild(o),this.modalityBodyEl.appendChild(r)}renderAudioModality(e,t,n){let s=we(t,0,Math.max(0,e.presetWaveforms.length-1)),r=e.presetWaveforms[s]??[],a=Math.max(1,r.length),o=Math.max(.15,...r.map(v=>Math.abs(v))),l=256,c=66,h=30,d=22,f=nn("svg",{viewBox:`0 0 ${l} ${c}`,class:"ls-audio-svg",role:"img","aria-label":`64-sample audio waveform ${e.presetLabels[s]??""} split into 8 slit bands`}),p=l/8;for(let v=0;v<8;v++){let m=(n[v]??0)>=0?"is-pos":"is-neg",u=nn("rect",{x:(v*p+.8).toFixed(2),y:2,width:(p-1.6).toFixed(2),height:c-14,rx:2,class:`ls-audio-band ${m}`});u.addEventListener("click",()=>this.callbacks.onToggleSlit(v)),f.appendChild(u),this.modalityAudioBands.push(u);let T=nn("text",{x:((v+.5)*p).toFixed(1),y:c-2,"text-anchor":"middle",class:"ls-audio-band-lbl"});T.textContent=`S${v+1}`,f.appendChild(T)}f.appendChild(nn("line",{x1:0,y1:h,x2:l,y2:h,class:"ls-audio-zero"}));let g=[];for(let v=0;v<a;v++){let m=(v+.5)/a*l,u=h-r[v]/o*d;g.push(`${m.toFixed(1)},${u.toFixed(1)}`)}f.appendChild(nn("polyline",{points:g.join(" "),class:"ls-audio-wave"})),this.modalityBodyEl.appendChild(f)}renderLlmModality(e,t,n){let s=document.createElement("div");s.className="ls-llm-prompt";let r=document.createElement("span");r.className="ls-llm-prefix",r.textContent=e.promptPrefix;let a=document.createElement("span");a.className="ls-llm-blank",a.textContent=`[ ${n||e.promptBlank} ]`,this.modalityLlmBlankEl=a,s.appendChild(r),s.appendChild(a),this.modalityBodyEl.appendChild(s);let o=document.createElement("div");o.className="ls-llm-features";let l=Math.max(.15,...t.map(c=>Math.abs(c)));for(let c=0;c<8;c++){let h=t[c]??0,d=document.createElement("div");d.className=`ls-llm-feat ${h>=0?"is-pos":"is-neg"}`,d.title=`S${c+1}: ${e.featureNames[c]??`f${c}`} (${h>=0?"+":""}${h.toFixed(2)})`,d.addEventListener("click",()=>this.callbacks.onToggleSlit(c));let f=document.createElement("span");f.className="ls-llm-fname",f.textContent=`${c+1}\xB7${e.featureNames[c]??`f${c}`}`;let p=document.createElement("span");p.className="ls-llm-fbar-wrap";let g=document.createElement("span");g.className="ls-llm-fbar",g.style.width=`${Math.round(we(Math.abs(h)/l,.08,1)*100)}%`,p.appendChild(g),d.appendChild(f),d.appendChild(p),o.appendChild(d),this.modalitySlitElements.push(d)}this.modalityBodyEl.appendChild(o)}updatePhasorPlot(e,t,n,s,r,a){let o=0,l=0;for(let f=0;f<8;f++){let p=n[f]??0,g=s[f]??0,v=Math.hypot(p,g),m=o+p,u=l+g,T=e.stepLines[f],M=e.stepDots[f];if(v>1e-5){let y=we(o*a,-1.12,1.12),P=we(-l*a,-1.12,1.12),I=we(m*a,-1.12,1.12),A=we(-u*a,-1.12,1.12);T.setAttribute("x1",y.toFixed(3)),T.setAttribute("y1",P.toFixed(3)),T.setAttribute("x2",I.toFixed(3)),T.setAttribute("y2",A.toFixed(3)),T.setAttribute("class",(r[f]??0)>=0?"ls-ph-step is-pos":"ls-ph-step is-neg"),T.style.display="",M.setAttribute("cx",I.toFixed(3)),M.setAttribute("cy",A.toFixed(3)),M.setAttribute("class",(r[f]??0)>=0?"ls-ph-dot is-pos":"ls-ph-dot is-neg"),M.style.display=""}else T.style.display="none",M.style.display="none";o=m,l=u}let c=Math.hypot(o,l),h=we(o*a,-1.12,1.12),d=we(-l*a,-1.12,1.12);e.resLine.setAttribute("x2",h.toFixed(3)),e.resLine.setAttribute("y2",d.toFixed(3)),e.resDot.setAttribute("cx",h.toFixed(3)),e.resDot.setAttribute("cy",d.toFixed(3)),e.labelEl.textContent=t,e.magEl.textContent=`|A|=${c.toFixed(2)}`}update(e){let{state:t,meta:n,composed:s,inputVector:r,rampValue:a,rampPlaying:o}=e,l=we(t.scanZ,0,1),c=l*this.physics.slabLengthMm,h=Zi(t.stageProgress),d=we(s.winnerIndex,0,7),f=we(s.cancelledIndex,0,7),p=n.outputLabels[d]??`y${d}`,g=n.outputLabels[f]??`y${f}`;this.els.badgeEl&&(this.els.badgeEl.textContent=ii[h].topologyBadge),this.els.zScanOverlayEl&&(this.els.zScanOverlayEl.textContent=`z-scan: ${c.toFixed(2)} / ${this.physics.slabLengthMm.toFixed(1)} mm`);let v=we(Math.floor(l*8),0,7);this.matrixScanStageEl.textContent=`z=${c.toFixed(2)}mm \xB7 col ${v+1}`;let m=`${n.id}:${t.inputPresetIndex}`;m!==this.lastModalityKey?(this.lastModalityKey=m,this.renderModalityCard(n,t.inputPresetIndex,r,p)):this.modalityLlmBlankEl&&n.modality.kind==="llm"&&(this.modalityLlmBlankEl.textContent=`[ ${p} ]`);let u=Math.max(.15,...r.map(z=>Math.abs(z))),T=[],M=0;for(let z=0;z<8;z++){let b=we(t.slitAlpha[z]??0,0,1),B=r[z]??0,k=b>.12;k&&M++,T.push(`${Math.round(b*20)}:${B>=0?"+":"-"}`);let D=this.slitButtons[z];D.classList.toggle("is-on",k),D.classList.toggle("is-pos",B>=0),D.classList.toggle("is-neg",B<0),D.setAttribute("aria-checked",k?"true":"false");let W=Math.round(we(Math.abs(B)/u,.08,1)*100);this.slitFillBars[z].style.height=`${W}%`,this.slitPolarityEls[z].textContent=B>=0?"+":"\u2212",this.slitAlphaBars[z].style.transform=`scaleX(${b.toFixed(3)})`}let y=`${M}/8 ON`;this.activeSlitsBadgeEl.textContent=y;let P=`${m}|${T.join(",")}`;if(P!==this.lastSlitMaskKey){this.lastSlitMaskKey=P;for(let z=0;z<8;z++){let b=(t.slitAlpha[z]??0)>.12;this.modalitySlitElements[z]?.classList.toggle("is-slit-on",b),this.modalitySlitElements[z]?.classList.toggle("is-slit-off",!b),this.modalityAudioBands[z]?.classList.toggle("is-slit-on",b),this.modalityAudioBands[z]?.classList.toggle("is-slit-off",!b),this.matrixColHeaders[z]?.classList.toggle("is-slit-on",b),this.matrixColHeaders[z]?.classList.toggle("is-slit-off",!b);for(let B=0;B<8;B++)this.matrixCells[B][z]?.classList.toggle("is-slit-muted",!b)}}let I=we(a,0,8).toFixed(2);document.activeElement!==this.rampSlider&&this.rampSlider.value!==I&&(this.rampSlider.value=I),this.rampReadoutEl.textContent=Math.abs(a-Math.round(a))<.05?`${Math.round(a)}/8`:`${a.toFixed(1)}/8`,o!==this.lastRampPlaying&&(this.lastRampPlaying=o,this.playRampBtn.classList.toggle("is-active",o),this.playRampBtn.setAttribute("aria-pressed",o?"true":"false"),this.playRampBtn.textContent=o?"Stop":"Play 1\u21928"),t.rampOrder!==this.lastRampOrder&&(this.lastRampOrder=t.rampOrder,this.rampOrderBtn.textContent=t.rampOrder==="center"?"Center":"L\u2192R");let A=we(t.weightGamma,0,1),L=Math.round(A*100);if(L!==this.lastGammaOn){this.lastGammaOn=L;let z=A>=.5;this.gammaToggleBtn.classList.toggle("is-compiled",z),this.gammaToggleBtn.setAttribute("aria-checked",z?"true":"false"),A<.02?this.gammaToggleValEl.textContent="Blank (\u03B3=0)":A>.98?this.gammaToggleValEl.textContent="Compiled (\u03B3=1)":this.gammaToggleValEl.textContent=`Weights \u03B3=${A.toFixed(2)}`,this.matrixGridEl.classList.toggle("is-blank-slab",A<.08)}let S=`${n.id}`;if(S!==this.lastMatrixScenarioKey){this.lastMatrixScenarioKey=S,this.matrixLayerTagEl.textContent=`${n.categoryTag} \xB7 ${n.layerTag}`;let z=.01;for(let b=0;b<8;b++)for(let B=0;B<8;B++)z=Math.max(z,Math.abs(n.weightMatrix[b]?.[B]??0));for(let b=0;b<8;b++)for(let B=0;B<8;B++){let k=n.weightMatrix[b]?.[B]??0,D=we(Math.abs(k)/z,0,1),W=this.matrixCells[b][B],F=(.14+D*.84).toFixed(2);W.style.backgroundColor=k>=0?`rgba(52, 211, 153, ${F})`:`rgba(251, 113, 133, ${F})`,W.title=`W[${n.outputLabels[b]??b}, S${B+1}] = ${k>=0?"+":""}${k.toFixed(3)}`}}if(v!==this.lastActiveScanCol){if(this.lastActiveScanCol>=0){this.matrixColHeaders[this.lastActiveScanCol]?.classList.remove("is-scan");for(let z=0;z<8;z++)this.matrixCells[z][this.lastActiveScanCol]?.classList.remove("is-scan")}this.matrixColHeaders[v]?.classList.add("is-scan");for(let z=0;z<8;z++)this.matrixCells[z][v]?.classList.add("is-scan");this.lastActiveScanCol=v}let x=t.incoherentCompare>.5,R=A>.15?1:0;if(s!==this.lastComposedRef||x!==this.lastRenderedIncohMode||R!==this.lastRenderedGammaBucket){this.lastComposedRef=s,this.lastRenderedIncohMode=x,this.lastRenderedGammaBucket=R;let z=s.phasorsRe[d]??new Float64Array(8),b=s.phasorsIm[d]??new Float64Array(8),B=s.phasorsRe[f]??new Float64Array(8),k=s.phasorsIm[f]??new Float64Array(8),D=.2;for(let J of[[z,b],[B,k]]){let ue=0,ce=0;for(let be=0;be<8;be++)ue+=J[0][be]??0,ce+=J[1][be]??0,D=Math.max(D,Math.hypot(ue,ce))}let W=1/(D*1.12);this.updatePhasorPlot(this.phasorWinner,`WIN \xB7 ${p}`,z,b,r,W),this.updatePhasorPlot(this.phasorCancelled,`CANCEL \xB7 ${g}`,B,k,r,W);let F=W0(s.winnerCoherentGain);this.phasorGainBadgeEl.textContent=`\u0393 ${F}`;let Y=Math.max(n.refs.pRef,1e-6),oe=Math.max(...n.targetPowers,1e-6),le=we((x?s.incoherentPowers[d]:s.coherentPowers[d])/Y,0,1.25);this.topPredictionEl.textContent=M===0?"\u2014":`"${p}"`,this.topPeakPctEl.textContent=x?`${Mc(le)} inc`:`${Mc(le)} pk`;for(let J=0;J<8;J++){let ue=we((s.coherentPowers[J]??0)/Y,0,1.15),ce=we((s.incoherentPowers[J]??0)/Y,0,1.15),be=we((s.digitalRefPowers[J]??0)/oe,0,1),Le=x?ce:ue,Ie=M>0&&J===d;this.logitRows[J].classList.toggle("is-top",Ie),this.logitRows[J].classList.toggle("is-incoh-mode",x),this.logitLabels[J].textContent=n.outputLabels[J]??`y${J}`,this.logitCohFills[J].style.width=`${we(Le*100,Le>1e-4?1.5:0,100).toFixed(1)}%`,this.logitIncOutlines[J].style.width=`${we(ce*100,ce>1e-4?1.5:0,100).toFixed(1)}%`,this.logitRefTicks[J].style.left=`${we(be*100,0,99).toFixed(1)}%`,this.logitRefTicks[J].style.opacity=A>.15?"0.92":"0.28",this.logitValues[J].textContent=Mc(Le)}let de=we(s.cosineVsDigital,0,1),Me=we(s.relocatedFractionM*100,0,200),Z=`${s.activeSlitCount}/8`;this.cosSimBadgeEl.textContent=`cos ${de.toFixed(3)}`,this.metricSlitsEl.textContent=Z,this.metricGainEl.textContent=F,this.metricRelocatedEl.textContent=`${Me.toFixed(1)}%`,this.metricCosineEl.textContent=de.toFixed(3),this.els.slitsFooterEl&&(this.els.slitsFooterEl.textContent=Z),this.els.gainFooterEl&&(this.els.gainFooterEl.textContent=F),this.els.relocatedFooterEl&&(this.els.relocatedFooterEl.textContent=`${Me.toFixed(1)}%`),this.els.fidelityFooterEl&&(this.els.fidelityFooterEl.textContent=`${(de*100).toFixed(1)}%`),this.els.latencyFooterEl&&(this.els.latencyFooterEl.textContent=`${n.metrics.opticalLatencyPs.toFixed(1)} ps`)}}destroy(){for(let e of this.cleanupFns)e();this.cleanupFns.length=0}};function kn(i){return[we(i?.[0]??0,0,1),we(i?.[1]??0,0,1),we(i?.[2]??0,0,1),we(i?.[3]??0,0,1),we(i?.[4]??0,0,1),we(i?.[5]??0,0,1),we(i?.[6]??0,0,1),we(i?.[7]??0,0,1)]}function Ar(i,e){let t=i.modality.presetInputs;if(t.length===0)return i.inputVector;let n=we(Math.round(e),0,t.length-1);return t[n]??i.inputVector}function qi(i){let e=0;for(let t=0;t<8;t++)e+=we(i[t]??0,0,1);return e}function X0(i){let e=we(i,0,1)*7,t=Math.floor(e),n=e-t,s=Nt(.18,.88,n);return we(1+t+s,1,8)}function Bu(i,e,t=!1){if(!t)try{return{engine:new ko(i,e),kind:"webgl"}}catch(s){console.warn("[AsphericLightSurface] WebGL unavailable, falling back to Canvas2D:",s instanceof Error?s.message:String(s))}return{engine:new zo(i,e),kind:"canvas2d"}}function Sc(){let i=si(0);return{stageProgress:0,scenarioIndex:0,inputPresetIndex:4,slitAlpha:kn(i.slitAlpha),weightGamma:i.weightGamma,incoherentCompare:0,rampOrder:"lr",scanZ:.28,opticalPhase:.4,orbitYawOffset:0,orbitPitchOffset:0}}var Gt=null;async function q0(i,e={}){let t=e.bakedBasePath,n=await $o(t),s=Ir(n.physics),r=Pr(n.physics.nx,n.physics.nz),a=new Map;await Promise.all(n.scenarios.map(async(v,m)=>{let u=await Zo(n,m,t);a.set(m,u)}));let{engine:o,kind:l}=Bu(i,n.physics,e.preferCanvas2D),c=n.scenarios[0];if(!c)throw new Error("Light Surface manifest contains no scenarios");let h={...Sc(),inputPresetIndex:c.modality.defaultPresetIndex},d=null,f="",p=()=>{let v=n.scenarios.length;if(v===0)return;let m=(h.scenarioIndex%v+v)%v,u=n.scenarios[m],T=a.get(m);if(!T)return;let M=Ar(u,h.inputPresetIndex),y=[m,h.inputPresetIndex,Math.round(h.weightGamma*1e3),...h.slitAlpha.map(P=>Math.round(P*1e3))].join("|");(y!==f||!d)&&(f=y,d=Ko(T,s,n.physics,u,M,h.slitAlpha,h.weightGamma,r),o.updateComposed(d,u,M,n.physics)),o.resize(),o.render(h)};p();let g={setStage(v){h.stageProgress=we(v,0,yn);let m=si(h.stageProgress);h.slitAlpha=kn(m.slitAlpha),h.weightGamma=m.weightGamma,p()},setStageProgress(v){h.stageProgress=we(v,0,yn);let m=si(h.stageProgress);h.slitAlpha=kn(m.slitAlpha),h.weightGamma=m.weightGamma,p()},setScenario(v){let m=n.scenarios.length;h.scenarioIndex=(v%m+m)%m,h.inputPresetIndex=n.scenarios[h.scenarioIndex]?.modality.defaultPresetIndex??0,p()},setInputPreset(v){let m=n.scenarios[h.scenarioIndex],u=Math.max(0,(m?.modality.presetInputs.length??1)-1);h.inputPresetIndex=we(Math.round(v),0,u),p()},setSlitAlpha(v){h.slitAlpha=kn(v),p()},setWeightGamma(v){h.weightGamma=we(v,0,1),p()},setIncoherentCompare(v){h.incoherentCompare=we(v,0,1),p()},setAutoTour(){},renderDeterministic(v){let m=n.scenarios.length;h.stageProgress=we(v.stageProgress,0,yn),h.scenarioIndex=(v.scenarioIndex%m+m)%m;let u=n.scenarios[h.scenarioIndex],T=Math.max(0,(u?.modality.presetInputs.length??1)-1);h.inputPresetIndex=we(Math.round(v.inputPresetIndex),0,T),h.slitAlpha=kn(v.slitAlpha),h.weightGamma=we(v.weightGamma,0,1),h.incoherentCompare=we(v.incoherentCompare,0,1),h.rampOrder=v.rampOrder==="center"?"center":"lr",h.scanZ=we(v.scanZ,0,1),h.opticalPhase=v.opticalPhase,h.orbitYawOffset=v.orbitYawOffset??0,h.orbitPitchOffset=v.orbitPitchOffset??0,p()},getState(){return{...h,slitAlpha:kn(h.slitAlpha),activeStage:Zi(h.stageProgress),renderer:l}},destroy(){o.destroy()}};return Gt=g,g}async function Ou(i="#light-surface-root",e={}){let t=typeof i=="string"?document.querySelector(i):i;if(!t)throw new Error(`Light Surface mount root not found: ${String(i)}`);let n=t.querySelector('[data-ls="canvas"]'),s=t.querySelector('[data-ls="hud-rail"]');if(!n||!s)throw new Error('Light Surface markup missing [data-ls="canvas"] or [data-ls="hud-rail"]');let r=e.bakedBasePath,a=await $o(r),o=Ir(a.physics),l=Pr(a.physics.nx,a.physics.nz),c=new Map,h=new Map,d=w=>{let U=c.get(w);if(U)return Promise.resolve(U);let N=h.get(w);if(N)return N;let O=Zo(a,w,r).then($=>(c.set(w,$),$));return h.set(w,O),O};await d(0);for(let w=1;w<a.scenarios.length;w++)d(w);let{engine:f,kind:p}=Bu(n,a.physics,e.preferCanvas2D),g=t.querySelector('[data-ls="topology-badge"]'),v=t.querySelector('[data-ls="z-scan-overlay"]'),m=t.querySelector('[data-ls="footer-pde"]'),u=t.querySelector('[data-ls="footer-slits"]'),T=t.querySelector('[data-ls="footer-gain"]'),M=t.querySelector('[data-ls="footer-relocated"]'),y=t.querySelector('[data-ls="footer-fidelity"]'),P=t.querySelector('[data-ls="footer-latency"]'),I=t.querySelector('[data-ls="scenario-bar"]'),A=t.querySelector('[data-ls="stage-steps"], [data-ls="chapter-steps"]'),L=t.querySelector('[data-ls="auto-tour"]'),S=Array.from(t.querySelectorAll("[data-ls-stage], [data-ls-chapter]")),x=t.querySelector('[data-ls="mobile-narrative"]'),R=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,z=a.scenarios[0];if(!z)throw new Error("Light Surface manifest contains no scenarios");let b={...Sc(),inputPresetIndex:z.modality.defaultPresetIndex},B=0,k=0,D=0,W=!!e.autoTour,F=0,Y=!1,oe=!0,le=!1,de=0,Me=0,Z=0,J=0,ue=!1,ce=0,be=!0,Le=!1,Ie=0,Pe=qi(b.slitAlpha),Ve=6,ke=kn(b.slitAlpha),H=Array.from({length:8},(w,U)=>({active:!1,from:b.slitAlpha[U],to:b.slitAlpha[U],elapsed:0,duration:.28})),rt=b.weightGamma,K={active:!1,from:b.weightGamma,to:b.weightGamma,elapsed:0,duration:.32},re=0,se=Ar(z,b.inputPresetIndex),fe=Array.from(se),ie=Array.from(se),C=Array.from(se),_=1,q=.2,j="idle",Q=1,ee=0,Ee=null,ve=.22,Ce=.28,qe=null,me="",Re=()=>window.innerWidth>=1024;function Ue(){ue=!0,ce=B,W&&ze(!1)}function Fe(w,U,N=.28){let O=we(U,0,1);if(ke[w]=O,R||Y){b.slitAlpha[w]=O,H[w].active=!1;return}H[w]={active:!0,from:b.slitAlpha[w],to:O,elapsed:0,duration:N}}function Ae(w,U=.32){let N=we(w,0,1);if(rt=N,R||Y){b.weightGamma=N,K.active=!1;return}K.active=!0,K.from=b.weightGamma,K.to=N,K.elapsed=0,K.duration=U}function We(w){for(let U=0;U<8;U++)b.slitAlpha[U]=w[U],ke[U]=w[U],H[U].active=!1;Pe=qi(b.slitAlpha)}function Xe(w,U=!1){let N=a.scenarios[b.scenarioIndex];if(!N)return;let O=Math.max(0,N.modality.presetInputs.length-1),$=we(Math.round(w),0,O);b.inputPresetIndex=$;let ne=Ar(N,$);if(U||R||Y){fe=Array.from(ne),ie=Array.from(ne),C=Array.from(ne),_=q,dt();return}ie=Array.from(fe),C=Array.from(ne),_=0}function nt(w){let U=a.scenarios.length;if(U===0)return;let N=(w%U+U)%U;if(d(N),Ge(N),!(N===b.scenarioIndex&&j==="idle")){if(R||Y){Ee=null,j="idle",Q=1,d(N).then(()=>{b.scenarioIndex=N;let O=a.scenarios[N];Xe(O?.modality.defaultPresetIndex??0,!0),dt()});return}Ee=N,j!=="fading-out"&&(j="fading-out",ee=(1-Q)*ve)}}function G(w){w&&Ue(),Le=!0,Ie=0,Pe=1,Ae(1,.35),We($i(1,b.rampOrder)),R&&(Le=!1,Pe=8,We($i(8,b.rampOrder)),b.weightGamma=1,dt())}function xe(){Le=!1}let te=new Vo({railContainer:s,badgeEl:g,zScanOverlayEl:v,pdeFooterEl:m,slitsFooterEl:u,gainFooterEl:T,relocatedFooterEl:M,fidelityFooterEl:y,latencyFooterEl:P},a.physics,{onSelectInputPreset(w){Y=!1,Xe(w)},onToggleSlit(w){Y=!1,xe(),Ue();let U=ke[w]>.5?0:1;Fe(w,U,.28),Pe=qi(ke),R&&dt()},onSoloSlit(w){Y=!1,xe(),Ue();for(let U=0;U<8;U++)Fe(U,U===w?1:0,.28);Pe=1,R&&dt()},onRampChange(w){Y=!1,xe(),Ue(),Pe=we(w,0,8),We($i(Pe,b.rampOrder)),dt()},onTogglePlayRamp(){Y=!1,Le?xe():G(!0)},onToggleRampOrder(){Y=!1,b.rampOrder=b.rampOrder==="lr"?"center":"lr",(ue||Le)&&We($i(Pe,b.rampOrder)),dt()},onToggleWeightGamma(){Y=!1,Ue();let w=rt>=.5?0:1;Ae(w,.32),R&&dt()},onIncoherentHoldChange(w){Y=!1,re=w?1:0,R&&(b.incoherentCompare=re,dt())}}),X=[];I&&(I.setAttribute("role","radiogroup"),I.innerHTML="",a.scenarios.forEach((w,U)=>{let N=document.createElement("button");N.type="button",N.className=`ls-pill-btn${U===0?" is-active":""}`,N.setAttribute("role","radio"),N.setAttribute("aria-checked",U===0?"true":"false"),N.dataset.scenario=String(U),N.textContent=w.shortName,I.appendChild(N),X.push(N)}));let ae=[];A&&(A.innerHTML="",ii.forEach((w,U)=>{let N=document.createElement("button");N.type="button",N.className=`ls-step-btn${U===0?" is-active":""}`,N.setAttribute("role","tab"),N.setAttribute("aria-selected",U===0?"true":"false"),N.setAttribute("title",`${w.code} \xB7 ${w.title}`),N.dataset.stage=String(U),N.textContent=w.code,A.appendChild(N),ae.push(N)}));function he(w){if(!x)return;let U=ii[w];x.innerHTML=`
      <div class="ls-card-tag">${U.tag}</div>
      <h3 class="ls-card-title">${U.title}</h3>
      <p class="ls-card-lead">${U.lead}</p>
      <p class="ls-card-body">${U.body}</p>
      <div class="ls-card-formula">
        <span>${U.formulaLabel}</span>
        <code>${U.formulaValue}</code>
      </div>
    `}function ye(w,U=!1){let N=Zi(w);!U&&N===Z||(Z=N,S.forEach(O=>{let $=O.dataset.lsStage??O.dataset.lsChapter,ne=Number($);O.classList.toggle("is-active",ne===N)}),ae.forEach((O,$)=>{let ne=$===N;O.classList.toggle("is-active",ne),O.setAttribute("aria-selected",ne?"true":"false")}),he(N))}function Ge(w){X.forEach((U,N)=>{let O=N===w;U.classList.toggle("is-active",O),U.setAttribute("aria-checked",O?"true":"false")})}function ze(w){W=w,L&&(L.classList.toggle("is-active",w),L.setAttribute("aria-pressed",w?"true":"false"),L.textContent=w?"Tour: On":"Auto-Tour"),w&&(ue=!1,xe(),F=b.stageProgress*5.4)}function ge(w,U=!1,N=!1){let O=we(w,0,yn);if(ze(!1),ue=!1,xe(),B=O,O<5&&(be=!0),U||R){b.stageProgress=O;let $=si(O);We($.slitAlpha),b.weightGamma=$.weightGamma,rt=$.weightGamma,K.active=!1}if(N&&Re()){let $=S.find(ne=>Number(ne.dataset.lsStage??ne.dataset.lsChapter)===O);if($){J=performance.now()+900;let ne=$.getBoundingClientRect(),pe=window.scrollY+ne.top-window.innerHeight*.34+ne.height*.25;window.scrollTo({top:Math.max(0,pe),behavior:"smooth"})}}ye(O),(U||R)&&dt()}X.forEach((w,U)=>{w.addEventListener("click",()=>{Y=!1,nt(U)})}),ae.forEach((w,U)=>{w.addEventListener("click",()=>{Y=!1,ge(U,!1,!0)})}),S.forEach(w=>{let U=()=>{Y=!1;let N=Number(w.dataset.lsStage??w.dataset.lsChapter);ge(N,!1,!0)};w.addEventListener("click",U),w.addEventListener("keydown",N=>{(N.key==="Enter"||N.key===" ")&&(N.preventDefault(),U())})}),L&&L.addEventListener("click",()=>{Y=!1,ze(!W)});let Ne=w=>{if(!oe||Y||w.metaKey||w.ctrlKey||w.altKey)return;let U=w.target;if(U&&(U.tagName==="INPUT"||U.tagName==="TEXTAREA"||U.tagName==="SELECT"||U.isContentEditable))return;let N=-1;if(w.code.startsWith("Digit")&&w.code.length===6){let O=Number(w.code.charAt(5));O>=1&&O<=8&&(N=O-1)}else w.key>="1"&&w.key<="8"&&(N=Number(w.key)-1);if(N>=0&&N<8){if(w.preventDefault(),xe(),Ue(),w.shiftKey){for(let O=0;O<8;O++)Fe(O,O===N?1:0,.28);Pe=1}else{let O=ke[N]>.5?0:1;Fe(N,O,.28),Pe=qi(ke)}R&&dt()}};window.addEventListener("keydown",Ne);let Je=!1,pt=0,yt=0,_t=0,Jt=0,un=w=>{if(!(w.button!==0&&w.pointerType==="mouse")){Je=!0,pt=w.clientX,yt=w.clientY,_t=k,Jt=D,n.classList.add("is-dragging");try{n.setPointerCapture(w.pointerId)}catch{}}},vi=w=>{if(!Je)return;let U=w.clientX-pt,N=w.clientY-yt;k=we(_t-U*.0042,-.58,.58),D=we(Jt+N*.0028,-.26,.34),R&&(b.orbitYawOffset=k,b.orbitPitchOffset=D,dt())},dn=w=>{if(Je){Je=!1,n.classList.remove("is-dragging");try{n.releasePointerCapture(w.pointerId)}catch{}}},xi=()=>{k=0,D=0,R&&(b.orbitYawOffset=0,b.orbitPitchOffset=0,dt())};n.addEventListener("pointerdown",un),n.addEventListener("pointermove",vi),n.addEventListener("pointerup",dn),n.addEventListener("pointercancel",dn),n.addEventListener("dblclick",xi);let An=!1,ti=()=>{if(An=!1,Y||W||!Re()||S.length<2||performance.now()<J)return;let w=window.innerHeight*.42,U=S.map(O=>{let $=O.getBoundingClientRect();return $.top+$.height*.42}),N=0;if(w<=U[0])N=0;else{let O=U.length-1;if(w>=U[O])N=Math.min(yn,O);else for(let $=0;$<O;$++)if(w>=U[$]&&w<=U[$+1]){let ne=Math.max(1,U[$+1]-U[$]);N=$+we((w-U[$])/ne,0,1);break}}B=we(N,0,yn),ue&&Math.abs(B-ce)>.5&&(ue=!1,xe()),B<4.2&&(be=!0)},yi=()=>{An||(An=!0,window.requestAnimationFrame(ti))};window.addEventListener("scroll",yi,{passive:!0});let Rs=n.parentElement??t,_i=new ResizeObserver(()=>{f.resize(),dt()});_i.observe(Rs);let Yi=new IntersectionObserver(w=>{oe=w[0]?.isIntersecting??!0},{threshold:.02});Yi.observe(t);function dt(){let w=a.scenarios.length;if(w===0)return;let U=(b.scenarioIndex%w+w)%w,N=a.scenarios[U],O=c.get(U);if(!O)return;let $=[b.slitAlpha[0]*Q,b.slitAlpha[1]*Q,b.slitAlpha[2]*Q,b.slitAlpha[3]*Q,b.slitAlpha[4]*Q,b.slitAlpha[5]*Q,b.slitAlpha[6]*Q,b.slitAlpha[7]*Q],ne=[U,Math.round(b.weightGamma*1e3),...$.map(Be=>Math.round(Be*1e3)),...fe.map(Be=>Math.round(Be*1e3))].join("|"),pe;ne!==me||!qe?(me=ne,pe=Ko(O,o,a.physics,N,fe,$,b.weightGamma,l),qe=pe,f.updateComposed(pe,N,fe,a.physics)):pe=qe;let _e=Q<.999?{...b,slitAlpha:$}:b;f.render(_e),te.update({state:_e,meta:N,composed:pe,inputVector:fe,rampValue:Pe,rampPlaying:Le}),ye(b.stageProgress)}he(0),f.resize(),ti(),b.stageProgress=B;let mt=si(b.stageProgress);We(mt.slitAlpha),b.weightGamma=mt.weightGamma,rt=mt.weightGamma,dt(),t.setAttribute("data-ls-ready",p);let ni=w=>{if(le)return;if(de=window.requestAnimationFrame(ni),Y||!oe){Me=w;return}let U=Me>0?Math.min(.05,(w-Me)*.001):.016;if(Me=w,R)return;if(b.scanZ=(b.scanZ+U*.145)%1,b.opticalPhase+=U*2.15,W){F+=U;let $=5.4,ne=$*6,pe=Math.floor((F-U)/ne);if(Math.floor(F/ne)>pe&&a.scenarios.length>1){let et=((Ee??b.scenarioIndex)+1)%a.scenarios.length;nt(et),be=!0}let Be=F%ne,He=Math.floor(Be/$),De=Be%$/$,$e=Nt(.7,1,De);He<5?B=He+$e:B=5*(1-$e)}if(j==="fading-out"){ee+=U;let $=we(ee/ve,0,1);if(Q=1-Nt(0,1,$),$>=1&&Ee!==null&&c.has(Ee)){b.scenarioIndex=Ee,Ee=null;let ne=a.scenarios[b.scenarioIndex];b.inputPresetIndex=ne?.modality.defaultPresetIndex??0;let pe=Ar(ne,b.inputPresetIndex);fe=Array.from(pe),ie=Array.from(pe),C=Array.from(pe),_=q,j="fading-in",ee=0,Q=0}}else if(j==="fading-in"){ee+=U;let $=we(ee/Ce,0,1);Q=Nt(0,1,$),$>=1&&(Q=1,j="idle")}if(_<q){_=Math.min(q,_+U);let $=Nt(0,1,_/q);for(let ne=0;ne<8;ne++)fe[ne]=(ie[ne]??0)+((C[ne]??0)-(ie[ne]??0))*$}let N=1-Math.exp(-U*8.5);b.stageProgress+=(B-b.stageProgress)*N,b.orbitYawOffset=(b.orbitYawOffset??0)+(k-(b.orbitYawOffset??0))*N,b.orbitPitchOffset=(b.orbitPitchOffset??0)+(D-(b.orbitPitchOffset??0))*N;let O=re>b.incoherentCompare?22:16;if(b.incoherentCompare+=(re-b.incoherentCompare)*(1-Math.exp(-U*O)),Math.abs(re-b.incoherentCompare)<.002&&(b.incoherentCompare=re),!ue&&!Le&&be&&b.stageProgress>=4.72&&(be=!1,b.rampOrder="lr",G(!1)),Le){Ie+=U;let ne=we(Ie/(W?4.2:Ve),0,1);Pe=X0(ne);let pe=$i(Pe,b.rampOrder);for(let _e=0;_e<8;_e++)b.slitAlpha[_e]=pe[_e],ke[_e]=pe[_e],H[_e].active=!1;if(K.active){K.elapsed=Math.min(K.duration,K.elapsed+U);let _e=Nt(0,1,K.elapsed/K.duration);b.weightGamma=K.from+(K.to-K.from)*_e,K.elapsed>=K.duration&&(K.active=!1)}ne>=1&&(Le=!1,Pe=8,We([1,1,1,1,1,1,1,1]))}else if(ue){for(let $=0;$<8;$++){let ne=H[$];if(ne.active){ne.elapsed=Math.min(ne.duration,ne.elapsed+U);let pe=Nt(0,1,ne.elapsed/ne.duration);b.slitAlpha[$]=ne.from+(ne.to-ne.from)*pe,ne.elapsed>=ne.duration&&(b.slitAlpha[$]=ne.to,ne.active=!1)}}if(K.active){K.elapsed=Math.min(K.duration,K.elapsed+U);let $=Nt(0,1,K.elapsed/K.duration);b.weightGamma=K.from+(K.to-K.from)*$,K.elapsed>=K.duration&&(b.weightGamma=K.to,K.active=!1)}Pe=qi(b.slitAlpha)}else{let $=si(b.stageProgress),ne=1-Math.exp(-U*11);for(let pe=0;pe<8;pe++)b.slitAlpha[pe]+=($.slitAlpha[pe]-b.slitAlpha[pe])*ne,ke[pe]=$.slitAlpha[pe],H[pe].active=!1;b.weightGamma+=($.weightGamma-b.weightGamma)*ne,rt=$.weightGamma,K.active=!1,Pe=qi(b.slitAlpha)}dt()};R||(de=window.requestAnimationFrame(ni));let E={setStage(w,U=!1){Y=!1,ge(w,U,!1)},setStageProgress(w){Y=!1,ze(!1),ue=!1,xe(),B=we(w,0,yn),b.stageProgress=B;let U=si(b.stageProgress);We(U.slitAlpha),b.weightGamma=U.weightGamma,rt=U.weightGamma,dt()},setScenario(w){Y=!1,nt(w)},setInputPreset(w){Y=!1,Xe(w)},setSlitAlpha(w){Y=!1,xe(),Ue();let U=kn(w);for(let N=0;N<8;N++)Fe(N,U[N],.28);Pe=qi(U),R&&dt()},setWeightGamma(w){Y=!1,Ue(),Ae(w,.32),R&&dt()},setIncoherentCompare(w){Y=!1,re=we(w,0,1),R&&(b.incoherentCompare=re,dt())},setAutoTour(w){Y=!1,ze(w)},renderDeterministic(w){Y=!0,W=!1,Le=!1,ue=!0,j="idle",Q=1,Ee=null;let U=a.scenarios.length;b.stageProgress=we(w.stageProgress,0,yn),B=b.stageProgress,b.scenarioIndex=(w.scenarioIndex%U+U)%U;let N=a.scenarios[b.scenarioIndex],O=Math.max(0,(N?.modality.presetInputs.length??1)-1);b.inputPresetIndex=we(Math.round(w.inputPresetIndex),0,O);let $=Ar(N,b.inputPresetIndex);fe=Array.from($),ie=Array.from($),C=Array.from($),_=q,We(kn(w.slitAlpha)),b.weightGamma=we(w.weightGamma,0,1),rt=b.weightGamma,K.active=!1,b.incoherentCompare=we(w.incoherentCompare,0,1),re=b.incoherentCompare,b.rampOrder=w.rampOrder==="center"?"center":"lr",b.scanZ=we(w.scanZ,0,1),b.opticalPhase=w.opticalPhase,b.orbitYawOffset=w.orbitYawOffset??0,b.orbitPitchOffset=w.orbitPitchOffset??0,k=b.orbitYawOffset,D=b.orbitPitchOffset,Ge(b.scenarioIndex),ye(b.stageProgress,!0),f.resize(),c.has(b.scenarioIndex)?dt():d(b.scenarioIndex).then(()=>dt())},getState(){return{...b,slitAlpha:kn(b.slitAlpha),activeStage:Zi(b.stageProgress),renderer:p}},destroy(){le=!0,de&&window.cancelAnimationFrame(de),window.removeEventListener("scroll",yi),window.removeEventListener("keydown",Ne),n.removeEventListener("pointerdown",un),n.removeEventListener("pointermove",vi),n.removeEventListener("pointerup",dn),n.removeEventListener("pointercancel",dn),n.removeEventListener("dblclick",xi),_i.disconnect(),Yi.disconnect(),te.destroy(),f.destroy(),Gt===E&&(Gt=null)}};return Gt=E,window.__ASPHERIC_CONTROLLER__=E,E}function Y0(i,e){Gt?.setStage(i,e)}function $0(i){Gt?.setStageProgress(i)}function Z0(i){Gt?.setScenario(i)}function K0(i){Gt?.setInputPreset(i)}function J0(i){Gt?.setSlitAlpha(i)}function j0(i){Gt?.setWeightGamma(i)}function Q0(i){Gt?.setIncoherentCompare(i)}function ev(i){Gt?.setAutoTour(i)}function tv(i){Gt?.renderDeterministic(i)}function nv(){return Gt?Gt.getState():{...Sc(),activeStage:0,renderer:"webgl"}}function iv(){Gt?.destroy()}if(typeof document<"u"){let i=()=>{if(window.__ASPHERIC_MANUAL_MOUNT__)return;let e=document.getElementById("light-surface-root");e&&Ou(e)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}return Wu(sv);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
